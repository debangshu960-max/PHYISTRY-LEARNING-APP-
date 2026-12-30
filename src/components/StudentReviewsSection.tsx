import { FormEvent, useEffect, useMemo, useState } from 'react';
import { LogOut, MessageSquarePlus, Star, Trash2 } from 'lucide-react';
import {
  onAuthStateChanged,
  sendEmailVerification,
  signInWithPopup,
  signOut,
  type User
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp
} from 'firebase/firestore';
import {
  auth,
  db,
  FOUNDER_EMAIL,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';

type ClassLabel = 'Class 11' | 'Class 12' | 'Dropper';

interface PublicStudentReview {
  id: string;
  authorUid: string;
  name: string;
  classLabel: ClassLabel;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  isPublic: true;
  createdAtMs: number;
  createdAtLabel: string;
}

const COLLECTION_PATH = 'studentReviews';
const CLASS_OPTIONS: ClassLabel[] = ['Class 11', 'Class 12', 'Dropper'];

function formatReviewDate(ts: Timestamp | null | undefined): { ms: number; label: string } {
  if (!ts || typeof ts.toDate !== 'function') {
    return { ms: Date.now(), label: 'Just now' };
  }
  const date = ts.toDate();
  return {
    ms: date.getTime(),
    label: date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  };
}

function getFriendlyError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.toLowerCase().includes('quota exceeded')) {
    return 'Daily database limit reached. Please try again tomorrow.';
  }
  if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request')) {
    return 'Sign-in cancelled. Please try again.';
  }
  if (msg.includes('unauthorized-domain')) {
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    return `Domain "${host}" is not authorized yet in Firebase Authentication → Settings → Authorized domains.`;
  }
  return 'Could not complete request right now. Please try again.';
}

export function StudentReviewsSection() {
  const [reviews, setReviews] = useState<PublicStudentReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [classLabel, setClassLabel] = useState<ClassLabel>('Class 12');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null);
  const [sendingVerify, setSendingVerify] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Track Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setNeedsVerification(false);
      setVerifyMessage(null);
      if (currentUser?.displayName) {
        setName((prev) => (prev.trim() ? prev : currentUser.displayName!.slice(0, 60)));
      }
    });
    return unsub;
  }, []);

  // Subscribe live to public Student Reviews (single-field filter avoids composite index issues)
  useEffect(() => {
    const reviewsQuery = query(
      collection(db, COLLECTION_PATH),
      where('isPublic', '==', true),
      limit(50)
    );

    const unsub = onSnapshot(
      reviewsQuery,
      (snapshot) => {
        const items: PublicStudentReview[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          const { ms, label } = formatReviewDate(data.createdAt as Timestamp | null | undefined);
          return {
            id: snap.id,
            authorUid: String(data.authorUid ?? ''),
            name: String(data.name ?? 'Student'),
            classLabel: CLASS_OPTIONS.includes(data.classLabel)
              ? (data.classLabel as ClassLabel)
              : 'Class 12',
            rating:
              typeof data.rating === 'number' && data.rating >= 1 && data.rating <= 5
                ? (Math.round(data.rating) as 1 | 2 | 3 | 4 | 5)
                : 5,
            comment: String(data.comment ?? ''),
            isPublic: true,
            createdAtMs: ms,
            createdAtLabel: label
          };
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setReviews(items);
        setLoadError(null);
        setLoadingReviews(false);
      },
      (error) => {
        setLoadingReviews(false);
        setLoadError(getFriendlyError(error));
        try {
          handleFirestoreError(error, OperationType.LIST, COLLECTION_PATH);
        } catch {
          // Structured error already logged for diagnostics; keep UI usable.
        }
      }
    );

    return unsub;
  }, []);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSignIn = async () => {
    setFormError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setFormError(getFriendlyError(error));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
  };

  const handleSendVerification = async () => {
    if (!user) return;
    setSendingVerify(true);
    setVerifyMessage(null);
    setFormError(null);
    try {
      await sendEmailVerification(user);
      setVerifyMessage(
        `Verification link sent to ${user.email ?? 'your email'}. Open the link, then tap "I've Verified — Refresh".`
      );
    } catch (error) {
      setFormError(getFriendlyError(error));
    } finally {
      setSendingVerify(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!user) return;
    setSendingVerify(true);
    setFormError(null);
    setVerifyMessage(null);
    try {
      await user.reload();
      const refreshed = auth.currentUser;
      if (refreshed) {
        const tokenRes = await refreshed.getIdTokenResult(true);
        setUser(refreshed);
        if (refreshed.emailVerified || tokenRes.claims.email_verified === true) {
          setNeedsVerification(false);
          setVerifyMessage('Email verified! You can publish your review now.');
        } else {
          setVerifyMessage('Still not verified yet. Please click the link sent to your email.');
        }
      }
    } catch (error) {
      setFormError(getFriendlyError(error));
    } finally {
      setSendingVerify(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setFormError('Please sign in with Google to post a review.');
      return;
    }

    const fallbackName = (user.displayName ?? '').trim();
    const cleanName = (name.trim() || fallbackName).slice(0, 60);
    const cleanComment = comment.trim().slice(0, 300);

    if (!cleanName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!cleanComment) {
      setFormError('Please write a short review.');
      return;
    }

    const safeRating = Math.min(5, Math.max(1, Math.round(rating))) as 1 | 2 | 3 | 4 | 5;
    const docId = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    setFormError(null);
    setVerifyMessage(null);
    setSubmitting(true);
    try {
      // Refresh user & ID token so email_verified matches what Firestore rules see
      await user.reload();
      const current = auth.currentUser ?? user;
      const tokenResult = await current.getIdTokenResult(true);
      const isVerified = current.emailVerified || tokenResult.claims.email_verified === true;

      if (!isVerified) {
        setNeedsVerification(true);
        setFormError(
          `Your Google account (${current.email ?? 'account'}) is not marked email-verified yet in Firebase.`
        );
        return;
      }

      setNeedsVerification(false);
      await setDoc(doc(db, COLLECTION_PATH, docId), {
        authorUid: current.uid,
        name: cleanName,
        classLabel,
        rating: safeRating,
        comment: cleanComment,
        isPublic: true,
        createdAt: serverTimestamp()
      });
      setComment('');
      setRating(5);
      setShowForm(false);
    } catch (error) {
      setFormError(getFriendlyError(error));
      try {
        handleFirestoreError(error, OperationType.CREATE, `${COLLECTION_PATH}/${docId}`);
      } catch {
        // Logged for diagnostics
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (review: PublicStudentReview) => {
    if (!user || !user.emailVerified) return;
    setDeletingId(review.id);
    setLoadError(null);
    try {
      await deleteDoc(doc(db, COLLECTION_PATH, review.id));
    } catch (error) {
      setLoadError(getFriendlyError(error));
      try {
        handleFirestoreError(error, OperationType.DELETE, `${COLLECTION_PATH}/${review.id}`);
      } catch {
        // Logged for diagnostics
      }
    } finally {
      setDeletingId(null);
    }
  };

  const canDeleteReview = (review: PublicStudentReview) =>
    Boolean(
      user &&
        user.emailVerified &&
        (review.authorUid === user.uid || user.email === FOUNDER_EMAIL)
    );

  return (
    <section className="gold-card rounded-2xl p-4 space-y-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-[#FFE184]">Student Reviews</h2>
            {avgRating !== null && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C542]/35 bg-[#F5C542]/12 px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#FFE184] tabular-nums">
                <Star className="h-3 w-3 fill-[#F5C542] text-[#F5C542]" />
                {avgRating}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-[#9FB0D9]">
            {loadingReviews
              ? 'Loading live student reviews...'
              : reviews.length === 0
                ? 'Be the first student to share a public review'
                : `${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'} · Visible to all students`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setFormError(null);
          }}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-3 text-[11px] font-bold text-[#050B1F] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          {showForm ? 'Cancel' : 'Write'}
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-[#F5C542]/28 bg-[#050B1F]/80 p-3.5 space-y-3 animate-fade-in">
          {!user ? (
            <div className="space-y-2.5 text-center py-1">
              <p className="text-xs font-semibold text-white">
                Sign in with Google to post your public review
              </p>
              <p className="text-[11px] text-[#9FB0D9]">
                Your email stays private — only your display name, class, rating &amp; review are
                shown to other students.
              </p>
              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="h-10 w-full rounded-xl bg-white text-xs font-bold text-[#050B1F] transition-all hover:bg-[#F3F4F6] disabled:opacity-60"
              >
                {authLoading ? 'Signing in...' : 'Continue with Google'}
              </button>
              {formError && <p className="text-[11px] font-semibold text-rose-300">{formError}</p>}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#9FB0D9]">
                <span className="truncate">
                  Posting as <strong className="text-[#FFE184]">{user.displayName || 'Student'}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#C4B5FD] hover:text-white"
                >
                  <LogOut className="h-3 w-3" />
                  Sign out
                </button>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="review-name"
                  className="block text-[11px] font-semibold text-[#C7D4F5]"
                >
                  Display Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Soumya Roy"
                  className="h-10 w-full rounded-xl border border-[#F5C542]/25 bg-[#08122E] px-3 text-xs text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#C7D4F5]">
                  Class / Target
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {CLASS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setClassLabel(opt)}
                      className={`h-8 rounded-lg border text-[11px] font-semibold transition-colors ${
                        classLabel === opt
                          ? 'border-[#F5C542] bg-[#F5C542] text-[#050B1F]'
                          : 'border-white/12 bg-[#08122E] text-[#9FB0D9] hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#C7D4F5]">Rating</span>
                <div className="flex items-center gap-1.5">
                  {([1, 2, 3, 4, 5] as const).map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#08122E] transition-transform active:scale-95"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? 'fill-[#F5C542] text-[#F5C542]'
                            : 'text-[#5A6C99]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-1 font-mono text-xs font-bold text-[#FFE184] tabular-nums">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="review-comment"
                    className="block text-[11px] font-semibold text-[#C7D4F5]"
                  >
                    Review
                  </label>
                  <span className="font-mono text-[10px] text-[#7E92C2] tabular-nums">
                    {comment.length}/300
                  </span>
                </div>
                <textarea
                  id="review-comment"
                  rows={3}
                  maxLength={300}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write how Physitry helps your NEET/JEE prep..."
                  className="w-full resize-none rounded-xl border border-[#F5C542]/25 bg-[#08122E] px-3 py-2 text-xs leading-relaxed text-white placeholder:text-[#6E82B4] focus:border-[#F5C542]/70 focus:outline-none"
                />
              </div>

              {formError && <p className="text-[11px] font-semibold text-rose-300">{formError}</p>}

              {verifyMessage && (
                <p className="rounded-lg border border-[#F5C542]/30 bg-[#F5C542]/10 px-2.5 py-2 text-[11px] text-[#FFE184]">
                  {verifyMessage}
                </p>
              )}

              {needsVerification && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={sendingVerify}
                    onClick={handleSendVerification}
                    className="h-9 rounded-lg border border-[#F5C542]/45 bg-[#08122E] text-[10.5px] font-bold text-[#FFE184] disabled:opacity-60"
                  >
                    Send Verify Email
                  </button>
                  <button
                    type="button"
                    disabled={sendingVerify}
                    onClick={handleRefreshVerification}
                    className="h-9 rounded-lg bg-[#F5C542] text-[10.5px] font-bold text-[#050B1F] disabled:opacity-60"
                  >
                    I&apos;ve Verified — Refresh
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="h-10 w-full rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-xs font-bold text-white shadow-[0_6px_16px_rgba(124,58,237,0.3)] transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? 'Publishing...' : 'Publish Review'}
              </button>
            </form>
          )}
        </div>
      )}

      {loadError && (
        <p className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-3 py-2 text-[11px] text-rose-200">
          {loadError}
        </p>
      )}

      {!loadingReviews && reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#F5C542]/25 bg-[#050B1F]/55 px-3.5 py-4 text-center space-y-1">
          <p className="text-xs font-semibold text-[#D4E0FF]">No student reviews yet</p>
          <p className="text-[11px] text-[#8FA2CF]">
            Tap <strong className="text-[#FFE184]">Write</strong> to post the first review visible
            to everyone on Physitry.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-xl border border-[#F5C542]/18 bg-[#050B1F]/70 p-3 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{review.name}</p>
                  <p className="text-[10.5px] text-[#9FB0D9]">
                    {review.classLabel} · {review.createdAtLabel}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {([1, 2, 3, 4, 5] as const).map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${
                          star <= review.rating
                            ? 'fill-[#F5C542] text-[#F5C542]'
                            : 'text-[#44547E]'
                        }`}
                      />
                    ))}
                  </div>
                  {canDeleteReview(review) && (
                    <button
                      type="button"
                      disabled={deletingId === review.id}
                      onClick={() => handleDelete(review)}
                      aria-label={`Delete review by ${review.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-[#7E92C2] transition-colors hover:bg-white/5 hover:text-rose-300 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#D4E0FF]">{review.comment}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

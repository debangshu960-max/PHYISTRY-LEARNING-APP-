import { FormEvent, useMemo, useState } from 'react';
import { MessageSquarePlus, Star, Trash2 } from 'lucide-react';
import { StudentReview } from '../types/physitry';

interface StudentReviewsSectionProps {
  reviews: StudentReview[];
  onAddReview: (review: Omit<StudentReview, 'id' | 'createdAt'>) => void;
  onDeleteReview: (id: string) => void;
}

const CLASS_OPTIONS: StudentReview['classLabel'][] = ['Class 11', 'Class 12', 'Dropper'];

export function StudentReviewsSection({
  reviews,
  onAddReview,
  onDeleteReview
}: StudentReviewsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [classLabel, setClassLabel] = useState<StudentReview['classLabel']>('Class 12');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanComment = comment.trim();
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanComment) {
      setError('Please write a short review.');
      return;
    }
    setError(null);
    onAddReview({
      name: cleanName.slice(0, 60),
      classLabel,
      rating,
      comment: cleanComment.slice(0, 300)
    });
    setName('');
    setComment('');
    setRating(5);
    setClassLabel('Class 12');
    setShowForm(false);
  };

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
            {reviews.length === 0
              ? 'Share your experience with Physitry'
              : `${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'} saved on this device`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setError(null);
          }}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#F5C542] px-3 text-[11px] font-bold text-[#050B1F] transition-all hover:bg-[#FFE184] active:scale-[0.97] whitespace-nowrap"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          {showForm ? 'Cancel' : 'Write'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#F5C542]/28 bg-[#050B1F]/80 p-3.5 space-y-3 animate-fade-in"
        >
          <div className="space-y-1">
            <label htmlFor="review-name" className="block text-[11px] font-semibold text-[#C7D4F5]">
              Your Name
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
            <span className="block text-[11px] font-semibold text-[#C7D4F5]">Class / Target</span>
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

          {error && <p className="text-[11px] font-semibold text-rose-300">{error}</p>}

          <button
            type="submit"
            className="h-10 w-full rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-xs font-bold text-white shadow-[0_6px_16px_rgba(124,58,237,0.3)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            Submit Review
          </button>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#F5C542]/25 bg-[#050B1F]/55 px-3.5 py-4 text-center space-y-1">
          <p className="text-xs font-semibold text-[#D4E0FF]">No reviews yet</p>
          <p className="text-[11px] text-[#8FA2CF]">
            Tap <strong className="text-[#FFE184]">Write</strong> to add your rating &amp; feedback.
            Reviews are saved locally on this device.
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
                    {review.classLabel} · {review.createdAt}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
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
                  <button
                    type="button"
                    onClick={() => onDeleteReview(review.id)}
                    aria-label={`Delete review by ${review.name}`}
                    className="flex h-6 w-6 items-center justify-center rounded-md text-[#7E92C2] transition-colors hover:bg-white/5 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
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

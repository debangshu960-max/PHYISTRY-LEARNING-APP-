# Physitry Student Reviews — Security Spec

## 1. Data Invariants
- Collection: `/studentReviews/{reviewId}`
- Every document represents a single **public**, **non-PII** student review (`isPublic == true`). No email, phone number, or address is stored.
- `reviewId` must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
- Only verified signed-in users (`request.auth.token.email_verified == true`) or Google Sign-In users (`request.auth.token.firebase.sign_in_provider == 'google.com'`) can create a review.
- `authorUid` must strictly equal `request.auth.uid`.
- Only the required keys (`authorUid`, `name`, `classLabel`, `rating`, `comment`, `isPublic`, `createdAt`) are allowed on creation (no shadow/ghost fields).
- `name`: string, length `1..60`.
- `classLabel`: enum `'Class 11' | 'Class 12' | 'Dropper'`.
- `rating`: integer in `1..5`.
- `comment`: string, length `1..300`.
- `isPublic`: strictly `true`.
- `createdAt`: strictly `request.time`.
- Reviews are immutable (`allow update: if false;`) to prevent bait-and-switch edits.
- Only the original author (`request.auth != null && existing().authorUid == request.auth.uid`) or verified founder moderator (`request.auth.token.email == 'abhapanda24@gmail.com' && request.auth.token.email_verified == true`) can delete a review.
- Every `list` query must filter `where('isPublic', '==', true)` because `allow list` verifies `existing().isPublic == true`.

## 2. Adversarial ("Dirty Dozen") Payloads Rejected by Rules
1. Unauthenticated create (`request.auth == null`) → DENIED.
2. Unverified email create (`email_verified == false`) → DENIED.
3. Identity spoofing (`authorUid != request.auth.uid`) → DENIED.
4. Shadow field injection (`extra: { isVerified: true }`) → DENIED (`hasOnly`).
5. Missing required field (missing `comment` or `rating`) → DENIED (`hasAll`).
6. Oversized `name` (61+ chars) or empty `name` → DENIED.
7. Oversized `comment` (301+ chars) or empty `comment` → DENIED.
8. Invalid `classLabel` (e.g., `'Teacher'`) → DENIED.
9. Out-of-range or non-integer `rating` (`0`, `6`, `4.5`, `'5'`) → DENIED.
10. Client-forged `createdAt` (`!= request.time`) → DENIED.
11. Hidden/non-public document (`isPublic: false`) → DENIED on create & list.
12. Cross-user delete or spoofed unverified founder email delete → DENIED.
13. Any `update` attempt (even by author) → DENIED.
14. Poisoned `reviewId` containing invalid characters or `> 128` chars → DENIED.

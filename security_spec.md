# Security Specification — Portfolio Collaborations & Newsletter

## 1. Data Invariants
1. **Strict PII Confidentiality**: Visitor names, email addresses, and messages in `/collaborations` and `/newsletter_subscribers` are private PII. Only the verified portfolio owner (`faadaali.98@gmail.com` with `email_verified == true`) may `get`, `list`, `update`, or `delete` them.
2. **Create-Only Public Intake**: Unauthenticated visitors may submit a new document to `/collaborations/{id}` or `/newsletter_subscribers/{id}` with strictly bounded field sizes, strict allowlisted keys, valid regex email format, and `createdAt == request.time`.
3. **Initial State Lock**: Every newly created collaboration MUST start with `status == 'new'` and must NOT contain owner-only fields (`ownerNotes`, `updatedAt`).
4. **Immutable Sender Context**: Once created, `senderName`, `senderEmail`, `topic`, `subject`, `message`, and `createdAt` cannot be altered even on owner updates; owner updates may only change `['status', 'ownerNotes', 'updatedAt']` with `updatedAt == request.time`.
5. **Path Hardening**: All single-document operations validate document IDs against `^[a-zA-Z0-9_\-]+$` (1–128 chars).

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated List Collaborations**: Anonymous `list` on `/collaborations` -> PII leak blocked.
2. **Non-Admin Signed-In Read**: Authenticated user with `other@example.com` tries `get` or `list` on `/collaborations` -> blocked.
3. **Unverified Admin Email Spoof**: Signed-in user with `email == 'faadaali.98@gmail.com'` and `email_verified == false` -> blocked.
4. **Shadow Field Injection on Create**: Create collaboration with extra key `isApproved: true` or `ownerNotes: "hacked"` -> rejected by `hasOnly`.
5. **Status Shortcutting on Create**: Create collaboration with `status: 'accepted'` instead of `'new'` -> rejected.
6. **Client Timestamp Forgery**: Create collaboration with backdated `createdAt` instead of `request.time` -> rejected.
7. **Oversized Message Payload**: Create collaboration with 10,000-char `message` (`> 4000`) -> rejected.
8. **Malformed Email Injection**: Create collaboration or subscriber with `"bad@@email"` -> rejected by regex check.
9. **ID Poisoning**: Create document at `/collaborations/` + 500-character ID or invalid characters -> rejected by `isValidId()`.
10. **Self-Assigned Admin Escalation**: Signed-in non-owner writes `/admins/{uid}` -> rejected (`allow write: if false`).
11. **Immutable Field Tampering on Update**: Update collaboration trying to alter `senderEmail` or `createdAt` -> rejected.
12. **Unauthenticated Subscriber Read/Delete**: Anonymous user tries to `list` or `delete` `/newsletter_subscribers` -> rejected.

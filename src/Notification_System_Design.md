# Stage 1 — Notification Priority Inbox

## Problem
Students receive high volumes of notifications.
Goal: Show top N most important notifications first.

## Priority Rules
| Type      | Weight      |
|-----------|-------------|
| Placement | 3 (Highest) |
| Result    | 2           |
| Event     | 1 (Lowest)  |

## Sorting Logic
1. Assign weight based on Type
2. Sort descending by weight
3. Tie-break by Timestamp (newer = higher)
4. Take first N items (default: 10)

## Handling New Notifications
**Optimized - Min Heap approach:**
- Maintain heap of size N
- New notification comes in → compare with heap minimum
- If higher priority → replace minimum
- O(log N) per insert — scales for real-time feed

## Why This Works
- Placement = career critical → highest weight
- Recency ensures fresh notifications rank higher
- Min-Heap handles continuous incoming notifications efficiently
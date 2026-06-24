# Campus Notification Priority Inbox

## Stage 1 - Priority Inbox Implementation

### Problem Statement
Students receive high volume of notifications (Placements, Events, Results).
Goal: Display top 10 most important notifications first.

### Priority Logic
| Type      | Weight      |
|-----------|-------------|
| Placement | 3 (Highest) |
| Result    | 2           |
| Event     | 1 (Lowest)  |

### Approach
- Fetch notifications from API
- Assign weight based on Type
- Sort by weight (descending)
- Tie-break by Timestamp (newest first)
- Return Top 10

### Tech Stack
- JavaScript (Node.js)
- Custom Logger Middleware

### How to Run
```bash
cd src
node index.js
```

### Folder Structure

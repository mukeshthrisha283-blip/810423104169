// src/index.js
// Stage 1 - Priority Inbox: Top N Notifications (Mock Data Version)

const logger = {
  info: (msg, data) => {
    const log = { level: "INFO", timestamp: new Date().toISOString(), msg, data };
    process.stdout.write(JSON.stringify(log) + "\n");
  },
  error: (msg, err) => {
    const log = { level: "ERROR", timestamp: new Date().toISOString(), msg, error: err?.message };
    process.stdout.write(JSON.stringify(log) + "\n");
  },
};

const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

// Mock notifications (same structure as API response)
const mockNotifications = [
  { ID: "d146095a-0d86-4a34-9e69-3900a14576bc", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:51:30" },
  { ID: "b283218f-ea5a-4b7c-93a9-1f2f240d64b0", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-04-22 17:51:18" },
  { ID: "81589ada-0ad3-4f77-9554-f52fb558e09d", Type: "Event", Message: "farewell", Timestamp: "2026-04-22 17:51:06" },
  { ID: "0005513a-142b-4bbc-8678-eefec65e1ede", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:50:54" },
  { ID: "ea836726-c25e-4f21-a72f-544a6af8a37f", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:42" },
  { ID: "003cb427-8fc6-47f7-bb00-be228f6b0d2c", Type: "Result", Message: "external", Timestamp: "2026-04-22 17:50:30" },
  { ID: "e5c4ff20-31bf-4d40-8f02-72fda59e8918", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:18" },
  { ID: "1cfce5ee-ad37-4894-8946-d707627176a5", Type: "Event", Message: "tech-fest", Timestamp: "2026-04-22 17:50:06" },
  { ID: "cf2885a6-45ac-4ba0-6548-6e9e9d4c52c8", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:49:54" },
  { ID: "aa111111-1111-1111-1111-111111111111", Type: "Placement", Message: "Google hiring", Timestamp: "2026-04-22 17:49:42" },
  { ID: "bb222222-2222-2222-2222-222222222222", Type: "Event", Message: "hackathon", Timestamp: "2026-04-22 17:49:30" },
  { ID: "cc333333-3333-3333-3333-333333333333", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-04-22 17:49:18" },
];

function getPriorityScore(notification) {
  const weight = TYPE_WEIGHT[notification.Type] || 0;
  const recency = new Date(notification.Timestamp).getTime();
  return { ...notification, weight, recency };
}

function getTopN(notifications, n = 10) {
  logger.info(`Selecting top ${n} notifications by priority`);
  const scored = notifications.map(getPriorityScore);
  scored.sort((a, b) => {
    if (b.weight !== a.weight) return b.weight - a.weight;
    return b.recency - a.recency;
  });
  const topN = scored.slice(0, n);
  logger.info("Top N selected", { count: topN.length });
  return topN;
}

function main() {
  try {
    logger.info("Starting Priority Inbox", { totalNotifications: mockNotifications.length });
    const top10 = getTopN(mockNotifications, 10);

    console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====");
    top10.forEach((n, i) => {
      console.log(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp} (weight: ${n.weight})`);
    });
    console.log("==========================================\n");
  } catch (err) {
    logger.error("Failed to process notifications", err);
  }
}

main();
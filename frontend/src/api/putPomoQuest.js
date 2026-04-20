export async function putPomoQuest(
  questId,
  title,
  description,
  totalTime,
  timeInterval,
) {
  await fetch(`/api/pomo-quest/quest/${questId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      description: description,
      totalTimeInMs: totalTime,
      timeIntervalInMs: timeInterval,
    }),
  });
}

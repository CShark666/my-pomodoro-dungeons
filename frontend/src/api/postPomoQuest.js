export async function postPomoQuest(
  title,
  description,
  totalTime,
  timeInterval,
) {
  await fetch("/api/pomo-quest/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      description: description,
      status: 0,
      totalTimeInMs: totalTime,
      timeIntervalInMs: timeInterval,
    }),
  });
}

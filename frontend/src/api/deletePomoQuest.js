export async function deletePomoQuest(pomoQuestId) {
  await fetch(`/api/pomo-quest/${pomoQuestId}`, {
    method: "DELETE",
  });
}

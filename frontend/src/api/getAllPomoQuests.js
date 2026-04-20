export async function getAllPomoQuests() {
  const response = await fetch("/api/pomo-quest/");
  const quests = await response.json();

  return quests;
}

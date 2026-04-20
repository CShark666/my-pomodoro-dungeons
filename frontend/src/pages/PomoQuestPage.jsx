import { CreatePomoQuestForm } from "../components/CreatePomoQuestForm";
import { PomoQuests } from "../components/PomoQuests";

export function PomoQuestPage() {
  return (
    <>
      <h1>Pomo-Quests</h1>
      <CreatePomoQuestForm />
      <PomoQuests />
    </>
  );
}

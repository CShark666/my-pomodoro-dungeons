import { useEffect, useState } from "react";
import { getAllPomoQuests } from "../api/getAllPomoQuests";
import { PomoQuest } from "./PomoQuest";

export function PomoQuests() {
  const [quests, setQuests] = useState([]);

  useEffect(() => {
    const fetchQuests = async () => {
      const response = await getAllPomoQuests();
      setQuests(response);
    };

    fetchQuests();
  }, []);

  return (
    <div className="pomo-quests-container">
      {quests.map((quest) => (
        <div key={quest.id}>
          <PomoQuest quest={quest} />
        </div>
      ))}
    </div>
  );
}

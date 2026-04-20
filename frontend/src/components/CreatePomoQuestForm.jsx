import { useState } from "react";
import { postPomoQuest } from "../api/postPomoQuest";
import "./CreatePomoQuestForm.css";

export function CreatePomoQuestForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [totalTime, setTotalTime] = useState(0);
  const [timeInterval, setTimeInterval] = useState(0);

  const saveQuest = async () => {
    await postPomoQuest(title, description, totalTime, timeInterval);

    setTitle("");
    setDescription("");
    setTotalTime(0);
    setTimeInterval(0);
  };

  return (
    <div className="create-quest-form">
      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        min="1"
        max="24"
        placeholder="total time"
        value={totalTime}
        onChange={(e) => setTotalTime(e.target.value)}
      />
      h.
      <input
        type="number"
        min="1"
        max="60"
        placeholder="time interval"
        value={timeInterval}
        onChange={(e) => setTimeInterval(e.target.value)}
      />
      m.
      <button onClick={saveQuest}>save</button>
    </div>
  );
}

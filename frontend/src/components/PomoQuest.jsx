import { useState } from "react";
import { deletePomoQuest } from "../api/deletePomoQuest";
import { putPomoQuest } from "../api/putPomoQuest";
import "./PomoQuest.css";

export function PomoQuest({ quest }) {
  const [isEdited, setIsEdited] = useState(false);
  const [title, setTitle] = useState(quest.title);
  const [description, setDescription] = useState(quest.description);
  const [totalTime, setTotalTime] = useState(quest.totalTimeInMs);
  const [timeInterval, setTimeInterval] = useState(quest.timeIntervalInMs);

  const handleEditBtn = async () => {
    if (isEdited) {
      setIsEdited(false);
      await putPomoQuest(quest.id, title, description, totalTime, timeInterval);
    } else {
      setIsEdited(true);
    }
  };
  const handleCancelBtn = () => {
    if (isEdited) {
      setIsEdited(false);
      setTitle(quest.title);
      setDescription(quest.description);
      setTotalTime(quest.totalTimeInMs);
      setTimeInterval(quest.timeIntervalInMs);
    }
  };

  return (
    <div className="quest-container">
      <div className="quest-info-box">
        <p>
          [#{quest.id}] title:{" "}
          {isEdited ? (
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          ) : (
            `${title}`
          )}
        </p>
        <p>
          description:{" "}
          {isEdited ? (
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          ) : (
            `${description}`
          )}
        </p>
      </div>
      <div className="quest-time-box">
        <p>
          total time in ms:{" "}
          {isEdited ? (
            <input
              value={totalTime}
              onChange={(e) => setTotalTime(e.target.value)}
            />
          ) : (
            `${totalTime}`
          )}
        </p>
        <p>
          time interval:{" "}
          {isEdited ? (
            <input
              value={timeInterval}
              onChange={(e) => setTimeInterval(e.target.value)}
            />
          ) : (
            `${timeInterval}`
          )}
        </p>
        <p>
          amount intervals:{" "}
          {isEdited ? (
            <input />
          ) : (
            `${quest.totalTimeInMs / quest.timeIntervalInMs}`
          )}
        </p>
      </div>
      <div className="quest-btns-box">
        <div>
          <button className="quest-btn" onClick={handleEditBtn}>
            {isEdited ? "Save" : "Edit"}
          </button>
          {isEdited ? (
            <button className="quest-btn" onClick={handleCancelBtn}>
              Cancel
            </button>
          ) : (
            " "
          )}
        </div>

        <button
          className="quest-btn"
          onClick={async () => await deletePomoQuest(quest.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

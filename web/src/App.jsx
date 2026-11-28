import { useState } from "react";
import InviteDraft from "./InviteDraft";
import Account from "./Account";
import { findMatches } from "./findMatches";
const students = [
  {
  name: "Aditi",
  skill: "React",
  days: ["Saturday"],
  userId: "8809633e-555e-42fd-a8af-1ad8f3e264bd",
},
  { name: "Kabir", skill: "React", days: ["Sunday"] },
  { name: "Meera", skill: "Backend", days: ["Saturday", "Sunday"] },
  { name: "Arjun", skill: "Pitch", days: ["Saturday"] },
];
export default function App() {
  return (
    <Account>
      {(userId) => <TeamBuilder currentUserId={userId} />}
    </Account>
  );
}

function TeamBuilder({ currentUserId }) {  
  const [goal, setGoal] = useState("");
  const [goalMessage, setGoalMessage] = useState("");

  function applyGoal() {
    const rolePatterns = [
      ["React", /\breact(?:js)?\b/i],
      ["Backend", /\bback[\s-]?end\b/i],
      ["Pitch", /\b(pitch|presentation)\b/i],
    ];

    const requestedSkills = rolePatterns
      .filter(([, pattern]) => pattern.test(goal))
      .map(([skill]) => skill);

    const requestedDays = ["Saturday", "Sunday"].filter((dayName) =>
      new RegExp(`\\b${dayName}\\b`, "i").test(goal)
    );

    if (requestedSkills.length === 0 || requestedDays.length !== 1) {
      setGoalMessage(
        "Mention at least one role (React, backend or pitch) and one day (Saturday or Sunday)."
      );
      return;
    }

    const selectedDay = requestedDays[0];
    setSkills(requestedSkills);
    setDay(selectedDay);
    setGoalMessage(`Showing ${requestedSkills.join(" + ")} matches for ${selectedDay}.`);
  }
  const [skills, setSkills] = useState(["React", "Backend", "Pitch"]);
  const [day, setDay] = useState("Saturday");

  function toggleSkill(skill) {
    setSkills((selected) =>
      selected.includes(skill)
        ? selected.filter((item) => item !== skill)
        : [...selected, skill]
    );
  }

  return (
    <main style={{ maxWidth: 560, margin: "32px auto", padding: 20 }}>
      <h1>Team Builder</h1>
      <label>
        Describe your team
        <textarea
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
          placeholder="Saturday ke fintech hack ke liye React aur backend chahiye"
          rows={2}
          style={{ display: "block", width: "100%", margin: "8px 0" }}
        />
      </label>
      <button type="button" onClick={applyGoal} disabled={!goal.trim()}>
        Find teammates
      </button>
      {goalMessage && <p role="status">{goalMessage}</p>}
      <p>Choose the roles you need for your hackathon.</p>

      <fieldset>
        <legend>Skills needed</legend>
        {["React", "Backend", "Pitch"].map((skill) => (
          <label key={skill} style={{ display: "inline-block", padding: 8 }}>
            <input
              type="checkbox"
              checked={skills.includes(skill)}
              onChange={() => toggleSkill(skill)}
            />{" "}
            {skill}
          </label>
        ))}
      </fieldset>

      <p>
        <label>
          Available on{" "}
          <select value={day} onChange={(e) => setDay(e.target.value)}>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>
        </label>
      </p>

      <h2>Suggested team</h2>
      {skills.length === 0 && <p>Select a skill to see matches.</p>}

      {findMatches(students, skills, day, currentUserId).map(({ skill, match }) => (
        <div key={skill} style={{ marginBottom: 16 }}>
          <p>
            <strong>{skill}</strong>
            {" — "}
            {match
              ? `${match.name} · Available ${day}`
              : `Role open · No one available ${day}`}
          </p>

          {match && (
            <InviteDraft
              key={`${match.name}-${day}`}
              name={match.name}
              skill={skill}
              day={day}
              recipientId={match.userId}
            />
          )}
        </div>
      ))}
    </main>
  );
}
import { useState } from "react";
import InviteDraft from "./InviteDraft";
import Account from "./Account";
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

      {skills.map((skill) => {
        const match = students.find(
          (student) => student.userId !== currentUserId && student.skill === skill && student.days.includes(day)
        );

        return (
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
        );
      })}
    </main>
  );
}
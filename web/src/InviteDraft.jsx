import { useState } from "react";
import { supabase } from "./supabase";

export default function InviteDraft({ name, skill, day, recipientId }) {
  const [draft, setDraft] = useState(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function sendInvite() {
    const message = draft?.trim();
    if (!recipientId || !message || sending) return;

    setSending(true);
    setError("");

    try {
      const result = await supabase.from("invitations").insert({
        recipient_id: recipientId,
        role: skill,
        available_day: day,
        message,
      });

      if (result.error) throw result.error;
      setSent(true);
    } catch (err) {
      setError(err.message || "Could not send invite. Please try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) return <p role="status">Invite sent to {name}.</p>;

  if (draft === null) {
    return (
      <button onClick={() => setDraft(
        `Hi ${name}, we're building a hackathon team for ${day}. ` +
        `Would you like to join us and take the ${skill} role?`
      )}>
        Draft invite
      </button>
    );
  }

  return (
    <div>
      <label>
        Invite for {name} · {recipientId ? "Account linked" : "Draft only"}
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          disabled={sending}
          rows={3}
          style={{ display: "block", width: "100%", margin: "8px 0" }}
        />
      </label>

      {recipientId && (
        <button onClick={sendInvite} disabled={sending || !draft.trim()}>
          {sending ? "Sending…" : "Approve & Send"}
        </button>
      )}

      <button
        disabled={sending}
        onClick={() => {
          setDraft(null);
          setError("");
        }}
      >
        Discard draft
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
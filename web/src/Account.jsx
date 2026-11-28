import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function Inbox({ userId }) {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState("");

  async function openInbox() {
    const result = await supabase
      .from("invitations")
      .select("id, role, available_day, message")
      .eq("recipient_id", userId)
      .order("created_at", { ascending: false });

    setError(result.error?.message ?? "");
    if (!result.error) setMessages(result.data);
  }

  return (
    <section>
      <button onClick={openInbox}>
        {messages === null ? "Open inbox" : "Refresh inbox"}
      </button>
      {error && <p role="alert">{error}</p>}
      {messages?.length === 0 && <p>No invitations yet.</p>}
      {messages?.map((invite) => (
        <article key={invite.id}>
          <strong>{invite.role} · {invite.available_day}</strong>
          <p>{invite.message}</p>
        </article>
      ))}
    </section>
  );
}

export default function Account({ children }) {
  const [session, setSession] = useState(undefined);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const result = await supabase.auth.signInWithPassword({
        email: form.get("email").trim(),
        password: form.get("password"),
      });
      if (result.error) setError(result.error.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    const result = await supabase.auth.signOut({ scope: "local" });
    setError(result.error?.message ?? "");
  }

  if (session === undefined) return <p>Loading account…</p>;

  if (!session) {
    return (
      <form onSubmit={signIn}>
        <h1>Team Builder</h1>
        <p><label>Email <input name="email" type="email" required /></label></p>
        <p><label>Password <input name="password" type="password" required /></label></p>
        <button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        {error && <p role="alert">{error}</p>}
      </form>
    );
  }

  return (
    <div key={session.user.id}>
      <p>Signed in as <strong>{session.user.email}</strong></p>
      <button onClick={signOut}>Sign out</button>
      {error && <p role="alert">{error}</p>}
      <Inbox userId={session.user.id} />
      {children(session.user.id)}
    </div>
  );
}
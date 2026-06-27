import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Auth from "./Auth.jsx";
import { supabase, isConfigured, cloudLoad, cloudSave } from "./lib/supabase.js";

function Root() {
  const [session, setSession] = useState(undefined); // undefined = loading, null = signed out
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    if (!isConfigured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // No Supabase config → plain local-only app (same as before).
  if (!isConfigured) return <App />;

  if (session === undefined) return <div className="boot">กำลังโหลด…</div>;

  // Configured but not signed in, and not skipped → show login.
  if (!session && !skip) return <Auth onSkip={() => setSkip(true)} />;

  const cloudProps = session
    ? {
        cloudPull: cloudLoad,
        cloudPush: cloudSave,
        onSignOut: async () => { await supabase.auth.signOut(); setSkip(false); },
        accountEmail: session.user && session.user.email,
      }
    : {};

  // key forces a fresh load when switching between local and a signed-in account
  return <App key={session ? session.user.id : "local"} {...cloudProps} />;
}

createRoot(document.getElementById("root")).render(<Root />);

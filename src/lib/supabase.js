import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If env vars are missing, the app runs in local-only mode (no login, no sync).
export const isConfigured = !!(url && anonKey);
export const supabase = isConfigured ? createClient(url, anonKey) : null;

const TABLE = "libraries";

// Returns { data, updated_at } for the logged-in user, or null.
export async function cloudLoad() {
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase
    .from(TABLE)
    .select("data, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) throw error;
  return data ? { data: data.data, updated_at: data.updated_at } : null;
}

// Upserts the whole library blob for the logged-in user. Returns true on success.
export async function cloudSave(payload) {
  if (!supabase) return false;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { error } = await supabase.from(TABLE).upsert({
    user_id: user.id,
    data: payload,
    updated_at: (payload && payload._updatedAt) || new Date().toISOString(),
  });
  return !error;
}

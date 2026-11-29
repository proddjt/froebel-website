import { createClient } from "@/lib/supabase/client";

export const loginStaff = async (email: string, password: string) => {
  if (!email || !password) return { data: null, error: "Email e password sono obbligatori" };

  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { data: null, error: error.message };
};

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const missingVars = [];
if (!supabaseUrl) missingVars.push("VITE_SUPABASE_URL");
if (!supabasePublishableKey) missingVars.push("VITE_SUPABASE_PUBLISHABLE_KEY");

if (missingVars.length > 0) {
  console.warn(
    `Supabase not configured. Set ${missingVars.join(", ")} in your .env file. ` +
      "The email form will show a setup reminder until configured.",
  );
}

export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;

export async function subscribeEmail(email) {
  if (!supabase) {
    return {
      success: false,
      message:
        "Supabase is not configured. Copy .env.example to .env and add your Supabase credentials.",
    };
  }

  const { error } = await supabase
    .from("waitlist")
    .insert([{ email }]);

  if (error) {
    if (error.code === "23505") {
      return { success: false, message: "This email is already on the list!" };
    }
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }

  return { success: true, message: null };
}

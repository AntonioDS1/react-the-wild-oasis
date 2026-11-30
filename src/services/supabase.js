import { createClient } from "@supabase/supabase-js";
/*npm install @supabase/supabase-js @supabase/ssr FROM Project Overview => Framework */
export const supabaseUrl = "https://ophzjgxpuplhrtuhutjb.supabase.co";
const supabaseKey = "sb_publishable_k_PZ5JkRsYVCKJecVO2asA_SkSyaQ2L";
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: window.sessionStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});
export default supabase;
/* FROM Integration => Data API => Docs */

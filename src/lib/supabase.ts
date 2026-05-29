import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";
import ws from "ws";

const SUPABASE_URL = "https://vxcxsqtitbrnzfuvcnrq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_RGvpYNURmNIe6ObqgrIRGQ_Z6gsU3s5";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
  realtime: {
    transport: ws as any,
  },
});
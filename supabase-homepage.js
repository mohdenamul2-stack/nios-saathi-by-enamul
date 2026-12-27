import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://bymkfbifibqtblgsdzdy.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HnEvVYqKWuIPfKZgmlvKXA_1TQf_bHd";

export const homepageStorage = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
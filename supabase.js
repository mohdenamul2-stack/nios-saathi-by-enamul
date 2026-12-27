
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://bymkfbifibqtblgsdzdy.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HnEvVYqKWuIPfKZgmlvKXA_1TQf_bHd";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

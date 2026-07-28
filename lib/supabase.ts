import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jwwbsetuqtgfqjracrbh.supabase.co/rest/v1/";
const supabaseAnonKey = "sb_publishable_D5VlfDs0cB3Htz-36GrkNQ_VvyfOpaD";

export const supabase = createClient(supabaseUrl,supabaseAnonKey);
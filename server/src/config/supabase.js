const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("your-supabase")) {
  console.warn("⚠️ Warning: Supabase URL/Key is missing or using placeholder! Please set real values in server/.env");
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;

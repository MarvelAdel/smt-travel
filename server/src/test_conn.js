const supabase = require('./config/supabase');

async function checkRates() {
  try {
    const { data: hotels, error: hErr } = await supabase.from('hotels').select('*');
    if (hErr) console.error("Hotels error:", hErr);
    
    // Find Island View Resort
    const iv = hotels.find(h => h.name.includes("Island View"));
    console.log("Island View Resort in DB:", iv);
    
    if (iv) {
      const { data: rates, error: rErr } = await supabase.from('hotel_rates').select('*').eq('hotel_id', iv.id);
      console.log("Rates for Island View Resort in DB count:", rates ? rates.length : 0);
      if (rates && rates.length > 0) {
        console.log("Rates details:", rates);
      }
    }
  } catch (err) {
    console.error("Execution error:", err);
  }
}

checkRates();

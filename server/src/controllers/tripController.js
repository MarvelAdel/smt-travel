const supabase = require('../config/supabase');

// 1. Get all hotels with optional filtering
exports.getAllHotels = async (req, res) => {
  const { location, search } = req.query;

  try {
    let query = supabase.from('hotels').select('*');

    if (location && location !== 'All') {
      query = query.eq('location', location);
    }

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }

    const { data: hotels, error } = await query;

    if (error) {
      // Mock Fallback if Supabase offline
      return res.status(200).json({ success: true, count: 0, data: [], mocked: true });
    }

    res.status(200).json({
      success: true,
      count: hotels.length,
      data: hotels
    });
  } catch (err) {
    console.error("Get All Hotels Error:", err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Helper: Calculate exact price for a date range overlapping multiple seasons
const calculatePriceForDates = (rates, checkIn, checkOut, roomType) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  
  if (end <= start) return 0;
  
  let totalPrice = 0;
  let nightsCalculated = 0;
  const totalNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  
  // Iterate night by night
  for (let i = 0; i < totalNights; i++) {
    const currentNight = new Date(start);
    currentNight.setDate(start.getDate() + i);
    const nightStr = currentNight.toISOString().split('T')[0];
    
    // Find matching rate for this specific night
    const matchingRate = rates.find(r => {
      const rateFrom = new Date(r.from_date || r.from);
      const rateTo = new Date(r.to_date || r.to);
      const nightDate = new Date(nightStr);
      return nightDate >= rateFrom && nightDate <= rateTo;
    });
    
    if (matchingRate) {
      let pricePerNight = 0;
      if (roomType === 'SGL') pricePerNight = parseFloat(matchingRate.sgl_price || matchingRate.sgl || 0);
      else if (roomType === 'DBL') pricePerNight = parseFloat(matchingRate.dbl_price || matchingRate.dbl || 0);
      else if (roomType === 'TRL') pricePerNight = parseFloat(matchingRate.trl_price || matchingRate.trl || 0);
      
      totalPrice += pricePerNight;
      nightsCalculated++;
    }
  }
  
  return {
    totalPrice,
    nights: totalNights,
    calculatedNights: nightsCalculated,
    isComplete: nightsCalculated === totalNights
  };
};

// 2. Search Hotels with calculated pricing
exports.searchHotels = async (req, res) => {
  const { location, checkIn, checkOut, roomType, search } = req.query;

  if (!location || !checkIn || !checkOut || !roomType) {
    return res.status(400).json({ success: false, message: 'Please provide location, checkIn, checkOut, and roomType (SGL/DBL/TRL)' });
  }

  try {
    // 1. Fetch hotels in the specified location and matching name if provided
    let hotelQuery = supabase.from('hotels').select('*');
    if (location !== 'All') {
      hotelQuery = hotelQuery.eq('location', location);
    }
    if (search && search.trim() !== '') {
      hotelQuery = hotelQuery.ilike('name', `%${search}%`);
    }
    
    const { data: hotels, error: hErr } = await hotelQuery;
    if (hErr || !hotels) {
      return res.status(200).json({ success: true, count: 0, data: [] });
    }

    // 2. Fetch rates for all these hotels
    const hotelIds = hotels.map(h => h.id);
    const { data: rates, error: rErr } = await supabase
      .from('hotel_rates')
      .select('*')
      .in('hotel_id', hotelIds);

    if (rErr) {
      return res.status(200).json({ success: true, count: hotels.length, data: hotels });
    }

    // 3. For each hotel, calculate the dynamic price
    const results = hotels.map(hotel => {
      const hotelRates = rates.filter(r => r.hotel_id === hotel.id);
      const pricing = calculatePriceForDates(hotelRates, checkIn, checkOut, roomType);
      
      return {
        ...hotel,
        pricing: {
          totalPrice: pricing.totalPrice,
          nights: pricing.nights,
          hasRates: pricing.calculatedNights > 0,
          isComplete: pricing.isComplete,
          rateMatches: pricing.calculatedNights,
          sglPriceEstimate: hotelRates.length > 0 ? hotelRates[0].sgl_price || hotelRates[0].sgl : 1000,
          dblPriceEstimate: hotelRates.length > 0 ? hotelRates[0].dbl_price || hotelRates[0].dbl : 2000,
          trlPriceEstimate: hotelRates.length > 0 ? hotelRates[0].trl_price || hotelRates[0].trl : 3000,
          boardNote: hotelRates.length > 0 ? hotelRates[0].board_note : 'Soft All Inclusive',
          extraNote: hotelRates.length > 0 ? hotelRates[0].extra_note : ''
        }
      };
    });

    // Sort results by price (ascending) so user sees cheapest deals first
    results.sort((a, b) => a.pricing.totalPrice - b.pricing.totalPrice);

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (err) {
    console.error("Search Hotels Error:", err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// 3. Get Hotel Details by ID
exports.getHotelById = async (req, res) => {
  const { id } = req.params;

  try {
    const { data: hotel, error: hErr } = await supabase
      .from('hotels')
      .select('*')
      .eq('id', id)
      .single();

    if (hErr || !hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const { data: rates, error: rErr } = await supabase
      .from('hotel_rates')
      .select('*')
      .eq('hotel_id', id)
      .order('from_date', { ascending: true });

    res.status(200).json({
      success: true,
      data: {
        ...hotel,
        rates: rates || []
      }
    });
  } catch (err) {
    console.error("Get Hotel Details Error:", err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// 4. Admin CRUD: Create Hotel
exports.createHotel = async (req, res) => {
  const { name, location, description, image_url, rating } = req.body;

  if (!name || !location) {
    return res.status(400).json({ success: false, message: 'Name and location are required' });
  }

  try {
    const { data, error } = await supabase
      .from('hotels')
      .insert([{ name, location, description, image_url, rating: rating || 4.5 }])
      .select()
      .single();

    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    res.status(201).json({ success: true, message: 'Hotel created successfully', data });
  } catch (err) {
    console.error("Create Hotel Error:", err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// 5. Admin CRUD: Delete Hotel
exports.deleteHotel = async (req, res) => {
  const { id } = req.params;

  try {
    const { error } = await supabase
      .from('hotels')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    res.status(200).json({ success: true, message: 'Hotel deleted successfully' });
  } catch (err) {
    console.error("Delete Hotel Error:", err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

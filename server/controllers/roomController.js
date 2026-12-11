const Room = require('../models/Room');
const { getAvailableRooms } = require('../services/availabilityService');
const { calculateStayFare } = require('../services/pricingService');

const extractUploadedImages = (req, imageUrlInput) => {
  const newUrls = [];

  if (req.files && req.files.length > 0) {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol;
    const host = req.get('host');

    req.files.forEach((f) => {
      if (f.path && /^https?:\/\//i.test(f.path)) {
        newUrls.push(f.path);
      } else if (f.secure_url) {
        newUrls.push(f.secure_url);
      } else if (f.filename) {
        newUrls.push(`${protocol}://${host}/uploads/${f.filename}`);
      }
    });
  }

  if (imageUrlInput && typeof imageUrlInput === 'string' && imageUrlInput.trim()) {
    imageUrlInput
      .split(',')
      .map((u) => u.trim())
      .filter(Boolean)
      .forEach((u) => newUrls.push(u));
  }

  return newUrls;
};

exports.getAllRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find({ isActive: true }).sort({ pricePerNight: -1, createdAt: 1 });
    res.json({ success: true, rooms });
  } catch (err) {
    next(err);
  }
};

exports.checkAvailability = async (req, res, next) => {
  try {
    const {
      checkIn,
      checkOut,
      roomsBooked = 1,
      extraBeds = 0,
      reservationType = 'individual',
    } = req.query;
    const availableRooms = await getAvailableRooms(checkIn, checkOut);

    const enriched = await Promise.all(
      availableRooms.map(async (room) => {
        const fare = await calculateStayFare({
          room,
          checkInStr: checkIn,
          checkOutStr: checkOut,
          roomsBooked: Number(roomsBooked),
          extraBeds: Number(extraBeds),
          reservationType,
        });
        return { ...room, fare };
      })
    );

    res.json({ success: true, rooms: enriched });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.createRoom = async (req, res, next) => {
  try {
    const {
      name,
      tagline,
      description,
      pricePerNight = 2800,
      weekendPricePerNight = 2800,
      extraBedPrice = 500,
      maxAdults = 4,
      maxExtraBeds = 2,
      totalUnits = 2,
      amenities,
      imageUrl,
    } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        success: false,
        message: 'Room name and description are required.',
      });
    }

    const baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const images = extractUploadedImages(req, imageUrl);
    const parsedAmenities =
      typeof amenities === 'string'
        ? amenities.split(',').map((a) => a.trim()).filter(Boolean)
        : Array.isArray(amenities)
        ? amenities
        : [];

    const room = await Room.create({
      name: name.trim(),
      slug,
      tagline: tagline?.trim() || 'Breezy Garden-View Retreat near Malvan Coast',
      description: description.trim(),
      pricePerNight: Number(pricePerNight),
      weekendPricePerNight: Number(weekendPricePerNight),
      extraBedPrice: Number(extraBedPrice),
      maxAdults: Number(maxAdults),
      maxExtraBeds: Number(maxExtraBeds),
      totalUnits: Number(totalUnits),
      amenities: parsedAmenities,
      images,
      isActive: true,
    });

    res.status(201).json({ success: true, room });
  } catch (err) {
    next(err);
  }
};

exports.updateRoom = async (req, res, next) => {
  try {
    const setFields = { ...req.body };
    const imageUrlInput = setFields.imageUrl;
    delete setFields.images;
    delete setFields.imageUrl;

    if (setFields.pricePerNight !== undefined) {
      setFields.pricePerNight = Number(setFields.pricePerNight);
    }
    if (setFields.weekendPricePerNight !== undefined) {
      setFields.weekendPricePerNight = Number(setFields.weekendPricePerNight);
    }
    if (setFields.totalUnits !== undefined) {
      setFields.totalUnits = Number(setFields.totalUnits);
    }
    if (setFields.extraBedPrice !== undefined) {
      setFields.extraBedPrice = Number(setFields.extraBedPrice);
    }

    const newUrls = extractUploadedImages(req, imageUrlInput);

    const updateQuery = { $set: setFields };
    if (newUrls.length > 0) {
      updateQuery.$push = { images: { $each: newUrls } };
    }

    const room = await Room.findByIdAndUpdate(req.params.id, updateQuery, { new: true });
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found.' });
    }

    res.json({ success: true, room });
  } catch (err) {
    next(err);
  }
};
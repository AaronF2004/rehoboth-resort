const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Room = require('../models/Room');

dotenv.config();

const seed = async () => {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || 'owner@rehobothresort.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: process.env.ADMIN_NAME || 'Rehoboth Owner',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'ChangeMe@123',
      role: 'owner',
    });
    console.log(`Owner account created: ${adminEmail}`);
  }

  const sharedImages = [
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
  ];

  const defaultRooms = [
    {
      name: 'Deluxe Garden-View AC Room',
      slug: 'deluxe-garden-ac-room',
      tagline: 'Spacious family sanctuary overlooking the landscaped lawn',
      description:
        'Thoughtfully designed for families and coastal travelers, our spacious air-conditioned rooms feature plush bedding, modern en-suite baths, garden views, and serene evening ambiance just minutes from Chivla Beach and Malvan Jetty.',
      pricePerNight: 3300,
      weekendPricePerNight: 3300,
      extraBedPrice: 500,
      maxAdults: 4,
      maxExtraBeds: 2,
      totalUnits: 2,
      amenities: [
        'Split Air Conditioning',
        'Garden Lawn Access',
        'Complimentary Wi-Fi',
        'Private Parking',
        '24/7 Power Backup',
        'Homemade Malvani Dining on Request',
      ],
      images: sharedImages,
      isActive: true,
    },
    {
      name: 'Deluxe Garden-View Non-AC Room',
      slug: 'deluxe-garden-view-non-ac-room',
      tagline: 'Breezy Non-AC Coastal Retreat Overlooking the Landscaped Lawn',
      description:
        'Thoughtfully designed for families and coastal travelers, our spacious non-AC rooms feature high-speed ceiling fans, natural coastal breeze, plush bedding, modern en-suite baths, and garden views minutes from Chivla Beach and Malvan Jetty.',
      pricePerNight: 2800,
      weekendPricePerNight: 2800,
      extraBedPrice: 500,
      maxAdults: 4,
      maxExtraBeds: 2,
      totalUnits: 2,
      amenities: [
        'High-Speed Ceiling Fan',
        'Garden Lawn Access',
        'Complimentary Wi-Fi',
        'Private Parking',
        '24/7 Power Backup',
        'Homemade Malvani Dining on Request',
      ],
      images: sharedImages,
      isActive: true,
    },
  ];

  for (const roomData of defaultRooms) {
    await Room.findOneAndUpdate(
      { slug: roomData.slug },
      { $setOnInsert: roomData },
      { upsert: true, new: true }
    );
  }

  console.log('Rehoboth Resort rooms verified (2 AC @ ₹3,300 + 2 Non-AC @ ₹2,800).');
  process.exit(0);
};

seed();
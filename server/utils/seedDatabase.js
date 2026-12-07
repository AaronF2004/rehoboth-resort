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

  const count = await Room.countDocuments();
  if (count === 0) {
    await Room.insertMany([
      {
        name: 'Deluxe Garden-View AC Room',
        slug: 'deluxe-garden-ac-room',
        tagline: 'Spacious family sanctuary overlooking the landscaped lawn',
        description:
          'Thoughtfully designed for families and coastal travelers, our spacious air-conditioned rooms feature plush bedding, modern en-suite baths, garden views, and serene evening ambiance just minutes from Chivla Beach and Malvan Jetty.',
        pricePerNight: 2800,
        weekendPricePerNight: 3300,
        extraBedPrice: 500,
        maxAdults: 4,
        maxExtraBeds: 2,
        totalUnits: 4,
        amenities: [
          'Split Air Conditioning',
          'Garden Lawn Access',
          'Complimentary Wi-Fi',
          'Private Parking',
          '24/7 Power Backup',
          'Homemade Malvani Dining on Request',
        ],
        images: [
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        ],
      },
    ]);
    console.log('Rehoboth Resort rooms seeded.');
  }

  process.exit(0);
};

seed();
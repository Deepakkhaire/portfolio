
import 'dotenv/config';

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import connectDB from '../config/db.js';
import Admin from '../models/admin.model.js';

const createAdmin = async () => {

  try {
    await connectDB();

    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password || password.length < 8) {
      throw new Error(
        'Admin name, email and password of at least 12 characters are required'
      );
    }

    const isExist = await Admin.findOne({ email });

    if (isExist) {
      console.log('Admin already exists');
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await Admin.create({
      name,
      email,
      passwordHash,
      role: 'admin'
    });

    console.log('Admin created successfully');

  } catch (error) {

    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;

  } finally {

    await mongoose.disconnect();

  }

};

createAdmin();

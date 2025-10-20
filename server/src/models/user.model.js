import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  // Stores the user's IMAP credentials (always encrypt in a real app)
  imapConfig: {
    user: { type: String, required: true },
    password: { type: String, required: true }, // Store encrypted!
    host: { type: String, required: true },
    port: { type: Number, default: 993 },
    tls: { type: Boolean, default: true },
  },
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

export const User = mongoose.model('User', userSchema);
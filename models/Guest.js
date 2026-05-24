import mongoose from 'mongoose';

// Lazy schema definition - no env dependencies
const GuestSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  name_lower: {
    type: String,
    required: true,
    index: true,
  },
  table: {
    type: Number,
    required: true,
  },
  reservedTable: {
    type: String,
    default: '',
  },
});

// Safe model export for Next.js hot reload
const Guest = mongoose.models.Guest || mongoose.model('Guest', GuestSchema);

export default Guest;

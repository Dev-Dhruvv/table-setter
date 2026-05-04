import mongoose from 'mongoose';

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
});

export default mongoose.models.Guest || mongoose.model('Guest', GuestSchema);

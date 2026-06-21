import mongoose from 'mongoose';

const RecordSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this record.'],
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  }
}, {
  timestamps: true,
});

export default mongoose.models.Record || mongoose.model('Record', RecordSchema);

import mongoose from 'mongoose';

const agendaSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  // This will store the ID in the vector database
  vectorId: {
    type: String,
  },
});

export const Agenda = mongoose.model('Agenda', agendaSchema);
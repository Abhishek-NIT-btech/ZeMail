import { Agenda } from '../models/agenda.model.js';
import { storeAgendaVector } from '../services/vector.service.js';

// @desc    Add a new agenda item
// @route   POST /api/agenda
export const addAgendaItem = async (req, res, next) => {
  try {
    const { text } = req.body;
    const userId = req.userId; // From protect middleware

    const agendaItem = new Agenda({
      user: userId,
      text: text,
    });

    // 1. Save to MongoDB
    const savedItem = await agendaItem.save();

    // 2. Store in Vector DB (async)
    // We pass the full Mongo doc so the vector service
    // can use its _id as the vector ID.
    storeAgendaVector(savedItem);

    res.status(201).json(savedItem);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all agenda items for a user
// @route   GET /api/agenda
export const getAgendaItems = async (req, res, next) => {
  try {
    const userId = req.userId; // From protect middleware
    const items = await Agenda.find({ user: userId });
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
};
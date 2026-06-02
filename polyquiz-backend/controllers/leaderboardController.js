import User from '../models/User.js';

export const getLeaderboard = async (req, res) => {
  try {
    const topPlayers = await User.find({})
      .sort({ bestScore: -1 })
      .limit(10)
      .select('pseudo bestScore -_id');

    res.json(topPlayers);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors du chargement du leaderboard' });
  }
};
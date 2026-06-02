import User from '../models/User.js';

export const updateScore = async (req, res) => {
  try {
    const { score } = req.body;
    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ message: 'Score invalide' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });

    if (score > user.bestScore) {
      user.bestScore = score;
      await user.save();
    }

    res.json({ bestScore: user.bestScore });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
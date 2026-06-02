import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const login = async (req, res) => {
  try {
    let { pseudo } = req.body;
    if (!pseudo || typeof pseudo !== 'string') {
      return res.status(400).json({ message: 'Pseudo requis' });
    }

    pseudo = pseudo.trim().toLowerCase();

    let user = await User.findOne({ pseudo });
    if (!user) {
      user = await User.create({ pseudo });
    }

    const token = jwt.sign(
      { id: user._id, pseudo: user.pseudo },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({
      token,
      user: {
        pseudo: user.pseudo,
        bestScore: user.bestScore
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('pseudo bestScore');
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
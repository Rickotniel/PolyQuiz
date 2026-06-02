import Question from '../models/Question.js';

export const getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find().lean();
    // Transformation pour correspondre au format attendu par le front
    const formatted = questions.map(q => ({
      id: q._id,
      categorie: q.categorie,
      libelle: q.libelle,
      options: q.options,
      bonne_reponse: q.bonne_reponse
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des questions' });
  }
};
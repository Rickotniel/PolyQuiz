import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  categorie: {
    type: String,
    required: [true, 'La catégorie est obligatoire'],
  },
  libelle: {
    type: String,
    required: [true, 'Le libellé est obligatoire'],
  },
  options: {
    type: [String],
    required: true,
    validate: [arr => arr.length >= 2, 'Au moins deux options'],
  },
  bonne_reponse: {
    type: String,
    required: true,
  },
});

export default mongoose.model('Question', questionSchema);
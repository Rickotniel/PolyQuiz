import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Question from './models/Question.js';

dotenv.config();
connectDB();

const questionsData = [
  {
    categorie: "Formule 1",
    libelle: "Quel pilote a remporté le Championnat du Monde de Formule 1 pour la première fois en 2021 ?",
    options: ["Lewis Hamilton", "Max Verstappen", "Charles Leclerc", "Valtteri Bottas"],
    bonne_reponse: "Max Verstappen"
  },
  {
    categorie: "Formule 1",
    libelle: "Quelle écurie Max Verstappen représente-t-il en Formule 1 ?",
    options: ["Mercedes AMG", "Scuderia Ferrari", "Red Bull Racing", "McLaren F1"],
    bonne_reponse: "Red Bull Racing"
  },
  {
    categorie: "MotoGP",
    libelle: "Quel pilote surnommé 'The Doctor' a remporté 9 titres de Champion du Monde toutes catégories confondues ?",
    options: ["Marc Márquez", "Jorge Lorenzo", "Valentino Rossi", "Casey Stoner"],
    bonne_reponse: "Valentino Rossi"
  },
  {
    categorie: "MotoGP",
    libelle: "Quelle est la nationalité du champion MotoGP Francesco 'Pecco' Bagnaia ?",
    options: ["Espagnole", "Française", "Portugaise", "Italienne"],
    bonne_reponse: "Italienne"
  },
  {
    categorie: "NBA",
    libelle: "Combien de titres NBA LeBron James a-t-il remportés au total en carrière ?",
    options: ["2", "3", "4", "5"],
    bonne_reponse: "4"
  },
  {
    categorie: "NBA",
    libelle: "Quelle franchise NBA détient le record du plus grand nombre de titres de champion ?",
    options: ["Los Angeles Lakers", "Chicago Bulls", "Boston Celtics", "Golden State Warriors"],
    bonne_reponse: "Boston Celtics"
  },
  {
    categorie: "Manga / Anime",
    libelle: "Quel est l'auteur du manga 'One Piece', l'œuvre la plus vendue de l'histoire ?",
    options: ["Masashi Kishimoto", "Tite Kubo", "Akira Toriyama", "Eiichiro Oda"],
    bonne_reponse: "Eiichiro Oda"
  },
  {
    categorie: "Manga / Anime",
    libelle: "Dans quel anime retrouve-t-on le personnage de Ichigo Kurosaki, un 'Shinigami Substitut' ?",
    options: ["Naruto", "Fairy Tail", "Bleach", "Dragon Ball Z"],
    bonne_reponse: "Bleach"
  },
  {
    categorie: "Manga / Anime",
    libelle: "Quel est le nom du démon renard scellé à l'intérieur de Naruto Uzumaki ?",
    options: ["Shukaku", "Kurama", "Gyūki", "Matatabi"],
    bonne_reponse: "Kurama"
  },
  {
    categorie: "Manga / Anime",
    libelle: "Dans 'Attack on Titan', quel est le nom du protagoniste principal ?",
    options: ["Levi Ackerman", "Armin Arlert", "Eren Yeager", "Jean Kirstein"],
    bonne_reponse: "Eren Yeager"
  }
];

const seedDB = async () => {
  try {
    await Question.deleteMany();
    await Question.insertMany(questionsData);
    console.log('✅ Base de données seedée avec 10 questions');
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur lors du seeding :', err);
    process.exit(1);
  }
};

seedDB();
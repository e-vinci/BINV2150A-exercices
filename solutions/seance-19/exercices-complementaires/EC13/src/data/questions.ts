import type { Question } from "../models/questions";

export const questions: Question[] = [
  {
    id: 1,
    text: "Quelle est la capitale de la Belgique ?",
    choices: ["Anvers", "Bruxelles", "Liège", "Gand"],
    answerIndex: 1,
  },
  {
    id: 2,
    text: "Combien de continents compte-t-on habituellement ?",
    choices: ["5", "6", "7", "8"],
    answerIndex: 2,
  },
  {
    id: 3,
    text: "Quelle planète est la plus proche du Soleil ?",
    choices: ["Vénus", "Mars", "Terre", "Mercure"],
    answerIndex: 3,
  },
  {
    id: 4,
    text: "Qui a peint la Joconde ?",
    choices: ["Léonard de Vinci", "Michel-Ange", "Raphaël", "Picasso"],
    answerIndex: 0,
  },
  {
    id: 5,
    text: "Quel est le plus grand océan du monde ?",
    choices: ["Atlantique", "Indien", "Pacifique", "Arctique"],
    answerIndex: 2,
  },
];

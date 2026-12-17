// SOLUTION EC18 - étape 3 : fichier ajouté (contrôleur monté sur /users dans app.ts)
import { Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { AuthenticatedRequest } from "../models/auth.model";
import { BookDTO } from "../models/book.model";
import { AuthService } from "../services/auth.service";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";

export const usersController = Router();

/**
 * GET /users/me/loans
 * Renvoie les livres empruntés par l'utilisateur connecté (401 sans token valide)
 */
usersController.get("/me/loans", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[GET] /users/me/loans");

  // req.user est forcément défini ici : le middleware authorize a répondu 401 sinon
  const loansDTO: BookDTO[] = BooksService.getByBorrower(req.user!.id).map(BooksMapper.toDTO);
  return res.status(200).json(loansDTO);
});

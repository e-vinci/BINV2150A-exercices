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
 * Les livres empruntés par l'utilisateur connecté
 */
usersController.get("/me/loans", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[GET] /users/me/loans");

  const user = req.user!;
  const books = BooksService.getByBorrower(user.id);

  const booksDTO: BookDTO[] = [];
  for (const book of books) {
    booksDTO.push(BooksMapper.toDTO(book));
  }
  return res.status(200).json(booksDTO);
});
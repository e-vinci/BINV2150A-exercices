import { Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { AuthenticatedRequest } from "../models/auth.model";
import { AuthService } from "../services/auth.service";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";

export const usersController = Router();

usersController.get("/me/loans", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[GET] /users/me/loans");

  const user = req.user!;

  const books = BooksService.getByBorrower(user.id);
  return res.status(200).json(books.map(BooksMapper.toDTO));
});

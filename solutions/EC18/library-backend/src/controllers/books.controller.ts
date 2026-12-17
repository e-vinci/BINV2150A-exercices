import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { BookDTO } from "../models/book.model";
import { AuthenticatedRequest } from "../models/auth.model";
import { ERole } from "../models/user.model";
import { AuthService } from "../services/auth.service";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";
import { isNewBookDTO } from "../utils/guards";

export const booksController = Router();

booksController.get("/", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books");

  const books = BooksService.getAll();
  const booksDTO: BookDTO[] = [];
  for (const book of books) {
    booksDTO.push(BooksMapper.toDTO(book));
  }
  return res.status(200).json(booksDTO);
});

booksController.get("/:id", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books/:id");

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  return res.status(200).json(BooksMapper.toDTO(book));
});

booksController.post("/", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[POST] /books");

  const body: unknown = req.body;
  if (!isNewBookDTO(body)) return res.sendStatus(400);

  const book = BooksService.create(BooksMapper.fromNewDTO(body));
  if (!book) return res.sendStatus(500);

  return res.status(201).json(BooksMapper.toDTO(book));
});

booksController.delete("/:id", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[DELETE] /books/:id");

  const user = req.user!;
  if (user.role !== ERole.ADMIN) return res.sendStatus(403);

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  if (!BooksService.delete(id)) return res.sendStatus(500);

  return res.sendStatus(204);
});

booksController.put("/:id/borrow", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[PUT] /books/:id/borrow");

  const user = req.user!;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  if (book.borrowerId !== null) return res.sendStatus(409);

  if (!BooksService.setBorrower(id, user.id)) return res.sendStatus(500);

  return res.sendStatus(204);
});


booksController.put("/:id/return", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[PUT] /books/:id/return");

  const user = req.user!;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  if (book.borrowerId !== user.id && user.role !== ERole.ADMIN) return res.sendStatus(403);

  if (book.borrowerId === null) return res.sendStatus(409); // un admin rend un livre qui n'est pas emprunté

  if (!BooksService.setBorrower(id, null)) return res.sendStatus(500);

  return res.sendStatus(204);
});
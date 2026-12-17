import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { BookDTO } from "../models/book.model";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";
import { isNewBookDTO } from "../utils/guards";

export const booksController = Router();

/**
 * GET /books
 * Tous les livres
 */
booksController.get("/", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books");

  const books = BooksService.getAll();
  const booksDTO: BookDTO[] = [];
  for (const book of books) {
    booksDTO.push(BooksMapper.toDTO(book));
  }
  return res.status(200).json(booksDTO);
});

/**
 * GET /books/:id
 * Un livre (404 s'il n'existe pas)
 */
booksController.get("/:id", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books/:id");

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  return res.status(200).json(BooksMapper.toDTO(book));
});

/**
 * POST /books
 * Crée un livre (400 si le corps est invalide, 201 sinon)
 */
booksController.post("/", (req: Request, res: Response) => {
  LoggerService.info("[POST] /books");

  const body: unknown = req.body;
  if (!isNewBookDTO(body)) return res.sendStatus(400);

  const book = BooksService.create(BooksMapper.fromNewDTO(body));
  if (!book) return res.sendStatus(500);

  return res.status(201).json(BooksMapper.toDTO(book));
});

/**
 * DELETE /books/:id
 * Supprime un livre (204, ou 404 s'il n'existe pas)
 */
booksController.delete("/:id", (req: Request, res: Response) => {
  LoggerService.info("[DELETE] /books/:id");

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  if (!BooksService.delete(id)) return res.sendStatus(500);

  return res.sendStatus(204);
});
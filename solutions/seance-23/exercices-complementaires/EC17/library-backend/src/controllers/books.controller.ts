import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { BookDTO } from "../models/book.model";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";
import { isNewBookDTO } from "../utils/guards";

export const booksController = Router();

booksController.get("/", (_req: Request, res: Response) => {
  LoggerService.info("[GET] /books");

  const books = BooksService.getAll();
  return res.status(200).json(books.map(BooksMapper.toDTO));
});

booksController.get("/:id", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books/:id");

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  const book = BooksService.getById(id);
  if (!book) return res.sendStatus(404);

  const bookDTO: BookDTO = BooksMapper.toDTO(book);
  return res.status(200).json(bookDTO);
});

booksController.post("/", (req: Request, res: Response) => {
  LoggerService.info("[POST] /books");

  const body: unknown = req.body;
  if (!isNewBookDTO(body)) return res.sendStatus(400);

  const book = BooksService.create(BooksMapper.fromNewDTO(body));
  if (!book) return res.sendStatus(500);

  const bookDTO: BookDTO = BooksMapper.toDTO(book);
  return res.status(201).json(bookDTO);
});

booksController.delete("/:id", (req: Request, res: Response) => {
  LoggerService.info("[DELETE] /books/:id");

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.sendStatus(400);

  if (!BooksService.getById(id)) return res.sendStatus(404);

  if (!BooksService.delete(id)) return res.sendStatus(500);

  return res.sendStatus(204);
});

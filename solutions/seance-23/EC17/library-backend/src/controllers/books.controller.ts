// SOLUTION EC16 - étapes 2 et 3 : fichier ajouté (contrôleur de la ressource books, monté sur /books dans app.ts)
import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { BookDTO } from "../models/book.model";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";
import { isNewBookDTO } from "../utils/guards";

export const booksController = Router();

/**
 * GET /books
 * Renvoie tous les livres
 */
booksController.get("/", (_req: Request, res: Response) => {
  LoggerService.info("[GET] /books");

  const booksDTO: BookDTO[] = BooksService.getAll().map(BooksMapper.toDTO);
  return res.status(200).json(booksDTO);
});

/**
 * GET /books/:id
 * Renvoie un livre, 404 si l'id est inconnu
 */
booksController.get("/:id", (req: Request, res: Response) => {
  LoggerService.info("[GET] /books/:id");

  const book = BooksService.getById(Number(req.params.id)); // un id non numérique donne NaN : aucun livre, donc 404
  if (!book) return res.sendStatus(404);

  const bookDTO: BookDTO = BooksMapper.toDTO(book);
  return res.status(200).json(bookDTO);
});

/**
 * POST /books
 * Crée un livre disponible : 400 si le corps est invalide, sinon 201 et le livre créé
 */
booksController.post("/", (req: Request, res: Response) => {
  LoggerService.info("[POST] /books");

  const body: unknown = req.body;
  if (!isNewBookDTO(body)) return res.sendStatus(400);

  const book = BooksService.create(BooksMapper.fromNewDTO(body));
  if (!book) return res.sendStatus(500); // fichier impossible à écrire

  const bookDTO: BookDTO = BooksMapper.toDTO(book);
  return res.status(201).json(bookDTO);
});

/**
 * DELETE /books/:id
 * Supprime un livre : 204, ou 404 si l'id est inconnu
 */
booksController.delete("/:id", (req: Request, res: Response) => {
  LoggerService.info("[DELETE] /books/:id");

  const id = Number(req.params.id); // NaN pour un id non numérique : aucun livre, donc 404
  if (!BooksService.getById(id)) return res.sendStatus(404);
  if (!BooksService.delete(id)) return res.sendStatus(500); // fichier impossible à écrire

  return res.sendStatus(204);
});

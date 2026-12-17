// SOLUTION EC16 - étapes 2 et 3 : fichier ajouté (contrôleur de la ressource books, monté sur /books dans app.ts)
import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { AuthenticatedRequest } from "../models/auth.model"; // SOLUTION EC18 - étapes 1 et 2
import { BookDTO } from "../models/book.model";
import { ERole } from "../models/user.model"; // SOLUTION EC18 - étape 2
import { AuthService } from "../services/auth.service"; // SOLUTION EC18 - étapes 1 et 2 : middlewares du boilerplate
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
 * Crée un livre disponible : 401 sans token valide, 400 si le corps est invalide, sinon 201 et le livre créé
 */
// SOLUTION EC18 - étape 1 : réservé aux utilisateurs connectés (AuthService.authorize répond 401 sinon)
booksController.post("/", AuthService.authorize, (req: Request, res: Response) => {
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
 * Supprime un livre : 401 sans token valide, 403 si l'utilisateur n'est pas administrateur, 404 si l'id est inconnu, sinon 204
 */
// SOLUTION EC18 - étape 1 : réservé aux administrateurs (authorize : 401, puis isAdmin : 403)
booksController.delete("/:id", AuthService.authorize, AuthService.isAdmin, (req: Request, res: Response) => {
  LoggerService.info("[DELETE] /books/:id");

  const id = Number(req.params.id); // NaN pour un id non numérique : aucun livre, donc 404
  if (!BooksService.getById(id)) return res.sendStatus(404);
  if (!BooksService.delete(id)) return res.sendStatus(500); // fichier impossible à écrire

  return res.sendStatus(204);
});

// SOLUTION EC18 - étape 2 : emprunt d'un livre par l'utilisateur connecté
/**
 * PUT /books/:id/borrow
 * Emprunte un livre : 401 sans token valide, 404 si l'id est inconnu, 409 s'il est déjà emprunté, sinon 204
 */
booksController.put("/:id/borrow", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[PUT] /books/:id/borrow");

  const book = BooksService.getById(Number(req.params.id));
  if (!book) return res.sendStatus(404);
  if (book.borrowerId !== null) return res.sendStatus(409);

  // req.user est forcément défini ici : le middleware authorize a répondu 401 sinon
  if (!BooksService.setBorrower(book.id, req.user!.id)) return res.sendStatus(500); // fichier impossible à écrire

  return res.sendStatus(204);
});

// SOLUTION EC18 - étape 2 : retour d'un livre par son emprunteur ou par un administrateur
/**
 * PUT /books/:id/return
 * Rend un livre : 401 sans token valide, 404 si l'id est inconnu, 409 s'il n'est pas emprunté,
 * 403 si l'utilisateur n'est ni l'emprunteur ni un administrateur, sinon 204
 */
booksController.put("/:id/return", AuthService.authorize, (req: AuthenticatedRequest, res: Response) => {
  LoggerService.info("[PUT] /books/:id/return");

  const book = BooksService.getById(Number(req.params.id));
  if (!book) return res.sendStatus(404);
  if (book.borrowerId === null) return res.sendStatus(409); // rien à rendre

  // req.user est forcément défini ici : le middleware authorize a répondu 401 sinon
  if (book.borrowerId !== req.user!.id && req.user!.role !== ERole.ADMIN) return res.sendStatus(403);

  if (!BooksService.setBorrower(book.id, null)) return res.sendStatus(500); // fichier impossible à écrire

  return res.sendStatus(204);
});

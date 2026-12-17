// SOLUTION EC16 - étape 2 : fichier ajouté (BooksService : lecture et écriture de data/books.json via AbstractService)
import { BooksMapper } from "../mappers/books.mapper";
import { Book, BookDBO, NewBook } from "../models/book.model";
import { AbstractService } from "./abstract.service";

export class BooksService extends AbstractService {
  protected static dbPath: string = "data/books.json";

  private static readBooksDB(): Book[] {
    return BooksService.readDB<BookDBO, Book>(BooksMapper.fromDBO);
  }

  private static writeBooksDB(books: Book[]): boolean {
    return BooksService.writeDB<Book, BookDBO>(books, BooksMapper.toDBO);
  }

  /** Tous les livres */
  static getAll(): Book[] {
    return this.readBooksDB();
  }

  /** Un livre par son id, ou undefined s'il n'existe pas */
  static getById(id: number): Book | undefined {
    return this.readBooksDB().find((book) => book.id === id);
  }

  // SOLUTION EC18 - étape 3 : les livres empruntés par un utilisateur
  /** Les livres dont l'emprunteur est l'utilisateur indiqué */
  static getByBorrower(userId: number): Book[] {
    return this.readBooksDB().filter((book) => book.borrowerId === userId);
  }

  /**
   * Crée un livre, toujours disponible au départ.
   * @returns le livre créé, ou undefined si le fichier n'a pas pu être écrit
   */
  static create(newBook: NewBook): Book | undefined {
    const books = this.readBooksDB();
    const book: Book = { id: BooksService.getNextId(books), ...newBook, borrowerId: null }; // SOLUTION EC18 - étape 2 : disponible = sans emprunteur
    return this.writeBooksDB([...books, book]) ? book : undefined;
  }

  /**
   * Supprime un livre (le contrôleur a déjà vérifié qu'il existe).
   * @returns false si le fichier n'a pas pu être écrit
   */
  static delete(id: number): boolean {
    return this.writeBooksDB(this.readBooksDB().filter((book) => book.id !== id));
  }

  // SOLUTION EC18 - étape 2 : emprunt et retour (le contrôleur a déjà vérifié l'existence du livre et les droits)
  /**
   * Enregistre l'emprunteur d'un livre ; null le rend disponible.
   * @returns false si le fichier n'a pas pu être écrit
   */
  static setBorrower(id: number, borrowerId: number | null): boolean {
    return this.writeBooksDB(this.readBooksDB().map((book) => (book.id === id ? { ...book, borrowerId } : book)));
  }
}

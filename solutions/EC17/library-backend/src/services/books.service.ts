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
    const books = this.readBooksDB();
    for (const book of books) {
      if (book.id === id) {
        return book;
      }
    }
    return undefined;
  }

  
  static create(newBook: NewBook): Book | undefined {
    const books = this.readBooksDB();

    const book: Book = {
      id: BooksService.getNextId(books),
      title: newBook.title,
      author: newBook.author,
      year: newBook.year,
      available: true,
    };

    books.push(book);
    if (!this.writeBooksDB(books)) {
      return undefined;
    }
    return book;
  }

 
  static delete(id: number): boolean {
    const books = this.readBooksDB();
    const index = books.findIndex((book) => book.id === id);
    if (index === -1) return false;

    books.splice(index, 1);
    return this.writeBooksDB(books);
  }
}
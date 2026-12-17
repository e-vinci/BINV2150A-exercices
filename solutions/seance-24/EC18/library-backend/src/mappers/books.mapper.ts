// SOLUTION EC16 - étape 2 : fichier ajouté (conversions DBO <-> métier -> DTO, sur le modèle de UsersMapper)
import { Book, BookDBO, BookDTO, NewBook, NewBookDTO } from "../models/book.model";

export class BooksMapper {
  static fromDBO(dbo: BookDBO): Book {
    return {
      id: dbo.id,
      title: dbo.title,
      author: dbo.author,
      year: dbo.year,
      borrowerId: dbo.borrower_id, // SOLUTION EC18 - étape 2
    };
  }

  static toDBO(book: Book): BookDBO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      borrower_id: book.borrowerId, // SOLUTION EC18 - étape 2
    };
  }

  static toDTO(book: Book): BookDTO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      borrowerId: book.borrowerId, // SOLUTION EC18 - étape 2
    };
  }

  static fromNewDTO(dto: NewBookDTO): NewBook {
    return {
      title: dto.title,
      author: dto.author,
      year: dto.year,
    };
  }
}

// SOLUTION EC16 - étape 2 : fichier ajouté (conversions DBO <-> métier -> DTO, sur le modèle de UsersMapper)
import { Book, BookDBO, BookDTO, NewBook, NewBookDTO } from "../models/book.model";

export class BooksMapper {
  static fromDBO(dbo: BookDBO): Book {
    return {
      id: dbo.id,
      title: dbo.title,
      author: dbo.author,
      year: dbo.year,
      available: dbo.available,
    };
  }

  static toDBO(book: Book): BookDBO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      available: book.available,
    };
  }

  static toDTO(book: Book): BookDTO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      available: book.available,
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

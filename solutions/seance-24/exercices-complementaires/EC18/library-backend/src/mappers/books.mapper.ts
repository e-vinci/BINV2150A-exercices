import { Book, BookDBO, BookDTO, NewBook, NewBookDTO } from "../models/book.model";

export class BooksMapper {
  static fromDBO(dbo: BookDBO): Book {
    return {
      id: dbo.id,
      title: dbo.title,
      author: dbo.author,
      year: dbo.year,
      borrowerId: dbo.borrower_id,
    };
  }

  static toDBO(book: Book): BookDBO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      borrower_id: book.borrowerId,
    };
  }

  static toDTO(book: Book): BookDTO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      borrowerId: book.borrowerId,
    };
  }

  static fromNewDTO(dto: NewBookDTO): NewBook {
    return {
      title: dto.title,
      author: dto.author,
      year: dto.year,
      borrowerId: null,
    };
  }
}

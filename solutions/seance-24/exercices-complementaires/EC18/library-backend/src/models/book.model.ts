export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null;
}

export interface BookDBO {
  id: number;
  title: string;
  author: string;
  year: number;
  borrower_id: number | null;
}

export interface BookDTO {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null;
}

export type NewBook = Omit<Book, "id">;

export interface NewBookDTO {
  title: string;
  author: string;
  year: number;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

export interface BookDBO {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

export interface BookDTO {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

export type NewBook = Omit<Book, "id">;

export interface NewBookDTO {
  title: string;
  author: string;
  year: number;
}

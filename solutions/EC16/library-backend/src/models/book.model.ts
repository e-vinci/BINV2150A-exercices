export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

export interface NewBook {
  title: string;
  author: string;
  year: number;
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

export interface NewBookDTO {
  title: string;
  author: string;
  year: number;
}
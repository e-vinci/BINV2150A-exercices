export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  borrowerId: number | null; // null = disponible
}

export interface NewBook {
  title: string;
  author: string;
  year: number;
}
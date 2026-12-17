// SOLUTION EC15 - étape 4 : fichier ajouté (liste des livres, chacun avec son état « disponible » ou « emprunté »)
import { Link } from "react-router";
import type { Book } from "../models/book";

interface BookListProps {
  books: Book[];
}

const BookList = ({ books }: BookListProps) => (
  <ul className="book-list">
    {books.map((book) => (
      <li key={book.id}>
        <Link to={`/books/${book.id}`}>{book.title}</Link>, {book.author} ({book.year}) :{" "}
        {/* SOLUTION EC18 - étape 4 : disponible = sans emprunteur */}
        <span className={book.borrowerId === null ? "available" : "borrowed"}>
          {book.borrowerId === null ? "disponible" : "emprunté"}
        </span>
      </li>
    ))}
  </ul>
);

export default BookList;

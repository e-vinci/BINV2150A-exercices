import express, { Express, Request, Response } from "express";
import { authController } from "./controllers/auth.controller";
import { booksController } from "./controllers/books.controller"; // SOLUTION EC16 - étape 2 : contrôleur des livres
import { usersController } from "./controllers/users.controller"; // SOLUTION EC18 - étape 3 : contrôleur de /users/me/loans

export const app: Express = express();

// Parse les corps de requête JSON (req.body)
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("API is running");
});

// SOLUTION EC17 - étape 1 : POST /auth/register, POST /auth/login ({ token }) et GET /auth/me sont fournies par le boilerplate (AuthService, UsersService) ; testées avec http/auth.http
app.use("/auth", authController);
app.use("/books", booksController); // SOLUTION EC16 - étape 2 : ressource books montée sur /books
app.use("/users", usersController); // SOLUTION EC18 - étape 3 : GET /users/me/loans

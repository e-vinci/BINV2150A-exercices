import type { Category } from "../models/category";

const API_URL = "http://localhost:3001";

export const getCategories = async (): Promise<Category[]>=> {
    const reponse = await fetch (`${API_URL}/categories`);
    if (!reponse.ok) {
        throw new Error(`Error HTTP ${reponse.status}`);
    }
    const categorie = await reponse.json();
    return categorie as Category[];
}
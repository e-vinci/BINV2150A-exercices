import type { Category } from "../models/category";
import { API_URL, checkResponse } from "./api";

export const getCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_URL}/categories`);
  checkResponse(response);
  const data = await response.json();
  return data as Category[]; // affirmation : même contrat que le CategoryDTO du backend (séance 21)
};

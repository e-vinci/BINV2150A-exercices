const FAVORITES_KEY = "miammiam.favorites";

const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((item) => typeof item === "number");

export const loadFavorites = (): number[] => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return isNumberArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveFavorites = (favoriteIds: number[]) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
};
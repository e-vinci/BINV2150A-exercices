import type { Task } from "../models/task";
export type ThemeMode = "light" | "dark";

const THEME_KEY = "ec11.themeMode";


const isThemeMode = (value: unknown): value is ThemeMode =>
  value === "light" || value === "dark";

export const loadThemeMode = (): ThemeMode => {
  const stored = localStorage.getItem(THEME_KEY);
  return isThemeMode(stored) ? stored : "light";
};

export const saveThemeMode = (mode: ThemeMode): void => {
  localStorage.setItem(THEME_KEY, mode);
};

const TASKS_KEY = "ec11.tasks";

const isTask = (value: unknown): value is Task => {
  if (typeof value !== "object" || value === null) return false;
  const task = value as Record<string, unknown>;
  return (
    typeof task.id === "number" &&
    typeof task.text === "string" &&
    typeof task.done === "boolean"
  );
};

const isTaskArray = (value: unknown): value is Task[] =>
  Array.isArray(value) && value.every(isTask);

export const loadTasks = (): Task[] => {
  try {
    const stored = localStorage.getItem(TASKS_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return isTaskArray(parsed) ? parsed : [];
  } catch {
    return []; // JSON invalide
  }
};

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

const NOTE_KEY = "ec11.note";

export const loadNote = (): string => {
  return sessionStorage.getItem(NOTE_KEY) ?? "";
};

export const saveNote = (note: string): void => {
  sessionStorage.setItem(NOTE_KEY, note);
};
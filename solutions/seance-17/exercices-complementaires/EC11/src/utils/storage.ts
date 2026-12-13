import type { Task } from "../pages/TasksPage";

export const loadTheme = () => {
    const stored = localStorage.getItem("ec11.theme");
    if (stored ==="true") return true;
    else return false;
}

export const saveTheme = (theme : boolean) => {
    localStorage.setItem("ec11.theme",JSON.stringify(theme));
}



const TASKS_KEY = "ec11.tasks";

const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isTask = (value: unknown): value is Task =>
    isObject(value) &&
    typeof value.id === "number" &&
    typeof value.text === "string" &&
    typeof value.done === "boolean";

const isTaskArray = (value: unknown): value is Task[] =>
    Array.isArray(value) && value.every(isTask);

export const loadTasks = () => {
    const stored = localStorage.getItem(TASKS_KEY);
    if (stored === null) return [];
    try {
        const parsed: unknown = JSON.parse(stored);
        return isTaskArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const saveTasks = (tasks: Task[]) => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};


const NOTE_KEY = "ec11.note";

export const loadNote = () => sessionStorage.getItem(NOTE_KEY) ?? "";

export const saveNote = (note: string) => {
    sessionStorage.setItem(NOTE_KEY, note);
};

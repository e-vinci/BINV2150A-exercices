import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { Button, Checkbox, Stack, TextField, Typography } from "@mui/material";
import type { Task } from "../models/task";
import { loadTasks, saveTasks } from "../utils/storage";

const TodoList = () => {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [text, setText] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h2">
        Liste de tâches
      </Typography>

      <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit}>
        <TextField
          label="Nouvelle tâche"
          size="small"
          fullWidth
          value={text}
          onChange={handleChange}
        />
        <Button type="submit" variant="contained">
          Ajouter
        </Button>
      </Stack>

      {tasks.length === 0 ? (
        <Typography color="text.secondary">Aucune tâche.</Typography>
      ) : (
        <Stack spacing={1}>
          {tasks.map((task) => (
            <Stack key={task.id} direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Checkbox checked={task.done} onChange={() => toggleTask(task.id)} />
              <Typography
                sx={{
                  flexGrow: 1,
                  textDecoration: task.done ? "line-through" : "none",
                }}
              >
                {task.text}
              </Typography>
              <Button color="error" size="small" onClick={() => deleteTask(task.id)}>
                Supprimer
              </Button>
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  );
};

export default TodoList;
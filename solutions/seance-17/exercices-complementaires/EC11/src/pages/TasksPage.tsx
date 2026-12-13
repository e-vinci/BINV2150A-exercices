import { Button, Checkbox, FormControlLabel, Paper, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState, type SubmitEvent } from "react";
import { loadTasks, saveTasks } from "../utils/storage";

export interface Task {
    id : number,
    text : string,
    done : boolean
}


const TasksPage = () => {
    const [tasks,setTasks] = useState<Task[]>(()=>loadTasks());
    const [text,setText] = useState("");

    useEffect(()=>{
        saveTasks(tasks);
    },[tasks])

    const addTask = (newTask:Task) => {
        setTasks([...tasks,newTask])
    }
    const removeTask = (id : number) => {
        setTasks(tasks.filter((t)=>t.id!==id));
    }
    const toggleTask = (id : number)=>{
        setTasks(tasks.map((t)=>t.id===id ? {...t,done:!t.done} : t))
    }
    
    const handleSubmit = (e:SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if (text.trim() === "") return;
        addTask({id:Date.now(),text:text,done:false})
        setText("");
    }
    return (
  <Stack spacing={2}>
    <Typography variant="h4">Liste des tâches</Typography>

    <Stack component="form" direction="row" spacing={2} onSubmit={handleSubmit}>
      <TextField
        label="Nouvelle tâche"
        value={text}
        onChange={(e) => setText(e.target.value)}
        size="small"
        fullWidth
      />
      <Button type="submit" variant="contained">Ajouter</Button>
    </Stack>

    {tasks.length === 0 && <Typography>Aucune tâche pour le moment.</Typography>}

    {tasks.map((task) => (
      <Paper key={task.id} sx={{ p: 1 }}>
        <Stack direction="row" sx={{alignItems:"center"}} spacing={1}>
          <FormControlLabel
            control={<Checkbox checked={task.done} onChange={() => toggleTask(task.id)} />}
            label={task.text}
            sx={{ flexGrow: 1 }}
          />
          <Button color="error" onClick={() => removeTask(task.id)}>Supprimer</Button>
        </Stack>
      </Paper>
    ))}
  </Stack>
);
}
export default TasksPage;
// Component taskController: Xử lý logic tạo và xoá task

import { createTask } from "../models/taskModel";
import { saveTasks } from "../services/taskService";

export const addTask = (tasks, setTasks, title) => {
    const newTask = createTask(title);
    const updated = [...tasks, newTask];
    setTasks(updated);
    saveTasks(updated);
};

export const deleteTask = (tasks, setTasks, id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
    saveTasks(updated);
};

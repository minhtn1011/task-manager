// Component Home: Trang chính quản lý toàn bộ task

import React, { useState, useEffect } from "react";
import {
    Container,
    Typography,
    Paper,
    List,
    Snackbar,
    Alert,
} from "@mui/material";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { getTasks } from "../services/taskService";
import { addTask, deleteTask } from "../controllers/taskController";

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [alert, setAlert] = useState({ open: false, message: "" });

    useEffect(() => {
        setTasks(getTasks());
    }, []);

    const handleAdd = (title) => {
        addTask(tasks, setTasks, title);
        setAlert({ open: true, message: "Thêm công việc thành công!" });
    };

    const handleDelete = (id) => {
        deleteTask(tasks, setTasks, id);
        setAlert({ open: true, message: "Đã xoá công việc!" });
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h5" gutterBottom>
                    Quản lý công việc cá nhân
                </Typography>
                <TaskForm onAdd={handleAdd} />
                <List sx={{ mt: 2 }}>
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task} onDelete={handleDelete} />
                    ))}
                </List>
            </Paper>

            <Snackbar
                open={alert.open}
                autoHideDuration={2000}
                onClose={() => setAlert({ ...alert, open: false })}
            >
                <Alert severity="success" variant="filled">
                    {alert.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default Home;

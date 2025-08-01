// Component TaskItem: Hiển thị 1 task cùng nút xoá

import React from "react";
import { ListItem, ListItemText, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const TaskItem = ({ task, onDelete }) => {
    return (
        <ListItem
            secondaryAction={
                <IconButton edge="end" color="error" onClick={() => onDelete(task.id)}>
                    <DeleteIcon />
                </IconButton>
            }
        >
            <ListItemText primary={task.title} />
        </ListItem>
    );
};

export default TaskItem;

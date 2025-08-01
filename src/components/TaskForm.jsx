// Component TaskForm: Form thêm task mới

import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack direction="row" spacing={2}>
                <TextField
                    label="Thêm công việc"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <Button type="submit" variant="contained" color="primary">
                    Thêm
                </Button>
            </Stack>
        </form>
    );
};

export default TaskForm;

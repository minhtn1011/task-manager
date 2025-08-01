// Component taskModel: Mô hình dữ liệu Task

export const createTask = (title) => ({
    id: Date.now(),
    title,
    status: "todo",
});

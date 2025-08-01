// Component taskService: Tương tác với localStorage để lưu danh sách task

const TASK_KEY = "tasks";

export const getTasks = () => {
    const data = localStorage.getItem(TASK_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks) => {
    localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
};

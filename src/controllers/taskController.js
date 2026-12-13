const fs = require("fs");
const path = require("path");
const dataFilePath = path.join(__dirname, "../data/tasks.json");

const readTasks = () => JSON.parse(fs.readFileSync(dataFilePath, "utf-8"));
const writeTasks = (tasks) => fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), "utf-8");

const getAllTasks = (req, res) => {
  let tasks = readTasks();
  const { status, priority, sort, page, limit } = req.query;

  if (status) tasks = tasks.filter((t) => t.status.toLowerCase() === status.toLowerCase());
  if (priority) tasks = tasks.filter((t) => t.priority.toLowerCase() === priority.toLowerCase());

  if (sort) {
    const isDesc = sort.startsWith("-");
    const field = isDesc ? sort.slice(1) : sort;
    tasks.sort((a, b) => (a[field] < b[field] ? (isDesc ? 1 : -1) : a[field] > b[field] ? (isDesc ? -1 : 1) : 0));
  }

  const total = tasks.length;
  if (page && limit) {
    const p = Math.max(1, parseInt(page, 10) || 1);
    const l = Math.max(1, parseInt(limit, 10) || 10);
    const paginated = tasks.slice((p - 1) * l, p * l);
    return res.status(200).json({ success: true, total, page: p, limit: l, count: paginated.length, data: paginated });
  }

  res.status(200).json({ success: true, count: total, data: tasks });
};

const searchTasks = (req, res) => {
  const { keyword } = req.query;
  if (!keyword) return res.status(400).json({ success: false, message: "keyword parametresi gereklidir." });
  const q = keyword.toLowerCase();
  const results = readTasks().filter((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  res.status(200).json({ success: true, count: results.length, data: results });
};

const getTasksByAssignee = (req, res) => {
  const results = readTasks().filter((t) => t.assignee.toLowerCase() === req.params.assignee.toLowerCase());
  res.status(200).json({ success: true, count: results.length, data: results });
};

const getTaskById = (req, res) => {
  const task = readTasks().find((t) => t.id === parseInt(req.params.id, 10));
  if (!task) return res.status(404).json({ success: false, message: "Görev bulunamadı." });
  res.status(200).json({ success: true, data: task });
};

const createTask = (req, res) => {
  const tasks = readTasks();
  const { title, description, status, priority, assignee, project } = req.body;
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const now = new Date().toISOString();
  const newTask = {
    id: nextId,
    title: title.trim(),
    description: description.trim(),
    status: status || "pending",
    priority: priority || "medium",
    assignee: assignee.trim(),
    project: project ? project.trim() : "Genel",
    createdAt: now,
    updatedAt: now
  };
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json({ success: true, message: "Görev oluşturuldu.", data: newTask });
};

const updateTask = (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ success: false, message: "Görev bulunamadı." });
  tasks[index] = { ...tasks[index], ...req.body, id: tasks[index].id, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  res.status(200).json({ success: true, message: "Görev güncellendi.", data: tasks[index] });
};

const deleteTask = (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ success: false, message: "Görev bulunamadı." });
  const deleted = tasks.splice(index, 1)[0];
  writeTasks(tasks);
  res.status(200).json({ success: true, message: "Görev silindi.", data: deleted });
};

module.exports = { getAllTasks, searchTasks, getTasksByAssignee, getTaskById, createTask, updateTask, deleteTask };

const fs = require("fs");
const path = require("path");
const dataFilePath = path.join(__dirname, "../data/tasks.json");
const readTasks = () => JSON.parse(fs.readFileSync(dataFilePath, "utf-8"));

const getCompletedReport = (req, res) => {
  const tasks = readTasks().filter((t) => t.status === "completed");
  res.status(200).json({ success: true, completedCount: tasks.length, tasks });
};

const getPendingReport = (req, res) => {
  const tasks = readTasks().filter((t) => t.status === "pending");
  res.status(200).json({ success: true, pendingCount: tasks.length, tasks });
};

const getSummaryReport = (req, res) => {
  const tasks = readTasks();
  res.status(200).json({
    success: true,
    totalTasks: tasks.length,
    byStatus: {
      pending: tasks.filter((t) => t.status === "pending").length,
      inProgress: tasks.filter((t) => t.status === "in-progress").length,
      completed: tasks.filter((t) => t.status === "completed").length
    },
    byPriority: {
      low: tasks.filter((t) => t.priority === "low").length,
      medium: tasks.filter((t) => t.priority === "medium").length,
      high: tasks.filter((t) => t.priority === "high").length
    }
  });
};

module.exports = { getCompletedReport, getPendingReport, getSummaryReport };

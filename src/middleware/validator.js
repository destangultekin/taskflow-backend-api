const ALLOWED_PRIORITIES = ["low", "medium", "high"];
const ALLOWED_STATUSES = ["pending", "in-progress", "completed"];

const validateTask = (req, res, next) => {
  const { title, description, priority, assignee, status } = req.body;
  const errors = [];

  if (req.method === "POST") {
    if (!title || typeof title !== "string" || !title.trim()) errors.push("title alanı zorunludur.");
    if (!description || typeof description !== "string" || !description.trim()) errors.push("description alanı zorunludur.");
    if (!priority || !ALLOWED_PRIORITIES.includes(priority)) errors.push("priority alanı low, medium veya high olmalıdır.");
    if (!assignee || typeof assignee !== "string" || !assignee.trim()) errors.push("assignee alanı zorunludur.");
  }

  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    errors.push("status alanı pending, in-progress veya completed olmalıdır.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: "Doğrulama hatası", errors });
  }
  next();
};

module.exports = { validateTask };

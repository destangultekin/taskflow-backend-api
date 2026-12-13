const express = require("express");
const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ project: "TASKFLOW API", status: "Çalışıyor", endpoints: ["/tasks", "/reports"] });
});

app.use("/tasks", taskRoutes);
app.use("/reports", reportRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: "Endpoint bulunamadı." }));

app.listen(PORT, () => console.log(`TASKFLOW API http://localhost:${PORT} adresinde çalışıyor.`));

const express = require("express");
const cors = require("cors");
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", require("./routes/auth.routes"));
app.use("/tasks", require("./routes/task.routes"));
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));


app.get("/", (req, res) => {
  res.send("Smart ToDo API is running 🚀");
});

module.exports = app;

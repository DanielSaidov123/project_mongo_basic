// server.js
import express from "express";
import { connectDB } from "./mongo/db.js";
import todosRouter from "./routes/todos.js";

const app = express();
const port = 8000;

app.use(express.json());

connectDB().then(() => {
  app.use("/todos", todosRouter);

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});

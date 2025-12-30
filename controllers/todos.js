// controllers/todos.js
import { ObjectId } from "mongodb";
import { getTodosCollection } from "../mongo/db.js";

export async function createTodo(req, res) {
  const collection = getTodosCollection();
  const todo = req.body;
  const result = await collection.insertOne(todo);
  res.send({ insertedId: result.insertedId });
}

export async function getTodos(req, res) {
  const collection = getTodosCollection();
  const todos = await collection.find({}).toArray();
  res.send(todos);
}

export async function updateTodo(req, res) {
  const collection = getTodosCollection();
  const { id } = req.params;
  const updates = req.body;
  const result = await collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updates }
  );
  res.send({ modifiedCount: result.modifiedCount });
}

export async function deleteTodo(req, res) {
  const collection = getTodosCollection();
  const { id } = req.params;
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  res.send({ deletedCount: result.deletedCount });
}


import { Router } from "express";
import { deleteTodo, getTodo, postTodo, putTodo, todos } from '../controller/todo-controller';


const router = Router();

router.get("/",getTodo)

router.post("/todo",postTodo)
router.put("todo/:id", putTodo)
router.delete("/todo/:id", deleteTodo);
export default router;
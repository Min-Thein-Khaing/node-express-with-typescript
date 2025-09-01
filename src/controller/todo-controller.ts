import { Request, Response, NextFunction } from "express";
import { Todo } from "../model/todo";

export const todos: Todo[] = [];
type RequestBody = { title: string };
type RequestParams = { id: string };

const getTodo = (req: Request, res: Response, next: NextFunction) => {
  return res.status(200).json({ todos });
};
const postTodo =  (req: Request, res: Response, next: NextFunction) => {
    const body = req.body as RequestBody;
    const todo: Todo = { id: new Date().toISOString(), title: body.title};
    todos.push(todo);
    res.status(201).json({ message: "Todo added", todo });
}
const putTodo = (req: Request, res: Response, next: NextFunction) => {
    const params = req.params as RequestParams;
    const body = req.body as RequestBody;
    const todoIndex = todos.findIndex(todo => todo.id === params.id);
    if(todoIndex > 0 ){
        todos[todoIndex] = {id:todos[todoIndex].id, title: body.title};
        return res.status(200).json({message: "Todo updated", todo: todos[todoIndex]});
    }
}
const deleteTodo = (req: Request, res: Response, next: NextFunction) => {
    const param = req.params as RequestParams;
    const todoIndex =todos.filter(todo => todo.id !== param.id);
    if(todoIndex){
        return res.status(200).json({message: "Todo deleted"});
    }
};
export { getTodo , postTodo , putTodo, deleteTodo};
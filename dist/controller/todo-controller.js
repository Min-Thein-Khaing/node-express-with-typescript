"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTodo = exports.putTodo = exports.postTodo = exports.getTodo = exports.todos = void 0;
exports.todos = [];
const getTodo = (req, res, next) => {
    return res.status(200).json({ todos: exports.todos });
};
exports.getTodo = getTodo;
const postTodo = (req, res, next) => {
    const body = req.body;
    const todo = { id: new Date().toISOString(), title: body.title };
    exports.todos.push(todo);
    res.status(201).json({ message: "Todo added", todo });
};
exports.postTodo = postTodo;
const putTodo = (req, res, next) => {
    const params = req.params;
    const body = req.body;
    const todoIndex = exports.todos.findIndex(todo => todo.id === params.id);
    if (todoIndex > 0) {
        exports.todos[todoIndex] = { id: exports.todos[todoIndex].id, title: body.title };
        return res.status(200).json({ message: "Todo updated", todo: exports.todos[todoIndex] });
    }
};
exports.putTodo = putTodo;
const deleteTodo = (req, res, next) => {
    const param = req.params;
    const todoIndex = exports.todos.filter(todo => todo.id !== param.id);
    if (todoIndex) {
        return res.status(200).json({ message: "Todo deleted" });
    }
};
exports.deleteTodo = deleteTodo;

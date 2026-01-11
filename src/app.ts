//const express = require('express')
import express, { Application, Request, Response } from 'express';
import fs from "fs";
import path from 'path';
import { todosRouter } from './app/todos/todos.routes';
const app : Application = express();

app.use(express.json());

const userRouter = express.Router();

app.use("/todos", todosRouter)
app.use("/users", userRouter)

app.get('/', (req: Request, res: Response) => {
  // console.log({req, res})
  res.send('I am learning express js and I also want to learn node and others because I love to do code with node and express ok')
})


export default app;
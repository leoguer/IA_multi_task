import express, { type Express, type Request, type Response } from 'express';
import path from "node:path";

const app: Express = express();

const frontendPath = path.resolve(
  __dirname,
  "../../frontend/dist"
);

app.use(express.static(frontendPath));

app.listen(3000);
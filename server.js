import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";
connectDb();
import express from "express";
import http from "http";
import bodyParser from "body-parser";
import linkRoutes from "./routes/links.js";
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';


const app = express();
const server = http.createServer(app);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/links", linkRoutes);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

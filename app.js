import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import connectDB from "./config/db.js";
import { fileURLToPath } from "url";
import userRoutes from "./routes/userRoutes.js";
import adminApp from "./app/adminApp.js"; 

const app = express();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname, "public")));

app.use('/admin',adminApp);

app.use("/user",userRoutes);

const PORT = process.env.PORT;
 
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
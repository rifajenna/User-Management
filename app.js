import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js"

dotenv.config();
const app = express();
const PORT = process.env.PORT;
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname, "public")));

app.use('/admin',adminRoutes);

app.use("/user",userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

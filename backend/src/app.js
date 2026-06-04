import express from 'express';
import cors from 'cors';
 
import dotenv from 'dotenv';

dotenv.config();

const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
 

import authRoutes from "./routes/Auth.route.js";
import newsRoutes from "./routes/news.route.js";

app.use("/api/news",newsRoutes);
app.use("/api/auth",authRoutes);







export default app;
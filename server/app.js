
import express from "express";
import cors from "cors";
import connectDB from "./utils/dbconnect.js";
import donationroutes from "./routes/donationroutes.js"
import requesthelproutes from "./routes/requestroutes.js";
import volunteerroutes from "./routes/volunteerroutes.js"; 
import taskroutes from "./routes/taskroutes.js";
import userRoutes from "./routes/userroutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
connectDB();

app.use("/api/donation", donationroutes);
app.use("/api/request", requesthelproutes);
app.use("/api/volunteer", volunteerroutes);
app.use("/api/tasks",taskroutes);
app.use("/api/user",userRoutes);

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

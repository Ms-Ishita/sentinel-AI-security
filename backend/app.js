import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health",(req, res)=>{
    res.status(200).json({
        sucess:true,
        message:"SENTINEL AI SECURITY backend is running"
    });
});
export default app;
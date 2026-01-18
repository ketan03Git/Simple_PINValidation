import express from "express";
import cors from "cors";
import pinRoutes from "./routes/pinRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());
app.use("/api/pin", pinRoutes);

export default app;

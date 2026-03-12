import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import customerRoutes from "./src/routes/customerRoutes.js";
import loyaltyRoutes from "./src/routes/loyaltyRoutes.js";
import messageRoutes from "./src/routes/messageRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/customers", customerRoutes);
app.use("/api/loyalty", loyaltyRoutes);
app.use("/api/messages", messageRoutes);
// health route added
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(errorHandler);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend running on port ${port}`));

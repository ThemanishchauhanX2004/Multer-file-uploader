import express from "express";
import dotenv from "dotenv";
import userRouters from "./routers/userRouters.js";

dotenv.config();
let port = process.env.PORT || 3000;

let app = express();
app.use(express.json());

// Yaha sirf userRouters use karo
app.use("/users", userRouters);

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});

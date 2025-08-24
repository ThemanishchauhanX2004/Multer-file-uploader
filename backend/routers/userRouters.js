import { Router } from "express";
import { addingUser, gettingUser, updatingUser } from "../controllers/userControllers.js";
let userRouters = Router()
userRouters.get("/getUser" , gettingUser)
userRouters.post("/addUser" , addingUser)
userRouters.patch("/editUser" , updatingUser)
export default userRouters
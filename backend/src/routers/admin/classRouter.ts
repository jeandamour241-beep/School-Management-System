import {Router} from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { createClass, deleteClass, getClass, updateClass } from "../../controllers/admin/class.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

const classRouter = Router();

classRouter.post("/add", authMiddleware, roleMiddleware("ADMIN"), createClass);
classRouter.get("/list", authMiddleware, roleMiddleware("ADMIN"), getClass);
classRouter.put("/update/:id", authMiddleware, roleMiddleware("ADMIN"), updateClass);
classRouter.delete("/delete/:id", authMiddleware, roleMiddleware("ADMIN"), deleteClass);

export default classRouter;
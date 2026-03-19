import {Router} from "express";
import {
    createUser, deleteUser,
    getUserById, getUsersByNameIgnoreCase, getUsersPaginated,
    updateUser
} from "../controller/UserController.js";
import {validate} from "../middleware/validate.js";
import {createUserSchema, updateUserSchema} from "../dto/UserDto.js";

const router = Router();

router.get("/all", getUsersPaginated)
router.get("/search", getUsersByNameIgnoreCase);
router.post("/", validate(createUserSchema), createUser);
router.get("/:id", getUserById);
router.put("/:id", validate(updateUserSchema), updateUser);
router.delete("/:id", deleteUser);


export default router;
import express  from "express" ;
import { register, login, logout } from "../controllers/authController.js" ;

const router = express.Router();

///// Register User
router.post("/register", register);

///// Login User
router.post("/login", login);

///// Log User out
router.post("/logout", logout); 

export default router;
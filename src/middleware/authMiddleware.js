import jwt from "jsonwebtoken"
import {prisma} from "../config/db.js" 
import { register } from "../controllers/authController.js";


//Read the token from the request header
//Check if the token is valid 

export const authMiddleware = async (req, res,  next) => {
   console.log("authMiddleware called");
  //  const token = req.header("Authorization")?.replace("Bearer ", "");

      let token;
   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
     token = req.headers.authorization.split(" ")[1];
   }
   else if (req.cookies.jwt) 
   {
      token = req.cookies.jwt; 
   }

   if (!token) {
      return res.status(401).json({ error: "Not authorized. No token provided." });
   }

   try{
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const user = await prisma.user.findUnique({
         where: { id: decoded.id }, 
                });

       console.log("Decoded token:", user);
      if (!user) {
         return res.status(401).json({ error: "User no longer exists." });
      }
      
      req.user = user; // Attach the user object to the request
    
      next(); // Call the next middleware function

   }catch (error) {
       console.error("Error in authMiddleware:", error);
      return res.status(401).json({ error: "Not authorized. Invalid token." });
   }
}; 
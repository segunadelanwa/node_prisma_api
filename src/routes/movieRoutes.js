import express  from "express" ;

const router = express.Router();

/////Request Data
router.get("/", (req, res)=>{
 res.json({message: "get"});
});  

///// Inserting Data
router.post("/", (req, res)=>{
 res.json({message: "post"});
});  

/////Updating
router.put("/", (req, res)=>{
 res.json({message: "put"});
});  

router.delete("/", (req, res)=>{
 res.json({message: "delete"});
});  


export default router;
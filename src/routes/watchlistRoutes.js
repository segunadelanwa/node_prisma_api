import express  from "express" ;
import { addToWatchList, removeFromWatchList, updateWatchListItem} from "../controllers/watchlistController.js" ;
import { authMiddleware } from "../middleware/authMiddleware.js" ;

const router = express.Router();

router.use(authMiddleware);

///// Add to Watchlist
router.post("/", addToWatchList);

 
///// Delete from Watchlist wit parameter
router.put("/:id", updateWatchListItem);


///// Delete from Watchlist wit parameter
router.delete("/:id", removeFromWatchList);

export default router; 
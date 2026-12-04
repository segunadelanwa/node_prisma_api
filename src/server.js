import express  from "express" ;
import {config}  from "dotenv" ;
import { connectDB , disconnectDB} from "./config/db.js" ;

//import Routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes  from "./routes/watchlistRoutes.js";

config();
connectDB();

const app = express();
  
//Body parsing middlewares 
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//API Routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes); // Login and Register routes
app.use("/watchlist", watchlistRoutes); 

const PORT = 5001;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}` );
});

//Handle Unhandle promise rejection (e.g database connection err)
process.on("unhandledRejection", (err) =>{
  console.error("Unhandled Rejection", err);
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
});

//Handle uncaught Exception
process.on("uncaughtException", (err) =>{
  console.error("uncaught Exception", err);
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
});
//Gracefull shutdown
process.on("SIGTERM", (err) =>{
  console.error("SIGTERM received, shutting down gracefully");
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
});

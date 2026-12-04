import { prisma } from "../config/db.js"



//Insert or Add to Watch List Item
const addToWatchList = async (req, res) => {
const {movieId, status,rating, notes, userId} = req.body

    // verify movie exists
    const movie = await prisma.movie.findUnique({
            where: {id: movieId},
    })

    if(!movie) {
        return res.status(404).json({error: "Movie not found"});
    }

    // Check if already added
    const exitingInWatchlist = await prisma.watchlistItem.findUnique({
       where: {
          userId_movieId: {
                userId: userId,
                movieId: movieId,
            },
        },
    });
     
    //Check if movie already exists in watchlist
        if(exitingInWatchlist) {
        return res.status(400).json({error: "Movie already in watchlist"});
    }

    const watchlistItem = await prisma.watchlistItem.create({
        data: {
            userId : req.user.id,
            movieId,
            status: status || "PLANNED",
            rating,
            notes,
        },
    });

   
    res.status(201).json({
        status: "success",
        data: {
            watchlistItem,
        }
    });
};

//Remove Item from Watch List Item
const removeFromWatchList = async (req, res) => {
    //Find watchlist item and verify ownership
    const watchlistItem = await prisma.watchlistItem.findUnique({
        where: {id: req.params.id},
    });

    if (!watchlistItem) {
        return res.status(404).json({error:  "Watchlist Item not found"})
    }

    //Ensure only owner can delete
    if (watchlistItem.userId !== req.user.id) {
         return res.status(403).json({error: "Not allowed to update this watchlist list"})
    }

    await prisma.watchlistItem.delete({
        where: { id: req.params.id },
    });


    res.status(200).json({
        status: "success",
        message: "Movie removed from watchlist",
         
    });


};

//Update Watch List Item
const updateWatchListItem = async (req, res) => {
    
    const { status,rating, notes, userId} = req.body

    // verify movie exists
    const movie = await prisma.movie.findUnique({
            where: {id: movieId},
    })

    if(!movie) {
        return res.status(404).json({error: "Movie not found"});
    }

    // Check if already added
    const exitingInWatchlist = await prisma.watchlistItem.findUnique({
       where: {
          userId_movieId: {
                userId: userId,
                movieId: movieId,
            },
        },
    });

}
export   {addToWatchList, removeFromWatchList, updateWatchListItem};
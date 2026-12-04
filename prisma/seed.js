import { PrismaClient } from '../src/generated/prisma/index.js';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});



const userId = "483a30cc-bfcd-4e79-a392-2219bd821292";

const movies = [

    {
        title: "The Matrix",
        overview: "A computer hacker learn about true nature of reality",
        releaseYear: 1999,
        genre: ["Action", "Sci-Fi"],
        runtime: 136,
        posterUrl: "https://example.com/matrix.jpg",
        createdBy: userId,
    },
    {
        title: "Inception",
        overview: "A thief who steals corporate secret through dream-sharing technology",
        releaseYear: 2010,
        genre: ["Action", "Sci-Fi", "Thriller"],
        runtime: 148,
        posterUrl: "https://example.com/inception.png",
        createdBy: userId,
    },
    {
        title: "Pulp Fiction",
        overview: "The lives of two hitmen, a boxer, and others interwine",
        releaseYear: 1994,
        genre: ["Crime",   "Drama"],
        runtime: 154,
        posterUrl: "https://example.com/pulpfriction.png",
        createdBy: userId,
    },
    {
        title: "Interstellar",
        overview: "A team of explorers travel through a wormhole is space",
        releaseYear: 1994,
        genre: ["Crime",   "Drama"],
        runtime: 154,
        posterUrl: "https://example.com/pulpfriction.png",
        createdBy: userId,
    },
    {
        title: "The Shawshank Redemption",
        overview: "Two imprisoned men bond over a number of years.",
        releaseYear: 1994,
        genre: ["Drama"],
        runtime: 142,
        posterUrl: "https://example.com/pulpfriction.png",
        createdBy: userId,
    },
    {
        title: "Fight Club",
        overview: "An office worker and a devil-may-care soapmaker form an underground fight club",
        releaseYear: 1999,
        genre: ["Drama"],
        runtime: 142,
        posterUrl: "https://example.com/fightclub.png",
        createdBy: userId,
    },
    {
        title: "Forrest Gump",
        overview: "An office worker and a devil-may-care soapmaker form an underground fight club",
        releaseYear: 1999,
        genre: ["Drama"],
        runtime: 142,
        posterUrl: "https://example.com/fightclub.png",
        createdBy: userId,
    },
    {
    title: "GodFather",
    overview: "An office worker and a devil-may-care soapmaker form an underground fight club",
    releaseYear: 1999,
    genre: ["Biography","Crime", "Drama"],
    runtime: 146,
    posterUrl: "https://example.com/goodfellas.png",
    createdBy: userId,
    },
    {
    title: "GoodFellas",
    overview: "An office worker and a devil-may-care soapmaker form an underground fight club",
    releaseYear: 1999,
    genre: ["Biography","Crime", "Drama"],
    runtime: 146,
    posterUrl: "https://example.com/goodfellas.png",
    createdBy: userId,
    },

];

const main = async () => {
    console.log("Sending movie...");

    for (const movie of movies) {
        await prisma.movie.create({
           data: movie,
        });
        console.log(`Created movie: ${movie.title}`);
    };
   
     console.log("Sending completed");
}


main().catch((err) => {
   console.error(err);
   process.exit(1);


}).finally(async () => {
    await prisma.$disconnect();
});
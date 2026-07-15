// Each movie now has: id, title, description, posterURL, rating, trailerURL
// trailerURL should be an EMBED link (e.g. https://www.youtube.com/embed/VIDEO_ID)

const movies = [
  {
    id: 1,
    title: "Spirited Away",
    description:
      "A young girl wanders into a spirit world and must work in a bathhouse to free her parents and find her way home. Along the way she discovers courage, identity, and the value of kindness in a world of strange spirits.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    rating: 4.8,
    trailerURL: "https://www.youtube.com/embed/ByXuk9QqQkk",
  },
  {
    id: 2,
    title: "The Dark Knight",
    description:
      "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos, testing the hero's limits and forcing him to confront how far he's willing to go to save his city.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 4.7,
    trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY",
  },
  {
    id: 3,
    title: "Breaking Bad",
    description:
      "A high school chemistry teacher turned methamphetamine producer navigates the criminal underworld, slowly transforming from a desperate family man into a ruthless kingpin.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    rating: 4.9,
    trailerURL: "https://www.youtube.com/embed/HhesaQXLuRY",
  },
];

export default movies;
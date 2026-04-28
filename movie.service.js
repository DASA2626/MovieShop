"use strict";

const STORAGE_KEY = 'movieDB';

var gMovies

_createMovies();

// var gMovies = [
//   {
//     id: "t10001",
//     title: "Taken",
//     price: 80,
//     imgUrl: "img/taken.jpg",
//     rating: "✰ ✰ ✰ ✰ ✰",
//   },
//   {
//     id: "t10002",
//     title: "American Gangster",
//     price: 130,
//     imgUrl: "img/American Gangster.jpg",
//     rating: "✰ ✰ ✰ ✰ ✰",
//   },
//   {
//     id: "t10003",
//     title: "The Beekeeper",
//     price: 110,
//     imgUrl: "img/The_Beekeeper_poster.jpg",
//     rating: "✰ ✰ ✰ ✰ ✰",
//   },
// ];

function getMovies() {
  return gMovies;
}

function removeMovie(movieId) {
  console.log(movieId);
  const idx = gMovies.findIndex((movie) => movie.id === movieId);
  gMovies.splice(idx, 1);
  console.log(idx, 1);
  _saveMovies();
}

function updatePrice(movieId, newPrice) {
 
  const movie = gMovies.find((movie) => movie.id === movieId);
  movie.price = +newPrice;
  if (!movie) return
  
  _saveMovies()
}


function getFilter(filterBy) {

  var movies = gMovies

  if (filterBy.txt) {

    const regex = new RegExp(filterBy.txt, 'i')
    movies = movies.filter(movie => regex.test(movie.title))
  }
  
  if (filterBy.minRating > 0)  {
    movies = movies.filter(movie => movie.rating >= filterBy.minRating)
    
  }

  return movies
}


function addMovie(titleMovie, priceMovie) {
  var newMovie = {
    id: makeid(),
    title: titleMovie,
    price: +priceMovie,
    imgUrl:
      "https://imgworldsadventures.com/themes/admin/images/product/187/listing-page-380-x-358-copy.jpg",
    rating: 0,
  };
  gMovies.unshift(newMovie);
  _saveMovies();
}

function _createMovies() {
  gMovies = loadFromStorage(STORAGE_KEY);
  if (gMovies && gMovies.length > 0) return;

  ((gMovies = [
    {
      id: makeid(),
      title: "Taken",
      price: 80,
      imgUrl: "img/taken.jpg",
      rating: 1,
    },
    {
      id: makeid(),
      title: "American Gangster",
      price: 130,
      imgUrl: "img/American Gangster.jpg",
      rating: 1,
    },
    {
      id: makeid(),
      title: "The Beekeeper",
      price: 110,
      imgUrl: "img/The_Beekeeper_poster.jpg",
         rating: 1,
    },
  ]),
    _saveMovies());
}

function _saveMovies() {
  saveToStorage(STORAGE_KEY, gMovies);
}

function detailsMovie(movieId) {

  return gMovies.find((movie) => movie.id === movieId);

}

function setRating(movieId, rating) {
  const movie = gMovies.find(m => m.id === movieId)

  movie.rating = rating
 

  _saveMovies()
  
}

"use strict";


const gQueryOptions = {
  filterBy: {txt: '',minRating: 0},
  sortBy:   {sortField:'',sortDir :1},
  page:  { idx :0 ,size:4 },
}


var gCurrMovieId = null;


function onInit() {
  renderMovies();
}

function renderMovies() {
  var elMovies = document.querySelector(".movies-container");

  var movies = getFilter(gQueryOptions.filterBy)

  const startIdx = gQueryOptions.page.idx * gQueryOptions.page.size
  const endIdx = startIdx + gQueryOptions.page.size

  movies = movies.slice(startIdx, endIdx)

  
 var strHTML = movies.map(movie => {

  var stars = ''


  for (var i = 0; i < 5; i++) {
    if (i < movie.rating) {
      stars += `<span onclick="onSetRating('${movie.id}', ${i})">⭐</span>`
    } else {
      stars += `<span onclick="onSetRating('${movie.id}', ${i})">✰</span>`
    }
  }
  return `
    <tr>
      <td><img src="${movie.imgUrl}" width="20"> ${movie.title}</td>
      <td>${movie.price}$</td>
      <td class="star">${stars}</td>
      <td>
        <button class= "details" onclick="onDetailsMovie('${movie.id}')">Details</button> 
        <button class= "update"  onclick="onUpdateMovie('${movie.id}')">Update</button>
        <button class= "delete"  onclick="OnRemoveMovie('${movie.id}')">Delete</button>
      </td>
    </tr>
  `
}).join('');
  elMovies.innerHTML = strHTML
}

function OnRemoveMovie(movieId) {
  const elModal = document.querySelector(".delete");

  console.log(elModal);

  //Modal
  removeMovie(movieId);

  // Dom
  renderMovies();
}

function onUpdateMovie(movieId) {
  gCurrMovieId = movieId;

  const elModal = document.querySelector(".movie-price");
  // const elModal = document.querySelector(".title-input");

  elModal.showModal();
}

function onSaveMovie() {
  const elInput = document.querySelector(".price-input");
  const value = elInput.value;

  if (!value) return;

  updatePrice(gCurrMovieId, value);

  renderMovies();

  elInput.value = "";
}

function onAddMovie() {
  const elAddMovie = document.querySelector(".movie-add");

  elAddMovie.showModal();
}

function onNewMovie() {
  const elNewTitle = document.querySelector(".newMovieTitle");
  const elNewPrice = document.querySelector(".newMoviePrice");
  const title = elNewTitle.value;
  const price = elNewPrice.value;

  if (!title && !price) return;

  addMovie(title, price);

  renderMovies();

  elNewPrice.value = "";
  elNewTitle.value = "";
}

function onDetailsMovie(movieId) {

  const movie = detailsMovie(movieId)
  
  var stars = ''
   for (var i = 0; i < 5; i++) {
    if (i < movie.rating) {
      stars += '⭐'
    } else {
      stars += '✰'
    }
  }
  const elDetailsModal = document.querySelector(".movie-details");
  const elImg = elDetailsModal.querySelector("img");
  const elTitle = elDetailsModal.querySelector("pre");
  const elStar = elDetailsModal.querySelector("section");

  elTitle.innerText = movie.title;
  elImg.src = movie.imgUrl;
  elStar.innerHTML = stars;

  elDetailsModal.showModal();
}

function onClearFilter() {
  gQueryOptions.filterBy.txt = ''
  gQueryOptions.filterBy.minRating = 0
  gQueryOptions.page.idx = 0

  renderMovies()
}

function onFilterSearch() {
  const elSearch = document.querySelector('.input-search')

  gQueryOptions.filterBy.txt = elSearch.value
  gQueryOptions.page.idx = 0

  renderMovies()
}

function onSetRating(movieId, index) {
  setRating(movieId, index + 1)

  gQueryOptions.page.idx = 0

  renderMovies()
}

function onSetFilterBy() {
  const elStars = document.querySelector('.stars')

  gQueryOptions.filterBy.minRating = +elStars.value
  gQueryOptions.page.idx = 0

  renderMovies()
}

function onNextPage() {
  const movies = getFilter(gQueryOptions.filterBy)
  const totalPages = Math.ceil(movies.length / gQueryOptions.page.size)

  gQueryOptions.page.idx++
  if (gQueryOptions.page.idx >= totalPages) {
    gQueryOptions.page.idx = 0
  }

  renderMovies()
}

function onSetSortBy(){

  const elSortBy = document.querySelector('.sort-desc')
  console.log(elSortBy);
}
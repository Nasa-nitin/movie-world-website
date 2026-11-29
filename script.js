function showHome() {
    document.getElementById("homeMenu").classList.toggle("show");
}

function showMovies() {
    document.getElementById("movieMenu").classList.toggle("show");
}
function searchMovies() {

    var search = document.getElementById("searchBar").value.toLowerCase();

    var movies = document.getElementsByClassName("movie-card");

    for (var i = 0; i < movies.length; i++) {

        var name = movies[i].getAttribute("data-name").toLowerCase();

        if (name.includes(search)) {
            movies[i].style.display = "block";
        }
        else {
            movies[i].style.display = "none";
        }
    }
}
function searchCategory(category) {

    var movies = document.getElementsByClassName("movie-card");

    for (var i = 0; i < movies.length; i++) {

        var movieCategory = movies[i].getAttribute("data-category");

        if (movieCategory == category) {
            movies[i].style.display = "block";
        }
        else {
            movies[i].style.display = "none";
        }
    }
}
function playMovie() {
    window.open("https://www.google.com", "_blank");
}

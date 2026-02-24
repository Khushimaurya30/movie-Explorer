let defaultval = "avengers";

// Button click event
document.getElementById("searchbtn").addEventListener("click", findmovie);

// Search when Enter key is pressed
document.getElementById("searchhere").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        findmovie();
    }
});

function findmovie() {
    let searchmovie = document.getElementById("searchhere");
    let searchval = searchmovie.value.trim();

    if (searchval === "") {
        alert("Please enter a movie name");
        return;
    }

    defaultval = searchval;
    getMovie();
}

async function getMovie() {
    try {
        let response = await fetch(`https://www.omdbapi.com/?s=${defaultval}&apikey=b1f584c2`);
        let movies = await response.json();

        let omdMovies = document.getElementById("showmoviedetails");

        // Clear previous results
        omdMovies.innerHTML = "";

        if (movies.Response === "False") {
            omdMovies.innerHTML = `<h3>No movies found!</h3>`;
            return;
        }

        movies.Search.forEach((movie) => {
            omdMovies.innerHTML += `
                <div class="moviecard">
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "image.jpg"}" alt="poster">
                    <h3>${movie.Title}</h3>
                    <p>Year: ${movie.Year}</p>
                </div>
            `;
        });

    } catch (error) {
        console.log(error);
        document.getElementById("showmoviedetails").innerHTML =
            "<h3>Something went wrong. Try again later.</h3>";
    }
}

// Load default movie on page load
getMovie();
import "./movieDetails.css"

function Details(movie){
    return (
        <div className="movieDetails">
                <img src={movie.url} alt={movie.title} height="450px" width="300px"/>
                <div className="movie-content">
                    <h1>{movie.title}</h1><br />
                    <p>{movie.synopsis}</p><br />
                    <p>Showtimes: {movie.showtimes}</p>
                </div>
        </div>
    );
}


export default Details;
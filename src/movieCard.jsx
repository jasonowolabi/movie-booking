import './movieCard.css'

function MovieCard(movie){
    return(
        <button className="movieButton">
        <div className="movieCard">
            <img src={movie.url} alt={movie.title} height="300px" width="200px"/>
            <h2>{movie.title}</h2>
            <p>{movie.runtime} minutes</p>
        </div>
        </button>
    )
}
export default MovieCard
import {useState} from "react"
import Details from './movieDetails.jsx'
import './movieCard.css'

function MovieCard(movie){
    const [showOverlay, setShowOverlay] = useState(false);
    function toggleOverlay(){
        setShowOverlay(!showOverlay)
    }

    return(
        <button onClick={toggleOverlay} className="movieButton">
        <div className="movieCard">
            <img src={movie.url} alt={movie.title} height="300px" width="200px"/>
            <h2>{movie.title}</h2>
            <p>{movie.runtime} minutes</p>
        </div>
        {showOverlay && <Details {...movie}/>}
        </button>
    )
}
export default MovieCard
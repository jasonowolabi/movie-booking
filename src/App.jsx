import './App.css'
import MovieCard from "./movieCard"
import Nav from "./nav.jsx"
import marty from "./assets/marty-supreme.jpg"
import sinners from "./assets/sinners.jpg"
import challengers from "./assets/challengers.jpg"
import supe from "./assets/superman.jpg"

function App(){
  const movie2 = {
      title: "Challengers",
      url: challengers,
      runtime: 134
  }

  const movie3 = {
      title: "Sinners",
      url: sinners,
      runtime: 241,
      showtimes: "11:00 AM, 3:00 PM, 7:00 PM"
  }

  const movie4 = {
      title: "Superman",
      url: supe,
      runtime: 131
  }

  const movie5 = {
      title: "Marty Supreme",
      url: marty,
      runtime: 224
  }

    return(
      <>
      <Nav className="nav"/>
      <div className="movies">
        <MovieCard {...movie2}/>
        <MovieCard {...movie3}/>
        <MovieCard {...movie4}/>
        <MovieCard {...movie5}/>
      </div>
      </>
    )
}

export default App
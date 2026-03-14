import './App.css'
import MovieCard from "./components/movieCard.jsx"
import Nav from "./nav.jsx"
import marty from "./assets/marty-supreme.jpg"
import sinners from "./assets/sinners.jpg"
import challengers from "./assets/challengers.jpg"
import supe from "./assets/superman.jpg"

function App(){
  const movie2 = {
      title: "Challengers",
      url: challengers,
      synopsis: "Tashi, a former tennis prodigy turned coach, transformed her husband into a champion. But to overcome a recent losing streak and redeem himself, he'll need to face off against his former best friend and Tashi's ex-boyfriend.",
      runtime: 134,
      showtimes: "10:00 AM, 2:00 PM, 6:00 PM"
  }

  const movie3 = {
      title: "Sinners",
      url: sinners,
      runtime: 241,
      synopsis: "Trying to leave their troubled lives behind, twin brothers return to their hometown to start again, only to discover that an even greater evil is waiting to welcome them back.",
      showtimes: "11:00 AM, 3:00 PM, 7:00 PM"
  }

  const movie4 = {
      title: "Superman",
      url: supe,
      runtime: 131,
      synopsis: "Superman is a legendary superhero who possesses incredible strength, speed, and the ability to fly. He is known for his iconic red cape and blue suit with a distinctive 'S' emblem on his chest. Superman uses his powers to protect the innocent and fight against evil, making him one of the most beloved and enduring characters in comic book history.",
      showtimes: "12:00 PM, 4:00 PM, 8:00 PM"
  }

  const movie5 = {
      title: "Marty Supreme",
      url: marty,
      runtime: 224,
      synopsis: "Marty Supreme is a thrilling action-adventure film that follows the journey of Marty, a fearless and charismatic hero, as he battles against formidable villains to save the world from impending doom. With heart-pounding action sequences, stunning visual effects, and a compelling storyline, Marty Supreme takes audiences on an unforgettable cinematic experience filled with suspense, humor, and heroism.",
      showtimes: "1:00 PM, 5:00 PM, 9:00 PM"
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
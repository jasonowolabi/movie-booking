import amc from "./assets/amc.svg"
function Nav(){
    return(
        <div className="movieNav">
            <img src={amc} height="80px" alt="AMC Theatres" />
            <a href="#contact">CONTACT US</a>
            <a href="#about">ABOUT</a>
            <a href="#home">HOME</a>
        </div>
    )
}

export default Nav
import "./App.css";
import { useRef} from "react";
import games from "./data/games";



function App() {

  const catergories = ["ALL", "Popular"];

  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 300;
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 300;
  };

 

  return (
    <>
    <header className="unipin-header">
      <div className="top-bar">
        INSTANT TOP UP! INSTANT PLAY!
      </div>

      <div className="nav-bar">
        <div className="nav-left">
          <img
            src="https://cdn.unipin.com/images/unipin-logo-white.svg"
            alt="UniPin"
            className="logo"
          />

          <nav className="menu">
            <span>Game</span>
            <span>Promo dan Acara</span>
            <span>Penukaran Poin</span>
            <span>Keanggotaan</span>
            <span>Lainnya ▾</span>
          </nav>
        </div>

        <div className="nav-right">
          <div className="search">
            <input placeholder="Cari di UniPin" />
          </div>

          <div className="language">
            <img
              src="https://flagcdn.com/w20/id.png"
              alt="ID"
            />
            <span>Indonesia</span>
            <span className="lang active">ID</span>
            <span className="lang">EN</span>
          </div>

          <button className="login">MASUK</button>
        </div>
      </div>
    </header>


    <div className="container">

      <section className="game-section">
        <h2 className="section-title">Game Populer</h2>

        <div className="game-slider">
          {games.map((game) => (
            <div className="game-card overlay">
              <img src={game.image} alt={game.title} />

              <div className="card-content">
                <div className="game-title">{game.title}</div>
                <button className="topup-btn">Top Up</button>
              </div>
            </div>

          ))}
        </div>
      </section>

    </div>
    </>
  );
}

export default App;

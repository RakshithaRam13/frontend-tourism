import './Home.css'
import logo from './logo.svg';
import './App.css';
import Gallery from './Gallery';
import bali from './bali.jpeg';
import dubai from './dubai.jpeg';
import france from './france.jpeg';
import maldives from './maldives.jpeg';
import goa from './goa.jpeg';
import switzerland from './switzerland.jpeg';
import kerala from './kerala.jpeg';
import Contact from './Contact';

function Home({setPage}){
    return(
        <>
                   

            <nav>
            <div class="logo">TravelGoo</div>

            <ul class="nav-links">
               <a onClick={() => setPage("home")}>Home</a>
                <a href="#des">Destinations</a>
                <a href="#packages">Packages</a>
                <a onClick={() => setPage("Gallery")}>Gallery</a>
                <a onClick={() => setPage("Contact")}>Contact</a>
                <button onClick={() => setPage("login")}>Login</button>
                <button onClick={() => setPage("signup")}>Sign Up</button>
            </ul>
       </nav>
            
            <div className="hero">
            <div className="hero-bg"></div>

            <div className="hero-content">
                <h1>Explore the World</h1>
                <p>Discover amazing destinations.</p>
            </div>
            </div>
    
       <section id="des">
        <h2>Popular Destinations</h2>
        <p>Discover the world's most beautiful places.</p>

        <div className="destination-container">

            <div className="card">
                <img src={maldives} alt="Maldives" />
                <h3>Maldives</h3>
                <p>Crystal-clear water and luxury resorts.</p>
                <button>Explore</button>
            </div>

            <div className="card">
                <img src={bali} alt="Bali" />
                <h3>Bali</h3>
                <p>Tropical beaches, temples, and waterfalls.</p>
                <button>Explore</button>
            </div>

            <div className="card">
                <img src={dubai} alt="Dubai" />
                <h3>Dubai</h3>
                <p>Luxury shopping and breathtaking skyscrapers.</p>
                <button>Explore</button>
            </div>

            <div className="card">
                <img src={france} alt="Paris" />
                <h3>Paris</h3>
                <p>The city of love and iconic landmarks.</p>
                <button>Explore</button>
            </div>

            </div>
    </section>
    <section className="packages" id='packages'>
                <h2>Featured Tour Packages</h2>
                <p>Choose the perfect holiday package for your next adventure.</p>

                <div className="package-container">

                    <div className="package-card">
                        <img src={goa} alt="Goa" />
                        <h3>Goa Beach Tour</h3>
                        <p>🌴 3 Days / 2 Nights</p>
                        <h4>₹12,999</h4>
                        <button>Book Now</button>
                    </div>

                    <div className="package-card">
                        <img src={kerala} alt="Kerala" />
                        <h3>Kerala Backwaters</h3>
                        <p>🚤 5 Days / 4 Nights</p>
                        <h4>₹19,999</h4>
                        <button>Book Now</button>
                    </div>

                    <div className="package-card">
                        <img src={switzerland} alt="Switzerland" />
                        <h3>Switzerland Tour</h3>
                        <p>🏔️ 7 Days / 6 Nights</p>
                        <h4>₹1,29,999</h4>
                        <button>Book Now</button>
                    </div>

                </div>
    </section>
        </>
    )
}

export default Home;
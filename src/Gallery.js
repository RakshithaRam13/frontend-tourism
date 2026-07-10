import "./gallery.css";

import img1 from "./maldives.jpeg";
import img2 from "./bali.jpeg";
import img3 from "./dubai.jpeg";
import img4 from "./france.jpeg";
import img5 from "./goa.jpeg";
import img6 from "./switzerland.jpeg";
import Home from "./Home";

function Gallery({setPage}) {
  const places = [
    {
      id: 1,
      image: img1,
      title: "Maldives",
      country: "Maldives",
    },
    {
      id: 2,
      image: img2,
      title: "Bali",
      country: "Indonesia",
    },
    {
      id: 3,
      image: img3,
      title: "Dubai",
      country: "UAE",
    },
    {
      id: 4,
      image: img4,
      title: "Paris",
      country: "France",
    },
    {
      id: 5,
      image: img5,
      title: "Goa",
      country: "India",
    },
    {
      id: 6,
      image: img6,
      title: "Switzerland",
      country: "Europe",
    },
  ];

  return (
    <>
     
        <section className="gallery">
          <h2>Explore Our Gallery</h2>
          <p>Beautiful destinations waiting for you.</p>
          <p onClick={() => setPage("home")} id="butt">Home</p>
          <div className="gallery-container">
            
            {places.map((place) => (
              <div className="gallery-card" key={place.id}>
                <img src={place.image} alt={place.title} />

                <div className="overlay">
                  <h3>{place.title}</h3>
                  <p>📍 {place.country}</p>
                  <button>Explore</button>
                 
                </div>
              </div>
               
            ))}
          </div>
    </section>
    </>
  );
}

export default Gallery;
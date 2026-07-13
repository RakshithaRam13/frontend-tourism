import "./About.css";
import aboutImg from "./about.jpeg";

function About({setPage}) {
  return (
    <section className="about">

      <div className="about-image">
        <img src={aboutImg} alt="Travel" />
      </div>

      <div className="about-content">
        <h4>ABOUT US</h4>

        <h2>
          Your Trusted Partner for
          <span> Memorable Journeys</span>
        </h2> 

        <p>
          We believe every journey should be unforgettable. Our travel experts
          create personalized tours, exciting adventures, and relaxing holidays
          that match your dreams and budget.
        </p>

        <p>
          Whether you're planning a family vacation, honeymoon, solo trip, or
          group adventure, we ensure a safe, comfortable, and enjoyable
          experience from start to finish.
        </p>

        <div className="about-boxes">

          <div className="box">
            <h3>10K+</h3>
            <p>Happy Travelers</p>
          </div>

          <div className="box">
            <h3>150+</h3>
            <p>Destinations</p>
          </div>

          <div className="box">
            <h3>8+</h3>
            <p>Years Experience</p>
          </div>

        </div>

        <button>Explore More</button>

      </div>

    </section>
  );
}

export default About;
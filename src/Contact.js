import "./Contact.css";

function Contact({setPage}) {
  return (
    <>
    
      <section className="contact" id="Contact">

        <div className="contact-info">
          <h4>CONTACT US</h4>
          <h2>Let's Plan Your Next Adventure</h2>

          <p>
            Have questions or ready to book your dream vacation?
            We'd love to hear from you. Contact us anytime!
          </p>

          <div className="info">
            <h3>📍 Address</h3>
            <p>123 Beach Road, Chennai, Tamil Nadu, India</p>
          </div>

          <div className="info">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info">
            <h3>📧 Email</h3>
            <p>travelgo@gmail.com</p>
          </div>

          <div className="info">
            <h3>🕒 Working Hours</h3>
            <p>Monday - Saturday : 9:00 AM - 7:00 PM</p>
          </div>
        </div>

        <div className="contact-form">

          <form>
            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Email Address" required />

            <input type="tel" placeholder="Phone Number" required />

            <textarea
              rows="6"
              placeholder="Write Your Message..."
              required
            ></textarea>

            <button type="submit">Send Message</button>
            <button onClick={() => setPage("home")}>Home</button>
          </form>

        </div>

      </section>
     
    </>
  );
}

export default Contact;
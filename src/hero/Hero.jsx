import "../hero/hero.css";

function Hero() {
  return <>
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>We Care About Your Smile</h1>
          <p>
            Professional dental services for a healthy and confident smile.
          </p>

          <div className="buttons">
            <button className="btn-primary">Book Now</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
      </div>
    </section>

    {/* service */}

    <div className="services">
      <h2>Our Dental Services</h2>
      <p>We offer a wide range of dental services to keep your smile healthy.</p>

    </div>



  </>
}

export default Hero;
import { ReactTyped } from "react-typed";
import profileImg from "../assets/image.png";

function Hero() {
  return (
    <section className="container py-5" id="home">

      <div className="row align-items-center min-vh-100">

        {/* Left Section */}
        <div className="col-md-6">

          <h1 className="display-3 fw-bold">
            Hi, I'm Sagar
          </h1>

          {/* Typing Animation */}

          <h2 className="text-primary mt-3 fw-bold">

            <ReactTyped
              strings={[
                "Frontend Developer",
                "ML Enthusiast",
                "React Developer",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
            />

          </h2>

          <p className="mt-4 text-muted fs-5">
            I build modern web applications and machine learning projects
            with clean UI, responsive design, and real-world problem solving.
          </p>

          {/* Buttons */}

          <div className="mt-4 d-flex flex-wrap gap-3">

            <a
              href="#projects"
              className="btn btn-dark btn-lg"
            >
              View Projects
            </a>

            <a
              href="/Sagar-4MC22IS097.pdf"
              className="btn btn-outline-dark btn-lg"
              download
            >
              Download Resume
            </a>

          </div>

        </div>

        {/* Right Section */}

        <div className="col-md-6 text-center mt-5 mt-md-0">

          <img
            src={profileImg}
            alt="Profile"
            className="img-fluid rounded-circle shadow hero-image"
            width="350"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
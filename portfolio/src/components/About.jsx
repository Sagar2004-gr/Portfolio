function About() {
  return (
    <section className="container py-5" id="about">

      {/* Section Heading */}
      <div className="text-center mb-5">

        <h1 className="section-title">
          About Me
        </h1>

        <p className="text-muted fs-5 mt-3">
          Passionate frontend developer and machine learning enthusiast
          focused on building responsive web applications and intelligent systems.
        </p>

      </div>

      {/* Skill Cards */}
      <div className="row text-center">

        {/* Frontend Card */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 h-100">

            <h3 className="fw-bold">
              Frontend
            </h3>

            <p className="text-muted mt-3">
              HTML, CSS, Bootstrap, JavaScript, React
            </p>

          </div>

        </div>

        {/* Backend Card */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 h-100">

            <h3 className="fw-bold">
              Backend
            </h3>

            <p className="text-muted mt-3">
              Python, Flask, PostgreSQL
            </p>

          </div>

        </div>

        {/* Machine Learning Card */}
        <div className="col-md-4 mb-4">

          <div className="card shadow border-0 p-4 h-100">

            <h3 className="fw-bold">
              Machine Learning
            </h3>

            <p className="text-muted mt-3">
              Scikit-learn, Pandas, NumPy, TensorFlow
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
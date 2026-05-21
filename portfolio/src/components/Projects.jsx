function Projects() {

  const projectData = [

    {
      title: "AI Attendance System",

      description:
        "Face recognition based attendance system using Deep Learning and OpenCV.",
    },

    {
      title: "Insurance Cost Prediction",

      description:
        "Machine learning project to predict medical insurance charges based on user health and demographic data.",
    },

    {
      title: "Heart Attack Risk Prediction",

      description:
        "Machine learning project for predicting heart attack risk using patient data.",
    },

  ];

  return (
    <section className="container py-5" id="projects">

      {/* Section Heading */}
      <div className="text-center mb-5">

        <h1 className="section-title">
          Projects
        </h1>

        <p className="text-muted fs-5 mt-3">
          Some of my featured projects
        </p>

      </div>

      {/* Project Cards */}
      <div className="row">

        {projectData.map((project, index) => (

          <div className="col-md-4 mb-4" key={index}>

            <div className="card shadow border-0 h-100 p-4 bg-white">

              <h3 className="fw-bold">
                {project.title}
              </h3>

              <p className="text-muted mt-3">
                {project.description}
              </p>

              <a
                href="https://github.com/Sagar2004-gr"
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark mt-3"
              >
                View Project
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
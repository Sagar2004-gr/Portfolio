import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-5">

      {/* Name */}
      <h3 className="fw-bold">
        Sagar G R
      </h3>

      {/* Role */}
      <p className="mt-3">
        Frontend Developer & ML Enthusiast
      </p>
      <p className="mb-0">
  📞    +91 6363339122
    </p>

      {/* Social Icons */}
      <div className="mt-4 d-flex justify-content-center gap-4">

        {/* GitHub */}
        <a
          href="https://github.com/Sagar2004-gr"
          target="_blank"
          rel="noreferrer"
          className="text-white fs-3"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/sagar-g-r-060b86267"
          target="_blank"
          rel="noreferrer"
          className="text-white fs-3"
        >
          <FaLinkedin />
        </a>

        {/* Email */}
        <a
          href="mailto:grsagar844@gmail.com"
          className="text-white fs-3"
        >
          <FaEnvelope />
        </a>

      </div>

      {/* Email Text */}
      <p className="mt-4">
        grsagar844@gmail.com
      </p>

      {/* Copyright */}
      <p className="mb-0 text-secondary">
        © 2026 All Rights Reserved
      </p>

    </footer>
  );
}

export default Footer;
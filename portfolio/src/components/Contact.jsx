import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs.sendForm(
      "service_jt61qjl",
      "template_appgceo",
      form.current,
      "l-xc7gY79d06f7PB-"
    )

    .then(
      () => {

        alert("Message sent successfully!");

      },

      () => {

        alert("Failed to send message.");

      }
    );

    e.target.reset();
  };

  return (

    <section className="container py-5" id="contact">

      {/* Heading */}

      <div className="text-center mb-5">

        <h1 className="section-title">
          Contact Me
        </h1>

        <p className="text-muted fs-5 mt-3">
          Let's connect and work together
        </p>

      </div>

      {/* Form */}

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow border-0 p-5">

            <form ref={form} onSubmit={sendEmail}>

              {/* Name */}

              <div className="mb-4">

                <input
                  type="text"
                  name="from_name"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />

              </div>

              {/* Email */}

              <div className="mb-4">

                <input
                  type="email"
                  name="from_email"
                  className="form-control"
                  placeholder="Your Email"
                  required
                />

              </div>

              {/* Message */}

              <div className="mb-4">

                <textarea
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>

              </div>

              {/* Button */}

              <button
                type="submit"
                className="btn btn-dark btn-lg w-100"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
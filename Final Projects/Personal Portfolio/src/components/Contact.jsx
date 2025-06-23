import React from "react";

const Contact = () => {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Contact Me</h2>
      <form
        action="mailto:mool9223@gmail.com"
        method="post"
        encType="text/plain"
      >
        <div className="mb-3">
          <label className="form-label">Your Name</label>
          <input type="text" className="form-control" name="name" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Your Email</label>
          <input type="email" className="form-control" name="email" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            name="message"
            rows="4"
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-success">
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;

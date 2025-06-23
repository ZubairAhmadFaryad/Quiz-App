import React from "react";
// import profile from "../assets/profile.jpg";

const About = () => {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">About Me</h2>
      <div className="row align-items-center">
        {/* <div className="col-md-4 text-center">
          <img
            src={profile}
            alt="profile"
            className="img-fluid rounded-circle"
          />
        </div> */}
        <div className="col-md-8">
          <p>
            I'm a passionate frontend developer from Narowal, Pakistan. I build
            modern web apps using HTML, CSS, JavaScript, and React.js.
          </p>
          <p>Languages: English, Urdu</p>
        </div>
      </div>
    </section>
  );
};

export default About;

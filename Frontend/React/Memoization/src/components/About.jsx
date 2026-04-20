import React from "react";

const About = React.memo(() => {
  console.log("About rendering...");
  return (
    <div>
      <h1>About</h1>
    </div>
  );
});

export default About;

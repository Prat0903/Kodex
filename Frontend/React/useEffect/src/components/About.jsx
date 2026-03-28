import React from "react";
import { useEffect } from "react";

const About = () => {
  console.log("About Rendering...");

  useEffect(() => {
    let timer = setInterval(() => {
      console.log("Hello");
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);
  return (
    <div>
      <h1>About</h1>
    </div>
  );
};

export default About;

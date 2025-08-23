import React from "react";
import { Carousel, Container } from "react-bootstrap";
import aImg from "./c.jpg";
import bImg from "./b.jpeg";
import bbImg from "./bb.jpg";


function Home() {
  return (
    <>
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src={aImg} alt="First slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={bImg} alt="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={bbImg} alt="Third slide" />
        </Carousel.Item>
      </Carousel>

      <Container className="mt-5 text-center">
        <h2 className="section-title">👩‍💻 About Me</h2>
        <p className="fs-5 text-muted px-4">
          HEllo , Hello TO Everyone!!!<br></br><br></br>
          I’m Kartiki, a vibrant Full Stack Developer who crafts clean, beautiful, 
          and functional web apps. I blend creativity with logic and love to build 
          immersive digital experiences using React, Angular, Spring Boot, and MySQL.
        </p>
      </Container>
    </>
  );
}

export default Home;

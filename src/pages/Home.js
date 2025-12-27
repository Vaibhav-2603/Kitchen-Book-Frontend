import React, { useState, useEffect } from "react";
import Layout from "./../components/Layout/Layout";
import { Link } from "react-router-dom";
import Banner1 from "../images/banner.jpeg";      // Image 1
import Banner2 from "../images/Banner2.avif";     // Image 2
import "../styles/HomeStyles.css";

const Home = () => {
  const images = [Banner1, Banner2];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Layout>
      <div
        className="home"
        style={{
          backgroundImage: `url(${images[currentImageIndex]})`,
          transition: "background-image 1s ease-in-out",
        }}
      >
        {/* SHOW MAIN CONTENT ONLY ON BANNER1 */}
        {currentImageIndex === 0 && (
          <div className="headerContainer">
            <h1
              className="slide-up shine"
              style={{
                fontSize: "4rem",
                letterSpacing: "4px",
                marginBottom: "0.5rem",
              }}
            >
              Kitchen Book
            </h1>
            <p
              className="slide-up"
              style={{
                color: "black",
                fontSize: "1.5rem",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "capitalize",
                animationDelay: "10s",
              }}
            >
              Save Your Meal...
            </p>
            <Link to="/menu">
              <button className="slide-up" style={{ animationDelay: "10s" }}>
                CHECK NOW
              </button>
            </Link>
          </div>
        )}

        {/* SHOW SHINING MESSAGE ONLY ON BANNER2 */}
        {currentImageIndex === 1 && (
          <div className="headerContainer">
            <h1
              className="shine"
              style={{
                fontSize: "3rem",
                color: "#fff",
                animation: "slideFade 8s ease-in-out",
                textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
                marginTop: "150px",  // shifted down here
              }}
            >
              WELCOME TO KITCHEN BOOK
            </h1>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Home;

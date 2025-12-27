import React, { useEffect, useState } from "react";
import Layout from "./../components/Layout/Layout";
import { Box, Typography, Container } from "@mui/material";

const About = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <Layout>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: 'url("/kitchen-bg.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: { xs: 5, md: 10 },
          px: 2,
        }}
      >
        <Container
          maxWidth="md"
          className={animate ? "slide-up shine-box" : "shine-box"}
          sx={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: 3,
            p: { xs: 3, md: 6 },
            color: "#000",
            boxShadow: 5,
            overflow: "hidden",
            opacity: 0,
            transform: "translateY(100px)",
            transition: "all 0.8s ease-out",
            "&.slide-up": {
              opacity: 1,
              transform: "translateY(0)",
            },
            "&:hover": {
              transform: "scale(1.03) translateY(-10px)",
              boxShadow: 10,
            },
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: "-100%",
              height: "100%",
              width: "100%",
              background:
                "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)",
              zIndex: 1,
              transform: "skewX(-20deg)",
            },
            "&:hover::before": {
              animation: "shineEffect 1.2s ease-in-out forwards",
            },
            "@keyframes shineEffect": {
              "0%": { left: "-100%" },
              "100%": { left: "100%" },
            },
          }}
        >
          <Typography variant="h3" align="center" gutterBottom fontWeight="bold">
            Welcome To Kitchen Book
          </Typography>

          <Typography
            variant="body1"
            sx={{ fontSize: { xs: "1rem", md: "1.2rem" }, textAlign: "justify" }}
          >
            Welcome to "Kitchen Book", your ultimate culinary companion!
            Our app is designed to take the stress out of meal planning by offering a
            variety of recipes at the tap of a button. Whether you're looking to try
            something new or simply need inspiration for your next meal, the Kitchen Book
            generates random recipe suggestions tailored to your tastes.
            From quick weeknight dinners to gourmet dishes, we bring endless meal possibilities
            to your kitchen.
            <br /><br />
            We understand that cooking can sometimes feel like a chore, but with our app,
            discovering exciting and delicious recipes has never been easier. Whether you
            have limited ingredients or are craving something specific, the Kitchen Book
            is here to help you unlock your inner chef. Explore, experiment, and enjoy cooking like
            never before with Kitchen Book – where every meal is an adventure!
            <br /><br />
            Our goal is to inspire creativity in the kitchen and make mealtime more enjoyable.
            With an ever-growing database of recipes from around the world, there's always something
            new to try. You can even filter recipes based on dietary preferences, cooking time,
            and available ingredients. Say goodbye to meal planning dilemmas and hello to a
            world of culinary possibilities! At Kitchen Book, we believe cooking should
            be fun, and every meal should feel like a delightful discovery.
          </Typography>
        </Container>
      </Box>
    </Layout>
  );
};

export default About;

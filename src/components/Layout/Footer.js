import React from "react";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <>
      <Box
        sx={{ textAlign: "center", bgcolor: "#1A1A19", color: "white", p: 3 }}
      >
        <Box
          sx={{
            my: 3,
            "& a": {
              color: "inherit",
              textDecoration: "none",
              mr: 2,
            },
            "& svg": {
              fontSize: "60px",
              cursor: "pointer",
            },
            "& a:hover svg": {
              color: "goldenrod",
              transform: "translateX(5px)",
              transition: "all 400ms",
            },
          }}
        >
          {/* clickable icons with links */}
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
            <TwitterIcon />
          </a>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
          </a>
        </Box>
        <Typography
          variant="h5"
          sx={{
            "@media (max-width:600px)": {
              fontSize: "1rem",
            },
          }}
        >
          All Rights Reserved &copy; BIT MEERUT
        </Typography>
      </Box>
    </>
  );
};

export default Footer;

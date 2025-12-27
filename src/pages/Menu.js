import React from "react";
import { useNavigate } from "react-router-dom";
import { MenuList } from "../data/data";
import Layout from "./../components/Layout/Layout";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

const Menu = () => {
  const navigate = useNavigate();

  const handleDescriptionClick = async (menu) => {
    try {
     const response = await fetch(`http://localhost:8080/recipe/get/${(menu.link)}`);
      if (response.ok) {
        const data = await response.json();
        console.log("API data:", data);
        // Navigate to MenuDetails page with API response data
        navigate("/menu-details", { state: { menu, apiData: data } });
      } else {
        console.error("API call failed with status:", response.status);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <Layout>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          backgroundColor: "lightyellow",
          minHeight: "100vh",
          padding: 2,
        }}
      >
        {MenuList.map((menu, index) => (
          <Card sx={{ maxWidth: 390, display: "flex", m: 2 }} key={index}>
            <CardActionArea onClick={() => handleDescriptionClick(menu)}>
              <CardMedia
                sx={{ minHeight: 400 }}
                component="img"
                src={menu.image}
                alt={menu.name}
              />
              <CardContent>
                <Typography variant="h5" gutterBottom component="div">
                  {menu.name}
                </Typography>
                <Typography
                  variant="body2"
                  style={{ cursor: "pointer", color: "blue" }}
                >
                  {menu.description}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Layout>
  );
};

export default Menu;

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Layout from "./../components/Layout/Layout";
import { Box, Typography, Button } from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

const MenuDetails = () => {
  const location = useLocation();
  const { menu, apiData } = location.state || {};
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!menu || !apiData) {
    return (
      <Layout>
        <Typography variant="h6" sx={{ textAlign: "center", mt: 4 }}>
          No details available.
        </Typography>
      </Layout>
    );
  }

  const instructions = apiData.instruction
    ? apiData.instruction.split(/(?:\d+\.\s)/).filter(Boolean)
    : [];

  const ingredients = apiData.ingredients || [];
  const { noOfRaters = "N/A", rating = "N/A" } = apiData.rating || {};

  const handleSpeak = (text) => {
    if (isSpeaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    if (!text.trim()) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.onend = () => setIsSpeaking(false);
    speechSynthesis.speak(utter);
    setIsSpeaking(true);
  };

  return (
    <Layout>
      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <img
            src={menu.image}
            alt={menu.name}
            style={{ width: "90%", maxHeight: 400 }}
          />
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography variant="h3" gutterBottom sx={{ mr: 2 }}>
            {menu.name}
          </Typography>
          <Button
            variant="contained"
            color={isSpeaking ? "secondary" : "primary"}
            startIcon={<VolumeUpIcon />}
            onClick={() =>
              handleSpeak(
                `Good Day Everyone, This is Recipe for ${menu.name}, ${menu.description}, ${instructions.join(
                  " "
                )}`
              )
            }
          >
            {isSpeaking ? "Stop" : "Mic"}
          </Button>
        </Box>

        <Typography variant="body1" gutterBottom sx={{ mb: 3 }}>
          {menu.description}
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            Ingredients:
          </Typography>
          <table border="1" style={{ width: "50%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ padding: 8, textAlign: "left" }}>Name</th>
                <th style={{ padding: 8, textAlign: "left" }}>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map((item, index) => (
                <tr key={index}>
                  <td style={{ padding: 8 }}>{item.name}</td>
                  <td style={{ padding: 8 }}>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            Instructions:
          </Typography>
          <ol>
            {instructions.map((step, index) => (
              <li key={index}>
                <Typography variant="body2" gutterBottom>
                  {step.trim()}
                </Typography>
              </li>
            ))}
          </ol>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" gutterBottom>
            <strong>Level of Complexity:</strong> {apiData.difficulty}
          </Typography>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            Rating Details
          </Typography>
          <table border="1" style={{ width: "30%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <th style={{ padding: 8, textAlign: "left" }}>
                  Number of Raters:
                </th>
                <td style={{ padding: 8 }}>{noOfRaters}</td>
              </tr>
              <tr>
                <th style={{ padding: 8, textAlign: "left" }}>Rating:</th>
                <td style={{ padding: 8 }}>{rating}</td>
              </tr>
            </tbody>
          </table>
        </Box>

        <Typography variant="body2" gutterBottom>
          <strong>Time:</strong> {apiData.time}
        </Typography>
      </Box>
    </Layout>
  );
};

export default MenuDetails;

import React from "react";
import Layout from "./../components/Layout/Layout";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import MailIcon from "@mui/icons-material/Mail";
import CallIcon from "@mui/icons-material/Call";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

const Contact = () => {
  return (
    <Layout showIcons={false}>
      {/* Top info box with background */}
      <Box
        sx={{
          my: 5,
          ml: 10,
          p: 3,
          backgroundColor: "#000",       // <-- light blue-gray bg
          borderRadius: 2,
          "& h4": { fontWeight: "bold", mb: 2 },
        }}
      >
        <Typography variant="h4">Contact Kitchen Book</Typography>
        <Typography variant="body1">
          We’d love to hear from you! Whether you have feedback, suggestions, or need
          assistance, feel free to reach out to us at{" "}
          <a href="mailto:contact@kitchenbook.com">contact@kitchenbook.com</a>.
          Your thoughts help us improve and bring more exciting recipes to your kitchen!
        </Typography>
      </Box>

      {/* Table with its own background */}
      <Box
        sx={{
          m: 3,
          ml: 10,
          width: "600px",
          "@media (max-width:600px)": { width: "300px" },
        }}
      >
        <TableContainer
          component={Paper}
          sx={{
            backgroundColor: "#FFEA99",    // <-- white bg on the Paper
            boxShadow: 3,
            borderRadius: 2,
          }}
        >
          <Table aria-label="contact table">
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ bgcolor: "black", color: "white", textAlign: "center" }}
                >
                  Contact Details
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>
                  <SupportAgentIcon sx={{ color: "red", pt: 1 }} />{" "}
                  1800-00-0000 (Contact‑us)
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <MailIcon sx={{ color: "skyblue", pt: 1 }} /> contact@kitchenbook.com
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <CallIcon sx={{ color: "green", pt: 1 }} /> 8126552671,
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Layout>
  );
};

export default Contact;

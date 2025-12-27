import React from "react";
import Footer from "./Footer";
import Header from "./Header";

const layoutStyle = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
};

const contentStyle = {
  flex: 1,
};

const Layout = ({ children }) => {
  return (
    <div style={layoutStyle}>
      <Header />
      <main style={contentStyle}>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;

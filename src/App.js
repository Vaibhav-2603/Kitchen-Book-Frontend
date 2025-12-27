import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";
import Pagenotfound from "./pages/Pagenotfound";
import MenuDetails from "./pages/MenuDetails";
import AddNewRecipe from "./apis/AddNewRecipe";
import UpdateRecipe from "./apis/UpdateRecipe";
import SearchRecipe from "./apis/SearchRecipe";
import DeleteRecipe from "./apis/DeleteRecipe";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu-details" element={<MenuDetails />} />
          <Route path="/add" element={<AddNewRecipe />} />
          <Route path="/update" element={<UpdateRecipe />} />
          <Route path="/search" element={<SearchRecipe />} />
          <Route path="/del" element={<DeleteRecipe />} />
          <Route path="*" element={<Pagenotfound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

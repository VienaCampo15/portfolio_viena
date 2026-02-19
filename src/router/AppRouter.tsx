import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import FrontendProjects from "../pages/FrontendProjects";
import TechnicalProjects from "../pages/TechnicalProjects";
import Contact from "../pages/Contact";
import ScrollToTop from "../components/ScrollToTop";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/frontend" element={<FrontendProjects />} />
        <Route path="/technical" element={<TechnicalProjects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

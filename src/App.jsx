import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home        from "./Pages/Home/Home";
import Category    from "./Pages/Home/Categories/Category";
import Collections from "./Pages/Collections/Collections";
import Contact     from "./Pages/Contact/Contact";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>
        <Route path="/"           element={<Home />}        />
        <Route path="/categories" element={<Category />}    />
        <Route path="/collections" element={<Collections />} />
        <Route path="/contact"    element={<Contact />}     />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
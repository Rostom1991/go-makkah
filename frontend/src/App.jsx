import React from "react";
import Navbar from "./components/Navbar";
import Form from "./pages/Form";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <div className="bg-gray-50/50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subscribe" element={<Form />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;

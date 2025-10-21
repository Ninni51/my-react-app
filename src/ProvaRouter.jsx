import React, { useState } from "react";
import Home from "./Home";
import About from "./About";
import Profiles from "./Profiles";
import { BrowserRouter,Routes } from "react-router-dom";

const ProvaRouter = () => {
  const [link, setLink] = useState("Home");

  const handleRender = () => {
    if (link === "Home") {
      return <Home />;
    }
    if (link === "About") {
      return <About />;
    }
    if (link === "Profiles") {
      return <Profiles />;
    }
  };

  return (
    <div className="container-md">
      <h1>Router</h1>
      <nav className="navbar">
        <button className="btn btn-link nav-link" onClick={() => setLink("Home")}>
          Home
        </button>
        <button className="btn btn-link nav-link" onClick={() => setLink("About")}>
          About
        </button>
        <button className="btn btn-link nav-link" onClick={() => setLink("Profiles")}>
          Profiles
        </button>
      </nav>

      <div className="mt-4">{handleRender()}</div>
    </div>
  );
};

export default ProvaRouter;

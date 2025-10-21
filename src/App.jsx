import React from "react";
import CambiaColore from "./CambiaColore";
import MostraNascondi from "./MostraNascondi";
import Pizza from "./Pizza";
import Traccia from "./traccia";

const App = () => {
  return (
    <div className="app-container">
      <MostraNascondi></MostraNascondi>
      <Pizza></Pizza>
      <CambiaColore></CambiaColore>
      <Traccia></Traccia>
    </div>
  );
};

export default App;

import React, { useState } from "react";

function CambiaColore (){
    const [colore, setColore] = useState("black");
    return (   
        <div>
            <h1 style={{color: colore}}>Ciao Mondo!</h1>
            <button onClick={
                () => setColore("red")}>
                Rosso
            </button>
            <button onClick={
                () => setColore("blue")}>
                Blu
            </button>
            <button onClick={
                () => setColore("green")}>
                Verde
            </button>
        </div>
  );
};

export default CambiaColore;
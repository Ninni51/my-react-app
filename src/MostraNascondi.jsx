import React, { useState } from "react";

function MostraNascondi (){
    const [mostra, setMostra] = useState(false);
    return (   
        <div>
            <button onClick={
                () => setMostra(!mostra)}>
                {mostra ? "Nascondi" : "Mostra"}
            </button>
            {mostra && <p>Testo</p>}
        </div>
  );
};

export default MostraNascondi;
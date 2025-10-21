import React from "react";
import { useState } from "react";

function Traccia (){
    const [testo, setTesto] = useState('');

    const cambio = (e) => {
        setTesto(e.target.value);
    };

    return (
        <div>
            <input type="text" value={testo} onChange={cambio}></input>
            <p>Stai scrivendo: {testo}</p>
        </div>
    );
}

export default Traccia;
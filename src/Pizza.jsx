import React, { useState } from 'react';

function Pizza() {
    const[Pizza, setPizza] = useState("");
    return (
        <div>
        <label htmlFor="pizza-select">Scegli una Pizza: </label>
        <select
        id="color-select"
        value={Pizza}
        onChange={(event) => setPizza(event.target.value)}>
        <option value="0">-- Scegli --</option>
        <option value="1">Margherita</option>
        <option value="2">Diavola</option>
        <option value="3">Capricciosa</option>
        <option value="4">Bianca</option>
        <option value="5">Nutella</option>
        </select>
        </div>
    )
}; 

export default Pizza;
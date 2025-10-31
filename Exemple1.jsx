import { useState } from "react";

export default function Exemple1(){
    const [city,setCity]=useState("tunis");

    const handlechange=() => {
        setCity(" Bizerte");
    };

return(
    <div>
        <h1>Bonjour {city}🌤️</h1>
        <button onClick={handlechange}>changer la ville</button>
    </div>
);
}
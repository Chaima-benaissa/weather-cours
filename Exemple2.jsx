import { useState } from "react";

export default function Exemple2(){
    const[weather , setWeather] = useState("☀️soleil");
    
    const toggleWeather = () =>{
        setWeather((prev) =>(prev==="☀️Soleil"? "🌧️pluie":"☀️soleil"));

    };
    return(
        <div>
            <h1>Météo actuelle :{weather}</h1>
            <button onClick={toggleWeather}>changer la météo</button>
        </div>
    );

}
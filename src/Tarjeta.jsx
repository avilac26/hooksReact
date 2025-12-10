import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function Tarjeta (){
    const [nombre, setNombre] = useState("Juan Pérez");
    const [edad, setEdad] = useState(30);

    const saludo = () => {
        console.log("Tarjeta Montada")
    }

    const actualizacionEdad = () => {
        console.log("Se ha actualizado la edad");
    }

    useEffect(saludo, []);
    //useEffect(() => {
    //    console.log("Tarjeta Montada");
    // }, [] );  Es lo mismo

    useEffect(actualizacionEdad, [edad]);
    
    const modificarEdad = () => {
        setEdad(edad + 1);
    }
    return(
        <div>
            <h2>Tarjeta de presentación</h2>
            <p>Nombre: {nombre} </p>
            <p>Edad: {edad} años </p>
            <button onClick={modificarEdad}>Cumplir Años</button>
            <p>Profesión: Desarrollador Web</p>
        </div>
    )
}

export default Tarjeta;
for(let i = 0; i < 10; i++){
    // corregido la variable no declarada
    let niño = prompt("¿El niño ya tiene dulce? (1.Si - 2.No)");
    niño = parseInt(niño);
    // corregido mal uso de = al solo usar uno
    if (niño == 1){
        //corregida mala estructura de la condicion
        alert("El niño ya tiene dulce, no se le entrega dulce.");
    }
    else{
        alert("Dulce entregado");
    }
}
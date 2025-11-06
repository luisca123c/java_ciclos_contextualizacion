for(let i = 0; i < 5; i++)
{
    let cierre = false;
    //corregido que iniciaba por 0 en vez de 1
    for(let j = 1; j < 11; j++)
    {
        // corregido que resultado no estaba inicializado
        let resultado = prompt(`Resultado de 5 x ${j}`)
        resultado = parseInt(resultado);
        // corregido que la condicion estaba mal estructurada
        if(resultado == 5 * j)
        {
            alert("Correcto");
        }
        else
        {
            alert(`Incorrecto`);
            //corregido rotura de los ciclos mal estructurada en el diagrama de flujo
            cierre = true;
            break;
        }
    }
    if(cierre)
        {
            break;
        }
}
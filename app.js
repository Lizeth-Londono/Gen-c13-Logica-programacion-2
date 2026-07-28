/* Creo una funcion para solicitar una temperatura que sea valida y
en su funcion repita la pregunta mientras el usuario no escribe un valor*/
function solicitarTemperatura() {

    /* Creo una variable para almacenar el valor escrito por el user*/
    let entradaUsuario;

    /* Ahora creo una variable para almacenar la temperatura y que 
    se convierta al tipo number*/

    let temperaturaCelsius;

    /* Ahora repito las intrucciones mientras no tenga una 
    temperatura valida*/
    do {
        /* Solicito al usuario que ingrese la temperatura en Celsius */
        entradaUsuario = prompt("Ingrese la temperatura en Celsius:");

        /* Compruebo si el usuario presiono cencelar y en ese caso
        informo que el proceso fue cancelado y devuelvo null para
        detener el programa*/

        if (entradaUsuario === null) {
            alert("La conversion fue cancelada");
            return null;
        }

        /* Convierto el texto recibido en numero*/
        temperaturaCelsius = Number(entradaUsuario);

        /* Compruebo si el campo esta vacio o si el resultado de la
        conversion no es un numero valido*/
        if (entradaUsuario === "" || Number.isNaN(temperaturaCelsius)) {

            /* Ahora muestro un mensaje de error cuando el dato ingresado no
            es valido*/
            alert("Por favor, ingrese un valor numérico válido.");

        }

    } 
    /* Ahora con while se hace un bucle*/
    while (entradaUsuario === "" || Number.isNaN(temperaturaCelsius));

    /* Ahora devuelvo la temperatura valida para utilizarla en las 
    conversiones*/
    return temperaturaCelsius;
}

/* Ahora creo una funcion que convierte grados celsius a grados Fahrenheit */
function convertirFahrenheit(Celsius) {

    /* Ahora aplico la formula de conversion de 
    fahrenheit = Celsius x 9 / 5 + 32*/
    return (Celsius * 9/5) + 32;
}

/* Ahora creo una funcion que convierte grados celsius 
a grados Kelvin */
function convertirAKelvin(Celsius) {

    /* */
    return Celsius + 273.15;
}

/* Ahora creo una funcion principal para controlar el flujo
completo del programa*/
function ejecutarConversion() {

    /* Solicito la temperatura mediante la funcion de validacion*/
    const temperaturaCelsius = solicitarTemperatura();

    /* Ahora detengo el programa si el usuario cancela la opeeración*/
    if (temperaturaCelsius === null) {
        return;
    }

    /* Ahora convierto la temperatura a Fahrenheit*/
    const temperaturaFahrenheit = convertirFahrenheit(temperaturaCelsius);
    
    
    /* Ahora convierto la temperatura a kelvin*/
    const temperaturaKelvin = convertirAKelvin(temperaturaCelsius);

    /* Y muestro los resultados en la consola de la temperatura original*/
    console.log(`Grados Celsius: ${temperaturaCelsius}`);

    /* Ahora muestro el resultado en grados kelvin*/
    console.log(`Grados Kelvin: ${temperaturaKelvin}`);
    
    /* Ahora muestro el resultado en grados fahrenheit*/
    console.log(`Grados Fahrenheit: ${temperaturaFahrenheit}`);

    /* Ahora muestro tambien los resultados mediante una alerta para
    que el usuario pueda verlos facilmente*/
    alert(`Resultados de la conversión:\n\n` + 
        `Grados Celsius: ${temperaturaCelsius}\n` + 
        `Grados Kelvin: ${temperaturaKelvin}\n` + 
        `Grados Fahrenheit: ${temperaturaFahrenheit}`);
}

/* Ahora ejecuto la funcion principal cuando se carga el app.js*/
ejecutarConversion();
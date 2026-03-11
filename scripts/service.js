async function obtenerPaises() {

    try {
        const enlace = 'https://restcountries.com/v3.1/all?fields=name,flags';
        const respuesta = await fetch(enlace);
        const datos = await respuesta.json();
        estado.paises = datos.slice(0, 15);

    } catch (error) {
        console.log('Error al obtener los países:', error);
    }
}
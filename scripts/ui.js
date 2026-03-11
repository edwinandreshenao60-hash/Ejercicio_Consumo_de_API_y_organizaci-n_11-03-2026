function mostrarPaises() {

    const listaHTML = document.getElementById('contenedor-paises');

    estado.paises.forEach(function(paisActual) {

        const nombrePais = paisActual.name.common;
        const enlaceBandera = paisActual.flags.png;

        const nuevoItem = document.createElement('li');
        const nuevaImagen = document.createElement('img');

        nuevaImagen.src = enlaceBandera;
        nuevaImagen.width = 40;

        nuevoItem.textContent = nombrePais + ' ';
        nuevoItem.appendChild(nuevaImagen);
        listaHTML.appendChild(nuevoItem);
    });
}
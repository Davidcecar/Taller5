function crearElemento(tipo) {
    var nodo = document.createElement(tipo);
    return nodo;
}

function crearElementoTexto(tipo, texto) {
    var nodo = document.createElement(tipo);
    var textoNodo = document.createTextNode(texto);
    nodo.appendChild(textoNodo);
    return nodo;
}

function crearElementoImagen(url) {
    var nodo = crearElemento("img");
    nodo.src = url;
    
    return nodo;
}

function adicionarElementoABODY(nodo) {
    document.body.appendChild(nodo);
}

function adicionarElementoAContenedor(padre, hijo) {
    padre.appendChild(hijo);
}

function crearElementoLink(texto, url) {
    var nodo = crearElementoTexto("a", texto);
    nodo.href = url;
    return nodo;
}
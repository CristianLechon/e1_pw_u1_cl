let nombre;
let apellido;

function obtenerDatos() {
    nombre = document.getElementById('id_nombre').value;
    apellido = document.getElementById('id_apellido').value;
    limpiar();
    agregarTabla(nombre,apellido);
    
    
}

function limpiar(){
    document.getElementById('id_nombre').value = '';
    document.getElementById('id_apellido').value = '';
}

function pasarTabla(){
    obtenerDatos();
}

function agregarTabla(nombre,apellido) {
    let n = document.getElementById('id_nuevo_nombre');
    n.innerText = nombre + "\n";
    n.innerText = nombre + "\n";

    let a = document.getElementById('id_nuevo_apellido');
    a.innerText = apellido + "\n";
    a.innerText = apellido + "\n";

}

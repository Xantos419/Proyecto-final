let tareas = [
{
id:1,
titulo:"Login sistema",
estatus:"Por hacer",
comentarios:""
},
{
id:2,
titulo:"Base de datos",
estatus:"En progreso",
comentarios:""
},
{
id:3,
titulo:"Modulo reportes",
estatus:"Por hacer",
comentarios:""
}
];

let tareaSeleccionada = null;

function mostrarTareas(){

try{

let tabla = document.getElementById("cuerpoTabla");
tabla.innerHTML="";

tareas.forEach(tarea => {

let fila = document.createElement("tr");

fila.ondblclick = function(){
seleccionarTarea(tarea);
}

fila.innerHTML = `
<td>${tarea.id}</td>
<td>${tarea.titulo}</td>
<td>${tarea.estatus}</td>
<td>${tarea.comentarios}</td>
`;

tabla.appendChild(fila);

});

}catch(error){

console.error("Error al mostrar tareas:", error);

}

}

function seleccionarTarea(tarea){

try{

tareaSeleccionada = tarea;

document.getElementById("id").value = tarea.id;
document.getElementById("titulo").value = tarea.titulo;
document.getElementById("estatus").value = tarea.estatus;
document.getElementById("comentarios").value = tarea.comentarios;

}catch(error){

console.error("Error al seleccionar tarea:", error);

}

}

function actualizarTarea(){

try{

if(!tareaSeleccionada){
alert("Selecciona una tarea");
return;
}

let nuevoEstatus = document.getElementById("estatus").value;
let nuevoComentario = document.getElementById("nuevoComentario").value;

tareaSeleccionada.estatus = nuevoEstatus;

if(nuevoComentario.trim() !== ""){

let fecha = new Date().toLocaleString();

tareaSeleccionada.comentarios += 
`[${fecha}] ${nuevoComentario}\n`;

}

document.getElementById("nuevoComentario").value="";

mostrarTareas();

alert("Tarea actualizada");

}catch(error){

console.error("Error al actualizar:", error);

}

}

function filtrarTareas(){

try{

let filtro = document.getElementById("filtro").value;

let filas = document.querySelectorAll("#tablaTareas tbody tr");

filas.forEach(fila => {

let estatus = fila.children[2].textContent;

if(filtro === "Todos" || estatus === filtro){

fila.style.display="";

}else{

fila.style.display="none";

}

});

}catch(error){

console.error("Error en filtro:", error);

}

}

mostrarTareas();
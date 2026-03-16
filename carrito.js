let carrito = [];

function agregarProducto(){
 let nombre = prompt("Producto");
 let precio = Number(prompt("Precio"));

 carrito.push({nombre,precio});
}

const eliminarProducto = nombre =>{
 carrito = carrito.filter(p=>p.nombre !== nombre);
}

function mostrarCarrito(){
 carrito.forEach(p=>{
  console.log(p.nombre, p.precio);
 });
}

function menuCarrito(){
 let opcion;

 do{
  opcion = prompt("1 Agregar 2 Eliminar 3 Ver carrito 4 Salir");

  if(opcion==1) agregarProducto();
  if(opcion==2) eliminarProducto(prompt("Producto a eliminar"));
  if(opcion==3) mostrarCarrito();

 }while(opcion!=4);
}

menuCarrito();
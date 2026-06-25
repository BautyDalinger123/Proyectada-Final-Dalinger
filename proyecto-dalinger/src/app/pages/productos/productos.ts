import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';
import { ProductoCard } from '../../components/producto-card/producto-card';


@Component({
  selector: 'app-productos',
  imports: [Producto, ProductoCard,],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
productos: Producto[] = [
{ id: 1, nombre: 'Chevrolet Impala IV Sedan 1967', precio: 15000, descripcion: 'Chevrolet Impala es un ícono de los "muscle cars" y autos clásicos, famoso por su diseño de botella de Coca-Cola y su icónico motor V8.', imagen: "img/impala.png" },
{ id: 2, nombre: 'Ford Mustang Fastback 1965 ', precio: 15000, descripcion: 'El Ford Mustang Fastback es un modelo que se distingue por su caída de techo inclinada hacia la parte trasera, ofreciendo un perfil cupé sumamente deportivo.', imagen: "img/ford.png" },
{ id: 3, nombre: 'Pontiac GTO Judge 1971', precio: 15000, descripcion: 'El Pontiac GTO Judge de 1971 posee un potente motor V8 de 7.5 litros. Hoy es extremadamente raro, con solo 374 unidades construidas en total.', imagen: "img/pontiac.png" },
{ id: 4, nombre: '1970 Dodge Charger R/T ', precio: 15000, descripcion: 'El Dodge Charger R/T de 1970 es el muscle car estadounidense por excelencia. Reconocido por su diseño agresivo y su imponente motor V8.', imagen: "img/charger.png" },
{ id: 5, nombre: '1970 Chevrolet Chevelle SS LS6', precio: 15000, descripcion: 'El 1970 Chevrolet Chevelle SS LS6 es el rey absoluto de la época dorada de los muscle cars. Su motor V8 de 454 pulgadas cúbicas desarrollaba oficialmente 450 caballos de fuerza.', imagen: "img/chevelle.png" },
{ id: 6, nombre: '1969 Pontiac Firebird Convertible ', precio: 15000, descripcion: 'El 1969 Pontiac Firebird Convertible representa el último año de la codiciada primera generación de este icónico muscle car.', imagen: "img/firebird.png" },

];
onAgregar(producto: Producto) {
  alert(producto.nombre + ' agregado al carrito');
}
}

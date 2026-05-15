CREATE DATABASE PersonasProductos;
USE PersonasProductos;

create table Persona (
  cedula varchar(10) not null,
  nombre varchar(30),
  sexo varchar(1),
  Primary key(cedula)
);

create table Producto (
  codigo varchar(10) not null,
  descripcion varchar(30),
  precio integer,
  Primary key(codigo)
);

insert into Persona (cedula,nombre,sexo) values ('111','Juan','M');
insert into Persona (cedula,nombre,sexo) values ('222','Maria','F');
insert into Producto (codigo,descripcion,precio) values ('001','Vino',100);
insert into Producto (codigo,descripcion,precio) values ('002','Chocolate',50);
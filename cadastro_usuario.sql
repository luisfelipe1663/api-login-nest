CREATE DATABASE cadastro_usuario;
USE cadastro_usuario;
CREATE TABLE usuario(
	id INT auto_increment primary key,
    nome varchar(100) not null,
    email varchar(100) not null unique,
    senha varchar(255) not null
);
CREATE DATABASE BIBLIOTECA_isa

USE BIBLIOTECA_isa

CREATE TABLE USUARIO (
    ID_USUARIO INT PRIMARY KEY AUTO_INCREMENT,
    NOME VARCHAR (100) NOT NULL,
    EMAIL VARCHAR (120) NOT NULL UNIQUE,
    TELEFONE VARCHAR(20),
    ATIVO BOOLEAN DEFAULT TRUE
);

DROP TABLE USUARIO;
SELECT * FROM livro;
SELECT * FROM USUARIO;
SELECT nome,email FROM USUARIO;

CREATE TABLE LIVROs (
    id_livro INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) UNIQUE NOT NULL,
    ano_publicacao INT,
    quantidade INT NOT NULL
    -- CONSTRAINT chk_quantidade_positiva CHECK (quantidade >= 0)
);

CREATE TABLE EMPRESTIMO (
  id_emprestimo INT PRIMARY KEY AUTO_INCREMENT,
  data_emprestimo DATETIME DEFAULT CURRENT_TIMESTAMP,
  data_prevista DATE NOT NULL,
  data_devolucao DATE ,
  status_emprestimo VARCHAR(20) DEFAULT 'ABERTO' 
);


INSERT INTO USUARIO (nome, email, telefone, ATIVO) VALUES 
('Ana Silva', 'ana.silva@email.com', '11987654321', TRUE),
('Bruno Santos', 'bruno.santos@email.com', NULL, TRUE), 
('Carla Souza', 'carla.souza@email.com', '11912345677', TRUE),
('Daniel Lima', 'daniel.lima@email.com', '11998887766', TRUE);

INSERT INTO livros (titulo, autor, isbn, ano_publicacao, quantidade) VALUES
('Dom Casmurro', 'Machado de Assis', '9788535902777', 1899, 15),
('1984', 'George Orwell', '9788535914848', 1949, 8),
('O Senhores dos Anéis: A Sociedade do Anel', 'J.R.R. Tolkien', '9788595084742', 1954, 12),
('Cem Anos de Solidão', 'Gabriel García Márquez', '9788501012074', 1967, 5),
('O Hobbit', 'J.R.R. Tolkien', '9788595084759', 1937, 20),
('Pequno Manual antirracista', 'Djamila Ribeiro', 2020, 25),
('A Hora da Estrela', 'Clarice Lispector', '9788535931234', 1977, 10);

INSERT into emprestimo ( data_emprestimo, data_prevista, data_devolucao, status_emprestimo) VALUES
( '2023.09.09', '2023.09.06', '2023.09.08', ABERTO);
SELECT titulo, autor, isbn, ano_publicacao, quantidade FROM livros;
SELECT * FROM USUARIO WHERE id_usuario = 2;




UPDATE USUARIO 
SET telefone = '1195555-4433' 
WHERE id_usuario = 2;



















COMMIT
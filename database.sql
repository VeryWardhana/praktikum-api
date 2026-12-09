CREATE DATABASE praktikum_api;
USE praktikum_api;

CREATE TABLE mahasiswa (
  nim VARCHAR(10) PRIMARY KEY,
  nama VARCHAR(60) NOT NULL,
  prodi VARCHAR(40) NOT NULL
);

INSERT INTO mahasiswa (nim, nama, prodi) VALUES
('2026001', 'Alya', 'Informatika'),
('2026002', 'Bima', 'Sistem Informasi'),
('2026003', 'Citra', 'Informatika'),
('2026004', 'Dimas', 'Sistem Informasi');
CREATE TABLE patients (
    patientid INTEGER NOT NULL PRIMARY KEY,
    name VARCHAR(100) DEFAULT NULL,
    DoB DATE DEFAULT NULL
);

CREATE INDEX patients_name_nocase ON patients (name COLLATE NOCASE);

INSERT INTO patients (patientid, name, DoB) VALUES
    (1, 'Sara Brown', '1992-05-14'),
    (2, 'John Smith', '1985-09-23'),
    (3, 'Jack Ma', '1978-02-11');

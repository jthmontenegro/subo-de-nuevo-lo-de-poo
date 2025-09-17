class Estudiante {
    constructor(nombre, materias) {
        this.nombre = nombre;
        this.materias = materias;
    }
    listarMaterias() {
        return this.materias.join(', ');
    }
}

let e = new Estudiante('Jonathan', ['POO', 'Bases de Datos', 'Redes']);
console.log('Materias:', e.listarMaterias());
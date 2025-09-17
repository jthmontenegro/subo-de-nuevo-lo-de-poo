class Persona {
    constructor(identificacion, nombre, correo) {
        this.identificacion = identificacion;
        this.nombre = nombre;
        this.correo = correo;
    }
}

class Aprendiz extends Persona {
    constructor(identificacion, nombre, correo, puntajeIcfes) {
        super(identificacion, nombre, correo);
        this.puntajeIcfes = puntajeIcfes;
    }
    info() {
        console.log(`Aprendiz: ${this.nombre}, ICFES: ${this.puntajeIcfes}`);
    }
}

class Instructor extends Persona {
    constructor(identificacion, nombre, correo, especialidad) {
        super(identificacion, nombre, correo);
        this.especialidad = especialidad;
    }
    info() {
        console.log(`Instructor: ${this.nombre}, Especialidad: ${this.especialidad}`);
    }
}

let a = new Aprendiz('123', 'Jonathan', 'jon@example.com', 350);
a.info();
let i = new Instructor('456', 'Franco', 'franco@example.com', 'POO');
i.info();
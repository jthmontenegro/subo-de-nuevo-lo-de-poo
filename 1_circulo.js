class Circulo {
    constructor(radio) {
        this.radio = radio;
    }
    calcularArea() {
        return Math.PI * this.radio * this.radio;
    }
}

let c = new Circulo(5);
console.log('Área:', c.calcularArea());
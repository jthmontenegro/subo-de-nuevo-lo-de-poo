class CuentaBancaria {
    #saldo;
    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }
    depositar(monto) {
        this.#saldo += monto;
    }
    obtenerSaldo() {
        return this.#saldo;
    }
    retirar(monto) {
        if(monto <= this.#saldo) {
            this.#saldo -= monto;
            return monto;
        } else {
            console.log('Fondos insuficientes');
            return 0;
        }
    }
}

let cuenta = new CuentaBancaria(1000);
cuenta.depositar(500);
console.log('Saldo:', cuenta.obtenerSaldo());
cuenta.retirar(300);
console.log('Saldo:', cuenta.obtenerSaldo());
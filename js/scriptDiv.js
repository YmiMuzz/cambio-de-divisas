class ConvertidorDivisas {
    constructor() {
        //tasas fijas; equivalentes
        this.tasas = {
            MXN: { USD: 0.058, EUR: 0.053, JPY: 8.50, MXN: 1 },
            USD: { MXN: 17.24, EUR: 0.92, JPY: 147.50, USD: 1 },
            EUR: { MXN: 18.87, USD: 1.09, JPY: 161.50, EUR: 1 },
            JPY: { MXN: 0.118, USD: 0.0068, EUR: 0.0062, JPY: 1 }
        };

        //obj para guardar simbolos
        this.simbolos = {
            MXN: '$',
            USD: 'US$',
            EUR: '€',
            JPY: '¥'
        };
    }

    //--------------------------------------------------------------------------------
    convertir(cantidad, monedaOrigen, monedaDestino) {
        const tasa = this.tasas[monedaOrigen][monedaDestino];
        const resultado = cantidad * tasa;
        return resultado.toFixed(2);
    }

    generarResumen(cantidad, monedaOrigen, monedaDestino) {
        const cantidadConvertida = this.convertir(cantidad, monedaOrigen, monedaDestino);

        const banderaOrigen = `<img src="images/${monedaOrigen.toLowerCase()}.png" alt="${monedaOrigen}" width="30" height="20">`; //cambia tipo de moneda a minuscula, para poner la imagen correspondiente
        const banderaDestino = `<img src="images/${monedaDestino.toLowerCase()}.png" alt="${monedaDestino}" width="30" height="20">`;

        return `
            <p>${banderaOrigen} ${cantidad} ${this.simbolos[monedaOrigen]} (${monedaOrigen})</p>
            <p>↓</p>
            <p><strong>${banderaDestino} ${cantidadConvertida} ${this.simbolos[monedaDestino]} (${monedaDestino})</strong></p>
            <small>Tasa: 1 ${monedaOrigen} = ${this.tasas[monedaOrigen][monedaDestino]} ${monedaDestino}</small>
        `;
    }
}

document.getElementById('forms').addEventListener("submit", function (e) {
    e.preventDefault();

    const cantidad = parseFloat(document.getElementById('cantidad').value);
    const monedaOrigen = document.getElementById('monedaOrigen').value;
    const monedaDestino = document.getElementById('monedaDestino').value;

    const objConvertidor = new ConvertidorDivisas();

    document.getElementById('resumen').innerHTML =
        objConvertidor.generarResumen(cantidad, monedaOrigen, monedaDestino);
});

//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase?
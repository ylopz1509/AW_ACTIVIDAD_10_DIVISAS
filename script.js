class Convertidor {
    constructor(tasaMXN) {
        this.tasaMXN = tasaMXN;
        this.tasaUSD = 0.058; 
        this.tasaEUR = 0.053;
        this.tasaGBP = 0.041; 
        this.tasaCOP = 205.38;
    }

    // metodo para calcular todas las conversiones
    calcularConversiones() {
        const usd = (this.tasaMXN * this.tasaUSD).toFixed(2);
        const eur = (this.tasaMXN * this.tasaEUR).toFixed(2);
        const gbp = (this.tasaMXN * this.tasaGBP).toFixed(2);
        const cop = (this.tasaMXN * this.tasaCOP).toFixed(2);
        
        return { usd, eur, gbp, cop };
    }
    // metodo para generar el resumen en HTML
    resumen() {
        const conversiones = this.calcularConversiones();
        return `
            <p>Monto original: <strong>$ ${this.tasaMXN.toFixed(2)} MXN</strong></p>
            <ul>
                <li>🇺🇸 Dólares (USD): $ ${conversiones.usd}</li>
                <li>🇪🇺 Euros (EUR): € ${conversiones.eur}</li>
                <li>🇬🇧 Libras (GBP): $ ${conversiones.gbp}</li>
                <li>🇨🇴 Pesos Colombianos (COP): $ ${conversiones.cop}</li>

            </ul>
        `;
    }
}
document.getElementById('forma-convertidor').addEventListener("submit", function(e) {
    e.preventDefault();
    const monto = parseFloat(document.getElementById('tasa-mxn').value);
    if (monto > 0) {
        const objConvertidor = new Convertidor(monto);
        document.getElementById('resultado-conversion').innerHTML = objConvertidor.resumen();
    } else {
        document.getElementById('resultado-conversion').innerHTML = "<p>No es valido</p>";
    }
});
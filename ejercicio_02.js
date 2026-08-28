const PORCENTAJE_AFP = 0.0725;
const PORCENTAJE_ISSS = 0.03;
const TOPE_ISSS = 30;

// Tabla mensual de retencion del Impuesto sobre la Renta (Decreto Ejecutivo No. 95, 2015).
const TRAMOS_RENTA = [
    { hasta: 472.00, porcentaje: 0, exceso: 0, cuotaFija: 0 },
    { hasta: 895.24, porcentaje: 0.10, exceso: 472.00, cuotaFija: 17.67 },
    { hasta: 2038.10, porcentaje: 0.20, exceso: 895.24, cuotaFija: 60.00 },
    { hasta: Infinity, porcentaje: 0.30, exceso: 2038.10, cuotaFija: 288.57 }
];

function redondear(valor) {
    return Math.round(valor * 100) / 100;
}

function calcularRenta(baseImponible) {
    const tramo = TRAMOS_RENTA.find((rango) => baseImponible <= rango.hasta);
    const renta = (baseImponible - tramo.exceso) * tramo.porcentaje + tramo.cuotaFija;
    return redondear(renta);
}

function calcularSalario(salarioBruto) {
    const afp = redondear(salarioBruto * PORCENTAJE_AFP);
    const isss = redondear(Math.min(salarioBruto * PORCENTAJE_ISSS, TOPE_ISSS));
    const baseImponible = redondear(salarioBruto - afp - isss);
    const renta = calcularRenta(baseImponible);
    const totalDescuentos = redondear(afp + isss + renta);
    const salarioNeto = redondear(salarioBruto - totalDescuentos);

    return {
        salarioBruto: redondear(salarioBruto),
        afp: afp,
        isss: isss,
        baseImponible: baseImponible,
        renta: renta,
        totalDescuentos: totalDescuentos,
        salarioNeto: salarioNeto
    };
}

function validarSalario(salarioBruto) {
    const errores = [];

    if (isNaN(salarioBruto) || salarioBruto <= 0) {
        errores.push('El salario bruto debe ser un numero mayor que cero.');
    }

    return errores;
}

function formatearMoneda(valor) {
    return valor.toLocaleString('es-SV', {
        style: 'currency',
        currency: 'USD'
    });
}

const formulario = document.getElementById('formulario');
const listaErrores = document.getElementById('errores');
const divResultado = document.getElementById('resultado');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const salarioBruto = parseFloat(document.getElementById('salarioBruto').value);
    const errores = validarSalario(salarioBruto);
    listaErrores.innerHTML = '';

    if (errores.length > 0) {
        errores.forEach((error) => {
            const elemento = document.createElement('li');
            elemento.textContent = error;
            listaErrores.appendChild(elemento);
        });
        divResultado.classList.add('oculto');
        return;
    }

    const resultado = calcularSalario(salarioBruto);

    document.getElementById('salidaBruto').textContent = formatearMoneda(resultado.salarioBruto);
    document.getElementById('salidaAfp').textContent = formatearMoneda(resultado.afp);
    document.getElementById('salidaIsss').textContent = formatearMoneda(resultado.isss);
    document.getElementById('salidaBase').textContent = formatearMoneda(resultado.baseImponible);
    document.getElementById('salidaRenta').textContent = formatearMoneda(resultado.renta);
    document.getElementById('salidaDescuentos').textContent = formatearMoneda(resultado.totalDescuentos);
    document.getElementById('salidaNeto').textContent = formatearMoneda(resultado.salarioNeto);

    divResultado.classList.remove('oculto');
});

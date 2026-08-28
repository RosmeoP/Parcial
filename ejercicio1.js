function calcularPrestamo(cantidadPrestamo, anos, interesAnual) {
    const cantidadCuotas = anos * 12;
    const interesMensual = interesAnual / 100 / 12;

    let cuotaMensual;
    if (interesMensual === 0) {
        cuotaMensual = cantidadPrestamo / cantidadCuotas;
    } else {
        const factor = Math.pow(1 + interesMensual, cantidadCuotas);
        cuotaMensual = (cantidadPrestamo * interesMensual * factor) / (factor - 1);
    }

    const totalPagado = cuotaMensual * cantidadCuotas;
    const totalIntereses = totalPagado - cantidadPrestamo;

    return {
        cuotaMensual: cuotaMensual,
        cantidadCuotas: cantidadCuotas,
        totalPagado: totalPagado,
        totalIntereses: totalIntereses
    };
}

function validarDatos(cantidadPrestamo, anos, interesAnual) {
    const errores = [];

    if (isNaN(cantidadPrestamo) || cantidadPrestamo <= 0) {
        errores.push('La cantidad del prestamo debe ser mayor que cero.');
    }

    if (isNaN(anos) || anos <= 0) {
        errores.push('Los anos de pago deben ser mayores que cero.');
    }

    if (isNaN(interesAnual) || interesAnual < 0) {
        errores.push('El interes anual no puede ser negativo.');
    }

    return errores;
}

function formatearMoneda(valor) {
    return valor.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN'
    });
}

const formulario = document.getElementById('formulario');
const listaErrores = document.getElementById('errores');
const divResultado = document.getElementById('resultado');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const cantidadPrestamo = parseFloat(document.getElementById('cantidad').value);
    const anos = parseFloat(document.getElementById('anos').value);
    const interesAnual = parseFloat(document.getElementById('interes').value);

    const errores = validarDatos(cantidadPrestamo, anos, interesAnual);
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

    const resultado = calcularPrestamo(cantidadPrestamo, anos, interesAnual);

    document.getElementById('cuotaMensual').textContent = formatearMoneda(resultado.cuotaMensual);
    document.getElementById('cantidadCuotas').textContent = resultado.cantidadCuotas;
    document.getElementById('totalPagado').textContent = formatearMoneda(resultado.totalPagado);
    document.getElementById('totalIntereses').textContent = formatearMoneda(resultado.totalIntereses);

    divResultado.classList.remove('oculto');
});

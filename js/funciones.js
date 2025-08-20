// Función que crea un arreglo de largo n, donde cada posición es el doble del anterior
function crearArregloDoble(n) {
    const arreglo = [];
    let valor = 1;
    for (let i = 0; i < n; i++) {
        arreglo.push(valor);
        valor *= 2;
    }
    return arreglo;
}

// Función que obtiene el mayor número de un arreglo de largo 10
function obtenerMayor(arreglo) {
    if (arreglo.length !== 10) {
        throw new Error("El arreglo debe tener exactamente 10 elementos.");
    }
    return Math.max(...arreglo);
}

// Función que obtiene un día de la semana dado su número
function obtenerDiaSemana(numero) {
    const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    if (numero < 1 || numero > 7) {
        throw new Error("El número debe estar entre 1 y 7.");
    }
    return diasSemana[numero - 1];
}

// Función que busca un elemento en un arreglo de números
function buscarElemento(arreglo, elemento) {
    if (arreglo.length > 100) {
        throw new Error("El arreglo no puede tener más de 100 elementos.");
    }
    return arreglo.includes(elemento);
}

// 1. Función para calcular la sumatoria de 1 hasta n
function calcularSumatoria(n) {
    if (n < 1 || n >= 100) {
        throw new Error("El número debe ser un entero mayor o igual a 1 y menor que 100.");
    }
    return (n * (n + 1)) / 2; // Fórmula de sumatoria
}

// 2. Función para determinar si un número es primo
function esPrimo(numero) {
    if (numero <= 1) return false;
    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) return false;
    }
    return true;
}

// 3. Función para imprimir una cuenta regresiva desde n
function cuentaRegresiva(n) {
    if (n < 1 || n >= 100) {
        throw new Error("El número debe ser un entero mayor o igual a 1 y menor que 100.");
    }
    const resultado = [];
    for (let i = n; i >= 1; i--) {
        resultado.push(i);
    }
    return resultado;
}

// 4. Función para calcular la sumatoria de números pares en un rango
function sumatoriaPares(n) {
    if (n <= 10 || n >= 1000) {
        throw new Error("El número debe ser un entero mayor que 10 y menor que 1000.");
    }
    let sumatoria = 0;
    for (let i = 2; i <= n; i += 2) {
        sumatoria += i;
    }
    return sumatoria;
}

// 5. Función para imprimir la tabla de multiplicar de un número hasta el 12
function tablaMultiplicar(n) {
    const resultado = [];
    for (let i = 1; i <= 12; i++) {
        resultado.push(`${n} x ${i} = ${n * i}`);
    }
    return resultado;
}

// 6. Función para ordenar un arreglo ascendentemente
function ordenarArregloAscendente(arreglo) {
    return arreglo.sort((a, b) => a - b);
}
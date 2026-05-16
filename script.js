// 1. Selectores de Elementos del DOM
const passwordDisplay = document.getElementById('password-display');
const btnCopy = document.getElementById('btn-copy');
const copyText = document.getElementById('copy-text');
const lengthSlider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');
const passwordForm = document.getElementById('password-form');

// Selectores de los filtros Checkbox
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');

// 2. Diccionarios de datos para la generación
const caracters = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-="
};

// 3. Sincronizar el valor numérico con el movimiento del slider
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
});

// 4. Función Núcleo: Crear la contraseña aleatoria
function generarContrasena(longitud, opciones) {
    let poolCaracteres = "";
    let contrasenaFinal = "";

    // Construimos la bolsa de caracteres permitidos según los checkboxes
    if (opciones.useUppercase) poolCaracteres += caracters.uppercase;
    if (opciones.useLowercase) poolCaracteres += caracters.lowercase;
    if (opciones.useNumbers) poolCaracteres += caracters.numbers;
    if (opciones.useSymbols) poolCaracteres += caracters.symbols;

    // Si el usuario desmarcó absolutamente todo, devolvemos un string vacío
    if (poolCaracteres === "") return "";

    // Ciclo para elegir índices aleatorios de nuestra bolsa armada
    for (let i = 0; i < longitud; i++) {
        const indiceAleatorio = Math.floor(Math.random() * poolCaracteres.length);
        contrasenaFinal += poolCaracteres[indiceAleatorio];
    }

    return contrasenaFinal;
}

// 5. Escuchar el envío del formulario
passwordForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Evitamos recarga de página

    const longitud = parseInt(lengthSlider.value);
    
    // Objeto con el estado actual de las configuraciones
    const opciones = {
        useUppercase: uppercaseCheck.checked,
        useLowercase: lowercaseCheck.checked,
        useNumbers: numbersCheck.checked,
        useSymbols: symbolsCheck.checked
    };

    const nuevaContrasena = generarContrasena(longitud, opciones);

    if (nuevaContrasena === "") {
        alert("⚠️ ¡Por favor selecciona al menos un tipo de carácter!");
        return;
    }

    // Inyectamos el resultado en el DOM
    passwordDisplay.value = nuevaContrasena;
    
    // Reiniciamos el estado visual del botón de copiar por si había cambiado
    copyText.textContent = "Copiar";
});

// 6. Funcionalidad del portapapeles (Copiar al portapapeles)
btnCopy.addEventListener('click', () => {
    const passwordAClonar = passwordDisplay.value;

    if (passwordAClonar === "" || passwordAClonar === "P4$$w0rd!") return;

    // API nativa moderna del navegador para copiar texto
    navigator.clipboard.writeText(passwordAClonar).then(() => {
        copyText.textContent = "¡Copiado! 💕";
        
        // Regresa a la palabra normal tras 2 segundos
        setTimeout(() => {
            copyText.textContent = "Copiar";
        }, 2000);
    });
});
const idadeInput = document.getElementById('idade');
const resultadoDiv = document.getElementById('resultado');
const btnVerificar = document.getElementById('verificar');

btnVerificar.addEventListener('click', () => {
    const idade = parseInt(idadeInput.value, 10);
    if (isNaN(idade)) {
        resultadoDiv.textContent = 'Por favor, digite uma idade válida.';
        return;
    }
    if (idade >= 18) {
        resultadoDiv.textContent = 'Você é maior de idade.';
    } else {
        resultadoDiv.textContent = 'Você não é maior de idade.';
    }
});
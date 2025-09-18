document.getElementById('form-idade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o envio do formulário

    // Pega o valor da idade
    const idade = parseInt(document.getElementById('idade').value);

    let resultado = "";

    // Verifica as condições
    if (idade < 16) {
        resultado = "Você não pode votar, pois é menor de 16 anos.";
    } else if (idade >= 16 && idade <= 18) {
        resultado = "O voto é facultativo para você.";
    } else if (idade > 18 && idade <= 65) {
        resultado = "O voto é obrigatório para você.";
    } else {
        resultado = "O voto é facultativo para você, pois tem mais de 65 anos.";
    }

    // Exibe o resultado
    document.getElementById('resultado').innerText = resultado;
});

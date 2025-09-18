// Função para buscar o endereço via API dos Correios
function buscarEndereco(cep) {
    // Limpa os campos de endereço antes de preencher
    $('#logradouro').val('');
    $('#bairro').val('');
    $('#cidade').val('');
    $('#estado').val('');

    // Remove todos os caracteres que não são números
    var cepLimpo = cep.replace(/\D/g, '');

    // Verifica se o CEP tem 8 dígitos
    if (cepLimpo.length === 8) {
        // URL da API dos Correios
        var url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

        // Fazendo a requisição para a API dos Correios
        $.getJSON(url, function(data) {
            if (data.erro) {
                // Caso o CEP seja inválido
                alert('CEP não encontrado');
            } else {
                // Preenche os campos do endereço
                $('#logradouro').val(data.logradouro);
                $('#bairro').val(data.bairro);
                $('#cidade').val(data.localidade);
                $('#estado').val(data.uf);
            }
        }).fail(function() {
            alert('Erro ao buscar o CEP. Tente novamente.');
        });
    } else {
        alert('Por favor, digite um CEP válido.');
    }
}

// Evento de "blur" no campo CEP para chamar a função de buscar o endereço
$('#cep').on('blur', function() {
    var cep = $(this).val();
    buscarEndereco(cep);
});

// Evento para o envio do formulário
$('#form-cadastro').on('submit', function(event) {
    event.preventDefault(); // Evita o envio do formulário

    // Obtém os valores dos campos
    var nome = $('#nome').val();
    var email = $('#email').val();
    var cep = $('#cep').val();

    // Verifica se os campos estão preenchidos
    if (nome && email && cep) {
        alert('Cadastro realizado com sucesso!');
        // Aqui você pode enviar os dados para um servidor, salvar no banco de dados, etc.
    } else {
        alert('Preencha todos os campos corretamente.');
    }
});

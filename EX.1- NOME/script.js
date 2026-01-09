// 1. Pegamos os elementos (Atenção ao nome displayResult igual em tudo)
const inputNome = document.getElementById('your-name');
const formulario = document.getElementById('form');
const displayResult = document.getElementById('result-display');

// 2. Evento de clique no botão Resultado
formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o refresh padrão
    
    const nome = inputNome.value;

    // SE o nome estiver vazio, a página recarrega (limpa tudo)
    if (nome === "") {
        alert("Por favor, digite um nome!");
        
        // Esta linha limpa o nome que estava aparecendo antes
        displayResult.innerText = ""; 
        
        // Opcional: esconde a animação voltando para cima
        displayResult.style.transform = 'translateY(-20px)'; 
        
        return; 
    }

    // SE o nome NÃO estiver vazio, ele mostra o resultado
    displayResult.innerText = nome;
    
    // Corrija aqui: translateY (com 's')
// ... (parte de cima do código até a linha 23)
    displayResult.style.transform = 'translateY(0px)';
}); // Fecha o evento do formulário corretamente aqui
// Seleciona o botão de copiar pelo ID
const botaoCopiar = document.getElementById('btn-copiar');

botaoCopiar.addEventListener('click', function() {
    // 1. Verifica se o campo está vazio antes de qualquer coisa
    if (inputNome.value === "") {
        alert("Não há nada para copiar!"); 
        return; // Para o código aqui e não mostra a mensagem de sucesso
    }

    // 2. Se não estiver vazio, segue o processo de cópia
    inputNome.select();
    inputNome.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(inputNome.value).then(() => {
        alert("Nome copiado com sucesso!");
    });
});
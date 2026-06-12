function mostrarSimulacao(acao) {
    const boxResultado = document.getElementById('resultado-simulacao');
    
    let mensagem = "";

    switch(acao) {
        case 'reflorestar':
            mensagem = "🌱 <strong>Impacto:</strong> Retém cerca de 150 a 200 toneladas de CO₂ da atmosfera ao longo dos anos e protege a fauna local.";
            break;
        case 'bioinsumo':
            mensagem = "🪲 <strong>Impacto:</strong> Reduz em até 40% a dependência de defensivos químicos, preservando polinizadores (como abelhas) e a saúde do solo.";
            break;
        case 'gotejamento':
            mensagem = "💧 <strong>Impacto:</strong> Economiza até 50% de água em comparação com a irrigação convencional, direcionando o recurso exatamente para a raiz.";
            break;
        default:
            mensagem = "Selecione uma prática sustentável acima para ver o impacto positivo.";
    }

    // Altera o texto com efeito visual simples
    boxResultado.innerHTML = mensagem;
    boxResultado.style.borderColor = "#2e7d32";
}
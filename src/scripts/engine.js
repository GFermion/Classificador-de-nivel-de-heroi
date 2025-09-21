// script.js - Arquivo JavaScript externo

// Ajusta o volume da musica de fundo
document.getElementById('background-music').volume = 0.1; 

// Aguardar o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Obter referência ao formulário
    const heroForm = document.getElementById('heroForm');
    
    // Adicionar evento de submit ao formulário
    heroForm.addEventListener('submit', function(event) {
        // Prevenir o comportamento padrão de envio do formulário
        event.preventDefault();
        
        // Obter os valores dos campos
        const nome = document.getElementById('nome').value;
        const xp = parseInt(document.getElementById('xp').value);
        const classe = document.getElementById('classe').value;
        
        // Validar entrada
        if (!nome || isNaN(xp) || xp < 0) {
            alert('Por favor, preencha todos os campos corretamente.');
            return;
        }
        
        // Determinar o rank com base no XP
        let rank;
        if (xp < 1000) {
            rank = 'Ferro';
        } else if (xp <= 2000) {
            rank = 'Bronze';
        } else if (xp <= 5000) {
            rank = 'Prata';
        } else if (xp <= 7000) {
            rank = 'Ouro';
        } else if (xp <= 8000) {
            rank = 'Platina';
        } else if (xp <= 9000) {
            rank = 'Ascendente';
        } else if (xp <= 10000) {
            rank = 'Imortal';
        } else {
            rank = 'Radiante';
        }
        
        // Exibir o resultado
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.innerHTML = `
            <h2>Resultado</h2>
            <p>Herói: <span class="heroi">${nome}</span> <br><br> Classe: <span class="classe">${classe}</span> <br><br> Ranking: <span class="rank ${rank}">${rank}</span></p>
        `;
        resultadoDiv.style.display = 'block';
    });
});
document.addEventListener('DOMContentLoaded', function () {
    // Desabilita o clique direito em todas as imagens
    document.querySelectorAll('.profile img').forEach(img => {
        img.addEventListener('contextmenu', event => event.preventDefault());

        // Previne arrastar e soltar
        img.addEventListener('dragstart', event => event.preventDefault());

        // Adiciona um overlay transparente sobre a imagem
        img.parentElement.style.position = 'relative';
    });
});
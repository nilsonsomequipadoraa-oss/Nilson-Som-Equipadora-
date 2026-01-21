function mostrarConteudo(aba) {
    const abas = document.querySelectorAll('.aba');
    abas.forEach(function(elemento) {
        elemento.style.display = 'none';
    });
    document.getElementById(aba).style.display = 'block';
}
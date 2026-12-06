// Ponto Novel — site de vendas
// JavaScript básico: rolagem suave, destaque do combo e
// registro simples de cliques nos botões de compra (só no console,
// sem enviar dados para lugar nenhum).

// Rolagem suave para os links do menu (navegação interna)
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (evento) {
    var destino = document.querySelector(link.getAttribute("href"));
    if (destino) {
      evento.preventDefault();
      destino.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Registrar (só no console do navegador) qual botão de compra foi clicado.
// Útil para aprender addEventListener e para conferir os links no teste.
document.querySelectorAll('a[href*="pay.kiwify.com.br"]').forEach(function (botao) {
  botao.addEventListener("click", function () {
    console.log("Clique em comprar:", botao.textContent.trim(), "->", botao.href);
  });
});

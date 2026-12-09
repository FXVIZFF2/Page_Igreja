document.addEventListener("DOMContentLoaded", () => {
    const btnContribuicao = document.querySelector("#btn-info-contribuicao");
    const avisoContribuicao = document.querySelector("#aviso-contribuicao");
    const secoes = document.querySelectorAll("main section[id]");
    const linksNav = document.querySelectorAll("nav a.links");

    // 1. Manipulação do DOM ao clicar no botão de orientações de contribuição
    if (btnContribuicao && avisoContribuicao) {
        let orientacaoVisivel = false;

        btnContribuicao.addEventListener("click", () => {
            orientacaoVisivel = !orientacaoVisivel;

            if (orientacaoVisivel) {
                avisoContribuicao.className = "alert alert-info mt-3 mb-0 small";
                avisoContribuicao.textContent =
                    "As contribuições podem ser entregues presencialmente na igreja ou consultadas com a secretaria após os cultos.";
                btnContribuicao.textContent = "Ocultar orientações";
            } else {
                avisoContribuicao.className = "mt-2 mb-0 small fw-bold";
                avisoContribuicao.textContent = "";
                btnContribuicao.textContent = "Ver orientações";
            }
        });
    }

    // 2. Destaque visual da seção ativa conforme a rolagem
    function atualizarSecaoAtiva() {
        const pontoReferencia = window.scrollY + 140;
        let idAtivo = "";

        secoes.forEach((secao) => {
            const topo = secao.offsetTop;
            const altura = secao.offsetHeight;

            if (pontoReferencia >= topo && pontoReferencia < topo + altura) {
                idAtivo = secao.getAttribute("id");
            }
        });

        secoes.forEach((secao) => {
            const ativa = secao.getAttribute("id") === idAtivo;
            secao.classList.toggle("border-start", ativa);
            secao.classList.toggle("border-4", ativa);
            secao.classList.toggle("border-dark", ativa);
            secao.classList.toggle("ps-3", ativa);
        });

        linksNav.forEach((link) => {
            const href = link.getAttribute("href");
            const corresponde = href === `#${idAtivo}`;
            link.classList.toggle("fw-bold", corresponde);
            link.classList.toggle("text-decoration-underline", corresponde);
        });
    }

    window.addEventListener("scroll", atualizarSecaoAtiva, { passive: true });
    atualizarSecaoAtiva();
});
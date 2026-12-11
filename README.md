# Vidas Para Cristo — Assembleia de Deus

Aplicação web institucional desenvolvida como projeto final do 1º ano do curso de **Desenvolvimento de Sistemas**. O objetivo do projeto é apresentar informações sobre a igreja, grupos de participação, programação de cultos, orientações de contribuição e uma página de cadastro/login de membros.

## Demonstração

- **Aplicação online:** [Clique aqui para acessar o projeto](https://seu-usuario.github.io/seu-repositorio/)
- **Repositório no GitHub:** [github.com/seu-usuario/seu-repositorio](https://github.com/seu-usuario/seu-repositorio)

> *Substitua os links acima pelas URLs reais do seu repositório e da sua hospedagem antes de publicar.*

---

## Funcionalidades

- **Página principal (`index.html`):**
  - Cabeçalho com identidade visual e acesso rápido à área de cadastro/login.
  - Navegação interna com rolagem suave (`smooth scroll`) e destaque dinâmico da seção ativa conforme a rolagem da página.
  - Barra lateral de avisos sobre os cultos da semana.
  - Seções institucionais: **Sobre Nós**, **Participe** (Jovens e Adolescentes, Grupo de Louvor e Círculo de Oração), **Programação**, **Contribua** e **Contatos**.
  - Renderização dinâmica dos cards de **Programação** a partir de um array em JavaScript.
  - Botão interativo para exibir e ocultar orientações sobre dízimos e ofertas.
- **Página de cadastro (`login.html`):**
  - Formulário estruturado com validação nativa de campos obrigatórios (`nome`, `e-mail` e `senha`) e mensagens de feedback dinâmicas via JavaScript.
- **Design responsivo:**
  - Layout adaptado para desktop, tablet e celular combinando **CSS Grid**, **Media Queries** e o sistema de grid do **Bootstrap 5**.

---

## Tecnologias Utilizadas

- **HTML5 Semântico** (`header`, `nav`, `aside`, `main`, `section`, `footer`)
- **CSS3 Personalizado** (CSS Grid Layout, Flexbox e Media Queries)
- **JavaScript (ES6+)** (manipulação do DOM, eventos e renderização dinâmica)
- **Bootstrap 5.3** (grid responsivo, cards, botões, alertas, badges e formulários)

---

## Estrutura de Pastas

```text
├── index.html
├── login.html
├── README.md
└── src/
    ├── assets/
    │   └── logo_test.jpg
    ├── css/
    │   ├── login.css
    │   └── style.css
    └── js/
        ├── login.js
        └── script.js

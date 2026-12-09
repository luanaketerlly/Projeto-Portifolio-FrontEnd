document.addEventListener("DOMContentLoaded", () => {
    // Materiais anexados a cada tópico (a chave deve ser igual ao texto do item da lista no HTML).
    // Para adicionar um novo resumo, basta incluir uma nova entrada com "url" e "descricao".
    const materiaisPorTopico = {
        "Banco de dados (Especialização MYSQL)": {
            url: "materiais/resumo-mysql.pdf",
            descricao: "Abrir resumo em PDF de MySQL"
        },
        "Microsoft Power BI para Business Intelligence e Data Science (Especialização Extracurricular)": {
            url: "materiais/dashboard-powerbi.png",
            descricao: "Abrir imagem de Dashboard no Power BI"
        },
        "Tópicos de Big Data em Python": {
            url: "",
            descricao: ""
        }
    };

    // Normaliza o texto (minúsculas e sem espaços repetidos) para a comparação não falhar por detalhes de digitação
    const normalizar = (texto) => texto.trim().replace(/\s+/g, " ").toLowerCase();

    const materiaisNormalizados = {};
    Object.entries(materiaisPorTopico).forEach(([topico, material]) => {
        materiaisNormalizados[normalizar(topico)] = material;
    });

    // Seleciona cada <li> da lista (e não a <ul> inteira)
    const itens = document.querySelectorAll(".Conhecimentos .list-group-item");

    itens.forEach((item) => {
        const titulo = item.textContent.trim();
        const material = materiaisNormalizados[normalizar(titulo)];

        // Ignora itens sem material cadastrado ou sem URL
        if (!material || !material.url) return;

        item.classList.add("item-clicavel");
        item.style.cursor = "pointer";
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
        item.title = material.descricao || `Abrir material de ${titulo}`;

        const abrirMaterial = () => {
            window.open(material.url, "_blank", "noopener,noreferrer");
        };

        item.addEventListener("click", abrirMaterial);
        item.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                abrirMaterial();
            }
        });
    });
});

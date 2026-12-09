document.addEventListener("DOMContentLoaded", () =>{
    const materiaisPorTopico = {
      "Banco de Dados (Especialização MYSQL)":{
        url: "materiais/resumo-mysql.pdf",
        descricao: "Abrir resumo em PDF de MySQL"

        },
        "Microsoft Power BI para Business Intelligence e Data Science (Especialização Extracurricular)": {
        url: "materiais/dashboard-powerbi.png",
        descricao: "Abrir imagem de Dashboard no Power BI"
        },
        "Tópicos de Big Data em Python": {
        url:"",
        descricao:""
        }
    };
        const itens = document.querySelectorAll(".list-group.list-group-horizontal.flex-wrap.Conhecimentos");
        itens.forEach((item)=> {
        const titulo = item.textContent.trim();
        const material = materiaisPorTopico[titulo];

            if(material || !material.url) return;
            item.classList.add("item-clicavel");
            item.style.cursor = "pointer";
            item.setAttribute("role", "button");
            item.setAttribute("tabindex", "0");
            item.title = material.descricao || `Abrir material de ${titulo}`;

            const abrirMaterial = () => {
            window.open(material.url, "_blank", "noopener, noreferrer");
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
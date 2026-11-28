# ✈️ Viagem dos Sonhos - Agência de Turismo (Full Stack)

Aplicação web Full Stack de agência de viagens internacionais com Dark Mode, simulador dinâmico de pacotes e persistência de orçamentos e contatos em banco de dados MySQL.

🔗 **Acesse a versão frontend online:** https://mavibento.github.io/viagem-dos-sonhos/

## ✨ Funcionalidades
* **Catálogo de Destinos e Promoções:** Apresentação de pacotes com modo claro e escuro (**Dark Mode**) persistente no navegador.
* **Simulador de Orçamento:** Cálculo em tempo real por destino, diárias e número de viajantes, gravando cada simulação na tabela `orcamentos` (`POST /api/orcamentos`).
* **Atendimento Integrado:** Formulário de contato conectado à rota `POST /api/contatos` para registro de leads no MySQL.

## 🛠️ Tecnologias Utilizadas
* **Frontend:** HTML5, CSS3 (Grid & Flexbox Responsivo) e JavaScript
* **Backend:** Node.js e Express
* **Banco de Dados:** MySQL (`banco.sql` incluso)

## 🚀 Como rodar localmente
1. Execute o script `banco.sql` no MySQL Workbench para criar o banco `viagem_sonhos_db`.
2. Configure sua senha do MySQL no arquivo `server.js`.
3. Instale as dependências com `npm install` e inicie o servidor com `node server.js`.
4. Acesse `http://localhost:3001` no navegador.

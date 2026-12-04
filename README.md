# 🚀 GuigsHub — [Nome do Tema Escolhido, ex: Gerenciador de Tarefas]

> Projeto Integrador II – Atividade Final | Desenvolvimento de Aplicação Web Front-end.

📂 **Repositório:** [guilhermec16/GuigsHub-](https://github.com/guilhermec16/GuigsHub-.git)

---

## 📋 1. Sobre o Projeto e Planejamento

### 🎯 Problema Identificado
[Descreva brevemente a dor do cotidiano que o projeto resolve. Exemplo para Controle Financeiro: *"Muitas pessoas enfrentam dificuldades para acompanhar seus gastos diários e manter o controle sobre o saldo disponível, recorrendo a anotações manuais desorganizadas ou planilhas complexas."*]

### 💡 Solução Proposta
O **GuigsHub** é uma aplicação web front-end desenvolvida para resolver esse problema de forma simples, rápida e intuitiva. A plataforma permite que o usuário [descreva a ação principal: *registre, consulte e gerencie suas informações diretamente pelo navegador*], oferecendo uma interface moderna, responsiva e com persistência de dados local, eliminando a necessidade de configurações complexas ou servidores externos.

### 👥 Público-Alvo
[Ex: Estudantes, autônomos ou qualquer usuário que busque praticidade para organizar suas rotinas diárias pelo computador ou smartphone.]

---

## ⚙️ 2. Levantamento de Requisitos

### Requisitos Funcionais (RF)
- **RF01 – Cadastro de registros:** O sistema permite inserir novos dados por meio de formulários estruturados.
- **RF02 – Listagem e consulta:** Exibição dinâmica e organizada dos itens cadastrados na interface.
- **RF03 – Edição e exclusão:** O usuário pode atualizar status/informações ou remover registros existentes.
- **RF04 – Cálculos / Filtros automáticos:** [Adapte ao seu tema, ex: *Cálculo automático de saldo/totais em tempo real* ou *Filtragem de itens por status/categoria*].
- **RF05 – Persistência de dados:** Salvamento automático de todas as alterações no navegador via `LocalStorage`.

### Requisitos Não Funcionais (RNF)
- **RNF01 – Responsividade:** Interface adaptável para dispositivos móveis (smartphones), tablets e desktops.
- **RNF02 – Usabilidade:** Design limpo, intuitivo e com feedback visual claro para ações e erros.
- **RNF03 – Validação de dados:** Impedimento de envio de campos vazios ou formatos inválidos antes do processamento.
- **RNF04 – Desempenho:** Execução 100% client-side com carregamento instantâneo e hospedagem via github pages.

---

## 🛠️ 3. Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da aplicação e formulários.
- **CSS3:** Estilização moderna, layout flexível (Flexbox/Grid) e responsividade (Media Queries).
- **JavaScript (ES6+):** Manipulação do DOM, lógica de negócio, validações e integração com `LocalStorage`.
- **Git & GitHub:** Versionamento de código e hospedagem do repositório.

---

## 📂 4. Estrutura de Arquivos

```text
GuigsHub-/
├── index.html          # Estrutura principal da aplicação
├── css/
│   └── style.css       # Folhas de estilo e regras de responsividade
├── js/
│   └── script.js       # Lógica, validações e manipulação do LocalStorage
├── assets/             # Imagens, ícones e recursos visuais (se houver)
└── README.md           # Documentação e planejamento do projeto
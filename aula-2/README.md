# Guilda Aurora

MVP front-end em React com tema de RPG. A aplicacao possui uma pagina inicial, uma lista de herois por classe e uma pagina de detalhamento para cada heroi.

## Requisitos Atendidos

- Tres paginas principais: Home, Herois e Detalhes do Heroi.
- React Router com rotas, parametros de URL e rota 404.
- Hooks usados: `useState`, `useEffect`, `useMemo`, `useNavigate`, `useParams` e `useLocation`.
- Dados simulados por JSON local em `src/data/heroes.json`.
- Componentes reutilizaveis: `Header`, `HeroCard`, `SearchBox`, `Feedback`, `Badge` e `StatBar`.
- Usabilidade com carregamento simulado, mensagem de sucesso, busca, mensagem de nenhum resultado e tooltips em botoes.
- Layout responsivo para desktop, tablet e celular.

## Como Rodar

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o projeto:

```bash
cd aula-2; npm start
```

3. Acesse no navegador:

```text
http://localhost:3000
```

## Estrutura

- `src/pages`: paginas da aplicacao.
- `src/components`: componentes reutilizaveis.
- `src/data`: JSON usado para simular uma requisicao ao servidor.
- `src/assets`: imagens usadas na interface.


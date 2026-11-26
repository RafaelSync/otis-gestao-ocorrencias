# OTIS · Gestão de Ocorrências em Elevadores (MVP)

Challenge FIAP 2026 – Engenharia de Software (1º ano).

Tecnologias: HTML, CSS, JavaScript e Bootstrap. Os dados ficam salvos no navegador (localStorage).

## O que o sistema faz

| Pedido do desafio | Onde está |
|---|---|
| Registrar ocorrências | Aba **Nova ocorrência** |
| Classificar e priorizar | O tipo define a prioridade automaticamente (Passageiro preso = Crítica, Interrupção de energia = Alta, Falha técnica = Média, Solicitação do cliente = Baixa) |
| Organizar e despachar para técnicos | Aba **Ocorrências e despacho**: lista ordenada por prioridade, ao registrar, o técnico livre mais próximo é despachado automaticamente (distância aproximada em linha reta). Sem técnico livre, a ocorrência entra numa fila: quando alguém fica disponível, recebe a de maior prioridade e, em caso de empate, a mais antiga. O admin pode **Trocar** o técnico, usar **Despachar** nas ocorrências que ficaram abertas e **Marcar como resolvida** (ao finalizar, a posição do técnico passa a ser a do elevador atendido). O admin vê um alerta quando há passageiro preso sem técnico |
| Base de dados estruturada | Objeto `dados` (ocorrências e técnicos), salvo no localStorage |
| Interface para a gestão | Aba **Painel da gestão**: totais, críticas pendentes, tempo médio de resolução, gráficos por tipo e prioridade, ranking de elevadores e situação dos técnicos |

## Login e perfis

| Perfil | O que vê | E-mail / senha de teste |
|---|---|---|
| Cliente | Abre ocorrências dos seus elevadores e acompanha o status | aurora@cliente.com, hospital@cliente.com, shopping@cliente.com / `cliente123` |
| Técnico | Só as ocorrências atribuídas a ele; marca como resolvida | carlos@otis.com, ana@otis.com, bruno@otis.com, juliana@otis.com / `tecnico123` |
| Admin | Tudo: registro, despacho e painel da gestão | admin@otis.com / `admin123` |

### Cadastro

Na tela de login há o link **Cadastre-se** (`cadastro.html`):

- **Cliente:** escolhe o prédio e a conta já fica liberada.
- **Técnico:** escolhe a região e o cadastro fica **pendente**. O admin aprova ou recusa na aba **Cadastros**. Ao aprovar, o técnico passa a aparecer no despacho e consegue entrar.

As contas fixas ficam no arquivo `usuarios.json`, lido com `fetch` pelo `usuarios.js`. Para criar um usuário fixo, basta adicionar um objeto nesse arquivo. As contas criadas pelo cadastro ficam no localStorage do navegador (o navegador não consegue escrever no JSON). O login é simulado, suficiente para o MVP.

## Como rodar

Como o login lê o `usuarios.json` com `fetch`, o site precisa rodar num servidor:

- **VS Code:** instale a extensão **Live Server**, clique com o botão direito no `login.html` e escolha **Open with Live Server**.
- Abrir o arquivo com dois cliques não funciona (o navegador bloqueia o `fetch` de arquivos locais).

Precisa de internet para carregar o Bootstrap.

## Deploy na Vercel

1. Crie uma conta em vercel.com (pode entrar com o GitHub).
2. Suba esta pasta para um repositório no GitHub.
3. Na Vercel: **Add New → Project**, escolha o repositório e clique em **Deploy** (não precisa configurar nada).
4. Copie o link gerado e coloque no PDF de entrega.

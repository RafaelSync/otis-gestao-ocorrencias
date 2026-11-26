// =====================================================
// OTIS - Gestão de Ocorrências em Elevadores (MVP)
// Os dados ficam salvos no navegador (localStorage).
// =====================================================

// ---------- Login ----------

// Sem login, volta para a tela de login
const usuario = usuarioLogado();
if (!usuario) {
    window.location.href = "login.html";
}

// ---------- Configurações ----------

// Cada tipo de ocorrência já define a prioridade (classificação automática)
const TIPOS = {
    passageiro_preso:    { nome: "Passageiro preso",       prioridade: "critica" },
    interrupcao_energia: { nome: "Interrupção de energia", prioridade: "alta" },
    falha_tecnica:       { nome: "Falha técnica",          prioridade: "media" },
    solicitacao_cliente: { nome: "Solicitação do cliente", prioridade: "baixa" }
};

const PRIORIDADES = {
    critica: { nome: "Crítica", ordem: 1, cor: "danger" },
    alta:    { nome: "Alta",    ordem: 2, cor: "warning" },
    media:   { nome: "Média",   ordem: 3, cor: "info" },
    baixa:   { nome: "Baixa",   ordem: 4, cor: "secondary" }
};

const STATUS = {
    aberta:         { nome: "Aberta",         cor: "danger" },
    em_atendimento: { nome: "Em atendimento", cor: "warning" },
    resolvida:      { nome: "Resolvida",      cor: "success" }
};

// ---------- Dados de exemplo ----------

// Gera uma data de "X horas atrás" no formato ISO
function horasAtras(horas) {
    return new Date(Date.now() - horas * 60 * 60 * 1000).toISOString();
}

function dadosDeExemplo() {
    return {
        proximoId: 9,
        tecnicos: [
            { id: 1, nome: "Carlos Souza",   regiao: "Zona Sul",   disponivel: false, lat: -23.6150, lng: -46.6700 },
            { id: 2, nome: "Ana Lima",       regiao: "Centro",     disponivel: true,  lat: -23.5550, lng: -46.6400 },
            { id: 3, nome: "Bruno Ferreira", regiao: "Zona Norte", disponivel: true,  lat: -23.4850, lng: -46.6200 },
            { id: 4, nome: "Juliana Rocha",  regiao: "Zona Leste", disponivel: true,  lat: -23.5420, lng: -46.4800 },
            { id: 5, nome: "Lucas Martins",  regiao: "Centro",     disponivel: true,  lat: -23.5450, lng: -46.6350 },
            { id: 6, nome: "Pedro Santos",   regiao: "Zona Sul",   disponivel: true,  lat: -23.6450, lng: -46.7000 },
            { id: 7, nome: "Fernanda Costa", regiao: "Zona Oeste", disponivel: true,  lat: -23.5600, lng: -46.7300 }
        ],
        ocorrencias: [
            { id: 1, elevadorId: 2, tipo: "falha_tecnica", prioridade: "media", status: "resolvida",
              descricao: "Elevador não atende chamadas do térreo.", solicitante: "Recepção do hospital",
              telefone: "(11) 3333-1000", tecnicoId: 2, solucao: "Botoeira do térreo substituída.",
              criadoEm: horasAtras(70), atribuidoEm: horasAtras(69), resolvidoEm: horasAtras(67) },
            { id: 2, elevadorId: 1, tipo: "passageiro_preso", prioridade: "critica", status: "resolvida",
              descricao: "Duas pessoas presas entre o 5º e o 6º andar.", solicitante: "Porteiro Marcos",
              telefone: "(11) 98888-1111", tecnicoId: 1, solucao: "Resgate realizado e freio ajustado.",
              criadoEm: horasAtras(50), atribuidoEm: horasAtras(49.9), resolvidoEm: horasAtras(49.4) },
            { id: 3, elevadorId: 3, tipo: "interrupcao_energia", prioridade: "alta", status: "resolvida",
              descricao: "Queda de energia no prédio, elevador parou no 2º andar.", solicitante: "Segurança do shopping",
              telefone: "(11) 3333-2000", tecnicoId: 2, solucao: "Energia restabelecida e sistema reiniciado.",
              criadoEm: horasAtras(30), atribuidoEm: horasAtras(29.5), resolvidoEm: horasAtras(28) },
            { id: 4, elevadorId: 2, tipo: "falha_tecnica", prioridade: "media", status: "resolvida",
              descricao: "Elevador desnivelado ao parar no 4º andar.", solicitante: "Enfermeira Paula",
              telefone: "(11) 3333-1001", tecnicoId: 2, solucao: "Sensor de nivelamento recalibrado.",
              criadoEm: horasAtras(20), atribuidoEm: horasAtras(19), resolvidoEm: horasAtras(16) },
            { id: 5, elevadorId: 5, tipo: "solicitacao_cliente", prioridade: "baixa", status: "aberta",
              descricao: "Cliente pede orçamento para modernização da cabine.", solicitante: "Síndico Roberto",
              telefone: "(11) 97777-2222", tecnicoId: null, solucao: "",
              criadoEm: horasAtras(8), atribuidoEm: null, resolvidoEm: null },
            { id: 6, elevadorId: 1, tipo: "falha_tecnica", prioridade: "media", status: "em_atendimento",
              descricao: "Porta abre e fecha sem parar no 3º andar.", solicitante: "Moradora Fernanda",
              telefone: "(11) 96666-3333", tecnicoId: 1, solucao: "",
              criadoEm: horasAtras(3), atribuidoEm: horasAtras(2.5), resolvidoEm: null },
            { id: 7, elevadorId: 4, tipo: "interrupcao_energia", prioridade: "alta", status: "aberta",
              descricao: "Elevador sem energia desde a manhã.", solicitante: "Zelador João",
              telefone: "(11) 95555-4444", tecnicoId: null, solucao: "",
              criadoEm: horasAtras(1.5), atribuidoEm: null, resolvidoEm: null },
            { id: 8, elevadorId: 2, tipo: "passageiro_preso", prioridade: "critica", status: "aberta",
              descricao: "Paciente em cadeira de rodas preso no elevador.", solicitante: "Recepção do hospital",
              telefone: "(11) 3333-1000", tecnicoId: null, solucao: "",
              criadoEm: horasAtras(0.2), atribuidoEm: null, resolvidoEm: null }
        ]
    };
}

// ---------- Salvar e carregar (base de dados) ----------

const CHAVE = "otis_ocorrencias";
let dados = carregar();

function carregar() {
    const salvo = localStorage.getItem(CHAVE);
    if (!salvo) return dadosDeExemplo();

    const base = JSON.parse(salvo);
    base.tecnicos.forEach(t => {
        if (t.lat === undefined) {
            t.lat = POSICOES_REGIOES[t.regiao].lat;
            t.lng = POSICOES_REGIOES[t.regiao].lng;
        }
    });
    return base;
}

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
}

// ---------- Funções auxiliares ----------

function buscarElevador(id) {
    return ELEVADORES.find(e => e.id === id);
}

function buscarTecnico(id) {
    return dados.tecnicos.find(t => t.id === id);
}

function formatarData(iso) {
    return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function formatarMinutos(minutos) {
    const h = Math.floor(minutos / 60);
    const m = Math.round(minutos % 60);
    return h > 0 ? `${h}h ${m}min` : `${m}min`;
}

function calcularDistanciaKm(origem, destino) {
    const kmLat = (origem.lat - destino.lat) * 111;
    const kmLng = (origem.lng - destino.lng) * 102;
    return Math.sqrt(kmLat * kmLat + kmLng * kmLng);
}

// Evita que um texto digitado pelo usuário vire HTML
function escapar(texto) {
    return String(texto ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function etiqueta(texto, cor) {
    return `<span class="badge text-bg-${cor}">${texto}</span>`;
}

// Elevadores que o usuário pode ver (cliente só vê os dele)
function elevadoresDoUsuario() {
    if (usuario.perfil === "cliente") {
        return ELEVADORES.filter(e => usuario.elevadores.includes(e.id));
    }
    return ELEVADORES;
}

// Ocorrências que o usuário pode ver
function ocorrenciasDoUsuario() {
    if (usuario.perfil === "cliente") {
        return dados.ocorrencias.filter(o => usuario.elevadores.includes(o.elevadorId));
    }
    if (usuario.perfil === "tecnico") {
        return dados.ocorrencias.filter(o => o.tecnicoId === usuario.tecnicoId);
    }
    return dados.ocorrencias; // admin vê tudo
}

// Preenche o nome de quem chamou quando é um cliente
function preencherSolicitante() {
    if (usuario.perfil === "cliente") {
        document.getElementById("solicitante").value = usuario.nome;
    }
}

// ---------- 1. Registrar ocorrência ----------

function preencherFormulario() {
    const selectElevador = document.getElementById("elevador");
    selectElevador.innerHTML = '<option value="">Selecione...</option>' +
        elevadoresDoUsuario().map(e => `<option value="${e.id}">${e.codigo} - ${e.local}</option>`).join("");
    preencherSolicitante();

    const selectTipo = document.getElementById("tipo");
    selectTipo.innerHTML = '<option value="">Selecione...</option>' +
        Object.entries(TIPOS).map(([chave, t]) => `<option value="${chave}">${t.nome}</option>`).join("");

    // Mostra a prioridade assim que o tipo é escolhido
    selectTipo.addEventListener("change", () => {
        const tipo = TIPOS[selectTipo.value];
        document.getElementById("aviso-prioridade").innerHTML =
            tipo ? `Prioridade automática: <strong>${PRIORIDADES[tipo.prioridade].nome}</strong>` : "";
    });
}

function registrarOcorrencia(evento) {
    evento.preventDefault();

    const tipo = document.getElementById("tipo").value;
    const ocorrencia = {
        id: dados.proximoId++,
        elevadorId: Number(document.getElementById("elevador").value),
        tipo: tipo,
        prioridade: TIPOS[tipo].prioridade,
        status: "aberta",
        descricao: document.getElementById("descricao").value.trim(),
        solicitante: document.getElementById("solicitante").value.trim(),
        telefone: document.getElementById("telefone").value.trim(),
        tecnicoId: null,
        solucao: "",
        criadoEm: new Date().toISOString(),
        atribuidoEm: null,
        resolvidoEm: null
    };

    dados.ocorrencias.push(ocorrencia);
    const tecnico = despacharAutomaticamente(ocorrencia);
    salvar();
    atualizarTela();

    evento.target.reset();
    preencherSolicitante();
    document.getElementById("aviso-prioridade").innerHTML = "";

    const mensagem = document.getElementById("mensagem");
    mensagem.innerHTML = `Ocorrência <strong>#${ocorrencia.id}</strong> registrada com prioridade ` +
        `<strong>${PRIORIDADES[ocorrencia.prioridade].nome}</strong>. ` +
        (tecnico
            ? `Técnico <strong>${escapar(tecnico.nome)}</strong> despachado automaticamente.`
            : "Nenhum técnico livre no momento, aguardando despacho.");
    mensagem.classList.remove("d-none");
    setTimeout(() => mensagem.classList.add("d-none"), 4000);
}

// ---------- 2. Lista e despacho ----------

function ordenarPorPrioridade(lista) {
    const ordemStatus = { aberta: 1, em_atendimento: 2, resolvida: 3 };
    return [...lista].sort((a, b) =>
        ordemStatus[a.status] - ordemStatus[b.status] ||
        PRIORIDADES[a.prioridade].ordem - PRIORIDADES[b.prioridade].ordem ||
        new Date(a.criadoEm) - new Date(b.criadoEm)
    );
}

function tecnicosPorProximidade(elevador) {
    return dados.tecnicos
        .filter(t => t.disponivel)
        .sort((a, b) => calcularDistanciaKm(a, elevador) - calcularDistanciaKm(b, elevador));
}

function seletorTecnico(o, textoBotao) {
    const elevador = buscarElevador(o.elevadorId);
    const livres = tecnicosPorProximidade(elevador);
    if (livres.length === 0) return "";

    const opcoes = livres.map(t =>
        `<option value="${t.id}">${escapar(t.nome)} (${calcularDistanciaKm(t, elevador).toFixed(1).replace(".", ",")} km)</option>`).join("");
    return `<div class="input-group input-group-sm">
                <select id="tecnico-${o.id}" class="form-select">${opcoes}</select>
                <button class="btn btn-otis" onclick="atribuirTecnico(${o.id})">${textoBotao}</button>
            </div>`;
}

function colunaAcao(o) {
    // Enquanto o campo da solução está aberto, esconde o botão
    if (o.id === resolvendoId) {
        return '<span class="text-muted small">Descrevendo a solução…</span>';
    }

    const tecnicoResponsavel = buscarTecnico(o.tecnicoId);

    // Cliente só acompanha
    if (usuario.perfil === "cliente") {
        if (o.status === "aberta") return '<span class="text-muted small">Aguardando técnico</span>';
        if (o.status === "em_atendimento") return `${escapar(tecnicoResponsavel.nome)}<br><small class="text-muted">a caminho / atendendo</small>`;
        return `${escapar(tecnicoResponsavel.nome)}<br><small class="text-muted">${escapar(o.solucao)}</small>`;
    }

    // Técnico só resolve os próprios chamados
    if (usuario.perfil === "tecnico") {
        if (o.status === "em_atendimento") {
            return `<button class="btn btn-success btn-sm" onclick="abrirResolucao(${o.id})">Marcar como resolvida</button>`;
        }
        return `<small class="text-muted">${escapar(o.solucao)}</small>`;
    }

    // Admin: despacha e acompanha tudo
    if (o.status === "aberta") {
        return seletorTecnico(o, "Despachar") ||
            '<span class="text-muted small">Nenhum técnico livre</span>';
    }

    const tecnico = buscarTecnico(o.tecnicoId);
    if (o.status === "em_atendimento") {
        return `${escapar(tecnico.nome)}<br>
                <button class="btn btn-success btn-sm my-1" onclick="abrirResolucao(${o.id})">Marcar como resolvida</button>
                ${seletorTecnico(o, "Trocar")}`;
    }
    return `${tecnico ? escapar(tecnico.nome) : "-"}<br><small class="text-muted">${escapar(o.solucao)}</small>`;
}

// No celular (tela menor que 768px) as ocorrências aparecem em cards
const telaPequena = window.matchMedia("(max-width: 767.98px)");

// Telefone vira link: no celular, tocar já faz a ligação
function linkTelefone(telefone) {
    if (!telefone) return "";
    const numeros = telefone.replace(/\D/g, "");
    return `<a href="tel:${numeros}">${escapar(telefone)}</a>`;
}

function renderizarTabela() {
    const filtro = document.getElementById("filtro-status").value;
    const lista = ordenarPorPrioridade(ocorrenciasDoUsuario())
        .filter(o => filtro === "" || o.status === filtro);

    const modoCards = telaPequena.matches;
    document.getElementById("tabela-container").classList.toggle("d-none", modoCards);
    document.getElementById("lista-cards").classList.toggle("d-none", !modoCards);

    const tabela = document.getElementById("tabela-ocorrencias");
    const cards = document.getElementById("lista-cards");
    tabela.innerHTML = "";
    cards.innerHTML = "";

    if (lista.length === 0) {
        tabela.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">Nenhuma ocorrência encontrada.</td></tr>';
        cards.innerHTML = '<p class="text-center text-muted py-4">Nenhuma ocorrência encontrada.</p>';
        return;
    }

    if (modoCards) {
        cards.innerHTML = lista.map(cardOcorrencia).join("");
    } else {
        tabela.innerHTML = lista.map(linhaOcorrencia).join("");
    }

    // Coloca o cursor direto no campo da solução
    const campo = document.getElementById(`solucao-${resolvendoId}`);
    if (campo) campo.focus();
}

// Card usado no celular
function cardOcorrencia(o) {
    const elevador = buscarElevador(o.elevadorId);
    const prioridade = PRIORIDADES[o.prioridade];
    return `<div class="card card-ocorrencia shadow-sm mb-3 border-start border-4 border-${prioridade.cor}">
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold">#${o.id} ${etiqueta(prioridade.nome, prioridade.cor)}</span>
                ${etiqueta(STATUS[o.status].nome, STATUS[o.status].cor)}
            </div>
            <h3 class="h6 mb-1">${TIPOS[o.tipo].nome}</h3>
            <p class="mb-2">
                <strong>${elevador.codigo}</strong> · ${elevador.local}<br>
                <small class="text-muted">${elevador.regiao}</small>
            </p>
            <p class="mb-2">${escapar(o.descricao)}</p>
            <p class="small mb-3">
                ${escapar(o.solicitante)} ${linkTelefone(o.telefone)}<br>
                <span class="text-muted">Aberta em ${formatarData(o.criadoEm)}</span>
            </p>
            <div>${colunaAcao(o)}</div>
            ${o.id === resolvendoId ? `<div class="bg-success-subtle rounded p-3 mt-3">${formularioResolucao(o)}</div>` : ""}
        </div>
    </div>`;
}

// Linha da tabela usada no computador
function linhaOcorrencia(o) {
    const elevador = buscarElevador(o.elevadorId);
    return `<tr>
        <td>${o.id}</td>
        <td>${etiqueta(PRIORIDADES[o.prioridade].nome, PRIORIDADES[o.prioridade].cor)}</td>
        <td>${TIPOS[o.tipo].nome}</td>
        <td>${elevador.codigo}<br><small class="text-muted">${elevador.local}</small></td>
        <td class="descricao">${escapar(o.descricao)}<br>
            <small class="text-muted">${escapar(o.solicitante)} ${linkTelefone(o.telefone)}</small></td>
        <td>${formatarData(o.criadoEm)}</td>
        <td>${etiqueta(STATUS[o.status].nome, STATUS[o.status].cor)}</td>
        <td>${colunaAcao(o)}</td>
    </tr>
    ${o.id === resolvendoId
        ? `<tr class="table-success"><td colspan="8">${formularioResolucao(o)}</td></tr>`
        : ""}`;
}

// Campo para descrever a solução (aparece abaixo da ocorrência)
function formularioResolucao(o) {
    return `<label for="solucao-${o.id}" class="form-label fw-semibold mb-1">
                O que foi feito para resolver a ocorrência #${o.id}?
            </label>
            <textarea id="solucao-${o.id}" class="form-control" rows="3"
                placeholder="Ex.: Botoeira substituída e elevador testado em todos os andares."></textarea>
            <div class="invalid-feedback">Descreva a solução antes de confirmar.</div>
            <div class="mt-2 d-flex flex-wrap gap-2 botoes-resolucao">
                <button class="btn btn-success btn-sm" onclick="confirmarResolucao(${o.id})">Confirmar resolução</button>
                <button class="btn btn-outline-secondary btn-sm" onclick="cancelarResolucao()">Cancelar</button>
            </div>`;
}

function vincularTecnico(ocorrencia, tecnico) {
    ocorrencia.tecnicoId = tecnico.id;
    ocorrencia.status = "em_atendimento";
    ocorrencia.atribuidoEm = new Date().toISOString();
    tecnico.disponivel = false;
}

function despacharAutomaticamente(ocorrencia) {
    const tecnico = tecnicosPorProximidade(buscarElevador(ocorrencia.elevadorId))[0];
    if (tecnico) vincularTecnico(ocorrencia, tecnico);
    return tecnico;
}

function despacharFila() {
    const fila = ordenarPorPrioridade(dados.ocorrencias.filter(o => o.status === "aberta"));
    fila.forEach(despacharAutomaticamente);
}

function atribuirTecnico(idOcorrencia) {
    const ocorrencia = dados.ocorrencias.find(o => o.id === idOcorrencia);
    const tecnico = buscarTecnico(Number(document.getElementById(`tecnico-${idOcorrencia}`).value));
    const anterior = buscarTecnico(ocorrencia.tecnicoId);
    if (anterior) anterior.disponivel = true;

    vincularTecnico(ocorrencia, tecnico);
    despacharFila();

    salvar();
    atualizarTela();
}

// Guarda qual ocorrência está com o campo de solução aberto (null = nenhuma)
let resolvendoId = null;

function abrirResolucao(idOcorrencia) {
    resolvendoId = idOcorrencia;
    renderizarTabela();
}

function cancelarResolucao() {
    resolvendoId = null;
    renderizarTabela();
}

function confirmarResolucao(idOcorrencia) {
    const campo = document.getElementById(`solucao-${idOcorrencia}`);
    const solucao = campo.value.trim();
    if (solucao === "") {
        campo.classList.add("is-invalid");   // borda vermelha + mensagem
        campo.focus();
        return;
    }

    const ocorrencia = dados.ocorrencias.find(o => o.id === idOcorrencia);
    ocorrencia.status = "resolvida";
    ocorrencia.solucao = solucao;
    resolvendoId = null;
    ocorrencia.resolvidoEm = new Date().toISOString();
    const tecnico = buscarTecnico(ocorrencia.tecnicoId);
    const elevador = buscarElevador(ocorrencia.elevadorId);
    tecnico.disponivel = true;
    tecnico.lat = elevador.lat;
    tecnico.lng = elevador.lng;
    despacharFila();

    salvar();
    atualizarTela();
}

// ---------- 3. Painel da gestão ----------

function contarPor(campo) {
    const contagem = {};
    dados.ocorrencias.forEach(o => {
        contagem[o[campo]] = (contagem[o[campo]] || 0) + 1;
    });
    return contagem;
}

function barras(contagem, nomes, cores) {
    const total = dados.ocorrencias.length || 1;
    return Object.keys(nomes).map(chave => {
        const qtd = contagem[chave] || 0;
        const porcentagem = Math.round((qtd / total) * 100);
        return `<div class="mb-2">
                    <div class="d-flex justify-content-between small"><span>${nomes[chave]}</span><span>${qtd}</span></div>
                    <div class="progress barra"><div class="progress-bar bg-${cores[chave]}" style="width: ${porcentagem}%"></div></div>
                </div>`;
    }).join("");
}

function renderizarPainel() {
    const lista = dados.ocorrencias;
    const porStatus = contarPor("status");
    const resolvidas = lista.filter(o => o.resolvidoEm);
    const tempoMedio = resolvidas.length
        ? resolvidas.reduce((soma, o) => soma + (new Date(o.resolvidoEm) - new Date(o.criadoEm)), 0) / resolvidas.length / 60000
        : 0;
    const criticasAbertas = lista.filter(o => o.prioridade === "critica" && o.status !== "resolvida").length;

    const cards = [
        { titulo: "Total de ocorrências", valor: lista.length, cor: "primary" },
        { titulo: "Abertas", valor: porStatus.aberta || 0, cor: "danger" },
        { titulo: "Em atendimento", valor: porStatus.em_atendimento || 0, cor: "warning" },
        { titulo: "Resolvidas", valor: porStatus.resolvida || 0, cor: "success" },
        { titulo: "Críticas pendentes", valor: criticasAbertas, cor: "danger" },
        { titulo: "Tempo médio de resolução", valor: formatarMinutos(tempoMedio), cor: "dark" }
    ];
    document.getElementById("cards-resumo").innerHTML = cards.map(c => `
        <div class="col-6 col-md-4 col-lg-2">
            <div class="card card-resumo shadow-sm h-100 border-${c.cor}">
                <div class="card-body">
                    <div class="small text-muted">${c.titulo}</div>
                    <div class="numero text-${c.cor}">${c.valor}</div>
                </div>
            </div>
        </div>`).join("");

    // Por tipo
    const nomesTipo = {}, coresTipo = {};
    Object.entries(TIPOS).forEach(([chave, t]) => {
        nomesTipo[chave] = t.nome;
        coresTipo[chave] = PRIORIDADES[t.prioridade].cor;
    });
    document.getElementById("grafico-tipo").innerHTML = barras(contarPor("tipo"), nomesTipo, coresTipo);

    // Por prioridade
    const nomesPrioridade = {}, coresPrioridade = {};
    Object.entries(PRIORIDADES).forEach(([chave, p]) => {
        nomesPrioridade[chave] = p.nome;
        coresPrioridade[chave] = p.cor;
    });
    document.getElementById("grafico-prioridade").innerHTML = barras(contarPor("prioridade"), nomesPrioridade, coresPrioridade);

    // Ranking de elevadores
    const porElevador = contarPor("elevadorId");
    const ranking = ELEVADORES
        .map(e => ({ ...e, total: porElevador[e.id] || 0 }))
        .filter(e => e.total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);
    document.getElementById("ranking-elevadores").innerHTML = ranking.map(e =>
        `<li>${e.codigo} - ${e.local} <strong>(${e.total})</strong></li>`).join("");

    // Técnicos
    document.getElementById("lista-tecnicos").innerHTML = dados.tecnicos.map(t => {
        const atendidas = lista.filter(o => o.tecnicoId === t.id && o.status === "resolvida").length;
        const situacao = t.disponivel ? etiqueta("Disponível", "success") : etiqueta("Em atendimento", "warning");
        return `<li class="d-flex justify-content-between border-bottom py-2">
                    <span>${escapar(t.nome)} <small class="text-muted">(${t.regiao})</small></span>
                    <span>${situacao} <small class="text-muted ms-2">${atendidas} resolvidas</small></span>
                </li>`;
    }).join("");
}

// ---------- 4. Aprovação de cadastros (admin) ----------

const SITUACAO_CADASTRO = {
    pendente: { nome: "Pendente", cor: "warning", ordem: 1 },
    aprovado: { nome: "Aprovado", cor: "success", ordem: 2 },
    recusado: { nome: "Recusado", cor: "secondary", ordem: 3 }
};

function renderizarCadastros() {
    if (usuario.perfil !== "admin") return;

    const tecnicos = carregarCadastros()
        .filter(c => c.perfil === "tecnico")
        .sort((a, b) => SITUACAO_CADASTRO[a.status].ordem - SITUACAO_CADASTRO[b.status].ordem);

    const pendentes = tecnicos.filter(c => c.status === "pendente").length;
    document.getElementById("badge-pendentes").textContent = pendentes > 0 ? pendentes : "";

    const tabela = document.getElementById("tabela-cadastros");
    if (tecnicos.length === 0) {
        tabela.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Nenhum cadastro de técnico até agora.</td></tr>';
        return;
    }

    tabela.innerHTML = tecnicos.map(c => {
        const situacao = SITUACAO_CADASTRO[c.status];
        const acoes = c.status === "pendente"
            ? `<button class="btn btn-success btn-sm" data-acao="aprovar" data-email="${escapar(c.email)}">Aprovar</button>
               <button class="btn btn-outline-danger btn-sm" data-acao="recusar" data-email="${escapar(c.email)}">Recusar</button>`
            : '<span class="text-muted small">Decidido</span>';
        return `<tr>
            <td>${escapar(c.nome)}</td>
            <td>${escapar(c.email)}</td>
            <td>${escapar(c.regiao)}</td>
            <td>${formatarData(c.criadoEm)}</td>
            <td>${etiqueta(situacao.nome, situacao.cor)}</td>
            <td>${acoes}</td>
        </tr>`;
    }).join("");
}

function decidirCadastro(email, aprovar) {
    const cadastros = carregarCadastros();
    const cadastro = cadastros.find(c => c.email === email);

    if (aprovar) {
        // Vira um técnico de verdade: entra na lista e pode receber chamados
        const novoId = Math.max(0, ...dados.tecnicos.map(t => t.id)) + 1;
        const posicao = POSICOES_REGIOES[cadastro.regiao];
        dados.tecnicos.push({ id: novoId, nome: cadastro.nome, regiao: cadastro.regiao, disponivel: true,
            lat: posicao.lat, lng: posicao.lng });
        cadastro.tecnicoId = novoId;
        cadastro.status = "aprovado";
        despacharFila();
        salvar();
    } else {
        cadastro.status = "recusado";
    }
    cadastro.decididoEm = new Date().toISOString();

    salvarCadastros(cadastros);
    atualizarTela();
}

document.getElementById("tabela-cadastros").addEventListener("click", evento => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;
    decidirCadastro(botao.dataset.email, botao.dataset.acao === "aprovar");
});

// ---------- Inicialização ----------

// Mostra só as abas permitidas para o perfil e abre a primeira delas
function configurarPerfil() {
    document.getElementById("usuario-logado").textContent =
        `${usuario.nome} (${NOMES_PERFIL[usuario.perfil]})`;

    const abas = document.querySelectorAll("[data-perfis]");
    abas.forEach(aba => {
        if (!aba.dataset.perfis.split(" ").includes(usuario.perfil)) {
            aba.remove();
        }
    });

    const titulos = {
        cliente: ["Meus chamados", "Meus chamados"],
        tecnico: ["Minhas ocorrências", "Ocorrências atribuídas a mim"],
        admin:   ["Ocorrências e despacho", "Ocorrências (ordenadas por prioridade)"]
    };
    document.getElementById("titulo-aba-lista").textContent = titulos[usuario.perfil][0];
    document.getElementById("titulo-lista").textContent = titulos[usuario.perfil][1];

    const primeiraAba = document.querySelector("[data-perfis] .nav-link");
    bootstrap.Tab.getOrCreateInstance(primeiraAba).show();
}

function renderizarAlerta() {
    if (usuario.perfil !== "admin") return;

    const emergencias = ordenarPorPrioridade(dados.ocorrencias.filter(o =>
        o.tipo === "passageiro_preso" && o.status === "aberta"));

    const alerta = document.getElementById("alerta-emergencia");
    alerta.classList.toggle("d-none", emergencias.length === 0);
    alerta.innerHTML = '<strong>Emergência: passageiro preso sem técnico!</strong>' +
        emergencias.map(o => {
            const elevador = buscarElevador(o.elevadorId);
            return `<div>#${o.id} · ${elevador.codigo} - ${elevador.local} · ` +
                `${escapar(o.solicitante)} ${linkTelefone(o.telefone)}</div>`;
        }).join("");
}

function atualizarTela() {
    renderizarAlerta();
    renderizarTabela();
    renderizarPainel();
    renderizarCadastros();
}

document.getElementById("form-ocorrencia").addEventListener("submit", registrarOcorrencia);
document.getElementById("filtro-status").addEventListener("change", renderizarTabela);
telaPequena.addEventListener("change", renderizarTabela);   // girou o celular / redimensionou a janela
document.getElementById("btn-restaurar").addEventListener("click", () => {
    if (confirm("Isso apaga as alterações e os cadastros novos e volta aos dados de exemplo. Continuar?")) {
        dados = dadosDeExemplo();
        despacharFila();
        salvar();
        salvarCadastros([]);
        atualizarTela();
    }
});

// Só monta a tela se houver alguém logado
if (usuario) {
    configurarPerfil();
    preencherFormulario();
    despacharFila();
    salvar();
    atualizarTela();
}

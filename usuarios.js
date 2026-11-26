// =====================================================
// Login e cadastro
// - Contas fixas: arquivo usuarios.json (lido com fetch)
// - Contas novas (cadastro): salvas no localStorage
// =====================================================

const NOMES_PERFIL = { cliente: "Cliente", tecnico: "Técnico", admin: "Administrador" };

const CHAVE_SESSAO = "otis_usuario";
const CHAVE_CADASTROS = "otis_cadastros";

// ---------- Contas do arquivo JSON ----------

async function carregarUsuarios() {
    const resposta = await fetch("usuarios.json");
    if (!resposta.ok) {
        throw new Error("Não foi possível carregar usuarios.json");
    }
    return resposta.json();
}

// ---------- Contas criadas pelo cadastro ----------

function carregarCadastros() {
    return JSON.parse(localStorage.getItem(CHAVE_CADASTROS)) || [];
}

function salvarCadastros(lista) {
    localStorage.setItem(CHAVE_CADASTROS, JSON.stringify(lista));
}

async function emailJaExiste(email) {
    const usuarios = await carregarUsuarios();
    return usuarios.some(u => u.email === email) || carregarCadastros().some(c => c.email === email);
}

// Cliente é aprovado na hora; técnico fica "pendente" até o admin decidir
async function cadastrarUsuario(novo) {
    novo.email = novo.email.trim().toLowerCase();

    if (await emailJaExiste(novo.email)) {
        return { ok: false, mensagem: "Já existe uma conta com este e-mail." };
    }

    novo.status = novo.perfil === "tecnico" ? "pendente" : "aprovado";
    novo.criadoEm = new Date().toISOString();

    const cadastros = carregarCadastros();
    cadastros.push(novo);
    salvarCadastros(cadastros);

    return { ok: true, status: novo.status };
}

// ---------- Login ----------

// Guarda o usuário na sessão (sem senha e sem dados internos do cadastro)
function iniciarSessao(conta) {
    const { senha, status, criadoEm, decididoEm, ...usuario } = conta;
    sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuario));
    return usuario;
}

// Devolve { usuario } se der certo ou { erro: "mensagem" } se não der
async function fazerLogin(email, senha, perfil) {
    email = email.trim().toLowerCase();
    const confere = conta => conta.email === email && conta.senha === senha && conta.perfil === perfil;

    const doArquivo = (await carregarUsuarios()).find(confere);
    if (doArquivo) {
        return { usuario: iniciarSessao(doArquivo) };
    }

    const cadastro = carregarCadastros().find(confere);
    if (!cadastro) {
        return { erro: "E-mail, senha ou perfil incorretos." };
    }
    if (cadastro.status === "pendente") {
        return { erro: "Seu cadastro de técnico ainda está aguardando a aprovação do administrador." };
    }
    if (cadastro.status === "recusado") {
        return { erro: "Seu cadastro de técnico foi recusado pelo administrador." };
    }
    return { usuario: iniciarSessao(cadastro) };
}

function usuarioLogado() {
    const salvo = sessionStorage.getItem(CHAVE_SESSAO);
    return salvo ? JSON.parse(salvo) : null;
}

function sair() {
    sessionStorage.removeItem(CHAVE_SESSAO);
    window.location.href = "login.html";
}

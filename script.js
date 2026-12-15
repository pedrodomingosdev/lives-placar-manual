const FALLBACK_FOTO = "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png";
let ultimoAlertaId = null;
let ultimaEscolaScrollada = null;


// =========================================================================
// REPESCAGEM COPA 2027 (EDITE AQUI QUANDO SAIR O RESULTADO)
// =========================================================================
const DADOS_REPESCAGEM = {
    "mostrar": true,
    "titulo": "PLAYOFFS • REPESCAGEM MUNDIAL",
    "vagas": [
        {
            "nome": "Refrescagem 1",
            "time1": "Áustria", "flag1": "https://flagcdn.com/w40/at.png",
            "time2": "El Salvador", "flag2": "https://flagcdn.com/w40/sv.png"
        },
        {
            "nome": "Refrescagem 2",
            "time1": "Venezuela", "flag1": "https://flagcdn.com/w40/ve.png",
            "time2": "África do Sul", "flag2": "https://flagcdn.com/w40/za.png"
        },
        {
            "nome": "Refrescagem 3",
            "time1": "Haiti", "flag1": "https://flagcdn.com/w40/ht.png",
            "time2": "Gana", "flag2": "https://flagcdn.com/w40/gh.png"
        }
    ]
};

// =========================================================================
// ESCOLAS DE SAMBA - SÃO PAULO & RIO DE JANEIRO
// =========================================================================
const ESCOLAS_CARNAVAL = {
    sp: {
        titulo: "CARNAVAL SÃO PAULO 2027\nGRUPO ESPECIAL",
        campeas: 5,
        rebaixadas: 2,
        quesitos: [
            "Evolução",
            "Comissão de Frente",
            "Fantasia",
            "Enredo",
            "Samba-Enredo",
            "Bateria",
            "Alegoria",
            "Mestre-Sala e Porta-Bandeira",
            "Harmonia"
        ],
        escolas: [
            "Pérola Negra",
            "Vai-Vai",
            "Barroca da Zona Sul",
            "Dragões da Real",
            "Acadêmicos do Tatuapé",
            "Mocidade Unida da Mooca",
            "Camisa Verde e Branco",
            "Império de Casa Verde",
            "Gaviões da Fiel",
            "Mocidade Alegre",
            "Tom Maior",
            "Estrela do 3º Milênio",
            "Colorado do Brás",
            "Acadêmicos do Tucuruvi"
        ]
    },
    rj: {
        titulo: "CARNAVAL RIO DE JANEIRO 2027\nGRUPO ESPECIAL",
        campeas: 6,
        rebaixadas: 1,
        quesitos: [
            "Bateria",
            "Samba-Enredo",
            "Harmonia",
            "Evolução",
            "Enredo",
            "Alegorias e Adereços",
            "Fantasias",
            "Comissão de Frente",
            "Mestre-Sala e Porta-Bandeira"
        ],
        escolas: [
            "União de Maricá",
            "Beija-Flor de Nilópolis",
            "Paraíso do Tuiuti",
            "Unidos de Vila Isabel",
            "Mocidade Independente de Padre Miguel",
            "Unidos da Tijuca",
            "Acadêmicos do Salgueiro",
            "Imperatriz Leopoldinense",
            "Portela",
            "Unidos do Viradouro",
            "Acadêmicos do Grande Rio",
            "Estação Primeira de Mangueira"
        ]
    }
};

// =========================================================================
// POTES OFICIAIS FIFA - COPA DO MUNDO FEMININA 2027
// =========================================================================
const POTES_COPA = {
    1: [
        { nome: "Brasil", foto: "https://flagcdn.com/w160/br.png", conf: "CONMEBOL" },
        { nome: "Espanha", foto: "https://flagcdn.com/w160/es.png", conf: "UEFA" },
        { nome: "Inglaterra", foto: "https://flagcdn.com/w160/gb-eng.png", conf: "UEFA" },
        { nome: "Alemanha", foto: "https://flagcdn.com/w160/de.png", conf: "UEFA" },
        { nome: "Estados Unidos", foto: "https://flagcdn.com/w160/us.png", conf: "CONCACAF" },
        { nome: "Japão", foto: "https://flagcdn.com/w160/jp.png", conf: "AFC" },
        { nome: "França", foto: "https://flagcdn.com/w160/fr.png", conf: "UEFA" },
        { nome: "Canadá", foto: "https://flagcdn.com/w160/ca.png", conf: "CONCACAF" }
    ],
    2: [
        { nome: "Países Baixos", foto: "https://flagcdn.com/w160/nl.png", conf: "UEFA" },
        { nome: "Suécia", foto: "https://flagcdn.com/w160/se.png", conf: "UEFA" },
        { nome: "Dinamarca", foto: "https://flagcdn.com/w160/dk.png", conf: "UEFA" },
        { nome: "Coreia do Norte", foto: "https://flagcdn.com/w160/kp.png", conf: "AFC" },
        { nome: "Noruega", foto: "https://flagcdn.com/w160/no.png", conf: "UEFA" },
        { nome: "Itália", foto: "https://flagcdn.com/w160/it.png", conf: "UEFA" },
        { nome: "Austrália", foto: "https://flagcdn.com/w160/au.png", conf: "AFC" },
        { nome: "Islândia", foto: "https://flagcdn.com/w160/is.png", conf: "UEFA" }
    ],
    3: [
        { nome: "Irlanda", foto: "https://flagcdn.com/w160/ie.png", conf: "UEFA" },
        { nome: "China", foto: "https://flagcdn.com/w160/cn.png", conf: "AFC" },
        { nome: "Coreia do Sul", foto: "https://flagcdn.com/w160/kr.png", conf: "AFC" },
        { nome: "Colômbia", foto: "https://flagcdn.com/w160/co.png", conf: "CONMEBOL" },
        { nome: "México", foto: "https://flagcdn.com/w160/mx.png", conf: "CONCACAF" },
        { nome: "Argentina", foto: "https://flagcdn.com/w160/ar.png", conf: "CONMEBOL" },
        { nome: "Nova Zelândia", foto: "https://flagcdn.com/w160/nz.png", conf: "OFC" },
        { nome: "Jamaica", foto: "https://flagcdn.com/w160/jm.png", conf: "CONCACAF" }
    ],
    4: [
        { nome: "Filipinas", foto: "https://flagcdn.com/w160/ph.png", conf: "AFC" },
        { nome: "Camarões", foto: "https://flagcdn.com/w160/cm.png", conf: "CAF" },
        { nome: "Marrocos", foto: "https://flagcdn.com/w160/ma.png", conf: "CAF" },
        { nome: "Argélia", foto: "https://flagcdn.com/w160/dz.png", conf: "CAF" },
        { nome: "Malawi", foto: "https://flagcdn.com/w160/mw.png", conf: "CAF" },
        { nome: "Refrescagem 1", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/330px-Flag_of_FIFA.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail", conf: "FIFA Play-off" },
        { nome: "Refrescagem 2", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/330px-Flag_of_FIFA.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail", conf: "FIFA Play-off" },
        { nome: "Refrescagem 3", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/330px-Flag_of_FIFA.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail", conf: "FIFA Play-off" }
    ]
};

const GRUPOS_LETRAS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

let modoAtual = localStorage.getItem('placar_modo_ativo') || 'copa';
let grupoAtualCopa = localStorage.getItem('copa_grupo_ativo') || 'A';
let cidadeCarnaval = localStorage.getItem('carnaval_cidade_ativa') || 'sp';
let submodoCarnaval = localStorage.getItem('carnaval_submodo') || 'desfile';
let quesitoCarnavalIdx = parseInt(localStorage.getItem('carnaval_quesito_idx') || '0', 10);
let carnavalVisaoGeral = localStorage.getItem('carnaval_visao_geral') === 'true';
let cronoDesfile = JSON.parse(localStorage.getItem('carnaval_crono_desfile') || '{"rodando":false,"inicioTs":0,"acumuladoMs":0}');
let escolaAtivaCarnaval = null;
let itens = [];

const CONFIG_MODOS = {
    bbb: {
        tema: 'bbb',
        tituloPainel: 'Modo BBB 2027',
        checkSalvo: '🍀 Escapou',
        checkElim: ['ELIMINADO', 'ELIMINADA'],
        checkDestaque: ['🏆 CAMPEÃO', '🏆 CAMPEÃ'],
        alertas: [
            { label: '🚨 ELIMINADO(A)', texto: 'ELIMINADO!', tema: 'tema-eliminado', modo: 'eliminado', bg: '#dc2626', color: '#fff' },
            { label: '🍀 BATE-VOLTA', texto: 'ESCAPOU DO PAREDÃO!', tema: 'tema-batevolta', modo: 'salvo', bg: '#10b981', color: '#052e16' },
            { label: '🏆 CAMPEÃO(Ã)', texto: 'CAMPEÃO!', tema: 'tema-campeao', modo: 'campeao', bg: '#eab308', color: '#090d16' },
            { label: '☎️ BIG FONE', texto: 'ATENÇÃO! BIG FONE!', tema: 'tema-bigfone', modo: null, bg: '#7e22ce', color: '#fff' },
            { label: '👑 NOVO LÍDER', texto: 'NOVO LÍDER!', tema: 'tema-lider', modo: null, bg: '#b45309', color: '#fff' }
        ],
        padrao: {
            titulo: "BBB 26 • 10º PAREDÃO",
            subtitulo: "PARCIAL ENQUETES • VOTO PARA ELIMINAR",
            mostrarPorcentagem: true,
            textoSemPct: "NA PROVA",
            mostrarDinamica: true,
            btnLista: "CASA",
            barra: [
                { label: "👑 LÍDER", valor: "Participante A" },
                { label: "😇 ANJO", valor: "Participante B" },
                { label: "👹 MONSTRO", valor: "Participante C" },
                { label: "🛡️ IMUNE", valor: "Participante D" }
            ],
            itens: [
                { nome: "Brother 1", genero: "O", foto: "", pct: 54.20, indicacao: "Indicado Líder", eliminado: false, campeao: false, salvo: false },
                { nome: "Sister 2", genero: "A", foto: "", pct: 38.50, indicacao: "Mais Votado Casa", eliminado: false, campeao: false, salvo: false },
                { nome: "Brother 3", genero: "O", foto: "", pct: 7.30, indicacao: "Contragolpe", eliminado: false, campeao: false, salvo: false }
            ],
            listaGeral: [
                { nome: "Brother 1", status: "XEPA" },
                { nome: "Sister 2", status: "VIP" },
                { nome: "Brother 3", status: "XEPA" }
            ]
        }
    },
    copa: {
        tema: 'copa',
        tituloPainel: 'Sorteio Copa Feminina 2027',
        checkSalvo: '✅ Confirmada',
        checkElim: ['ELIMINADA', 'ELIMINADO'],
        checkDestaque: ['⭐ CABEÇA DE CHAVE', '⭐ CABEÇA DE CHAVE'],
        alertas: []
    },
    carnaval: {
        tema: 'carnaval',
        tituloPainel: 'Apuração Carnaval 2027',
        checkSalvo: 'CAMPEÃS',
        checkElim: ['REBAIXADA', 'REBAIXADA'],
        checkDestaque: ['👑 LÍDER', '👑 LÍDER'],
        alertas: [
            { label: '💯 NOTA DEZ!', texto: 'NOTA DEZ!', tema: 'tema-batevolta', modo: 'notadez', bg: '#16a34a', color: '#fff' },
            { label: '👑 NOVA LÍDER!', texto: 'ASSUMIU A LIDERANÇA!', tema: 'tema-lider', modo: 'lider', bg: '#d97706', color: '#fff' },
            { label: '🏆 CAMPEÃ 2027!', texto: 'CAMPEÃ DO CARNAVAL 2027!', tema: 'tema-campeao', modo: 'campea', bg: '#eab308', color: '#090d16' },
            { label: '📉 PENALIDADE', texto: 'ATENÇÃO • PERDA DE DÉCIMOS!', tema: 'tema-eliminado', modo: null, bg: '#dc2626', color: '#fff' },
            { label: '🎭 APURAÇÃO', texto: 'APURAÇÃO AO VIVO • GRUPO ESPECIAL', tema: 'tema-bigfone', modo: null, bg: '#7e22ce', color: '#fff' }
        ]
    }
};

// =========================================================================
// HELPERS COPA
// =========================================================================
function criarGrupoPadrao(letra) {
    if (letra === 'A') {
        return [
            { nome: "Brasil", genero: "O", foto: "https://flagcdn.com/w160/br.png", pct: 0, indicacao: "Pote 1 • CONMEBOL", eliminado: false, campeao: true, salvo: false, travado: true },
            { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 2", eliminado: false, campeao: false, salvo: false },
            { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 3", eliminado: false, campeao: false, salvo: false },
            { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 4", eliminado: false, campeao: false, salvo: false }
        ];
    }
    return [
        { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 1", eliminado: false, campeao: false, salvo: false },
        { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 2", eliminado: false, campeao: false, salvo: false },
        { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 3", eliminado: false, campeao: false, salvo: false },
        { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: "Pote 4", eliminado: false, campeao: false, salvo: false }
    ];
}

function obterEstadoCopa() {
    const salvo = localStorage.getItem('placar_dados_copa_v2');
    if (salvo) return JSON.parse(salvo);
    const grupos = {};
    GRUPOS_LETRAS.forEach(l => grupos[l] = criarGrupoPadrao(l));
    return {
        titulo: "FIFA WOMEN'S WORLD CUP 2027",
        subtitulo: "GRUPO A",
        textoSemPct: "AGUARDANDO",
        btnLista: "GRUPOS",
        grupos: grupos
    };
}

// =========================================================================
// HELPERS CARNAVAL (DESFILE NA AVENIDA + CRONÔMETRO + APURAÇÃO 4 JURADOS)
// =========================================================================
function obterEstadoCarnaval(cid) {
    const chave = `placar_dados_carnaval_v2_${cid}`;
    const salvo = localStorage.getItem(chave);
    if (salvo) return JSON.parse(salvo);

    const cfgCidade = ESCOLAS_CARNAVAL[cid];
    const dadosIniciais = {};
    cfgCidade.escolas.forEach(nome => {
        dadosIniciais[nome] = Array.from({ length: 9 }, () => [null, null, null, null]);
    });
    return dadosIniciais;
}

function calcularResumoQuesito(notas4, aplicarDescarte) {
    const validas = notas4
        .map((val, idx) => ({ val, idx }))
        .filter(item => item.val !== null && !isNaN(item.val));

    if (validas.length === 0) {
        return { notas: notas4, indiceDescartado: null, somaQuesito: 0 };
    }

    let indiceDescartado = null;
    if (aplicarDescarte && validas.length === 4) {
        let menorObj = validas[0];
        for (let i = 1; i < validas.length; i++) {
            if (validas[i].val < menorObj.val) {
                menorObj = validas[i];
            }
        }
        indiceDescartado = menorObj.idx;
    }

    const somaQuesito = validas.reduce((acc, item) => {
        if (item.idx === indiceDescartado) return acc;
        return acc + item.val;
    }, 0);

    return { notas: notas4, indiceDescartado, somaQuesito };
}

function calcularTotalGeralEscola(matriz9x4, aplicarDescarte) {
    let total = 0;
    for (let q = 0; q < 9; q++) {
        const notasQ = matriz9x4[q] || [null, null, null, null];
        total += calcularResumoQuesito(notasQ, aplicarDescarte).somaQuesito;
    }
    return total;
}

function obterNotasValidasArray(notas4, aplicarDescarte) {
    const validas = notas4
        .map((val, idx) => ({ val, idx }))
        .filter(item => item.val !== null && !isNaN(item.val));

    if (validas.length === 0) return [];

    let indiceDescartado = null;
    if (aplicarDescarte && validas.length === 4) {
        let menorObj = validas[0];
        for (let i = 1; i < validas.length; i++) {
            if (validas[i].val < menorObj.val) {
                menorObj = validas[i];
            }
        }
        indiceDescartado = menorObj.idx;
    }

    return validas
        .filter(item => item.idx !== indiceDescartado)
        .map(item => item.val);
}

function calcularSomaDescartesEscola(matriz9x4) {
    let somaDescartes = 0;
    for (let q = 0; q < 9; q++) {
        const notasQ = matriz9x4[q] || [null, null, null, null];
        const res = calcularResumoQuesito(notasQ, true);
        if (res.indiceDescartado !== null && notasQ[res.indiceDescartado] !== null) {
            somaDescartes += notasQ[res.indiceDescartado];
        }
    }
    return somaDescartes;
}

function selecionarCidadeCarnaval(cid) {
    cidadeCarnaval = cid;
    localStorage.setItem('carnaval_cidade_ativa', cid);
    quesitoCarnavalIdx = 0;
    localStorage.setItem('carnaval_quesito_idx', '0');
    carregarNoFormulario();
    salvarDados();
}

function trocarSubmodoCarnaval(sub) {
    submodoCarnaval = sub;
    localStorage.setItem('carnaval_submodo', sub);
    renderizarEscolasCarnaval();
    salvarDados();
}

function selecionarEscolaAvenida(nome) {
    document.getElementById('inp-escola-manual').value = nome;
    const escolas = ESCOLAS_CARNAVAL[cidadeCarnaval].escolas;
    const idx = escolas.indexOf(nome);
    if (idx !== -1) {
        document.getElementById('inp-tempo-avenida').value = `${idx + 1}ª Escola a Desfilar`;
        const proximas = escolas.slice(idx + 1, idx + 4).join(' • ');
        document.getElementById('inp-proximas-avenida').value = proximas ? `A seguir: ${proximas}` : 'Última escola da noite';
    }
    salvarDados();
}

function formatarTempoCrono(msTotal) {
    const segTotal = Math.floor(msTotal / 1000);
    const min = Math.floor(segTotal / 60);
    const seg = segTotal % 60;
    return `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`;
}

function obterMsCronoAtual() {
    if (cronoDesfile.rodando) {
        return cronoDesfile.acumuladoMs + (Date.now() - cronoDesfile.inicioTs);
    }
    return cronoDesfile.acumuladoMs;
}

function salvarEstadoCrono() {
    localStorage.setItem('carnaval_crono_desfile', JSON.stringify(cronoDesfile));
    atualizarDisplayCronoCtrl();
    salvarDados();
}

function iniciarCronometroDesfile() {
    if (!cronoDesfile.rodando) {
        cronoDesfile.rodando = true;
        cronoDesfile.inicioTs = Date.now();
        salvarEstadoCrono();
    }
}

function pausarCronometroDesfile() {
    if (cronoDesfile.rodando) {
        cronoDesfile.acumuladoMs += (Date.now() - cronoDesfile.inicioTs);
        cronoDesfile.rodando = false;
        salvarEstadoCrono();
    }
}

function zerarCronometroDesfile() {
    cronoDesfile = { rodando: false, inicioTs: 0, acumuladoMs: 0 };
    salvarEstadoCrono();
}

function atualizarDisplayCronoCtrl() {
    const el = document.getElementById('display-crono-ctrl');
    if (el) {
        const limiteMin = (cidadeCarnaval === 'sp') ? 65 : 80;
        el.innerText = `${formatarTempoCrono(obterMsCronoAtual())} / ${limiteMin}:00`;
    }
}

function trocarQuesitoCarnaval(idx) {
    quesitoCarnavalIdx = idx;
    localStorage.setItem('carnaval_quesito_idx', String(idx));
    carnavalVisaoGeral = false;
    localStorage.setItem('carnaval_visao_geral', 'false');
    renderizarEscolasCarnaval();
    salvarDados();
}

function alternarVisaoClassificacao() {
    carnavalVisaoGeral = !carnavalVisaoGeral;
    localStorage.setItem('carnaval_visao_geral', String(carnavalVisaoGeral));
    renderizarEscolasCarnaval();
    salvarDados();
}

function atualizarNotaJurado(nomeEscola, juradoIdx, valorStr) {
    escolaAtivaCarnaval = nomeEscola;
    const estado = obterEstadoCarnaval(cidadeCarnaval);
    const val = valorStr.trim() === '' ? null : parseFloat(valorStr.replace(',', '.'));
    if (!estado[nomeEscola]) {
        estado[nomeEscola] = Array.from({ length: 9 }, () => [null, null, null, null]);
    }
    estado[nomeEscola][quesitoCarnavalIdx][juradoIdx] = (val !== null && !isNaN(val)) ? val : null;

    localStorage.setItem(`placar_dados_carnaval_v2_${cidadeCarnaval}`, JSON.stringify(estado));

    const escolas = ESCOLAS_CARNAVAL[cidadeCarnaval].escolas;
    const escIdx = escolas.indexOf(nomeEscola);
    const resumoEl = document.getElementById(`resumo-esc-${escIdx}`);
    if (resumoEl) {
        const usarDescarte = document.getElementById('chk-descarte-carnaval')?.checked !== false;
        const matriz = estado[nomeEscola];
        const notasQ = matriz[quesitoCarnavalIdx];
        const resumoQ = calcularResumoQuesito(notasQ, usarDescarte);
        const totalGeral = calcularTotalGeralEscola(matriz, usarDescarte);
        const descarteTxt = resumoQ.indiceDescartado !== null ? notasQ[resumoQ.indiceDescartado].toFixed(1) : '-';
        resumoEl.innerText = `Descarte: ${descarteTxt} | Total: ${totalGeral.toFixed(1)}`;
    }

    salvarDados();
}

function aoTeclarNotaCarnaval(e, escIdx, jIdx) {
    if (e.key === 'Enter' || (e.key === 'Tab' && !e.shiftKey)) {
        e.preventDefault();
        const escolas = ESCOLAS_CARNAVAL[cidadeCarnaval].escolas;
        atualizarNotaJurado(escolas[escIdx], jIdx, e.target.value);

        // Desce para a escola seguinte no MESMO jurado; ao chegar na última, volta ao topo no PRÓXIMO jurado
        let proxEsc = escIdx + 1;
        let proxJ = jIdx;
        if (proxEsc >= escolas.length) {
            proxEsc = 0;
            proxJ = (jIdx < 3) ? jIdx + 1 : 0;
        }

        escolaAtivaCarnaval = escolas[proxEsc];
        salvarDados();

        const proximoInput = document.getElementById(`nota-esc-${proxEsc}-j-${proxJ}`);
        if (proximoInput) {
            proximoInput.focus();
            proximoInput.select();
            if (proxEsc === 0) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                proximoInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
}

function resetarCarnaval() {
    if (!confirm(`Zerar todas as notas de ${cidadeCarnaval.toUpperCase()}?`)) return;
    localStorage.removeItem(`placar_dados_carnaval_v2_${cidadeCarnaval}`);
    escolaAtivaCarnaval = null;
    renderizarEscolasCarnaval();
    salvarDados();
}

function renderizarEscolasCarnaval() {
    const listaEl = document.getElementById('lista-escolas-carnaval');
    if (!listaEl) return;

    const cfgCidade = ESCOLAS_CARNAVAL[cidadeCarnaval];
    const estado = obterEstadoCarnaval(cidadeCarnaval);
    const usarDescarte = document.getElementById('chk-descarte-carnaval')?.checked !== false;

    document.getElementById('btn-cid-sp').className = `btn-cidade ${cidadeCarnaval === 'sp' ? 'ativo' : ''}`;
    document.getElementById('btn-cid-rj').className = `btn-cidade ${cidadeCarnaval === 'rj' ? 'ativo' : ''}`;

    const isDesfile = (submodoCarnaval === 'desfile');
    const btnSubDesf = document.getElementById('btn-sub-desfile');
    const btnSubApur = document.getElementById('btn-sub-apuracao');
    if (btnSubDesf) btnSubDesf.className = `btn-cidade ${isDesfile ? 'ativo' : ''}`;
    if (btnSubApur) btnSubApur.className = `btn-cidade ${!isDesfile ? 'ativo' : ''}`;

    const painelDesfile = document.getElementById('painel-carnaval-desfile');
    const painelApuracao = document.getElementById('painel-carnaval-apuracao');
    if (painelDesfile) painelDesfile.style.display = isDesfile ? 'block' : 'none';
    if (painelApuracao) painelApuracao.style.display = isDesfile ? 'none' : 'block';

    const selEscolaAv = document.getElementById('sel-escola-avenida');
    if (selEscolaAv) {
        const valorAtual = selEscolaAv.value;
        selEscolaAv.innerHTML = `<option value="">-- Selecione a escola --</option>` +
            cfgCidade.escolas.map((esc, i) => `<option value="${esc}">${i + 1}ª • ${esc}</option>`).join('');
        if (cfgCidade.escolas.includes(valorAtual)) selEscolaAv.value = valorAtual;
    }

    atualizarDisplayCronoCtrl();

    if (isDesfile) return;

    const btnVisao = document.getElementById('btn-visao-classificacao');
    if (btnVisao) {
        btnVisao.className = `btn-visao-geral ${carnavalVisaoGeral ? 'ativo' : ''}`;
        btnVisao.innerText = carnavalVisaoGeral
            ? '📋 Voltar para Notas do Quesito no Placar'
            : '📊 Mostrar Classificação Geral no Placar';
    }

    const tabsQuesitos = document.getElementById('tabs-quesitos-carnaval');
    tabsQuesitos.innerHTML = cfgCidade.quesitos.map((q, i) => `
        <button class="btn-quesito ${(!carnavalVisaoGeral && i === quesitoCarnavalIdx) ? 'ativo' : ''}" onclick="trocarQuesitoCarnaval(${i})" title="${q}">
            ${i + 1}. ${q}
        </button>
    `).join('');

    listaEl.innerHTML = cfgCidade.escolas.map((nome, idx) => {
        const matriz = estado[nome] || Array.from({ length: 9 }, () => [null, null, null, null]);
        const notasQ = matriz[quesitoCarnavalIdx] || [null, null, null, null];
        const resumoQ = calcularResumoQuesito(notasQ, usarDescarte);
        const totalGeral = calcularTotalGeralEscola(matriz, usarDescarte);
        const descarteTxt = resumoQ.indiceDescartado !== null ? notasQ[resumoQ.indiceDescartado].toFixed(1) : '-';

        const inputsHtml = [0, 1, 2, 3].map(jIdx => {
            const v = (notasQ[jIdx] !== null && notasQ[jIdx] !== undefined) ? notasQ[jIdx] : '';
            return `<input type="text" inputmode="decimal" id="nota-esc-${idx}-j-${jIdx}" placeholder="J${jIdx + 1}" value="${v}" onfocus="this.select()" onkeydown="aoTeclarNotaCarnaval(event, ${idx}, ${jIdx})" oninput="atualizarNotaJurado('${nome}', ${jIdx}, this.value)">`;
        }).join('');

        return `
        <div class="escola-jurados-box">
            <div class="escola-jurados-top">
                <span class="escola-nome-ctrl">${idx + 1}º • ${nome}</span>
                <span class="escola-pontos-ctrl" id="resumo-esc-${idx}">Descarte: ${descarteTxt} | Total: ${totalGeral.toFixed(1)}</span>
            </div>
            <div class="jurados-inputs-grid">
                ${inputsHtml}
            </div>
        </div>`;
    }).join('');
}

// =========================================================================
// CONTROLE PRINCIPAL
// =========================================================================
function trocarModo(novoModo) {
    modoAtual = novoModo;
    localStorage.setItem('placar_modo_ativo', modoAtual);
    carregarNoFormulario();
    salvarDados();
}

function selecionarGrupoCopa(letra) {
    salvarDados();
    grupoAtualCopa = letra;
    localStorage.setItem('copa_grupo_ativo', letra);

    const estadoCopa = obterEstadoCopa();
    document.getElementById('inp-subtitulo').value = `GRUPO ${letra}`;
    itens = estadoCopa.grupos[letra] || criarGrupoPadrao(letra);

    renderizarTabsGrupos();
    renderizarItensForm();
    salvarDados();
}

function renderizarTabsGrupos() {
    const tabs = document.getElementById('tabs-grupos');
    if (!tabs) return;
    tabs.innerHTML = GRUPOS_LETRAS.map(l => `
        <button class="btn-grupo ${l === grupoAtualCopa ? 'ativo' : ''}" onclick="selecionarGrupoCopa('${l}')">
            Grupo ${l}
        </button>
    `).join('');
}

function resetarCopa() {
    if (!confirm("Limpar todas as seleções sorteadas de todos os grupos?")) return;
    localStorage.removeItem('placar_dados_copa_v2');
    carregarNoFormulario();
    salvarDados();
}

function carregarNoFormulario() {
    const selModo = document.getElementById('sel-modo');
    if (!selModo) return;

    selModo.value = modoAtual;
    const cfg = CONFIG_MODOS[modoAtual];

    const header = document.getElementById('header-bar');
    const btnSalvar = document.getElementById('btn-salvar');
    header.className = `header modo-${cfg.tema}`;
    btnSalvar.className = `btn-salvar modo-${cfg.tema}`;
    document.getElementById('titulo-painel').innerText = cfg.tituloPainel;

    const alertContainer = document.getElementById('container-alertas');
    if (alertContainer) {
        alertContainer.innerHTML = cfg.alertas.map((a, idx) => `
            <button class="btn-alerta" style="background:${a.bg}; color:${a.color};" onclick="dispararAlertaModo(${idx})">${a.label}</button>
        `).join('');
    }

    const isCopa = (modoAtual === 'copa');
    const isCarnaval = (modoAtual === 'carnaval');
    const isBBB = (modoAtual === 'bbb');

    document.getElementById('secao-grupos-copa').style.display = isCopa ? 'block' : 'none';
    document.getElementById('secao-carnaval').style.display = isCarnaval ? 'block' : 'none';
    document.getElementById('secao-cabecalho').style.display = isBBB ? 'block' : 'none';
    document.getElementById('secao-cards-centrais').style.display = isCopa || isBBB ? 'block' : 'none';
    document.getElementById('opcoes-bbb-extra').style.display = isBBB ? 'grid' : 'none';
    document.getElementById('opcoes-copa-extra').style.display = isCopa ? 'block' : 'none';
    document.getElementById('secao-barra-inferior').style.display = isBBB ? 'block' : 'none';
    document.getElementById('btn-add-item').style.display = isBBB ? 'inline-block' : 'none';
    document.getElementById('secao-lista-geral').style.display = isBBB ? 'block' : 'none';
    document.getElementById('secao-alertas').style.display = isBBB ? 'block' : 'none';
    if (btnSalvar) btnSalvar.style.display = isBBB ? 'block' : 'none';

    if (isCopa) {
        renderizarTabsGrupos();
        const estadoCopa = obterEstadoCopa();
        document.getElementById('sec-participantes-titulo').innerText = `Seleções do Grupo ${grupoAtualCopa}`;
        document.getElementById('inp-titulo').value = estadoCopa.titulo || "FIFA WOMEN'S WORLD CUP 2027";
        document.getElementById('inp-subtitulo').value = `GRUPO ${grupoAtualCopa}`;
        if (document.getElementById('inp-sem-pct-copa')) {
            document.getElementById('inp-sem-pct-copa').value = estadoCopa.textoSemPct || "AGUARDANDO";
        }
        itens = estadoCopa.grupos[grupoAtualCopa] || criarGrupoPadrao(grupoAtualCopa);
        renderizarItensForm();
    } else if (isCarnaval) {
        renderizarEscolasCarnaval();
    } else {
        document.getElementById('sec-participantes-titulo').innerText = '2. Emparedados / Finalistas (2 a 4 pessoas)';
        const salvo = localStorage.getItem('placar_dados_bbb');
        const dados = salvo ? JSON.parse(salvo) : JSON.parse(JSON.stringify(cfg.padrao));

        document.getElementById('inp-titulo').value = dados.titulo || "";
        document.getElementById('inp-subtitulo').value = dados.subtitulo || "";
        document.getElementById('chk-pct').checked = Boolean(dados.mostrarPorcentagem);
        document.getElementById('inp-sem-pct').value = dados.textoSemPct !== undefined ? dados.textoSemPct : "";
        document.getElementById('chk-din').checked = dados.mostrarDinamica !== false;

        const barra = dados.barra || cfg.padrao.barra;
        for (let i = 0; i < 4; i++) {
            document.getElementById(`lbl-b${i + 1}`).value = barra[i]?.label || "";
            document.getElementById(`val-b${i + 1}`).value = barra[i]?.valor || "";
        }

        itens = (dados.itens || []).map(p => ({
            genero: "O", eliminado: false, campeao: false, salvo: false, ...p
        }));
        renderizarItensForm();

        document.getElementById('inp-lista-geral').value = (dados.listaGeral || [])
            .map(c => `${c.nome}, ${c.status}`).join('\n');
    }
}

function selecionarPaisPote(idx, nomePais) {
    const poteNum = idx + 1;
    if (!nomePais) {
        itens[idx] = { nome: "A Definir", genero: "A", foto: "", pct: 0, indicacao: `Pote ${poteNum}`, eliminado: false, campeao: false, salvo: false };
    } else {
        const paisObj = POTES_COPA[poteNum].find(p => p.nome === nomePais);
        if (paisObj) {
            itens[idx] = {
                nome: paisObj.nome,
                genero: "O",
                foto: paisObj.foto,
                pct: 0,
                indicacao: `Pote ${poteNum} • ${paisObj.conf}`,
                eliminado: false,
                campeao: (poteNum === 1),
                salvo: (poteNum > 1)
            };
        }
    }
    renderizarItensForm();
    salvarDados();
}

function marcarStatus(idx, tipo, checked) {
    if (tipo === 'eliminado') {
        itens[idx].eliminado = checked;
        if (checked) { itens[idx].campeao = false; itens[idx].salvo = false; }
    } else if (tipo === 'salvo') {
        itens[idx].salvo = checked;
        if (checked) { itens[idx].eliminado = false; itens[idx].campeao = false; }
    } else if (tipo === 'campeao') {
        itens.forEach((p, i) => {
            p.campeao = (i === idx) ? checked : false;
            if (i === idx && checked) { p.eliminado = false; p.salvo = false; }
        });
    }
    renderizarItensForm();
}

function renderizarItensForm() {
    const container = document.getElementById('lista-itens');
    if (!container) return;

    if (modoAtual === 'copa') {
        document.getElementById('sec-participantes-titulo').innerText = `Seleções do Grupo ${grupoAtualCopa}`;

        const estadoCopa = obterEstadoCopa();
        const paisesAlocados = {};
        GRUPOS_LETRAS.forEach(letra => {
            if (letra !== grupoAtualCopa) {
                (estadoCopa.grupos[letra] || []).forEach(sel => {
                    if (sel.nome && sel.nome !== 'A Definir') {
                        paisesAlocados[sel.nome] = letra;
                    }
                });
            }
        });

        container.innerHTML = itens.map((p, idx) => {
            const poteNum = idx + 1;
            if (grupoAtualCopa === 'A' && idx === 0) {
                return `
                <div class="emparedado-box travado-brasil">
                    <div class="emparedado-header">
                        <span>Seleção #1 (Pote 1 • Cabeça de Chave)</span>
                        <span class="badge-fixo">PAÍS-SEDE FIXO</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="https://flagcdn.com/w160/br.png" style="width:36px; height:24px; border-radius:4px; object-fit:cover; border: 1px solid rgba(255,255,255,0.2);">
                        <div>
                            <strong style="font-size:0.95rem; color:#fff;">BRASIL</strong>
                            <div style="font-size:0.72rem; color:#a7f3d0;">Alocado automaticamente no Grupo A</div>
                        </div>
                    </div>
                </div>`;
            }

            const opcoesPote = POTES_COPA[poteNum]
                .filter(pais => pais.nome !== "Brasil")
                .map(pais => {
                    const grupoJaEscolhido = paisesAlocados[pais.nome];
                    const textoExtra = grupoJaEscolhido ? ` — [Já no Grupo ${grupoJaEscolhido}]` : ` (${pais.conf})`;
                    const disabledAttr = grupoJaEscolhido ? 'disabled style="color:#64748b;"' : '';

                    return `<option value="${pais.nome}" ${p.nome === pais.nome ? 'selected' : ''} ${disabledAttr}>${pais.nome}${textoExtra}</option>`;
                })
                .join('');

            const temPais = (p.nome && p.nome !== 'A Definir' && p.foto);

            return `
            <div class="emparedado-box ${temPais ? 'travado-brasil' : ''}">
                <div class="emparedado-header">
                    <span>Seleção #${poteNum} • Pote ${poteNum}</span>
                    ${temPais ? `<button class="btn-rem" onclick="selecionarPaisPote(${idx}, '')">Limpar</button>` : ''}
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    ${temPais ? `<img src="${p.foto}" style="width:36px; height:24px; border-radius:4px; object-fit:cover; flex-shrink:0; border: 1px solid rgba(255,255,255,0.2);">` : ''}
                    <select onchange="selecionarPaisPote(${idx}, this.value)">
                        <option value="">-- Selecione a seleção do Pote ${poteNum} --</option>
                        ${opcoesPote}
                    </select>
                </div>
            </div>`;
        }).join('');
        return;
    }

    const cfg = CONFIG_MODOS.bbb;
    container.innerHTML = itens.map((p, idx) => {
        const textoElim = (p.genero === 'A') ? cfg.checkElim[1] : cfg.checkElim[0];
        const textoCamp = (p.genero === 'A') ? cfg.checkDestaque[1] : cfg.checkDestaque[0];
        return `
        <div class="emparedado-box">
            <div class="emparedado-header">
                <span>Participante #${idx + 1}</span>
                ${itens.length > 2 ? `<button class="btn-rem" onclick="removerItem(${idx})">Remover</button>` : ''}
            </div>
            <div class="grid-2">
                <div class="grid-nome-genero">
                    <div>
                        <label>O / A</label>
                        <select onchange="itens[${idx}].genero = this.value; renderizarItensForm();">
                            <option value="O" ${p.genero === 'O' ? 'selected' : ''}>O</option>
                            <option value="A" ${p.genero === 'A' ? 'selected' : ''}>A</option>
                        </select>
                    </div>
                    <div>
                        <label>Nome</label>
                        <input type="text" value="${p.nome}" onchange="itens[${idx}].nome = this.value">
                    </div>
                </div>
                <div>
                    <label>Porcentagem (%)</label>
                    <input type="number" step="0.01" value="${p.pct}" onchange="itens[${idx}].pct = parseFloat(this.value) || 0">
                </div>
            </div>
            <div class="grid-2" style="margin-top:6px;">
                <div>
                    <label>Origem (Ex: Líder, Casa, Contragolpe)</label>
                    <input type="text" value="${p.indicacao}" onchange="itens[${idx}].indicacao = this.value">
                </div>
                <div>
                    <label>Foto (URL)</label>
                    <input type="text" value="${p.foto}" placeholder="https://..." onchange="itens[${idx}].foto = this.value">
                </div>
            </div>
            <div class="grid-3" style="margin-top:4px;">
                <div class="check-row">
                    <input type="checkbox" ${p.salvo ? 'checked' : ''} onchange="marcarStatus(${idx}, 'salvo', this.checked)">
                    <label style="margin:0; color:#4ade80;">${cfg.checkSalvo}</label>
                </div>
                <div class="check-row">
                    <input type="checkbox" ${p.eliminado ? 'checked' : ''} onchange="marcarStatus(${idx}, 'eliminado', this.checked)">
                    <label style="margin:0; color:#f87171;">${textoElim}</label>
                </div>
                <div class="check-row">
                    <input type="checkbox" ${p.campeao ? 'checked' : ''} onchange="marcarStatus(${idx}, 'campeao', this.checked)">
                    <label style="margin:0; color:#facc15;">${textoCamp}</label>
                </div>
            </div>
        </div>`;
    }).join('');
}

function adicionarItem() {
    if (itens.length >= 4) return alert("Máximo de 4 cards.");
    itens.push({ nome: "Novo Participante", genero: "O", foto: "", pct: 0, indicacao: "Bate-Volta", eliminado: false, campeao: false, salvo: false });
    renderizarItensForm();
}

function removerItem(idx) {
    itens.splice(idx, 1);
    renderizarItensForm();
}

function salvarDados(alertaExtra = null) {
    if (!document.getElementById('sel-modo')) return;
    const cfg = CONFIG_MODOS[modoAtual];
    const salvoAtivoAnterior = JSON.parse(localStorage.getItem('placar_universal_ativo') || '{}');

    // SALVAMENTO MODO COPA
    if (modoAtual === 'copa') {
        const estadoCopa = obterEstadoCopa();
        estadoCopa.titulo = document.getElementById('inp-titulo').value;
        estadoCopa.subtitulo = document.getElementById('inp-subtitulo').value;
        if (document.getElementById('inp-sem-pct-copa')) {
            estadoCopa.textoSemPct = document.getElementById('inp-sem-pct-copa').value;
        }
        estadoCopa.grupos[grupoAtualCopa] = itens;
        localStorage.setItem('placar_dados_copa_v2', JSON.stringify(estadoCopa));

        const payloadCopa = {
            modo: 'copa',
            tema: 'copa',
            labelsStatus: {
                salvo: cfg.checkSalvo,
                elim: cfg.checkElim,
                destaque: cfg.checkDestaque
            },
            titulo: estadoCopa.titulo,
            subtitulo: estadoCopa.subtitulo,
            mostrarPorcentagem: false,
            textoSemPct: estadoCopa.textoSemPct,
            mostrarDinamica: false,
            btnLista: "GRUPOS",
            barra: [],
            itens: itens,
            listaGeral: [],
            alerta: alertaExtra || salvoAtivoAnterior.alerta || null
        };

        localStorage.setItem('placar_universal_ativo', JSON.stringify(payloadCopa));
        return;
    }

    // SALVAMENTO MODO CARNAVAL
    if (modoAtual === 'carnaval') {
        const cfgCidade = ESCOLAS_CARNAVAL[cidadeCarnaval];

        // Sub-modo 1: Desfile na Avenida
        if (submodoCarnaval === 'desfile') {
            const escolaNome = (document.getElementById('inp-escola-manual')?.value || '').trim() || 'AGUARDANDO DESFILE';
            const enredo = (document.getElementById('inp-enredo-avenida')?.value || '').trim();
            const statusAv = (document.getElementById('inp-status-avenida')?.value || 'NA AVENIDA AGORA').trim();
            const tempoAv = (document.getElementById('inp-tempo-avenida')?.value || '').trim();
            const proximasAv = (document.getElementById('inp-proximas-avenida')?.value || '').trim();
            const limiteMin = (cidadeCarnaval === 'sp') ? 65 : 80;

            const payloadDesfile = {
                modo: 'carnaval',
                tema: 'carnaval',
                btnLista: `⏱️ ${formatarTempoCrono(obterMsCronoAtual())}`,
                titulo: cfgCidade.titulo,
                subtitulo: statusAv.toUpperCase(),
                carnavalDesfile: {
                    escola: escolaNome,
                    enredo: enredo,
                    status: statusAv,
                    tempo: tempoAv,
                    proximas: proximasAv,
                    limiteMin: limiteMin,
                    crono: cronoDesfile
                },
                mostrarPorcentagem: false,
                mostrarDinamica: false,
                itens: [],
                listaGeral: [],
                alerta: null
            };

            localStorage.setItem('placar_universal_ativo', JSON.stringify(payloadDesfile));
            return;
        }

        // Sub-modo 2: Apuração de Notas
        const estadoCarnaval = obterEstadoCarnaval(cidadeCarnaval);
        const usarDescarte = document.getElementById('chk-descarte-carnaval')?.checked !== false;
        const nomeQuesitoAtual = cfgCidade.quesitos[quesitoCarnavalIdx] || "Apuração";

        

        // Lista na ORDEM DE DESFILE (para lançar notas sem as linhas ficarem pulando)
        const ordemDesfileLista = cfgCidade.escolas.map((nome, ordemDesfile) => {
            const matriz = estadoCarnaval[nome] || Array.from({ length: 9 }, () => [null, null, null, null]);
            const notasQ = matriz[quesitoCarnavalIdx] || [null, null, null, null];
            const resumoQ = calcularResumoQuesito(notasQ, usarDescarte);
            const totalGeral = calcularTotalGeralEscola(matriz, usarDescarte);

            return {
                nome,
                ordemDesfile,
                notas: resumoQ.notas,
                indiceDescartado: resumoQ.indiceDescartado,
                somaQuesito: resumoQ.somaQuesito,
                totalGeral
            };
        });

        function compararEscolasOficial(a, b) {
            // 1. Pontuação Total Geral (com descarte)
            if (Math.abs(b.totalGeral - a.totalGeral) > 0.001) {
                return b.totalGeral - a.totalGeral;
            }

            const matA = estadoCarnaval[a.nome] || [];
            const matB = estadoCarnaval[b.nome] || [];

            if (cidadeCarnaval === 'sp') {
                // REGULAMENTO SÃO PAULO (LIGA-SP)
                if (usarDescarte) {
                    const descA = calcularSomaDescartesEscola(matA);
                    const descB = calcularSomaDescartesEscola(matB);
                    if (Math.abs(descB - descA) > 0.001) {
                        return descB - descA;
                    }
                }
                for (let q = 8; q >= 0; q--) {
                    const somaA = calcularResumoQuesito(matA[q] || [null, null, null, null], false).somaQuesito;
                    const somaB = calcularResumoQuesito(matB[q] || [null, null, null, null], false).somaQuesito;
                    if (Math.abs(somaB - somaA) > 0.001) {
                        return somaB - somaA;
                    }
                }
            } else {
                // REGULAMENTO RIO DE JANEIRO (LIESA - Arts. 36 e 37)
                for (let q = 8; q >= 0; q--) {
                    const valA = calcularResumoQuesito(matA[q] || [null, null, null, null], usarDescarte).somaQuesito;
                    const valB = calcularResumoQuesito(matB[q] || [null, null, null, null], usarDescarte).somaQuesito;
                    if (Math.abs(valB - valA) > 0.001) {
                        return valB - valA;
                    }
                }

                const todasValidasA = [];
                const todasValidasB = [];
                for (let q = 0; q < 9; q++) {
                    todasValidasA.push(...obterNotasValidasArray(matA[q] || [null, null, null, null], usarDescarte));
                    todasValidasB.push(...obterNotasValidasArray(matB[q] || [null, null, null, null], usarDescarte));
                }

                for (let notaAlvo = 100; notaAlvo >= 0; notaAlvo--) {
                    const valorNota = notaAlvo / 10;
                    const qtdA = todasValidasA.filter(n => Math.abs(n - valorNota) < 0.01).length;
                    const qtdB = todasValidasB.filter(n => Math.abs(n - valorNota) < 0.01).length;
                    if (qtdB !== qtdA) {
                        return qtdB - qtdA;
                    }
                }
            }

            return 0; // Empate absoluto em todos os critérios
        }

        // Ordena usando o critério oficial (e usa ordem de desfile apenas como desempate visual)
        const rankingOrdenado = [...ordemDesfileLista]
            .sort((a, b) => {
                const diff = compararEscolasOficial(a, b);
                return diff !== 0 ? diff : (a.ordemDesfile - b.ordemDesfile);
            })
            .map((esc, idx, arr) => ({
                ...esc,
                empatadaLider: idx > 0 && esc.totalGeral > 0 && compararEscolasOficial(arr[0], esc) === 0
            }));
        
        const payloadCarnaval = {
            modo: 'carnaval',
            tema: 'carnaval',
            btnLista: "CLASSIFICAÇÃO",
            titulo: cfgCidade.titulo,
            subtitulo: carnavalVisaoGeral
                ? `CLASSIFICAÇÃO GERAL • APÓS ${quesitoCarnavalIdx + 1}º QUESITO`
                : `QUESITO ${quesitoCarnavalIdx + 1}/9: ${nomeQuesitoAtual.toUpperCase()}${usarDescarte ? ' (DESCARTE)' : ''}`,
            carnavalData: {
                visaoGeral: carnavalVisaoGeral,
                quesitoNome: nomeQuesitoAtual,
                campeas: cfgCidade.campeas,
                rebaixadas: cfgCidade.rebaixadas,
                escolaDestaque: escolaAtivaCarnaval,
                ordemDesfile: ordemDesfileLista,
                ranking: rankingOrdenado
            },
            mostrarPorcentagem: false,
            mostrarDinamica: false,
            itens: [],
            listaGeral: [],
            alerta: alertaExtra || salvoAtivoAnterior.alerta || null
        };

        localStorage.setItem('placar_universal_ativo', JSON.stringify(payloadCarnaval));
        return;
    }

    // SALVAMENTO MODO BBB
    const linhas = document.getElementById('inp-lista-geral').value.split('\n').filter(l => l.trim() !== '');
    const listaFormatada = linhas.map(linha => {
        const partes = linha.split(',');
        return {
            nome: (partes[0] || '').trim(),
            status: (partes[1] || 'OK').trim().toUpperCase()
        };
    });

    const salvoAnterior = JSON.parse(localStorage.getItem('placar_dados_bbb') || '{}');

    const payloadBBB = {
        modo: 'bbb',
        tema: 'bbb',
        labelsStatus: {
            salvo: cfg.checkSalvo,
            elim: cfg.checkElim,
            destaque: cfg.checkDestaque
        },
        titulo: document.getElementById('inp-titulo').value,
        subtitulo: document.getElementById('inp-subtitulo').value,
        mostrarPorcentagem: document.getElementById('chk-pct').checked,
        textoSemPct: document.getElementById('inp-sem-pct').value,
        mostrarDinamica: document.getElementById('chk-din').checked,
        btnLista: "CASA",
        barra: [
            { label: document.getElementById('lbl-b1').value, valor: document.getElementById('val-b1').value },
            { label: document.getElementById('lbl-b2').value, valor: document.getElementById('val-b2').value },
            { label: document.getElementById('lbl-b3').value, valor: document.getElementById('val-b3').value },
            { label: document.getElementById('lbl-b4').value, valor: document.getElementById('val-b4').value }
        ],
        itens: itens,
        listaGeral: listaFormatada,
        alerta: alertaExtra || salvoAnterior.alerta || null
    };

    localStorage.setItem('placar_dados_bbb', JSON.stringify(payloadBBB));
    localStorage.setItem('placar_universal_ativo', JSON.stringify(payloadBBB));
}

function dispararAlertaModo(idxAlerta) {
    const cfg = CONFIG_MODOS[modoAtual];
    const a = cfg.alertas[idxAlerta];
    if (!a) return;

    let fotoAlerta = "";
    let textoFinal = a.texto;

    if (modoAtual === 'carnaval') {
        const ativo = JSON.parse(localStorage.getItem('placar_universal_ativo') || '{}');
        const ranking = ativo.carnavalData?.ranking || [];
        const lider = ranking[0] || null;
        if (a.modo === 'notadez') {
            const dez = ranking.find(e => e.notas && e.notas.includes(10));
            textoFinal = dez ? `💯 NOTA DEZ • ${dez.nome}!` : '💯 NOTA DEZ!';
        } else if (a.modo === 'lider' && lider) {
            textoFinal = `👑 ${lider.nome} NA LIDERANÇA!`;
        } else if (a.modo === 'campea' && lider) {
            textoFinal = `🏆 ${lider.nome} CAMPEÃ 2027!`;
        }
    } else if (modoAtual === 'bbb') {
        if (a.modo === 'eliminado') {
            const elim = itens.find(p => p.eliminado) || [...itens].sort((x, y) => y.pct - x.pct)[0];
            if (elim) {
                const sufixo = (elim.genero === 'A') ? cfg.checkElim[1] : cfg.checkElim[0];
                fotoAlerta = elim.foto;
                textoFinal = `${elim.nome} ${sufixo}!`;
            }
        } else if (a.modo === 'salvo') {
            const salvo = itens.find(p => p.salvo) || itens[itens.length - 1];
            if (salvo) {
                fotoAlerta = salvo.foto;
                textoFinal = `${salvo.nome} • ${a.texto}`;
            }
        } else if (a.modo === 'campeao') {
            const camp = itens.find(p => p.campeao) || itens[0];
            if (camp) {
                fotoAlerta = camp.foto;
                textoFinal = `🏆 ${camp.nome} ${(camp.genero === 'A') ? 'CAMPEÃ!' : 'CAMPEÃO!'}`;
            }
        }
    }

    salvarDados({
        id: Date.now(),
        texto: textoFinal,
        tema: a.tema,
        foto: fotoAlerta
    });
}

function abrirPlacar() {
    window.open('placar.html', '_blank', 'width=700,height=520');
}

// =========================================================================
// FUNÇÕES DA TELA DO PLACAR
// =========================================================================
function carregarEstado() {
    try {
        const salvo = localStorage.getItem('placar_universal_ativo');
        if (salvo) return JSON.parse(salvo);
    } catch (e) { }
    return {
        modo: 'bbb',
        tema: 'bbb',
        labelsStatus: { salvo: '🍀 ESCAPOU', elim: ['ELIMINADO', 'ELIMINADA'], destaque: ['🏆 CAMPEÃO', '🏆 CAMPEÃ'] },
        titulo: "PLACAR AO VIVO",
        subtitulo: "ABRA O CONTROLE.HTML PARA EDITAR",
        mostrarPorcentagem: false,
        textoSemPct: "AO VIVO",
        mostrarDinamica: true,
        btnLista: "LISTA",
        barra: [],
        itens: [],
        listaGeral: [],
        alerta: null
    };
}

function renderizar() {
    const cardPrincipal = document.getElementById('card-principal');
    if (!cardPrincipal) return;

    const dados = carregarEstado();
    cardPrincipal.className = `container tema-${dados.tema || 'bbb'}`;

    document.getElementById('txt-titulo').innerText = dados.titulo || "AO VIVO";
    document.getElementById('txt-subtitulo').innerText = dados.subtitulo || "";

    const btnCasaEl = document.getElementById('btn-casa');
    if (btnCasaEl) {
        if (dados.modo === 'carnaval' && dados.carnavalDesfile && dados.carnavalDesfile.crono) {
            const c = dados.carnavalDesfile.crono;
            const ms = c.rodando ? (c.acumuladoMs + (Date.now() - c.inicioTs)) : c.acumuladoMs;
            const minAtual = Math.floor(ms / 60000);
            const estourou = minAtual >= (dados.carnavalDesfile.limiteMin || 65);
            btnCasaEl.innerText = `⏱️ ${formatarTempoCrono(ms)}`;
            btnCasaEl.classList.toggle('crono-estourado', estourou);
            btnCasaEl.classList.toggle('ativa', c.rodando && !estourou);
        } else {
            btnCasaEl.innerText = dados.btnLista || "LISTA";
            btnCasaEl.classList.remove('crono-estourado');
        }
    }

    const dinBar = document.getElementById('dinamica-bar');
    dinBar.style.display = dados.mostrarDinamica ? 'grid' : 'none';
    const barra = dados.barra || [];
    for (let i = 0; i < 4; i++) {
        document.getElementById(`lbl-bar-${i + 1}`).innerText = barra[i]?.label || "";
        document.getElementById(`val-bar-${i + 1}`).innerText = barra[i]?.valor || "-";
    }

    // Barra fixa da Repescagem (apenas no Modo Copa)
    const repBar = document.getElementById('repescagem-bar');
    if (repBar) {
        if (dados.modo === 'copa' && DADOS_REPESCAGEM.mostrar) {
            repBar.style.display = 'flex';
            document.getElementById('rep-titulo').innerText = DADOS_REPESCAGEM.titulo || 'REPESCAGEM';
            document.getElementById('rep-lista').innerHTML = (DADOS_REPESCAGEM.vagas || []).map(v => `
                <div class="rep-item">
                    <span class="rep-vaga">${v.nome}</span>
                    <div class="rep-confronto">
                        <img src="${v.flag1}"><span>${v.time1}</span>
                        <span class="rep-vs">ou</span>
                        <img src="${v.flag2}"><span>${v.time2}</span>
                    </div>
                </div>
            `).join('');
        } else {
            repBar.style.display = 'none';
        }
    }

    const container = document.getElementById('paredao-container');
    const globoContainer = document.getElementById('carnaval-globo-container');

    // RENDERIZAÇÃO MODO CARNAVAL - DESFILE NA AVENIDA
    if (dados.modo === 'carnaval' && dados.carnavalDesfile) {
        container.style.display = 'none';
        globoContainer.style.display = 'flex';
        const d = dados.carnavalDesfile;

        globoContainer.innerHTML = `
            <div class="avenida-card">
                <div class="avenida-top">
                    <span class="avenida-badge">${d.status || 'NA AVENIDA'}</span>
                    ${d.tempo ? `<span class="avenida-tempo">${d.tempo}</span>` : ''}
                </div>
                <div class="avenida-escola">${d.escola}</div>
                ${d.enredo ? `<div class="avenida-enredo">“${d.enredo}”</div>` : ''}
                ${d.proximas ? `<div class="avenida-proximas">${d.proximas}</div>` : ''}
            </div>
        `;
    } else if (dados.modo === 'carnaval' && dados.carnavalData) {
        // RENDERIZAÇÃO MODO CARNAVAL - APURAÇÃO (ESTILO GLOBO)
        container.style.display = 'none';
        globoContainer.style.display = 'flex';

        const cData = dados.carnavalData;
        const totalEscolas = cData.ranking.length;

        if (cData.visaoGeral) {
            const headerHtml = `
                <div class="globo-table-header modo-geral">
                    <span style="text-align:center;">POS</span>
                    <span>ESCOLA DE SAMBA</span>
                    <span style="text-align:center;">SITUAÇÃO</span>
                    <span style="text-align:center;">TOTAL GERAL</span>
                </div>`;

           const esc0 = cData.ranking[0];

            const rowsHtml = cData.ranking.map((esc, idx) => {
                const pos = esc.empatadaLider ? 1 : (idx + 1);
                const temPontos = esc.totalGeral > 0;
                const isLider = temPontos && pos === 1;
                const isCampeas = temPontos && pos <= cData.campeas;
                const isRebaixada = temPontos && (idx + 1) > totalEscolas - cData.rebaixadas;

                let situacao = 'GRUPO ESPECIAL';
                if (isLider) situacao = '👑 CAMPEÃ / LÍDER';
                else if (isCampeas) situacao = '⭐ DESFILE DAS CAMPEÃS';
                else if (isRebaixada) situacao = '🔻 ZONA DE REBAIXAMENTO';

                const rowClasses = [
                    'globo-row modo-geral',
                    isLider ? 'lider' : '',
                    isCampeas ? 'zona-campeas' : '',
                    isRebaixada ? 'zona-rebaixamento' : ''
                ].filter(Boolean).join(' ');

                return `
                    <div class="${rowClasses}" data-escola="${esc.nome}">
                        <span class="globo-pos">${pos}º</span>
                        <span class="globo-escola">${esc.nome}</span>
                        <span style="text-align:center; font-size:0.66rem; font-weight:800; color:#cbd5e1;">${situacao}</span>
                        <span class="globo-total-geral">${esc.totalGeral.toFixed(1)}</span>
                    </div>`;
            }).join('');

            globoContainer.innerHTML = headerHtml + rowsHtml;
        } else {
            const listaOrdem = cData.ordemDesfile || cData.ranking;
            const headerHtml = `
                <div class="globo-table-header">
                    <span style="text-align:center;">ORD</span>
                    <span>ESCOLA DE SAMBA</span>
                    <span style="text-align:center;">JUR 1</span>
                    <span style="text-align:center;">JUR 2</span>
                    <span style="text-align:center;">JUR 3</span>
                    <span style="text-align:center;">JUR 4</span>
                    <span style="text-align:center;">DESCARTE</span>
                    <span style="text-align:center;">TOTAL</span>
                </div>`;

            const rowsHtml = listaOrdem.map((esc, idx) => {
                const pos = idx + 1;
                const isDestaqueAtivo = (cData.escolaDestaque === esc.nome);

                const notasBoxes = [0, 1, 2, 3].map(jIdx => {
                    const n = esc.notas[jIdx];
                    const isDescartada = (esc.indiceDescartado === jIdx);
                    const isDez = (n === 10 && !isDescartada);
                    const txt = (n !== null && n !== undefined) ? n.toFixed(1) : '-';
                    const cls = [
                        'globo-nota-box',
                        isDez ? 'nota-dez' : '',
                        isDescartada ? 'descartada' : ''
                    ].filter(Boolean).join(' ');
                    return `<span class="${cls}">${txt}</span>`;
                }).join('');

                const notaDescartadaVal = (esc.indiceDescartado !== null && esc.notas[esc.indiceDescartado] !== null)
                    ? esc.notas[esc.indiceDescartado].toFixed(1)
                    : '-';

                return `
                    <div class="globo-row ${isDestaqueAtivo ? 'lider' : ''}" data-escola="${esc.nome}">
                        <span class="globo-pos">${pos}º</span>
                        <span class="globo-escola">${esc.nome}</span>
                        ${notasBoxes}
                        <span class="globo-descarte-box">${notaDescartadaVal}</span>
                        <span class="globo-total-geral">${esc.totalGeral.toFixed(1)}</span>
                    </div>`;
            }).join('');

            globoContainer.innerHTML = headerHtml + rowsHtml;
        }

        if (cData.escolaDestaque && cData.escolaDestaque !== ultimaEscolaScrollada) {
            ultimaEscolaScrollada = cData.escolaDestaque;
            const listaBase = cData.visaoGeral ? cData.ranking : (cData.ordemDesfile || cData.ranking);
            if (listaBase[0] && listaBase[0].nome === cData.escolaDestaque) {
                globoContainer.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const linhaAlvo = globoContainer.querySelector(`[data-escola="${cData.escolaDestaque}"]`);
                if (linhaAlvo) {
                    linhaAlvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        } else if (!cData.escolaDestaque) {
            ultimaEscolaScrollada = null;
        }
    } else {
        // RENDERIZAÇÃO BBB & COPA (CARDS CENTRAIS)
        if (globoContainer) globoContainer.style.display = 'none';
        container.style.display = 'grid';

        const lista = dados.itens || [];
        container.className = 'paredao-grid ' + (
            lista.length === 2 ? 'duplo' :
                lista.length === 4 ? 'quadruplo' : 'triplo'
        );

        const maxPct = Math.max(...lista.map(p => parseFloat(p.pct) || 0));
        const temDestaque = lista.some(p => p.campeao);
        const lblStatus = dados.labelsStatus || { salvo: '🍀 ESCAPOU', elim: ['ELIMINADO', 'ELIMINADA'], destaque: ['🏆 CAMPEÃO', '🏆 CAMPEÃ'] };

        container.innerHTML = lista.map(p => {
            const pctNum = parseFloat(p.pct) || 0;
            const isCampeao = Boolean(p.campeao);
            const isSalvo = Boolean(p.salvo);
            const isMaisVotado = !temDestaque && !isSalvo && dados.mostrarPorcentagem && pctNum > 0 && pctNum === maxPct;
            const fotoUrl = (p.foto && p.foto.trim() !== "") ? p.foto : FALLBACK_FOTO;

            const textoEliminado = (p.genero === 'A') ? lblStatus.elim[1] : lblStatus.elim[0];
            const textoCampeao = (p.genero === 'A') ? lblStatus.destaque[1] : lblStatus.destaque[0];

            let tagStatusHtml = '';
            if (isCampeao) {
                tagStatusHtml = `<span class="tag-campeao">${textoCampeao}</span>`;
            } else if (isSalvo) {
                tagStatusHtml = `<span class="tag-salvo">${lblStatus.salvo}</span>`;
            } else if (p.eliminado) {
                tagStatusHtml = `<span class="tag-eliminado">${textoEliminado}</span>`;
            }

            const labelSemPct = isSalvo ? "CONFIRMADO" : (dados.textoSemPct || "").trim();

            let rodapeCardHtml = '';
            if (dados.mostrarPorcentagem) {
                rodapeCardHtml = `
                    <div class="porcentagem-box">${pctNum.toFixed(2).replace('.', ',')}%</div>
                    <div class="barra-votos-bg"><div class="barra-votos-fill" style="width: ${Math.min(100, pctNum)}%;"></div></div>
                `;
            } else if (labelSemPct !== "") {
                rodapeCardHtml = `<div class="status-sem-pct">${labelSemPct}</div>`;
            }

            const classesCard = [
                'emparedado-card',
                isCampeao ? 'campeao' : '',
                isSalvo ? 'salvo' : '',
                isMaisVotado ? 'mais-votado' : '',
                (!isCampeao && !isSalvo && p.eliminado) ? 'eliminado' : ''
            ].filter(Boolean).join(' ');

            return `
                <div class="${classesCard}">
                    <span class="badge-indicacao">${p.indicacao || ''}</span>
                    <div class="foto-wrapper">
                        <img src="${fotoUrl}" class="foto-participante" onerror="this.src='${FALLBACK_FOTO}'">
                        ${tagStatusHtml}
                    </div>
                    <span class="nome-participante">${p.nome || ''}</span>
                    ${rodapeCardHtml}
                </div>
            `;
        }).join('');
    }

    const listaCasaEl = document.getElementById('lista-casa');
    if (listaCasaEl) {
        listaCasaEl.innerHTML = (dados.listaGeral || []).map(b => {
            const isElim = b.status === 'ELIMINADO' || b.status === 'ELIMINADA';
            const isDestaqueTag = b.status === 'VIP' || b.status.startsWith('GRUPO');
            const tagClass = isDestaqueTag ? 'tag-vip' : (isElim ? 'tag-elim' : 'tag-xepa');
            return `
                <div class="chip-brother ${isElim ? 'fora' : ''}">
                    <span>${b.nome}</span>
                    <span class="chip-tag ${tagClass}">${b.status}</span>
                </div>
            `;
        }).join('');
    }

    if (dados.alerta && dados.alerta.id !== ultimoAlertaId) {
        ultimoAlertaId = dados.alerta.id;
        dispararAnimacao(dados.alerta.texto, dados.alerta.tema, dados.alerta.foto);
    }
}

function dispararAnimacao(texto, tema, foto) {
    const tela = document.getElementById('camada-animacao');
    const img = document.getElementById('img-anim');
    document.getElementById('texto-anim').innerText = texto;

    if (foto && foto.trim() !== "") {
        img.src = foto;
        img.style.display = 'block';
    } else {
        img.style.display = 'none';
    }

    tela.className = `tela-anim ${tema} mostrar`;
    setTimeout(() => {
        tela.className = 'tela-anim';
    }, 6000);
}

// =========================================================================
// INICIALIZAÇÃO AUTOMÁTICA
// =========================================================================
if (document.getElementById('sel-modo')) {
    carregarNoFormulario();
    salvarDados();
    setInterval(atualizarDisplayCronoCtrl, 500);
}

if (document.getElementById('card-principal')) {
    const btnCasa = document.getElementById('btn-casa');
    const painelCasa = document.getElementById('painel-casa');
    if (btnCasa && painelCasa) {
        btnCasa.addEventListener('click', (e) => {
            e.stopPropagation();
            const estadoAtual = carregarEstado();

            // Clique direto no cronômetro do placar alterna Iniciar/Pausar
            if (estadoAtual.modo === 'carnaval' && estadoAtual.carnavalDesfile) {
                const c = estadoAtual.carnavalDesfile.crono || { rodando: false, inicioTs: 0, acumuladoMs: 0 };
                if (c.rodando) {
                    c.acumuladoMs += (Date.now() - c.inicioTs);
                    c.rodando = false;
                } else {
                    c.rodando = true;
                    c.inicioTs = Date.now();
                }
                estadoAtual.carnavalDesfile.crono = c;
                localStorage.setItem('carnaval_crono_desfile', JSON.stringify(c));
                localStorage.setItem('placar_universal_ativo', JSON.stringify(estadoAtual));
                renderizar();
                return;
            }

            if (estadoAtual.modo === 'carnaval' && estadoAtual.carnavalData) {
                ultimaEscolaScrollada = null;
                const novoEstadoGeral = !estadoAtual.carnavalData.visaoGeral;
                localStorage.setItem('carnaval_visao_geral', String(novoEstadoGeral));
                estadoAtual.carnavalData.visaoGeral = novoEstadoGeral;
                estadoAtual.subtitulo = novoEstadoGeral
                    ? 'CLASSIFICAÇÃO GERAL'
                    : `QUESITO: ${estadoAtual.carnavalData.quesitoNome.toUpperCase()}`;
                localStorage.setItem('placar_universal_ativo', JSON.stringify(estadoAtual));
                btnCasa.classList.toggle('ativa', novoEstadoGeral);
                renderizar();
                return;
            }
            painelCasa.classList.toggle('aberto');
            btnCasa.classList.toggle('ativa');
        });
    }

    const mediaShowcase = document.getElementById('media-showcase');
    const cardPrincipal = document.getElementById('card-principal');

    function fecharMedia() {
        mediaShowcase.classList.remove('show');
        mediaShowcase.innerHTML = '';
        cardPrincipal.style.display = 'flex';
    }

    mediaShowcase.addEventListener('click', fecharMedia);
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fecharMedia();
    });

    window.addEventListener('paste', (e) => {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        for (let index in items) {
            const item = items[index];
            if (item.kind === 'file' && item.type.startsWith('image/')) {
                cardPrincipal.style.display = 'none';
                mediaShowcase.innerHTML = `<img src="${URL.createObjectURL(item.getAsFile())}">`;
                const corBordaTema = getComputedStyle(cardPrincipal).getPropertyValue('--cor-primaria').trim() || '#9333ea';
                mediaShowcase.style.borderColor = corBordaTema;
                mediaShowcase.classList.add('show');
                break;
            }
        }
    });

    window.addEventListener('storage', renderizar);
    setInterval(renderizar, 500);
    renderizar();
}
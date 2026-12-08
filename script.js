const FALLBACK_FOTO = "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png";
let ultimoAlertaId = null;

// =========================================================================
// DADOS E CONFIGURAÇÕES DO CONTROLE (COPA 2027 & BBB)
// =========================================================================
let modoAtual = localStorage.getItem('placar_modo_ativo') || 'copa';
let grupoAtualCopa = localStorage.getItem('copa_grupo_ativo') || 'A';
let itens = [];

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
        { nome: "Refrescagem A", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/960px-Flag_of_FIFA.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20190120205157", conf: "FIFA Play-off" },
        { nome: "Refrescagem B", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/960px-Flag_of_FIFA.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20190120205157", conf: "FIFA Play-off" },
        { nome: "Refrescagem C", foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_FIFA.svg/960px-Flag_of_FIFA.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20190120205157", conf: "FIFA Play-off" }
    ]
};

const DADOS_REPESCAGEM = {
    "mostrar": true,
    "titulo": "PLAYOFFS • REPESCAGEM MUNDIAL",
    "vagas": [
        {
            "nome": "Repescagem A",
            "time1": "Áustria", "flag1": "https://flagcdn.com/w40/at.png",
            "time2": "África do Sul", "flag2": "https://flagcdn.com/w40/za.png"
        },
        {
            "nome": "Repescagem B",
            "time1": "Venezuela", "flag1": "https://flagcdn.com/w40/ve.png",
            "time2": "El Salvador", "flag2": "https://flagcdn.com/w40/sv.png"
        },
        {
            "nome": "Repescagem C",
            "time1": "Haiti", "flag1": "https://flagcdn.com/w40/ht.png",
            "time2": "Gana", "flag2": "https://flagcdn.com/w40/gh.png"
        }
    ]
};
const GRUPOS_LETRAS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

const CONFIG_MODOS = {
    bbb: {
        tema: 'bbb',
        tituloPainel: '🎛️ Controle BBB / Reality',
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
    }
};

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
        subtitulo: "SORTEIO OFICIAL • GRUPO A",
        textoSemPct: "AGUARDANDO",
        btnLista: "GRUPOS",
        grupos: grupos
    };
}

// =========================================================================
// FUNÇÕES DO PAINEL DE CONTROLE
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
    document.getElementById('inp-subtitulo').value = `SORTEIO OFICIAL • GRUPO ${letra}`;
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
    const secGrupos = document.getElementById('secao-grupos-copa');
    const opBbb = document.getElementById('opcoes-bbb-extra');
    const opCopa = document.getElementById('opcoes-copa-extra');
    const secBarra = document.getElementById('secao-barra-inferior');
    const btnAdd = document.getElementById('btn-add-item');
    const secLista = document.getElementById('secao-lista-geral');
    const secAlertas = document.getElementById('secao-alertas');
    const secCabecalho = document.getElementById('secao-cabecalho');

    if (secCabecalho) secCabecalho.style.display = isCopa ? 'none' : 'block';
    if (secGrupos) secGrupos.style.display = isCopa ? 'block' : 'none';
    if (opBbb) opBbb.style.display = isCopa ? 'none' : 'grid';
    if (opCopa) opCopa.style.display = isCopa ? 'block' : 'none';
    if (secBarra) secBarra.style.display = isCopa ? 'none' : 'block';
    if (btnAdd) btnAdd.style.display = isCopa ? 'none' : 'inline-block';
    if (secLista) secLista.style.display = isCopa ? 'none' : 'block';
    if (secAlertas) secAlertas.style.display = isCopa ? 'none' : 'block';
    if (btnSalvar) btnSalvar.style.display = isCopa ? 'none' : 'block';

    if (isCopa) {
        renderizarTabsGrupos();
        const estadoCopa = obterEstadoCopa();
        document.getElementById('sec-participantes-titulo').innerText = `Seleções do Grupo ${grupoAtualCopa}`;
        document.getElementById('inp-titulo').value = estadoCopa.titulo || "COPA DO MUNDO FEMININA 2027";
        document.getElementById('inp-subtitulo').value = `SORTEIO OFICIAL • GRUPO ${grupoAtualCopa}`;
        if (document.getElementById('inp-sem-pct-copa')) {
            document.getElementById('inp-sem-pct-copa').value = estadoCopa.textoSemPct || "AGUARDANDO";
        }
        if (document.getElementById('inp-btn-lista-copa')) {
            document.getElementById('inp-btn-lista-copa').value = estadoCopa.btnLista || "GRUPOS";
        }
        itens = estadoCopa.grupos[grupoAtualCopa] || criarGrupoPadrao(grupoAtualCopa);
        renderizarItensForm();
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
            document.getElementById(`lbl-b${i+1}`).value = barra[i]?.label || "";
            document.getElementById(`val-b${i+1}`).value = barra[i]?.valor || "";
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
        
        // Mapeia todos os países que já foram escolhidos em OUTROS grupos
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
                        <option value="">Selecione a seleção do Pote ${poteNum}</option>
                        ${opcoesPote}
                    </select>
                </div>
            </div>`;
        }).join('');
        return;
    }

    // MODO BBB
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
    if (!document.getElementById('inp-titulo')) return;
    const cfg = CONFIG_MODOS[modoAtual];

    if (modoAtual === 'copa') {
        const estadoCopa = obterEstadoCopa();
        estadoCopa.titulo = document.getElementById('inp-titulo').value;
        estadoCopa.subtitulo = document.getElementById('inp-subtitulo').value;
        if (document.getElementById('inp-sem-pct-copa')) {
            estadoCopa.textoSemPct = document.getElementById('inp-sem-pct-copa').value;
        }
        if (document.getElementById('inp-btn-lista-copa')) {
            estadoCopa.btnLista = document.getElementById('inp-btn-lista-copa').value || "GRUPOS";
        }
        estadoCopa.grupos[grupoAtualCopa] = itens;

        localStorage.setItem('placar_dados_copa_v2', JSON.stringify(estadoCopa));

        const resumoGrupos = [];
        GRUPOS_LETRAS.forEach(letra => {
            (estadoCopa.grupos[letra] || []).forEach(sel => {
                if (sel.nome && sel.nome !== 'A Definir') {
                    resumoGrupos.push({ nome: sel.nome, status: `GRUPO ${letra}` });
                }
            });
        });

        const salvoAtivoAnterior = JSON.parse(localStorage.getItem('placar_universal_ativo') || '{}');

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
            btnLista: estadoCopa.btnLista,
            barra: [],
            itens: itens,
            listaGeral: resumoGrupos,
            alerta: alertaExtra || salvoAtivoAnterior.alerta || null
        };

        localStorage.setItem('placar_universal_ativo', JSON.stringify(payloadCopa));
        return;
    }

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

    salvarDados({
        id: Date.now(),
        texto: textoFinal,
        tema: a.tema,
        foto: fotoAlerta
    });
}

function abrirPlacar() {
    window.open('placar.html', '_blank', 'width=700,height=450');
}

// =========================================================================
// FUNÇÕES DA TELA DO PLACAR
// =========================================================================
function carregarEstado() {
    try {
        const salvo = localStorage.getItem('placar_universal_ativo');
        if (salvo) return JSON.parse(salvo);
    } catch (e) {}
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
        barra: [
            { label: "INFO 1", valor: "-" },
            { label: "INFO 2", valor: "-" },
            { label: "INFO 3", valor: "-" },
            { label: "INFO 4", valor: "-" }
        ],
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
    if (btnCasaEl) btnCasaEl.innerText = dados.btnLista || "LISTA";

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
    const dinBar = document.getElementById('dinamica-bar');
    dinBar.style.display = dados.mostrarDinamica ? 'grid' : 'none';
    const barra = dados.barra || [];
    for (let i = 0; i < 4; i++) {
        document.getElementById(`lbl-bar-${i+1}`).innerText = barra[i]?.label || "";
        document.getElementById(`val-bar-${i+1}`).innerText = barra[i]?.valor || "-";
    }

    const lista = dados.itens || [];
    const container = document.getElementById('paredao-container');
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
}

if (document.getElementById('card-principal')) {
    const btnCasa = document.getElementById('btn-casa');
    const painelCasa = document.getElementById('painel-casa');
    if (btnCasa && painelCasa) {
        btnCasa.addEventListener('click', (e) => {
            e.stopPropagation();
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
                mediaShowcase.classList.add('show');
                break;
            }
        }
    });

    window.addEventListener('storage', renderizar);
    setInterval(renderizar, 500);
    renderizar();
}
const FALLBACK_FOTO = "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png";
let ultimoAlertaId = null;

const estadoPadrao = {
    titulo: "BBB 26 • PROVA BATE-VOLTA",
    subtitulo: "QUEM ESCAPA DO PAREDÃO?",
    mostrarPorcentagem: false,
    textoSemPct: "NA PROVA",
    mostrarDinamica: true,
    lider: "Participante A",
    anjo: "Participante B",
    monstro: "Participante C",
    imune: "Participante D",
    emparedados: [
        { nome: "Brother 1", genero: "O", foto: "", pct: 54.2, indicacao: "Mais Votado Casa", eliminado: false, campeao: false, salvo: false },
        { nome: "Sister 2", genero: "A", foto: "", pct: 38.5, indicacao: "Contragolpe", eliminado: false, campeao: false, salvo: false },
        { nome: "Brother 3", genero: "O", foto: "", pct: 7.3, indicacao: "Big Fone", eliminado: false, campeao: false, salvo: false }
    ],
    casa: [
        { nome: "Brother 1", status: "XEPA" },
        { nome: "Sister 2", status: "VIP" },
        { nome: "Brother 3", status: "XEPA" }
    ],
    alerta: null
};

function carregarEstado() {
    try {
        const salvo = localStorage.getItem('placar_bbb_dados');
        return salvo ? JSON.parse(salvo) : estadoPadrao;
    } catch (e) {
        return estadoPadrao;
    }
}

function renderizar() {
    const dados = carregarEstado();

    document.getElementById('txt-titulo').innerText = dados.titulo || "BBB • PAREDÃO";
    document.getElementById('txt-subtitulo').innerText = dados.subtitulo || "";

    // Dinâmica da semana
    const dinBar = document.getElementById('dinamica-bar');
    dinBar.style.display = dados.mostrarDinamica ? 'grid' : 'none';
    document.getElementById('nome-lider').innerText = dados.lider || "-";
    document.getElementById('nome-anjo').innerText = dados.anjo || "-";
    document.getElementById('nome-monstro').innerText = dados.monstro || "-";
    document.getElementById('nome-imune').innerText = dados.imune || "-";

    // Emparedados / Finalistas / Bate-Volta
    const lista = dados.emparedados || [];
    const container = document.getElementById('paredao-container');

    container.className = 'paredao-grid ' + (
        lista.length === 2 ? 'duplo' :
        lista.length === 4 ? 'quadruplo' : 'triplo'
    );

    const maxPct = Math.max(...lista.map(p => parseFloat(p.pct) || 0));
    const temCampeao = lista.some(p => p.campeao);

    container.innerHTML = lista.map(p => {
        const pctNum = parseFloat(p.pct) || 0;
        const isCampeao = Boolean(p.campeao);
        const isSalvo = Boolean(p.salvo);
        const isMaisVotado = !temCampeao && !isSalvo && dados.mostrarPorcentagem && pctNum > 0 && pctNum === maxPct;
        const fotoUrl = (p.foto && p.foto.trim() !== "") ? p.foto : FALLBACK_FOTO;

        const textoEliminado = (p.genero === 'A') ? 'ELIMINADA' : 'ELIMINADO';
        const textoCampeao = (p.genero === 'A') ? '🏆 CAMPEÃ' : '🏆 CAMPEÃO';

        let tagStatusHtml = '';
        if (isCampeao) {
            tagStatusHtml = `<span class="tag-campeao">${textoCampeao}</span>`;
        } else if (isSalvo) {
            tagStatusHtml = `<span class="tag-salvo">🍀 ESCAPOU</span>`;
        } else if (p.eliminado) {
            tagStatusHtml = `<span class="tag-eliminado">${textoEliminado}</span>`;
        }

        const labelSemPct = isSalvo ? "SALVO DO PAREDÃO" : (dados.textoSemPct || "").trim();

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
                <span class="badge-indicacao">${p.indicacao || 'Emparedado'}</span>
                <div class="foto-wrapper">
                    <img src="${fotoUrl}" class="foto-participante" onerror="this.src='${FALLBACK_FOTO}'">
                    ${tagStatusHtml}
                </div>
                <span class="nome-participante">${p.nome || 'Participante'}</span>
                ${rodapeCardHtml}
            </div>
        `;
    }).join('');

    // Lista da Casa
    const listaCasaEl = document.getElementById('lista-casa');
    listaCasaEl.innerHTML = (dados.casa || []).map(b => {
        const isElim = b.status === 'ELIMINADO' || b.status === 'ELIMINADA';
        const tagClass = b.status === 'VIP' ? 'tag-vip' : (isElim ? 'tag-elim' : 'tag-xepa');
        return `
            <div class="chip-brother ${isElim ? 'fora' : ''}">
                <span>${b.nome}</span>
                <span class="chip-tag ${tagClass}">${b.status}</span>
            </div>
        `;
    }).join('');

    // Checar disparo de alerta vindo do painel de controle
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

// Botão expandir painel da casa
const btnCasa = document.getElementById('btn-casa');
const painelCasa = document.getElementById('painel-casa');
btnCasa.addEventListener('click', (e) => {
    e.stopPropagation();
    painelCasa.classList.toggle('aberto');
    btnCasa.classList.toggle('ativa');
});

// Colar imagem (Print) direto na tela do placar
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
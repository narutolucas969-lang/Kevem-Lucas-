// =========================================================
// UTILITÁRIO: TOAST (aviso flutuante)
// =========================================================
function mostrarToast(mensagem) {
    const toast = document.getElementById('toast-global');
    toast.textContent = mensagem;
    toast.classList.add('ativo');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.remove('ativo');
    }, 2500);
}


// =========================================================
// 1) EXERCÍCIOS DE FIXAÇÃO
// =========================================================
const secaoExercicios = document.getElementById('exercicios');

function validarAcesso() {
    const idade = parseInt(document.getElementById('idade').value, 10);
    const autorizacao = document.getElementById('autorizacao').checked;
    const resultado = document.getElementById('resultado1');

    if (isNaN(idade)) {
        resultado.textContent = '⚠️ Informe a idade.';
        resultado.style.color = '#e67e22';
        return;
    }

    if (idade >= 18 || autorizacao) {
        resultado.textContent = '✅ Acesso liberado.';
        resultado.style.color = '#1abc9c';
    } else {
        resultado.textContent = '⛔ Acesso negado.';
        resultado.style.color = '#e74c3c';
    }
}

function calcularDesconto() {
    const valor = parseFloat(document.getElementById('valorCompra').value);
    const resultado = document.getElementById('resultado2');

    if (isNaN(valor) || valor < 0) {
        resultado.textContent = '⚠️ Informe um valor válido.';
        resultado.style.color = '#e67e22';
        return;
    }

    let desconto = 0;
    if (valor > 500) desconto = 0.20;
    else if (valor > 200) desconto = 0.10;
    else if (valor > 100) desconto = 0.05;

    const final = valor * (1 - desconto);
    resultado.textContent = `💰 Desconto de ${(desconto * 100).toFixed(0)}% → Total: R$ ${final.toFixed(2)}`;
    resultado.style.color = '#2980b9';
}

function calcularMedia() {
    const n1 = parseFloat(document.getElementById('nota1').value);
    const n2 = parseFloat(document.getElementById('nota2').value);
    const n3 = parseFloat(document.getElementById('nota3').value);
    const resultado = document.getElementById('resultado3');

    if ([n1, n2, n3].some((n) => isNaN(n) || n < 0 || n > 10)) {
        resultado.textContent = '⚠️ Notas devem estar entre 0 e 10.';
        resultado.style.color = '#e67e22';
        return;
    }

    const media = (n1 + n2 + n3) / 3;
    let status, cor;

    if (media >= 7) { status = 'Aprovado ✅'; cor = '#27ae60'; }
    else if (media >= 5) { status = 'Recuperação 🔄'; cor = '#e67e22'; }
    else { status = 'Reprovado ❌'; cor = '#e74c3c'; }

    resultado.textContent = `Média: ${media.toFixed(2)} — ${status}`;
    resultado.style.color = cor;
}

function verificarTema() {
    const hora = parseInt(document.getElementById('horaAtual').value, 10);
    const resultado = document.getElementById('resultado4');

    if (isNaN(hora) || hora < 0 || hora > 23) {
        resultado.textContent = '⚠️ Hora inválida (0 a 23).';
        resultado.style.color = '#e67e22';
        return;
    }

    secaoExercicios.classList.remove('bg-claro', 'bg-laranja', 'bg-escuro');

    if (hora < 6) {
        secaoExercicios.classList.add('bg-escuro');
        resultado.textContent = '🌙 Madrugada — Tema escuro ativado.';
    } else if (hora < 12) {
        secaoExercicios.classList.add('bg-claro');
        resultado.textContent = '☀️ Manhã — Tema claro ativado.';
    } else if (hora < 18) {
        secaoExercicios.classList.add('bg-laranja');
        resultado.textContent = '🌅 Tarde — Tema laranja ativado.';
    } else {
        secaoExercicios.classList.add('bg-escuro');
        resultado.textContent = '🌙 Noite — Tema escuro ativado.';
    }
    resultado.style.color = 'inherit';
}


// =========================================================
// 2) LOL NEWS — JS adicionado
// =========================================================
const inputBuscaLol = document.getElementById('busca-lol');
const cardsLol = document.querySelectorAll('#grid-lol .card');
const filtrosLol = document.querySelectorAll('.filtro-lol');
let categoriaAtualLol = 'todas';

function aplicarFiltroLol() {
    const termo = inputBuscaLol.value.trim().toLowerCase();

    cardsLol.forEach((card) => {
        const titulo = card.dataset.titulo.toLowerCase();
        const texto = card.querySelector('p').textContent.toLowerCase();
        const cat = card.dataset.cat;

        const bateCategoria = categoriaAtualLol === 'todas' || cat === categoriaAtualLol;
        const bateBusca = titulo.includes(termo) || texto.includes(termo);

        if (bateCategoria && bateBusca) {
            card.classList.remove('oculto');
        } else {
            card.classList.add('oculto');
        }
    });
}

inputBuscaLol.addEventListener('input', aplicarFiltroLol);

filtrosLol.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        filtrosLol.forEach((l) => l.classList.remove('ativo-lol'));
        link.classList.add('ativo-lol');
        categoriaAtualLol = link.dataset.cat;
        aplicarFiltroLol();
    });
});

// Clicar em um card do LoL mostra um toast com o título
cardsLol.forEach((card) => {
    card.addEventListener('click', () => {
        mostrarToast(`📰 Lendo: ${card.dataset.titulo}`);
    });
});

// Clicar em "Mais Lidas" mostra toast
document.querySelectorAll('#lista-mais-lidas a').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarToast(`🔥 Mais lida: ${link.textContent}`);
    });
});


// =========================================================
// 3) ANALYTICS PREMIUM — JS adicionado
// =========================================================
const menuAnalytics = document.querySelectorAll('#menu-analytics a');
const crumbAtual = document.getElementById('crumb-atual');
const tituloAnalytics = document.getElementById('titulo-analytics');
const subtituloAnalytics = document.getElementById('subtitulo-analytics');
const tituloGrafico = document.getElementById('titulo-grafico');
const graficoBarras = document.getElementById('grafico-barras');

const valSessoes = document.getElementById('val-sessoes');
const valVisualizou = document.getElementById('val-visualizou');
const valCarrinho = document.getElementById('val-carrinho');
const valTransacoes = document.getElementById('val-transacoes');

const barSessoes = document.getElementById('bar-sessoes');
const barVisualizou = document.getElementById('bar-visualizou');
const barCarrinho = document.getElementById('bar-carrinho');
const barTransacoes = document.getElementById('bar-transacoes');

// Dados diferentes para cada aba do menu lateral
const dadosAnalytics = {
    realtime: {
        crumb: 'Tempo Real',
        titulo: 'Monitoramento em Tempo Real',
        subtitulo: 'Usuários ativos agora mesmo navegando pelas páginas.',
        grafico: 'Atividade nos Últimos 60 Minutos',
        cards: { s: 128, v: 74, c: 22, t: 5 },
        barras: [
            { label: 'Ativos', valor: 128, alt: 85 },
            { label: 'Lendo', valor: 74, alt: 50 },
            { label: 'Clicando', valor: 22, alt: 18 },
            { label: 'Comprando', valor: 5, alt: 6 }
        ]
    },
    publico: {
        crumb: 'Público',
        titulo: 'Análise de Público',
        subtitulo: 'Perfil demográfico e dispositivos dos visitantes.',
        grafico: 'Distribuição por Faixa Etária',
        cards: { s: 840, v: 510, c: 160, t: 18 },
        barras: [
            { label: '18-24', valor: 320, alt: 80 },
            { label: '25-34', valor: 410, alt: 90 },
            { label: '35-44', valor: 180, alt: 45 },
            { label: '45+', valor: 90, alt: 22 }
        ]
    },
    aquisicao: {
        crumb: 'Aquisição',
        titulo: 'Canais de Aquisição',
        subtitulo: 'De onde os usuários estão chegando até o site.',
        grafico: 'Origem do Tráfego',
        cards: { s: 1020, v: 580, c: 145, t: 26 },
        barras: [
            { label: 'Orgânico', valor: 420, alt: 75 },
            { label: 'Direto', valor: 280, alt: 50 },
            { label: 'Social', valor: 190, alt: 35 },
            { label: 'Pago', valor: 130, alt: 24 }
        ]
    },
    comportamento: {
        crumb: 'Comportamento',
        titulo: 'Análise de Comportamento de Compra',
        subtitulo: 'Acompanhe o funil de vendas e as interações dos usuários em tempo real.',
        grafico: 'Funil de Conversão',
        cards: { s: 945, v: 496, c: 134, t: 2 },
        barras: [
            { label: 'Sessões', valor: 945, alt: 85 },
            { label: 'Visualizou', valor: 496, alt: 45 },
            { label: 'Carrinho', valor: 134, alt: 15 },
            { label: 'Checkout', valor: 41, alt: 5 },
            { label: 'Compra', valor: 2, alt: 2 }
        ]
    },
    conversoes: {
        crumb: 'Conversões',
        titulo: 'Taxas de Conversão',
        subtitulo: 'Receita gerada e pedidos finalizados no período.',
        grafico: 'Conversões por Etapa',
        cards: { s: 880, v: 470, c: 190, t: 42 },
        barras: [
            { label: 'Leads', valor: 880, alt: 85 },
            { label: 'Oportun.', valor: 470, alt: 48 },
            { label: 'Carrinho', valor: 190, alt: 20 },
            { label: 'Vendas', valor: 42, alt: 8 }
        ]
    }
};

function atualizarBarras(lista) {
    graficoBarras.innerHTML = '';
    lista.forEach((item) => {
        const col = document.createElement('div');
        col.classList.add('coluna');
        col.innerHTML = `
            <span class="barra-valor">${item.valor}</span>
            <div class="barra" style="height: ${item.alt}%;"></div>
            <span class="barra-label">${item.label}</span>
        `;
        graficoBarras.appendChild(col);
    });
}

function carregarAbaAnalytics(chave) {
    const d = dadosAnalytics[chave];
    if (!d) return;

    crumbAtual.textContent = d.crumb;
    tituloAnalytics.textContent = d.titulo;
    subtituloAnalytics.textContent = d.subtitulo;
    tituloGrafico.textContent = d.grafico;

    valSessoes.textContent = d.cards.s;
    valVisualizou.textContent = d.cards.v;
    valCarrinho.textContent = d.cards.c;
    valTransacoes.textContent = d.cards.t;

    // Atualiza as barras de progresso dos cards proporcionalmente
    const maxCard = Math.max(d.cards.s, 1);
    barSessoes.style.width = '85%';
    barVisualizou.style.width = `${Math.round((d.cards.v / maxCard) * 85)}%`;
    barCarrinho.style.width = `${Math.round((d.cards.c / maxCard) * 85)}%`;
    barTransacoes.style.width = `${Math.max(2, Math.round((d.cards.t / maxCard) * 85))}%`;

    atualizarBarras(d.barras);
}

menuAnalytics.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        menuAnalytics.forEach((l) => l.classList.remove('ativo'));
        link.classList.add('ativo');
        carregarAbaAnalytics(link.dataset.view);
        mostrarToast(`📊 Aba alterada: ${dadosAnalytics[link.dataset.view].crumb}`);
    });
});

// Botão Exportar Relatório (baixa um CSV real)
document.getElementById('btn-exportar').addEventListener('click', () => {
    const linhas = [
        'Metrica,Valor',
        `Sessoes,${valSessoes.textContent}`,
        `Visualizou Produto,${valVisualizou.textContent}`,
        `Add. Carrinho,${valCarrinho.textContent}`,
        `Transacoes,${valTransacoes.textContent}`
    ];
    const csv = linhas.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-analytics.csv';
    a.click();
    URL.revokeObjectURL(url);

    mostrarToast('✅ Relatório CSV exportado com sucesso!');
});

document.getElementById('btn-sino').addEventListener('click', (e) => {
    e.preventDefault();
    mostrarToast('🔔 3 novas notificações de vendas!');
});

document.getElementById('btn-config').addEventListener('click', (e) => {
    e.preventDefault();
    mostrarToast('⚙️ Configurações do painel abertas.');
});
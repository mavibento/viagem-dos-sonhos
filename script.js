// Menu Hambúrguer Mobile
const hamburguer = document.getElementById('hamburguer');
const navLinks = document.getElementById('navLinks');

if (hamburguer && navLinks) {
    hamburguer.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Dark Mode com troca dinâmica de ícone e memória no navegador
const darkModeToggle = document.getElementById('darkModeToggle');

if (darkModeToggle) {
    if (localStorage.getItem('temaViagem') === 'dark') {
        document.body.classList.add('dark');
        darkModeToggle.textContent = '☀️';
    }

    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('temaViagem', isDark ? 'dark' : 'light');
    });
}

// Simulador de Orçamento integrado ao MySQL
const destinoSelect = document.getElementById('destinoSelect');
const diasInput = document.getElementById('diasInput');
const pessoasInput = document.getElementById('pessoasInput');
const btnCalcular = document.getElementById('btnCalcular');
const resultadoOrcamento = document.getElementById('resultadoOrcamento');

async function calcularViagem(salvarNoBanco = false) {
    const diaria = Number(destinoSelect.value);
    const textoCompleto = destinoSelect.options[destinoSelect.selectedIndex].text;
    const destinoNome = textoCompleto.substring(0, textoCompleto.indexOf(' ('));
    const dias = Math.max(1, Number(diasInput.value));
    const viajantes = Math.max(1, Number(pessoasInput.value));
    const valor_total = diaria * dias * viajantes;

    const totalFormatado = valor_total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    resultadoOrcamento.innerHTML = `Total estimado: <strong>${totalFormatado}</strong> (${dias} dia(s) para ${viajantes} viajante(s))`;

    if (salvarNoBanco) {
        try {
            const resposta = await fetch('/api/orcamentos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ destino: destinoNome, dias, viajantes, valor_total })
            });

            if (resposta.ok) {
                console.log('Orçamento salvo no MySQL!');
            }
        } catch (erro) {
            console.log('Modo estático sem backend.');
        }
    }
}

if (btnCalcular) {
    btnCalcular.addEventListener('click', () => calcularViagem(true));
}

function selecionarPacote(tipo) {
    if (tipo === 'praia') destinoSelect.value = '500';
    if (tipo === 'montanhas') destinoSelect.value = '640';
    if (tipo === 'cidade') destinoSelect.value = '980';

    calcularViagem(false);
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
}
btnCalcular.addEventListener('click', () => calcularViagem(true));

function selecionarPacote(tipo) {
    if (tipo === 'praia') destinoSelect.value = '500';
    if (tipo === 'montanhas') destinoSelect.value = '640';
    if (tipo === 'cidade') destinoSelect.value = '980';

    calcularViagem(false);
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
}

// Formulário de Contato integrado ao MySQL
const formContato = document.getElementById('formContato');

if (formContato) {
    formContato.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = e.target.querySelector('input[type="text"]').value;
        const email = e.target.querySelector('input[type="email"]').value;
        const mensagem = e.target.querySelector('textarea').value;

        try {
            const resposta = await fetch('/api/contatos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, mensagem })
            });

            if (resposta.ok) {
                alert('Solicitação salva no banco de dados com sucesso! Um consultor entrará em contato.');
                e.target.reset();
                return;
            }
        } catch (erro) {
            // Fallback para versão estática online
        }

        alert('Solicitação enviada! (Inicie o servidor Node.js localmente para gravar no MySQL).');
        e.target.reset();
    });
}

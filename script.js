// 1. Configuração do Cliente Supabase
// Substitua com as suas credenciais do projeto Supabase
const SUPABASE_URL = 'https://vymmzhklrnnkcgbgjhpf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bW16aGtscm5ua2NnYmdqaHBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwOTUwOTEsImV4cCI6MjA3MjY3MTA5MX0.HyMjKPn00GDKNBB26DvpBB_0-6vT-9hPvuNg1fT9Fho';

// CORREÇÃO 1: Renomeamos a variável para evitar conflito
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 2. Referências aos Elementos HTML
const listaCooperativasEl = document.getElementById('listaCooperativas');
const mensagemStatusEl = document.getElementById('mensagemStatus');
const tituloDataEl = document.getElementById('tituloData');
const btnHoje = document.getElementById('btnHoje');
const btnOntem = document.getElementById('btnOntem');
const seletorData = document.getElementById('seletorData');

// 3. Função principal para buscar e exibir dados
async function buscarRegistros(data) {
    // Formata a data para o padrão YYYY-MM-DD
    const dataFormatada = data.toISOString().split('T')[0];
    
    // Atualiza a interface
    listaCooperativasEl.innerHTML = ''; // Limpa a lista antiga
    mensagemStatusEl.textContent = 'Buscando dados...';
    tituloDataEl.textContent = `Exibindo registros para: ${data.toLocaleDateString('pt-BR')}`;

    // CORREÇÃO 2: Usamos o novo nome da variável aqui
    const { data: registros, error } = await supabaseClient
        .from('registros_diarios') // Nome da sua tabela
        .select('nome_cooperativa, quantidade_carros') // Seleciona as colunas que queremos
        .eq('data', dataFormatada); // Filtra pela data

    if (error) {
        console.error('Erro ao buscar dados:', error);
        mensagemStatusEl.textContent = 'Ocorreu um erro ao buscar os dados.';
        return;
    }

    if (registros.length === 0) {
        mensagemStatusEl.textContent = 'Nenhum registro encontrado para esta data.';
    } else {
        mensagemStatusEl.textContent = ''; // Limpa a mensagem de status
        // Exibe os dados na lista
        registros.forEach(registro => {
            const li = document.createElement('li');
            li.innerHTML = `${registro.nome_cooperativa} <span>${registro.quantidade_carros} carros</span>`;
            listaCooperativasEl.appendChild(li);
        });
    }
}

// 4. Adicionar Eventos aos Botões e Seletor

// Botão "Hoje"
btnHoje.addEventListener('click', () => {
    const hoje = new Date();
    buscarRegistros(hoje);
});

// Botão "Ontem"
btnOntem.addEventListener('click', () => {
    const ontem = new Date();
    ontem.setDate(ontem.getDate() - 1);
    buscarRegistros(ontem);
});

// Seletor de Data
seletorData.addEventListener('change', () => {
    if (seletorData.value) {
        // O valor vem como 'YYYY-MM-DD', precisamos ajustar para o fuso horário correto
        const dataSelecionada = new Date(seletorData.value + 'T00:00:00');
        buscarRegistros(dataSelecionada);
    }
});


// 5. Função Inicial
// Para carregar os dados de hoje assim que a página for aberta
function iniciar() {
    const hoje = new Date();
    // Define o valor do input date para hoje
    seletorData.value = hoje.toISOString().split('T')[0];
    buscarRegistros(hoje);
}

// Inicia o processo quando a página é carregada
iniciar();

// CORREÇÃO 3: O "}" extra no final foi removido.
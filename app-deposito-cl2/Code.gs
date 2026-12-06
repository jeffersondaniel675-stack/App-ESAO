/**
 * Controle do Depósito de Classe II – servidor (Google Apps Script + Google Planilhas).
 *
 * A planilha é o banco de dados: uma aba por tabela, com cabeçalho na linha 1.
 * O sistema roda na conta de quem implanta ("Executar como: Eu"). Quem usa entra
 * com o e-mail cadastrado e um código de 6 números enviado por e-mail.
 *
 * As regras do depósito (código de cores, etapas dos 5 processos, PEPS, prazos)
 * ficam na página (Index.html). Aqui só se lê, grava e confere permissão e versão.
 */

// ---------------------------------------------------------------- tabelas
const TABELAS_ = {
  Config: ['chave', 'valor'],
  Usuarios: ['id', 'email', 'nome', 'perfil', 'ativo', 'v'],
  Sessoes: ['token', 'email', 'criada', 'expira', 'aparelho'],
  Depositos: ['id', 'nome', 'descricao', 'contas', 'ordem', 'v'],
  Itens: ['id', 'nome', 'nee', 'conta', 'unidade', 'tipo', 'deposito', 'controlado', 'altoValor', 'nivelMin', 'nivelOper', 'valorUnit', 'obs', 'v'],
  Lotes: ['id', 'item', 'qtd', 'estado', 'deposito', 'endereco', 'entrada', 'proc', 'doc', 'classe', 'obs', 'atualizado', 'series', 'v'],
  Movimentos: ['id', 'd', 'tipo', 'lote', 'item', 'qtd', 'de', 'para', 'proc', 'por', 'obs'],
  Processos: ['id', 'tipo', 'numero', 'diex', 'om', 'data', 'prazoTRD', 'responsavel', 'situacao', 'ramos', 'feitas', 'docs', 'itens', 'obs', 'criado', 'atualizado', 'v'],
  Inventarios: ['id', 'nome', 'tipo', 'depositos', 'filtro', 'data', 'responsavel', 'situacao', 'linhas', 'resultado', 'obs', 'criado', 'concluido', 'v'],
  Pendencias: ['id', 'frente', 'titulo', 'local', 'responsavel', 'prazo', 'situacao', 'prioridade', 'custo', 'obs', 'atualizado', 'v']
};
// colunas guardadas como JSON (listas e objetos)
const JSON_ = { Processos: ['ramos', 'feitas', 'docs', 'itens'], Lotes: ['series'], Inventarios: ['linhas', 'resultado'] };
// tabelas que só o administrador altera
const SO_ADMIN_ = ['Config', 'Usuarios', 'Depositos'];
// tabelas que a página pode gravar
const GRAVAVEIS_ = ['Config', 'Usuarios', 'Depositos', 'Itens', 'Lotes', 'Movimentos', 'Processos', 'Inventarios', 'Pendencias'];
const PERFIS_ = ['admin', 'chefia', 'carteira', 'deposito', 'consulta'];

const DEPOSITOS_INICIAIS_ = [
  { id: 'd1', nome: 'Depósito 1 – Fardamento', descricao: 'Armazém principal', contas: '', ordem: 1 },
  { id: 'd2', nome: 'Depósito 2 – Equipamento', descricao: '', contas: '', ordem: 2 },
  { id: 'd3', nome: 'Depósito 3 – Cama e banho / recebimento (TRP)', descricao: 'Material em TRP fica aqui até o TRD', contas: '', ordem: 3 },
  { id: 'exp', nome: 'Expedição', descricao: 'Material separado aguardando entrega', contas: '', ordem: 9 }
];
const CONFIG_INICIAL_ = { nome: 'Depósito de Classe II', om: '11º Depósito de Suprimento', diasAlertaTRP: '30', diasAlertaSeparado: '15', feriados: '', turnoInicio: '10', turnoFim: '3', capRecebDia: '2' };

// frentes que faltam para concluir o PECAM (contadas pelo ex-chefe da Cl II); confirmar e ajustar na aba Instalações
const PENDENCIAS_INICIAIS_ = [
  ['Docas', 'Levantar o fluxo de viaturas (recebimento e expedição por dia, pico, tipo de caminhão) para dimensionar docas e nivelador', 'alta'],
  ['Docas', 'Definir área de recebimento e conferência coberta junto à doca (área média de viatura × recebimentos no pico)', 'alta'],
  ['Combate a incêndio', 'Classificar a carga de incêndio dos depósitos (NT 02 CBMDF) e levantar as medidas exigidas (NT 01 CBMDF)', 'alta'],
  ['Combate a incêndio', 'Projeto e aprovação no CBMDF; enquanto isso, extintores, sinalização, iluminação de emergência e brigada', 'alta'],
  ['Material controlado', 'Concluir a área de material controlado (gaiola com chave, controle de acesso, registro por nº de série)', 'alta'],
  ['Monitoramento e segurança', 'Levantar câmeras, gravador e rede do armazém principal; planejar extensão aos outros depósitos e ao perímetro do D Sup', 'media'],
  ['Pombos', 'Fechar vãos de telhado e beirais com tela; espículas nos pousos; retirar ninhos; limpeza com EPI (máscara PFF2 e luvas)', 'alta'],
  ['Equipamentos de unitização', 'Inventariar unitizadora, balança de piso e arqueadora; limpar, revisar, pôr em carga e treinar operadores', 'media'],
  ['Armazenagem do têxtil', 'Paletes afastados da parede, umidade abaixo de 60% (medir com termo-higrômetro), ventilação e controle de pragas', 'media'],
  ['Endereçamento', 'Endereçar ruas, estantes e posições e registrar o endereço de cada lote no sistema', 'media'],
  ['WMS', 'Decidir sobre o WMS contratado: comparar com o controle físico do SIGELOG e com o volume real antes de reincorporar', 'media']
];

// ---------------------------------------------------------------- página
// distintivo do 11º D Sup no ícone da aba (o mesmo do Sistema da 1ª Cia)
const ICONE_PADRAO_ = 'https://raw.githubusercontent.com/jeffersondaniel675-stack/App-ESAO/refs/heads/claude/intendencia-project-structure-6k8o25/app-companhia/icone-192.png';
function doGet() {
  var titulo = 'Gestão da Classe II';
  try { const c = configMap_(); if (c.nome) titulo = c.nome; } catch (e) { }
  var saida = HtmlService.createHtmlOutputFromFile('Index');
  try { saida.setFaviconUrl(ICONE_PADRAO_); } catch (e) { }
  return saida
    .setTitle(titulo)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .addMetaTag('mobile-web-app-capable', 'yes')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Depósito Cl II').addItem('Configurar / atualizar planilha', 'setup').addToUi();
}

/** Cria as abas que faltam, os depósitos iniciais e o primeiro administrador (você). Rode uma vez pelo editor. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('PLANILHA_ID', ss.getId());
  Object.keys(TABELAS_).forEach(function (nome) {
    let sh = ss.getSheetByName(nome);
    if (!sh) sh = ss.insertSheet(nome);
    const cab = TABELAS_[nome];
    const atual = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    const faltam = cab.filter(function (c) { return atual.indexOf(c) < 0; });
    if (!atual.filter(String).length) sh.getRange(1, 1, 1, cab.length).setValues([cab]);
    else if (faltam.length) sh.getRange(1, atual.length + 1, 1, faltam.length).setValues([faltam]);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
  });
  const cfg = configMap_();
  const novos = Object.keys(CONFIG_INICIAL_).filter(function (k) { return !(k in cfg); }).map(function (k) { return { chave: k, valor: CONFIG_INICIAL_[k] }; });
  if (novos.length) gravar_('Config', novos, []);
  if (!lerTabela_('Depositos').length) gravar_('Depositos', DEPOSITOS_INICIAIS_.map(function (d) { d.v = 1; return d; }), []);
  if (!lerTabela_('Pendencias').length) gravar_('Pendencias', PENDENCIAS_INICIAIS_.map(function (x, i) {
    return { id: 'pd' + (i + 1), frente: x[0], titulo: x[1], local: '', responsavel: '', prazo: '', situacao: 'afazer', prioridade: x[2], custo: '', obs: '', atualizado: '', v: 1 };
  }), []);
  const dono = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (dono && !lerTabela_('Usuarios').some(function (u) { return String(u.email).toLowerCase() === dono; }))
    gravar_('Usuarios', [{ id: 'u' + Date.now().toString(36), email: dono, nome: 'Administrador', perfil: 'admin', ativo: true, v: 1 }], []);
  return 'Planilha pronta.';
}

// ---------------------------------------------------------------- leitura e gravação
function planilha_() {
  const id = PropertiesService.getScriptProperties().getProperty('PLANILHA_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}
function aba_(nome) {
  const sh = planilha_().getSheetByName(nome);
  if (!sh) throw new Error('Aba "' + nome + '" não existe. Rode setup() no editor do Apps Script.');
  return sh;
}
function chave_(nome) { return nome === 'Config' ? 'chave' : (nome === 'Sessoes' ? 'token' : 'id'); }

/** Lê uma aba inteira como lista de objetos. */
function lerTabela_(nome) {
  const sh = aba_(nome);
  const n = sh.getLastRow();
  if (n < 2) return [];
  const vals = sh.getRange(1, 1, n, sh.getLastColumn()).getValues();
  const cab = vals[0], js = JSON_[nome] || [];
  return vals.slice(1).filter(function (r) { return r.join('') !== ''; }).map(function (r) {
    const o = {};
    cab.forEach(function (c, i) {
      if (!c) return;
      let x = r[i];
      if (x instanceof Date) x = Utilities.formatDate(x, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      if (js.indexOf(c) >= 0) { try { x = x === '' ? null : JSON.parse(x); } catch (e) { x = null; } }
      o[c] = x;
    });
    return o;
  });
}

/**
 * Grava registros (inclui ou substitui pela chave) e apaga os da lista.
 * Só acrescenta no fim quando todos são novos e nada é apagado (caso comum de Movimentos).
 */
function gravar_(nome, ups, rms) {
  const sh = aba_(nome), cab = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const k = chave_(nome), ik = cab.indexOf(k), js = JSON_[nome] || [];
  const linha = function (o) {
    return cab.map(function (c) {
      const x = o[c];
      if (x === undefined || x === null) return '';
      if (js.indexOf(c) >= 0) {
        const t = JSON.stringify(x);
        if (t.length > 49000) throw new Error('Registro grande demais para uma célula da planilha (' + nome + '.' + c + '). Divida em partes menores (por exemplo, um inventário por depósito).');
        return t;
      }
      if (typeof x === 'string' && /^[=+@]/.test(x)) return "'" + x; // não deixa texto virar fórmula
      return x;
    });
  };
  const n = sh.getLastRow();
  const atuais = n > 1 ? sh.getRange(2, 1, n - 1, cab.length).getValues() : [];
  const pos = {};
  atuais.forEach(function (r, i) { pos[String(r[ik])] = i; });
  const novos = (ups || []).filter(function (o) { return !(String(o[k]) in pos); });
  // formato texto: assim "2026-03-01" continua texto e não vira data da planilha
  if (!(rms || []).length && novos.length === (ups || []).length) {
    if (novos.length) sh.getRange(n + 1, 1, novos.length, cab.length).setNumberFormat('@').setValues(novos.map(linha));
    return;
  }
  (ups || []).forEach(function (o) {
    const i = pos[String(o[k])];
    if (i === undefined) { pos[String(o[k])] = atuais.length; atuais.push(linha(o)); }
    else atuais[i] = linha(o);
  });
  const fora = {};
  (rms || []).forEach(function (id) { fora[String(id)] = 1; });
  const final = atuais.filter(function (r) { return !fora[String(r[ik])]; });
  if (n > 1) sh.getRange(2, 1, n - 1, cab.length).clearContent();
  if (final.length) sh.getRange(2, 1, final.length, cab.length).setNumberFormat('@').setValues(final);
}

function configMap_() {
  const m = {};
  lerTabela_('Config').forEach(function (r) { m[r.chave] = String(r.valor); });
  return m;
}

// ---------------------------------------------------------------- entrada: e-mail + código
let USUARIO_ATUAL_ = '';
const DIAS_SESSAO_ = 30;
const hash_ = function (t) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(t)).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join(''); };
const agora_ = function () { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm'); };
const expiraEm_ = function (dias) { return Utilities.formatDate(new Date(Date.now() + dias * 864e5), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm'); };
const emailOk_ = function (e) { e = String(e || '').trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new Error('E-mail inválido.'); return e; };
function usuarioPorEmail_(email) {
  return lerTabela_('Usuarios').filter(function (u) { return String(u.email).toLowerCase() === email && String(u.ativo).toUpperCase() !== 'FALSE'; })[0];
}

/** Manda o código de entrada (no máximo um por minuto; pedir de novo em 10 min manda o mesmo código). */
function enviarCodigo(email) {
  email = emailOk_(email);
  if (!usuarioPorEmail_(email)) return { situacao: 'nao-cadastrado' };
  const cache = CacheService.getScriptCache();
  if (cache.get('env:' + email)) return { situacao: 'aguarde' };
  const ant = JSON.parse(cache.get('cod:' + email) || 'null');
  const codigo = ant && ant.c ? ant.c : String(Math.floor(100000 + Math.random() * 900000));
  cache.put('cod:' + email, JSON.stringify({ h: hash_(email + codigo), n: ant ? ant.n : 0, c: codigo }), 600);
  cache.put('env:' + email, '1', 60);
  const nome = configMap_().nome || 'Depósito de Classe II';
  const link = ScriptApp.getService().getUrl() + '?entrar=' + encodeURIComponent(email) + '&codigo=' + codigo;
  MailApp.sendEmail({
    to: email, subject: 'Código de acesso: ' + codigo + ' – ' + nome,
    body: 'Seu código para entrar no ' + nome + ' é ' + codigo + '.\n\nOu abra este link:\n' + link + '\n\nVale por 10 minutos. Se não foi você que pediu, ignore este e-mail.'
  });
  return { situacao: 'enviado' };
}

/** Confere o código e abre uma sessão de 30 dias. Cinco erros invalidam o código. */
function entrarComCodigo(email, codigo, aparelho) {
  email = emailOk_(email);
  const cache = CacheService.getScriptCache(), c = JSON.parse(cache.get('cod:' + email) || 'null');
  if (!c) throw new Error('Código vencido. Peça outro.');
  if (c.h !== hash_(email + String(codigo || '').trim())) {
    c.n++;
    if (c.n >= 5) { cache.remove('cod:' + email); throw new Error('Código errado 5 vezes. Peça outro.'); }
    cache.put('cod:' + email, JSON.stringify(c), 600);
    throw new Error('Código errado. Confira e tente de novo.');
  }
  cache.remove('cod:' + email);
  const token = Utilities.getUuid() + Utilities.getUuid();
  gravar_('Sessoes', [{ token: hash_(token), email: email, criada: agora_(), expira: expiraEm_(DIAS_SESSAO_), aparelho: String(aparelho || '').slice(0, 120) }], []);
  return { token: token, email: email };
}

/** E-mail da sessão válida (cache de 6 h). A sessão se renova com o uso. */
function sessao_(token) {
  if (!token) return '';
  const h = hash_(token), cache = CacheService.getScriptCache(), c = cache.get('ses:' + h);
  if (c) return c;
  const s = lerTabela_('Sessoes').filter(function (x) { return x.token === h; })[0];
  if (!s || s.expira < agora_()) return '';
  if (s.expira < expiraEm_(DIAS_SESSAO_ - 1)) gravar_('Sessoes', [{ token: h, email: s.email, criada: s.criada, expira: expiraEm_(DIAS_SESSAO_), aparelho: s.aparelho }], []);
  cache.put('ses:' + h, s.email, 21600);
  return s.email;
}

function sair(token) {
  const h = hash_(token);
  CacheService.getScriptCache().remove('ses:' + h);
  gravar_('Sessoes', [], [h]);
  return true;
}

// ---------------------------------------------------------------- funções da página (depois de entrar)
const API_ = { bootstrap: bootstrap, salvar: salvar };

/** Porta única: confere a sessão e chama a função em nome de quem entrou. */
function chamar(token, fn, args) {
  if (!Object.prototype.hasOwnProperty.call(API_, fn)) throw new Error('Função desconhecida: ' + fn);
  const email = sessao_(token);
  if (!email) throw new Error('SESSAO_EXPIRADA');
  if (!usuarioPorEmail_(email)) throw new Error('SESSAO_EXPIRADA');
  USUARIO_ATUAL_ = email;
  try { return API_[fn].apply(null, args || []); } finally { USUARIO_ATUAL_ = ''; }
}

function usuarioAtual_() {
  const u = usuarioPorEmail_(USUARIO_ATUAL_);
  if (!u) throw new Error('SESSAO_EXPIRADA');
  return u;
}

/** Tudo o que a página precisa ao abrir. */
function bootstrap() {
  const u = usuarioAtual_();
  const dados = {};
  ['Depositos', 'Itens', 'Lotes', 'Processos', 'Movimentos', 'Inventarios', 'Pendencias'].forEach(function (t) { dados[t] = lerTabela_(t); });
  dados.Config = lerTabela_('Config');
  dados.Usuarios = lerTabela_('Usuarios').map(function (x) {
    return u.perfil === 'admin' ? x : { id: x.id, nome: x.nome, perfil: x.perfil, ativo: x.ativo, v: x.v };
  });
  dados.eu = { id: u.id, email: u.email, nome: u.nome, perfil: u.perfil };
  return dados;
}

/**
 * Grava um conjunto de mudanças de uma vez: { Tabela: { up: [registros], rm: [ids] } }.
 * Confere a versão (campo v) de cada registro: se alguém alterou antes, recusa tudo com CONFLITO
 * e a página recarrega os dados. Devolve as versões novas.
 */
function salvar(mud) {
  const u = usuarioAtual_();
  if (u.perfil === 'consulta') throw new Error('Seu perfil é só de consulta.');
  const tabelas = Object.keys(mud || {});
  tabelas.forEach(function (t) {
    if (GRAVAVEIS_.indexOf(t) < 0) throw new Error('Tabela não pode ser gravada: ' + t);
    if (SO_ADMIN_.indexOf(t) >= 0 && u.perfil !== 'admin') throw new Error('Só o administrador altera ' + t + '.');
    if (t === 'Movimentos' && (mud[t].rm || []).length) throw new Error('Movimentos não são apagados.');
    // confere o tamanho das colunas JSON antes de gravar qualquer tabela (uma célula aceita até 50 mil caracteres)
    (JSON_[t] || []).forEach(function (c) {
      (mud[t].up || []).forEach(function (r) {
        if (r[c] != null && JSON.stringify(r[c]).length > 49000) throw new Error('Registro grande demais para uma célula da planilha (' + t + '.' + c + '). Divida em partes menores (por exemplo, um inventário por depósito).');
      });
    });
  });
  if (mud.Usuarios) (mud.Usuarios.up || []).forEach(function (x) {
    x.email = emailOk_(x.email);
    if (PERFIS_.indexOf(x.perfil) < 0) throw new Error('Perfil inválido: ' + x.perfil);
  });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const versoes = {};
    tabelas.forEach(function (t) {
      if (TABELAS_[t].indexOf('v') < 0) return;
      const atuais = {};
      lerTabela_(t).forEach(function (r) { atuais[String(r.id)] = Number(r.v) || 0; });
      versoes[t] = {};
      (mud[t].up || []).forEach(function (r) {
        const tem = String(r.id) in atuais, va = tem ? atuais[String(r.id)] : 0;
        if ((Number(r.v) || 0) !== va) throw new Error('CONFLITO');
        r.v = va + 1;
        versoes[t][r.id] = r.v;
      });
      (mud[t].rm || []).forEach(function (id) { if (!(String(id) in atuais)) throw new Error('CONFLITO'); });
    });
    const quando = agora_();
    if (mud.Movimentos) (mud.Movimentos.up || []).forEach(function (m) { m.por = u.nome + ' <' + u.email + '>'; m.d = m.d || quando; });
    tabelas.forEach(function (t) { gravar_(t, mud[t].up || [], mud[t].rm || []); });
    return { ok: true, versoes: versoes, quando: quando };
  } finally {
    lock.releaseLock();
  }
}

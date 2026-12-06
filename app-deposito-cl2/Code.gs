/**
 * Gestão da Classe II – servidor (Google Apps Script + Google Planilhas).
 *
 * A planilha é o banco de dados: uma aba por tabela, com cabeçalho na linha 1.
 * O sistema roda na conta de quem implanta ("Executar como: Eu"). Quem usa entra
 * com o e-mail cadastrado e um código de 6 números enviado por e-mail.
 *
 * Ferramenta de gestão: acompanha as etapas dos 5 processos, os prazos, a agenda da doca,
 * as pendências do PECAM e o relatório para o COL. Não repete o controle físico (saldos,
 * lotes, números de série), que fica no SISCOFIS / SIGELOG.
 * As regras ficam na página (Index.html). Aqui só se lê, grava e confere permissão e versão.
 */

// ---------------------------------------------------------------- tabelas
const TABELAS_ = {
  Config: ['chave', 'valor'],
  Usuarios: ['id', 'email', 'nome', 'perfil', 'ativo', 'v'],
  Sessoes: ['token', 'email', 'criada', 'expira', 'aparelho'],
  Processos: ['id', 'tipo', 'numero', 'diex', 'om', 'data', 'prazoTRD', 'responsavel', 'situacao', 'ramos', 'feitas', 'docs', 'material', 'itens', 'obs', 'criado', 'atualizado', 'v'],
  Pendencias: ['id', 'frente', 'titulo', 'local', 'responsavel', 'prazo', 'situacao', 'prioridade', 'custo', 'obs', 'atualizado', 'v'],
  // fotografia da Relação de Material Carga emitida pelo SISCOFIS (só consulta; para atualizar, importa-se outra relação)
  Cargas: ['id', 'dependencia', 'om', 'emissao', 'usuario', 'detentor', 'arquivo', 'nPerm', 'vPerm', 'nDur', 'vDur', 'decNPerm', 'decVPerm', 'decNDur', 'decVDur', 'importado', 'por', 'v'],
  CargaItens: ['id', 'rel', 'secao', 'nome', 'ficha', 'cod', 'conta', 'acervo', 'qtd', 'vu', 'vt', 'pat'],
  // fotos do material recebido e especificações técnicas: o arquivo fica no Drive; aqui só o registro e uma miniatura
  Anexos: ['id', 'proc', 'tipo', 'nome', 'mime', 'arquivoId', 'mini', 'criado', 'por']
};
// colunas guardadas como JSON (listas e objetos)
const JSON_ = { Processos: ['ramos', 'feitas', 'docs', 'itens'] };
// tabelas que só o administrador altera
const SO_ADMIN_ = ['Config', 'Usuarios'];
// tabelas que a página pode gravar
const GRAVAVEIS_ = ['Config', 'Usuarios', 'Processos', 'Pendencias'];
const PERFIS_ = ['admin', 'chefia', 'carteira', 'deposito', 'consulta'];

const CONFIG_INICIAL_ = { cabecalho: '', cidade: '', nome: 'Depósito de Classe II', om: '11º Depósito de Suprimento', diasAlertaTRP: '30', diasAlertaSeparado: '15', feriados: '', turnoInicio: '10', turnoFim: '3', capRecebDia: '2' };

// frentes que faltam para concluir o PECAM (contadas pelo ex-chefe da Cl II); confirmar e ajustar na aba Instalações
const PENDENCIAS_INICIAIS_ = [
  ['Docas', 'Levantar o fluxo de viaturas (recebimento e expedição por dia, pico, tipo de caminhão) para dimensionar docas e nivelador', 'alta'],
  ['Docas', 'Definir área de recebimento e conferência coberta junto à doca (área média de viatura × recebimentos no pico)', 'alta'],
  ['Combate a incêndio', 'Classificar a carga de incêndio dos depósitos (NT 02 CBMDF) e levantar as medidas exigidas (NT 01 CBMDF)', 'alta'],
  ['Combate a incêndio', 'Projeto e aprovação no CBMDF; enquanto isso, extintores, sinalização, iluminação de emergência e brigada', 'alta'],
  ['Material controlado', 'Concluir a área de material controlado (gaiola com chave e controle de acesso)', 'alta'],
  ['Monitoramento e segurança', 'Levantar câmeras, gravador e rede do armazém principal; planejar extensão aos outros depósitos e ao perímetro do D Sup', 'media'],
  ['Pombos', 'Fechar vãos de telhado e beirais com tela; espículas nos pousos; retirar ninhos; limpeza com EPI (máscara PFF2 e luvas)', 'alta'],
  ['Equipamentos de unitização', 'Inventariar unitizadora, balança de piso e arqueadora; limpar, revisar, pôr em carga e treinar operadores', 'media'],
  ['Armazenagem do têxtil', 'Paletes afastados da parede, umidade abaixo de 60% (medir com termo-higrômetro), ventilação e controle de pragas', 'media'],
  ['Endereçamento', 'Endereçar ruas, estantes e posições com placas em cada posição', 'media'],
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
  SpreadsheetApp.getUi().createMenu('Gestão Cl II').addItem('Configurar / atualizar planilha', 'setup').addToUi();
}

/** Cria as abas que faltam, as pendências iniciais do PECAM e o primeiro administrador (você). Rode uma vez pelo editor. */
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
 * Só acrescenta no fim quando todos são novos e nada é apagado (caso comum de registros novos).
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
        if (t.length > 49000) throw new Error('Registro grande demais para uma célula da planilha (' + nome + '.' + c + '). Divida em partes menores.');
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
const API_ = { bootstrap: bootstrap, salvar: salvar, cargaLer: cargaLer, cargaSubstituir: cargaSubstituir, salvarPdf: salvarPdf, criarDoc: criarDoc, anexoEnviar: anexoEnviar, anexoLer: anexoLer, anexoMinis: anexoMinis, anexoExcluir: anexoExcluir };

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
  ['Processos', 'Pendencias', 'Cargas'].forEach(function (t) { dados[t] = lerTabela_(t); });
  // anexos: só o registro (a miniatura vem à parte, por processo, em anexoMinis)
  dados.Anexos = lerTabela_('Anexos').map(function (a) { const o = {}; Object.keys(a).forEach(function (k) { if (k !== 'mini') o[k] = a[k]; }); return o; });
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
    // confere o tamanho das colunas JSON antes de gravar qualquer tabela (uma célula aceita até 50 mil caracteres)
    (JSON_[t] || []).forEach(function (c) {
      (mud[t].up || []).forEach(function (r) {
        if (r[c] != null && JSON.stringify(r[c]).length > 49000) throw new Error('Registro grande demais para uma célula da planilha (' + t + '.' + c + '). Divida em partes menores.');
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
    tabelas.forEach(function (t) { gravar_(t, mud[t].up || [], mud[t].rm || []); });
    return { ok: true, versoes: versoes, quando: quando };
  } finally {
    lock.releaseLock();
  }
}

// ---------------------------------------------------------------- carga patrimonial (Relação de Material Carga do SISCOFIS)
/** Relações importadas e os itens da mais recente de cada dependência (os das anteriores são apagados ao importar outra). */
function cargaLer() {
  return { Cargas: lerTabela_('Cargas'), CargaItens: lerTabela_('CargaItens') };
}

/**
 * Importa uma relação: grava o cabeçalho (histórico) e troca os itens da mesma dependência pelos novos.
 * A página lê o PDF ou o Excel e manda já separado em itens.
 */
function cargaSubstituir(meta, itens) {
  const u = usuarioAtual_();
  if (u.perfil === 'consulta') throw new Error('Seu perfil é só de consulta.');
  if (!meta || !String(meta.dependencia || '').trim()) throw new Error('Informe a dependência.');
  if (!itens || !itens.length) throw new Error('Nenhum item para importar.');
  if (itens.length > 4000) throw new Error('Relação grande demais (mais de 4.000 linhas). Importe por dependência.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const antigas = lerTabela_('Cargas').filter(function (r) { return String(r.dependencia) === String(meta.dependencia); }).map(function (r) { return String(r.id); });
    const velhos = lerTabela_('CargaItens').filter(function (i) { return antigas.indexOf(String(i.rel)) >= 0; }).map(function (i) { return i.id; });
    const id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 36).toString(36);
    const cab = {};
    TABELAS_.Cargas.forEach(function (c) { cab[c] = meta[c] === undefined ? '' : meta[c]; });
    cab.id = id; cab.importado = agora_(); cab.por = u.nome; cab.v = 1;
    const linhas = itens.map(function (x, i) {
      const o = {};
      TABELAS_.CargaItens.forEach(function (c) { o[c] = x[c] === undefined ? '' : x[c]; });
      o.id = id + '-' + (i + 1); o.rel = id;
      return o;
    });
    gravar_('Cargas', [cab], []);
    gravar_('CargaItens', linhas, velhos);
    return { meta: cab, itens: linhas.length };
  } finally {
    lock.releaseLock();
  }
}

// ---------------------------------------------------------------- documentos: PDF e Google Doc no Drive
function pasta_() {
  const cfg = configMap_();
  if (cfg.pastaDriveId) { try { return DriveApp.getFolderById(cfg.pastaDriveId); } catch (e) { } }
  const pasta = DriveApp.createFolder('Arquivos - ' + planilha_().getName());
  gravar_('Config', [{ chave: 'pastaDriveId', valor: pasta.getId() }], []);
  return pasta;
}
const MESES_PASTA_ = ['01 - Janeiro', '02 - Fevereiro', '03 - Março', '04 - Abril', '05 - Maio', '06 - Junho', '07 - Julho', '08 - Agosto', '09 - Setembro', '10 - Outubro', '11 - Novembro', '12 - Dezembro'];
/** Pasta <raiz>/<tipo>/<ano>/<mês> (ex.: PDFs/Relação de carga/2026/12 - Dezembro), criando o que faltar. */
function pastaAnoMes_(raiz, tipo) {
  const agora = new Date(), tz = Session.getScriptTimeZone();
  const caminho = [raiz, String(tipo || 'Outros').replace(/[\\/:*?"<>|]/g, '-'), Utilities.formatDate(agora, tz, 'yyyy'), MESES_PASTA_[Number(Utilities.formatDate(agora, tz, 'M')) - 1]];
  return caminho.reduce(function (pai, nome) {
    const it = pai.getFoldersByName(nome);
    return it.hasNext() ? it.next() : pai.createFolder(nome);
  }, pasta_());
}
function exigirEscrita_() {
  if (usuarioAtual_().perfil === 'consulta') throw new Error('Seu perfil é só de consulta.');
}

/** Converte o documento (HTML pronto para imprimir) em PDF e guarda em "Arquivos - …/PDFs/<tipo>/<ano>/<mês>" no Drive. */
function salvarPdf(tipo, titulo, html) {
  exigirEscrita_();
  const nome = String(titulo).replace(/[\\/:*?"<>|]/g, '-') + '.pdf';
  const pdf = HtmlService.createHtmlOutput(html).getBlob().getAs(MimeType.PDF).setName(nome);
  const arquivo = pastaAnoMes_('PDFs', tipo).createFile(pdf);
  return { titulo: titulo, url: arquivo.getUrl(), formato: 'PDF' };
}

/**
 * Gera um Google Doc editável (abre no Word como .docx) a partir dos blocos do documento e guarda em
 * "Arquivos - …/Google Docs/<tipo>/<ano>/<mês>". Blocos: { p: texto, c, b, i, r, l, sz, mt, ind } parágrafo ·
 * { img: dataURL, w } imagem · { imgs: [dataURL], w } várias imagens na mesma linha · { t: [[célula]], w: [%], h: linhas de cabeçalho, sz, sem, esq } tabela, célula = texto ou { v, b, i, c, l, r, span } ·
 * { esp: n } linhas em branco · { hr: 1 } linha · { quebra: 1 } nova página · { paisagem: true } página deitada.
 */
function criarDoc(tipo, titulo, blocos) {
  exigirEscrita_();
  const doc = DocumentApp.create(String(titulo).replace(/[\\/:*?"<>|]/g, '-'));
  const body = doc.getBody();
  if (blocos.some(function (b) { return b.paisagem; })) body.setPageWidth(842).setPageHeight(595);
  body.setMarginTop(40).setMarginBottom(40).setMarginLeft(56).setMarginRight(40);
  const largura = body.getPageWidth() - body.getMarginLeft() - body.getMarginRight();
  const AL = DocumentApp.HorizontalAlignment;
  const estilo = function (par, o, sz) {
    par.setFontFamily('Arial').setFontSize(o.sz || sz || 10).setSpacingAfter(0).setSpacingBefore(o.mt || 0).setLineSpacing(1.1);
    par.setAlignment(o.c ? AL.CENTER : o.r ? AL.RIGHT : o.l ? AL.LEFT : AL.JUSTIFY);
    if (par.getText()) par.editAsText().setBold(!!o.b).setItalic(!!o.i);
  };
  blocos.forEach(function (b) {
    if (b.paisagem) return;
    if (b.hr) { body.appendHorizontalRule(); return; }
    if (b.quebra) { body.appendPageBreak(); return; }
    if (b.esp) { for (let k = 0; k < b.esp; k++) estilo(body.appendParagraph(''), {}); return; }
    if (b.img) {
      const m = String(b.img).match(/^data:(.+?);base64,(.*)$/);
      if (!m) return;
      const par = body.appendParagraph('').setAlignment(AL.CENTER);
      const im = par.appendInlineImage(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1]));
      const w = b.w || 60;
      im.setHeight(Math.round(im.getHeight() * w / im.getWidth())).setWidth(w);
      return;
    }
    if (b.imgs) {
      const par = body.appendParagraph('').setAlignment(AL.CENTER);
      b.imgs.forEach(function (src) {
        const m = String(src).match(/^data:(.+?);base64,(.*)$/);
        if (!m) return;
        const im = par.appendInlineImage(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1]));
        const w = b.w || 150;
        im.setHeight(Math.round(im.getHeight() * w / im.getWidth())).setWidth(w);
        par.appendText('  ');
      });
      return;
    }
    if (b.t) {
      const cols = Math.max.apply(null, b.t.map(function (l) { return l.reduce(function (n, c) { return n + ((c && c.span) || 1); }, 0); }));
      const texto = b.t.map(function (l) {
        const linha = [];
        l.forEach(function (c) { linha.push(c && typeof c === 'object' ? String(c.v || '') : String(c == null ? '' : c)); for (let k = 1; k < ((c && c.span) || 1); k++) linha.push(''); });
        while (linha.length < cols) linha.push('');
        return linha;
      });
      const t = body.appendTable(texto);
      t.setBorderWidth(b.sem ? 0 : 0.75);
      b.t.forEach(function (l, r) {
        let col = 0;
        l.forEach(function (c) {
          const o = c && typeof c === 'object' ? c : {};
          const cel = t.getCell(r, col).setPaddingTop(1).setPaddingBottom(1).setPaddingLeft(4).setPaddingRight(4);
          for (let k = 0; k < cel.getNumChildren(); k++) {
            const par = cel.getChild(k).asParagraph();
            estilo(par, { b: o.b || r < (b.h || 0), i: o.i, r: o.r, c: (o.l || o.r) ? false : (o.c !== undefined ? o.c : !b.esq), l: o.l || (b.esq && !o.r), sz: b.sz || 9 });
          }
          col += o.span || 1;
        });
      });
      (b.w || []).forEach(function (pct, i) { if (i < cols) t.setColumnWidth(i, largura * pct / 100); });
      // mescla as células com span (da direita para a esquerda, para não deslocar os índices)
      b.t.forEach(function (l, r) {
        let col = 0;
        const spans = [];
        l.forEach(function (c) { const n = (c && c.span) || 1; if (n > 1) spans.push([col, n]); col += n; });
        spans.reverse().forEach(function (sp) { for (let k = sp[0] + sp[1] - 1; k > sp[0]; k--) t.getCell(r, k).merge(); });
      });
      return;
    }
    const par = body.appendParagraph(b.p || '');
    estilo(par, b);
    if (b.ind) par.setIndentStart(b.ind).setIndentFirstLine(b.ind);
  });
  const primeiro = body.getChild(0);
  if (body.getNumChildren() > 1 && primeiro.getType() === DocumentApp.ElementType.PARAGRAPH && primeiro.asParagraph().getText() === '' && !primeiro.asParagraph().getNumChildren()) body.removeChild(primeiro);
  doc.saveAndClose();
  const arquivo = DriveApp.getFileById(doc.getId());
  arquivo.moveTo(pastaAnoMes_('Google Docs', tipo));
  return { titulo: titulo, url: arquivo.getUrl(), formato: 'Google Doc' };
}

// ---------------------------------------------------------------- fotos do material e especificações técnicas
const TIPOS_ANEXO_ = { foto: 'Fotos do material', espec: 'Especificações técnicas', outro: 'Outros' };
/** Guarda o arquivo no Drive (pasta do sistema) e o registro com a miniatura na aba Anexos. */
function anexoEnviar(proc, tipo, nome, mime, base64, mini) {
  exigirEscrita_();
  if (!TIPOS_ANEXO_[tipo]) throw new Error('Tipo de anexo inválido.');
  if (!/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(String(mime))) throw new Error('Tipo de arquivo não aceito. Use foto (JPG ou PNG) ou PDF.');
  if (String(base64 || '').length > 14000000) throw new Error('Arquivo grande demais (máximo de uns 10 MB).');
  if (!lerTabela_('Processos').some(function (p) { return p.id === proc; })) throw new Error('Processo não encontrado.');
  const nomeArq = String(nome || 'anexo').replace(/[\\/:*?"<>|]/g, '-');
  const arq = pastaAnoMes_('Anexos', TIPOS_ANEXO_[tipo]).createFile(Utilities.newBlob(Utilities.base64Decode(base64), mime, nomeArq));
  const reg = { id: 'a' + Date.now().toString(36) + Math.floor(Math.random() * 1000), proc: proc, tipo: tipo, nome: nomeArq, mime: mime, arquivoId: arq.getId(), mini: String(mini || '').length > 40000 ? '' : String(mini || ''), criado: agora_(), por: usuarioAtual_().nome };
  gravar_('Anexos', [reg], []);
  return reg;
}
/** Miniaturas dos anexos de um processo: { idDoAnexo: dataURL }. */
function anexoMinis(proc) {
  usuarioAtual_();
  const r = {};
  lerTabela_('Anexos').forEach(function (a) { if (a.proc === proc && a.mini) r[a.id] = a.mini; });
  return r;
}
/** Conteúdo do anexo, para abrir na página (o arquivo no Drive não precisa ser compartilhado). */
function anexoLer(id) {
  usuarioAtual_();
  const r = lerTabela_('Anexos').filter(function (x) { return x.id === id; })[0];
  if (!r) throw new Error('Anexo não encontrado.');
  const blob = DriveApp.getFileById(r.arquivoId).getBlob();
  return { nome: r.nome, mime: r.mime, base64: Utilities.base64Encode(blob.getBytes()) };
}
function anexoExcluir(id) {
  exigirEscrita_();
  const r = lerTabela_('Anexos').filter(function (x) { return x.id === id; })[0];
  if (!r) return true;
  try { DriveApp.getFileById(r.arquivoId).setTrashed(true); } catch (e) { }
  gravar_('Anexos', [], [id]);
  return true;
}

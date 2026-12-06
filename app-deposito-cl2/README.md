# Gestão da Classe II (Google Planilhas + Apps Script)

Ferramenta de **gestão** para a seção de Classe II do 11º D Sup e para o acompanhamento pelo COL. Ela acompanha os **5 processos** (recebimento, distribuição, transferência de saída, transferência de chegada e recolhimento): quem faz a próxima etapa, até quando, o que está atrasado e onde a carga parou. Faz o que o Microsoft To Do fazia nos diagramas, com prazos e um relatório pronto.

**Não faz controle de estoque.** Quantidades, lotes, entradas e saídas, números de série e valores continuam registrados só no SISCOFIS (Sistema de Controle Físico), no SIGELOG e no SIAFI. Aqui se registra que cada etapa foi feita, por quem e quando, com o número do documento quando ajudar a achar o processo depois.

**Prepara o lançamento para você só transcrever.** Se quiser, os itens da ordem (NEE, descrição, unidade, quantidade, valor, permanente ou consumo) são colados uma vez no processo, direto da planilha da ordem. Quando a próxima etapa é lançar num sistema (criar a GF ou a GT, processar a guia, unitizar no SIGELOG, incluir o recebido), a tela **Lançar no SISCOFIS / SIGELOG** mostra a **ficha de lançamento** com tudo o que vai ser digitado. O aplicativo não envia nada aos sistemas: a pessoa transcreve, anota o número que o sistema deu e marca como lançado.

**Traz a carga patrimonial do SISCOFIS para consulta.** Importe a *Relação de Material Carga* (PDF emitido pelo SISCOFIS ou uma planilha Excel) e ache um item, uma ficha ou um número de patrimônio sem abrir o sistema. A importação confere o total lido com o do rodapé da relação antes de gravar. Continua sendo uma cópia: o aplicativo não altera nada no SISCOFIS.

**Documentos no padrão do Sistema da 1ª Cia.** Relação de carga, ficha de lançamento, ficha do processo, relatório para o COL e registro fotográfico saem com o brasão e o cabeçalho da OM, e podem ser **impressos**, salvos em **PDF** no Drive, criados como **Google Doc editável** (baixa como Word) ou, as listas, baixadas em **Excel**.

**Fotos do material e especificação técnica.** Cada processo tem uma área para anexar fotos do material recebido e a especificação técnica (PDF ou foto). Os arquivos vão para o Drive; no processo aparece a miniatura.

Roda dentro da conta Google de quem instala, com uma planilha como banco de dados. Abre no computador e no celular. Não precisa de servidor nem de mensalidade.

## Como é a tela

Segue o padrão visual do Sistema da 1ª Cia (Design System do gov.br): fonte Raleway, cabeçalho com o distintivo do 11º D Sup, "Exército Brasileiro / 11º Depósito de Suprimento / Depósito de Classe II", busca "O que você procura?", menu lateral, caminho de navegação e tema claro ou escuro.

- **Novo processo** pergunta primeiro *o que aconteceu* ("Chegou material comprado", "Entregar material a uma OM", "Mandar material para outro OP", "Vai chegar material de outro OP", "Recolher material de uma OM") e pede só o número da ordem e a OM, com o nome certo para cada caso (Nº da ODF, OM que vai receber...).
- **A tela do processo** mostra em destaque **o que fazer agora**, quem faz, o prazo e um botão só.
- **Minhas tarefas** junta a próxima etapa de todos os processos da raia de quem entrou (Chefia, Carteira ou Depósito), o prazo mais curto primeiro.

## O que o sistema faz

| Tela | Funções |
|---|---|
| **Início** | Botões para começar cada processo; o que fazer agora na sua raia; o que precisa de atenção; **carga dos processos abertos pela cor do filme**; agenda dos próximos 14 dias; processos abertos e com quem está a próxima etapa. |
| **Minhas tarefas** | A próxima etapa de cada processo aberto, filtrada por Chefia, Carteira ou Depósito, com o prazo e o botão para concluir. |
| **Processos** | Cada ODF, ODT, ODR ou contrato vira um processo com as etapas dos diagramas BPMN, raia por raia, e os caminhos de decisão (TRD, amostra, TRM; TREM com ou sem alteração; documentos do material descarregado e controlado; recolhimento aceito ou recusado). Prazos contados sozinhos: TREM do destino em 30 dias, TREM da chegada em 8 dias úteis (RAE, art. 58), data limite do PGT, prazo do TRD do contrato, data agendada. Ficha para imprimir e pôr na pasta física. |
| **Lançar no SISCOFIS / SIGELOG** | Fila dos processos cuja próxima etapa é lançar num sistema, com o sistema, o prazo e há quantos dias espera. A **ficha** traz o número da ordem, DIEx, origem e destino, guias e termos já emitidos e os itens separados em permanente e consumo (RAE, art. 50), com totais. Botões para copiar cada campo, copiar os itens (para colar numa planilha) e imprimir a ficha. "Marcar como lançado" conclui a etapa e guarda o nº da GF ou GT, ou o registro do sistema. Mostra também o que foi lançado nos últimos 30 dias. |
| **Carga patrimonial (SISCOFIS)** | Importa a Relação de Material Carga em **PDF** (o do SISCOFIS) ou **Excel** (colunas Seção, Nome material, Nr Ficha, Cod Mat, Conta Contábil, Acervo, Quantidade, Valor Unitário, Valor Total, Nr Patrimoniais; há modelo para baixar). Lê material permanente (com a lista de patrimônios) e de uso duradouro/consumo, descarta a linha repetida na virada de página e confere quantidade e valor com os totais do rodapé. Mostra os totais, busca por nome, ficha, código, conta ou **nº de patrimônio**, e imprime a relação no modelo oficial (com ou sem os patrimônios), em PDF, Google Doc ou Excel. Nova importação da mesma dependência troca os itens; o histórico das importações fica. |
| **Agenda e doca** | Recebimentos, distribuições, transferências e recolhimentos por data, os abertos sem data e quantas entregas cada dia tem frente à **capacidade da doca**. Avisa também ao agendar um processo novo. |
| **Relatório para o COL** | Período de 30 dias a 12 meses: processos abertos, iniciados e concluídos por tipo, tempo médio de cada processo, TREM em até 8 dias úteis, TRD no prazo do contrato, entregas na data marcada, carga parada por cor, pontos de atenção (prazos vencidos, TREM pendente, TRM, recolhimento recusado, lançamentos por fazer) e andamento do PECAM. Botões para **copiar o texto** (para o DIEx) e **imprimir, PDF ou Google Doc** no modelo com brasão. |
| **Instalações (PECAM)** | As frentes que faltam para concluir o PECAM, cada uma com pendências, responsável, prazo, situação, custo e o resumo da pesquisa. A proposta completa está em [`docs/PROPOSTA_PECAM.md`](docs/PROPOSTA_PECAM.md). |
| **Gestão da Classe II** | Guia de leitura rápida para quem chega à seção: princípios, os 5 processos, cores e armazenagem, onde fica cada controle, calendário do ano, indicadores, quem faz o quê e a base normativa. Texto completo em [`docs/GESTAO_CLASSE_II.md`](docs/GESTAO_CLASSE_II.md). |
| **Configurações** | Cabeçalho dos documentos (as linhas abaixo do brasão) e cidade da data, alertas, meses do turno, capacidade da doca, feriados (para os dias úteis), usuários e perfis, cópia dos processos para colar no Excel. |

### Como a cor da carga aparece sem lançar estoque

A cor sai das etapas já marcadas em cada processo:

| Filme | Quando o processo aparece nessa cor |
|---|---|
| Transparente | Recebimento com a carga recebida e sem TRD concluído; chegada de transferência recebida e ainda não armazenada. |
| Verde | Distribuição separada e ainda não entregue. |
| Amarelo | Transferência de saída separada e ainda não entregue ao transporte. |
| Vermelho | Recebimento com TRM e a carga ainda não retirada pela empresa. |
| Azul (sugestão) | Recolhimento recebido e ainda sem destino. |

O início mostra quantos processos estão em cada cor e há quantos dias está a mais antiga. É isso que permite cobrar o TRD, a retirada do rejeitado ou o destino do recolhido sem contar caixa. O filme preto (controlado ou alto valor) continua sendo regra do depósito, explicada no guia. A cor azul do recolhido é **sugestão** para confirmar.

### Para o COL

Cadastre quem acompanha pelo COL com o perfil **consulta**. Essa pessoa entra com o próprio e-mail e vê ao vivo o início, os processos, a agenda, as instalações e o relatório, sem poder alterar nada e sem ver o e-mail dos outros usuários.

## Etapas acrescentadas aos diagramas (marcadas como "sugestão" no sistema)

- **Distribuição:** conferência da separação por uma segunda pessoa antes da entrega.
- **Recebimento:** depois do TRA, uma etapa para registrar o laudo e seguir para o TRD ou o TRM (o diagrama terminava no TRA). A decisão aceita mais de um caminho, para quando parte da carga é aprovada e parte rejeitada.
- **Transferência – chegada:** "desencadear medidas administrativas" virou o caminho "com alteração", que registra as alterações no TREM e comunica a OM de origem (RAE, art. 64, § 4º).
- **Recolhimento:** análise dos documentos do material descarregado e controlado **antes** de agendar, para a viatura não voltar vazia; e uma etapa final de destino do material (1ª e 2ª classe voltam ao verde).

Também foi corrigido o documento "Espelho da GF" na transferência de saída, que é a GT.

## Instalação (uns 10 minutos)

1. **Crie a planilha.** Em [sheets.new](https://sheets.new), crie uma planilha vazia e dê um nome (ex.: `Depósito Classe II`).
2. **Abra o editor de script.** Menu **Extensões → Apps Script**.
3. **Copie os arquivos.**
   - Apague o conteúdo de `Código.gs` e cole o conteúdo de [`Code.gs`](Code.gs).
   - Clique em **+ → HTML**, dê o nome `Index` (exatamente assim) e cole o conteúdo de [`Index.html`](Index.html).
   - (Opcional) Em **Configurações do projeto**, marque "Mostrar arquivo de manifesto" e cole [`appsscript.json`](appsscript.json).
   - Salve (Ctrl+S).
4. **Rode a configuração inicial.** No topo do editor escolha a função `setup` e clique em **Executar**. Autorize quando o Google pedir. Isso cria as abas, as pendências iniciais do PECAM e cadastra **você como administrador**.
5. **Publique.** **Implantar → Nova implantação → tipo "App da Web"**:
   - *Executar como:* **Eu**
   - *Quem pode acessar:* **Qualquer pessoa**
   - Copie o link `https://script.google.com/macros/s/…/exec`. Esse é o endereço do sistema.
6. **Configure.** Entre no sistema, abra **Configurações**, confira a capacidade da doca e os feriados e cadastre os usuários (perfis: admin, chefia, carteira, depósito e consulta, este para o COL). Cada um entra com o próprio e-mail e um código que chega na hora.
7. **Abra os processos em andamento.** Para cada ordem ou contrato que já está correndo, abra o processo e marque as etapas já feitas. Não há saldo para cadastrar.

> Só quem instala autoriza o Google. Os outros usuários não veem tela de permissão e não dão acesso à conta Google deles.

> **Drive e Google Docs.** PDF, Google Doc e anexos usam o Google Drive e o Google Docs da conta de quem instala: ao rodar `setup` de novo, o Google pede mais uma autorização. Os arquivos ficam na pasta `Arquivos - <nome da planilha>` do Drive, em `PDFs`, `Google Docs` e `Anexos`, separados por tipo, ano e mês. Quem só imprime não precisa disso.

> **Relação grande.** Para o PDF, o Google converte o HTML do documento; para o Google Doc ele monta página por página, o que pode demorar alguns minutos numa relação com milhares de linhas. Para relações grandes prefira **PDF** ou **imprimir**.

> Ao alterar o código depois, use **Implantar → Gerenciar implantações → editar → Versão: nova versão**, para o link continuar o mesmo.

## Demonstração

Abrindo o `Index.html` direto no navegador (fora do Google), o sistema roda em modo de demonstração, com dados de exemplo guardados só naquele navegador. Serve para mostrar à chefia antes de instalar.

## Base normativa

- **RAE** (EB10-R-01.003, Port. C Ex nº 1.555/2021): arts. 50 (guias), 53 (controlados), 55 (níveis), 57 a 64 (recebimento e exame, CREM, TREM em 8 dias úteis, divergências), 68 (inclusão em carga), 72 a 75 (distribuição, PEPS), 76 a 87 (descarga, recolhimento e classificação), 131 e 140 (prazos).
- **Manual de Campanha Batalhão de Suprimento** (EB70-MC-10.359): definição de Classe II, atividades de suprimento, armazenagem e unitização.
- A **Portaria nº 207-COLOG** (EB40-IR-30.500) trata de combustíveis (Classe III) e não foi usada.

## Estrutura da planilha

Uma aba por tabela: `Config`, `Usuarios`, `Sessoes`, `Processos`, `Pendencias`, `Cargas` (cabeçalho de cada relação importada), `CargaItens` (itens e patrimônios da relação mais recente de cada dependência) e `Anexos` (registro das fotos e especificações; o arquivo fica no Drive). As etapas feitas, os caminhos escolhidos e os números dos documentos ficam em JSON nas colunas. Não mude os cabeçalhos da linha 1.

**Quem já instalou a versão anterior (com estoque):** cole o `Code.gs` e o `Index.html` novos, rode `setup` pelo menu **Gestão Cl II → Configurar / atualizar planilha** e publique uma nova versão da implantação. Os processos e as pendências continuam. As abas `Depositos`, `Itens`, `Lotes`, `Movimentos` e `Inventarios` deixam de ser usadas; podem ser apagadas depois de conferidas. O resumo do material fica na coluna `material`, e a coluna `itens` dos processos guarda os itens opcionais da ficha de lançamento (o `setup` cria as colunas que faltarem, no fim).

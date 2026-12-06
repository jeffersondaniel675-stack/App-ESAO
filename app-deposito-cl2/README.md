# Controle do Depósito de Classe II (Google Planilhas + Apps Script)

Sistema para o depósito de Classe II acompanhar os **5 processos** (recebimento, distribuição, transferência de saída, transferência de chegada e recolhimento) e o **código de cores do filme stretch**, sem substituir o SISCOFIS nem o SIGELOG. Ele faz o que o Microsoft To Do fazia nos diagramas (não deixar nada passar batido) e acrescenta o controle físico por situação, que evita distribuir material rejeitado.

Roda dentro da conta Google de quem instala, com uma planilha como banco de dados. Abre no computador e no celular. Não precisa de servidor nem de mensalidade.

## Como é a tela

Segue o padrão visual do Sistema da 1ª Cia (Design System do gov.br): fonte Raleway, cabeçalho com o distintivo do 11º D Sup, "Exército Brasileiro / 11º Depósito de Suprimento / Depósito de Classe II", busca "O que você procura?", menu lateral por áreas, caminho de navegação e tema claro ou escuro.

O fluxo foi pensado para quem não conhece o sistema:

- **Novo processo** pergunta primeiro *o que aconteceu* ("Chegou material comprado", "Entregar material a uma OM", "Mandar material para outro OP", "Vai chegar material de outro OP", "Recolher material de uma OM"). O formulário pede só o número da ordem e a OM, com os nomes certos para cada caso (Nº da ODF, OM que vai receber...). DIEx, responsável e observações ficam em "Mais dados (opcional)".
- **A tela do processo** mostra em destaque **o que fazer agora**, quem faz, o prazo e um botão só. Abaixo, a barra de etapas e a lista completa.
- **Minhas tarefas** junta a próxima etapa de todos os processos da raia de quem entrou (Chefia, Carteira ou Depósito), o prazo mais curto primeiro, com o botão para fazer ali mesmo.
- **A busca** acha processo, item, endereço, documento ou **número de série**.
- **Gestão da Classe II** é um guia de leitura rápida para quem chega à seção: princípios, os 5 processos e seus documentos, cores e níveis, inventário e curva ABC, calendário do ano, indicadores calculados na hora, quem faz o quê e a base normativa. O texto completo está em [`docs/GESTAO_CLASSE_II.md`](docs/GESTAO_CLASSE_II.md).

## O que o sistema faz

| Tela | Funções |
|---|---|
| **Início** | Botões para começar cada processo; o que fazer agora na sua raia; quantidade por cor de filme (transparente, verde, amarelo, vermelho, azul e preto); o que precisa de atenção (prazos vencidos ou próximos, carga aguardando TRD há mais de 30 dias, rejeitado ainda no depósito, separado parado na expedição, recolhido sem destino, item abaixo do nível mínimo); agenda dos próximos 14 dias; processos abertos e **com quem está a próxima etapa** (Chefia, Carteira ou Depósito); andamento do turno de distribuição (out–mar) ou do contraturno de recolhimento (abr–set). |
| **Processos** | Cada ODF, ODT, ODR ou contrato vira um processo com as etapas tiradas dos diagramas BPMN, raia por raia. Caminhos de decisão (TRD, amostra, TRM; TREM com ou sem alteração; documentos do material descarregado e controlado). Prazos contados sozinhos: TREM em 30 dias, TREM da chegada em 8 dias úteis (RAE, art. 58), data limite do PGT, prazo do TRD do contrato, data agendada. As etapas que mexem no estoque abrem a movimentação certa (dar entrada em TRP, marcar como rejeitado, liberar e armazenar, separar, baixar o entregue). Ficha do processo para imprimir e pôr na pasta física. |
| **Estoque** | Saldo por item e por situação, lotes com depósito, **endereço na prateleira**, data de entrada, documento e processo de origem. Histórico de cada movimento (quem, quando, de onde para onde, por quê). Correções com justificativa obrigatória: mudar de lugar, mudar a situação, ajuste de inventário, baixa. **Placa do lote** para imprimir e prender no palete, com a faixa da cor do filme. Entrada manual para o saldo inicial. **Números de série** do material controlado guardados no lote: numa saída parcial, quem movimenta marca quais números saem, e o histórico registra cada um. |
| **Inventário** | Abre com a foto do estoque dos depósitos escolhidos (todos os itens, só o preto ou pela curva ABC). Imprime a folha de contagem, com opção às cegas e a lista de números de série para marcar. Recebe o contado aos poucos, inclui o que foi achado fora da lista e, na conclusão, mostra divergências, faltas, sobras (em quantidade e em reais) e a acurácia. Ajusta o estoque com justificativa, ou só registra para ajustar depois da apuração. O tipo **passagem de função** conta o prazo de 20 dias úteis (RAE, art. 131) e imprime o termo com as assinaturas de quem passa e de quem recebe. |
| **Agenda** | Recebimentos, distribuições, transferências e recolhimentos por data, e os processos abertos que ainda não têm data. Mostra quantas entregas cada dia tem frente à **capacidade de recebimento** e avisa quando passa, também ao agendar um processo novo. |
| **Instalações** | As frentes que faltam para concluir o **PECAM** (docas, combate a incêndio, área de controlado, monitoramento, pombos, equipamentos de unitização, armazenagem do têxtil, endereçamento, decisão sobre o WMS), cada uma com pendências, responsável, prazo, situação e custo, e o resumo do que a pesquisa encontrou. A proposta completa, com as fontes, está em [`docs/PROPOSTA_PECAM.md`](docs/PROPOSTA_PECAM.md). |
| **Catálogo** | Itens com NEE, conta contábil, unidade, tipo, depósito padrão, controlado ou alto valor (filme preto) e níveis mínimo e operacional (máximo = mínimo + operacional, RAE art. 55). Importação colando da planilha. |
| **Configurações** | Nome, depósitos e suas contas contábeis, depósito de recebimento e expedição, alertas, meses do turno, feriados (para os dias úteis), usuários e perfis, cópia do estoque para colar no Excel. |
| **Minhas tarefas** | A próxima etapa de cada processo aberto, filtrada pela raia, com o prazo e o botão para concluir. |
| **Gestão da Classe II** | Guia da seção com o código de cores, os indicadores e o resumo dos artigos do RAE e do manual do B Sup usados no sistema. |

### Regras que o sistema garante

- **Só sai o que está verde.** Na distribuição e na transferência só aparecem lotes disponíveis. Material em TRP, em conferência, rejeitado ou recolhido não aparece para separar.
- **O mais antigo sai primeiro** (RAE, art. 75). A separação já sugere os lotes pela data de entrada.
- **Toda mudança fica registrada** no histórico, com o nome de quem fez. O histórico não pode ser apagado.
- **Número de série não se perde:** num lote com todos os números registrados, a saída parcial só grava se a quantidade de números marcados bater com a quantidade que sai. O mesmo número não entra em dois lotes do mesmo item.
- **Duas pessoas mexendo ao mesmo tempo:** se alguém alterou o mesmo lote ou processo antes, o sistema recusa a gravação e recarrega, em vez de sobrescrever.

## Código de cores

| Filme | Situação no sistema | Regra |
|---|---|---|
| Transparente | Aguardando liberação | Chegou (TRP ou conferência da transferência). Não distribuir. |
| Verde | Disponível / Separado | TRD feito ou armazenamento autorizado. Pode distribuir. Separado = na expedição, reservado para uma GF. |
| Amarelo | Em transferência | Reservado para uma GT. Caixa e fita adesiva do D Sup. |
| Vermelho | Rejeitado (TRM) | Não distribuir. Aguarda a retirada pela empresa. |
| Azul (sugestão) | Recolhido, aguarda destino | Voltou da tropa. Classificar de 1ª a 4ª classe (RAE, art. 87) e dar destino. |
| Preto | Controlado ou alto valor (marcado no item) | O filme preto avisa o cuidado; a placa do lote mostra a situação. |

A cor do recolhido e a regra do preto (o preto avisa, a placa diz a situação) são **sugestões** para confirmar.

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
4. **Rode a configuração inicial.** No topo do editor escolha a função `setup` e clique em **Executar**. Autorize quando o Google pedir. Isso cria as abas, os depósitos iniciais e cadastra **você como administrador**.
5. **Publique.** **Implantar → Nova implantação → tipo "App da Web"**:
   - *Executar como:* **Eu**
   - *Quem pode acessar:* **Qualquer pessoa**
   - Copie o link `https://script.google.com/macros/s/…/exec`. Esse é o endereço do sistema.
6. **Configure.** Entre no sistema, abra **Configurações** e acerte os depósitos e as contas contábeis. Cadastre os usuários (perfis: admin, chefia, carteira, depósito, consulta). Cada um entra com o próprio e-mail e um código que chega na hora.
7. **Cadastre os itens** no Catálogo (dá para colar da planilha) e dê a **entrada manual do saldo inicial** de cada lote, com a data de entrada real (ela define o que sai primeiro).

> Só quem instala autoriza o Google. Os outros usuários não veem tela de permissão e não dão acesso à conta Google deles.

> Ao alterar o código depois, use **Implantar → Gerenciar implantações → editar → Versão: nova versão**, para o link continuar o mesmo.

## Demonstração

Abrindo o `Index.html` direto no navegador (fora do Google), o sistema roda em modo de demonstração, com dados de exemplo guardados só naquele navegador. Serve para mostrar à chefia antes de instalar.

## Base normativa

- **RAE** (EB10-R-01.003, Port. C Ex nº 1.555/2021): arts. 50 (guias), 53 (controlados), 55 (níveis), 57 a 64 (recebimento e exame, CREM, TREM em 8 dias úteis, divergências), 68 (inclusão em carga), 72 a 75 (distribuição, PEPS), 76 a 87 (descarga, recolhimento e classificação), 131 e 140 (prazos).
- **Manual de Campanha Batalhão de Suprimento** (EB70-MC-10.359): definição de Classe II, atividades de suprimento, armazenagem e unitização.
- A **Portaria nº 207-COLOG** (EB40-IR-30.500) trata de combustíveis (Classe III) e não foi usada.

## Estrutura da planilha

Uma aba por tabela: `Config`, `Usuarios`, `Sessoes`, `Depositos`, `Itens`, `Lotes`, `Movimentos`, `Processos`, `Inventarios`, `Pendencias`. As listas (etapas feitas, itens da ordem, documentos, números de série, linhas do inventário) ficam em JSON nas colunas. Não mude os cabeçalhos da linha 1.

**Quem já instalou a versão anterior:** cole o `Code.gs` e o `Index.html` novos e rode `setup` de novo pelo menu **Depósito Cl II → Configurar / atualizar planilha**. Ele cria as abas `Inventarios` e `Pendencias`, acrescenta a coluna `series` em `Lotes` sem mexer nos dados e cadastra as pendências do PECAM. Depois publique uma nova versão da implantação.

Uma célula da planilha guarda até 50 mil caracteres. Por isso um inventário só aceita até cerca de 500 lotes; acima disso, faça um por depósito (o sistema avisa).

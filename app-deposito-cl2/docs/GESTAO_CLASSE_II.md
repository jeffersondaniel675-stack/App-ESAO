# Gestão da Classe II no depósito

Texto de apoio para quem chega à seção de Classe II do 11º D Sup. O mesmo conteúdo, resumido, está no aplicativo em **Gestão da Classe II** (menu lateral).

## 1. O que é a Classe II

A Classe II é o material de intendência: fardamento, equipamento individual, móveis, utensílios, material de acampamento e de expediente, publicações e vestuário DQBRN (EB70-MC-10.359, 1.3.4).

Quase tudo é têxtil ou couro, e isso explica as preocupações do depósito:

- ocupa muito volume;
- estraga com umidade, pombos e traças;
- tem um pico de saída na incorporação;
- parte dele é controlado ou de alto valor, como o capacete e o colete balístico.

As atividades de suprimento são levantar necessidades, obter, receber, armazenar e distribuir (EB70-MC-10.359, 1.2.3). Ao depósito cabem principalmente as três últimas, além de recolher o material que volta da tropa.

## 2. Quatro princípios

1. **Toda movimentação nasce de um documento.** São quatro: contrato ou nota de empenho, ODF, ODT ou ODR. Sem ordem não há processo, e sem processo o material não se move. A exceção é o ajuste de inventário, que sempre leva justificativa.
2. **A cor do filme diz o que se pode fazer com a carga.** Quem passa pelo corredor sabe na hora se aquele palete pode sair.
3. **Uma etapa de cada vez, com dono e prazo.** Cada processo segue os diagramas da seção, separados em três raias: Chefia, Carteira e Depósito.
4. **Lançar uma vez só.** Quantidade, lote, número de série e valor ficam no SISCOFIS (Sistema de Controle Físico), no SIGELOG e no SIAFI. O aplicativo de gestão não faz controle de estoque: acompanha quem faz cada etapa, até quando, e mostra à chefia e ao COL como os processos andam. Se a seção quiser, os itens da ordem são colados uma vez no processo e viram a ficha de lançamento, pronta para transcrever no sistema (seção 7).

## 3. Os cinco processos

| Aconteceu | Processo | Documento que abre | Documentos que saem |
|---|---|---|---|
| Chegou material comprado | Recebimento | Contrato / nota de empenho e NF | TRP, TRA (amostra), TRD ou TRM |
| Entregar material a uma OM | Distribuição | ODF publicada | Guia de fornecimento (GF) |
| Mandar material para outro OP | Transferência – saída | ODT | Guia de transferência (GT), peso e cubagem |
| Vai chegar material de outro OP | Transferência – chegada | ODT e GT do outro OP | TREM em até 8 dias úteis |
| Recolher material de uma OM | Recolhimento | ODR e documentos da descarga | Guia de recolhimento (GR), classificação |

Os prazos que mais pesam são três:

- o **TRD** dentro do prazo do contrato;
- o **TREM** em 8 dias úteis, prorrogáveis pelo OD (RAE, arts. 58 e 140);
- a formalização do recebimento pela OM em 5 dias úteis (RAE, art. 72).

O aplicativo mostra esses prazos em cada etapa e avisa quando vencem.

## 4. Código de cores

| Filme | Situação | O que se pode fazer |
|---|---|---|
| Transparente | Aguardando liberação (TRP ou conferência) | Nada: não distribuir |
| Verde | Disponível (TRD feito ou armazenamento autorizado) ou separado | Distribuir e transferir, o mais antigo primeiro |
| Amarelo | Em transferência (GT) | Só seguir para o OP de destino |
| Vermelho | Rejeitado (TRM) | Aguardar a retirada pela empresa |
| Azul (sugestão) | Recolhido, aguarda destino | Classificar (1ª a 4ª classe) e dar destino |
| Preto | Controlado ou alto valor | Cuidado redobrado e controle por número de série no controle físico |

Só sai o que está **verde**, sempre o que está há mais tempo em depósito (RAE, art. 75).

No aplicativo, o início mostra quantos processos abertos têm carga em cada cor (transparente, verde separado, amarelo, vermelho e azul) e há quantos dias, tirado das etapas já feitas. Nada de quantidade é digitado.

O azul do recolhido é uma proposta, porque o código original não tinha cor para o material que volta da tropa. O recolhido de 1ª e 2ª classe pode ser redistribuído (RAE, art. 87).

## 5. Níveis de suprimento

Cada item tem dois níveis (RAE, art. 55), mantidos no controle físico:

- **nível mínimo**;
- **nível operacional**.

O nível máximo é a soma dos dois. Abaixo do mínimo, o item aparece em "Precisa de atenção", e é hora de pedir reposição ao escalão superior.

Revise os níveis depois de cada incorporação, olhando o que de fato saiu. Nível copiado de anos anteriores costuma estar errado.

## 6. Armazenagem do têxtil

- Palete afastado da parede e do piso, com corredor para inspeção.
- Umidade abaixo de 60% e ventilação. Um termo-higrômetro barato já mostra o problema.
- Contra pombos e traças: tela nos vãos, limpeza com EPI (máscara PFF2 e luvas) e inspeção periódica.
- Endereço em cada posição (rua, estante, nível), com placa, para achar o material sem depender de quem guardou.
- Unitizar em volumes que a viatura e quem recebe consigam movimentar (EB70-MC-10.359, 1.3.18), anotando peso e cubagem.

As pendências das instalações (docas, incêndio, área de controlados, câmeras, pombos, WMS) estão em [PROPOSTA_PECAM.md](PROPOSTA_PECAM.md) e na tela **Instalações (PECAM)**.

## 7. Controle e inventário

**Onde fica cada controle.**

| O quê | Onde |
|---|---|
| Saldo, lotes, entradas e saídas, número de série | SISCOFIS / SIGELOG |
| Valor patrimonial | SIAFI |
| Ordens, guias e termos | SPED e o sistema que emite cada documento |
| Quem faz a próxima etapa, prazos, agenda da doca, pendências das instalações, relatório ao COL | Aplicativo de gestão da Classe II |
| Lançamentos que faltam fazer no SISCOFIS e no SIGELOG, com a ficha para transcrever | Aplicativo de gestão (o lançamento em si é feito no sistema) |
| Cópia de consulta da carga patrimonial (importada da Relação de Material Carga do SISCOFIS, em PDF ou Excel) e fotos e especificação técnica do material recebido | Aplicativo de gestão (o registro oficial continua no SISCOFIS) |

**Ficha de lançamento.** Quando a próxima etapa é lançar num sistema, o aplicativo monta a ficha com:

- o número da ordem e o DIEx;
- origem e destino;
- as guias e os termos já emitidos (NF, TRP, GF, GT, GR, TREM, peso e cubagem);
- os itens com NEE, unidade, quantidade e valor, se cadastrados, separados em permanente e consumo, que vão em guias separadas (RAE, art. 50).

As etapas com ficha são: criar e processar a GF; criar e processar a GT; unitizar no SIGELOG; incluir o material recebido por compra, por transferência ou por recolhimento. A pessoa transcreve, anota o número que o sistema deu e marca como lançado. Os itens são opcionais e podem ser colados direto da planilha da ordem, um por linha.

**Inventário.** Inventariar faz parte do receber (EB70-MC-10.359, 2.2.2). É obrigatório na passagem de função: o encarregado de depósito tem até 20 dias úteis para a passagem do material (RAE, art. 131). A contagem é feita contra o controle físico, de preferência **às cegas** (a folha sem a quantidade do sistema). Para não esquecer o prazo, cadastre o inventário como pendência no aplicativo, com responsável e data.

**Curva ABC.** Poucos itens concentram a maior parte do valor:

- **A**: itens que somam 80% do valor;
- **B**: os próximos 15%;
- **C**: o resto.

Rotina sugerida: A todo mês, B a cada trimestre e C uma vez por ano, além do inventário geral.

**Acurácia** é a proporção de itens sem divergência entre os itens contados. A meta usual é 95% ou mais. Abaixo disso, procure a causa antes de só ajustar. As causas mais comuns são entrega sem baixa, endereço errado e contagem apressada.

## 8. O ano do depósito

| Época | Foco | O que preparar |
|---|---|---|
| Turno (out–mar, ajustável em Configurações) | Distribuição do fardamento da incorporação | Saldo acima do mínimo antes do pico, expedição livre, ODF escalonadas |
| Contraturno (abr–set) | Recolhimento, combinado com a Região | Área de recolhimento livre, classificação e destino rápidos, inventário geral |
| O ano todo | Recebimentos dos contratos | Agendar sem passar da capacidade diária da doca, acompanhar o prazo do TRD |

## 9. Indicadores para a reunião da seção e para o COL

O aplicativo calcula tudo a partir das etapas já marcadas, sem nada digitado a mais (tela **Relatório para o COL**, com período de 30 dias a 12 meses):

- processos abertos, iniciados e concluídos, por tipo;
- tempo médio de cada processo, da abertura à última etapa;
- etapas com prazo vencido;
- TREM da chegada emitido em até 8 dias úteis;
- TRD dentro do prazo do contrato;
- entregas às OM e saídas de transferência na data marcada;
- carga parada por cor do filme e há quantos dias;
- TREM do destino pendente, rejeições (TRM) e recolhimentos recusados por documentação;
- lançamentos no SISCOFIS e no SIGELOG ainda por fazer;
- andamento das pendências do PECAM.

O relatório pode ser copiado como texto para o DIEx ou impresso em PDF. Quem acompanha pelo COL pode ter o perfil **consulta** e ver tudo ao vivo, sem alterar.

## 10. Quem faz o quê

- **Chefia**
  - Recebe as ordens por SPED e registra o processo.
  - Decide: TRD ou TRM, acerto do TREM, aceitar ou não o recolhimento, destino do recolhido.
  - Assina e encaminha à Chefia de Suprimento.
- **Carteira**
  - Agenda com empresas e OM.
  - Emite TRP, GF, GT, GR e TREM.
  - Lança no SIGELOG.
  - Confere os documentos antes do dia da entrega.
- **Depósito**
  - Recebe e confere a carga.
  - Aplica o filme da cor certa.
  - Separa o mais antigo primeiro.
  - Unitiza e entrega.
  - Mantém o endereço das posições em dia.

O aplicativo acompanha o dia a dia da seção. O registro oficial continua no SISCOFIS, no SIGELOG e no SIAFI; as etapas de lançamento mostram em que momento eles entram e trazem a ficha para transcrever.

## Base normativa

- **RAE**: EB10-R-01.003, aprovado pela Port. C Ex 1.555/2021. Arts. 50, 53, 55, 57 a 61, 64, 68, 72, 75, 76 a 87, 131 e 140.
- **Manual de campanha Batalhão de Suprimento**: EB70-MC-10.359, itens 1.2.3, 1.3.4, 1.3.18, 2.2.2 e 5.4.2.2.
- **Portaria 207-COLOG (EB40-IR-30.500)**: trata de combustíveis (Classe III) e não se aplica ao depósito de Classe II.

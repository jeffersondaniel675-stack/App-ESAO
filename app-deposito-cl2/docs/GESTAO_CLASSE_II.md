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
4. **O físico tem que bater com o sistema.** Para isso, cada lote tem endereço, os controlados têm número de série e o inventário é periódico.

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
| Preto | Controlado ou alto valor (marca do item) | Cuidado redobrado e número de série |

Só sai o que está **verde**, sempre sugerindo o lote há mais tempo em depósito (RAE, art. 75).

O azul do recolhido é uma proposta, porque o código original não tinha cor para o material que volta da tropa. O recolhido de 1ª e 2ª classe pode ser redistribuído (RAE, art. 87).

## 5. Níveis de suprimento

Cada item do catálogo tem dois níveis (RAE, art. 55):

- **nível mínimo**;
- **nível operacional**.

O nível máximo é a soma dos dois. Abaixo do mínimo, o item aparece em "Precisa de atenção", e é hora de pedir reposição ao escalão superior.

Revise os níveis depois de cada incorporação, olhando o que de fato saiu. Nível copiado de anos anteriores costuma estar errado.

## 6. Armazenagem do têxtil

- Palete afastado da parede e do piso, com corredor para inspeção.
- Umidade abaixo de 60% e ventilação. Um termo-higrômetro barato já mostra o problema.
- Contra pombos e traças: tela nos vãos, limpeza com EPI (máscara PFF2 e luvas) e inspeção periódica.
- Endereço em cada posição (rua, estante, nível), lançado no lote, para achar o material sem depender de quem guardou.
- Unitizar em volumes que a viatura e quem recebe consigam movimentar (EB70-MC-10.359, 1.3.18), anotando peso e cubagem.

As pendências das instalações (docas, incêndio, área de controlados, câmeras, pombos, WMS) estão em [PROPOSTA_PECAM.md](PROPOSTA_PECAM.md) e na tela **Instalações (PECAM)**.

## 7. Controle e inventário

**Inventário.** Inventariar faz parte do receber (EB70-MC-10.359, 2.2.2). É obrigatório na passagem de função: o encarregado de depósito tem até 20 dias úteis para a passagem do material (RAE, art. 131). No aplicativo:

1. Escolha os depósitos. O sistema tira uma foto do estoque.
2. Imprima a folha e **conte às cegas**: a folha não traz a quantidade do sistema.
3. Digite o contado e inclua as sobras.
4. Conclua. As divergências aparecem e, com justificativa, o estoque é ajustado. Cada ajuste fica no histórico.

**Curva ABC.** Poucos itens concentram a maior parte do valor:

- **A**: itens que somam 80% do valor;
- **B**: os próximos 15%;
- **C**: o resto.

Rotina sugerida: A todo mês, B a cada trimestre e C uma vez por ano, além do inventário geral. A curva depende do valor unitário preenchido no catálogo.

**Número de série.** Cada unidade de material controlado tem o número lançado no lote. Ao separar, entregar ou mudar de lugar, o sistema pergunta quais números saíram. A busca pelo número mostra onde a peça está.

**Acurácia** é a proporção de lotes sem divergência entre os lotes contados. A meta usual é 95% ou mais. Abaixo disso, procure a causa antes de só ajustar. As causas mais comuns são entrega sem baixa, endereço errado e contagem apressada.

## 8. O ano do depósito

| Época | Foco | O que preparar |
|---|---|---|
| Turno (out–mar, ajustável em Configurações) | Distribuição do fardamento da incorporação | Saldo acima do mínimo antes do pico, expedição livre, ODF escalonadas |
| Contraturno (abr–set) | Recolhimento, combinado com a Região | Área de recolhimento livre, classificação e destino rápidos, inventário geral |
| O ano todo | Recebimentos dos contratos | Agendar sem passar da capacidade diária da doca, acompanhar o prazo do TRD |

## 9. Indicadores para a reunião da seção

O aplicativo calcula na hora os cinco primeiros indicadores (Gestão da Classe II → Calendário e indicadores):

- itens abaixo do nível mínimo;
- etapas com prazo vencido;
- dias médios dos lotes em TRP;
- acurácia do último inventário;
- controlados com todos os números de série lançados.

Os outros quatro ainda são acompanhados à parte:

- tempo do TRP ao TRD;
- TREM emitido dentro dos 8 dias úteis;
- ODF atendidas por completo na primeira entrega;
- itens parados há mais de um ano, que são candidatos a remanejamento.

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
  - Mantém endereço e número de série em dia.

O aplicativo é o controle do dia a dia da seção. O registro oficial continua no SIGELOG, e as etapas "lançar no sistema" lembram em que momento ele entra.

## Base normativa

- **RAE**: EB10-R-01.003, aprovado pela Port. C Ex 1.555/2021. Arts. 50, 53, 55, 57 a 61, 64, 68, 72, 75, 76 a 87, 131 e 140.
- **Manual de campanha Batalhão de Suprimento**: EB70-MC-10.359, itens 1.2.3, 1.3.4, 1.3.18, 2.2.2 e 5.4.2.2.
- **Portaria 207-COLOG (EB40-IR-30.500)**: trata de combustíveis (Classe III) e não se aplica ao depósito de Classe II.

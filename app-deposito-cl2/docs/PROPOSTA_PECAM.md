# Proposta para concluir o PECAM: depósito de Classe II do 11º D Sup

*Rascunho para discussão. Base: relato de quem chefiou a Classe II, os 5 diagramas BPMN, o RAE, o manual do Batalhão de Suprimento (EB70-MC-10.359) e pesquisa em normas e referências públicas (fontes no fim). O que está marcado como **a confirmar** depende de dado que ainda não temos: planta, projeto básico do PECAM, contrato do WMS, fotos e levantamento do local.*

## 1. Situação

O PECAM (projeto do armazém modelo de equipamento e fardamento) está entre 70% e 80% pronto e parado. Ele cobriu só o armazém principal (depósitos 1 a 3). Faltam:

| Frente | Situação relatada |
|---|---|
| Docas | não feitas |
| Combate a incêndio | sem sistema |
| Área de material controlado | iniciada, não terminada |
| Monitoramento | só no armazém principal |
| Equipamentos de unitização | unitizadora, balança de piso e arqueadora comprados e abandonados |
| Pombos | infestação, com fezes sobre material e equipamento |
| WMS | voltou ao projeto por contrato de assessoria; o ex-chefe considera redundante |

A proposta separa o que dá para fazer **já, com pouco recurso** do que precisa de **projeto e recurso**. Cada frente vira uma pendência com responsável e prazo na aba **Instalações** do sistema (app-deposito-cl2).

## 2. Prioridades

| Ordem | O quê | Por quê | Custo |
|---|---|---|---|
| 1 | Pombos: vedar, limpar e proteger o material | Risco à saúde de quem trabalha e perda de material; barato e rápido | baixo |
| 2 | Medidas básicas de incêndio (extintores, sinalização, iluminação de emergência, brigada, corredores livres) e pedido do projeto ao CBMDF | Risco à vida e ao patrimônio; carga de incêndio alta (têxtil) | baixo a alto |
| 3 | Área de material controlado | Coletes e capacetes: valor alto e controle obrigatório | médio |
| 4 | Equipamentos de unitização em uso | Já foram pagos; viabilizam o código de cores e o peso da transferência | baixo |
| 5 | Endereçamento e controle de umidade | Base do controle físico, sem WMS | baixo |
| 6 | Monitoramento estendido | Segurança do D Sup inteiro aproveitando o que existe | médio |
| 7 | Docas | Maior obra; depende do levantamento do fluxo | alto |
| — | WMS | Decidir antes de gastar mais (ver item 3.9) | — |

## 3. Soluções por frente

### 3.1 Pombos

- **O que a lei permite:** matar ou envenenar pombos é crime ambiental (Lei 9.605/98). O manejo da espécie só pode ser autorizado nos termos da IN IBAMA 141/2006, e depois de esgotados os outros métodos. Veneno e "chumbinho" são proibidos.
- **O que funciona:** tirar o abrigo e o alimento.
  - telas nos vãos de telhado, beirais, lanternins e janelas;
  - espículas e gel repelente nos pousos (vigas, marquises, calhas);
  - retirada de ninhos e ovos;
  - nada de comida ou água acessível (lixo fechado, calhas limpas).
- **Saúde:** as fezes secas transmitem doenças (criptococose, histoplasmose, psitacose).
  - Limpe molhando antes, sem varrer a seco.
  - Use máscara PFF2, luvas e óculos.
  - Ensaque e descarte os resíduos.
  - O Centro de Controle de Zoonoses / vigilância ambiental do DF pode orientar.
- **Material atingido:** separe e limpe. O que não tiver condição entra no recolhimento ou no desfazimento como 3ª ou 4ª classe (RAE, art. 87).

### 3.2 Combate a incêndio

- **Normas no DF:** valem as Normas Técnicas do CBMDF:
  - **NT 01/2016**, medidas de segurança por ocupação, área e altura;
  - **NT 02**, risco e carga de incêndio.
- **Classificação:** o depósito é classificado pela **carga de incêndio**: até 300 MJ/m², de 300 a 1.200 MJ/m² e acima de 1.200 MJ/m². O cálculo para depósitos usa a metodologia do anexo da NT 02.
  - Tecido, espuma (colchão) e papelão costumam dar carga alta.
  - Carga alta tende a exigir hidrantes, alarme, detecção e, conforme a área e a altura de estocagem, chuveiros automáticos.
  - Outros estados usam como referência a IT 24 de São Paulo para chuveiros em depósitos. O Paraná a adota na NPT 024, e o Pará tem a IT 03 Parte VI.
  - A tabela exata de medidas para cada faixa no DF não está nos trechos que encontrei: **a confirmar no texto integral da NT 01** e com o CBMDF.
- **Caminho:**
  1. levantar área, altura, tipo de estocagem e material de cada depósito;
  2. calcular a carga de incêndio;
  3. projeto por engenheiro habilitado (SOP / Comissão Regional de Obras);
  4. aprovação no CBMDF.
- **Enquanto o projeto não sai:**
  - extintores dimensionados e dentro da validade;
  - sinalização e iluminação de emergência;
  - corredores e saídas livres;
  - palete afastado da parede e do teto;
  - instalação elétrica revisada (luminária longe de tecido);
  - proibição de fumar;
  - brigada treinada.

### 3.3 Área de material controlado

- **Norma:** coletes e capacetes balísticos seguem a **Portaria COLOG/C Ex nº 289, de 22/05/2026**, que aprovou as normas dos Equipamentos de Proteção Balística Individual (EPBI). Ela revogou a Portaria 18-D Log/2006, vigora desde 22/06/2026 e foi alterada pela Portaria nº 294/2026.
  - A **validade** de cada colete consta do certificado de conformidade do lote, em geral 5 a 6 anos conforme o fabricante.
  - Os trechos encontrados não detalham condições de armazenagem: **a confirmar no texto integral**.
  - Até lá, siga o manual do fabricante: lugar seco, sem sol, sem empilhar peso sobre os painéis.
- **Proposta:**
  - gaiola ou sala fechada dentro do depósito, com chave sob responsabilidade do encarregado;
  - registro de quem entra;
  - câmera cobrindo o acesso;
  - controle **por número de série**, já disponível no sistema: cada lote guarda os números, a saída parcial exige marcar quais saem e o painel avisa o controlado sem número registrado;
  - validade acompanhada pelo certificado;
  - filme preto (código de cores) em todo palete desse material.

### 3.4 Monitoramento e segurança do D Sup

- **Aproveitar o que existe:**
  1. levantar o gravador (NVR) do armazém principal: canais livres, disco, tempo de retenção;
  2. levantar a rede e a energia de reserva.
- **Expandir:** câmeras IP nos depósitos 4 e 5 e nas áreas sem cobertura, ligadas ao mesmo gravador por fibra ou enlace de rádio. Isso evita uma central nova. Cobertura mínima:
  - portas;
  - docas e área de recebimento;
  - área de controlado;
  - corredores principais;
  - perímetro.
- **Uso na segurança do D Sup:** visualização no Corpo da Guarda, com acesso por perfil. Trata-se da segurança das áreas e instalações, um dos ramos da segurança orgânica. Não encontrei instrução pública específica do Exército sobre CFTV em OM: **a confirmar com a seção de inteligência / segurança orgânica do D Sup**.
- **Dados para o projeto:**
  - planta com os pontos;
  - distância entre os depósitos;
  - quantidade de câmeras e retenção desejada (30 dias é usual);
  - quem opera.

### 3.5 Equipamentos de unitização (unitizadora, balança, arqueadora)

1. Inventariar: o que é, situação e se está em carga.
2. Limpar (com o cuidado do item 3.1).
3. Chamar a assistência técnica (garantia ou contrato) e aferir a balança.
4. Definir responsável e local fixo.
5. Treinar dois operadores por turno.

**Uso nos processos:**
- a unitizadora aplica o filme do código de cores;
- a balança dá o peso e o volume que a transferência pede antes do SIGELOG (etapa "peso" da transferência de saída);
- a arqueadora fecha os volumes da transferência com a fita do 11º D Sup.

### 3.6 Armazenagem do têxtil

- Umidade relativa entre 30% e 50%, sem passar de 60%, com temperatura estável. Ponha um termo-higrômetro por depósito e registre semanalmente.
- Palete afastado da parede e do piso, para evitar condensação e umidade. Proteja do sol direto.
- Ventilação cruzada.
- Controle de pragas (traças, roedores) por empresa. Não use naftalina.
- PEPS: o mais antigo sai primeiro (RAE, art. 75). O sistema já sugere a separação nessa ordem.

### 3.7 Endereçamento

- **Código simples:** rua, estante, nível e posição (ex.: `R01-E02-N1`). Placa em cada posição e o endereço gravado em cada lote do sistema.
- **Placa do lote:** o sistema imprime uma placa por lote com a faixa da cor do filme, a situação, a quantidade e o documento.

Com endereço, cor e placa, qualquer pessoa acha e entende a carga sem WMS.

### 3.8 Docas

- **Medidas de referência (IMAM):**
  - altura padrão de doca de **1,20 m**;
  - nivelador de doca cobre cerca de **+0,30 m e −0,20 m**, para atender caminhão truck, carreta e viatura militar;
  - área de recebimento ≈ área média de uma viatura × número de recebimentos no pico;
  - número de docas = função de viaturas por dia no pico, tempo médio de carga e descarga e turnos (10 docas em 2 turnos equivalem a 20 em 1).
- **Antes de projetar, levantar:**
  - recebimentos e expedições por dia e por mês, separando o pico da incorporação (outubro a março) do contraturno;
  - tipos de veículo;
  - tempo médio de descarga.
- **Agendamento:** como os recebimentos são agendados, a **capacidade de recebimento por dia** (Configurações do sistema) evita juntar mais entregas que a doca aguenta. A agenda e o painel avisam quando passa.
- **Cobertura:** o manual do B Sup pede instalação fixa protegida do tempo, com grandes áreas de recebimento, romaneio e manobra para a Classe II (5.4.2.2). Doca coberta, com área de conferência ao lado, atende isso.

### 3.9 WMS

O WMS contratado voltou ao projeto. Pontos a pesar antes de reincorporar:

- **Volume:** o volume de entrada e saída do depósito não exige WMS. O ganho de um WMS aparece com muitos SKUs e muitas movimentações diárias por endereço.
- **Sobreposição com o SIGELOG:** o SIGELOG substituiu o SIMATEX, e um TCC da EsAO aponta que o módulo de controle físico do SIGELOG cobre lacunas do SISCOFIS. Um WMS à parte seria um terceiro cadastro do mesmo estoque.
- **O que já está coberto:**
  - endereçamento;
  - situação por cor;
  - PEPS;
  - números de série;
  - inventário com acurácia;
  - fluxo dos 5 processos com prazos.

  Este sistema roda numa planilha Google, sem custo de licença.
- **Proposta:** pedir ao contrato um quadro "o que o WMS faz que SIGELOG + controle local não fazem" e o custo total (licença, manutenção, equipamento, treinamento). Decida com esse quadro.

## 4. Controle e inventário

- **Inventário no sistema:**
  - abre com a foto do estoque;
  - imprime a folha de contagem (às cegas, se quiser);
  - recebe o contado;
  - mostra divergências, faltas, sobras e acurácia;
  - ajusta o estoque com justificativa e registro.
- **Passagem de função:** o mesmo inventário serve de termo, com o prazo de 20 dias úteis (RAE, arts. 130 e 131).
- **Inventário rotativo pela curva ABC:** sugestão, não norma.
  - A e preto: todo mês;
  - B: a cada 3 meses;
  - C: a cada 6 meses.
  - Meta usual: acurácia acima de 95%, e 98% para itens A.

## 5. Dados que faltam para fechar a proposta

1. Planta do armazém e dos depósitos 4 e 5 (área, pé-direito, portas).
2. Projeto básico do PECAM e o que já foi executado.
3. Contrato do WMS: objeto, valor, entregas.
4. Fotos atuais: telhado, vãos, área de controlado, equipamentos de unitização.
5. Levantamento das câmeras existentes e do gravador.
6. Número de recebimentos e expedições por mês no último ano.
7. Confirmação da numeração atual dos depósitos e das contas contábeis.

## Fontes

**Incêndio**
- CBMDF – [NT 01: Medidas de segurança contra incêndio no DF](https://segurancacontraincendio.cbm.df.gov.br/wp-content/uploads/2021/11/NT-01-Medidas-de-Seguranca-Contra-Incendio-no-Distrito-Federal-1.pdf)
- CBMDF – [NT 02: Risco de incêndio e carga de incêndio](https://www.cbm.df.gov.br/scip/wp-content/uploads/2021/01/6.0-NT-no-02-Risco-de-Incendio-e-Carga-de-Incendio.pdf)
- [Portaria CBMDF nº 26/2016 (SINJ-DF)](https://www.sinj.df.gov.br/sinj/Norma/84dc885b7b1e437ca1c5f890a8505cbc/Portaria_26_23_12_2016.html)
- [Resumo da NT 01/2016 (Arghon)](https://arghon.com.br/nt-01-2016-cbmdf-guia-completo-das-medidas-de-seguranca-contra-incendio-no-distrito-federal/)
- CBPMPR – [NPT 024: Chuveiros automáticos para depósitos](https://www.bombeiros.pr.gov.br/sites/bombeiros/arquivos_restritos/files/documento/2018-12/NPT_024.pdf)
- CBMPA – [IT 03 Parte VI: Chuveiros automáticos para depósitos](https://www.bombeiros.pa.gov.br/wp-content/uploads/2021/04/IT-03-Parte-VI-17-01-19-SISTEMA-DE-CHUVEIROS-AUTOMATICOS-PARA-DEPOSITOS.pdf)

**Docas**
- IMAM – [Docas: solução para a armazenagem](https://blog.imam.com.br/docas-solucao-para-a-armazenagem)
- IMAM – [Projeto logístico de armazém](https://www.imam.com.br/consultoria/artigo/pdf/projeto-logistico-de-armazem.pdf)

**Material controlado**
- [Portaria COLOG/C Ex nº 289/2026 (LegisWeb)](https://www.legisweb.com.br/legislacao/?id=496118)
- [Portaria COLOG/C Ex nº 289/2026 (texto, SSP-DF)](https://ssp.df.gov.br/documents/d/ssp/nucae-coletes-portaria-n-289-colog-c-ex-de-22-de-maio-de-2026_260707_165403-pdf)
- [Portaria COLOG/C Ex nº 294/2026](https://atlaspublico.com.br/regulacao/dou/portaria-colog-c-ex-n-294-de-22-de-junho-de-2026-559728)
- [Certificado de conformidade de colete (exemplo de validade)](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/pro-seguranca/produtos-certificados/certificado-de-conformidade-pce-2228-01-25-prot-col-04.pdf)

**Pombos**
- Prefeitura de São Paulo – [Controle de pombos](https://prefeitura.sp.gov.br/saude/w/vigilancia_em_saude/controle_de_zoonoses/animais_sinantropicos/4579)
- CCZ São José dos Campos – [Pombos](https://ccz.sjc.sp.gov.br/documentos/zoossanitaria/03_marco_2023_pombo.pdf)
- [Folheto Rio das Ostras](https://www.riodasostras.rj.gov.br/wp-content/uploads/2026/07/pombos-folder.pdf)

**Têxtil**
- Smithsonian MCI – [Climate and textiles storage](https://mci.si.edu/climate-and-textiles-storage)
- [TCC Fatec sobre armazenagem de têxteis](https://ric.cps.sp.gov.br/bitstream/123456789/12243/1/2S2022_Gleyse%20De%20Nazar%c3%a9%20Da%20Silva%20Barbosa_OD1237.pdf)

**SIGELOG, WMS e armazenagem no Exército**
- BDEx – [TCC sobre SIGELOG e controle físico](https://bdex.eb.mil.br/jspui/bitstream/123456789/11766/3/TCC_Rafael%20Ferreira.pdf)
- BDEx – [TCC sobre depósito de Classe II](https://bdex.eb.mil.br/jspui/bitstream/123456789/14243/1/TCC_%20Cap%20Int%20Leonardo%20Esteves%20Moreira_versao%20final.pdf)
- BDEx – [A atividade de armazenagem no Exército Brasileiro](https://bdex.eb.mil.br/jspui/bitstream/123456789/13235/1/A%20ATIVIDADE%20DE%20ARMAZENAGEM%20NO%20EX%c3%89RCITO%20BRASILEIRO.pdf)
- Governo de MG – [Cartilha de gestão de almoxarifados](https://www.mg.gov.br/sites/default/files/planejamento/documentos/gestao-de-logistica-e-patrimonio/gestao-de-suprimentos/cartilha_gestao_de_almoxarifados_-_final.pdf)

**Inventário**
- Omie – [Inventário rotativo](https://www.omie.com.br/blog/inventario-rotativo/)
- DHL – [Inventário de estoque](https://www.dhl.com/discover/pt-br/conselhos-de-comercio-eletronico/inventario-de-estoque)

**Segurança orgânica**
- BDEx – [Segurança orgânica (artigo ESAO)](https://bdex.eb.mil.br/jspui/bitstream/123456789/3133/1/Bruno%20Coelho_Esao.pdf)

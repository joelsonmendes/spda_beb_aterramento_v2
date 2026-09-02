# Laboratório Digital SPDA V2.3 — versão guiada

Esta versão foi redesenhada para **conduzir o aluno em cada card**, em vez de apenas apresentar campos.

## Padrão didático de cada etapa

Cada módulo apresenta seis cards fixos:

1. **O que é / Conceito**
2. **O que o aluno deve inserir**
3. **Como obter a informação / Fonte**
4. **Exemplo preenchido**
5. **Por que a informação importa**
6. **Critério para avançar**

O objetivo é fazer o aluno entender o dado antes de digitá-lo.

## Identidade visual

Foi inserida a **logo SENAI Hub — Inovação e Tecnologia** no cabeçalho e no rodapé.

## Módulos

- Localização + Ng
- Levantamento da edificação
- Análise orientada de risco
- Nível de proteção
- Captação
- Descidas
- Distância de separação
- BEP
- Aterramento
- DPS
- Validação final
- Caderno Técnico

## Recursos

- Progresso automático
- Cards de orientação
- Alertas de pendência
- Planta SVG da malha
- Diagrama SVG do BEP
- Visualização de hastes
- Fórmula de haste vertical
- Triagem de DPS
- Exportação JSON
- Salvamento local
- Caderno técnico por impressão/PDF
- Estrutura JSON preparada para integração futura ao PEI Alunos

## GitHub + Vercel

Envie:
- index.html
- styles.css
- app.js
- assets/senai-hub-logo.webp
- README.md
- vercel.json

Na Vercel:
- Framework: Other
- Build Command: vazio
- Output Directory: vazio

## Observação

A plataforma é educacional. Não substitui o gerenciamento completo de risco da NBR 5419-2, a consulta às edições oficiais das normas, projeto executivo, inspeção, ensaios ou responsabilidade técnica.


## Atualização V2.3 — Localização e Ng guiados

O módulo de Ng agora obriga o aluno a entender **de onde vem o valor** antes de digitá-lo.

A tela oferece três origens:
- ABNT NBR 5419-2 — Anexo F (fonte normativa principal);
- INPE — dados públicos de descargas atmosféricas (apoio geográfico/didático);
- valor didático fornecido pelo docente.

Para cada fonte a plataforma mostra um passo a passo de consulta.

O aluno registra:
- UF;
- município;
- latitude;
- longitude;
- Ng;
- unidade;
- referência exata;
- data da consulta;
- descrição de como encontrou o valor.

A etapa só fica completa quando Ng, fonte e método de obtenção estiverem registrados.


## Atualização V2.3 — Distância de separação guiada

A etapa de distância de separação deixou de apresentar apenas campos `ki`, `km`, `kc` e `l`.

Agora a plataforma ensina:

- **ki**: depende da classe do LPS selecionada;
- **km**: depende do material/meio de isolamento;
- **kc**: depende da distribuição da corrente de raio no sistema;
- **l**: comprimento ao longo da captação/descida, do ponto analisado ao ponto de equipotencialização ou aterramento mais próximo.

O aluno também precisa registrar:
- meio de separação;
- configuração da corrente;
- ponto analisado;
- fonte normativa dos coeficientes;
- como o comprimento `l` foi medido;
- observação técnica.

A ferramenta apresenta um tutor dinâmico que informa o que ainda falta antes de liberar/interpretrar o cálculo.

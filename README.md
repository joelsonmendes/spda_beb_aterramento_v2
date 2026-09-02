# Laboratório Digital SPDA V2 — GitHub / Vercel

Plataforma didática completa para Curso Técnico em Eletrotécnica.

## Fluxo
Localização + Ng → levantamento → risco orientado → nível/LPS → captação/descidas → distância de separação → BEP → aterramento → DPS energia → DPS sinal/dados → inspeção → caderno técnico → validação.

## Destaques da V2
- seleção UF/município e coordenadas;
- Rio Branco/AC possui um valor-semente atual para demonstração (Ng 14), que deve ser conferido no exemplar oficial;
- importação de tabela Ng autorizada em CSV/TXT/JSON (lon;lat;Ng);
- distinção explícita entre dado INPE didático/geográfico e Ng normativo da NBR 5419-2:2026;
- análise de risco orientada sem criar score fictício;
- simulador de malha e esfera rolante;
- calculadora de distância de separação com ki/km/kc/l informados pelo aluno;
- BEP interativo;
- haste + influência mútua + mini laboratório Wenner;
- comparador de três DPS com Uc, Up, In, Imax, Iimp, retaguarda, SCCR e fonte;
- DPS para Ethernet, RS-485, CFTV, telefonia, sensores e coaxial;
- checklist de inspeção;
- progresso/validação final;
- JSON preparado para futura importação no PEI;
- PDF via impressão do navegador e CSV de materiais.

## Ng e NBR 5419-2:2026
A plataforma não reproduz a tabela completa protegida por direitos autorais. Para análise normativa, confirme o Ng no Anexo F da edição vigente. O INPE disponibiliza um conjunto de dados Ng em grade 0,25° × 0,25°, útil como recurso geográfico/didático.

## Limites
Não substitui cálculo completo de risco, consulta à norma, projeto executivo, inspeção, ensaios, catálogos reais ou responsabilidade técnica.

## GitHub / Vercel
Envie `index.html`, `vercel.json` e `package.json`. Na Vercel use Framework Preset **Other**, sem build command. Também funciona no GitHub Pages.

## Fontes públicas
- ABNT Catálogo: https://www.abntcatalogo.com.br/
- INPE Dados Abertos / Tempo e Clima: https://www.gov.br/inpe/pt-br/acesso-a-informacao/dados-abertos/tempo-e-clima
- BIG/INPE — Densidade de Descargas Atmosféricas: https://data.inpe.br/geonetwork/
- ELAT/INPE: https://www.gov.br/inpe/pt-br/area-conhecimento/posgraduacao/cst/laboratorios/laboratorio-de-eletricidade-atmosferica-elat

Versão 2.0 — setembro/2026.

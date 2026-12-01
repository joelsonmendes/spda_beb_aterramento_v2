# Laboratório Digital SPDA · SENAI Hub

Laboratório educacional para SPDA, BEP, aterramento e DPS. Esta edição usa React e Next.js com exportação estática.

## Abrir offline no Windows

Extraia todo o ZIP em uma pasta. Em um computador com Node.js 20.9 ou superior já instalado, execute `Abrir_Laboratorio_Windows.cmd` e acesse `http://127.0.0.1:4173` no navegador. Mantenha a janela do servidor local aberta enquanto usa o laboratório. O pacote inclui a versão compilada em `out/`. O modo offline dispensa baixar dependências e usa apenas o servidor local. No Linux ou macOS, execute `node scripts/offline.mjs` a partir da pasta extraída.

O domínio e a porta identificam o armazenamento local do navegador. Para fins de histórico, exporte o JSON antes de trocar de computador ou de endereço. Use **Importar JSON** para recuperar os campos e as leituras no novo endereço. Os dados do HTML antigo, caso gravados via `file://`, ficam no armazenamento daquele endereço.

## Desenvolvimento e publicação

- Com Node.js 22.13 ou superior, execute `npm ci` para instalar as dependências e `npm run dev` para desenvolvimento.
- Execute `npm run build` para regenerar a pasta `out/`. Publique o conteúdo de `out/` como um site estático na raiz do domínio. Na Vercel, use o preset Next.js e o comando de build do projeto.
- `components/` contém o painel e os componentes React por etapa.
- `lib/engenharia.mjs` contém as equações independentes de interface.
- `lib/laboratorio.js` preserva o controlador dos formulários e dos diagramas da versão anterior, montado no ciclo de vida React.
- `public/assets/` contém marca e diagramas técnicos em WebP.

## Roteiro de uso

1. Registre geometria, localização e origem de Ng. Na aba Risco, informe Cᴅ e sua referência. A área de exposição equivalente Aᴅ e a frequência Nᴅ são calculadas em tempo real. Compare R e Rₜ do mesmo cenário, obtidos em análise externa.
2. Selecione uma classe de proteção documentada. Explore a malha preliminar e o corte de esfera rolante entre dois captores de mesma altura. Varie o vão, a altura das pontas e a do obstáculo.
3. Em BEP, marque os elementos aplicáveis ao cenário e descreva o tratamento de cada interface. O desenho representa relações de equipotencialização para discussão.
4. Em Aterramento, registre leituras Wenner com espaçamento, profundidade e resistência. Compare ρₐ para diferentes espaçamentos. Adote uma leitura quando o cenário justificar a aproximação por solo homogêneo. Ajuste número, comprimento, diâmetro e espaçamento das hastes. Compare a resistência da associação e as parcelas de corrente. Registre a resistência medida e as condições do ensaio.
5. Complete a triagem documental do DPS e abra o Caderno Técnico. Use **Salvar** para guardar os dados no armazenamento local do navegador, **Exportar JSON** para gerar o arquivo de dados, ou **Gerar PDF** para abrir o diálogo de impressão. Dados e imagens são locais. Mover a pasta ou mudar o navegador pode alterar o acesso aos registros locais.

## Modelos e limites

- Exposição direta: Aᴅ = L·W + 6H(L + W) + 9πH² e Nᴅ = Ng·Aᴅ·Cᴅ·10⁻⁶. Edificação retangular idealizada, com altura uniforme e terreno plano. Inclui apenas a contribuição geométrica de descargas diretas.
- Esfera: p = r − √[r² − (vão/2)²]. Verifica um obstáculo no centro do vão em corte bidimensional. Folga positiva significa que o obstáculo está abaixo do arco nesse corte.
- Wenner: ρₐ = 4πaR/[1 + 2a/√(a² + 4b²) − a/√(a² + b²)]. Leitura aparente em Ω·m, com correção geométrica para profundidade b no modelo de eletrodos pontuais. Para b = 0, recupera 2πaR. As leituras predefinidas são exemplos.
- Haste isolada: R₁ = ρ/(2πL)·[ln(8L/d) − 1], com diâmetro d, topo ao nível do solo e haste delgada.
- Hastes em linha: o termo mútuo a uma distância D é ρ/(4πL²) vezes a integral de (2L − u)/√(D² + u²), para 0 ≤ u ≤ 2L. A integral combina potencial direto e potencial de imagem para densidades de corrente uniformes em cada haste. O sistema linear resolve as correntes para V = 1 V em cada haste, e Rₑq = 1/ΣI. A aproximação pressupõe hastes idênticas e solo homogêneo isotrópico. Os limites L ≥ 20d e s ≥ máx(10d, L/10) são restrições do simulador. O modelo omite condutor enterrado, estratificação, resposta impulsiva e passo/toque.
- As etapas de risco, captação, separação, equipotencialização e DPS incluem registro e verificações parciais. O progresso mede o preenchimento. O aplicativo é educacional e não substitui projeto executivo, capacitação presencial obrigatória, inspeção, ensaios ou validação de segurança em campo.

## Referências técnicas

- [Catálogo ABNT](https://www.abntcatalogo.com.br/) · ABNT NBR 5419 partes 1 a 4, edições 2026, versões corrigidas. Consulte a edição aplicável e as condições particulares do projeto.
- IEEE Std 81-2012, seções 7.2.3 e 7.3.2, como referência das equações Wenner e de haste isolada.
- As quatro imagens WebP são esquemas técnicos produzidos para este laboratório, sem escala de instalação.

## Planta técnica

Abra **Planta técnica** no cabeçalho. Importe PDF, PNG, JPEG ou WebP e selecione a página, quando aplicável. O PDF é renderizado localmente no navegador. O leitor sugere valores numéricos presentes na camada de texto do PDF. Para imagens ou PDFs escaneados, marque as cotas visualmente.

1. Marque os dois extremos de uma cota conhecida e informe seu comprimento em metros.
2. Selecione **Conferir outra cota** e repita em um segundo trecho. Compare o desvio mostrado e confirme a escala após conferência.
3. Trace os vértices do contorno e do anel em sequência. Marque captores, descidas, hastes e BEP. Arraste vértices e componentes para ajustar.
4. Selecione **Imprimir memorial** para obter o desenho anotado, os quantitativos e as justificativas. O editor mantém o desenho e as marcações durante a sessão da página. Imprima o memorial antes de sair ou trocar a folha.

Os cálculos deste editor são geométricos e em projeção horizontal. As demais análises continuam nas etapas próprias do laboratório.

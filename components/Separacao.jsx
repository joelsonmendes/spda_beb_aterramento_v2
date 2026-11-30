export default function Separacao() {
  return (
    <section className="tab" id="tab-separacao" aria-labelledby="title-separacao">
  <div className="head"><div><p>ETAPA 07</p><h1 id="title-separacao">Distância de separação</h1></div><span>NBR 5419-3</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>Busca reduzir a possibilidade de centelhamento perigoso entre SPDA e partes internas/metálicas.</p></article>
    <article className="guide input"><b>INSIRA</b><p>ki, km, kc e comprimento l somente após identificá-los corretamente na norma.</p></article>
    <article className="guide source"><b>FÓRMULA</b><p>s = (ki/km) · kc · l</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>Se a distância existente for menor que s, a solução precisa ser revista.</p></article>
    <article className="guide why"><b>CUIDADO</b><p>A plataforma não preenche coeficientes automaticamente para evitar ensinar valores fora de contexto.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Ou faça o cálculo, ou registre no relatório que esta verificação ficou pendente para consulta normativa.</p></article>
  </div>
  <article className="panel">
    <h2>Entenda cada variável antes de calcular</h2>
    <div className="coef-grid">
      <article className="coef-card">
        <div className="coef-symbol">k<sub>i</sub></div>
        <div><b>Depende da classe do LPS</b><p>Representa a influência da classe de proteção escolhida no cálculo da distância de separação.</p><small><b>De onde obter?</b> Tabela/critério correspondente da edição vigente da NBR 5419-3.</small><small><b>Pergunta ao aluno:</b> Qual classe I, II, III ou IV foi definida anteriormente?</small></div>
      </article>
      <article className="coef-card">
        <div className="coef-symbol">k<sub>m</sub></div>
        <div><b>Depende do material isolante</b><p>Representa a capacidade de isolamento do meio existente entre o SPDA e a parte condutiva que queremos proteger contra centelhamento.</p><small><b>De onde obter?</b> Critério/tabela da NBR 5419-3 para o material de separação.</small><small><b>Pergunta ao aluno:</b> Entre o condutor do SPDA e a parte metálica existe ar, material sólido ou outra condição?</small></div>
      </article>
      <article className="coef-card">
        <div className="coef-symbol">k<sub>c</sub></div>
        <div><b>Depende da distribuição da corrente</b><p>Representa a parcela da corrente de raio que circula pelo trecho de captação/descida analisado.</p><small><b>De onde obter?</b> Critério de distribuição de corrente da NBR 5419-3, considerando a configuração das descidas e interligações.</small><small><b>Pergunta ao aluno:</b> A corrente possui um único caminho ou se divide entre várias descidas?</small></div>
      </article>
      <article className="coef-card">
        <div className="coef-symbol">l</div>
        <div><b>Comprimento do percurso</b><p>É o comprimento, em metros, medido ao longo do sistema de captação ou da descida desde o ponto onde s está sendo verificado até o ponto de equipotencialização ou aterramento mais próximo.</p><small><b>De onde obter?</b> Da própria planta/corte do projeto.</small><small><b>Pergunta ao aluno:</b> Qual é o caminho real da corrente desde este ponto até a equipotencialização/terra?</small></div>
      </article>
    </div>

    <div className="sep-example">
      <h3>Como o aluno deve pensar</h3>
      <div className="sep-flow">
        <div><b>1</b><span>Defina o ponto de análise</span><small>Ex.: tubulação metálica próxima de uma descida.</small></div>
        <i>→</i><div><b>2</b><span>Identifique a classe</span><small>Isso orienta k<sub>i</sub>.</small></div>
        <i>→</i><div><b>3</b><span>Identifique o meio</span><small>Isso orienta k<sub>m</sub>.</small></div>
        <i>→</i><div><b>4</b><span>Analise a corrente</span><small>Isso orienta k<sub>c</sub>.</small></div>
        <i>→</i><div><b>5</b><span>Meça o percurso</span><small>Esse é l.</small></div>
      </div>
    </div>

    <h2 className="topgap">Preencha somente depois de identificar a origem de cada valor</h2>
    <div className="form4">
      <label>k<sub>i</sub>
        <input id="ki" type="number" step="0.001" placeholder="Valor consultado" />
        <small className="field-help">Classe do LPS: <b id="kiClass">não definida</b></small>
      </label>
      <label>k<sub>m</sub>
        <input id="km" type="number" step="0.001" placeholder="Valor consultado" />
        <small className="field-help">Informe o material/meio abaixo.</small>
      </label>
      <label>k<sub>c</sub>
        <input id="kc" type="number" step="0.001" placeholder="Valor consultado" />
        <small className="field-help">Depende da divisão da corrente.</small>
      </label>
      <label>l (m)
        <input id="sepL" type="number" step="0.1" placeholder="Comprimento medido no projeto" />
        <small className="field-help">Medido ao longo do caminho do SPDA.</small>
      </label>

      <label>Meio de separação
        <select id="kmMedium"><option value="">Selecione...</option><option>Ar</option><option>Material sólido isolante</option><option>Construção multicamada</option><option>Outro — verificar na norma</option></select>
      </label>
      <label>Configuração de corrente
        <select id="kcContext"><option value="">Selecione...</option><option>Uma descida / caminho predominante</option><option>Várias descidas com divisão de corrente</option><option>Malha / rede de condutores</option><option>Geometria complexa — calcular por método apropriado</option></select>
      </label>
      <label>Ponto analisado<input id="sepPoint" placeholder="Ex.: eletrocalha a 0,35 m da descida D3" /></label>
      <label>Distância disponível (m)<input id="sepAvailable" type="number" step="0.01" placeholder="Distância física existente" /></label>

      <label className="span2">Fonte de k<sub>i</sub>, k<sub>m</sub> e k<sub>c</sub><input id="sepSource" placeholder="Ex.: NBR 5419-3:2026, seção/tabela consultada" /></label>
      <label className="span2">Como foi obtido l?<input id="sepLMethod" placeholder="Ex.: medido no corte desde o ponto analisado até o BEP/aterramento" /></label>
      <label className="span4">Observação técnica<textarea id="sepNote" rows="3" placeholder="Explique por que os coeficientes escolhidos representam esta situação."></textarea></label>
    </div>

    <div id="sepTutor" className="source-guide"></div>
    <div id="sepResult" className="assist"></div>
  </article>
    </section>
  );
}

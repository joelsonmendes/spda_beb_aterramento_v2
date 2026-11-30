export default function Localizacao() {
  return (
    <section className="tab active" id="tab-local" aria-labelledby="title-local">
  <div className="head"><div><p>ETAPA 01</p><h1 id="title-local">Localização e densidade de descargas Ng</h1></div><span>NBR 5419-2</span></div>

  <div className="guide-grid">
    <article className="guide concept"><b>O QUE É?</b><h3>Ng</h3><p>Densidade média anual de descargas atmosféricas para o solo, expressa em descargas/km²/ano.</p></article>
    <article className="guide input"><b>O QUE VOCÊ DEVE INSERIR?</b><p>UF, município, coordenadas, valor de Ng e a fonte usada.</p></article>
    <article className="guide source"><b>COMO OBTER?</b><p>Consulte o referência oficial indicada na edição aplicável da ABNT NBR 5419-2 e registre a fonte. Dados do INPE podem ser usados para apoio didático/geográfico.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>Rio Branco/AC → registre o Ng adotado, as coordenadas e “NBR 5419-2:2026” como fonte, após conferir a norma.</p></article>
    <article className="guide why"><b>POR QUE IMPORTA?</b><p>Ng participa da análise de risco. Quanto maior a incidência, maior pode ser a frequência esperada de eventos.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Você precisa informar um Ng maior que zero e escrever a fonte utilizada.</p></article>
  </div>

  <article className="panel">
    <h2>1. Primeiro escolha de onde virá o Ng</h2>
    <div className="source-cards" id="ngSources">
      <label className="source-option preferred">
        <input type="radio" name="ngSourceType" value="nbr" defaultChecked />
        <span className="source-icon">NBR</span>
        <span><b>ABNT NBR 5419-2 — referência oficial</b><small>Fonte normativa principal para o valor de Ng usado no projeto. O aluno deve consultar a edição vigente e registrar a referência.</small></span>
      </label>
      <label className="source-option">
        <input type="radio" name="ngSourceType" value="inpe" />
        <span className="source-icon">INPE</span>
        <span><b>INPE — Dados de descargas atmosféricas</b><small>Fonte pública de apoio geográfico/didático. O aluno pode consultar dados e mapas de Ng e depois registrar a fonte utilizada.</small></span>
      </label>
      <label className="source-option">
        <input type="radio" name="ngSourceType" value="teacher" />
        <span className="source-icon">DOC</span>
        <span><b>Valor fornecido pelo docente</b><small>Use somente quando o professor já tiver definido o Ng do exercício. O aluno ainda deve registrar que o valor foi fornecido para fins didáticos.</small></span>
      </label>
    </div>

    <div id="ngSourceGuide" className="source-guide"></div>

    <h2 className="topgap">2. Identifique a localização da obra</h2>
    <div className="form4">
      <label>UF<select id="uf"><option>AC</option><option>AM</option><option>RO</option><option>PA</option><option>MT</option><option>GO</option><option>DF</option><option>SP</option><option>MG</option><option>RJ</option><option>PR</option><option>SC</option><option>RS</option><option>Outro</option></select></label>
      <label>Município<input id="city" defaultValue="Rio Branco" /></label>
      <label>Latitude<input id="lat" type="number" step="0.000001" defaultValue="-9.97499" /></label>
      <label>Longitude<input id="lon" type="number" step="0.000001" defaultValue="-67.8243" /></label>
    </div>

    <h2 className="topgap">3. Registre o valor encontrado</h2>
    <div className="form4">
      <label>Ng adotado<input id="ng" type="number" step="0.1" placeholder="Digite o valor obtido na fonte escolhida" /></label>
      <label>Unidade<input id="ngUnit" defaultValue="descargas/km²/ano" readOnly /></label>
      <label className="span2">Referência exata usada<input id="ngSource" placeholder="Ex.: ABNT NBR 5419-2:2026, valor correspondente à localização" /></label>
      <label>Data da consulta<input id="ngDate" type="date" /></label>
      <label className="span3">Como você encontrou esse valor?<textarea id="ngMethod" rows="3" placeholder="Ex.: Localizei Rio Branco/AC na referência consultada, conferi a faixa/valor aplicável e registrei o Ng correspondente."></textarea></label>
    </div>

    <div className="ng-workflow">
      <div><b>LOCALIZAÇÃO</b><span>UF + município + coordenadas</span></div>
      <i>→</i>
      <div><b>FONTE</b><span>NBR / INPE / docente</span></div>
      <i>→</i>
      <div><b>Ng</b><span>valor + unidade</span></div>
      <i>→</i>
      <div><b>REGISTRO</b><span>referência + data + método</span></div>
    </div>
    <div className="assist" id="localAssist"></div>
  </article>
    </section>
  );
}

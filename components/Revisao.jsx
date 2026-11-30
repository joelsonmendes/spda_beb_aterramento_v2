export default function Revisao() {
  return (
    <section className="tab" id="tab-validacao" aria-labelledby="title-validacao">
  <div className="head"><div><p>ETAPA 11</p><h1 id="title-validacao">Validação final</h1></div><span id="finalTag">Em andamento</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>OBJETIVO</b><p>Revisar o que está completo antes da entrega.</p></article>
    <article className="guide input"><b>COMO USAR?</b><p>Clique em cada pendência para voltar ao módulo correspondente.</p></article>
    <article className="guide source"><b>CRITÉRIO</b><p>A plataforma verifica preenchimento e coerência básica, não aprovação normativa.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>“Ng sem fonte” é uma pendência documental.</p></article>
    <article className="guide why"><b>POR QUE?</b><p>Ensina rastreabilidade e disciplina de projeto.</p></article>
    <article className="guide next"><b>CONCLUSÃO</b><p>Quando tudo estiver atendido, gere JSON e PDF para revisão do docente.</p></article>
  </div>
  <article className="panel"><div id="validation"></div></article>
    </section>
  );
}

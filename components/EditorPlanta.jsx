'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { calibration, distance, polygonMetrics } from '../lib/planta.mjs';

const types = {
  captor: { name:'Captor', code:'C', color:'#08708a' },
  descida: { name:'Descida', code:'D', color:'#b45309' },
  haste: { name:'Haste', code:'H', color:'#047857' },
  bep: { name:'BEP', code:'B', color:'#7c3aed' },
};
const tools = { scale:'Calibrar escala', check:'Conferir outra cota', outline:'Traçar contorno',
  ring:'Traçar anel de aterramento', ...Object.fromEntries(Object.entries(types).map(([key,v])=>[key,v.name])) };
const fmt = (v,d=2) => v.toLocaleString('pt-BR',{maximumFractionDigits:d,minimumFractionDigits:d});
const xy = points => points.map(p=>[p.x,p.y].join(',')).join(' ');
const empty = () => ({ scale:[], check:[], outline:[], ring:[], items:[], meters:'', checkMeters:'', accepted:false });
const mime = /^(image\/(png|jpeg|webp)|application\/pdf)$/;

async function readImage(file) {
  const bitmap = await createImageBitmap(file);
  try {
    const factor = Math.min(1, 2400/Math.max(bitmap.width,bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(bitmap.width*factor));
    canvas.height = Math.max(1,Math.round(bitmap.height*factor));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    return {width:canvas.width,height:canvas.height,src:canvas.toDataURL('image/webp',.9),labels:[]};
  } finally { bitmap.close(); }
}

async function readPdfPage(documentPdf, pageNumber) {
  const page = await documentPdf.getPage(pageNumber);
  const natural = page.getViewport({scale:1});
  const viewport = page.getViewport({scale:1800/Math.max(natural.width,natural.height)});
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1,Math.ceil(viewport.width));
  canvas.height = Math.max(1,Math.ceil(viewport.height));
  await page.render({canvas,canvasContext:canvas.getContext('2d'),viewport}).promise;
  const content = await page.getTextContent();
  const labels = [...new Set(content.items.map(item=>item.str?.trim())
    .filter(label=>label && label.length<=24 && /^\d+(?:[.,]\d+)?(?:\s*(?:m|cm|mm))?$/i.test(label)))].slice(0,40);
  return {width:canvas.width,height:canvas.height,src:canvas.toDataURL('image/webp',.92),labels};
}

export default function Editor() {
  const [sheet,setSheet] = useState(null);
  const [model,setModel] = useState(empty);
  const [mode,setMode] = useState('scale');
  const [active,setActive] = useState(null);
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  const [pageNumber,setPageNumber] = useState(1);
  const [pages,setPages] = useState(1);
  const [zoom,setZoom] = useState(1);
  const pdf = useRef(null);
  const drag = useRef(null);
  const ignoreClick = useRef(0);
  const sequence = useRef(0);

  const ratio = calibration(model.scale,model.meters);
  const verification = ratio && model.check.length===2 && +model.checkMeters>0
    ? distance(...model.check)*ratio : null;
  const discrepancy = verification===null ? null : 100*(verification/+model.checkMeters-1);
  const ready = Boolean(ratio && verification>0 && model.accepted);
  const footprint = polygonMetrics(model.outline);
  const ring = polygonMetrics(model.ring);
  const selected = model.items.find(item=>item.id===active);

  function installSheet(data,name) {
    setSheet({...data,name}); setModel(empty()); setActive(null); setMode('scale'); setZoom(1);
  }

  async function load(file) {
    if (!file) return;
    if (!mime.test(file.type) || file.size>25*1024*1024) {
      setMessage('Selecione PDF, PNG, JPEG ou WebP de até 25 MB.'); return;
    }
    if (sheet && !window.confirm('Substituir a planta e as marcações atuais?')) return;
    setBusy(true); setMessage('');
    let newPdf;
    try {
      if (file.type==='application/pdf') {
        const library = await import('pdfjs-dist');
        library.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs',import.meta.url).toString();
        newPdf = await library.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
      }
      const data = newPdf ? await readPdfPage(newPdf,1) : await readImage(file);
      await pdf.current?.destroy();
      pdf.current = newPdf ?? null;
      setPages(newPdf?.numPages ?? 1); setPageNumber(1);
      installSheet(data,file.name);
      setMessage('Marque dois pontos de uma cota conhecida.');
    } catch {
      await newPdf?.destroy().catch(()=>{});
      setMessage('O arquivo não pôde ser aberto. Verifique o formato e a proteção do PDF.');
    } finally { setBusy(false); }
  }
  async function changePage(number) {
    if (number===pageNumber || !pdf.current) return;
    if (!window.confirm('Trocar a página e limpar as marcações atuais?')) return;
    setBusy(true);
    try { installSheet(await readPdfPage(pdf.current,number),sheet.name); setPageNumber(number); }
    catch { setMessage('Não foi possível carregar a página escolhida.'); }
    finally { setBusy(false); }
  }
  function example() {
    if (sheet && !window.confirm('Substituir a planta e as marcações atuais?')) return;
    pdf.current?.destroy().catch(()=>{});
    pdf.current=null;
    const outline=[{x:140,y:130},{x:740,y:130},{x:740,y:530},{x:140,y:530}];
    installSheet({width:880,height:660,src:'/assets/planta-exemplo.svg',labels:['30 m','20 m']},'Galpão didático');
    setModel({...empty(),scale:outline.slice(0,2),check:outline.slice(1,3),outline,meters:'30',checkMeters:'20'});
    setPages(1);setPageNumber(1);
    setMessage('Exemplo de 30 × 20 m. Confira a escala e marque os componentes.');
  }
  function point(event,svg) {
    const p = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return {x:Math.min(sheet.width,Math.max(0,p.x)),y:Math.min(sheet.height,Math.max(0,p.y))};
  }
  function addPoint(event) {
    if (busy || performance.now()<ignoreClick.current) return;
    const p = point(event,event.currentTarget);
    if (types[mode]) {
      const id = ++sequence.current;
      setModel(current=>({...current,items:[...current.items,{...p,id,type:mode}]}));setActive(id);
      return;
    }
    setModel(current=>{
      const pair = mode==='scale'||mode==='check';
      const old = current[mode];
      if (!pair && old.length>=200) return current;
      return {...current,...(pair?{accepted:false}:{}),[mode]:[...(pair&&old.length===2?[]:old),p]};
    });
  }
  function move(event) {
    if (!drag.current) return;
    const {kind,index} = drag.current;
    const p = point(event,event.currentTarget);
    setModel(current=>({...current,
      ...(kind==='scale'||kind==='check'?{accepted:false}:{}),
      [kind]:current[kind].map((item,i)=>i===index?{...item,...p}:item)}));
  }
  function handle(pointValue,kind,index,color,label) {
    return <g key={index} onClick={e=>{e.stopPropagation();if(kind==='items')setActive(pointValue.id);}}
      onPointerDown={e=>{
        e.stopPropagation();if(busy)return;drag.current={kind,index};
        e.currentTarget.ownerSVGElement.setPointerCapture(e.pointerId);
        if(kind==='items')setActive(pointValue.id);
      }}>
      <circle cx={pointValue.x} cy={pointValue.y} r={7} fill={color} stroke="white" strokeWidth="2" />
      {label && <text x={pointValue.x+11} y={pointValue.y-9} fill={color}
        stroke="white" strokeWidth="3" paintOrder="stroke" fontSize="15" fontWeight="800">{label}</text>}
    </g>;
  }
  const counts = Object.keys(types).map(type=>[type,model.items.filter(item=>item.type===type).length]);
  return <div className="plan-workspace">
    <header className="plan-header"><div><Link href="/">← Laboratório SPDA</Link><h1>Planta técnica</h1></div>
      <div className="plan-actions">
        <label className="btn plan-import">Importar planta<input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" disabled={busy}
          onChange={e=>{load(e.target.files[0]);e.target.value='';}} /></label>
        <button className="btn ghost" disabled={busy} onClick={example}>Abrir exemplo</button>
        <button className="btn ghost" disabled={!ready||!footprint} onClick={()=>window.print()}>Imprimir memorial</button>
      </div>
    </header>
    <p className="plan-message" role="status">{busy?'Processando a planta…':message||'Importe um desenho ou explore o galpão de exemplo.'}</p>
    <div className="plan-layout">
      <aside className="plan-tools">
        <h2>Marcações</h2>
        {Object.entries(tools).map(([id,label])=><button key={id} disabled={!sheet||busy}
          aria-pressed={mode===id} onClick={()=>setMode(id)}>{label}</button>)}
        <div className="plan-edit">
          <button className="btn ghost" disabled={!sheet||busy} onClick={()=>setModel(current=>({...current,
            ...(mode==='scale'||mode==='check'?{accepted:false}:{}),
            [types[mode]?'items':mode]:types[mode]?current.items.filter((item,i)=>i!==current.items.findLastIndex(item=>item.type===mode)):current[mode].slice(0,-1)}))}>Desfazer último ponto</button>
          {selected && <button className="btn ghost" onClick={()=>{setModel(current=>({...current,items:current.items.filter(item=>item.id!==active)}));setActive(null);}}>Excluir {types[selected.type].code}{selected.id}</button>}
        </div>
      </aside>
      <div className="plan-center">
        {sheet && <div className="plan-toolbar"><strong>{sheet.name}</strong>
          {pages>1 && <label>Página<select aria-label="Página" value={pageNumber} disabled={busy} onChange={e=>changePage(+e.target.value)}>
            {Array.from({length:pages},(_,i)=><option key={i+1}>{i+1}</option>)}</select></label>}
          <label>Zoom<select aria-label="Zoom" value={zoom} onChange={e=>setZoom(+e.target.value)}><option value="1">100%</option><option value="1.5">150%</option><option value="2">200%</option></select></label>
        </div>}
        <div className="plan-canvas">{sheet ? <svg role="img" aria-label="Planta e marcações do projeto" viewBox={`0 0 ${sheet.width} ${sheet.height}`}
          style={{width:`${100*zoom}%`}} onClick={addPoint} onPointerMove={move}
          onPointerUp={e=>{if(drag.current){ignoreClick.current=performance.now()+120;drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}}
          onPointerCancel={()=>{drag.current=null;}}>
          <image href={sheet.src} width={sheet.width} height={sheet.height} />
          {['outline','ring','scale','check'].map((kind,i)=>{
            const color=['#08708a','#047857','#b45309','#7c3aed'][i];
            const lineProps={points:xy(model[kind]),fill:'none',stroke:color,strokeWidth:3,vectorEffect:'non-scaling-stroke'};
            return <g key={kind}>
              {(kind==='outline'||kind==='ring')&&model[kind].length>=3?<polygon {...lineProps}/>:<polyline {...lineProps}/>}
              {model[kind].map((p,j)=>handle(p,kind,j,color,String(j+1)))}
            </g>;
          })}
          {model.items.map((item,i)=>handle(item,'items',i,types[item.type].color,types[item.type].code+item.id))}
        </svg> : <div className="plan-empty"><h2>Importe a planta do projeto</h2><p>PDF, PNG, JPEG ou WebP. Os arquivos são processados no navegador.</p></div>}</div>
        {sheet && <div className="plan-readings"><strong>{tools[mode]}</strong><span> Clique para marcar e arraste os pontos para ajustar.</span>
          {!!sheet.labels.length && <details><summary>Possíveis cotas encontradas no texto</summary><p>{sheet.labels.join(' · ')}</p><small>Confira a unidade e escolha os pontos correspondentes no desenho.</small></details>}
        </div>}
      </div>
      <section className="plan-results">
        <h2>Escala e conferência</h2>
        <label>Cota de calibração (m)<input type="number" min="0" step="any" value={model.meters}
          onChange={e=>setModel({...model,meters:e.target.value,accepted:false})}/></label>
        <label>Segunda cota conhecida (m)<input type="number" min="0" step="any" value={model.checkMeters}
          onChange={e=>setModel({...model,checkMeters:e.target.value,accepted:false})}/></label>
        <p>{ratio ? `Escala: ${fmt(ratio,6)} m por unidade do desenho` : 'Marque dois pontos e informe a cota conhecida.'}</p>
        {discrepancy!==null && <p>Segunda medida calculada: <b>{fmt(verification)} m</b> · desvio de <b>{fmt(discrepancy)}%</b>.</p>}
        <label className="plan-confirm"><input type="checkbox" disabled={!(verification>0)} checked={model.accepted}
          onChange={e=>setModel({...model,accepted:e.target.checked})}/> Conferi a segunda cota e confirmo a escala</label>
        <h2>Memória de cálculo</h2>
        <p className="plan-report-source">{sheet ? `${sheet.name} · página ${pageNumber}` : 'Nenhuma planta carregada'}</p>
        {ready ? <>
          <p><b>Escala:</b> {fmt(+model.meters)} m ÷ {fmt(distance(...model.scale))} unidades = {fmt(ratio,6)} m/unidade. A escala converte as distâncias do desenho em distâncias físicas.</p>
          {footprint ? <dl><dt>Área em planta</dt><dd>{fmt(footprint.area)} unid.² × ({fmt(ratio,6)} m/unid.)² = <b>{fmt(footprint.area*ratio**2)} m²</b>. Calculada pelas coordenadas dos vértices para registrar a projeção horizontal.</dd>
            <dt>Perímetro</dt><dd>{fmt(footprint.perimeter)} unid. × {fmt(ratio,6)} m/unid. = <b>{fmt(footprint.perimeter*ratio)} m</b>. A soma dos lados permite estimar o contorno percorrido.</dd></dl> :
            <p>Trace um polígono com pelo menos três vértices e sem cruzamentos para calcular área e perímetro.</p>}
          <dl><dt>Trajeto do anel</dt><dd>{ring ? <>{fmt(ring.perimeter)} unid. × {fmt(ratio,6)} m/unid. = <b>{fmt(ring.perimeter*ratio)} m</b>. Comprimento da projeção do trajeto fechado indicado pelo técnico.</> : 'Trace o trajeto fechado do anel para estimar o comprimento em planta.'}</dd></dl>
        </> : <p>Calibre a planta e confirme a segunda cota para liberar os quantitativos em metros.</p>}
        <h3>Componentes lançados</h3>
        <ul>{counts.map(([type,count])=><li key={type}>{types[type].name} · {count}</li>)}</ul>
        <p className="plan-limit">Pré-dimensionamento geométrico. A seleção da classe, a cobertura dos captores, os comprimentos verticais, a análise de risco e o aterramento elétrico requerem dados adicionais e revisão técnica.</p>
      </section>
    </div>
  </div>;
}

'use client';

import Link from 'next/link';
import { memo, useEffect, useRef, useState } from 'react';
import { iniciarLaboratorio } from '../lib/laboratorio';
import Localizacao from './Localizacao';
import Levantamento from './Levantamento';
import Risco from './Risco';
import Nivel from './Nivel';
import Captacao from './Captacao';
import Descidas from './Descidas';
import Separacao from './Separacao';
import Bep from './Bep';
import Aterramento from './Aterramento';
import Dps from './Dps';
import Revisao from './Revisao';
import Caderno from './Caderno';

const etapas = [
  ['local', 'Localização + Ng'],
  ['levantamento', 'Levantamento'],
  ['risco', 'Risco'],
  ['nivel', 'Nível de proteção'],
  ['captacao', 'Captação'],
  ['descidas', 'Descidas'],
  ['separacao', 'Distância'],
  ['bep', 'BEP'],
  ['terra', 'Aterramento'],
  ['dps', 'DPS'],
  ['validacao', 'Revisão técnica'],
  ['relatorio', 'Caderno Técnico'],
];

const Etapas = memo(function Etapas() {
  return (
    <main id="conteudo">
            <Localizacao />
            <Levantamento />
            <Risco />
            <Nivel />
            <Captacao />
            <Descidas />
            <Separacao />
            <Bep />
            <Aterramento />
            <Dps />
            <Revisao />
            <Caderno />
    </main>
  );
});

export default function Laboratorio() {
  const root = useRef(null);
  const controller = useRef(null);
  const [active, setActive] = useState('local');

  useEffect(() => {
    const instance = iniciarLaboratorio(root.current, setActive);
    controller.current = instance;
    return () => {
      instance.dispose();
      controller.current = null;
    };
  }, []);

  return (
    <div ref={root} className="laboratorio">
      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
      <header className="top">
        <div className="brand">
          <img src="./assets/senai-hub-logo.webp" alt="SENAI Hub — Inovação e Tecnologia" />
          <div><strong>Laboratório SPDA</strong><span>BEP · Aterramento · DPS</span></div>
        </div>
        <div className="actions">
          <Link className="btn ghost plan-link" href="/planta">Planta técnica</Link>
          <button type="button" id="save" className="btn ghost">Salvar projeto</button>
          <button type="button" id="importJson" className="btn ghost">Importar JSON</button>
          <input id="projectFile" type="file" accept=".json,application/json" hidden />
          <button type="button" id="exportJson" className="btn ghost">Exportar JSON</button>
          <button type="button" id="print" className="btn">Gerar PDF</button>
          <output id="saveStatus" role="status" />
        </div>
      </header>
      <aside aria-label="Situação da auditoria técnica" style={{margin:"12px auto",padding:"12px 16px",border:"1px solid #36d4a0",borderRadius:12,background:"#102b2c",color:"#eff7ff",display:"flex",alignItems:"center",gap:12,maxWidth:1140}}>
        <svg viewBox="0 0 48 48" width="36" height="36" fill="none" stroke="#36d4a0" strokeWidth="3" aria-hidden="true"><path d="M24 3 42 10v13c0 12-10 19-18 22C16 42 6 35 6 23V10Z"/><path d="m15 24 6 6 13-14"/></svg>
        <div><strong style={{color:"#8df2ce"}}>SENAI HUB TECH TOOLS · CÁLCULOS TESTADOS</strong><br/><small>SPDA-AUD-2026-12-09-01 · Wenner, exposição geométrica, hastes em linha, esfera, separação e estimativa de descidas. Homologação integral pendente.</small><br/><small><a style={{color:"#8df2ce"}} href="https://abntcatalogo.com.br/" target="_blank" rel="noopener noreferrer">ABNT NBR 5419:2026</a> · <a style={{color:"#8df2ce"}} href="https://standards.ieee.org/ieee/81/11218/" target="_blank" rel="noopener noreferrer">IEEE 81-2025</a> · Uso educacional, sem certificação normativa.</small></div>
      </aside>
      <div className="warning">Uso educacional. Projeto executivo, capacitação presencial obrigatória, inspeção e validação em campo exigem procedimentos próprios.</div>
      <div className="shell">
        <aside>
          <div className="progressbox">
            <small>Preenchimento</small><strong id="pct">0%</strong>
            <div className="bar" aria-hidden="true"><i id="bar" /></div>
            <span id="pend">Comece pela localização.</span>
          </div>
          <nav aria-label="Etapas do laboratório">
            {etapas.map(([id, label], index) => (
              <button
                key={id}
                type="button"
                className={active === id ? 'nav active' : 'nav'}
                aria-current={active === id ? 'step' : undefined}
                aria-controls={'tab-' + id}
                onClick={() => controller.current?.go(id)}
              >
                <span className="nav-number">{String(index + 1).padStart(2, '0')}</span>
                {label}
              </button>
            ))}
          </nav>
        </aside>
        <Etapas />
      </div>
      <footer>
        <img src="./assets/senai-hub-logo.webp" alt="SENAI Hub" />
        <div><strong>Laboratório Digital SPDA</strong><span>Ensino Técnico em Eletrotécnica</span></div>
      </footer>
    </div>
  );
}

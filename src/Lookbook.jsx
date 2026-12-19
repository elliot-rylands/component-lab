import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Checkbox from './components/Checkbox';
import Badge from './components/Badge';
import Textarea from './components/Textarea';
import Select from './components/Select';
import Card from './components/Card';
import Toggle from './components/Toggle';
import './Lookbook.css';

const COMPONENTS = [
  { id: 'button', name: 'Button', component: Button },
  { id: 'input', name: 'Input', component: Input },
  { id: 'textarea', name: 'Textarea', component: Textarea },
  { id: 'select', name: 'Select', component: Select },
  { id: 'checkbox', name: 'Checkbox', component: Checkbox },
  { id: 'badge', name: 'Badge', component: Badge },
  { id: 'card', name: 'Card', component: Card },
  { id: 'toggle', name: 'Toggle', component: Toggle },
];

const PRESETS = {
  cover: {
    '--bg': '#0a0a12',
    '--surface': '#161622',
    '--border': 'rgba(255,255,255,0.08)',
    '--text': '#f5f5f7',
    '--muted': '#8e8e93',
    '--accent': '#a78bfa',
    '--glow': '0 0 24px rgba(167, 139, 250, 0.4)',
  },
  light: {
    '--bg': '#fafafa',
    '--surface': '#ffffff',
    '--border': '#e5e5ea',
    '--text': '#1d1d1f',
    '--muted': '#6e6e73',
    '--accent': '#7f56d9',
    '--glow': 'none',
  },
};

export default function Lookbook() {
  const [activeId, setActiveId] = useState('button');
  const [preset, setPreset] = useState('cover');
  const [customCss, setCustomCss] = useState('');
  const [propsText, setPropsText] = useState('{}');

  const Active = COMPONENTS.find((c) => c.id === activeId)?.component ?? Button;

  let parsedProps = {};
  try {
    parsedProps = JSON.parse(propsText || '{}');
  } catch {
    /* ignore */
  }

  const styleVars = PRESETS[preset];

  return (
    <div className="lb" style={styleVars}>
      <aside className="lb__sidebar">
        <div className="lb__brand">
          <span className="lb__eyebrow">ELLIOT-RYLANDS</span>
          <h1 className="lb__title">Component Lab</h1>
        </div>
        <nav className="lb__nav">
          {COMPONENTS.map((c) => (
            <button
              key={c.id}
              className={`lb__nav-item ${activeId === c.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </nav>
        <div className="lb__presets">
          <p className="lb__label">Preset</p>
          {Object.keys(PRESETS).map((p) => (
            <button
              key={p}
              className={`lb__preset ${preset === p ? 'is-active' : ''}`}
              onClick={() => setPreset(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </aside>

      <main className="lb__canvas">
        <div className="lb__stage">
          <div className="lb__frame">
            <Active {...parsedProps} />
          </div>
        </div>
      </main>

      <aside className="lb__inspector">
        <div className="lb__inspector-section">
          <p className="lb__label">Props (JSON)</p>
          <textarea
            className="lb__editor"
            value={propsText}
            onChange={(e) => setPropsText(e.target.value)}
            rows={8}
            spellCheck={false}
          />
        </div>
        <div className="lb__inspector-section">
          <p className="lb__label">Custom CSS</p>
          <textarea
            className="lb__editor"
            value={customCss}
            onChange={(e) => setCustomCss(e.target.value)}
            placeholder=".lb__frame button { box-shadow: var(--glow); }"
            rows={8}
            spellCheck={false}
          />
        </div>
      </aside>

      {customCss ? <style>{customCss}</style> : null}
    </div>
  );
}

import { useState, useMemo, useRef } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Checkbox from './components/Checkbox';
import Badge from './components/Badge';
import Textarea from './components/Textarea';
import Select from './components/Select';
import Card from './components/Card';
import Toggle from './components/Toggle';
import Avatar from './components/Avatar';
import Tag from './components/Tag';
import Radio from './components/Radio';
import Slider from './components/Slider';
import Progress from './components/Progress';
import './Lookbook.css';

const COMPONENTS = [
  { id: 'button', name: 'Button', component: Button, defaults: { hierarchy: 'primary', size: 'md', children: 'Button CTA' }, controls: [
    { key: 'hierarchy', type: 'select', options: ['primary', 'secondary-gray', 'secondary-color', 'tertiary-gray', 'link-color'] },
    { key: 'size', type: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    { key: 'children', type: 'text', label: 'Label' },
    { key: 'destructive', type: 'checkbox' },
    { key: 'disabled', type: 'checkbox' },
  ]},
  { id: 'input', name: 'Input', component: Input, defaults: { size: 'md', label: 'Email', placeholder: 'you@example.com' }, controls: [
    { key: 'size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'label', type: 'text' },
    { key: 'placeholder', type: 'text' },
    { key: 'hint', type: 'text' },
    { key: 'error', type: 'text' },
    { key: 'disabled', type: 'checkbox' },
  ]},
  { id: 'textarea', name: 'Textarea', component: Textarea, defaults: { label: 'Description', placeholder: 'Tell us more' }, controls: [
    { key: 'label', type: 'text' },
    { key: 'placeholder', type: 'text' },
    { key: 'hint', type: 'text' },
    { key: 'error', type: 'text' },
    { key: 'rows', type: 'number' },
  ]},
  { id: 'select', name: 'Select', component: Select, defaults: { label: 'Role', options: ['Designer', 'Engineer', 'PM'] }, controls: [
    { key: 'label', type: 'text' },
    { key: 'placeholder', type: 'text' },
    { key: 'error', type: 'text' },
  ]},
  { id: 'checkbox', name: 'Checkbox', component: Checkbox, defaults: { label: 'Remember me', checked: true }, controls: [
    { key: 'label', type: 'text' },
    { key: 'supportingText', type: 'text' },
    { key: 'checked', type: 'checkbox' },
    { key: 'disabled', type: 'checkbox' },
  ]},
  { id: 'badge', name: 'Badge', component: Badge, defaults: { color: 'primary', children: 'New' }, controls: [
    { key: 'color', type: 'select', options: ['gray', 'primary', 'error', 'success', 'warning'] },
    { key: 'children', type: 'text', label: 'Text' },
  ]},
  { id: 'card', name: 'Card', component: Card, defaults: { variant: 'media', title: 'Component Lab', subtitle: 'Figma buttons that click', children: 'Live preview surface.', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80' }, controls: [
    { key: 'variant', type: 'select', options: ['basic', 'media', 'cta', 'media-cta'] },
    { key: 'title', type: 'text' },
    { key: 'subtitle', type: 'text' },
    { key: 'children', type: 'text', label: 'Body' },
    { key: 'image', type: 'text', label: 'Image URL' },
    { key: 'cta', type: 'text', label: 'Button label' },
  ]},
  { id: 'toggle', name: 'Toggle', component: Toggle, defaults: { label: 'Notifications', checked: true }, controls: [
    { key: 'label', type: 'text' },
    { key: 'supportingText', type: 'text' },
    { key: 'checked', type: 'checkbox' },
  ]},

  { id: 'avatar', name: 'Avatar', component: Avatar, defaults: { name: 'ER', size: 'md' }, controls: [
    { key: 'name', type: 'text' },
    { key: 'size', type: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    { key: 'src', type: 'text', label: 'Image URL' },
  ]},
  { id: 'tag', name: 'Tag', component: Tag, defaults: { children: 'Design', color: 'primary' }, controls: [
    { key: 'children', type: 'text', label: 'Text' },
    { key: 'color', type: 'select', options: ['gray', 'primary', 'error', 'success'] },
  ]},
  { id: 'radio', name: 'Radio', component: Radio, defaults: { label: 'Option A', checked: true }, controls: [
    { key: 'label', type: 'text' },
    { key: 'checked', type: 'checkbox' },
    { key: 'disabled', type: 'checkbox' },
  ]},
  { id: 'slider', name: 'Slider', component: Slider, defaults: { label: 'Volume', value: 60 }, controls: [
    { key: 'label', type: 'text' },
    { key: 'value', type: 'number' },
    { key: 'min', type: 'number' },
    { key: 'max', type: 'number' },
  ]},
  { id: 'progress', name: 'Progress', component: Progress, defaults: { label: 'Uploading', value: 45 }, controls: [
    { key: 'label', type: 'text' },
    { key: 'value', type: 'number' },
    { key: 'max', type: 'number' },
  ]},];

const PATTERNS = {
  cover: { name: 'Cover', tokens: { '--bg': '#0a0a12', '--surface': '#161622', '--border': 'rgba(255,255,255,0.12)', '--text': '#f2f2f7', '--muted': '#a1a1aa', '--accent': '#a78bfa', '--accent-glow': '0 0 24px rgba(167,139,250,0.45)', '--primary': '#a78bfa', '--radius': '12px' } },
  light: { name: 'Light', tokens: { '--bg': '#fafafa', '--surface': '#ffffff', '--border': '#e5e5ea', '--text': '#1d1d1f', '--muted': '#6e6e73', '--accent': '#7f56d9', '--accent-glow': 'none', '--primary': '#7f56d9', '--radius': '8px' } },
  govuk: { name: 'GOV.UK', tokens: { '--bg': '#f3f2f1', '--surface': '#ffffff', '--border': '#b1b4b6', '--text': '#0b0c0c', '--muted': '#505a5f', '--accent': '#1d70b8', '--accent-glow': 'none', '--primary': '#00703c', '--radius': '0' } },
};

export default function Lookbook() {
  const [activeId, setActiveId] = useState('button');
  const [patternId, setPatternId] = useState('cover');
  const [props, setProps] = useState(COMPONENTS[0].defaults);
  const [customTokens, setCustomTokens] = useState({});
  const [newPatternName, setNewPatternName] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [codeHeight, setCodeHeight] = useState(160);

  const [appliedBehaviors, setAppliedBehaviors] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [pendingTrigger, setPendingTrigger] = useState('hover');
  const JUICE = [
    { id: 'lift', label: 'Lift', category: 'hover' , target: 'transform' },
    { id: 'grow', label: 'Grow', category: 'hover' , target: 'scale' },
    { id: 'shadow', label: 'Shadow', category: 'hover' , target: 'shadow' },
    { id: 'glow', label: 'Glow', category: 'hover' , target: 'glow' },
    { id: 'radius', label: 'Radius', category: 'hover' , target: 'border-radius' },
    { id: 'pill', label: 'Pill', category: 'hover' , target: 'border-radius' },
    { id: 'nudge', label: 'Nudge', category: 'hover' , target: 'transform' },
    { id: 'underline', label: 'Underline', category: 'hover' , target: 'text' },
    { id: 'spin', label: 'Spin', category: 'hover' , target: 'transform' },
    { id: 'tilt', label: 'Tilt', category: 'hover' , target: '3D' },
    { id: 'magnetic', label: 'Magnetic', category: 'hover' , target: 'scale' },
    { id: 'shine', label: 'Shine', category: 'hover' , target: 'overlay' },
    { id: 'spotlight', label: 'Spotlight', category: 'hover' , target: 'overlay' },
    { id: 'beam', label: 'Beam', category: 'hover' , target: 'border' },
    { id: 'holo', label: 'Holo', category: 'hover' , target: 'background' },
    { id: 'sparkle', label: 'Sparkle', category: 'hover' , target: 'glow' },
    { id: 'sink', label: 'Sink', category: 'press' , target: 'transform' },
    { id: 'pop', label: 'Pop', category: 'press' , target: 'scale' },
    { id: 'squish', label: 'Squish', category: 'press' , target: 'transform' },
    { id: 'ripple', label: 'Ripple', category: 'press' , target: 'shadow' },
    { id: 'ring', label: 'Ring', category: 'press' , target: 'border' },
    { id: 'shake', label: 'Shake', category: 'press' , target: 'animation' },
    { id: 'confetti', label: 'Confetti', category: 'press' , target: 'animation' },
    { id: 'fade', label: 'Fade', category: 'enter' , target: 'opacity' },
    { id: 'rise', label: 'Rise', category: 'enter' , target: 'transform' },
    { id: 'slide', label: 'Slide', category: 'enter' , target: 'transform' },
    { id: 'zoom', label: 'Zoom', category: 'enter' , target: 'scale' },
    { id: 'blur', label: 'Blur', category: 'enter' , target: 'filter' },
    { id: 'drop', label: 'Drop', category: 'enter' , target: 'transform' },
    { id: 'flip', label: 'Flip', category: 'enter' , target: '3D' },
    { id: 'wipe', label: 'Wipe', category: 'enter' , target: 'clip' },
    { id: 'stagger', label: 'Stagger', category: 'enter' , target: 'timing' },
    { id: 'reveal', label: 'Reveal', category: 'scroll' , target: 'opacity' },
    { id: 'stagger', label: 'Stagger', category: 'scroll' , target: 'timing' },
    { id: 'parallax', label: 'Parallax', category: 'scroll' , target: 'transform' },
    { id: 'scale', label: 'Scale', category: 'scroll' , target: 'scale' },
    { id: 'fade', label: 'Fade', category: 'scroll' , target: 'opacity' },
    { id: 'rotate', label: 'Rotate', category: 'scroll' , target: 'transform' },
    { id: 'drift', label: 'Drift', category: 'scroll' , target: 'transform' },
    { id: 'focus', label: 'Focus', category: 'scroll' , target: 'outline' },
    { id: 'free', label: 'Free', category: 'drag' , target: 'cursor' },
    { id: 'snap', label: 'Snap', category: 'drag' , target: 'transform' },
    { id: 'x', label: 'X', category: 'drag' , target: 'transform' },
    { id: 'dismiss', label: 'Dismiss', category: 'swipe' , target: 'transform' },
    { id: 'up', label: 'Up', category: 'swipe' , target: 'transform' },
    { id: 'float', label: 'Float', category: 'loop' , target: 'animation' },
    { id: 'pulse', label: 'Pulse', category: 'loop' , target: 'animation' },
    { id: 'wiggle', label: 'Wiggle', category: 'loop' , target: 'animation' },
    { id: 'spin', label: 'Spin', category: 'loop' , target: 'transform' },
    { id: 'shimmer', label: 'Shimmer', category: 'loop' , target: 'overlay' },
    { id: 'breathe', label: 'Breathe', category: 'loop' , target: 'opacity' },
    { id: 'ring', label: 'Ring', category: 'focus' , target: 'border' },
    { id: 'lift', label: 'Lift', category: 'focus' , target: 'transform' },
    { id: 'wave', label: 'Wave', category: 'text' , target: 'animation' },
    { id: 'type', label: 'Type', category: 'text' , target: 'border' },
    { id: 'scramble', label: 'Scramble', category: 'text' , target: 'filter' },
    { id: 'count', label: 'Count', category: 'text' , target: 'text' }
  ];
  const TRIGGERS = ['hover', 'click', 'focus', 'enter'];

  const dragRef = useRef(null);

  const comp = COMPONENTS.find((c) => c.id === activeId) ?? COMPONENTS[0];
  const Active = comp.component;
  const pattern = PATTERNS[patternId] || PATTERNS.cover;
  const tokens = { ...pattern.tokens, ...customTokens };

  const code = useMemo(() => {
    const propStr = Object.entries(props)
      .filter(([, v]) => v !== undefined && v !== '' && v !== false)
      .map(([k, v]) => typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`)
      .join(' ');
    return `<${comp.name} ${propStr} />`;
  }, [comp.name, props]);

  function selectComponent(id) {
    const c = COMPONENTS.find((x) => x.id === id);
    setActiveId(id);
    setProps(c?.defaults ?? {});
  }
  function updateProp(key, value) { setProps((p) => ({ ...p, [key]: value })); }
  function reset() { setProps(comp.defaults); setCustomTokens({}); }
  function updateToken(key, value) { setCustomTokens((t) => ({ ...t, [key]: value })); }
  function createPattern() {
    if (!newPatternName.trim()) return;
    const id = newPatternName.toLowerCase().replace(/\s+/g, '-');
    PATTERNS[id] = { name: newPatternName, tokens: { ...tokens } };
    setPatternId(id);
    setNewPatternName('');
  }

  
  function onDragStart(e, behavior) {
    e.dataTransfer.setData('juice', behavior.id);
  }
  function onDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData('juice');
    if (!id) return;
    const key = pendingTrigger + ':' + id;
    if (!appliedBehaviors.includes(key)) {
      setAppliedBehaviors((b) => [...b, key]);
    }
  }

  function startDrag(e) {
    e.preventDefault();
    const startY = e.clientY;
    const startH = codeHeight;
    function move(ev) {
      const delta = startY - ev.clientY;
      setCodeHeight(Math.max(60, Math.min(480, startH + delta)));
    }
    function up() {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    }
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  }

  return (
    <div className="lb" data-pattern={patternId} style={tokens}>
      {/* Sidebar */}
      <aside className={`lb__sidebar ${sidebarOpen ? '' : 'is-collapsed'}`}>
        <div className="lb__brand">
          <span className="lb__eyebrow">ELLIOT-RYLANDS</span>
          <h1 className="lb__title">Component Lab</h1>
        </div>
        <p className="lb__label">Components</p>
        <nav className="lb__nav">
          {COMPONENTS.map((c) => (
            <button key={c.id} className={`lb__nav-item ${activeId === c.id ? 'is-active' : ''}`} onClick={() => selectComponent(c.id)}>
              {c.name}
            </button>
          ))}
        </nav>
        <p className="lb__label" style={{ marginTop: 24 }}>Patterns</p>
        <div className="lb__patterns">
          {Object.entries(PATTERNS).map(([id, p]) => (
            <button key={id} className={`lb__pattern ${patternId === id ? 'is-active' : ''}`} onClick={() => { setPatternId(id); setCustomTokens({}); }}>
              {p.name}
            </button>
          ))}
        </div>
        
        <p className="lb__label" style={{ marginTop: 24 }}>Juice</p>
        <div className="lb__triggers">
          {TRIGGERS.map((t) => (
            <button key={t} className={`lb__trigger ${pendingTrigger === t ? 'is-active' : ''}`} onClick={() => setPendingTrigger(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="lb__juice">
          {JUICE.map((b) => (
            <div
              key={b.id}
              className="lb__juice-item"
              draggable
              onDragStart={(e) => onDragStart(e, b)}
              title={`Drag to apply on ${pendingTrigger}`}
            >
              <span>{b.label}</span>
              <span className="lb__juice-target">{b.target}</span>
            </div>
          ))}
        </div>
        {appliedBehaviors.length > 0 && (
          <div className="lb__applied">
            {appliedBehaviors.map((key) => (
              <span key={key} className="lb__applied-chip" onClick={() => setAppliedBehaviors((b) => b.filter((x) => x !== key))}>
                {key} ×
              </span>
            ))}
          </div>
        )}

        <div className="lb__new-pattern">
          <input placeholder="New pattern" value={newPatternName} onChange={(e) => setNewPatternName(e.target.value)} />
          <button onClick={createPattern}>Create</button>
        </div>
      </aside>

      {/* Center */}
      <div className="lb__center">
        <div className="lb__toolbar">
          <button className="lb__toggle-panel" onClick={() => setSidebarOpen((o) => !o)} title="Toggle sidebar" style={{ background: sidebarOpen ? "transparent" : "var(--accent)", color: sidebarOpen ? "var(--text)" : "#000" }}>
            {sidebarOpen ? '‹' : '›'}
          </button>
          <button className="lb__reset" onClick={reset}>Reset</button>
          <div style={{ flex: 1 }} />
          <button className="lb__toggle-panel" onClick={() => setInspectorOpen((o) => !o)} title="Toggle inspector" style={{ background: inspectorOpen ? "transparent" : "var(--accent)", color: inspectorOpen ? "var(--text)" : "#000" }}>
            {inspectorOpen ? '›' : '‹'}
          </button>
        </div>
        <div className="lb__stage">
          <div
            className={`lb__frame ${dragOver ? 'is-drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { setDragOver(false); onDrop(e); }}
          >
            <Active
              {...props}
              onChange={['checkbox','toggle','slider','radio'].includes(activeId) ? (e) => updateProp(activeId === 'slider' ? 'value' : 'checked', activeId === 'slider' ? Number(e.target.value) : e.target.checked) : undefined}
            />
          </div>
        </div>
        <div className="lb__code-panel" style={{ height: codeHeight }}>
          <div className="lb__code-handle" onMouseDown={startDrag} title="Drag to resize" />
          <div className="lb__code-header">
            <span>Code</span>
          </div>
          <pre className="lb__code">{code}</pre>
        </div>
      </div>

      {/* Inspector */}
      <aside className={`lb__inspector ${inspectorOpen ? '' : 'is-collapsed'}`}>
        <div className="lb__section">
          <p className="lb__label">Properties</p>
          <div className="lb__controls">
            {comp.controls.map((ctrl) => (
              <label key={ctrl.key} className="lb__control">
                <span>{ctrl.label || ctrl.key}</span>
                {ctrl.type === 'select' && (
                  <select value={props[ctrl.key] ?? ''} onChange={(e) => updateProp(ctrl.key, e.target.value)}>
                    {ctrl.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                )}
                {ctrl.type === 'text' && <input type="text" value={props[ctrl.key] ?? ''} onChange={(e) => updateProp(ctrl.key, e.target.value)} />}
                {ctrl.type === 'number' && <input type="number" value={props[ctrl.key] ?? ''} onChange={(e) => updateProp(ctrl.key, Number(e.target.value))} />}
                {ctrl.type === 'checkbox' && <input type="checkbox" checked={!!props[ctrl.key]} onChange={(e) => updateProp(ctrl.key, e.target.checked)} />}
              </label>
            ))}
          </div>
        </div>
        <div className="lb__section">
          <p className="lb__label">Tokens</p>
          <div className="lb__tokens">
            {Object.entries(tokens).map(([key, value]) => (
              <div key={key} className="lb__polaroid">
                <div className="lb__swatch" style={{ background: String(value).startsWith('#') || String(value).includes('rgb') ? value : 'transparent' }} />
                <div className="lb__polaroid-body">
                  <span className="lb__token-name">{key.replace('--', '')}</span>
                  <input className="lb__token-input" value={value} onChange={(e) => updateToken(key, e.target.value)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
// force rebuild 1797705100

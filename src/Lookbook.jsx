import { useMemo, useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Textarea from './components/Textarea';
import Select from './components/Select';
import Checkbox from './components/Checkbox';
import Badge from './components/Badge';
import Card from './components/Card';
import Toggle from './components/Toggle';
import Avatar from './components/Avatar';
import Tag from './components/Tag';
import Radio from './components/Radio';
import Slider from './components/Slider';
import Progress from './components/Progress';
import './Lookbook.css';

const COMPONENTS = [
  { id: 'button', name: 'Button' },
  { id: 'input', name: 'Input' },
  { id: 'textarea', name: 'Textarea' },
  { id: 'select', name: 'Select' },
  { id: 'checkbox', name: 'Checkbox' },
  { id: 'badge', name: 'Badge' },
  { id: 'card', name: 'Card' },
  { id: 'toggle', name: 'Toggle' },
  { id: 'avatar', name: 'Avatar' },
  { id: 'tag', name: 'Tag' },
  { id: 'radio', name: 'Radio' },
  { id: 'slider', name: 'Slider' },
  { id: 'progress', name: 'Progress' },
];

const DEFAULTS = {
  button: { hierarchy: 'primary', size: 'md', label: 'Button CTA', destructive: false, disabled: false },
  input: { size: 'md', label: 'Description', placeholder: 'Enter text', hint: 'Supporting text', error: '' },
  textarea: { label: 'Description', placeholder: 'Enter text', hint: 'Supporting text', error: '', rows: 3 },
  select: { label: 'Team', placeholder: 'Select', options: 'Design,Engineering,Product', error: '' },
  checkbox: { label: 'Remember me', supportingText: 'Stay signed in', checked: true },
  badge: { color: 'primary', text: 'New' },
  card: { variant: 'media-cta', title: 'Cover study', subtitle: 'Image, title, subtitle, action', cta: 'Open' },
  toggle: { label: 'Notifications', supportingText: 'Push and email', checked: true },
  avatar: { name: 'ER', size: 'md' },
  tag: { text: 'Design', color: 'primary' },
  radio: { value: 'md' },
  slider: { label: 'Volume', value: 42 },
  progress: { label: 'Upload', value: 64 },
};

const JUICE = [
  { id: 'hover:lift', name: 'Lift', target: 'motion', sentence: 'Raises the whole control' },
  { id: 'hover:grow', name: 'Grow', target: 'motion', sentence: 'Scales the control slightly' },
  { id: 'hover:glow', name: 'Accent glow', target: 'glow', sentence: 'Soft glow around the edges' },
  { id: 'hover:radius', name: 'Soften corners', target: 'radius', sentence: 'Rounds the outer corners' },
  { id: 'hover:pill', name: 'Pill', target: 'radius', sentence: 'Turns it into a pill' },
  { id: 'hover:shine', name: 'Sheen', target: 'overlay', sentence: 'Sweeps light across the surface' },
  { id: 'hover:shadow', name: 'Drop shadow', target: 'shadow', sentence: 'Deeper shadow under the control' },
  { id: 'press:sink', name: 'Sink', target: 'motion', sentence: 'Presses the control down' },
  { id: 'press:pop', name: 'Pop', target: 'motion', sentence: 'Pops on press' },
  { id: 'press:squish', name: 'Squish', target: 'motion', sentence: 'Squashes on press' },
  { id: 'press:ripple', name: 'Ripple', target: 'shadow', sentence: 'Ring expands on press' },
  { id: 'press:shake', name: 'Shake', target: 'motion', sentence: 'Shakes on press' },
  { id: 'press:confetti', name: 'Confetti', target: 'overlay', sentence: 'Throws particles on press' },
  { id: 'loop:float', name: 'Float', target: 'motion', sentence: 'Gently floats' },
  { id: 'loop:pulse', name: 'Pulse', target: 'motion', sentence: 'Pulses scale' },
  { id: 'focus:ring', name: 'Focus ring', target: 'outline', sentence: 'Accent ring on focus' },
];

const PATTERNS = {
  cover: { name: 'Cover' },
  light: { name: 'Light' },
  govuk: { name: 'GOV.UK' },
};

function snippet(id, props, juice) {
  const lines = [];
  if (id === 'button') {
    lines.push(`<Button hierarchy="${props.hierarchy}" size="${props.size}"${props.destructive ? ' destructive' : ''}${props.disabled ? ' disabled' : ''}>`);
    lines.push(`  ${props.label}`);
    lines.push('</Button>');
  } else if (id === 'input') {
    lines.push(`<Input size="${props.size}" label="${props.label}" placeholder="${props.placeholder}" hint="${props.hint}"${props.error ? ` error="${props.error}"` : ''} />`);
  } else if (id === 'card') {
    lines.push(`<Card variant="${props.variant}" title="${props.title}" subtitle="${props.subtitle}" cta="${props.cta}" />`);
  } else if (id === 'checkbox') {
    lines.push(`<Checkbox label="${props.label}" supportingText="${props.supportingText}" ${props.checked ? 'checked' : ''} />`);
  } else if (id === 'toggle') {
    lines.push(`<Toggle label="${props.label}" supportingText="${props.supportingText}" ${props.checked ? 'checked' : ''} />`);
  } else if (id === 'badge') {
    lines.push(`<Badge color="${props.color}">${props.text}</Badge>`);
  } else if (id === 'slider') {
    lines.push(`<Slider label="${props.label}" value={${props.value}} />`);
  } else if (id === 'progress') {
    lines.push(`<Progress label="${props.label}" value={${props.value}} />`);
  } else {
    lines.push(`<${id[0].toUpperCase() + id.slice(1)} />`);
  }
  const body = lines.join('\n');
  if (!juice.length) return body;
  return `<Juice on="${juice.join(' ')}">\n${body.split('\n').map((l) => '  ' + l).join('\n')}\n</Juice>`;
}

function burst(target) {
  const rect = target.getBoundingClientRect();
  const parent = target.closest('.lb-stage') || document.body;
  for (let i = 0; i < 14; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.style.left = rect.left + rect.width / 2 - parent.getBoundingClientRect().left + 'px';
    bit.style.top = rect.top + rect.height / 2 - parent.getBoundingClientRect().top + 'px';
    bit.style.background = ['#e8a54b', '#c4b5fd', '#f4f1ea', '#7dd3a0'][i % 4];
    bit.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    bit.style.setProperty('--dy', (Math.random() * -120 - 20) + 'px');
    parent.appendChild(bit);
    setTimeout(() => bit.remove(), 700);
  }
}

export default function Lookbook() {
  const [active, setActive] = useState('button');
  const [propsById, setPropsById] = useState(DEFAULTS);
  const [pattern, setPattern] = useState('cover');
  const [juice, setJuice] = useState([]);
  const [hint, setHint] = useState(null);
  const [drop, setDrop] = useState(false);
  const [rail, setRail] = useState(true);
  const [inspector, setInspector] = useState(true);
  const [codeOpen, setCodeOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const props = propsById[active];
  const code = useMemo(() => snippet(active, props, juice), [active, props, juice]);

  function update(key, value) {
    setPropsById((all) => ({ ...all, [active]: { ...all[active], [key]: value } }));
  }

  function toggleJuice(id) {
    setJuice((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }

  function reset() {
    setPropsById((all) => ({ ...all, [active]: { ...DEFAULTS[active] } }));
    setJuice([]);
  }

  function onStagePointer(event) {
    if (juice.includes('press:confetti')) burst(event.currentTarget);
  }

  const classes = juice.map((id) => 'j-' + id.replace(':', '-')).join(' ');

  return (
    <div className="lb">
      {rail && (
        <aside className="lb-rail">
          <p className="lb-kicker">Components</p>
          <div className="lb-list">
            {COMPONENTS.map((c) => (
              <button key={c.id} className={active === c.id ? 'is-on' : ''} onClick={() => setActive(c.id)}>
                {c.name}
              </button>
            ))}
          </div>
          <p className="lb-kicker">Pattern</p>
          <div className="lb-patterns">
            {Object.entries(PATTERNS).map(([id, p]) => (
              <button key={id} className={pattern === id ? 'is-on' : ''} onClick={() => setPattern(id)}>
                {p.name}
              </button>
            ))}
          </div>
          <p className="lb-kicker">Juice</p>
          <p className="lb-note">Click to apply. Hover shows what it changes.</p>
          <div className="lb-juice">
            {JUICE.map((b) => (
              <button
                key={b.id}
                draggable
                className={juice.includes(b.id) ? 'is-on' : ''}
                onClick={() => toggleJuice(b.id)}
                onMouseEnter={() => setHint(b)}
                onMouseLeave={() => setHint(null)}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', b.id);
                  window.__juiceDrag = b.id;
                }}
              >
                <span>{b.name}</span>
                <em>{b.target}</em>
              </button>
            ))}
          </div>
        </aside>
      )}

      <main className="lb-main">
        <header className="lb-bar">
          <button onClick={() => setRail((v) => !v)}>{rail ? 'Hide library' : 'Show library'}</button>
          <button onClick={() => setCodeOpen((v) => !v)}>{codeOpen ? 'Hide code' : 'Show code'}</button>
          <button onClick={() => setInspector((v) => !v)}>{inspector ? 'Hide props' : 'Show props'}</button>
          <button onClick={reset}>Reset</button>
        </header>
        <div
          className={`lb-stage is-${pattern} ${drop ? 'is-drop' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDrop(true);
          }}
          onDragLeave={() => setDrop(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrop(false);
            const id = e.dataTransfer.getData('text/plain') || window.__juiceDrag;
            if (id && !juice.includes(id)) toggleJuice(id);
          }}
        >
          <div className={`lb-frame ${classes}`} onPointerDown={onStagePointer}>
            {active === 'button' && (
              <Button hierarchy={props.hierarchy} size={props.size} destructive={props.destructive} disabled={props.disabled}>
                {props.label}
              </Button>
            )}
            {active === 'input' && (
              <Input size={props.size} label={props.label} placeholder={props.placeholder} hint={props.hint} error={props.error} />
            )}
            {active === 'textarea' && (
              <Textarea label={props.label} placeholder={props.placeholder} hint={props.hint} error={props.error} rows={Number(props.rows)} />
            )}
            {active === 'select' && (
              <Select label={props.label} placeholder={props.placeholder} options={props.options.split(',').map((s) => s.trim())} error={props.error} />
            )}
            {active === 'checkbox' && (
              <Checkbox label={props.label} supportingText={props.supportingText} checked={props.checked} onChange={(e) => update('checked', e.target.checked)} />
            )}
            {active === 'badge' && <Badge color={props.color}>{props.text}</Badge>}
            {active === 'card' && (
              <Card
                variant={props.variant}
                title={props.title}
                subtitle={props.subtitle}
                cta={props.cta}
                image="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80"
              />
            )}
            {active === 'toggle' && (
              <Toggle label={props.label} supportingText={props.supportingText} checked={props.checked} onChange={(e) => update('checked', e.target.checked)} />
            )}
            {active === 'avatar' && <Avatar name={props.name} size={props.size} />}
            {active === 'tag' && <Tag color={props.color}>{props.text}</Tag>}
            {active === 'radio' && (
              <div className="lb-radios">
                {['sm', 'md', 'lg'].map((v) => (
                  <Radio key={v} name="size" value={v} label={v} checked={props.value === v} onChange={(e) => update('value', e.target.value)} />
                ))}
              </div>
            )}
            {active === 'slider' && <Slider label={props.label} value={props.value} onChange={(e) => update('value', Number(e.target.value))} />}
            {active === 'progress' && <Progress label={props.label} value={props.value} />}
          </div>
          {hint && <p className="lb-hint">Affects {hint.target}: {hint.sentence}</p>}
          {drop && <p className="lb-hint">Drop to apply</p>}
        </div>
        {codeOpen && (
          <section className="lb-code">
            <div className="lb-code-head">
              <span>Code</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(code);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                }}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre>{code}</pre>
          </section>
        )}
      </main>

      {inspector && (
        <aside className="lb-inspector">
          <p className="lb-kicker">Properties</p>
          {Object.entries(props).map(([key, value]) => (
            <label key={key} className="lb-field">
              <span>{key}</span>
              {typeof value === 'boolean' ? (
                <input type="checkbox" checked={value} onChange={(e) => update(key, e.target.checked)} />
              ) : typeof value === 'number' ? (
                <input type="number" value={value} onChange={(e) => update(key, Number(e.target.value))} />
              ) : key === 'hierarchy' ? (
                <select value={value} onChange={(e) => update(key, e.target.value)}>
                  {['primary', 'secondary-gray', 'secondary-color', 'tertiary-gray', 'tertiary-color', 'link-gray', 'link-color'].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : key === 'size' ? (
                <select value={value} onChange={(e) => update(key, e.target.value)}>
                  {['sm', 'md', 'lg'].map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : key === 'variant' ? (
                <select value={value} onChange={(e) => update(key, e.target.value)}>
                  {['basic', 'media', 'cta', 'media-cta'].map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : key === 'color' ? (
                <select value={value} onChange={(e) => update(key, e.target.value)}>
                  {['gray', 'primary', 'success', 'warning', 'error'].map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input value={value} onChange={(e) => update(key, e.target.value)} />
              )}
            </label>
          ))}
          {juice.length > 0 && (
            <>
              <p className="lb-kicker">Applied</p>
              <div className="lb-applied">
                {juice.map((id) => (
                  <button key={id} onClick={() => toggleJuice(id)}>{id} ×</button>
                ))}
              </div>
            </>
          )}
        </aside>
      )}
    </div>
  );
}

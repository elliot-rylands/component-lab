import { useEffect, useState } from 'react';
import Button, { HIERARCHIES } from './components/Button';
import Toggle from './components/Toggle';
import Input from './components/Input';
import Checkbox from './components/Checkbox';
import Badge, { COLORS as BADGE_COLORS } from './components/Badge';
import Textarea from './components/Textarea';
import Select from './components/Select';
import Card from './components/Card';
import './App.css';

const SIZES = ['sm', 'md', 'lg', 'xl', '2xl'];
const TOGGLE_SIZES = ['sm', 'md'];

function buttonSnippet({ hierarchy, size, destructive, showDot, disabled }) {
  const props = [
    `hierarchy="${hierarchy}"`,
    `size="${size}"`,
    destructive ? 'destructive' : null,
    showDot ? 'showDot' : null,
    disabled ? 'disabled' : null,
  ]
    .filter(Boolean)
    .join(' ');
  return `<Button ${props}>Button CTA</Button>`;
}

function toggleSnippet({ size, checked, disabled, label, supportingText }) {
  const props = [
    `size="${size}"`,
    checked ? 'checked' : null,
    disabled ? 'disabled' : null,
    label ? `label="${label}"` : null,
    supportingText ? `supportingText="${supportingText}"` : null,
  ]
    .filter(Boolean)
    .join(' ');
  return `<Toggle ${props} />`;
}

export default function App() {
  const [toast, setToast] = useState(false);
  const [notify, setNotify] = useState(true);
  const [digest, setDigest] = useState(false);
  const [themeGovuk, setThemeGovuk] = useState(false);
  const [sizeDemo, setSizeDemo] = useState({ sm: true, md: true });

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(false), 1400);
    return () => window.clearTimeout(t);
  }, [toast]);

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setToast(true);
  }

  return (
    <div className="lab">
      <header className="lab__header">
        <div>
          <p className="lab__eyebrow">Tailwind · from Figma via MCP</p>
          <h1 className="lab__title">Component Lab</h1>
          <p className="lab__dek">
            Interactive Buttons and Toggles built from a Tailwind component set.
            Every example copies its JSX. Theming swaps the token layer, not the
            components.
          </p>
        </div>
      </header>

      <section className="lab__section">
        <h2 className="lab__section-title">Buttons</h2>
        <p className="lab__section-note">
          Seven hierarchies × five sizes, plus destructive and dot-leading.
          Click a cell to copy JSX.
        </p>
        <div className="lab__grid">
          {HIERARCHIES.flatMap((hierarchy) =>
            SIZES.map((size) => (
              <button
                key={`${hierarchy}-${size}`}
                type="button"
                className="lab__cell"
                onClick={() =>
                  void copy(buttonSnippet({ hierarchy, size }))
                }
              >
                <span className="lab__cell-label">
                  {hierarchy} · {size}
                </span>
                <Button hierarchy={hierarchy} size={size}>
                  Button CTA
                </Button>
              </button>
            )),
          )}
        </div>
        <div className="lab__row">
          <Button
            hierarchy="primary"
            showDot
            onClick={() =>
              void copy(buttonSnippet({ hierarchy: 'primary', size: 'md', showDot: true }))
            }
          >
            With dot
          </Button>
          <Button
            hierarchy="primary"
            destructive
            onClick={() =>
              void copy(
                buttonSnippet({ hierarchy: 'primary', size: 'md', destructive: true }),
              )
            }
          >
            Destructive
          </Button>
          <Button
            hierarchy="secondary-gray"
            destructive
            onClick={() =>
              void copy(
                buttonSnippet({
                  hierarchy: 'secondary-gray',
                  size: 'md',
                  destructive: true,
                }),
              )
            }
          >
            Secondary destructive
          </Button>
          <Button hierarchy="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Toggles</h2>
        <p className="lab__section-note">
          Shipped through a pull request with <code>role=&quot;switch&quot;</code>,
          sm/md sizes, and label + supporting text. Flip one to copy JSX.
        </p>
        <div className="lab__grid lab__grid--toggles">
          {TOGGLE_SIZES.map((size) => (
            <div key={size} className="lab__cell lab__cell--static">
              <span className="lab__cell-label">size · {size}</span>
              <Toggle
                size={size}
                label="Remember me"
                supportingText="Save my login details for next time."
                checked={sizeDemo[size]}
                onChange={(e) => {
                  setSizeDemo((prev) => ({ ...prev, [size]: e.target.checked }));
                  if (size === 'md') setNotify(e.target.checked);
                  void copy(
                    toggleSnippet({
                      size,
                      checked: e.target.checked,
                      label: 'Remember me',
                      supportingText: 'Save my login details for next time.',
                    }),
                  );
                }}
              />
            </div>
          ))}
          <button
            type="button"
            className="lab__cell"
            onClick={() =>
              void copy(
                toggleSnippet({
                  size: 'md',
                  checked: true,
                  disabled: true,
                  label: 'Locked',
                }),
              )
            }
          >
            <span className="lab__cell-label">disabled</span>
            <Toggle label="Locked" checked disabled />
          </button>
        </div>
        <div className="lab__row lab__row--toggles">
          <Toggle
            label="Notifications"
            supportingText="Push alerts for new reports."
            checked={notify}
            onChange={(e) => {
              setNotify(e.target.checked);
              setSizeDemo((prev) => ({ ...prev, md: e.target.checked }));
              void copy(
                toggleSnippet({
                  size: 'md',
                  checked: e.target.checked,
                  label: 'Notifications',
                  supportingText: 'Push alerts for new reports.',
                }),
              );
            }}
          />
          <Toggle
            label="Weekly digest"
            checked={digest}
            onChange={(e) => {
              setDigest(e.target.checked);
              void copy(
                toggleSnippet({
                  size: 'md',
                  checked: e.target.checked,
                  label: 'Weekly digest',
                }),
              );
            }}
          />
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Inputs</h2>
        <p className="lab__section-note">Sizes, labels, hints and error states. Click to copy JSX.</p>
        <div className="lab__grid">
          {['sm', 'md', 'lg'].map((size) => (
            <button key={size} type="button" className="lab__cell" onClick={() => void copy(`<Input size="${size}" label="Email" placeholder="you@example.com" />`)}>
              <span className="lab__cell-label">size · {size}</span>
              <Input size={size} label="Email" placeholder="you@example.com" />
            </button>
          ))}
          <button type="button" className="lab__cell" onClick={() => void copy(`<Input label="Email" error="Invalid email" />`)}>
            <span className="lab__cell-label">error</span>
            <Input label="Email" error="Invalid email" />
          </button>
          <button type="button" className="lab__cell" onClick={() => void copy(`<Input label="Email" hint="We'll never share it." />`)}>
            <span className="lab__cell-label">hint</span>
            <Input label="Email" hint="We'll never share it." />
          </button>
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Checkboxes</h2>
        <p className="lab__section-note">Sizes and supporting text. Click to copy.</p>
        <div className="lab__row">
          <Checkbox label="Remember me" checked onChange={() => {}} />
          <Checkbox label="Send updates" supportingText="Optional weekly digest" />
          <Checkbox label="Disabled" disabled />
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Badges</h2>
        <p className="lab__section-note">Color variants. Click to copy.</p>
        <div className="lab__row">
          {BADGE_COLORS.map((color) => (
            <button key={color} type="button" className="lab__cell" onClick={() => void copy(`<Badge color="${color}">${color}</Badge>`)}>
              <Badge color={color}>{color}</Badge>
            </button>
          ))}
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Textareas</h2>
        <p className="lab__section-note">Multi-line inputs. Click to copy.</p>
        <div className="lab__grid">
          <button type="button" className="lab__cell" onClick={() => void copy(`<Textarea label="Description" placeholder="Tell us more" />`)}>
            <span className="lab__cell-label">default</span>
            <Textarea label="Description" placeholder="Tell us more" />
          </button>
          <button type="button" className="lab__cell" onClick={() => void copy(`<Textarea label="Notes" error="Required" />`)}>
            <span className="lab__cell-label">error</span>
            <Textarea label="Notes" error="Required" />
          </button>
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Selects</h2>
        <p className="lab__section-note">Native selects with labels. Click to copy.</p>
        <div className="lab__grid">
          <button type="button" className="lab__cell" onClick={() => void copy(`<Select label="Role" options={["Designer", "Engineer", "PM"]} />`)}>
            <span className="lab__cell-label">default</span>
            <Select label="Role" options={["Designer", "Engineer", "PM"]} />
          </button>
          <button type="button" className="lab__cell" onClick={() => void copy(`<Select label="Status" error="Please choose" />`)}>
            <span className="lab__cell-label">error</span>
            <Select label="Status" error="Please choose" options={["Active", "Paused"]} />
          </button>
        </div>
      </section>

      <section className="lab__section">
        <h2 className="lab__section-title">Cards & Surfaces</h2>
        <p className="lab__section-note">Basic card surface. Click to copy.</p>
        <div className="lab__grid">
          <button type="button" className="lab__cell" onClick={() => void copy(`<Card title="Project" subtitle="Updated today">Content here</Card>`)}>
            <Card title="Component Lab" subtitle="Figma buttons that click">
              <p style={{margin:0, fontSize:14, color:'var(--gray-600)'}}>Live preview surface.</p>
            </Card>
          </button>
          <button type="button" className="lab__cell" onClick={() => void copy(`<Card title="Stats" footer="Last 7 days">...</Card>`)}>
            <Card title="Usage" footer="Updated just now">
              <p style={{margin:0, fontSize:14}}>12 components</p>
            </Card>
          </button>
        </div>
      </section>

      <section className="lab__section">
        <div className="lab__section-head">
          <div>
            <h2 className="lab__section-title">Theming: GOV.UK flavour</h2>
            <p className="lab__section-note">
              Same Button and Toggle components. A <code>.theme-govuk</code> scope
              swaps the token layer using govuk-frontend values: green default,
              square corners, 2px bottom shadow, yellow focus. Arial fallback
              since GDS Transport is licensed for gov.uk domains only.
            </p>
          </div>
          <Toggle
            size="sm"
            label="GOV.UK theme"
            checked={themeGovuk}
            onChange={(e) => setThemeGovuk(e.target.checked)}
          />
        </div>
        <div className={themeGovuk ? 'theme-govuk lab__theme-stage' : 'lab__theme-stage'}>
          <div className="lab__row">
            <Button hierarchy="primary">Start now</Button>
            <Button hierarchy="secondary-gray">Secondary</Button>
            <Button hierarchy="primary" destructive>
              Warning
            </Button>
            <Button hierarchy="link-color">Skip</Button>
          </div>
          <div className="lab__row lab__row--toggles">
            <Toggle label="Email alerts" checked />
            <Toggle label="SMS alerts" supportingText="Standard rates may apply." />
          </div>
        </div>
      </section>

      <div className="lab__toast" data-show={toast} role="status">
        Copied JSX
      </div>
    </div>
  );
}

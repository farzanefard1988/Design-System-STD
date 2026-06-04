/* global React, ReactDOM, SPECS */
const { useState, useMemo, useEffect } = React;
const T = window.STDS;

// ─── Foundations content (no controls — just specimens) ────────
const FOUNDATIONS = {
  intro: {
    id: 'intro', name: 'Getting started', group: 'Foundations',
    render: () => (
      <div className="prose">
        <h1>STDS · Core</h1>
        <p className="lead">
          The Snapp Trip Design System. Tokens-first. Bilingual (Persian/English). Built around a Trip-Primary red <code>#f53d46</code> and a Snapp-Secondary indigo <code>#575eff</code>.
        </p>
        <h2>How to use</h2>
        <pre><code>{`<link rel="stylesheet" href="../tokens.css">
<link rel="stylesheet" href="../colors_and_type.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css">

<!-- Use semantic tokens directly -->
<button style={{
  background: 'var(--gradient-surface-primary-default)',
  color:      'var(--color-content-base)',
  borderRadius: 'var(--radius-xl)',
  padding: '12px 16px',
  font: '600 14px/1 var(--font-fa)',
  boxShadow: 'var(--elevation-1)',
}}>
  ادامه
</button>`}</code></pre>

        <h2>Token layers</h2>
        <ol>
          <li><b>Primitive Color</b> — raw scales: <code>--color-trip_primary-500-main</code></li>
          <li><b>Primitive Base</b> — spacing, radius, type sizes, shadows: <code>--radius-xl</code></li>
          <li><b>Semantic / Light</b> — role aliases that pipe primitives through context: <code>--color-surface-primary-default</code></li>
          <li><b>Semantic / Dark</b> — same roles, different primitives. Activated by <code>[data-theme="dark"]</code>.</li>
        </ol>

        <h2>Bilingual policy</h2>
        <p>Every Snapp Trip surface ships <b>two type ramps</b> — <code>En.*</code> (Inter) and <code>Fa.*</code> (IRANSansX). Set <code>dir="rtl"</code> on the root for Persian; the CSS auto-swaps to <code>var(--font-fa)</code>.</p>
      </div>
    ),
  },

  colors: {
    id: 'colors', name: 'Color', group: 'Foundations',
    render: () => {
      const SCALES = [
        { name: 'Trip Primary', semantic: 'surface.primary, content.primary', stops: ['#feecec','#fddddf','#fbb6ba','#f99499','#f7696f','#f53d46','#db242d','#c20000','#940000','#700000','#4d0000'], main: 5, mainLabel: '500 · Main' },
        { name: 'Trip Secondary', semantic: 'surface.tertiary, content.accent', stops: ['#eff1fb','#dee3f7','#c1caf0','#98a6e6','#6f83dc','#4660d2','#2d46b9','#22358c','#17245f','#111a46','#0c1331'], main: 8, mainLabel: '800 · Main' },
        { name: 'Snapp Secondary', semantic: 'surface.secondary', stops: ['#f0f1ff','#dbddff','#bdc0ff','#9ea2ff','#8589ff','#575eff','#3e45e5','#242bcc','#0b12b2','#000080','#000066'], main: 5, mainLabel: '500 · Main' },
        { name: 'Grey · base', semantic: 'background.*, content.*, border.*', stops: ['#f8fafc','#f2f5f8','#e3e8ef','#cdd5df','#9aa4b2','#697586','#4b5565','#364152','#202939','#121926','#0d121c'] },
        { name: 'Red', semantic: 'surface.error', stops: ['#fef3f2','#feedeb','#fecdca','#fda29b','#f97066','#ef3b2e','#d92d20','#b42318','#912018','#7a271a','#55160c'] },
        { name: 'Orange', semantic: 'surface.warning', stops: ['#fffaeb','#fef6dc','#fedf89','#fec84b','#fdb022','#f28d08','#dc6803','#b54708','#93370d','#7a2e0e','#4e1d09'] },
        { name: 'Green', semantic: 'surface.success', stops: ['#f1fdf9','#e5faf2','#a7ecd2','#68dfb1','#2bca8d','#13b476','#0c8f5d','#09734a','#05603d','#045033','#033521'] },
        { name: 'Blue', semantic: 'surface.info', stops: ['#eff8ff','#e5f3ff','#b2ddff','#84caff','#53b1fd','#2e90fa','#1570ef','#175cd3','#1849a9','#194185','#102a56'] },
        { name: 'Yellow', semantic: 'surface.away', stops: ['#fefbe8','#fef9d2','#feee95','#fde272','#fac515','#eaaa08','#ca8504','#a15c07','#854a0e','#713b12','#542c0d'] },
        { name: 'Fuchsia', semantic: 'surface.feature', stops: ['#fdf4ff','#fbebff','#f6d0fe','#eeaafd','#e478fa','#d138f0','#ba24d5','#9f1ab1','#821890','#6f1877','#47104c'] },
        { name: 'Cyan', semantic: 'surface.verified', stops: ['#ecfdff','#dcfbfe','#a5f0fc','#67e3f9','#22ccee','#06aed4','#088ab2','#0e7090','#155b75','#164c63','#0d2d3a'] },
      ];
      const stopNames = ['50','100','200','300','400','500','600','700','800','900','950'];
      return (
        <div className="prose">
          <h1>Color</h1>
          <p className="lead">Eleven 11-stop scales. <b>Trip Primary 500</b> is the lead brand color and the default of <code>surface.primary</code>.</p>

          {SCALES.map(scale => (
            <div key={scale.name} className="scale-row">
              <div className="scale-meta">
                <div className="scale-name">{scale.name}</div>
                <div className="scale-semantic">{scale.semantic}</div>
              </div>
              <div className="scale-strip">
                {scale.stops.map((hex, i) => (
                  <div key={i} className="scale-cell" style={{ background: hex, color: i < 5 ? '#202939' : '#fff' }}>
                    <span className="scale-cell-name">{i === (scale.main ?? -1) ? scale.mainLabel : stopNames[i]}</span>
                    <span className="scale-cell-hex">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <h2>Venture marks</h2>
          <p>Per-venture brand color. Used only in venture switcher chrome, never as semantic surface.</p>
          <div className="venture-grid">
            {[
              ['Cab','#22a958'],['Trip','#f53d46'],['Room','#fd531f'],['Express','#ff7300'],
              ['Food','#ff00a6'],['Shop','#c400b4'],['Ticket','#6f1ec3'],['Market','#1647ff'],
              ['Pay','#008efa'],['Doctor','#00c5ff'],['Club','#ffce00'],['Lenz','#ffaf00'],
              ['Safety','#039be5'],['Charity','#d9004f'],['Group','#6d6e70'],['SOS','#f44336'],['Covid','#ff4d5e'],
            ].map(([n,h]) => (
              <div key={n} className="venture-cell">
                <div className="venture-swatch" style={{ background: h }} />
                <div className="venture-name">snapp_{n.toLowerCase()}</div>
                <div className="venture-hex">{h}</div>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },

  typography: {
    id: 'typography', name: 'Typography', group: 'Foundations',
    render: () => {
      const ramp = [
        ['display-large',   'Display Large',   48, 72, 400, 'En'],
        ['display-medium',  'Display Medium',  40, 64, 400, 'En'],
        ['display-small',   'Display Small',   36, 56, 400, 'En'],
        ['headline-large',  'Headline Large',  32, 48, 500, 'En'],
        ['headline-medium', 'Headline Medium', 28, 40, 500, 'En'],
        ['headline-small',  'Headline Small',  24, 36, 500, 'En'],
        ['title-xlarge',    'Title XL',        22, 36, 600, 'En'],
        ['title-large',     'Title Large',     20, 32, 600, 'En'],
        ['title-medium',    'Title Medium',    18, 32, 600, 'En'],
        ['title-small',     'Title Small',     16, 28, 600, 'En'],
        ['title-xsmall',    'Title XSmall',    14, 24, 600, 'En'],
        ['body-xlarge',     'Body XL',         18, 32, 400, 'En'],
        ['body-large',      'Body Large',      16, 28, 400, 'En'],
        ['body-medium',     'Body Medium (base)', 14, 24, 400, 'En'],
        ['body-small',      'Body Small',      12, 20, 400, 'En'],
        ['label-xlarge',    'Label XL',        16, 20, 500, 'En'],
        ['label-large',     'Label Large',     14, 16, 500, 'En'],
        ['label-medium',    'Label Medium',    12, 16, 500, 'En'],
        ['label-small',     'Label Small',     11, 12, 500, 'En'],
        ['label-xsmall',    'Label XSmall',    10, 12, 500, 'En'],
      ];
      return (
        <div className="prose">
          <h1>Typography</h1>
          <p className="lead">5-tier ramp · 10 sizes · 2 scripts. Base size is <b>14 px</b> (denser than 16-px conventions; supports Persian).</p>

          <h2>Stacks</h2>
          <table className="prop-table">
            <thead><tr><th>Variable</th><th>Stack</th><th>Used by</th></tr></thead>
            <tbody>
              <tr><td><code>--font-fa</code></td><td><code>"IRANSansX", "Vazirmatn", system-ui, sans-serif</code></td><td>RTL, Persian copy. Default for body[dir="rtl"].</td></tr>
              <tr><td><code>--font-en</code></td><td><code>"Inter", system-ui, sans-serif</code></td><td>LTR, Latin chrome. Default for everything else.</td></tr>
            </tbody>
          </table>

          <h2>Persian / IRANSansX</h2>
          <p>
            IRANSansX is a licensed in-house typeface. This kit ships with a <code>@font-face</code> block that prefers a variable-font file (<code>IRANSansXVF.woff2</code>) and falls back to per-weight static cuts. Drop any of these files into <code>fonts/</code> and they take effect immediately.
          </p>
          <pre><code>{`@font-face {
  font-family: "IRANSansX";
  font-weight: 100 900;    /* variable font axis */
  src: local("IRANSansXVF"),
       url("./fonts/IRANSansXVF.woff2") format("woff2-variations");
}`}</code></pre>

          <h2>Scale (Latin)</h2>
          <div className="type-ramp">
            {ramp.map(([cls, name, fs, lh, fw, family]) => (
              <div key={cls} className="ramp-row">
                <div className="ramp-spec">
                  <div className="ramp-name">{name}</div>
                  <code className="ramp-class">.{cls}</code>
                  <div className="ramp-detail">{fs} / {lh} px · {fw}</div>
                </div>
                <div className="ramp-sample" style={{ font: `${fw} ${fs}px/${lh}px var(--font-en)` }}>
                  The quick brown fox
                </div>
              </div>
            ))}
          </div>

          <h2>Scale (Persian — IRANSansX)</h2>
          <div className="type-ramp" dir="rtl">
            {[
              ['headline-large', 'هدلاین بزرگ', 32, 48, 500],
              ['title-large',    'تایتل بزرگ',  20, 32, 600],
              ['title-medium',   'تایتل متوسط', 18, 32, 600],
              ['body-medium',    'بادی متوسط',  14, 24, 400],
              ['label-large',    'لیبل بزرگ',   14, 16, 500],
            ].map(([cls, name, fs, lh, fw]) => (
              <div key={cls} className="ramp-row">
                <div className="ramp-spec" dir="ltr">
                  <div className="ramp-name">{name}</div>
                  <code className="ramp-class">.{cls}</code>
                  <div className="ramp-detail">{fs} / {lh} px · {fw}</div>
                </div>
                <div className="ramp-sample" style={{ font: `${fw} ${fs}px/${lh}px var(--font-fa)` }}>
                  سفر بعدی، یک لمس فاصله
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },

  spacing: {
    id: 'spacing', name: 'Spacing & Radius', group: 'Foundations',
    render: () => {
      const SP = [
        ['0.5', 2], ['1', 4], ['1.5', 6], ['2', 8], ['2.5', 10], ['3', 12], ['3.5', 14], ['4', 16],
        ['5', 20], ['6', 24], ['7', 28], ['8', 32], ['10', 40], ['12', 48], ['16', 64], ['20', 80], ['24', 96],
      ];
      const RA = [['none', 0], ['xs', 2], ['sm', 4], ['md', 6], ['lg', 8], ['xl ◄ default', 12], ['2xl', 16], ['3xl', 24], ['4xl', 32], ['full', 9999]];
      return (
        <div className="prose">
          <h1>Spacing & Radius</h1>
          <p className="lead">4-pt grid. Half-stops exist for fine control inside tight components.</p>
          <h2>Spacing</h2>
          <div className="spacing-grid">
            {SP.map(([key, px]) => (
              <div key={key} className="sp-row">
                <div className="sp-label">spacing.{key}</div>
                <div className="sp-bar" style={{ width: px, height: 20, background: T.color.primary }} />
                <div className="sp-px">{px} px</div>
              </div>
            ))}
          </div>

          <h2>Radius</h2>
          <div className="radius-grid">
            {RA.map(([key, px]) => (
              <div key={key} className="r-cell">
                <div className="r-box" style={{ borderRadius: px === 9999 ? '9999px' : px + 'px', background: key.includes('default') ? T.color.primary50 : T.color.grey100, border: `1px solid ${key.includes('default') ? T.color.primary200 : T.color.grey300}` }} />
                <div className="r-name">{key}</div>
                <div className="r-px">{px === 9999 ? '∞' : px + ' px'}</div>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },

  elevation: {
    id: 'elevation', name: 'Elevation & Shadow', group: 'Foundations',
    render: () => {
      const shadows = [
        { name: 'Elevation 1', token: 'shadow.1', usage: 'cards, dropdowns', shadow: T.shadow[1] },
        { name: 'Elevation 2', token: 'shadow.2', usage: 'popovers, raised cards', shadow: T.shadow[2] },
        { name: 'Elevation 3', token: 'shadow.3', usage: 'modals, tooltips', shadow: T.shadow[3] },
        { name: 'Elevation 4', token: 'shadow.4', usage: 'menus, drawers', shadow: T.shadow[4] },
        { name: 'Elevation 5', token: 'shadow.5', usage: 'app bar (rare)', shadow: '0 8px 12px 6px rgba(54,65,82,.10), 0 4px 4px 0 rgba(54,65,82,.16)' },
      ];
      return (
        <div className="prose">
          <h1>Elevation</h1>
          <p className="lead">5-step two-layer drop shadows. Each shadow is keyed to a 10 % alpha (soft layer) over a 16 % alpha (sharp layer) of <code>grey.700</code>.</p>
          <div className="elevation-grid">
            {shadows.map(s => (
              <div key={s.name} className="elv-cell">
                <div className="elv-box" style={{ boxShadow: s.shadow }} />
                <div className="elv-name">{s.name}</div>
                <div className="elv-token"><code>{s.token}</code></div>
                <div className="elv-usage">{s.usage}</div>
              </div>
            ))}
          </div>

          <h2>Surface gradients</h2>
          <p>Every interactive primary surface uses a subtle 180° two-stop gradient (500 → 600 default, 600 → 700 hover, 700 → 800 pressed). This is what makes a Filled CTA pop without feeling flat.</p>
          <div className="gradient-grid">
            <div className="grad-cell">
              <div className="grad-box" style={{ background: T.grad.primary }}>Primary</div>
              <div className="grad-meta">surface.primary.default</div>
            </div>
            <div className="grad-cell">
              <div className="grad-box" style={{ background: T.grad.primaryHover }}>Hover</div>
              <div className="grad-meta">surface.primary.hover</div>
            </div>
            <div className="grad-cell">
              <div className="grad-box" style={{ background: 'linear-gradient(180deg,#c20000,#940000)' }}>Pressed</div>
              <div className="grad-meta">surface.primary.pressed</div>
            </div>
            <div className="grad-cell">
              <div className="grad-box" style={{ background: T.grad.secondary }}>Secondary</div>
              <div className="grad-meta">surface.secondary.default</div>
            </div>
            <div className="grad-cell">
              <div className="grad-box" style={{ background: T.grad.neutral }}>Neutral</div>
              <div className="grad-meta">surface.neutral.default</div>
            </div>
            <div className="grad-cell">
              <div className="grad-box" style={{ background: 'linear-gradient(180deg,#feecec,#fddddf)', color: T.color.primary700 }}>Primary · invert</div>
              <div className="grad-meta">surface.primary.invert</div>
            </div>
          </div>
        </div>
      );
    },
  },
};

// ─── Sidebar ───────────────────────────────────────────────────
function Sidebar({ current, onPick }) {
  const sections = [
    { name: 'Foundations', items: ['intro','colors','typography','spacing','elevation'] },
    { name: 'Actions',     items: ['button','fab'] },
    { name: 'Forms',       items: ['input','digitalTextField','checkbox','radio','switch','range','helperText'] },
    { name: 'Selection',   items: ['chip','toggleButton'] },
    { name: 'Display',     items: ['badge','avatar','card','divider'] },
    { name: 'Navigation',  items: ['breadcrumb','pagination'] },
    { name: 'Feedback',    items: ['alert','progress','skeleton','tooltip','modal'] },
  ];
  const all = { ...FOUNDATIONS, ...SPECS };
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
            <g fill="#84caff">
              <rect x="22" y="6" width="20" height="20" rx="5" transform="rotate(45 32 16)"/>
              <rect x="42" y="22" width="20" height="20" rx="5" transform="rotate(45 52 32)"/>
              <rect x="2" y="22" width="20" height="20" rx="5" transform="rotate(45 12 32)"/>
              <rect x="22" y="38" width="20" height="20" rx="5" transform="rotate(45 32 48)"/>
            </g>
          </svg>
        </div>
        <div>
          <div className="brand-name">STDS</div>
          <div className="brand-tag">Core · v1.0</div>
        </div>
      </div>
      <input className="search" placeholder="Search components…" disabled />
      <nav>
        {sections.map(sec => (
          <div className="nav-section" key={sec.name}>
            <div className="nav-section-name">{sec.name}</div>
            {sec.items.map(id => (
              <button key={id} className={`nav-item${current === id ? ' nav-item-active' : ''}`} onClick={() => onPick(id)}>
                {all[id]?.name || id}
                {SPECS[id]?.persianName && <span className="nav-item-fa">{SPECS[id].persianName}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-foot">
        <a href="../index.html" target="_blank">README ↗</a>
        <a href="../ui_kits/snapp_trip_app/index.html" target="_blank">UI kit ↗</a>
      </div>
    </aside>
  );
}

// ─── Controls renderers ────────────────────────────────────────
function Control({ ctrl, value, onChange }) {
  const wrap = (inner) => (
    <div className="control">
      <div className="control-label">{ctrl.label}</div>
      <div className="control-value">{inner}</div>
    </div>
  );
  if (ctrl.type === 'segment') return wrap(
    <div className="seg">
      {ctrl.options.map(opt => (
        <button key={opt} className={`seg-opt${value === opt ? ' seg-opt-active' : ''}`} onClick={() => onChange(opt)}>{opt}</button>
      ))}
    </div>
  );
  if (ctrl.type === 'select') return wrap(
    <select value={value} onChange={e => onChange(e.target.value)} className="input-select">
      {ctrl.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );
  if (ctrl.type === 'switch') return wrap(
    <button className={`switch${value ? ' switch-on' : ''}`} onClick={() => onChange(!value)} aria-pressed={!!value}>
      <span className="switch-thumb" />
    </button>
  );
  if (ctrl.type === 'text') return wrap(
    <input type="text" value={value} onChange={e => onChange(e.target.value)} className="input-text" />
  );
  if (ctrl.type === 'slider') return wrap(
    <div className="slider-wrap">
      <input type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step} value={value} onChange={e => onChange(Number(e.target.value))} />
      <span className="slider-value">{value}</span>
    </div>
  );
  if (ctrl.type === 'iconpick') {
    const ICONS = ['arrow-left-s-line','arrow-right-s-line','arrow-up-line','arrow-down-line','search-line','close-line','check-line','add-line','heart-line','heart-fill','map-pin-line','calendar-line','flight-takeoff-line','hotel-line','train-line','bus-line','user-line','user-fill','notification-3-line','settings-3-line','download-2-line','share-line','more-2-line','information-line','error-warning-line','wallet-3-line'];
    return wrap(
      <div className="icon-pick">
        <select value={value} onChange={e => onChange(e.target.value)} className="input-select">
          <option value="">— none —</option>
          {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
        </select>
        {value && <DIcon name={value} size={18} color={T.color.grey700} />}
      </div>
    );
  }
  return null;
}

// ─── Code panel ────────────────────────────────────────────────
function CodePanel({ code }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200); });
  }
  // light token highlight
  const html = code
    .replace(/[<&>]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;' })[c])
    .replace(/&lt;(\/?)([A-Z][A-Za-z]*)/g, '&lt;$1<span class="tk-tag">$2</span>')
    .replace(/(\w+)=(?=&quot;|\{)/g, '<span class="tk-attr">$1</span>=')
    .replace(/&quot;([^&]*?)&quot;/g, '<span class="tk-str">"$1"</span>')
    .replace(/\{([^}]*)\}/g, '{<span class="tk-expr">$1</span>}');
  return (
    <div className="code-panel">
      <div className="code-head">
        <span className="code-lang">jsx</span>
        <button className="code-copy" onClick={copy}>{copied ? '✓ Copied' : 'Copy'}</button>
      </div>
      <pre className="code-body"><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
    </div>
  );
}

// ─── Props table ───────────────────────────────────────────────
function PropsTable({ rows }) {
  return (
    <table className="prop-table">
      <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Notes</th></tr></thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.name}>
            <td><code>{r.name}</code></td>
            <td className="prop-type">{r.type}</td>
            <td><code>{r.default}</code></td>
            <td>{r.description || ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ─── Component page ────────────────────────────────────────────
function ComponentPage({ spec }) {
  const defaults = useMemo(() => Object.fromEntries(spec.controls.map(c => [c.id, c.default])), [spec.id]);
  const [cfg, setCfg] = useState(defaults);
  useEffect(() => setCfg(defaults), [spec.id, defaults]);

  const code = spec.code(cfg);
  return (
    <article className="page">
      <header className="page-head">
        <div className="eyebrow">{spec.group}</div>
        <h1>{spec.name} <span className="page-head-fa">{spec.persianName}</span></h1>
        <p className="lead">{spec.summary}</p>
      </header>

      <section className="preview-block">
        <div className="preview-stage">
          <div className="stage-canvas" dir="rtl">{spec.render(cfg)}</div>
          <div className="stage-shadow" />
        </div>
        <aside className="controls">
          <div className="controls-head">
            <h3>Configure</h3>
            <button className="controls-reset" onClick={() => setCfg(defaults)}>Reset</button>
          </div>
          {spec.controls.map(c => (
            <Control key={c.id} ctrl={c} value={cfg[c.id]} onChange={v => setCfg(prev => ({ ...prev, [c.id]: v }))} />
          ))}
        </aside>
      </section>

      <section className="code-block">
        <h2>Sample code</h2>
        <CodePanel code={code} />
      </section>

      <section className="props-block">
        <h2>Props</h2>
        <PropsTable rows={spec.props} />
      </section>
    </article>
  );
}

// ─── App ───────────────────────────────────────────────────────
function App() {
  const [current, setCurrent] = useState(() => location.hash.slice(1) || 'intro');
  useEffect(() => {
    const all = { ...FOUNDATIONS, ...SPECS };
    if (!all[current]) setCurrent('intro');
    location.hash = current;
  }, [current]);

  const all = { ...FOUNDATIONS, ...SPECS };
  const page = all[current];

  return (
    <div className="shell">
      <Sidebar current={current} onPick={setCurrent} />
      <main className="content">
        {page && (page.render && !SPECS[current] ? page.render() : <ComponentPage spec={page} />)}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

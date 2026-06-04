/* global React */
/* Extended primitives for the docs library — adds forced state props
   (hover / pressed / focus / disabled) so the docs can render every
   variant × tone × state combination without hover gymnastics. */

const ST = window.STDS;

// ─── Button ────────────────────────────────────────────────────
function DButton({ variant='filled', tone='primary', size='base', state='default', round=false, iconLeft, iconRight, children, full }) {
  const heightBySize = { sm: 32, base: 40, lg: 48, xl: 56 };
  const padBySize    = { sm: '6px 10px', base: '10px 14px', lg: '12px 18px', xl: '14px 22px' };
  const fontBySize   = { sm: 12, base: 14, lg: 14, xl: 16 };
  const iconBySize   = { sm: 14,  base: 16,  lg: 18,  xl: 20 };

  // Build palette resolver
  function tonal(scale) {
    const t = {
      primary:   { 50: ST.color.primary50, 100: ST.color.primary100, 200: ST.color.primary200, 500: ST.color.primary, 600: ST.color.primary600, 700: ST.color.primary700, 800: '#940000' },
      secondary: { 50: ST.color.secondary50, 100: '#dbddff', 200: '#bdc0ff', 500: ST.color.secondary, 600: '#3e45e5', 700: ST.color.secondary700, 800: '#0b12b2' },
      neutral:   { 50: ST.color.grey50, 100: ST.color.grey100, 200: ST.color.grey200, 500: ST.color.grey500, 600: ST.color.grey600, 700: ST.color.grey700, 800: ST.color.grey800 },
      error:     { 50: '#fef3f2', 100: '#feedeb', 200: '#fecdca', 500: '#ef3b2e', 600: ST.color.error, 700: ST.color.error700, 800: '#912018' },
      warning:   { 50: '#fffaeb', 100: '#fef6dc', 200: '#fedf89', 500: ST.color.warning, 600: '#dc6803', 700: ST.color.warning700, 800: '#93370d' },
      success:   { 50: ST.color.success50, 100: '#e5faf2', 200: '#a7ecd2', 500: ST.color.success, 600: '#0c8f5d', 700: ST.color.success700, 800: '#05603d' },
      info:      { 50: ST.color.info50, 100: '#e5f3ff', 200: '#b2ddff', 500: ST.color.info, 600: '#1570ef', 700: ST.color.info700, 800: '#1849a9' },
    };
    return t[tone][scale];
  }

  function grad(c1, c2) { return `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`; }

  const isDisabled = state === 'disabled';
  let background, color = '#fff', border = '0', boxShadow = 'none';

  if (isDisabled) {
    if (variant === 'filled') { background = ST.color.grey200; color = ST.color.grey400; }
    else { background = 'transparent'; color = ST.color.grey400; border = `1px solid ${ST.color.grey200}`; }
  } else if (variant === 'filled') {
    const s1 = state === 'pressed' ? tonal(700) : state === 'hover' ? tonal(600) : tonal(500);
    const s2 = state === 'pressed' ? tonal(800) : state === 'hover' ? tonal(700) : tonal(600);
    background = tone === 'neutral'
      ? grad(state === 'pressed' ? ST.color.grey800 : state === 'hover' ? ST.color.grey700 : '#384250',
             state === 'pressed' ? ST.color.grey900 : state === 'hover' ? ST.color.grey800 : '#1f2a37')
      : grad(s1, s2);
    color = '#fff';
    if (state === 'focus') boxShadow = `0 0 0 3px ${tonal(200)}`;
  } else if (variant === 'soft') {
    background = state === 'pressed' ? tonal(200) : state === 'hover' ? tonal(100) : tonal(50);
    color = tonal(700);
    border = `1px solid rgba(9,12,21,.06)`;
    if (state === 'focus') boxShadow = `0 0 0 3px ${tonal(200)}`;
  } else if (variant === 'ghost') {
    background = state === 'pressed' ? tonal(100) : state === 'hover' ? tonal(50) : 'transparent';
    color = tonal(700);
    border = `1px solid ${tonal(700)}`;
    if (state === 'focus') boxShadow = `0 0 0 3px ${tonal(200)}`;
  } else if (variant === 'link') {
    background = state === 'pressed' ? tonal(100) : state === 'hover' ? tonal(50) : 'transparent';
    color = tonal(700);
  }

  const isLoading = state === 'loading';

  return (
    <button disabled={isDisabled} style={{
      background, color, border, boxShadow,
      borderRadius: round ? 9999 : 12,
      padding: padBySize[size],
      minHeight: heightBySize[size],
      font: `600 ${fontBySize[size]}px/1 ${ST.font.fa}`,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      width: full ? '100%' : 'auto',
      outline: 'none',
    }}>
      {isLoading ? (
        <span style={{ width: iconBySize[size], height: iconBySize[size], borderRadius: 9999, border: `2px solid ${color}`, borderTopColor: 'transparent', display: 'inline-block', animation: 'spin 700ms linear infinite' }} />
      ) : (
        <>
          {iconLeft && <DIcon name={iconLeft} size={iconBySize[size]} />}
          {children}
          {iconRight && <DIcon name={iconRight} size={iconBySize[size]} />}
        </>
      )}
    </button>
  );
}

// ─── Chip ──────────────────────────────────────────────────────
function DChip({ variant='primary', state='default', type='filter', label='تهران', icon, dot }) {
  const isPill = !['rect','rectSelected'].includes(type);
  const palette = variant === 'primary'
    ? { fg: ST.color.primary700, dot: ST.color.primary700 }
    : { fg: ST.color.secondary700, dot: ST.color.secondary700 };

  const isDisabled = state === 'disabled';
  const isSelected = state === 'selected' || state === 'selectedHover';

  let bg = '#fff';
  let border = `1px solid ${ST.color.grey200}`;
  let color = ST.color.grey700;
  if (isDisabled) { bg = ST.color.grey100; color = ST.color.grey400; }
  else if (state === 'hover' || state === 'selectedHover') bg = '#f6f7f9';
  if (isSelected) { bg = '#edeff2'; border = 'none'; color = palette.fg; }

  return (
    <button disabled={isDisabled} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: type.startsWith('rect') ? '7px 12px' : '6px 12px',
      borderRadius: isPill ? 24 : 10,
      background: bg, border, color,
      font: `500 12px/16px ${ST.font.fa}`,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 8, height: 8, borderRadius: 9999, background: isSelected ? palette.dot : ST.color.grey400 }} />}
      {icon && <DIcon name={icon} size={14} />}
      {label}
      {state !== 'disabled' && type === 'dismiss' && <DIcon name="close-line" size={14} color="currentColor" />}
    </button>
  );
}

// ─── Badge ─────────────────────────────────────────────────────
function DBadge({ tone='primary', solid=false, dot=false, label='Label' }) {
  const palette = {
    primary:   { bg: ST.color.primary50, fg: ST.color.primary700, solid: ST.color.primary },
    secondary: { bg: ST.color.secondary50, fg: ST.color.secondary700, solid: ST.color.secondary },
    success:   { bg: ST.color.success50, fg: ST.color.success700, solid: ST.color.success },
    error:     { bg: '#feedeb', fg: ST.color.error700, solid: ST.color.error },
    warning:   { bg: ST.color.warning50, fg: ST.color.warning700, solid: ST.color.warning },
    info:      { bg: ST.color.info50, fg: ST.color.info700, solid: ST.color.info },
    neutral:   { bg: ST.color.grey100, fg: ST.color.grey700, solid: ST.color.grey700 },
  }[tone];

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px',
      borderRadius: 9999,
      background: solid ? palette.solid : palette.bg,
      color: solid ? '#fff' : palette.fg,
      font: `600 11px/16px ${ST.font.fa}`,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 9999, background: 'currentColor' }} />}
      {label}
    </span>
  );
}

// ─── Card ──────────────────────────────────────────────────────
function DCard({ variant='outlined', elevation='1', radius='xl', padding=16, children }) {
  const r = { sm: 4, md: 6, lg: 8, xl: 12, '2xl': 16, '3xl': 24 }[radius] ?? 12;
  let style = { background: '#fff', borderRadius: r, padding };
  if (variant === 'outlined') style.border = `1px solid ${ST.color.grey200}`;
  else if (variant === 'elevated') style.boxShadow = ST.shadow[Number(elevation)];
  else if (variant === 'brand') { style.background = ST.color.primary50; style.border = `1px solid ${ST.color.primary200}`; }
  else if (variant === 'plain') { /* nothing */ }
  return <div style={style}>{children}</div>;
}

// ─── Avatar ────────────────────────────────────────────────────
function DAvatar({ size='md', variant='circle', tone='primary', status=null, initials='SD' }) {
  const px = { xs: 24, sm: 32, md: 40, lg: 56, xl: 72 }[size];
  const color = ST.color[tone] || ST.color.primary;
  return (
    <div style={{ position: 'relative', width: px, height: px }}>
      <div style={{
        width: px, height: px, borderRadius: variant === 'circle' ? 9999 : 12,
        background: color, color: '#fff',
        font: `700 ${Math.round(px*0.38)}px/1 ${ST.font.en}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{initials}</div>
      {status && status !== 'none' && (
        <span style={{
          position: 'absolute', bottom: 0, right: 0,
          width: Math.round(px*0.3), height: Math.round(px*0.3),
          borderRadius: 9999,
          background: status === 'online' ? ST.color.success : status === 'away' ? ST.color.warning : status === 'busy' ? ST.color.error : ST.color.grey400,
          border: '2px solid #fff',
        }} />
      )}
    </div>
  );
}

// ─── TextInput ─────────────────────────────────────────────────
function DInput({ state='default', size='base', leading, trailing, label='Email', placeholder='you@example.com', value='', helper, error }) {
  const padBy = { sm: '8px 10px', base: '10px 12px', lg: '14px 14px' }[size];
  const fontBy = { sm: 13, base: 14, lg: 16 }[size];
  let bd = `1px solid ${ST.color.grey400}`;
  let bg = '#fff';
  let boxShadow = 'none';
  let color = ST.color.grey900;
  if (state === 'hover') bd = `1px solid ${ST.color.grey600}`;
  if (state === 'focus') { bd = `1px solid ${ST.color.secondary700}`; boxShadow = `0 0 0 3px rgba(34,53,140,.12)`; }
  if (state === 'error') { bd = `1px solid ${ST.color.error700}`; boxShadow = `0 0 0 3px rgba(180,35,24,.12)`; }
  if (state === 'disabled') { bd = `1px solid ${ST.color.grey300}`; bg = ST.color.grey100; color = ST.color.grey400; }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 260 }}>
      {label && <label style={{ font: `500 12px/16px ${ST.font.fa}`, color: ST.color.grey700 }}>{label}</label>}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: padBy, borderRadius: 12, border: bd, background: bg, boxShadow,
      }}>
        {leading && <DIcon name={leading} size={18} color={state === 'error' ? ST.color.error700 : ST.color.grey500} />}
        <input value={value} placeholder={placeholder} disabled={state === 'disabled'} readOnly style={{
          flex: 1, border: 0, outline: 0, background: 'transparent', minWidth: 0,
          font: `400 ${fontBy}px/${fontBy + 6}px ${ST.font.fa}`,
          color,
        }} />
        {trailing && <DIcon name={trailing} size={18} color={ST.color.grey500} />}
      </div>
      {(helper || error) && (
        <div style={{ font: `400 11px/14px ${ST.font.fa}`, color: state === 'error' ? ST.color.error700 : ST.color.grey600 }}>
          {state === 'error' ? error : helper}
        </div>
      )}
    </div>
  );
}

// ─── Checkbox ──────────────────────────────────────────────────
function DCheckbox({ state='default', checked=true, indeterminate=false, label='Direct flights only', size='md' }) {
  const px = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
  const isOn = checked || indeterminate;
  const isDisabled = state === 'disabled';
  const bg = isOn ? (isDisabled ? ST.color.grey300 : ST.color.primary) : '#fff';
  const bd = isOn ? bg : (isDisabled ? ST.color.grey300 : ST.color.grey400);
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: isDisabled ? 'not-allowed' : 'pointer' }}>
      <span style={{
        width: px, height: px, borderRadius: 6,
        background: bg, border: `2px solid ${bd}`,
        boxShadow: state === 'focus' ? `0 0 0 3px ${ST.color.primary50}` : 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
      }}>
        {indeterminate && <span style={{ width: px * 0.5, height: 2, background: '#fff' }} />}
        {checked && !indeterminate && <DIcon name="check-line" size={Math.round(px * 0.75)} color="#fff" />}
      </span>
      <span style={{ font: `500 13px/20px ${ST.font.fa}`, color: isDisabled ? ST.color.grey400 : ST.color.grey900 }}>{label}</span>
    </label>
  );
}

// ─── Radio ─────────────────────────────────────────────────────
function DRadio({ state='default', checked=true, label='Economy', size='md' }) {
  const px = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
  const isDisabled = state === 'disabled';
  const bd = checked ? (isDisabled ? ST.color.grey300 : ST.color.primary) : (isDisabled ? ST.color.grey300 : ST.color.grey400);
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: isDisabled ? 'not-allowed' : 'pointer' }}>
      <span style={{
        width: px, height: px, borderRadius: 9999, background: '#fff',
        border: `2px solid ${bd}`,
        boxShadow: state === 'focus' ? `0 0 0 3px ${ST.color.primary50}` : 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {checked && <span style={{ width: px * 0.5, height: px * 0.5, borderRadius: 9999, background: isDisabled ? ST.color.grey300 : ST.color.primary }} />}
      </span>
      <span style={{ font: `500 13px/20px ${ST.font.fa}`, color: isDisabled ? ST.color.grey400 : ST.color.grey900 }}>{label}</span>
    </label>
  );
}

// ─── Switch ────────────────────────────────────────────────────
function DSwitch({ on=true, state='default', size='md' }) {
  const dims = size === 'sm' ? { w: 32, h: 18, k: 14 } : size === 'lg' ? { w: 52, h: 30, k: 26 } : { w: 40, h: 24, k: 20 };
  const isDisabled = state === 'disabled';
  const bg = on ? (isDisabled ? ST.color.primary200 : ST.color.primary) : (isDisabled ? ST.color.grey200 : ST.color.grey300);
  return (
    <span style={{
      display: 'inline-block', width: dims.w, height: dims.h, borderRadius: 9999, background: bg,
      position: 'relative', cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: 'background 150ms',
      boxShadow: state === 'focus' ? `0 0 0 3px ${ST.color.primary50}` : 'none',
    }}>
      <span style={{
        position: 'absolute', top: 2, left: on ? dims.w - dims.k - 2 : 2,
        width: dims.k, height: dims.k, borderRadius: 9999, background: '#fff',
        boxShadow: '0 1px 2px rgba(0,0,0,.2)',
        transition: 'left 150ms',
      }} />
    </span>
  );
}

// ─── Alert ─────────────────────────────────────────────────────
function DAlert({ tone='success', title='Booking confirmed', desc='A receipt was sent to your email.', closable=true, hasIcon=true }) {
  const palette = {
    success:   { bg: ST.color.success50, fg: ST.color.success700, icon: 'check-line' },
    error:     { bg: '#feedeb',           fg: ST.color.error700,   icon: 'close-circle-line' },
    warning:   { bg: ST.color.warning50,  fg: ST.color.warning700, icon: 'error-warning-line' },
    info:      { bg: ST.color.info50,     fg: ST.color.info700,    icon: 'information-line' },
  }[tone];
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 16px', borderRadius: 12, background: palette.bg, color: palette.fg, alignItems: 'flex-start', width: 420 }}>
      {hasIcon && <div style={{ marginTop: 2 }}><DIcon name={palette.icon} size={20} /></div>}
      <div style={{ flex: 1 }}>
        <div style={{ font: `600 13px/20px ${ST.font.fa}` }}>{title}</div>
        {desc && <div style={{ font: `400 12px/18px ${ST.font.fa}`, opacity: .85, marginTop: 2 }}>{desc}</div>}
      </div>
      {closable && <span style={{ cursor: 'pointer', opacity: .7 }}><DIcon name="close-line" size={18} /></span>}
    </div>
  );
}

// ─── Progress ──────────────────────────────────────────────────
function DProgress({ tone='primary', value=62, size='md', label='' }) {
  const h = size === 'sm' ? 4 : size === 'lg' ? 10 : 6;
  const color = ST.color[tone] || ST.color.primary;
  return (
    <div style={{ width: 360 }}>
      {label && <div style={{ display: 'flex', justifyContent: 'space-between', font: `500 12px/16px ${ST.font.fa}`, color: ST.color.grey700, marginBottom: 6 }}><span>{label}</span><span>{value}%</span></div>}
      <div style={{ width: '100%', height: h, background: ST.color.grey200, borderRadius: 9999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, background: tone === 'primary' ? ST.grad.primary : color, borderRadius: 9999 }} />
      </div>
    </div>
  );
}

Object.assign(window, { DButton, DChip, DBadge, DCard, DAvatar, DInput, DCheckbox, DRadio, DSwitch, DAlert, DProgress });

// ─── Divider ───────────────────────────────────────────────────
function DDivider({ orientation='horizontal', variant='solid', label, color='#e3e8ef', thickness=1 }) {
  const isV = orientation === 'vertical';
  const dash = variant === 'dashed' ? '6 6' : variant === 'dotted' ? '2 5' : '0';
  if (label) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: 360 }}>
        <span style={{ flex: 1, height: thickness, background: variant === 'solid' ? color : 'transparent', borderTop: variant !== 'solid' ? `${thickness}px ${variant} ${color}` : 'none' }} />
        <span style={{ font: `500 12px/1 ${ST.font.fa}`, color: ST.color.grey500 }}>{label}</span>
        <span style={{ flex: 1, height: thickness, background: variant === 'solid' ? color : 'transparent', borderTop: variant !== 'solid' ? `${thickness}px ${variant} ${color}` : 'none' }} />
      </div>
    );
  }
  if (isV) return <span style={{ display: 'inline-block', width: thickness, height: 56, background: variant === 'solid' ? color : 'transparent', borderLeft: variant !== 'solid' ? `${thickness}px ${variant} ${color}` : 'none' }} />;
  return <span style={{ display: 'block', width: 360, height: thickness, background: variant === 'solid' ? color : 'transparent', borderTop: variant !== 'solid' ? `${thickness}px ${variant} ${color}` : 'none' }} />;
}

// ─── Skeleton ──────────────────────────────────────────────────
function DSkeleton({ shape='rect', width=200, height=16, radius=8, animated=true }) {
  const r = shape === 'circle' ? 9999 : shape === 'pill' ? 9999 : radius;
  const w = shape === 'circle' ? height : width;
  return (
    <span style={{
      display: 'inline-block', width: w, height,
      borderRadius: r,
      background: animated
        ? 'linear-gradient(90deg, #eef0f3 0%, #f6f7f9 50%, #eef0f3 100%)'
        : '#eef0f3',
      backgroundSize: '200% 100%',
      animation: animated ? 'shimmer 1.6s linear infinite' : 'none',
    }} />
  );
}

// ─── HelperText ────────────────────────────────────────────────
function DHelperText({ tone='neutral', text='Helper text goes here.', icon=true }) {
  const palette = {
    neutral: { fg: ST.color.grey600, icon: null },
    error:   { fg: ST.color.error700, icon: 'error-warning-line' },
    success: { fg: ST.color.success700, icon: 'check-line' },
    warning: { fg: ST.color.warning700, icon: 'error-warning-line' },
    info:    { fg: ST.color.info700,    icon: 'information-line' },
  }[tone];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `500 11px/16px ${ST.font.fa}`, color: palette.fg }}>
      {icon && palette.icon && <DIcon name={palette.icon} size={14} color={palette.fg} />}
      {text}
    </span>
  );
}

// ─── ToggleButton ──────────────────────────────────────────────
function DToggleButton({ items=['پرواز','هتل','قطار','اتوبوس'], active=0, size='base', tone='primary', stretch=false }) {
  const pad = { sm: '6px 10px', base: '8px 14px', lg: '10px 18px' }[size];
  const fontSize = { sm: 12, base: 13, lg: 14 }[size];
  const activeBg = tone === 'primary' ? '#fff' : '#fff';
  const activeColor = tone === 'primary' ? ST.color.primary700 : ST.color.secondary700;
  return (
    <div style={{ display: 'inline-flex', background: ST.color.grey100, borderRadius: 10, padding: 3, gap: 2, width: stretch ? '100%' : 'auto' }}>
      {items.map((label, i) => (
        <button key={i} style={{
          flex: stretch ? 1 : 'none',
          padding: pad,
          borderRadius: 8,
          border: 0,
          background: i === active ? activeBg : 'transparent',
          color: i === active ? activeColor : ST.color.grey700,
          font: `600 ${fontSize}px/1 ${ST.font.fa}`,
          cursor: 'pointer',
          boxShadow: i === active ? '0 1px 2px rgba(0,0,0,.06)' : 'none',
          transition: 'background 150ms',
        }}>{label}</button>
      ))}
    </div>
  );
}

// ─── FAB ───────────────────────────────────────────────────────
function DFAB({ size='base', tone='primary', state='default', icon='add-line', extended=false, label='افزودن' }) {
  const px = { sm: 40, base: 56, lg: 64 }[size];
  const iconSize = { sm: 18, base: 24, lg: 28 }[size];
  let bg;
  if (tone === 'primary') bg = state === 'pressed' ? 'linear-gradient(180deg,#c20000,#940000)' : state === 'hover' ? ST.grad.primaryHover : ST.grad.primary;
  else if (tone === 'secondary') bg = state === 'pressed' ? 'linear-gradient(180deg,#242bcc,#0b12b2)' : ST.grad.secondary;
  else if (tone === 'neutral') bg = ST.grad.neutral;
  else if (tone === 'surface') bg = '#fff';
  return (
    <button disabled={state === 'disabled'} style={{
      background: state === 'disabled' ? ST.color.grey200 : bg,
      color: state === 'disabled' ? ST.color.grey400 : (tone === 'surface' ? ST.color.primary700 : '#fff'),
      border: tone === 'surface' ? `1px solid ${ST.color.grey200}` : 'none',
      borderRadius: extended ? 9999 : '50%',
      width: extended ? 'auto' : px,
      height: px,
      padding: extended ? `0 ${px * 0.4}px` : 0,
      boxShadow: state === 'disabled' ? 'none' : ST.shadow[3],
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      cursor: state === 'disabled' ? 'not-allowed' : 'pointer',
      font: `600 ${iconSize - 8}px/1 ${ST.font.fa}`,
      transition: 'background 150ms, box-shadow 150ms',
    }}>
      <DIcon name={icon} size={iconSize} />
      {extended && <span>{label}</span>}
    </button>
  );
}

Object.assign(window, { DDivider, DSkeleton, DHelperText, DToggleButton, DFAB });

// ─── Breadcrumb ────────────────────────────────────────────────
function DBreadcrumb({ items=['خانه','پروازها','تهران','تهران ← مشهد'], separator='chevron', size='base' }) {
  const fontSize = { sm: 11, base: 12, lg: 14 }[size];
  const sep = separator === 'slash' ? '/' : separator === 'dot' ? '·' : null;
  return (
    <nav style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }} dir="rtl">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            <span style={{
              font: `${isLast ? 600 : 500} ${fontSize}px/${fontSize + 4}px ${ST.font.fa}`,
              color: isLast ? ST.color.grey900 : ST.color.grey600,
              cursor: isLast ? 'default' : 'pointer',
            }}>{item}</span>
            {!isLast && (
              sep
                ? <span style={{ color: ST.color.grey400, font: `400 ${fontSize}px/1 ${ST.font.en}` }}>{sep}</span>
                : <DIcon name="arrow-left-s-line" size={fontSize + 2} color={ST.color.grey400} />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

// ─── Pagination ────────────────────────────────────────────────
function DPagination({ totalPages=12, current=3, siblings=1, size='base', variant='default' }) {
  const px = { sm: 28, base: 36, lg: 44 }[size];
  const fontSize = { sm: 12, base: 13, lg: 14 }[size];

  // build page list with ellipsis
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= current - siblings && i <= current + siblings)) pages.push(i);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }

  const cellStyle = (active) => ({
    width: variant === 'compact' ? 'auto' : px,
    minWidth: px,
    height: px,
    padding: variant === 'compact' ? `0 ${px * 0.3}px` : 0,
    border: variant === 'default' && !active ? `1px solid ${ST.color.grey200}` : 'none',
    background: active ? ST.grad.primary : '#fff',
    color: active ? '#fff' : ST.color.grey700,
    borderRadius: variant === 'rounded' ? 9999 : 8,
    font: `600 ${fontSize}px/1 ${ST.font.en}`,
    cursor: active ? 'default' : 'pointer',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  });

  return (
    <nav style={{ display: 'inline-flex', gap: variant === 'compact' ? 2 : 6, alignItems: 'center' }}>
      <button style={cellStyle(false)} aria-label="prev"><DIcon name="arrow-right-s-line" size={fontSize + 4} color="currentColor" /></button>
      {pages.map((p, i) =>
        p === '…'
          ? <span key={i} style={{ ...cellStyle(false), background: 'transparent', border: 'none', cursor: 'default', color: ST.color.grey400 }}>…</span>
          : <button key={i} style={cellStyle(p === current)}>{p}</button>
      )}
      <button style={cellStyle(false)} aria-label="next"><DIcon name="arrow-left-s-line" size={fontSize + 4} color="currentColor" /></button>
    </nav>
  );
}

// ─── Tooltip ───────────────────────────────────────────────────
function DTooltip({ placement='top', tone='dark', children='تأیید فوری · پرداخت امن', hasArrow=true }) {
  const bg = tone === 'dark' ? ST.color.grey800 : tone === 'primary' ? ST.color.primary : '#fff';
  const fg = tone === 'light' ? ST.color.grey900 : '#fff';
  const border = tone === 'light' ? `1px solid ${ST.color.grey200}` : 'none';

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 80, minWidth: 200 }}>
      {/* trigger placeholder */}
      <div style={{
        width: 64, height: 32, borderRadius: 8,
        border: `1px dashed ${ST.color.grey300}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        font: `500 11px/1 ${ST.font.en}`, color: ST.color.grey400,
      }}>trigger</div>

      {/* tooltip */}
      <div style={{
        position: 'absolute',
        ...(placement === 'top'    && { bottom: '70%', left: '50%', transform: 'translateX(-50%)' }),
        ...(placement === 'bottom' && { top: '70%',    left: '50%', transform: 'translateX(-50%)' }),
        ...(placement === 'left'   && { right: '70%',  top: '50%',  transform: 'translateY(-50%)' }),
        ...(placement === 'right'  && { left: '70%',   top: '50%',  transform: 'translateY(-50%)' }),
        background: bg, color: fg, border,
        padding: '6px 10px',
        borderRadius: 8,
        font: `500 12px/16px ${ST.font.fa}`,
        whiteSpace: 'nowrap',
        boxShadow: ST.shadow[2],
        pointerEvents: 'none',
      }}>
        {children}
        {hasArrow && (
          <span style={{
            position: 'absolute',
            width: 8, height: 8, background: bg, transform: 'rotate(45deg)',
            border: border, borderTop: 'none', borderLeft: 'none',
            ...(placement === 'top'    && { bottom: -4, left: '50%', marginLeft: -4 }),
            ...(placement === 'bottom' && { top: -4,    left: '50%', marginLeft: -4, borderTop: border, borderLeft: border, borderBottom: 'none', borderRight: 'none' }),
            ...(placement === 'left'   && { right: -4,  top: '50%',  marginTop: -4 }),
            ...(placement === 'right'  && { left: -4,   top: '50%',  marginTop: -4, borderTop: border, borderLeft: border, borderBottom: 'none', borderRight: 'none' }),
          }} />
        )}
      </div>
    </div>
  );
}

// ─── DigitalTextField (OTP) ────────────────────────────────────
function DDigitalTextField({ length=5, filled=3, state='default', size='base' }) {
  const px = { sm: 36, base: 44, lg: 56 }[size];
  const fontSize = { sm: 16, base: 20, lg: 24 }[size];

  return (
    <div style={{ display: 'inline-flex', gap: 8 }} dir="ltr">
      {Array.from({ length }).map((_, i) => {
        const isFilled = i < filled;
        const isFocus = i === filled && state === 'focus';
        const isError = state === 'error';
        let bd = `1px solid ${ST.color.grey300}`;
        let boxShadow = 'none';
        if (isFocus) { bd = `1px solid ${ST.color.secondary700}`; boxShadow = `0 0 0 3px rgba(34,53,140,.12)`; }
        if (isError) bd = `1px solid ${ST.color.error700}`;
        return (
          <span key={i} style={{
            width: px, height: px, borderRadius: 10,
            border: bd,
            background: state === 'disabled' ? ST.color.grey100 : '#fff',
            boxShadow,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            font: `600 ${fontSize}px/1 ${ST.font.en}`,
            color: state === 'disabled' ? ST.color.grey400 : ST.color.grey900,
          }}>
            {isFilled ? Math.floor(Math.random() * 10) : (isFocus ? <span style={{ width: 2, height: fontSize, background: ST.color.secondary700, animation: 'blink 1s steps(1) infinite' }} /> : '')}
          </span>
        );
      })}
    </div>
  );
}

// ─── Range (slider) ────────────────────────────────────────────
function DRange({ min=0, max=100, value=42, value2=78, dual=false, tone='primary', size='base', state='default', showValue=true, marks=false }) {
  const h = { sm: 2, base: 4, lg: 6 }[size];
  const thumb = { sm: 14, base: 18, lg: 22 }[size];
  const color = tone === 'primary' ? ST.color.primary : tone === 'secondary' ? ST.color.secondary : ST.color.success;
  const trackBg = state === 'disabled' ? ST.color.grey100 : ST.color.grey200;
  const fillBg = state === 'disabled' ? ST.color.grey300 : color;

  const pctStart = dual ? ((value - min) / (max - min)) * 100 : 0;
  const pctEnd = dual ? ((value2 - min) / (max - min)) * 100 : ((value - min) / (max - min)) * 100;

  return (
    <div style={{ width: 360, padding: '12px 8px' }}>
      {showValue && (
        <div style={{ display: 'flex', justifyContent: 'space-between', font: `600 13px/16px ${ST.font.en}`, color: ST.color.grey900, marginBottom: 12 }} dir="ltr">
          {dual ? <><span>{value}</span><span>{value2}</span></> : <><span style={{ color: ST.color.grey500 }}>{min}</span><span>{value}</span><span style={{ color: ST.color.grey500 }}>{max}</span></>}
        </div>
      )}
      <div style={{ position: 'relative', height: thumb }}>
        <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)', height: h, borderRadius: 9999, background: trackBg }} />
        <span style={{ position: 'absolute', left: `${pctStart}%`, width: `${pctEnd - pctStart}%`, top: '50%', transform: 'translateY(-50%)', height: h, borderRadius: 9999, background: fillBg }} />
        {dual && (
          <span style={{ position: 'absolute', left: `${pctStart}%`, top: '50%', transform: 'translate(-50%,-50%)', width: thumb, height: thumb, borderRadius: 9999, background: '#fff', border: `2px solid ${fillBg}`, boxShadow: ST.shadow[1] }} />
        )}
        <span style={{ position: 'absolute', left: `${pctEnd}%`, top: '50%', transform: 'translate(-50%,-50%)', width: thumb, height: thumb, borderRadius: 9999, background: '#fff', border: `2px solid ${fillBg}`, boxShadow: state === 'focus' ? `0 0 0 6px ${ST.color.primary50}` : ST.shadow[1] }} />
        {marks && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 'calc(50% + 14px)', display: 'flex', justifyContent: 'space-between', font: `500 10px/1 ${ST.font.en}`, color: ST.color.grey500 }} dir="ltr">
            {[0, 25, 50, 75, 100].map(m => <span key={m}>{m}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Modal ─────────────────────────────────────────────────────
function DModal({ size='base', hasIcon=true, tone='info', title='حذف رزرو؟', desc='این عملیات قابل بازگشت نیست. آیا مطمئن هستید؟', primaryLabel='حذف', secondaryLabel='انصراف', closable=true, scrim=true }) {
  const widths = { sm: 320, base: 400, lg: 480 };
  const iconPal = {
    info:    { bg: ST.color.info50,    fg: ST.color.info700,    icon: 'information-line' },
    success: { bg: ST.color.success50, fg: ST.color.success700, icon: 'check-line' },
    warning: { bg: ST.color.warning50, fg: ST.color.warning700, icon: 'error-warning-line' },
    error:   { bg: '#feedeb',           fg: ST.color.error700,   icon: 'error-warning-line' },
  }[tone];

  return (
    <div style={{ position: 'relative', padding: 24, width: widths[size] + 40, background: scrim ? 'rgba(9,12,21,0.40)' : 'transparent', borderRadius: 16 }}>
      <div style={{
        background: '#fff', borderRadius: 16,
        boxShadow: ST.shadow[4],
        overflow: 'hidden',
        width: widths[size],
        margin: '0 auto',
      }}>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', position: 'relative' }}>
          {closable && (
            <span style={{ position: 'absolute', top: 12, right: 12, cursor: 'pointer', color: ST.color.grey500 }}>
              <DIcon name="close-line" size={20} />
            </span>
          )}
          {hasIcon && (
            <div style={{ width: 48, height: 48, borderRadius: 9999, background: iconPal.bg, color: iconPal.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DIcon name={iconPal.icon} size={24} color={iconPal.fg} />
            </div>
          )}
          <div>
            <div style={{ font: `700 16px/22px ${ST.font.fa}`, color: ST.color.grey900 }}>{title}</div>
            <div style={{ font: `400 13px/20px ${ST.font.fa}`, color: ST.color.grey600, marginTop: 6 }}>{desc}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, padding: 16, borderTop: `1px solid ${ST.color.grey100}` }}>
          {secondaryLabel && (
            <button style={{
              flex: 1, padding: '10px 14px', borderRadius: 12,
              background: '#fff', color: ST.color.grey700, border: `1px solid ${ST.color.grey300}`,
              font: `600 14px/1 ${ST.font.fa}`, cursor: 'pointer',
            }}>{secondaryLabel}</button>
          )}
          <button style={{
            flex: 1, padding: '10px 14px', borderRadius: 12,
            background: tone === 'error' ? `linear-gradient(180deg, ${ST.color.error}, ${ST.color.error700})` : ST.grad.primary,
            color: '#fff', border: 'none',
            font: `600 14px/1 ${ST.font.fa}`, cursor: 'pointer',
          }}>{primaryLabel}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DBreadcrumb, DPagination, DTooltip, DDigitalTextField, DRange, DModal });

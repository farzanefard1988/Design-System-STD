/* global React */
const { useState } = React;
const t = window.STDS;

// ─── Primitive: Button ─────────────────────────────────────────
function Button({ variant='filled', tone='primary', size='base', icon, iconRight, children, full, onClick, disabled }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);

  const heightBySize = { sm: 36, base: 48, lg: 56 };
  const padBySize    = { sm: '8px 12px', base: '12px 16px', lg: '14px 20px' };
  const fontBySize   = { sm: 12, base: 14, lg: 16 };

  let bg, color = t.color.white, border = 'none';
  if (disabled) { bg = t.color.grey200; color = t.color.grey400; }
  else if (variant === 'filled' && tone === 'primary')
    bg = press ? t.grad.primaryHover : hover ? t.grad.primaryHover : t.grad.primary;
  else if (variant === 'filled' && tone === 'secondary')
    bg = hover ? 'linear-gradient(180deg,#3e45e5,#242bcc)' : t.grad.secondary;
  else if (variant === 'filled' && tone === 'neutral')
    bg = t.grad.neutral;
  else if (variant === 'soft' && tone === 'primary') { bg = 'rgba(245,61,70,.1)'; color = t.color.primary700; border = '1px solid rgba(9,12,21,.1)'; }
  else if (variant === 'soft' && tone === 'secondary') { bg = 'rgba(87,94,255,.1)'; color = t.color.secondary700; border = '1px solid rgba(9,12,21,.1)'; }
  else if (variant === 'ghost') { bg = 'transparent'; color = t.color.primary700; border = `1px solid ${t.color.primary700}`; }
  else if (variant === 'link') { bg = hover ? 'rgba(245,61,70,.1)' : 'transparent'; color = t.color.primary700; }

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      disabled={disabled}
      style={{
        background: bg,
        color,
        border,
        borderRadius: 12,
        padding: padBySize[size],
        minHeight: heightBySize[size],
        font: `600 ${fontBySize[size]}px/1 ${t.font.fa}`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        width: full ? '100%' : 'auto',
        transition: 'background 150ms',
        outline: 'none',
      }}
    >
      {icon && <span style={{ width: 20, height: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</span>}
      {children}
      {iconRight && <span style={{ width: 20, height: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{iconRight}</span>}
    </button>
  );
}

// ─── Primitive: Icon (RemixIcon) ───────────────────────────────
function Icon({ name, size=20, color='currentColor' }) {
  return <i className={`ri-${name}`} style={{ fontSize: size, color, lineHeight: 1, display: 'inline-flex', alignItems: 'center' }} />;
}

// ─── Primitive: Chip ────────────────────────────────────────────
function Chip({ children, selected, onClick, leading }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 12px',
      borderRadius: 9999,
      background: selected ? t.color.primary50 : t.color.white,
      border: `1px solid ${selected ? t.color.primary200 : t.color.grey200}`,
      color: selected ? t.color.primary700 : t.color.grey700,
      font: `500 12px/16px ${t.font.fa}`,
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    }}>
      {leading}
      {children}
    </button>
  );
}

// ─── Primitive: Card ────────────────────────────────────────────
function Card({ children, style, elevated, brand, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: brand ? t.color.primary50 : t.color.white,
      borderRadius: 16,
      padding: 16,
      border: brand ? `1px solid ${t.color.primary200}` : elevated ? 'none' : `1px solid ${t.color.grey200}`,
      boxShadow: elevated ? t.shadow[1] : 'none',
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

// ─── Primitive: Badge ───────────────────────────────────────────
function Badge({ tone='primary', children, solid }) {
  const palette = {
    primary:   { bg: t.color.primary50,   fg: t.color.primary700,   solidBg: t.color.primary,   solidFg: '#fff' },
    secondary: { bg: t.color.secondary50, fg: t.color.secondary700, solidBg: t.color.secondary, solidFg: '#fff' },
    success:   { bg: t.color.success50,   fg: t.color.success700,   solidBg: t.color.success,   solidFg: '#fff' },
    error:     { bg: t.color.error50,     fg: t.color.error700,     solidBg: t.color.error,     solidFg: '#fff' },
    warning:   { bg: t.color.warning50,   fg: t.color.warning700,   solidBg: t.color.warning,   solidFg: '#fff' },
    info:      { bg: t.color.info50,      fg: t.color.info700,      solidBg: t.color.info,      solidFg: '#fff' },
    neutral:   { bg: t.color.grey100,     fg: t.color.grey700,      solidBg: t.color.grey700,   solidFg: '#fff' },
  }[tone] || {};
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px',
      borderRadius: 9999,
      background: solid ? palette.solidBg : palette.bg,
      color: solid ? palette.solidFg : palette.fg,
      font: `600 11px/16px ${t.font.fa}`,
    }}>{children}</span>
  );
}

// ─── Primitive: Avatar ──────────────────────────────────────────
function Avatar({ initials, color = t.color.secondary, size=40, status }) {
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <div style={{
        width: size, height: size, borderRadius: 9999,
        background: color, color: '#fff',
        font: `700 ${size*0.4}px/1 ${t.font.en}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>{initials}</div>
      {status && (
        <span style={{
          position: 'absolute', bottom: 0, right: 0,
          width: size*0.3, height: size*0.3, borderRadius: 9999,
          background: status === 'online' ? t.color.success : status === 'away' ? t.color.warning : t.color.grey400,
          border: '2px solid #fff',
        }} />
      )}
    </div>
  );
}

Object.assign(window, { Button, Icon, Chip, Card, Badge, Avatar });

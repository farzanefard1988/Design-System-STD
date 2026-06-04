/* global React, DButton, DChip, DBadge, DCard, DAvatar, DInput, DCheckbox, DRadio, DSwitch, DAlert, DProgress */
// Component spec definitions — controls schema, render fn, code generator.
// Each entry follows the same shape:
//   { id, name, persianName, group, summary,
//     controls: [{ id, label, type, options? , default }],
//     render: (cfg) => ReactNode,
//     code:   (cfg) => string,
//     props:  [{ name, type, default, description }]  // table rows
//   }

const SP = window.STDS;

function toJsx(name, attrs, child) {
  const a = Object.entries(attrs).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== false)
    .map(([k, v]) => v === true ? k : (typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`));
  if (!child) return `<${name}${a.length ? ' ' + a.join(' ') : ''} />`;
  return `<${name}${a.length ? ' ' + a.join(' ') : ''}>${child}</${name}>`;
}

window.SPECS = {
  button: {
    id: 'button', name: 'Button', persianName: 'دکمه', group: 'Actions',
    summary: 'Primary call-to-action. 4 styles × 8 tones × 4 sizes × 5 states × round on/off. Default-style is filled-primary with a 180° gradient.',
    controls: [
      { id: 'variant', label: 'Style',  type: 'segment', options: ['filled','soft','ghost','link'], default: 'filled' },
      { id: 'tone',    label: 'Tone',   type: 'select',  options: ['primary','secondary','neutral','success','error','warning','info'], default: 'primary' },
      { id: 'size',    label: 'Size',   type: 'segment', options: ['sm','base','lg','xl'], default: 'base' },
      { id: 'state',   label: 'State',  type: 'select',  options: ['default','hover','pressed','focus','loading','disabled'], default: 'default' },
      { id: 'round',   label: 'Round',  type: 'switch',  default: false },
      { id: 'full',    label: 'Full width', type: 'switch', default: false },
      { id: 'iconLeft',  label: 'Icon · Left',  type: 'iconpick', default: '' },
      { id: 'iconRight', label: 'Icon · Right', type: 'iconpick', default: 'arrow-left-s-line' },
      { id: 'label',   label: 'Label', type: 'text', default: 'ادامه' },
    ],
    render: (c) => <DButton variant={c.variant} tone={c.tone} size={c.size} state={c.state} round={c.round} full={c.full} iconLeft={c.iconLeft || undefined} iconRight={c.iconRight || undefined}>{c.label}</DButton>,
    code: (c) => toJsx('Button', { variant: c.variant, tone: c.tone, size: c.size, state: c.state !== 'default' ? c.state : undefined, round: c.round || undefined, full: c.full || undefined, iconLeft: c.iconLeft || undefined, iconRight: c.iconRight || undefined }, c.label),
    props: [
      { name: 'variant', type: '"filled" | "soft" | "ghost" | "link"', default: '"filled"', description: 'Visual style. Filled = primary CTA, Soft = secondary, Ghost = outlined, Link = inline.' },
      { name: 'tone',    type: '"primary" | "secondary" | "neutral" | "success" | "error" | "warning" | "info"', default: '"primary"', description: 'Color family. Drives gradient stops & content color.' },
      { name: 'size',    type: '"sm" | "base" | "lg" | "xl"', default: '"base"', description: 'Height: 32 / 40 / 48 / 56 px.' },
      { name: 'state',   type: '"default" | "hover" | "pressed" | "focus" | "loading" | "disabled"', default: '"default"', description: 'For docs/storybook use; in production state is driven by user interaction.' },
      { name: 'round',   type: 'boolean', default: 'false', description: 'When true, radius switches from 12 px (xl) to full pill.' },
      { name: 'full',    type: 'boolean', default: 'false', description: 'Stretch to fill parent width.' },
      { name: 'iconLeft / iconRight', type: 'RemixIcon name (string)', default: 'undefined', description: 'e.g. "arrow-left-s-line".' },
    ],
  },

  chip: {
    id: 'chip', name: 'Chip', persianName: 'چیپ', group: 'Selection',
    summary: 'Compact toggle. Two shapes (pill 24 px / rect 10 px), 8 selection states, optional dot or icon.',
    controls: [
      { id: 'variant', label: 'Variant', type: 'segment', options: ['primary','secondary'], default: 'primary' },
      { id: 'type',    label: 'Shape',   type: 'segment', options: ['pill','rect','dismiss'], default: 'pill' },
      { id: 'state',   label: 'State',   type: 'select',  options: ['default','hover','selected','selectedHover','disabled'], default: 'default' },
      { id: 'dot',     label: 'Leading dot',  type: 'switch', default: false },
      { id: 'icon',    label: 'Leading icon', type: 'iconpick', default: '' },
      { id: 'label',   label: 'Label',   type: 'text',    default: 'تهران' },
    ],
    render: (c) => <DChip variant={c.variant} type={c.type} state={c.state} dot={c.dot} icon={c.icon || undefined} label={c.label} />,
    code: (c) => toJsx('Chip', { variant: c.variant, type: c.type === 'pill' ? undefined : c.type, state: c.state !== 'default' ? c.state : undefined, dot: c.dot || undefined, icon: c.icon || undefined, label: c.label }),
    props: [
      { name: 'variant', type: '"primary" | "secondary"', default: '"primary"', description: 'Color of selected/dot state. Primary = red, Secondary = indigo.' },
      { name: 'type',    type: '"pill" | "rect" | "dismiss"', default: '"pill"', description: 'Pill = 24 px radius (filters), Rect = 10 px (forms), Dismiss = trailing × icon.' },
      { name: 'state',   type: '"default" | "hover" | "selected" | "selectedHover" | "disabled"', default: '"default"' },
      { name: 'dot',     type: 'boolean', default: 'false', description: 'Show a leading colored dot (category indicator).' },
      { name: 'icon',    type: 'RemixIcon name', default: 'undefined' },
      { name: 'label',   type: 'string', default: '"Label"' },
    ],
  },

  badge: {
    id: 'badge', name: 'Badge', persianName: 'نشان', group: 'Display',
    summary: 'Tiny status pill. 7 tones × solid / soft × optional leading dot. Used for counts, statuses, "new" flags.',
    controls: [
      { id: 'tone',  label: 'Tone',  type: 'select', options: ['primary','secondary','success','error','warning','info','neutral'], default: 'success' },
      { id: 'solid', label: 'Solid', type: 'switch', default: false },
      { id: 'dot',   label: 'Leading dot', type: 'switch', default: true },
      { id: 'label', label: 'Label', type: 'text',   default: 'تأیید شد' },
    ],
    render: (c) => <DBadge tone={c.tone} solid={c.solid} dot={c.dot} label={c.label} />,
    code: (c) => toJsx('Badge', { tone: c.tone, solid: c.solid || undefined, dot: c.dot || undefined }, c.label),
    props: [
      { name: 'tone',  type: '"primary" | "secondary" | "success" | "error" | "warning" | "info" | "neutral"', default: '"primary"' },
      { name: 'solid', type: 'boolean', default: 'false', description: 'When true, background = tone-500; text = white.' },
      { name: 'dot',   type: 'boolean', default: 'false', description: 'Show a 6 px leading dot in the current text color.' },
      { name: 'children', type: 'ReactNode', default: '—', description: 'Label content.' },
    ],
  },

  card: {
    id: 'card', name: 'Card', persianName: 'کارت', group: 'Surface',
    summary: 'Surface container. Four variants — Plain, Outlined (default), Elevated, Brand-tinted — with configurable radius and padding. Never combine outline + shadow.',
    controls: [
      { id: 'variant',   label: 'Variant',   type: 'segment', options: ['outlined','elevated','brand','plain'], default: 'outlined' },
      { id: 'elevation', label: 'Elevation', type: 'segment', options: ['1','2','3','4','5'], default: '1' },
      { id: 'radius',    label: 'Radius',    type: 'select',  options: ['sm','md','lg','xl','2xl','3xl'], default: 'xl' },
      { id: 'padding',   label: 'Padding (px)', type: 'select', options: ['12','16','20','24'], default: '16' },
    ],
    render: (c) => (
      <DCard variant={c.variant} elevation={c.elevation} radius={c.radius} padding={Number(c.padding)}>
        <div style={{ font: `600 14px/20px ${SP.font.fa}`, color: SP.color.grey900, marginBottom: 4 }}>Espinas Palace · 5★</div>
        <div style={{ font: `400 12px/18px ${SP.font.fa}`, color: SP.color.grey600, marginBottom: 10 }}>Velenjak, Tehran · 3 nights</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 18px/24px ${SP.font.fa}`, color: SP.color.primary700 }}>۴٬۶۵۰٬۰۰۰ تومان</span>
          <DBadge tone="success" dot label="Free cancel" />
        </div>
      </DCard>
    ),
    code: (c) => toJsx('Card', { variant: c.variant, elevation: c.variant === 'elevated' ? c.elevation : undefined, radius: c.radius !== 'xl' ? c.radius : undefined, padding: Number(c.padding) !== 16 ? Number(c.padding) : undefined }, `\n  <h3>Espinas Palace · 5★</h3>\n  <p>Velenjak, Tehran · 3 nights</p>\n`),
    props: [
      { name: 'variant',   type: '"plain" | "outlined" | "elevated" | "brand"', default: '"outlined"' },
      { name: 'elevation', type: '1 | 2 | 3 | 4 | 5', default: '1', description: 'Only when variant="elevated". Two-layer drop shadow.' },
      { name: 'radius',    type: '"sm" | "md" | "lg" | "xl" | "2xl" | "3xl"', default: '"xl"' },
      { name: 'padding',   type: 'number (px)', default: '16' },
    ],
  },

  avatar: {
    id: 'avatar', name: 'Avatar', persianName: 'آواتار', group: 'Display',
    summary: 'User representation. 5 sizes × circle / rect × optional status indicator.',
    controls: [
      { id: 'size',    label: 'Size',    type: 'segment', options: ['xs','sm','md','lg','xl'], default: 'md' },
      { id: 'variant', label: 'Variant', type: 'segment', options: ['circle','rect'], default: 'circle' },
      { id: 'tone',    label: 'Color',   type: 'select',  options: ['primary','secondary','tertiary','success','warning','info','grey700'], default: 'tertiary' },
      { id: 'status',  label: 'Status',  type: 'select',  options: ['none','online','away','busy','offline'], default: 'online' },
      { id: 'initials',label: 'Initials',type: 'text',    default: 'SA' },
    ],
    render: (c) => <DAvatar size={c.size} variant={c.variant} tone={c.tone} status={c.status} initials={c.initials} />,
    code: (c) => toJsx('Avatar', { size: c.size !== 'md' ? c.size : undefined, variant: c.variant !== 'circle' ? c.variant : undefined, tone: c.tone, status: c.status !== 'none' ? c.status : undefined, initials: c.initials }),
    props: [
      { name: 'size',    type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: '24 / 32 / 40 / 56 / 72 px.' },
      { name: 'variant', type: '"circle" | "rect"', default: '"circle"' },
      { name: 'tone',    type: 'venture or semantic color key', default: '"tertiary"' },
      { name: 'status',  type: '"online" | "away" | "busy" | "offline" | null', default: 'null' },
      { name: 'initials',type: 'string', default: 'first 2 letters of `name`' },
    ],
  },

  input: {
    id: 'input', name: 'TextInput', persianName: 'فیلد متن', group: 'Forms',
    summary: 'Single-line text field. 5 visual states. Optional leading/trailing icon, label, and helper or error text.',
    controls: [
      { id: 'state',   label: 'State',  type: 'select',  options: ['default','hover','focus','error','disabled'], default: 'default' },
      { id: 'size',    label: 'Size',   type: 'segment', options: ['sm','base','lg'], default: 'base' },
      { id: 'leading', label: 'Leading icon',  type: 'iconpick', default: 'map-pin-line' },
      { id: 'trailing',label: 'Trailing icon', type: 'iconpick', default: '' },
      { id: 'label',   label: 'Label',  type: 'text', default: 'Origin city' },
      { id: 'value',   label: 'Value',  type: 'text', default: 'Tehran (THR)' },
      { id: 'helper',  label: 'Helper', type: 'text', default: 'Where are you flying from?' },
      { id: 'error',   label: 'Error',  type: 'text', default: 'Required field.' },
    ],
    render: (c) => <DInput state={c.state} size={c.size} leading={c.leading || undefined} trailing={c.trailing || undefined} label={c.label} value={c.value} helper={c.helper} error={c.error} />,
    code: (c) => toJsx('TextInput', { state: c.state !== 'default' ? c.state : undefined, size: c.size !== 'base' ? c.size : undefined, leading: c.leading || undefined, trailing: c.trailing || undefined, label: c.label, value: c.value, helper: c.helper, error: c.state === 'error' ? c.error : undefined }),
    props: [
      { name: 'state',    type: '"default" | "hover" | "focus" | "error" | "disabled"', default: '"default"' },
      { name: 'size',     type: '"sm" | "base" | "lg"', default: '"base"' },
      { name: 'leading',  type: 'RemixIcon name', default: 'undefined' },
      { name: 'trailing', type: 'RemixIcon name', default: 'undefined' },
      { name: 'label',    type: 'string', default: 'undefined' },
      { name: 'helper / error', type: 'string', default: 'undefined', description: 'Helper shown by default; error shown when state="error".' },
    ],
  },

  checkbox: {
    id: 'checkbox', name: 'Checkbox', persianName: 'چک‌باکس', group: 'Selection',
    summary: 'Boolean toggle. 3 sizes × default / focus / disabled × checked / unchecked / indeterminate.',
    controls: [
      { id: 'checked',       label: 'Checked',       type: 'switch', default: true },
      { id: 'indeterminate', label: 'Indeterminate', type: 'switch', default: false },
      { id: 'state',         label: 'State',         type: 'select', options: ['default','focus','disabled'], default: 'default' },
      { id: 'size',          label: 'Size',          type: 'segment', options: ['sm','md','lg'], default: 'md' },
      { id: 'label',         label: 'Label',         type: 'text', default: 'Direct flights only' },
    ],
    render: (c) => <DCheckbox checked={c.checked && !c.indeterminate} indeterminate={c.indeterminate} state={c.state} size={c.size} label={c.label} />,
    code: (c) => toJsx('Checkbox', { checked: c.checked && !c.indeterminate ? true : undefined, indeterminate: c.indeterminate || undefined, state: c.state !== 'default' ? c.state : undefined, size: c.size !== 'md' ? c.size : undefined, label: c.label }),
    props: [
      { name: 'checked',       type: 'boolean', default: 'false' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Overrides checked visual to a dash, for "some-selected" group state.' },
      { name: 'state',         type: '"default" | "focus" | "disabled"', default: '"default"' },
      { name: 'size',          type: '"sm" | "md" | "lg"', default: '"md"' },
    ],
  },

  radio: {
    id: 'radio', name: 'Radio', persianName: 'رادیو', group: 'Selection',
    summary: 'One-of-many selector. Same size & state matrix as Checkbox.',
    controls: [
      { id: 'checked', label: 'Checked', type: 'switch', default: true },
      { id: 'state',   label: 'State',   type: 'select', options: ['default','focus','disabled'], default: 'default' },
      { id: 'size',    label: 'Size',    type: 'segment', options: ['sm','md','lg'], default: 'md' },
      { id: 'label',   label: 'Label',   type: 'text', default: 'Economy' },
    ],
    render: (c) => <DRadio checked={c.checked} state={c.state} size={c.size} label={c.label} />,
    code: (c) => toJsx('Radio', { checked: c.checked || undefined, state: c.state !== 'default' ? c.state : undefined, size: c.size !== 'md' ? c.size : undefined, label: c.label }),
    props: [
      { name: 'checked', type: 'boolean', default: 'false' },
      { name: 'state',   type: '"default" | "focus" | "disabled"', default: '"default"' },
      { name: 'size',    type: '"sm" | "md" | "lg"', default: '"md"' },
    ],
  },

  switch: {
    id: 'switch', name: 'Switch', persianName: 'سوییچ', group: 'Selection',
    summary: 'On/off toggle. Thumb slides 150 ms ease-out. Brand-primary on / grey off.',
    controls: [
      { id: 'on',    label: 'On',    type: 'switch', default: true },
      { id: 'state', label: 'State', type: 'select', options: ['default','focus','disabled'], default: 'default' },
      { id: 'size',  label: 'Size',  type: 'segment', options: ['sm','md','lg'], default: 'md' },
    ],
    render: (c) => <DSwitch on={c.on} state={c.state} size={c.size} />,
    code: (c) => toJsx('Switch', { on: c.on || undefined, state: c.state !== 'default' ? c.state : undefined, size: c.size !== 'md' ? c.size : undefined }),
    props: [
      { name: 'on',    type: 'boolean', default: 'false' },
      { name: 'state', type: '"default" | "focus" | "disabled"', default: '"default"' },
      { name: 'size',  type: '"sm" | "md" | "lg"', default: '"md"' },
    ],
  },

  alert: {
    id: 'alert', name: 'Alert', persianName: 'هشدار', group: 'Feedback',
    summary: 'Inline status surface. 4 tones, with optional leading icon and close button.',
    controls: [
      { id: 'tone',     label: 'Tone',     type: 'segment', options: ['success','error','warning','info'], default: 'success' },
      { id: 'hasIcon',  label: 'Has icon', type: 'switch',  default: true },
      { id: 'closable', label: 'Closable', type: 'switch',  default: true },
      { id: 'title',    label: 'Title',    type: 'text',    default: 'Booking confirmed' },
      { id: 'desc',     label: 'Description', type: 'text', default: 'Confirmation #TR-118472 sent to your email.' },
    ],
    render: (c) => <DAlert tone={c.tone} hasIcon={c.hasIcon} closable={c.closable} title={c.title} desc={c.desc} />,
    code: (c) => toJsx('Alert', { tone: c.tone, hasIcon: c.hasIcon === false ? false : undefined, closable: c.closable === false ? false : undefined, title: c.title, desc: c.desc || undefined }),
    props: [
      { name: 'tone',     type: '"success" | "error" | "warning" | "info"', default: '"info"' },
      { name: 'title',    type: 'string', default: '—' },
      { name: 'desc',     type: 'string', default: 'undefined', description: 'Optional secondary line.' },
      { name: 'hasIcon',  type: 'boolean', default: 'true' },
      { name: 'closable', type: 'boolean', default: 'false' },
    ],
  },

  progress: {
    id: 'progress', name: 'Progress', persianName: 'پیشرفت', group: 'Feedback',
    summary: 'Linear progress bar. Primary uses gradient fill; semantic tones use solid.',
    controls: [
      { id: 'tone',  label: 'Tone',  type: 'select', options: ['primary','secondary','success','error','warning','info'], default: 'primary' },
      { id: 'value', label: 'Value', type: 'slider', min: 0, max: 100, step: 1, default: 62 },
      { id: 'size',  label: 'Size',  type: 'segment', options: ['sm','md','lg'], default: 'md' },
      { id: 'label', label: 'Label', type: 'text', default: 'Payment' },
    ],
    render: (c) => <DProgress tone={c.tone} value={c.value} size={c.size} label={c.label} />,
    code: (c) => toJsx('Progress', { tone: c.tone !== 'primary' ? c.tone : undefined, value: c.value, size: c.size !== 'md' ? c.size : undefined, label: c.label || undefined }),
    props: [
      { name: 'value', type: 'number 0-100', default: '0' },
      { name: 'tone',  type: '"primary" | semantic', default: '"primary"', description: 'Primary uses the 180° gradient; others use the solid 500 stop.' },
      { name: 'size',  type: '"sm" | "md" | "lg"', default: '"md"', description: 'Track height: 4 / 6 / 10 px.' },
      { name: 'label', type: 'string', default: 'undefined' },
    ],
  },

  divider: {
    id: 'divider', name: 'Divider', persianName: 'جداکننده', group: 'Display',
    summary: 'Horizontal or vertical separator. Solid / dashed / dotted, optional inline label.',
    controls: [
      { id: 'orientation', label: 'Orientation', type: 'segment', options: ['horizontal','vertical'], default: 'horizontal' },
      { id: 'variant',     label: 'Variant',     type: 'segment', options: ['solid','dashed','dotted'], default: 'solid' },
      { id: 'label',       label: 'Inline label', type: 'text',  default: '' },
      { id: 'thickness',   label: 'Thickness',   type: 'segment', options: ['1','2'], default: '1' },
    ],
    render: (c) => <DDivider orientation={c.orientation} variant={c.variant} label={c.label || undefined} thickness={Number(c.thickness)} />,
    code: (c) => toJsx('Divider', { orientation: c.orientation !== 'horizontal' ? c.orientation : undefined, variant: c.variant !== 'solid' ? c.variant : undefined, label: c.label || undefined, thickness: Number(c.thickness) !== 1 ? Number(c.thickness) : undefined }),
    props: [
      { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"' },
      { name: 'variant',     type: '"solid" | "dashed" | "dotted"', default: '"solid"' },
      { name: 'label',       type: 'string', default: 'undefined', description: 'When set, renders inline between two divider halves.' },
      { name: 'thickness',   type: 'number (px)', default: '1' },
    ],
  },

  skeleton: {
    id: 'skeleton', name: 'Skeleton', persianName: 'اسکلتون', group: 'Feedback',
    summary: 'Loading placeholder. Slow horizontal-sweep shimmer (no pulse). Supports rect, circle, and pill shapes.',
    controls: [
      { id: 'shape',    label: 'Shape',    type: 'segment', options: ['rect','circle','pill'], default: 'rect' },
      { id: 'width',    label: 'Width',    type: 'slider',  min: 40, max: 320, step: 10, default: 200 },
      { id: 'height',   label: 'Height',   type: 'slider',  min: 8,  max: 80,  step: 2,  default: 16 },
      { id: 'radius',   label: 'Radius',   type: 'select',  options: ['0','4','8','12','16'], default: '8' },
      { id: 'animated', label: 'Animated', type: 'switch',  default: true },
    ],
    render: (c) => <DSkeleton shape={c.shape} width={c.width} height={c.height} radius={Number(c.radius)} animated={c.animated} />,
    code: (c) => toJsx('Skeleton', { shape: c.shape !== 'rect' ? c.shape : undefined, width: c.width, height: c.height, radius: Number(c.radius) !== 8 ? Number(c.radius) : undefined, animated: c.animated === false ? false : undefined }),
    props: [
      { name: 'shape',    type: '"rect" | "circle" | "pill"', default: '"rect"' },
      { name: 'width',    type: 'number', default: '"100%"' },
      { name: 'height',   type: 'number', default: '16' },
      { name: 'radius',   type: 'number', default: '8' },
      { name: 'animated', type: 'boolean', default: 'true' },
    ],
  },

  helperText: {
    id: 'helperText', name: 'HelperText', persianName: 'متن راهنما', group: 'Forms',
    summary: 'Compact secondary text below a form field. Five tones with optional matching icon.',
    controls: [
      { id: 'tone', label: 'Tone', type: 'segment', options: ['neutral','error','success','warning','info'], default: 'neutral' },
      { id: 'icon', label: 'Has icon', type: 'switch', default: true },
      { id: 'text', label: 'Text', type: 'text', default: 'لطفاً یک ایمیل معتبر وارد کنید.' },
    ],
    render: (c) => <DHelperText tone={c.tone} text={c.text} icon={c.icon} />,
    code: (c) => toJsx('HelperText', { tone: c.tone !== 'neutral' ? c.tone : undefined, icon: c.icon === false ? false : undefined }, c.text),
    props: [
      { name: 'tone', type: '"neutral" | "error" | "success" | "warning" | "info"', default: '"neutral"' },
      { name: 'icon', type: 'boolean', default: 'true', description: 'Show the leading icon matched to the tone.' },
      { name: 'children', type: 'ReactNode', default: '—' },
    ],
  },

  toggleButton: {
    id: 'toggleButton', name: 'ToggleButton', persianName: 'دکمه تاگل', group: 'Selection',
    summary: 'Segmented group for one-of-N selection. Active segment lifts on a white card; the rest sits flush in the grey track.',
    controls: [
      { id: 'items',   label: 'Items (CSV)', type: 'text',    default: 'پرواز, هتل, قطار, اتوبوس' },
      { id: 'active',  label: 'Active idx',  type: 'slider',  min: 0, max: 3, step: 1, default: 0 },
      { id: 'size',    label: 'Size',        type: 'segment', options: ['sm','base','lg'], default: 'base' },
      { id: 'tone',    label: 'Active tone', type: 'segment', options: ['primary','secondary'], default: 'primary' },
      { id: 'stretch', label: 'Full width',  type: 'switch',  default: false },
    ],
    render: (c) => <DToggleButton items={c.items.split(',').map(s => s.trim()).filter(Boolean)} active={c.active} size={c.size} tone={c.tone} stretch={c.stretch} />,
    code: (c) => toJsx('ToggleButton', { items: c.items.split(',').map(s => s.trim()), active: c.active, size: c.size !== 'base' ? c.size : undefined, tone: c.tone !== 'primary' ? c.tone : undefined, stretch: c.stretch || undefined }),
    props: [
      { name: 'items',   type: 'string[]', default: '—' },
      { name: 'active',  type: 'number (index)', default: '0' },
      { name: 'size',    type: '"sm" | "base" | "lg"', default: '"base"' },
      { name: 'tone',    type: '"primary" | "secondary"', default: '"primary"' },
      { name: 'stretch', type: 'boolean', default: 'false', description: 'When true, segments fill parent width equally.' },
    ],
  },

  fab: {
    id: 'fab', name: 'FAB', persianName: 'دکمه شناور', group: 'Actions',
    summary: 'Floating Action Button. Primary CTA that sits over content. Three sizes, four tones, extended pill variant with a label.',
    controls: [
      { id: 'size',     label: 'Size',     type: 'segment', options: ['sm','base','lg'], default: 'base' },
      { id: 'tone',     label: 'Tone',     type: 'segment', options: ['primary','secondary','neutral','surface'], default: 'primary' },
      { id: 'state',    label: 'State',    type: 'select',  options: ['default','hover','pressed','disabled'], default: 'default' },
      { id: 'icon',     label: 'Icon',     type: 'iconpick', default: 'add-line' },
      { id: 'extended', label: 'Extended', type: 'switch',  default: false },
      { id: 'label',    label: 'Label',    type: 'text',    default: 'افزودن مسافر' },
    ],
    render: (c) => <DFAB size={c.size} tone={c.tone} state={c.state} icon={c.icon || 'add-line'} extended={c.extended} label={c.label} />,
    code: (c) => toJsx('FAB', { size: c.size !== 'base' ? c.size : undefined, tone: c.tone !== 'primary' ? c.tone : undefined, state: c.state !== 'default' ? c.state : undefined, icon: c.icon || undefined, extended: c.extended || undefined, label: c.extended ? c.label : undefined }),
    props: [
      { name: 'size',     type: '"sm" | "base" | "lg"', default: '"base"', description: '40 / 56 / 64 px.' },
      { name: 'tone',     type: '"primary" | "secondary" | "neutral" | "surface"', default: '"primary"' },
      { name: 'icon',     type: 'icon name (string)', default: '"add-line"' },
      { name: 'extended', type: 'boolean', default: 'false', description: 'When true, FAB becomes a pill with an inline label.' },
      { name: 'label',    type: 'string', default: 'undefined' },
    ],
  },

  breadcrumb: {
    id: 'breadcrumb', name: 'Breadcrumb', persianName: 'مسیر راهبری', group: 'Navigation',
    summary: 'Wayfinding trail. Last item is the current page (semibold, grey-900). Separator can be chevron, slash, or dot.',
    controls: [
      { id: 'items',     label: 'Items (CSV)', type: 'text',    default: 'خانه, پروازها, تهران, تهران ← مشهد' },
      { id: 'separator', label: 'Separator',   type: 'segment', options: ['chevron','slash','dot'], default: 'chevron' },
      { id: 'size',      label: 'Size',        type: 'segment', options: ['sm','base','lg'], default: 'base' },
    ],
    render: (c) => <DBreadcrumb items={c.items.split(',').map(s => s.trim()).filter(Boolean)} separator={c.separator} size={c.size} />,
    code: (c) => toJsx('Breadcrumb', { items: c.items.split(',').map(s => s.trim()), separator: c.separator !== 'chevron' ? c.separator : undefined, size: c.size !== 'base' ? c.size : undefined }),
    props: [
      { name: 'items',     type: 'string[]', default: '—' },
      { name: 'separator', type: '"chevron" | "slash" | "dot"', default: '"chevron"' },
      { name: 'size',      type: '"sm" | "base" | "lg"', default: '"base"' },
    ],
  },

  pagination: {
    id: 'pagination', name: 'Pagination', persianName: 'صفحه‌بندی', group: 'Navigation',
    summary: 'Page navigator with auto-ellipsis. Three visual variants — default (bordered), rounded (full pill), compact (gapless).',
    controls: [
      { id: 'totalPages', label: 'Total pages', type: 'slider',  min: 1, max: 50, step: 1, default: 12 },
      { id: 'current',    label: 'Current',     type: 'slider',  min: 1, max: 50, step: 1, default: 3 },
      { id: 'siblings',   label: 'Siblings',    type: 'segment', options: ['0','1','2'], default: '1' },
      { id: 'variant',    label: 'Variant',     type: 'segment', options: ['default','rounded','compact'], default: 'default' },
      { id: 'size',       label: 'Size',        type: 'segment', options: ['sm','base','lg'], default: 'base' },
    ],
    render: (c) => <DPagination totalPages={c.totalPages} current={Math.min(c.current, c.totalPages)} siblings={Number(c.siblings)} variant={c.variant} size={c.size} />,
    code: (c) => toJsx('Pagination', { totalPages: c.totalPages, current: c.current, siblings: Number(c.siblings) !== 1 ? Number(c.siblings) : undefined, variant: c.variant !== 'default' ? c.variant : undefined, size: c.size !== 'base' ? c.size : undefined }),
    props: [
      { name: 'totalPages', type: 'number', default: '—' },
      { name: 'current',    type: 'number', default: '1' },
      { name: 'siblings',   type: 'number', default: '1', description: 'Page buttons shown on each side of current before ellipsis.' },
      { name: 'variant',    type: '"default" | "rounded" | "compact"', default: '"default"' },
      { name: 'size',       type: '"sm" | "base" | "lg"', default: '"base"' },
    ],
  },

  tooltip: {
    id: 'tooltip', name: 'Tooltip', persianName: 'راهنما', group: 'Feedback',
    summary: 'Transient hover hint. Four placements × three tones (dark default, light, primary), with optional arrow.',
    controls: [
      { id: 'placement', label: 'Placement', type: 'segment', options: ['top','bottom','left','right'], default: 'top' },
      { id: 'tone',      label: 'Tone',      type: 'segment', options: ['dark','light','primary'], default: 'dark' },
      { id: 'hasArrow',  label: 'Arrow',     type: 'switch',  default: true },
      { id: 'text',      label: 'Content',   type: 'text',    default: 'تأیید فوری · پرداخت امن' },
    ],
    render: (c) => <DTooltip placement={c.placement} tone={c.tone} hasArrow={c.hasArrow}>{c.text}</DTooltip>,
    code: (c) => toJsx('Tooltip', { placement: c.placement !== 'top' ? c.placement : undefined, tone: c.tone !== 'dark' ? c.tone : undefined, hasArrow: c.hasArrow === false ? false : undefined }, c.text),
    props: [
      { name: 'placement', type: '"top" | "bottom" | "left" | "right"', default: '"top"' },
      { name: 'tone',      type: '"dark" | "light" | "primary"', default: '"dark"' },
      { name: 'hasArrow',  type: 'boolean', default: 'true' },
      { name: 'children',  type: 'ReactNode', default: '—', description: 'Tooltip content (string or rich content).' },
    ],
  },

  digitalTextField: {
    id: 'digitalTextField', name: 'DigitalTextField', persianName: 'فیلد OTP', group: 'Forms',
    summary: 'Segmented one-character-per-cell input. Used for OTP codes (4–6 digits). Cell radius 10 px, mono numerals.',
    controls: [
      { id: 'length', label: 'Length',  type: 'segment', options: ['4','5','6'], default: '5' },
      { id: 'filled', label: 'Filled',  type: 'slider',  min: 0, max: 6, step: 1, default: 3 },
      { id: 'state',  label: 'State',   type: 'select',  options: ['default','focus','error','disabled'], default: 'focus' },
      { id: 'size',   label: 'Size',    type: 'segment', options: ['sm','base','lg'], default: 'base' },
    ],
    render: (c) => <DDigitalTextField length={Number(c.length)} filled={Math.min(c.filled, Number(c.length))} state={c.state} size={c.size} />,
    code: (c) => toJsx('DigitalTextField', { length: Number(c.length), state: c.state !== 'default' ? c.state : undefined, size: c.size !== 'base' ? c.size : undefined }),
    props: [
      { name: 'length', type: '4 | 5 | 6', default: '6' },
      { name: 'value',  type: 'string', default: '""', description: 'The accumulated digits.' },
      { name: 'state',  type: '"default" | "focus" | "error" | "disabled"', default: '"default"' },
      { name: 'size',   type: '"sm" | "base" | "lg"', default: '"base"' },
      { name: 'onChange', type: '(v: string) => void', default: '—' },
    ],
  },

  range: {
    id: 'range', name: 'Range', persianName: 'محدوده', group: 'Forms',
    summary: 'Range slider for single or dual-thumb selection (price filters, age, etc). Three sizes × three tones × marked / unmarked.',
    controls: [
      { id: 'tone',      label: 'Tone',      type: 'segment', options: ['primary','secondary','success'], default: 'primary' },
      { id: 'dual',      label: 'Dual thumb', type: 'switch', default: false },
      { id: 'value',     label: 'Value',     type: 'slider',  min: 0, max: 100, step: 1, default: 42 },
      { id: 'value2',    label: 'Value 2',   type: 'slider',  min: 0, max: 100, step: 1, default: 78 },
      { id: 'size',      label: 'Size',      type: 'segment', options: ['sm','base','lg'], default: 'base' },
      { id: 'state',     label: 'State',     type: 'select',  options: ['default','focus','disabled'], default: 'default' },
      { id: 'showValue', label: 'Show value', type: 'switch', default: true },
      { id: 'marks',     label: 'Marks',     type: 'switch',  default: false },
    ],
    render: (c) => <DRange dual={c.dual} value={c.value} value2={c.value2} tone={c.tone} size={c.size} state={c.state} showValue={c.showValue} marks={c.marks} />,
    code: (c) => toJsx('Range', { dual: c.dual || undefined, value: c.dual ? [c.value, c.value2] : c.value, tone: c.tone !== 'primary' ? c.tone : undefined, size: c.size !== 'base' ? c.size : undefined, state: c.state !== 'default' ? c.state : undefined, marks: c.marks || undefined }),
    props: [
      { name: 'value',     type: 'number | [number, number]', default: '0', description: 'Tuple when `dual` is true.' },
      { name: 'dual',      type: 'boolean', default: 'false', description: 'Render two thumbs (min/max range).' },
      { name: 'min / max', type: 'number',  default: '0 / 100' },
      { name: 'tone',      type: '"primary" | "secondary" | "success"', default: '"primary"' },
      { name: 'size',      type: '"sm" | "base" | "lg"', default: '"base"' },
      { name: 'marks',     type: 'boolean', default: 'false', description: 'Show tick labels below the track.' },
    ],
  },

  modal: {
    id: 'modal', name: 'Modal', persianName: 'مدال', group: 'Feedback',
    summary: 'Dialog over a scrim. Centered card with icon · title · description · primary / secondary actions. Slides up over a 200 ms ease-out scrim.',
    controls: [
      { id: 'size',           label: 'Size',           type: 'segment', options: ['sm','base','lg'], default: 'base' },
      { id: 'tone',           label: 'Tone',           type: 'segment', options: ['info','success','warning','error'], default: 'error' },
      { id: 'hasIcon',        label: 'Has icon',       type: 'switch',  default: true },
      { id: 'closable',       label: 'Closable (×)',   type: 'switch',  default: true },
      { id: 'scrim',          label: 'Show scrim',     type: 'switch',  default: true },
      { id: 'title',          label: 'Title',          type: 'text',    default: 'حذف رزرو؟' },
      { id: 'desc',           label: 'Description',    type: 'text',    default: 'این عملیات قابل بازگشت نیست. آیا مطمئن هستید؟' },
      { id: 'primaryLabel',   label: 'Primary label',  type: 'text',    default: 'حذف' },
      { id: 'secondaryLabel', label: 'Secondary label',type: 'text',    default: 'انصراف' },
    ],
    render: (c) => <DModal size={c.size} tone={c.tone} hasIcon={c.hasIcon} closable={c.closable} scrim={c.scrim} title={c.title} desc={c.desc} primaryLabel={c.primaryLabel} secondaryLabel={c.secondaryLabel || undefined} />,
    code: (c) => toJsx('Modal', { size: c.size !== 'base' ? c.size : undefined, tone: c.tone !== 'info' ? c.tone : undefined, hasIcon: c.hasIcon === false ? false : undefined, closable: c.closable === false ? false : undefined, title: c.title, desc: c.desc, primaryLabel: c.primaryLabel, secondaryLabel: c.secondaryLabel || undefined }),
    props: [
      { name: 'title',          type: 'string', default: '—' },
      { name: 'desc',           type: 'string', default: 'undefined' },
      { name: 'size',           type: '"sm" | "base" | "lg"', default: '"base"', description: 'Card width: 320 / 400 / 480 px.' },
      { name: 'tone',           type: '"info" | "success" | "warning" | "error"', default: '"info"', description: 'Icon background tint + primary button color when "error".' },
      { name: 'primaryLabel',   type: 'string', default: '"Confirm"' },
      { name: 'secondaryLabel', type: 'string', default: 'undefined', description: 'When omitted, only one button is shown.' },
      { name: 'hasIcon / closable', type: 'boolean', default: 'true' },
    ],
  },
};

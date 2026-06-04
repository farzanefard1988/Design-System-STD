/* global React */
// Inline SVG icons — replaces the RemixIcon webfont so glyphs render in any
// sandbox / preview iframe. Same `name` prop API as the original RemixIcon
// markup (e.g. <DIcon name="arrow-left-s-line" />). All paths are 24×24
// viewBox, 1.5-px stroke, currentColor — fill variants override.

const ICONS = {
  // arrows / chevrons
  'arrow-left-s-line':  <polyline points="15 6 9 12 15 18" />,
  'arrow-right-s-line': <polyline points="9 6 15 12 9 18" />,
  'arrow-up-s-line':    <polyline points="6 15 12 9 18 15" />,
  'arrow-down-s-line':  <polyline points="6 9 12 15 18 9" />,
  'arrow-up-line':      <g><path d="M12 19V5"/><polyline points="5 12 12 5 19 12"/></g>,
  'arrow-down-line':    <g><path d="M12 5v14"/><polyline points="5 12 12 19 19 12"/></g>,
  'arrow-up-down-line': <g><path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/></g>,
  // search / close / check / add
  'search-line':        <g><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/></g>,
  'search-2-line':      <g><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/></g>,
  'search-2-fill':      { fill: true, body: <g><circle cx="11" cy="11" r="7" fill="currentColor"/><path d="m20.5 20.5-4.2-4.2" stroke="currentColor" strokeWidth="2"/></g> },
  'close-line':         <path d="M18 6L6 18M6 6l12 12"/>,
  'close-circle-line':  <g><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></g>,
  'check-line':         <polyline points="4.5 12.5 10 18 19.5 6.5"/>,
  'check-fill':         { fill: true, body: <polyline points="4.5 12.5 10 18 19.5 6.5" stroke="currentColor" strokeWidth="2.4" fill="none" /> },
  'add-line':           <g><path d="M12 5v14M5 12h14"/></g>,
  // hearts
  'heart-line':         <path d="M12 21s-7-4.5-9-9.2C1.5 7.7 4 4 7.7 4 10 4 12 6 12 6s2-2 4.3-2C20 4 22.5 7.7 21 11.8 19 16.5 12 21 12 21z"/>,
  'heart-fill':         { fill: true, body: <path d="M12 21s-7-4.5-9-9.2C1.5 7.7 4 4 7.7 4 10 4 12 6 12 6s2-2 4.3-2C20 4 22.5 7.7 21 11.8 19 16.5 12 21 12 21z" fill="currentColor"/> },
  // map / location
  'map-pin-line':       <g><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></g>,
  'map-pin-2-line':     <g><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></g>,
  // calendar
  'calendar-line':       <g><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/></g>,
  'calendar-event-line': <g><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18M8 2v4M16 2v4M7 14h3v3H7z"/></g>,
  // transport
  'flight-takeoff-line': <g><path d="M3 21h18"/><path d="M3.5 18.4l16.5-4.5c1-.3 1.7-1.3 1.4-2.4-.3-1-1.3-1.7-2.4-1.4l-4.6 1.3-7-6.1-2.2.6 3.2 6.8-3.3.9-1.6-2-1.6.4 1.6 6.4z"/></g>,
  'hotel-line':          <g><path d="M3 21V5h18v16M3 21h18M3 11h18M7 14h4v4H7z"/></g>,
  'train-line':          <g><rect x="6" y="3" width="12" height="14" rx="2"/><path d="M6 9h12M10 21h4M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="13" r=".8" fill="currentColor"/><circle cx="15" cy="13" r=".8" fill="currentColor"/></g>,
  'bus-line':            <g><rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 11h16M6 18v2M18 18v2"/><circle cx="8" cy="15" r=".8" fill="currentColor"/><circle cx="16" cy="15" r=".8" fill="currentColor"/></g>,
  'suitcase-line':       <g><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3"/></g>,
  'suitcase-fill':       { fill: true, body: <g><rect x="3" y="7" width="18" height="13" rx="2" fill="currentColor"/><path d="M8 7V4h8v3" stroke="currentColor" strokeWidth="1.8" fill="none"/></g> },
  'passport-line':       <g><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/></g>,
  'compass-3-line':      <g><circle cx="12" cy="12" r="9"/><polygon points="14 10 16 8 10 14 8 16 14 10"/></g>,
  // people / status
  'user-line':           <g><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></g>,
  'user-fill':           { fill: true, body: <g><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21a8 8 0 0 1 16 0" fill="currentColor"/></g> },
  'notification-3-line': <g><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></g>,
  // misc UI
  'settings-3-line':     <g><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></g>,
  'download-2-line':     <g><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></g>,
  'share-line':          <g><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></g>,
  'more-2-line':         <g><circle cx="12" cy="5"  r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/></g>,
  'information-line':    <g><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></g>,
  'error-warning-line':  <g><path d="M12 3 22 21H2z"/><path d="M12 10v5M12 18h.01"/></g>,
  'wallet-3-line':       <g><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 14h3"/></g>,
  'equalizer-2-line':    <g><path d="M4 12h6M14 12h6M4 6h6M14 6h6M4 18h6M14 18h6"/><circle cx="11" cy="12" r="2"/><circle cx="13" cy="6"  r="2"/><circle cx="11" cy="18" r="2"/></g>,
  'shield-check-line':   <g><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 11 11.5 13.5 16 9"/></g>,
  'home-5-line':         <g><path d="M3 12 12 3l9 9M5 10v11h14V10"/></g>,
  'home-5-fill':         { fill: true, body: <g><path d="M3 12 12 3l9 9" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M5 10v11h14V10" fill="currentColor"/></g> },
  'home-smile-line':     <g><path d="M3 12 12 3l9 9M5 10v11h14V10"/><path d="M9 16c1 1 2 1.4 3 1.4s2-.4 3-1.4"/></g>,
};

function DIcon({ name, size = 18, color = 'currentColor', className }) {
  const entry = ICONS[name];
  if (!entry) {
    // fallback marker — visible if a name typo'd
    return <span title={`icon: ${name}`} style={{
      display: 'inline-block', width: size, height: size, borderRadius: 3,
      border: `1px dashed ${color}`, opacity: .5,
    }} />;
  }
  const isFill = entry && typeof entry === 'object' && entry.fill;
  const body = isFill ? entry.body : entry;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size} height={size}
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}

window.DIcon = DIcon;
window.DICONS = ICONS;

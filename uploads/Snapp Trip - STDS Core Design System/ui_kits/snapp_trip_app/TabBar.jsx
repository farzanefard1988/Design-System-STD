/* global React, Icon */
const t_tab = window.STDS;

function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'home',    label: 'خانه',   icon: 'home-5-fill', iconOff: 'home-5-line' },
    { id: 'search',  label: 'جستجو',  icon: 'search-2-fill', iconOff: 'search-2-line' },
    { id: 'trips',   label: 'سفرها', icon: 'suitcase-fill', iconOff: 'suitcase-line' },
    { id: 'wallet',  label: 'کیف پول', icon: 'wallet-3-fill', iconOff: 'wallet-3-line' },
    { id: 'profile', label: 'حساب',   icon: 'user-fill', iconOff: 'user-line' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      background: '#fff',
      borderTop: `1px solid ${t_tab.color.grey100}`,
      padding: '6px 0 8px',
      display: 'flex',
      boxShadow: '0 -2px 8px -2px rgba(54,65,82,.10)',
    }}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)} style={{
          flex: 1, background: 'transparent', border: 0, cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          padding: '6px 0',
          color: active === tab.id ? t_tab.color.primary700 : t_tab.color.grey500,
          font: `500 10px/12px ${t_tab.font.fa}`,
        }}>
          <Icon name={active === tab.id ? tab.icon : tab.iconOff} size={22} />
          {tab.label}
        </button>
      ))}
    </div>
  );
}

window.TabBar = TabBar;

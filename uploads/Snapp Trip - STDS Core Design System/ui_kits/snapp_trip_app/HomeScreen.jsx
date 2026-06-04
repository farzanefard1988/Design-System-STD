/* global React, Card, Chip, Badge, Icon, Button, Avatar */
const t_home = window.STDS;
const { useState: useState_h } = React;

function VentureTile({ label, color, icon, tag }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      padding: '12px 4px', borderRadius: 12, cursor: 'pointer',
      position: 'relative',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: color, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: t_home.shadow[1],
        position: 'relative',
      }}>
        <Icon name={icon} size={26} color="#fff" />
        {tag && (
          <span style={{
            position: 'absolute', top: -6, right: -6,
            background: t_home.color.primary, color: '#fff',
            fontSize: 9, fontWeight: 700, padding: '2px 5px',
            borderRadius: 8, border: '2px solid #fff', fontFamily: t_home.font.en,
          }}>{tag}</span>
        )}
      </div>
      <span style={{ font: `500 11px/14px ${t_home.font.fa}`, color: t_home.color.grey800 }}>{label}</span>
    </div>
  );
}

function SearchHero({ onGo }) {
  const tabs = [
    { id: 'flight', label: 'پرواز',  icon: 'flight-takeoff-line' },
    { id: 'hotel',  label: 'هتل',   icon: 'hotel-line' },
    { id: 'train',  label: 'قطار',  icon: 'train-line' },
    { id: 'bus',    label: 'اتوبوس', icon: 'bus-line' },
    { id: 'tour',   label: 'تور',    icon: 'compass-3-line' },
  ];
  const [active, setActive] = useState_h('flight');

  return (
    <div style={{
      margin: 16,
      background: 'linear-gradient(135deg, #f53d46 0%, #c20000 100%)',
      borderRadius: 20,
      padding: 16,
      boxShadow: t_home.shadow[2],
      color: '#fff',
    }}>
      <div style={{ font: `700 22px/1.2 ${t_home.font.fa}`, marginBottom: 4 }}>سفر بعدی؟</div>
      <div style={{ font: `400 13px/1.4 ${t_home.font.fa}`, opacity: .9, marginBottom: 14 }}>پرواز، هتل و قطار، همه در یک جا</div>

      <div style={{
        display: 'flex', gap: 4,
        background: 'rgba(0,0,0,.15)', padding: 4, borderRadius: 12,
        marginBottom: 12,
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActive(tab.id)} style={{
            flex: 1, border: 0, padding: '8px 4px', borderRadius: 8,
            background: active === tab.id ? '#fff' : 'transparent',
            color: active === tab.id ? t_home.color.primary700 : '#fff',
            font: `600 11px/1 ${t_home.font.fa}`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            cursor: 'pointer',
            transition: 'background 200ms',
          }}>
            <Icon name={tab.icon} size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <Card style={{ padding: 0 }}>
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon name="map-pin-line" size={20} color={t_home.color.grey500} />
          <div style={{ flex: 1 }}>
            <div style={{ font: `400 10px/12px ${t_home.font.fa}`, color: t_home.color.grey500 }}>مبدا</div>
            <div style={{ font: `600 14px/18px ${t_home.font.fa}`, color: t_home.color.grey900 }}>تهران (THR)</div>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 9999, background: t_home.color.grey100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="arrow-up-down-line" size={16} color={t_home.color.grey700} />
          </div>
        </div>
        <div style={{ height: 1, background: t_home.color.grey100, marginInline: 14 }} />
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon name="map-pin-2-line" size={20} color={t_home.color.grey500} />
          <div style={{ flex: 1 }}>
            <div style={{ font: `400 10px/12px ${t_home.font.fa}`, color: t_home.color.grey500 }}>مقصد</div>
            <div style={{ font: `600 14px/18px ${t_home.font.fa}`, color: t_home.color.grey900 }}>مشهد (MHD)</div>
          </div>
        </div>
        <div style={{ height: 1, background: t_home.color.grey100, marginInline: 14 }} />
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon name="calendar-line" size={20} color={t_home.color.grey500} />
          <div style={{ flex: 1 }}>
            <div style={{ font: `400 10px/12px ${t_home.font.fa}`, color: t_home.color.grey500 }}>تاریخ رفت</div>
            <div style={{ font: `600 14px/18px ${t_home.font.fa}`, color: t_home.color.grey900 }}>پنج‌شنبه، ۲۲ خرداد</div>
          </div>
          <Badge tone="primary">یک‌طرفه</Badge>
        </div>
      </Card>

      <div style={{ marginTop: 12 }}>
        <Button full size="lg" variant="filled" tone="neutral" onClick={onGo} iconRight={<Icon name="search-line" size={20} />}>
          جستجوی پرواز
        </Button>
      </div>
    </div>
  );
}

function PromoCard() {
  return (
    <div style={{
      margin: '0 16px 16px',
      borderRadius: 16,
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #575eff 0%, #242bcc 100%)',
      padding: 16,
      color: '#fff',
      position: 'relative',
    }}>
      <div style={{ font: `700 16px/22px ${t_home.font.fa}` }}>تخفیف پلاس</div>
      <div style={{ font: `400 12px/18px ${t_home.font.fa}`, opacity: .9, marginTop: 4 }}>
        تا ۲۰٪ تخفیف روی همه‌ی هتل‌ها برای اعضای Snapp Plus.
      </div>
      <div style={{ marginTop: 10 }}>
        <Button size="sm" variant="filled" tone="primary">عضو شوید</Button>
      </div>
      <div style={{ position: 'absolute', top: -10, right: -10, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,.1)' }} />
      <div style={{ position: 'absolute', bottom: -20, right: 20, width: 60, height: 60, borderRadius: '50%', background: 'rgba(255,255,255,.08)' }} />
    </div>
  );
}

function PopularDestinations() {
  const dests = [
    { name: 'مشهد', img: 'linear-gradient(135deg,#f7b27a,#b93815)', price: '۱٬۲۸۰٬۰۰۰' },
    { name: 'کیش',  img: 'linear-gradient(135deg,#36bffa,#0086c9)', price: '۲٬۹۵۰٬۰۰۰' },
    { name: 'شیراز', img: 'linear-gradient(135deg,#fde272,#a15c07)', price: '۱٬۴۲۰٬۰۰۰' },
    { name: 'استانبول', img: 'linear-gradient(135deg,#fea3b4,#c01048)', price: '$۲۸۵' },
  ];
  return (
    <div style={{ margin: '0 0 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px 10px' }}>
        <div style={{ font: `700 16px/20px ${t_home.font.fa}`, color: t_home.color.grey900 }}>مقصدهای محبوب</div>
        <Button variant="link" size="sm">مشاهده همه</Button>
      </div>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px 4px' }}>
        {dests.map((d, i) => (
          <div key={i} style={{ minWidth: 140, borderRadius: 14, overflow: 'hidden', background: '#fff', border: `1px solid ${t_home.color.grey200}`, flexShrink: 0 }}>
            <div style={{ height: 88, background: d.img }} />
            <div style={{ padding: 10 }}>
              <div style={{ font: `600 13px/18px ${t_home.font.fa}`, color: t_home.color.grey900 }}>{d.name}</div>
              <div style={{ font: `500 12px/16px ${t_home.font.fa}`, color: t_home.color.primary700, marginTop: 2 }}>از {d.price} تومان</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ onSearchFlight }) {
  return (
    <div style={{ paddingBottom: 80, background: t_home.color.grey50, minHeight: '100%' }}>
      {/* Top bar */}
      <div style={{
        background: '#fff',
        padding: '14px 16px',
        display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: `1px solid ${t_home.color.grey100}`,
      }}>
        <Avatar initials="ع.م" size={36} color={t_home.color.tertiary} status="online" />
        <div style={{ flex: 1 }}>
          <div style={{ font: `400 11px/14px ${t_home.font.fa}`, color: t_home.color.grey500 }}>سلام،</div>
          <div style={{ font: `600 14px/18px ${t_home.font.fa}`, color: t_home.color.grey900 }}>علی محمدی</div>
        </div>
        <button style={{ position: 'relative', width: 40, height: 40, borderRadius: 12, background: t_home.color.grey100, border: 0 }}>
          <Icon name="notification-3-line" size={20} color={t_home.color.grey700} />
          <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 9999, background: t_home.color.primary, border: '2px solid #fff' }} />
        </button>
      </div>

      <SearchHero onGo={onSearchFlight} />

      {/* Venture grid */}
      <div style={{ background: '#fff', margin: '0 16px 16px', borderRadius: 16, padding: 12, border: `1px solid ${t_home.color.grey100}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
          <VentureTile label="پرواز"   color={t_home.color.primary} icon="flight-takeoff-line" />
          <VentureTile label="هتل"     color={t_home.color.room}    icon="hotel-line" />
          <VentureTile label="قطار"    color={t_home.color.secondary} icon="train-line" />
          <VentureTile label="اتوبوس"  color="#0086c9"               icon="bus-line" />
          <VentureTile label="ویزا"    color={t_home.color.ticket}  icon="passport-line" tag="جدید" />
          <VentureTile label="تور"     color={t_home.color.warning700} icon="compass-3-line" />
          <VentureTile label="بیمه"    color={t_home.color.success}  icon="shield-check-line" />
          <VentureTile label="اقامتگاه" color="#9f1ab1"              icon="home-smile-line" />
        </div>
      </div>

      <PromoCard />
      <PopularDestinations />
    </div>
  );
}

window.HomeScreen = HomeScreen;

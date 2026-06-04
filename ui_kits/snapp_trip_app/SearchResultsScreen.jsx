/* global React, Card, Chip, Badge, Icon, Button */
const t_sr = window.STDS;
const { useState: useState_sr } = React;

const FLIGHTS = [
  { id: 'IR-712', airline: 'ایران ایر', code: 'IR 712', dep: '۰۶:۳۰', arr: '۰۷:۵۵', dur: '۱ ساعت ۲۵ دقیقه', stops: 0, price: '۱٬۲۸۰٬۰۰۰', tag: 'ارزان‌ترین', logo: '#1849a9' },
  { id: 'ZV-1063', airline: 'زاگرس', code: 'ZV 1063', dep: '۰۸:۱۵', arr: '۰۹:۴۵', dur: '۱ ساعت ۳۰ دقیقه', stops: 0, price: '۱٬۴۱۰٬۰۰۰', tag: null, logo: '#175cd3' },
  { id: 'EP-3784', airline: 'آسمان', code: 'EP 3784', dep: '۱۲:۱۰', arr: '۱۳:۴۰', dur: '۱ ساعت ۳۰ دقیقه', stops: 0, price: '۱٬۵۶۰٬۰۰۰', tag: 'پیشنهاد', logo: '#854a0e' },
  { id: 'W5-1186', airline: 'ماهان', code: 'W5 1186', dep: '۱۵:۲۰', arr: '۱۶:۵۰', dur: '۱ ساعت ۳۰ دقیقه', stops: 0, price: '۱٬۶۸۰٬۰۰۰', tag: null, logo: '#7a271a' },
  { id: 'B9-4012', airline: 'کیش ایر', code: 'B9 4012', dep: '۱۸:۴۵', arr: '۲۰:۲۵', dur: '۱ ساعت ۴۰ دقیقه', stops: 0, price: '۱٬۸۲۰٬۰۰۰', tag: null, logo: '#09734a' },
];

function FlightRow({ f, onSelect }) {
  return (
    <Card onClick={() => onSelect(f)} style={{ padding: 14, marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: f.logo, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 11px/1 ${t_sr.font.en}` }}>
            {f.code.split(' ')[0]}
          </div>
          <div>
            <div style={{ font: `600 13px/18px ${t_sr.font.fa}`, color: t_sr.color.grey900 }}>{f.airline}</div>
            <div style={{ font: `400 11px/14px ${t_sr.font.fa}`, color: t_sr.color.grey500 }}>{f.code} · اکونومی</div>
          </div>
        </div>
        {f.tag && <Badge tone={f.tag === 'ارزان‌ترین' ? 'success' : 'primary'}>{f.tag}</Badge>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingInline: 4 }} dir="ltr">
        <div style={{ textAlign: 'center' }}>
          <div style={{ font: `700 18px/22px ${t_sr.font.fa}`, color: t_sr.color.grey900 }}>{f.dep}</div>
          <div style={{ font: `500 11px/14px ${t_sr.font.en}`, color: t_sr.color.grey500, marginTop: 2 }}>THR</div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, position: 'relative' }}>
          <div style={{ font: `500 11px/14px ${t_sr.font.fa}`, color: t_sr.color.grey500 }}>{f.dur}</div>
          <div style={{ width: '90%', height: 2, background: t_sr.color.grey200, position: 'relative' }}>
            <div style={{ position: 'absolute', left: -3, top: -3, width: 8, height: 8, borderRadius: 9999, background: t_sr.color.primary }} />
            <div style={{ position: 'absolute', right: -3, top: -3, width: 8, height: 8, borderRadius: 9999, background: t_sr.color.primary, border: `2px solid ${t_sr.color.primary}` }} />
          </div>
          <div style={{ font: `500 10px/12px ${t_sr.font.fa}`, color: f.stops === 0 ? t_sr.color.success700 : t_sr.color.warning700 }}>
            {f.stops === 0 ? 'پرواز مستقیم' : `${f.stops} توقف`}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ font: `700 18px/22px ${t_sr.font.fa}`, color: t_sr.color.grey900 }}>{f.arr}</div>
          <div style={{ font: `500 11px/14px ${t_sr.font.en}`, color: t_sr.color.grey500, marginTop: 2 }}>MHD</div>
        </div>
      </div>

      <div style={{ height: 1, background: t_sr.color.grey100, marginTop: 14 }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        <div>
          <div style={{ font: `500 11px/14px ${t_sr.font.fa}`, color: t_sr.color.grey500 }}>قیمت هر نفر</div>
          <div style={{ font: `700 16px/20px ${t_sr.font.fa}`, color: t_sr.color.primary700, marginTop: 2 }}>{f.price} <span style={{ fontWeight: 500, fontSize: 12 }}>تومان</span></div>
        </div>
        <Button size="sm" variant="filled" tone="primary" iconRight={<Icon name="arrow-left-s-line" size={16} />}>انتخاب</Button>
      </div>
    </Card>
  );
}

function FilterBar() {
  const filters = ['همه', 'مستقیم', 'صبح', 'بعدازظهر', 'ارزان‌ترین', 'سریع‌ترین'];
  const [sel, setSel] = useState_sr('همه');
  return (
    <div style={{ background: '#fff', borderBottom: `1px solid ${t_sr.color.grey100}`, padding: '10px 0' }}>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '0 16px' }}>
        {filters.map(f => <Chip key={f} selected={sel === f} onClick={() => setSel(f)}>{f}</Chip>)}
      </div>
    </div>
  );
}

function SearchResultsScreen({ onBack, onSelect }) {
  return (
    <div style={{ background: t_sr.color.grey50, minHeight: '100%' }}>
      <div style={{ background: '#fff', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${t_sr.color.grey100}` }}>
        <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 10, background: 'transparent', border: 0, cursor: 'pointer' }}>
          <Icon name="arrow-right-s-line" size={22} color={t_sr.color.grey700} />
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ font: `600 14px/18px ${t_sr.font.fa}`, color: t_sr.color.grey900 }}>تهران ← مشهد</div>
          <div style={{ font: `400 11px/14px ${t_sr.font.fa}`, color: t_sr.color.grey500 }}>پنج‌شنبه ۲۲ خرداد · ۱ بزرگسال</div>
        </div>
        <button style={{ width: 36, height: 36, borderRadius: 10, background: t_sr.color.grey100, border: 0, position: 'relative' }}>
          <Icon name="equalizer-2-line" size={18} color={t_sr.color.grey700} />
          <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 9999, background: t_sr.color.primary, border: '2px solid #fff' }} />
        </button>
      </div>

      <FilterBar />

      <div style={{ padding: '10px 16px 90px' }}>
        <div style={{ font: `500 12px/16px ${t_sr.font.fa}`, color: t_sr.color.grey500, marginBottom: 10 }}>
          ۵ پرواز پیدا شد · مرتب‌سازی بر اساس قیمت
        </div>
        {FLIGHTS.map(f => <FlightRow key={f.id} f={f} onSelect={onSelect} />)}
      </div>
    </div>
  );
}

window.SearchResultsScreen = SearchResultsScreen;
window.FLIGHTS = FLIGHTS;

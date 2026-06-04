/* global React, Card, Icon, Button, Badge */
const t_d = window.STDS;
const { useState: useState_d } = React;

function FlightDetailScreen({ flight, onBack, onBook }) {
  const f = flight || window.FLIGHTS[0];
  const [seat, setSeat] = useState_d('14A');
  const [baggage, setBaggage] = useState_d('20kg');

  return (
    <div style={{ background: t_d.color.grey50, minHeight: '100%' }}>
      {/* Top bar */}
      <div style={{ background: '#fff', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${t_d.color.grey100}` }}>
        <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 10, background: 'transparent', border: 0, cursor: 'pointer' }}>
          <Icon name="arrow-right-s-line" size={22} color={t_d.color.grey700} />
        </button>
        <div style={{ flex: 1, textAlign: 'center', font: `600 14px/18px ${t_d.font.fa}`, color: t_d.color.grey900 }}>
          جزئیات پرواز
        </div>
        <button style={{ width: 36, height: 36, borderRadius: 10, background: 'transparent', border: 0 }}>
          <Icon name="heart-line" size={20} color={t_d.color.grey700} />
        </button>
      </div>

      <div style={{ padding: '14px 16px 110px' }}>
        {/* Trip header */}
        <Card style={{ padding: 16, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: f.logo, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 12px/1 ${t_d.font.en}` }}>
              {f.code.split(' ')[0]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ font: `600 14px/18px ${t_d.font.fa}`, color: t_d.color.grey900 }}>{f.airline}</div>
              <div style={{ font: `400 11px/14px ${t_d.font.fa}`, color: t_d.color.grey500 }}>{f.code} · بوئینگ ۷۳۷ · اکونومی</div>
            </div>
            <Badge tone="success">تأیید فوری</Badge>
          </div>

          <div style={{ marginTop: 16, display: 'flex', gap: 14 }} dir="ltr">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: 9999, border: `2px solid ${t_d.color.primary}` }} />
              <div style={{ width: 2, flex: 1, background: t_d.color.grey200, marginTop: 4, marginBottom: 4 }} />
              <div style={{ width: 12, height: 12, borderRadius: 9999, background: t_d.color.primary }} />
            </div>
            <div style={{ flex: 1 }}>
              <div>
                <div style={{ font: `700 18px/22px ${t_d.font.fa}`, color: t_d.color.grey900 }}>{f.dep} · پنج‌شنبه ۲۲ خرداد</div>
                <div style={{ font: `500 12px/16px ${t_d.font.fa}`, color: t_d.color.grey600, marginTop: 2 }}>فرودگاه مهرآباد، تهران (THR)</div>
              </div>
              <div style={{ font: `500 11px/14px ${t_d.font.fa}`, color: t_d.color.grey500, padding: '12px 0' }}>↓ {f.dur} · مستقیم</div>
              <div>
                <div style={{ font: `700 18px/22px ${t_d.font.fa}`, color: t_d.color.grey900 }}>{f.arr} · پنج‌شنبه ۲۲ خرداد</div>
                <div style={{ font: `500 12px/16px ${t_d.font.fa}`, color: t_d.color.grey600, marginTop: 2 }}>فرودگاه شهید هاشمی‌نژاد، مشهد (MHD)</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Options */}
        <Card style={{ padding: 14, marginBottom: 12 }}>
          <div style={{ font: `600 13px/18px ${t_d.font.fa}`, color: t_d.color.grey900, marginBottom: 10 }}>انتخاب صندلی</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['10A','12B','14A','15C','17F','22D'].map(s => (
              <button key={s} onClick={() => setSeat(s)} style={{
                width: 48, height: 40, borderRadius: 10,
                background: seat === s ? t_d.grad.primary : t_d.color.grey100,
                color: seat === s ? '#fff' : t_d.color.grey700,
                border: 0, font: `600 12px/1 ${t_d.font.en}`, cursor: 'pointer',
              }}>{s}</button>
            ))}
          </div>
          <div style={{ font: `400 11px/14px ${t_d.font.fa}`, color: t_d.color.grey500, marginTop: 8 }}>صندلی کنار پنجره · رایگان</div>
        </Card>

        <Card style={{ padding: 14, marginBottom: 12 }}>
          <div style={{ font: `600 13px/18px ${t_d.font.fa}`, color: t_d.color.grey900, marginBottom: 10 }}>بار</div>
          {[
            { id: '7kg',  label: 'بار دستی (۷ کیلوگرم)', meta: 'شامل بلیط', price: 'رایگان' },
            { id: '20kg', label: 'بار چک‌شده (۲۰ کیلوگرم)', meta: 'پیشنهادی', price: '۲۸۰٬۰۰۰ تومان' },
            { id: '32kg', label: 'بار چک‌شده (۳۲ کیلوگرم)', meta: '', price: '۴۸۰٬۰۰۰ تومان' },
          ].map(b => (
            <label key={b.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 0', borderTop: `1px solid ${t_d.color.grey100}`,
              cursor: 'pointer',
            }}>
              <span style={{
                width: 20, height: 20, borderRadius: 9999,
                border: `2px solid ${baggage === b.id ? t_d.color.primary : t_d.color.grey400}`,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {baggage === b.id && <span style={{ width: 10, height: 10, borderRadius: 9999, background: t_d.color.primary }} />}
              </span>
              <div style={{ flex: 1 }} onClick={() => setBaggage(b.id)}>
                <div style={{ font: `500 13px/18px ${t_d.font.fa}`, color: t_d.color.grey900 }}>{b.label}</div>
                {b.meta && <div style={{ font: `400 11px/14px ${t_d.font.fa}`, color: t_d.color.grey500 }}>{b.meta}</div>}
              </div>
              <div style={{ font: `600 12px/16px ${t_d.font.fa}`, color: b.price === 'رایگان' ? t_d.color.success700 : t_d.color.grey900 }}>{b.price}</div>
            </label>
          ))}
        </Card>

        <Card brand style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Icon name="information-line" size={20} color={t_d.color.primary700} />
          <div style={{ font: `500 12px/18px ${t_d.font.fa}`, color: t_d.color.primary700 }}>
            تا ۲۴ ساعت قبل از پرواز قابل کنسلی است. هزینه کنسلی ۱۰٪.
          </div>
        </Card>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: '#fff', padding: 12,
        borderTop: `1px solid ${t_d.color.grey100}`,
        boxShadow: '0 -4px 8px -4px rgba(54,65,82,.16)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ font: `400 10px/12px ${t_d.font.fa}`, color: t_d.color.grey500 }}>مجموع</div>
          <div style={{ font: `700 18px/22px ${t_d.font.fa}`, color: t_d.color.primary700 }}>{f.price} <span style={{ fontWeight: 500, fontSize: 12 }}>تومان</span></div>
        </div>
        <Button size="lg" variant="filled" tone="primary" onClick={onBook} iconRight={<Icon name="arrow-left-s-line" size={20} />}>ادامه و پرداخت</Button>
      </div>
    </div>
  );
}

window.FlightDetailScreen = FlightDetailScreen;

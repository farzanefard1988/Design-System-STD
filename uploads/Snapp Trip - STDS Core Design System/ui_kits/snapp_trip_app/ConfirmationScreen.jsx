/* global React, Card, Icon, Button, Badge */
const t_c = window.STDS;

function ConfirmationScreen({ onHome, flight }) {
  const f = flight || window.FLIGHTS[0];
  return (
    <div style={{ background: t_c.color.grey50, minHeight: '100%' }}>
      <div style={{ background: '#fff', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${t_c.color.grey100}` }}>
        <button onClick={onHome} style={{ width: 36, height: 36, borderRadius: 10, background: 'transparent', border: 0, cursor: 'pointer' }}>
          <Icon name="close-line" size={22} color={t_c.color.grey700} />
        </button>
        <div style={{ flex: 1, textAlign: 'center', font: `600 14px/18px ${t_c.font.fa}` }}>رزرو تأیید شد</div>
        <button style={{ width: 36, height: 36, borderRadius: 10, background: 'transparent', border: 0 }}>
          <Icon name="share-line" size={20} color={t_c.color.grey700} />
        </button>
      </div>

      <div style={{ padding: '24px 16px 80px' }}>
        {/* Big success icon */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '20px 0' }}>
          <div style={{
            width: 88, height: 88, borderRadius: 9999,
            background: t_c.color.success50,
            border: `4px solid ${t_c.color.success}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 16,
            boxShadow: t_c.shadow[2],
          }}>
            <Icon name="check-line" size={48} color={t_c.color.success} />
          </div>
          <div style={{ font: `700 22px/28px ${t_c.font.fa}`, color: t_c.color.grey900 }}>سفرتان رزرو شد!</div>
          <div style={{ font: `400 13px/20px ${t_c.font.fa}`, color: t_c.color.grey600, marginTop: 6, maxWidth: 280 }}>
            رسید و کد بلیط به ایمیل ali@example.com ارسال شد.
          </div>
        </div>

        {/* Ticket card */}
        <Card elevated style={{ padding: 0, overflow: 'hidden', marginTop: 16 }}>
          <div style={{ background: t_c.grad.primary, padding: 16, color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ font: `500 11px/14px ${t_c.font.fa}`, opacity: .9 }}>کد رزرو</div>
              <div style={{ font: `700 14px/18px ${t_c.font.en}` }}>TR-118472</div>
            </div>
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} dir="ltr">
              <div>
                <div style={{ font: `700 24px/28px ${t_c.font.en}` }}>{f.dep}</div>
                <div style={{ font: `500 12px/16px ${t_c.font.en}`, opacity: .9 }}>THR · Tehran</div>
              </div>
              <Icon name="flight-takeoff-line" size={28} color="#fff" />
              <div style={{ textAlign: 'right' }}>
                <div style={{ font: `700 24px/28px ${t_c.font.en}` }}>{f.arr}</div>
                <div style={{ font: `500 12px/16px ${t_c.font.en}`, opacity: .9 }}>MHD · Mashhad</div>
              </div>
            </div>
          </div>

          {/* Perforated divider */}
          <div style={{ position: 'relative', height: 14, background: '#fff' }}>
            <div style={{ position: 'absolute', left: -7, top: 0, width: 14, height: 14, borderRadius: 9999, background: t_c.color.grey50 }} />
            <div style={{ position: 'absolute', right: -7, top: 0, width: 14, height: 14, borderRadius: 9999, background: t_c.color.grey50 }} />
            <div style={{ position: 'absolute', left: 14, right: 14, top: 6, height: 2, backgroundImage: `linear-gradient(90deg, ${t_c.color.grey200} 50%, transparent 0)`, backgroundSize: '10px 2px' }} />
          </div>

          <div style={{ padding: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <div style={{ font: `400 10px/12px ${t_c.font.fa}`, color: t_c.color.grey500 }}>مسافر</div>
              <div style={{ font: `600 13px/18px ${t_c.font.fa}`, color: t_c.color.grey900, marginTop: 2 }}>علی محمدی</div>
            </div>
            <div>
              <div style={{ font: `400 10px/12px ${t_c.font.fa}`, color: t_c.color.grey500 }}>تاریخ</div>
              <div style={{ font: `600 13px/18px ${t_c.font.fa}`, color: t_c.color.grey900, marginTop: 2 }}>۲۲ خرداد ۱۴۰۴</div>
            </div>
            <div>
              <div style={{ font: `400 10px/12px ${t_c.font.fa}`, color: t_c.color.grey500 }}>پرواز</div>
              <div style={{ font: `600 13px/18px ${t_c.font.en}`, color: t_c.color.grey900, marginTop: 2 }}>{f.code}</div>
            </div>
            <div>
              <div style={{ font: `400 10px/12px ${t_c.font.fa}`, color: t_c.color.grey500 }}>صندلی</div>
              <div style={{ font: `600 13px/18px ${t_c.font.en}`, color: t_c.color.grey900, marginTop: 2 }}>14A</div>
            </div>
          </div>
        </Card>

        {/* Itinerary actions */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Button variant="soft" tone="primary" full icon={<Icon name="download-2-line" size={18} />}>بلیط PDF</Button>
          <Button variant="soft" tone="primary" full icon={<Icon name="calendar-event-line" size={18} />}>تقویم</Button>
        </div>

        <div style={{ marginTop: 16 }}>
          <Button variant="filled" tone="primary" full size="lg" onClick={onHome}>بازگشت به خانه</Button>
        </div>
      </div>
    </div>
  );
}

window.ConfirmationScreen = ConfirmationScreen;

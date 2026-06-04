/* global React, Card, Icon, Avatar, Badge */
const t_t = window.STDS;

function TripsScreen() {
  return (
    <div style={{ background: t_t.color.grey50, minHeight: '100%' }}>
      <div style={{ background: '#fff', padding: '16px 16px 0', borderBottom: `1px solid ${t_t.color.grey100}` }}>
        <div style={{ font: `700 22px/28px ${t_t.font.fa}`, color: t_t.color.grey900, marginBottom: 12 }}>سفرهای من</div>
        <div style={{ display: 'flex', gap: 18 }}>
          {['در پیش رو', 'گذشته', 'لغو شده'].map((tab, i) => (
            <div key={tab} style={{
              font: `600 13px/1 ${t_t.font.fa}`,
              padding: '10px 0',
              color: i === 0 ? t_t.color.primary700 : t_t.color.grey500,
              borderBottom: `2px solid ${i === 0 ? t_t.color.primary : 'transparent'}`,
            }}>{tab}</div>
          ))}
        </div>
      </div>

      <div style={{ padding: 16 }}>
        <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ height: 100, background: 'linear-gradient(135deg,#f7b27a,#b93815)', position: 'relative' }}>
            <Badge tone="primary" solid style={{ position: 'absolute', top: 10, right: 10 }}><span style={{ fontFamily: t_t.font.fa }}>۳ روز دیگر</span></Badge>
            <div style={{ position: 'absolute', bottom: 10, right: 10, color: '#fff', font: `700 18px/22px ${t_t.font.fa}` }}>مشهد</div>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Icon name="flight-takeoff-line" size={16} color={t_t.color.grey600} />
              <div style={{ font: `500 12px/16px ${t_t.font.fa}`, color: t_t.color.grey700 }}>پرواز · ایران ایر · IR 712</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon name="calendar-line" size={16} color={t_t.color.grey600} />
              <div style={{ font: `500 12px/16px ${t_t.font.fa}`, color: t_t.color.grey700 }}>پنج‌شنبه ۲۲ خرداد · ۰۶:۳۰</div>
            </div>
          </div>
        </Card>

        <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ height: 100, background: 'linear-gradient(135deg,#36bffa,#0086c9)', position: 'relative' }}>
            <Badge tone="secondary" solid style={{ position: 'absolute', top: 10, right: 10 }}><span style={{ fontFamily: t_t.font.fa }}>۲ هفته دیگر</span></Badge>
            <div style={{ position: 'absolute', bottom: 10, right: 10, color: '#fff', font: `700 18px/22px ${t_t.font.fa}` }}>کیش</div>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Icon name="hotel-line" size={16} color={t_t.color.grey600} />
              <div style={{ font: `500 12px/16px ${t_t.font.fa}`, color: t_t.color.grey700 }}>هتل · داریوش گرند · ۳ شب</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon name="calendar-line" size={16} color={t_t.color.grey600} />
              <div style={{ font: `500 12px/16px ${t_t.font.fa}`, color: t_t.color.grey700 }}>۵ تا ۸ تیر ۱۴۰۴</div>
            </div>
          </div>
        </Card>

        <div style={{ textAlign: 'center', padding: 24, font: `400 12px/18px ${t_t.font.fa}`, color: t_t.color.grey500 }}>
          ۲ سفر در پیش روی شماست
        </div>
      </div>
    </div>
  );
}

window.TripsScreen = TripsScreen;

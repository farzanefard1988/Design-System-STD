// Snapp Trip — design tokens (subset used by the UI kit)
// These mirror /tokens.css. Keep this file the single source of truth
// for the kit so component files don't grow ad-hoc color literals.

window.STDS = {
  color: {
    // brand
    primary:        '#f53d46', // trip_primary.500-Main
    primary600:     '#db242d',
    primary700:     '#c20000',
    primary50:      '#feecec',
    primary100:     '#fddddf',
    primary200:     '#fbb6ba',
    secondary:      '#575eff', // snapp_secondary.500-Main
    secondary700:   '#242bcc',
    secondary50:    '#f0f1ff',
    tertiary:       '#17245f',
    // neutrals
    white:          '#ffffff',
    grey50:         '#f8fafc',
    grey100:        '#f2f5f8',
    grey200:        '#e3e8ef',
    grey300:        '#cdd5df',
    grey400:        '#9aa4b2',
    grey500:        '#697586',
    grey600:        '#4b5565',
    grey700:        '#364152',
    grey800:        '#202939',
    grey900:        '#121926',
    grey950:        '#0d121c',
    // status
    success:        '#13b476',
    success50:      '#e5faf2',
    success700:     '#09734a',
    error:          '#d92d20',
    error50:        '#feedeb',
    error700:       '#b42318',
    warning:        '#f28d08',
    warning50:      '#fef6dc',
    warning700:     '#b54708',
    info:           '#2e90fa',
    info50:         '#e5f3ff',
    info700:        '#175cd3',
    // ventures
    cab:            '#22a958',
    trip:           '#f53d46',
    room:           '#fd531f',
    express:        '#ff7300',
    food:           '#ff00a6',
    shop:           '#c400b4',
    ticket:         '#6f1ec3',
    market:         '#1647ff',
    pay:            '#008efa',
    doctor:         '#00c5ff',
    club:           '#ffce00',
  },
  font: {
    fa: '"Vazirmatn", "IRANSansX", system-ui, -apple-system, sans-serif',
    en: '"Inter", system-ui, -apple-system, sans-serif',
  },
  radius: { sm:4, md:6, lg:8, xl:12, '2xl':16, '3xl':24, full:9999 },
  spacing: { 0:0, 1:4, 2:8, 3:12, 4:16, 5:20, 6:24, 8:32, 10:40, 12:48, 16:64 },
  grad: {
    primary:        'linear-gradient(180deg, #f53d46 0%, #db242d 100%)',
    primaryHover:   'linear-gradient(180deg, #db242d 0%, #c20000 100%)',
    secondary:      'linear-gradient(180deg, #575eff 0%, #3e45e5 100%)',
    neutral:        'linear-gradient(180deg, #384250 0%, #1f2a37 100%)',
    // marketing hero gradients (utility.dark)
    heroOrange:     'linear-gradient(180deg, #fac515 0%, #dc6803 100%)',
    heroSunset:     'linear-gradient(135deg, #f53d46 0%, #6f1ec3 100%)',
    heroIndigo:     'linear-gradient(180deg, #575eff 0%, #242bcc 100%)',
  },
  shadow: {
    1: '0 1px 3px 1px rgba(54,65,82,.10), 0 1px 2px 0 rgba(54,65,82,.16)',
    2: '0 2px 6px 2px rgba(54,65,82,.10), 0 1px 2px 0 rgba(54,65,82,.16)',
    3: '0 4px 8px 3px rgba(54,65,82,.10), 0 1px 3px 0 rgba(54,65,82,.16)',
    4: '0 6px 10px 4px rgba(54,65,82,.10), 0 2px 3px 0 rgba(54,65,82,.16)',
  },
};

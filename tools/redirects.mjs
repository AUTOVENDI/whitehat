// Old URLs that must keep working (docs/research/01-current-site.md).
// One list; tools/postbuild.mjs writes it out for each static host.
export const redirects = [
  { from: '/index.html', to: '/' },
  { from: '/project_details.html', to: '/work/' },
  { from: '/hobdashboard.mp4', to: '/work/quality-inspection-platform/' },
  { from: '/assets/hobdashboard-BtpB0iDP.mp4', to: '/work/quality-inspection-platform/' },
  { from: '/assets/harp-D8lP0Whn.jpeg', to: '/work/harp/' },
  { from: '/assets/bot-a1h5qTLL.jpg', to: '/work/auto-vendi/' },
  { from: '/assets/SKYLOCK-CN0ACqkM.mp4', to: '/work/skylock/' },
  { from: '/assets/gun1-Db4wIm2k.jpeg', to: '/work/' },
  { from: '/assets/gun2-32yr6sBp.jpeg', to: '/work/' },
  { from: '/portfolio', to: '/work/' },
  { from: '/services', to: '/services/' },
  { from: '/work', to: '/work/' },
  { from: '/contact', to: '/contact/' },
];

// Old URLs that must keep working (docs/research/01-current-site.md).
// One list; tools/postbuild.mjs writes it out for each static host.
// A path without an extension is listed with and without its slash: Vercel
// adds the slash before it reads this list, so only the slashed form reaches
// it there, and the other hosts see the path as typed (4 Dec 2026).
export const redirects = [
  { from: '/index.html', to: '/' },
  { from: '/project_details.html', to: '/work/' },
  // Google still listed the old project page without .html, 4 Dec 2026.
  { from: '/project_details', to: '/work/' },
  { from: '/project_details/', to: '/work/' },
  { from: '/hobdashboard.mp4', to: '/work/quality-inspection-platform/' },
  { from: '/assets/hobdashboard-BtpB0iDP.mp4', to: '/work/quality-inspection-platform/' },
  { from: '/assets/harp-D8lP0Whn.jpeg', to: '/work/harp/' },
  { from: '/assets/bot-a1h5qTLL.jpg', to: '/work/auto-vendi/' },
  { from: '/assets/SKYLOCK-CN0ACqkM.mp4', to: '/work/skylock/' },
  { from: '/assets/gun1-Db4wIm2k.jpeg', to: '/work/' },
  { from: '/assets/gun2-32yr6sBp.jpeg', to: '/work/' },
  { from: '/portfolio', to: '/work/' },
  { from: '/portfolio/', to: '/work/' },
  { from: '/services', to: '/services/' },
  { from: '/work', to: '/work/' },
  { from: '/contact', to: '/contact/' },
];

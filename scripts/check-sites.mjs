// Checks every live site for leftovers from a template or site builder, and for missing basics.
// Runs weekly on GitHub (see .github/workflows/check-sites.yml). GitHub emails Tio if it fails.
// Run it by hand: node scripts/check-sites.mjs
const SITES = [
  'https://tio-portfolio.netlify.app/',
  'https://tiosanya.netlify.app/',
  'https://nashville-campus-radar.netlify.app/',
  'https://food-for-budget.vercel.app/',
  'https://brightestplanner.netlify.app/',
];
const LEFTOVERS = [
  [/<meta[^>]+name=["']generator["'][^>]*>/i, 'a "generator" tag'],
  [/runable\.(js|site)|lilstts|lovable\.(dev|app)|gptengineer|bolt\.new|v0\.(dev|app)|replit\.(com|app|dev)|framerusercontent|wixstatic/i, 'a site builder’s script or address'],
  [/lorem ipsum|your (company|name) here/i, 'placeholder text'],
  [/<title>\s*(vite( \+ react.*)?|react app|create next app|my app|document|untitled)?\s*<\/title>/i, 'a default or empty title'],
  [/https?:\/\/(www\.)?example\.com|localhost:\d+/i, 'a placeholder address'],
];
const NEEDED = [
  [/<title>[^<]{3,}<\/title>/i, 'a page title'],
  [/<meta[^>]+name=["']description["']/i, 'a description'],
  [/<link[^>]+rel=["'](shortcut )?icon["']/i, 'an icon'],
  [/<meta[^>]+property=["']og:image["']/i, 'a share picture'],
];

export function checkHtml(html) {
  return [
    ...LEFTOVERS.filter(([re]) => re.test(html)).map(([re, what]) => `has ${what}: ${html.match(re)[0].slice(0, 80)}`),
    ...NEEDED.filter(([re]) => !re.test(html)).map(([, what]) => `is missing ${what}`),
  ];
}

async function get(url) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (res.ok) return res;
      throw new Error(`answered ${res.status}`);
    } catch (e) { if (i === 2) throw e; await new Promise((r) => setTimeout(r, 5000)); }
  }
}

async function checkSite(url) {
  const html = await (await get(url)).text();
  const problems = checkHtml(html);
  const image = html.match(/property=["']og:image["'][^>]*content=["']([^"']+)/i)?.[1];
  if (image) {
    const res = await get(new URL(image, url)).catch((e) => ({ error: e.message }));
    if (res.error || !res.headers.get('content-type')?.startsWith('image/')) problems.push('has a share picture that doesn’t load');
  }
  return problems;
}

if (process.argv[1]?.endsWith('check-sites.mjs')) {
  let bad = 0;
  for (const url of SITES) {
    const problems = await checkSite(url).catch((e) => [`couldn’t be checked: ${e.message}`]);
    console.log(`${problems.length ? '✗' : '✓'} ${url}`);
    problems.forEach((p) => console.log(`    ${p}`));
    bad += problems.length;
  }
  process.exit(bad ? 1 : 0);
}

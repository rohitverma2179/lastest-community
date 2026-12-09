import fs from 'node:fs';
import path from 'node:path';
import Beasties from 'beasties';

const outDir = path.resolve(process.cwd(), 'out');

const targets = [
  'index.html',
  'courses/index.html',
  'resources/index.html',
  'blog/index.html',
  'about/index.html',
  'contact/index.html',
  'community/index.html',
  'coming-soon/index.html',
  'verify/index.html',
];

const beasties = new Beasties({
  path: outDir,
  publicPath: '/',
  preload: 'media',
  noscriptFallback: true,
  inlineFonts: false,
  pruneSource: false,
  reduceInlineStyles: true,
  mergeStylesheets: true,
  logLevel: 'warn',
});

/**
 * Defers non-critical full stylesheet and Next.js hydration chunks until after LCP paint
 * (or immediately on first user interaction), preventing pre-LCP network contention and
 * multi-chunk Long Task stacking while keeping React 19 precedence links intact.
 */
function optimizePostLcpHydration(html) {
  const cssList = [];
  let idx = 0;
  let out = html.replace(
    /<link rel="stylesheet" href="([^"]+)"([^>]*)media="print" onload="this\.media='all'">/g,
    (_, href, mid) => {
      const precMatch = mid.match(/data-precedence="([^"]+)"/);
      cssList.push({ id: `__eg_css_${++idx}`, href, prec: precMatch ? precMatch[1] : 'next' });
      return '';
    }
  );

  const srcs = [];
  out = out.replace(/<link rel="preload" as="script"[^>]*>/g, '');
  out = out.replace(/<script src="(\/_next\/static\/chunks\/[^"]+)"[^>]*><\/script>/g, (_, src) => {
    srcs.push(src);
    return '';
  });

  if (cssList.length === 0 && srcs.length === 0) {
    return out;
  }

  const bootScript = `<script>(function(){var d=0,s=${JSON.stringify(srcs)},c=${JSON.stringify(cssList)},m=0;if('at' in Array.prototype&&'hasOwn' in Object&&'fromEntries' in Object&&'allSettled' in Promise&&'any' in Promise){s=s.filter(function(u){return u.indexOf('polyfills-')===-1;});}function fullCss(){if(m)return;m=1;c.forEach(function(x){var l=document.getElementById(x.id);if(l)l.media='all';});}function go(){if(d)return;d=1;c.forEach(function(x){if(!document.getElementById(x.id)){var l=document.createElement('link');l.id=x.id;l.rel='stylesheet';l.href=x.href;if(x.prec)l.setAttribute('data-precedence',x.prec);l.media='print';document.head.appendChild(l);}});s.forEach(function(u){var p=document.createElement('link');p.rel='preload';p.as='script';p.href=u;document.head.appendChild(p);});var i=0;function next(){if(i>=s.length)return;var e=document.createElement('script');e.src=s[i++];e.onload=e.onerror=function(){if(i<s.length)setTimeout(next,0);};document.body.appendChild(e);}next();}function onInteract(){go();fullCss();}['pointerdown','keydown','touchstart','scroll','mouseover'].forEach(function(t){window.addEventListener(t,onInteract,{once:true,passive:true});});setTimeout(fullCss,7000);if(window.PerformanceObserver){try{var po=new PerformanceObserver(function(){po.disconnect();setTimeout(go,20);});po.observe({type:'largest-contentful-paint',buffered:true});}catch(e){window.addEventListener('load',function(){setTimeout(go,50);},{once:true});}}else{window.addEventListener('load',function(){setTimeout(go,50);},{once:true});}setTimeout(go,2500);})();</script>`;

  return out.replace('</body>', bootScript + '</body>');
}

for (const rel of targets) {
  const fullPath = path.join(outDir, rel);
  if (!fs.existsSync(fullPath)) continue;
  const orig = fs.readFileSync(fullPath, 'utf8');
  const inlined = await beasties.process(orig);
  const processed = optimizePostLcpHydration(inlined);
  fs.writeFileSync(fullPath, processed);
  console.log(`Critical CSS inlined for ${rel}: ${orig.length} -> ${processed.length} bytes`);
}

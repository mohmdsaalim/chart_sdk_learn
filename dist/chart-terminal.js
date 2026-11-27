var ChartTerminal = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ui-kit/index.js
  var index_exports = {};
  __export(index_exports, {
    CSS: () => CSS2,
    Chart: () => Chart,
    DEFAULT_SETTINGS: () => ST_DEF,
    DRAW_TYPES: () => DRAW_TYPES,
    DemoFeed: () => DemoFeed,
    ICON_NAMES: () => ICON_NAMES,
    INDICATOR_DEFAULTS: () => IND_DEF,
    IND_KEYS: () => IND_KEYS,
    PRESETS: () => PRESETS,
    SCRIPT_EXAMPLES: () => SCRIPT_EXAMPLES,
    SYMBOLS: () => SYMBOLS,
    TIMEFRAMES: () => TIMEFRAMES,
    TIME_ZONES: () => TZS,
    TOOLS: () => TOOLS,
    TYPES: () => TYPES,
    UI_MODE: () => UI_MODE,
    createChart: () => createChart,
    createTerminal: () => createTerminal,
    evalScript: () => evalScript,
    findSymbol: () => findSymbol,
    fmtFull: () => fmtFull,
    fmtP: () => fmtP,
    fmtV: () => fmtV,
    generateBars: () => generateBars,
    icon: () => icon,
    indicators: () => math_exports,
    tfLabel: () => tfLabel,
    version: () => version
  });

  // src/ui-kit/terminal.css
  var terminal_default = `/* GENERATED from chart (1).html \u2014 the terminal's stylesheet, verbatim, then tools/terminal/overrides.css. */
/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Tokens \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Only the shell changes with the theme. Candle colours are identical in light and dark. */
:root{
  --up:#089981; --dn:#f23645;          /* TradingView's default candle green / red */
  --buy:#26a07b; --sell:#d94a61;
  --ease:cubic-bezier(.2,.8,.2,1);
  --ease2:cubic-bezier(.16,1,.3,1);
  --pop:cubic-bezier(.34,1.56,.64,1);   /* tiny overshoot for tooltips */
  --r:5px; --gap:3px; --bw:1px;
  --sellBg:color-mix(in srgb,var(--sell) 15%,transparent); --buyBg:color-mix(in srgb,var(--buy) 15%,transparent);
}
:root[data-theme="dark"]{
  --bg:#0f1013; --panel:#050505; --panel2:#0a0a0b;
  --bd:#1c1f26; --bd2:#262a33; --tipbg:rgba(21,23,29,.94); --tipbd:rgba(255,255,255,.11); --tipsh:0 10px 24px -10px rgba(0,0,0,.8); --glass:rgba(10,10,12,.74); --sellT:#f27a8c; --buyT:#4cc9a0;
  --sx-c:#5d636e; --sx-s:#7fd1a8; --sx-n:#f0a35e; --sx-k:#c3a6ff; --sx-l:#f0a35e; --sx-v:#6fcfe0; --sx-f:#8fa8ff; --sx-o:#9aa3b2; --sx-x:#e9c46a; --sx-sel:rgba(143,168,255,.26);
  --line:rgba(255,255,255,.085); --line2:rgba(255,255,255,.16);
  --txt:#e9ebef; --mut:#80868f; --dim:#4b5059;
  --hl:rgba(255,255,255,.065); --pill:rgba(255,255,255,.05); --selb:rgba(255,255,255,.2);
  --grid:rgba(255,255,255,.04); --cross:rgba(255,255,255,.34);
  --lbl:#1b1e24; --lbltx:#f1f3f6; --acc:#8fa8ff; --shadow:0 14px 40px rgba(0,0,0,.7);
}
:root[data-theme="light"]{
  --bg:#e3e6eb; --panel:#ffffff; --panel2:#ffffff;
  --bd:#d9dde4; --bd2:#cdd2da; --tipbg:rgba(255,255,255,.96); --tipbd:rgba(20,23,28,.13); --tipsh:0 10px 24px -10px rgba(20,23,28,.28); --glass:rgba(255,255,255,.84); --sellT:#c63c53; --buyT:#1b8763;
  --sx-c:#8a929e; --sx-s:#1f8a5b; --sx-n:#c2570c; --sx-k:#7c3aed; --sx-l:#c2570c; --sx-v:#0e7490; --sx-f:#3b5bdb; --sx-o:#5b6472; --sx-x:#a16207; --sx-sel:rgba(59,91,219,.18);
  --line:#e2e5ea; --line2:#c9cfd8;
  --txt:#07090c; --mut:#363d48; --dim:#6a7280;
  --hl:rgba(20,23,28,.07); --pill:rgba(20,23,28,.05); --selb:rgba(20,23,28,.24);
  --grid:rgba(20,23,28,.055); --cross:rgba(20,23,28,.4);
  --lbl:#1a1d23; --lbltx:#fff; --acc:#3b5bdb; --shadow:0 14px 40px rgba(20,23,28,.14);
}
/* Terminal themes \u2014 each recolours the whole interface (only in its own light/dark mode) */
/* Graphite Copper \u2014 sampled from the reference */
:root[data-theme="dark"][data-ui="graphite"]{--bg:#1a1c21; --panel:#1a1c21; --panel2:#1f2127; --line:#2a2c30; --line2:#3b3d44; --bd:#35373d; --bd2:#3b3d44; --txt:#d8dee9; --mut:#959aa5; --dim:#6e737d; --hl:rgba(255,255,255,.087); --pill:rgba(255,255,255,.052); --grid:rgba(255,255,255,.035); --cross:#868b96; --lbl:#3b3d44; --lbltx:#d8dee9; --acc:#d97757; --glass:rgba(26,28,33,.86); --tipbg:rgba(31,33,39,.97); --tipbd:rgba(255,255,255,.09); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
:root[data-theme="dark"][data-ui="graphite"] .slide>.pill{background:#35373d;box-shadow:none}
:root[data-theme="dark"][data-ui="graphite"] .tb.on,:root[data-theme="dark"][data-ui="graphite"] .btn.on{color:#fff}
/* Orchid \u2014 deep plum, mint and rose */
:root[data-theme="dark"][data-ui="orchid"]{--bg:#16131b; --panel:#16131b; --panel2:#1c1823; --line:#26212f; --line2:#352e40; --bd:#2d2738; --bd2:#372f43; --txt:#e7e2ee; --mut:#9d94ab; --dim:#6c6479; --hl:rgba(235,225,250,.07); --pill:rgba(235,225,250,.045); --grid:rgba(235,225,250,.03); --cross:#7d7490; --lbl:#2f2839; --lbltx:#e7e2ee; --acc:#b49cf5; --glass:rgba(22,19,27,.86); --tipbg:rgba(29,24,36,.97); --tipbd:rgba(235,225,250,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
:root[data-theme="dark"][data-ui="orchid"] .slide>.pill{background:#2f2839;box-shadow:none}
:root[data-theme="dark"][data-ui="orchid"] .tb.on,:root[data-theme="dark"][data-ui="orchid"] .btn.on{color:#f4f0fa}
/* Obsidian \u2014 neutral near-black, champagne gold and steel */
:root[data-theme="dark"][data-ui="obsidian"]{--bg:#111111; --panel:#111111; --panel2:#171717; --line:#222222; --line2:#333333; --bd:#2a2a2a; --bd2:#343434; --txt:#ece8df; --mut:#9c978d; --dim:#6b675f; --hl:rgba(255,250,235,.07); --pill:rgba(255,250,235,.045); --grid:rgba(255,250,235,.03); --cross:#7f7a70; --lbl:#2c2b28; --lbltx:#ece8df; --acc:#e3c07a; --glass:rgba(17,17,17,.86); --tipbg:rgba(23,23,23,.97); --tipbd:rgba(255,250,235,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
:root[data-theme="dark"][data-ui="obsidian"] .slide>.pill{background:#2c2b28;box-shadow:none}
:root[data-theme="dark"][data-ui="obsidian"] .tb.on,:root[data-theme="dark"][data-ui="obsidian"] .btn.on{color:#fffaf0}
/* Paper \u2014 warm newsprint, ink and vermilion */
:root[data-theme="light"][data-ui="paper"]{--bg:#f3efe7; --panel:#f3efe7; --panel2:#faf8f3; --line:#e2dccf; --line2:#cfc7b6; --bd:#ddd6c8; --bd2:#d2cab9; --txt:#1f1d1a; --mut:#6f685c; --dim:#9b9384; --hl:rgba(31,29,26,.06); --pill:rgba(31,29,26,.045); --grid:rgba(31,29,26,.05); --cross:#8c8475; --lbl:#1f1d1a; --lbltx:#f3efe7; --acc:#2b59c3; --glass:rgba(250,248,243,.9); --tipbg:rgba(250,248,243,.98); --tipbd:rgba(31,29,26,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
:root[data-theme="light"][data-ui="paper"] .slide>.pill{background:#e5dfd2;box-shadow:none}
:root[data-theme="light"][data-ui="paper"] .tb.on,:root[data-theme="light"][data-ui="paper"] .btn.on{color:#1f1d1a}
/* Porcelain \u2014 cool clean white, teal and coral */
:root[data-theme="light"][data-ui="porcelain"]{--bg:#f3f5f8; --panel:#f3f5f8; --panel2:#ffffff; --line:#e3e7ed; --line2:#ccd3dd; --bd:#dde2e9; --bd2:#d0d7e1; --txt:#161b26; --mut:#5f6b7d; --dim:#95a0b0; --hl:rgba(22,27,38,.06); --pill:rgba(22,27,38,.045); --grid:rgba(22,27,38,.05); --cross:#8a95a6; --lbl:#161b26; --lbltx:#f3f5f8; --acc:#4f5bd5; --glass:rgba(255,255,255,.9); --tipbg:rgba(255,255,255,.98); --tipbd:rgba(22,27,38,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
:root[data-theme="light"][data-ui="porcelain"] .slide>.pill{background:#e3e7ef;box-shadow:none}
:root[data-theme="light"][data-ui="porcelain"] .tb.on,:root[data-theme="light"][data-ui="porcelain"] .btn.on{color:#161b26}
/* Halloween Hell \u2014 purple-black night, bone text, pumpkin glow */
:root[data-theme="dark"][data-ui="halloween"]{--bg:#120d16; --panel:#120d16; --panel2:#19121e; --line:#241a2b; --line2:#35273e; --bd:#2c2034; --bd2:#38293f; --txt:#f2e6d8; --mut:#a8939f; --dim:#6f5f6c;
  --hl:rgba(255,200,150,.07); --pill:rgba(255,200,150,.045); --grid:rgba(255,200,150,.03); --cross:#8a6f8f; --lbl:#2e2036; --lbltx:#f2e6d8; --acc:#ff8a1f;
  --glass:rgba(18,13,22,.86); --tipbg:rgba(25,18,30,.97); --tipbd:rgba(255,200,150,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
:root[data-theme="dark"][data-ui="halloween"] .slide>.pill{background:#2e2036;box-shadow:none}
:root[data-theme="dark"][data-ui="halloween"] .tb.on,:root[data-theme="dark"][data-ui="halloween"] .btn.on{color:#ffb35c}
/* Halloween creatures \u2014 float over the chart, never catch the mouse */
.spook{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}
.spk{position:absolute;left:0;top:0;will-change:transform,opacity}
.spk svg{display:block;width:100%;height:100%;overflow:visible}
.spk.witch{width:118px;height:86px;filter:drop-shadow(0 0 1px rgba(255,200,140,.45)) drop-shadow(0 0 10px rgba(255,138,31,.3))}
.spk.witch .win{width:100%;height:100%;animation:gbreath 1.8s ease-in-out infinite}
.spk.cat{width:58px;height:52px;filter:drop-shadow(0 0 1px rgba(255,200,140,.55)) drop-shadow(0 0 8px rgba(255,138,31,.3))}
.spk.rtl .win,.spk.rtl .bin,.spk.rtl .cin{transform:scaleX(-1)}
.spk.cat .cin{width:100%;height:100%}
@keyframes gbreath{0%,100%{scale:1 1}50%{scale:1.04 .96}}
.spk.bat{width:78px;height:39px;filter:drop-shadow(0 0 1px rgba(255,190,120,.55)) drop-shadow(0 0 8px rgba(255,138,31,.35))}
.spk.bat .bin{width:100%;height:100%}
.spk.bat .wing{transform-origin:50% 45%;animation:flap .2s ease-in-out infinite alternate}
@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(.25)}}
.spk.spider{width:34px;height:34px;filter:drop-shadow(0 0 1px rgba(255,190,120,.5)) drop-shadow(0 0 6px rgba(255,138,31,.3))}
.spk.spider .lg1,.spk.spider .lg2{transform-box:fill-box;transform-origin:50% 50%}
.spk.spider.walk .lg1{animation:legs .15s ease-in-out infinite alternate}
.spk.spider.walk .lg2{animation:legs .15s ease-in-out infinite alternate-reverse}
.spk.spider.run .lg1,.spk.spider.run .lg2{animation-duration:.07s}
@keyframes legs{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
.spk.silk{width:1.6px;transform-origin:50% 0;border-radius:1px;background:linear-gradient(rgba(255,255,255,.95),rgba(255,255,255,.65));box-shadow:0 0 6px rgba(255,255,255,.55)}
.spk.web{width:62px;height:62px;filter:drop-shadow(0 0 4px rgba(255,255,255,.55))}
.spk.pump{width:40px;height:36px;animation:pglow 2.4s ease-in-out infinite}
@keyframes pglow{0%,100%{filter:drop-shadow(0 0 6px rgba(255,138,31,.45))}45%{filter:drop-shadow(0 0 14px rgba(255,170,60,.75))}55%{filter:drop-shadow(0 0 4px rgba(255,120,20,.35))}}
@media (prefers-reduced-motion:reduce){.spk.pump,.spk.witch .win,.spk.bat .wing{animation:none}}
/* Silent Night \u2014 pine-black night, snow-white text, berry-red accent */
:root[data-theme="dark"][data-ui="xmas"]{--bg:#0b1311; --panel:#0b1311; --panel2:#101a17; --line:#18241f; --line2:#24352e; --bd:#1d2b26; --bd2:#263830; --txt:#eef3ee; --mut:#93a69c; --dim:#5f7268;
  --hl:rgba(220,245,230,.07); --pill:rgba(220,245,230,.045); --grid:rgba(220,245,230,.03); --cross:#6f8a7d; --lbl:#1f2f29; --lbltx:#eef3ee; --acc:#ef5350;
  --glass:rgba(11,19,17,.86); --tipbg:rgba(16,26,23,.97); --tipbd:rgba(220,245,230,.11); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
:root[data-theme="dark"][data-ui="xmas"] .slide>.pill{background:#1f2f29;box-shadow:none}
:root[data-theme="dark"][data-ui="xmas"] .tb.on,:root[data-theme="dark"][data-ui="xmas"] .btn.on{color:#ff8a80}
/* Christmas scene \u2014 a tree with gifts in the corner, light snow, and Santa's sleigh now and then; never catches the mouse */
.xm-flake{position:absolute;top:-8px;border-radius:50%;background:#fff;will-change:transform;animation:xfall linear infinite}
@keyframes xfall{from{transform:translate(0,0)}to{transform:translate(var(--dx),calc(var(--fall) + 16px))}}
.spk.tree{width:46px;height:62px;filter:drop-shadow(0 0 8px rgba(120,220,160,.18))}
.spk.tree .tw{animation:twinkle 2.6s ease-in-out infinite}
.spk.tree .star{transform-box:fill-box;transform-origin:50% 50%;animation:sglow 3s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes sglow{0%,100%{filter:drop-shadow(0 0 2px rgba(255,214,102,.6))}50%{filter:drop-shadow(0 0 6px rgba(255,214,102,.95))}}
.spk.gifts{width:40px;height:24px}
.spk.sleigh{width:150px;height:60px;filter:drop-shadow(0 0 1px rgba(255,235,200,.4)) drop-shadow(0 0 10px rgba(255,214,102,.22))}
.spk.sleigh .sin{width:100%;height:100%}
.spk.rtl .sin{transform:scaleX(-1)}
.spk.sleigh .lgA,.spk.sleigh .lgB{transform-box:fill-box;transform-origin:50% 0}
.spk.sleigh .lgA{animation:gallop .28s ease-in-out infinite alternate}
.spk.sleigh .lgB{animation:gallop .28s ease-in-out infinite alternate-reverse}
@keyframes gallop{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.spk.sleigh .nose{animation:sglow 1.4s ease-in-out infinite}
.spk.dust{width:3px;height:3px;border-radius:50%;background:#ffe39a;box-shadow:0 0 5px rgba(255,214,102,.9)}
:root[data-xmas] .av{overflow:visible;position:relative}
:root[data-xmas] .av::after{content:'';position:absolute;left:30%;top:-36%;width:76%;height:58%;transform:rotate(16deg);pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 30'%3E%3Cpath d='M5 24C7 12 15 3 26 4c6 1 9 6 9.5 12l-4 .6c-1-3.6-3-5.6-6-5.6-6 0-11 6-13 13z' fill='%23d6303b'/%3E%3Cpath d='M12 13c4-5 9-7 14-6' stroke='%23ff6b74' stroke-width='1.6' fill='none' stroke-linecap='round' opacity='.6'/%3E%3Crect x='2' y='20.5' width='27' height='7.5' rx='3.75' fill='%23fff'/%3E%3Ccircle cx='34' cy='18.5' r='4.2' fill='%23fff'/%3E%3C/svg%3E") no-repeat center/contain;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))}
@media (prefers-reduced-motion:reduce){.xm-flake,.spk.tree .tw,.spk.tree .star,.spk.sleigh .nose{animation:none}}
/* Crimson Noir \u2014 the chart runs #180101 \u2192 #000000; every other surface keeps just a 25% crimson glow over 75% black */
:root[data-theme="dark"][data-ui="crimson"]{--bg:#000; --panel:#030000; --panel2:#070101; --line:#220909; --line2:#341111; --bd:#230a0a; --bd2:#311010; --txt:#f3e6e3; --mut:#b08c88; --dim:#6f4e4b;
  --hl:rgba(255,120,110,.07); --pill:rgba(255,120,110,.045); --grid:rgba(255,120,110,.03); --cross:#8a5a56; --lbl:#2e0f0f; --lbltx:#f3e6e3; --acc:#ff4d4d;
  --glass:rgba(6,1,1,.86); --tipbg:rgba(10,2,2,.97); --tipbd:rgba(255,120,110,.13); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.9); --shadow:0 14px 40px rgba(0,0,0,.8)}
:root[data-theme="dark"][data-ui="crimson"] body{background:#000}
:root[data-theme="dark"][data-ui="crimson"] .panel,:root[data-theme="dark"][data-ui="crimson"] .top.panel,:root[data-theme="dark"][data-ui="crimson"] .bot.panel,:root[data-theme="dark"][data-ui="crimson"] .tools.panel,:root[data-theme="dark"][data-ui="crimson"] .rail.panel,:root[data-theme="dark"][data-ui="crimson"] .dwin.panel,:root[data-theme="dark"][data-ui="crimson"] .bdock.panel{background:linear-gradient(180deg,#180101 0%,#000 25%,#000 100%)}
:root[data-theme="dark"][data-ui="crimson"] .menu,:root[data-theme="dark"][data-ui="crimson"] .pop,:root[data-theme="dark"][data-ui="crimson"] .setw,:root[data-theme="dark"][data-ui="crimson"] .sfmenu,:root[data-theme="dark"][data-ui="crimson"] .tplm{background:linear-gradient(180deg,#180101 0%,#000 25%,#000 100%)}
:root[data-theme="dark"][data-ui="crimson"] .ed{background:linear-gradient(180deg,rgba(255,80,70,.045) 0%,rgba(255,80,70,.015) 25%,rgba(255,80,70,.015) 100%)}
:root[data-theme="dark"][data-ui="crimson"] .ed .gut{background:linear-gradient(180deg,#120202 0%,#050000 25%,#050000 100%)}
:root[data-theme="dark"][data-ui="crimson"] .card{background:linear-gradient(180deg,rgba(255,80,70,.04) 0%,rgba(255,80,70,0) 25%)}
:root[data-theme="dark"][data-ui="crimson"] .slide>.pill{background:#2e0e0e;box-shadow:none}
:root[data-theme="dark"][data-ui="crimson"] .tb.on,:root[data-theme="dark"][data-ui="crimson"] .btn.on{color:#ff8a80}
/* Hairline borders on high-density screens (one device pixel), a touch brighter so they still read */
@media (min-resolution:2dppx){
  :root{--bw:.5px}
  :root[data-theme="dark"]{--bd:#2a2e37; --bd2:#343944}
  :root[data-theme="light"]{--bd:#c9ced7; --bd2:#bfc5cf}
}
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--txt);overflow:hidden;
  font:400 12.5px/1.3 "Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;transition:background .3s}
button{font:inherit;color:inherit}
svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
svg.i.s{width:14px;height:14px}
:root[data-theme="light"] svg.i{stroke-width:1.3}

.app{height:100vh;height:100dvh;padding:var(--gap);display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;gap:var(--gap)}
.panel{background:var(--panel);border:var(--bw) solid var(--bd);border-radius:var(--r);transition:background .3s,border-color .3s}
.mid{display:flex;gap:var(--gap);min-height:0}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Buttons + the sliding hover highlight \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.slide{position:relative}
.slide>.hl,.slide>.pill{position:absolute;left:0;top:0;width:0;height:0;border-radius:5px;pointer-events:none;z-index:0;opacity:0;will-change:transform,width,height,opacity}
.slide>.hl{background:var(--hl)}                                   /* hover: soft fill, never a border */
.slide>.pill{background:var(--pill);box-shadow:inset 0 0 0 1px var(--selb)} /* selected: border */

.top{display:flex;align-items:center;gap:2px;padding:6px 8px;overflow-x:auto;scrollbar-width:none}
.top::-webkit-scrollbar{display:none}
.sp{flex:1;min-width:8px}
.sep{width:1px;height:16px;background:var(--line);margin:0 8px;flex:none}
.btn{position:relative;z-index:1;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 10px;border:0;border-radius:5px;
  background:none;color:var(--mut);cursor:pointer;white-space:nowrap;transition:color .2s linear;-webkit-tap-highlight-color:transparent}
.btn:hover,.btn.on,.btn.act{color:var(--txt)}
.btn.sym{color:var(--txt);font-weight:600;letter-spacing:.01em}
.btn.ic{width:30px;padding:0;justify-content:center}
.btn:focus-visible,.tb:focus-visible,.mi:focus-visible{outline:1px solid var(--acc);outline-offset:-1px}
button:focus:not(:focus-visible){outline:none}
.seg{display:flex}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Left tools / right rail \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.tools,.rail{width:44px;flex:none;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;z-index:6}
.tb{position:relative;z-index:1;width:34px;height:34px;display:grid;place-items:center;border:0;border-radius:5px;background:none;color:var(--mut);cursor:pointer;transition:color .2s linear;-webkit-tap-highlight-color:transparent}
.tb:hover,.tb.on{color:var(--txt)}
.tb[data-tip]::after{content:attr(data-tip);position:absolute;left:calc(100% + 10px);top:50%;transform:translate(-4px,-50%) scale(.94);transform-origin:0 50%;
  background:var(--tipbg);color:var(--txt);border:var(--bw) solid var(--tipbd);box-shadow:var(--tipsh);-webkit-backdrop-filter:blur(10px) saturate(1.3);backdrop-filter:blur(10px) saturate(1.3);
  padding:5px 9px;border-radius:5px;font-size:11.5px;font-weight:500;white-space:nowrap;opacity:0;pointer-events:none;
  transition:opacity .1s linear,transform .14s var(--pop);z-index:30}
.tb[data-tip]::before{content:"";position:absolute;left:calc(100% + 6.5px);top:50%;width:7px;height:7px;margin-top:-3.5px;background:var(--tipbg);
  border:var(--bw) solid var(--tipbd);border-top:0;border-right:0;border-radius:0 0 0 1.5px;transform:rotate(45deg) scale(.4);opacity:0;pointer-events:none;
  transition:opacity .1s linear,transform .14s var(--pop);z-index:31}
.tb:hover::after{opacity:1;transform:translate(0,-50%);transition-delay:.4s}
.tb:hover::before{opacity:1;transform:rotate(45deg);transition-delay:.4s}
.rail .tb[data-tip]::after{left:auto;right:calc(100% + 10px);transform:translate(4px,-50%) scale(.94);transform-origin:100% 50%}
.rail .tb[data-tip]::before{left:auto;right:calc(100% + 6.5px);border:var(--bw) solid var(--tipbd);border-bottom:0;border-left:0;border-radius:0 1.5px 0 0}
.rail .tb:hover::after{transform:translate(0,-50%)}
.tline{width:18px;height:1px;background:var(--line);margin:5px 0;flex:none}
.tools .grow{flex:1}
#eyeBtn .slash{opacity:0}#eyeBtn.off .slash{opacity:1}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Chart \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.chart{position:relative;flex:1;min-width:0;overflow:hidden}
#cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}
.legend{position:absolute;left:14px;top:12px;pointer-events:none;display:flex;flex-direction:column;gap:5px;max-width:calc(100% - 100px);z-index:2}
.l1{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
.l1 b{font-weight:600;font-size:13.5px}
.l1 .tf{color:var(--mut)}
.l1 span.v{color:var(--mut)}
.l1 span.v em{font-style:normal;margin-left:3px}
.up{color:var(--up)}.dn{color:var(--dn)}
.l2{display:flex;flex-direction:column;align-items:flex-start;gap:1px;margin-left:-7px}   /* one indicator per line, scripts stack below */
/* Collapsible indicator list */
.l2w{display:grid;grid-template-rows:1fr;opacity:1;transition:grid-template-rows .38s var(--ease2),opacity .22s linear}
.l2w>.l2{min-height:0;overflow:hidden;padding-right:2px}
.legend.lgc .l2w{grid-template-rows:0fr;opacity:0;pointer-events:none}
.lgt{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;height:20px;margin:-2px 0 0 -7px;padding:0 7px 0 4px;border:0;border-radius:4px;background:none;
  color:var(--mut);font:inherit;font-size:11px;cursor:pointer;pointer-events:auto;transition:background .15s,color .15s}
.lgt:hover{background:var(--hl);color:var(--txt)}
.lgt[hidden]{display:none}
.lgt svg{transform:rotate(180deg);transition:transform .32s var(--ease2)}
.legend.lgc .lgt{margin-top:0;background:var(--pill);box-shadow:inset 0 0 0 var(--bw) var(--bd)}
.legend.lgc .lgt svg{transform:none}
.lgt span{display:none}.legend.lgc .lgt span{display:inline}
.chip{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 3px 0 7px;border-radius:4px;color:var(--mut);font-size:11.5px;pointer-events:auto;transition:background .2s,color .2s}
.chip:hover,.chip.hov,.chip.sel{background:var(--hl);color:var(--txt)}
.chip .cv em{font-style:normal}.chip .cv em+em{margin-left:7px}
.chip.isc .cn{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chip i{width:6px;height:6px;border-radius:50%;flex:none}
.chip .cn{cursor:pointer}.chip .cv{color:var(--txt)}
.chip.off i,.chip.off .cn,.chip.off .cv{opacity:.4}
.chip .ca{display:inline-flex;align-items:center;max-width:0;overflow:hidden;opacity:0;transition:max-width .32s var(--ease2),opacity .2s}
.chip:hover .ca,.chip.hov .ca,.chip.sel .ca{max-width:80px;opacity:1}
.cb{width:20px;height:20px;padding:0;border:0;border-radius:4px;background:none;color:var(--mut);display:grid;place-items:center;cursor:pointer;flex:none;transition:background .15s,color .15s}
.cb:hover{background:var(--hl);color:var(--txt)}.cb.del:hover{color:var(--dn)}
@media (hover:none){.chip .ca{max-width:80px;opacity:1}}
.jump{position:absolute;right:76px;bottom:34px;width:30px;height:30px;border-radius:50%;border:var(--bw) solid var(--bd2);background:var(--panel2);color:var(--mut);
  display:grid;place-items:center;cursor:pointer;opacity:0;transform:translateY(6px) scale(.9);pointer-events:none;transition:opacity .18s,transform .22s var(--ease),color .1s}
.jump.show{opacity:1;transform:none;pointer-events:auto}.jump:hover{color:var(--txt)}
.toast{position:absolute;left:50%;bottom:44px;transform:translate(-50%,8px);background:var(--lbl);color:var(--lbltx);padding:6px 12px;border-radius:5px;font-size:11.5px;opacity:0;pointer-events:none;transition:opacity .16s,transform .22s var(--ease)}
.toast.show{opacity:1;transform:translate(-50%,0)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Right drawer \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.drawer{flex:none;width:0;margin-left:calc(var(--gap) * -1);overflow:hidden;transition:width .4s var(--ease2),margin .4s var(--ease2)}
.drawer.open{width:var(--dw,340px);margin-left:0}
.drawer.resizing{transition:none}
.dwin{position:relative;width:var(--dw,340px);height:100%;display:flex;flex-direction:column;overflow:hidden}
.grip{position:absolute;left:0;top:0;bottom:0;width:10px;cursor:ew-resize;z-index:8;touch-action:none}
.grip::after{content:"";position:absolute;left:3px;top:50%;width:3px;height:36px;margin-top:-18px;border-radius:2px;background:var(--dim);opacity:0;transform:scaleY(.6);transition:opacity .2s,transform .3s var(--ease2),background .2s}
.grip:hover::after,.drawer.resizing .grip::after{opacity:1;transform:none}
.drawer.resizing .grip::after{background:var(--acc)}
body.rz{user-select:none;-webkit-user-select:none;cursor:ew-resize}
.dp{display:none;flex-direction:column;min-height:0;flex:1}
.dp.show{display:flex}
.dh{display:flex;align-items:center;justify-content:space-between;padding:14px 14px 8px;color:var(--txt);font-weight:500}
.dh small{color:var(--dim);font-weight:400;font-size:11.5px}
.rows{position:relative;padding:2px 6px 8px;overflow:auto;flex:1}
.row{position:relative;z-index:1;display:grid;grid-template-columns:1fr auto 62px;gap:8px;align-items:center;padding:8px 8px;border-radius:5px;cursor:pointer}
.row .n{color:var(--txt);font-weight:500}
.row .n small{display:block;color:var(--dim);font-weight:400;font-size:11px;margin-top:1px}
.row .p{text-align:right;color:var(--txt);transition:color .3s}
.row .c{text-align:right;font-size:12px}
.row.cur .n::before{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:var(--acc);margin-right:7px;vertical-align:middle}
.kv{position:relative;z-index:1;display:flex;justify-content:space-between;padding:9px 10px;border-radius:5px;color:var(--mut)}
.kv b{font-weight:400;color:var(--txt)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Bottom \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bot{display:flex;align-items:center;gap:2px;padding:4px 8px;overflow-x:auto;scrollbar-width:none}
.bot::-webkit-scrollbar{display:none}
.bot .btn{height:26px;padding:0 9px;font-size:12px}
.clock{color:var(--mut);font-size:12px;padding:0 6px;white-space:nowrap}
/* Live toggle + bar countdown */
#liveBtn{transition:color .2s linear,background .25s,box-shadow .25s}
#liveBtn.on{color:var(--up);background:var(--pill);box-shadow:inset 0 0 0 1px var(--selb)}
#liveBtn.on svg{animation:livePulse 1.6s ease-in-out infinite}
@keyframes livePulse{0%,100%{opacity:1}50%{opacity:.45}}
.bart{display:none;align-items:center;gap:7px;height:22px;padding:0 9px;margin-right:4px;border-radius:4px;background:var(--pill);border:var(--bw) solid var(--bd);color:var(--txt);font-size:12px;white-space:nowrap}
.bart.show{display:inline-flex}
.bart i{width:6px;height:6px;border-radius:50%;background:var(--up);animation:livePulse 1.6s ease-in-out infinite}
.bart small{color:var(--mut);font-size:11.5px}
.sib.ai{color:var(--acc)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Profile \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.avb{padding:0 4px}
.av{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;overflow:hidden;color:#fff;font-size:10.5px;font-weight:600;letter-spacing:.02em;
  background:linear-gradient(135deg,var(--acc),#b393ff);background-size:cover;background-position:center;box-shadow:0 0 0 var(--bw) var(--bd2)}
.av.ph{color:transparent}
.av.lg{width:40px;height:40px;font-size:14.5px}
.av.xl{width:56px;height:56px;font-size:19px}
.menu.prof{min-width:244px}
.phd{display:flex;align-items:center;gap:11px;padding:8px 10px 10px;margin:0 -5px 5px;padding-left:15px;border-bottom:var(--bw) solid var(--bd)}
.pnm{min-width:0;display:flex;flex-direction:column;gap:2px}
.pnm b{font-weight:600;color:var(--txt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pnm small{color:var(--mut);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msep{height:var(--bw);background:var(--bd);margin:5px 4px}
.mi .kb{margin-left:auto}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Toggle switch / segmented / colour picker \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.tgl{position:relative;width:30px;height:18px;padding:0;border:0;border-radius:9px;background:var(--line2);flex:none;cursor:pointer;transition:background .2s}
.tgl::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .28s var(--ease2)}
.tgl.on,:root[data-theme="dark"] #themeBtn .tgl{background:var(--acc)}
.tgl.on::after,:root[data-theme="dark"] #themeBtn .tgl::after{transform:translateX(12px)}
#themeBtn .tgl{margin-left:auto}
.sseg{display:flex;gap:2px;padding:2px;border-radius:5px;background:var(--pill)}
.sseg button{height:24px;padding:0 9px;border:0;border-radius:4px;background:none;color:var(--mut);font:inherit;font-size:11.5px;cursor:pointer;transition:background .15s,color .15s,box-shadow .15s}
.sseg button:hover{color:var(--txt)}
.sseg button.on{background:var(--hl);color:var(--txt);box-shadow:inset 0 0 0 1px var(--selb)}
.cpw{display:flex;align-items:center;gap:2px}
.cpk{position:relative;display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 9px 0 4px;border-radius:5px;background:var(--pill);color:var(--mut);cursor:pointer;
  font:11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;transition:background .15s,color .15s}
.cpk:hover{background:var(--hl);color:var(--txt)}
.cpk input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0}
.cps{width:20px;height:20px;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.4)}
.kb{display:inline-block;padding:2px 6px;border-radius:3px;background:var(--pill);box-shadow:inset 0 -1px 0 var(--line2);color:var(--txt);font-size:11px;white-space:nowrap}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Chart settings window (drag by its header, resize from the corner) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.setw{position:fixed;z-index:58;left:0;top:0;width:min(1100px,calc(100vw - 32px));height:min(740px,calc(100vh - 32px));min-width:340px;min-height:360px;max-width:calc(100vw - 8px);max-height:calc(100vh - 8px);
  display:flex;flex-direction:column;overflow:hidden;resize:both;container-type:inline-size;background:var(--panel2);border:var(--bw) solid var(--bd2);border-radius:7px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(8px) scale(.985);pointer-events:none;visibility:hidden;
  transition:opacity .16s linear,transform .22s var(--ease),visibility 0s .22s}
.setw.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .18s linear,transform .4s var(--ease2),visibility 0s}
.swh{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-bottom:var(--bw) solid var(--bd);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}
.swh b{color:var(--txt);font-weight:600;font-size:15px;letter-spacing:-.005em}
.swic{width:32px;height:32px;display:grid;place-items:center;border-radius:5px;border:var(--bw) solid var(--bd2);background:var(--pill);color:var(--mut)}
.swgrip{color:var(--dim);opacity:.7}
.setw.drag{user-select:none}.setw.drag .swh{cursor:grabbing}
.swx{width:30px;height:30px;border-radius:5px}
.swside{width:330px;flex:none;min-height:0;display:flex;flex-direction:column;gap:14px;padding:12px 12px 14px;border-right:var(--bw) solid var(--bd);overflow:auto;scrollbar-width:none}
.swside::-webkit-scrollbar{display:none}
.swtabs{position:relative;display:flex;flex-direction:column;gap:2px;flex:none}
.swtabs::-webkit-scrollbar{display:none}
.swtabs .btn{flex:none;width:100%;justify-content:flex-start;height:34px;padding:0 12px 0 5px;gap:10px;font-size:12.5px;border-radius:6px}
.swtabs .slide>.hl,.swtabs>.hl,.swtabs>.pill{border-radius:6px}
.tic{width:28px;height:28px;display:grid;place-items:center;border-radius:4px;transition:background .25s,color .25s}
.swtabs .btn.on .tic{background:var(--txt);color:var(--panel2)}
.swmain{flex:1;min-height:0;display:flex}
.swb{flex:1;min-width:0;overflow:auto;padding:16px 18px 18px;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.swgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px;align-items:start}
.card{border:var(--bw) solid var(--bd2);border-radius:7px;padding:12px 16px 8px;background:color-mix(in srgb,var(--pill) 40%,transparent)}
.card.wide{grid-column:1 / -1;border:0;background:none;padding:0 2px 2px}
.card h5{display:flex;align-items:center;gap:10px;margin:2px 0 6px;font-size:10.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.card h5::after{content:"";flex:1;height:var(--bw);background:var(--bd)}
.sr{display:flex;align-items:center;gap:10px;min-height:40px;color:var(--txt)}
.sr>.sl{flex:1;min-width:0;color:var(--txt)}
.sr .sl small{display:block;color:var(--dim);font-size:11px;margin-top:1px}
.inf{width:18px;height:18px;display:grid;place-items:center;border-radius:50%;background:var(--pill);color:var(--mut);font-size:10.5px;font-style:italic;font-family:Georgia,serif;cursor:help;flex:none}
.inf:hover{background:var(--hl);color:var(--txt)}
.ck{width:20px;height:20px;padding:0;display:grid;place-items:center;flex:none;border-radius:3px;border:var(--bw) solid var(--line2);background:var(--pill);color:var(--panel2);cursor:pointer;transition:background .18s,border-color .18s}
.ck svg{width:13px;height:13px;stroke-width:2;opacity:0;transform:scale(.5);transition:opacity .15s,transform .25s var(--ease2)}
.ck.on{background:var(--txt);border-color:var(--txt)}
.ck.on svg{opacity:1;transform:none}
.csw{position:relative;display:block;width:32px;height:32px;padding:4px;flex:none;border-radius:5px;background:var(--pill);border:var(--bw) solid var(--bd2);cursor:pointer;transition:opacity .2s,border-color .15s}
.csw:hover{border-color:var(--line2)}
.csw i{display:block;width:100%;height:100%;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.25)}
.csw input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0}
.csw.off{opacity:.4}
.sselw{position:relative;display:inline-flex;align-items:center}
.sselw select{appearance:none;-webkit-appearance:none;height:34px;min-width:150px;padding:0 34px 0 12px;border-radius:5px;border:var(--bw) solid var(--bd2);background:var(--pill);color:var(--txt);font:inherit;cursor:pointer;outline:0;transition:border-color .15s}
.sselw select:hover,.sselw select:focus-visible{border-color:var(--line2)}
.sselw svg{position:absolute;right:10px;pointer-events:none;color:var(--mut)}
:root[data-theme="dark"] .sselw select{color-scheme:dark}
.card .stp input{width:44px}
.swpv{flex:1;min-height:340px;display:flex;flex-direction:column;gap:9px;padding-top:12px;border-top:var(--bw) solid var(--bd)}
.pvh{font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--mut)}
.pvbox{flex:1;min-height:270px;display:flex;flex-direction:column;border:var(--bw) solid var(--bd2);border-radius:7px;overflow:hidden}
.pvtop{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-bottom:var(--bw) solid var(--bd);color:var(--mut);font-size:11.5px}
.pvtop b{color:var(--txt);font-weight:600;font-size:11.5px}
#pvCv{flex:1;min-height:0;width:100%;display:block;cursor:crosshair;touch-action:none}
.pvnote{margin:0;color:var(--dim);font-size:11.5px}
.swf{display:flex;align-items:center;gap:12px;padding:10px 14px;border-top:var(--bw) solid var(--bd);flex:none}
.swst{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;color:var(--mut);font-size:11.5px}
.swst i{width:5px;height:5px;border-radius:50%;background:var(--up)}
.tplw{position:relative}
.tplb{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 10px 0 14px;border-radius:5px;border:var(--bw) solid var(--bd2);background:var(--pill);color:var(--txt);font:inherit;cursor:pointer;transition:background .15s}
.tplb:hover,.tplb.act{background:var(--hl)}
.tplb svg{color:var(--mut);transform:rotate(180deg);transition:transform .3s var(--ease2)}
.tplb.act svg{transform:none}
.tplm{position:absolute;z-index:30;left:0;bottom:calc(100% + 8px);min-width:230px;padding:5px;background:var(--panel2);border:var(--bw) solid var(--bd2);border-radius:7px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(6px) scale(.98);transform-origin:bottom left;pointer-events:none;visibility:hidden;transition:opacity .16s linear,transform .2s var(--ease),visibility 0s .2s}
.tplm.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .18s linear,transform .34s var(--ease2),visibility 0s}
.tplm{min-width:286px}
.tsc{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 4px 8px 10px;margin:0 -5px 4px;border-bottom:var(--bw) solid var(--bd)}
.tsc>span{font-size:11.5px;color:var(--mut);white-space:nowrap}
.tsc .sseg button{height:24px;padding:0 9px;white-space:nowrap}
.tplm .mh small{font-weight:500;letter-spacing:0;text-transform:none;color:var(--dim)}
.tplm .mh{padding:6px 10px 4px;font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
.tplm .mi i{width:14px;height:14px;border-radius:4px;flex:none;box-shadow:inset 0 0 0 1px rgba(128,128,128,.3)}
.donebtn{margin-left:auto;height:36px;padding:0 20px;border:0;border-radius:5px;background:var(--txt);color:var(--panel2);font:inherit;font-weight:600;cursor:pointer;transition:opacity .15s,transform .15s var(--ease)}
.donebtn:hover{opacity:.9}.donebtn:active{transform:scale(.97)}
@container (max-width:820px){ .swside{width:250px} .swpv{min-height:260px} .pvbox{min-height:200px} }
@container (max-width:640px){ .swpv{display:none} }
@container (max-width:560px){ .swside{width:56px;padding:10px 7px} .swtabs .btn span:not(.tic){display:none} .swtabs .btn{padding:0 5px} .swst{display:none} .swb{padding:12px} }
.acc{display:flex;align-items:center;gap:14px;padding:4px 0 8px}
.accb{display:flex;gap:6px;flex-wrap:wrap}.accb .pbtn{flex:none;padding:0 12px}
.sfld{display:flex;flex-direction:column;gap:5px;padding:5px 0;color:var(--mut)}
.sfld input{height:34px;padding:0 10px;border:var(--bw) solid var(--bd2);outline:0;border-radius:5px;background:var(--pill);color:var(--txt);font:inherit;transition:border-color .2s}
.sfld input:focus{border-color:var(--line2)}
/* Status-line options */
.legend.nottl .l1>b,.legend.nottl .l1>.tf{display:none}
.legend.nochg .l1 .chg{display:none}
.legend.noititle .chip .cn{display:none}
.legend.noival .chip .cv{display:none}
.legend.lbg .l1{align-self:flex-start;margin-left:-8px;padding:3px 8px;border-radius:4px;background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.legend.lbg .chip:not(:hover):not(.hov):not(.sel){background:var(--glass)}
.kr{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 4px;color:var(--mut)}
.legend.noohlc .l1 .v:not(.chg){display:none}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Dropdowns \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.menu{position:fixed;z-index:60;min-width:210px;background:var(--panel2);border:var(--bw) solid var(--bd2);border-radius:7px;padding:5px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(-6px) scale(.97);transform-origin:top left;pointer-events:none;visibility:hidden;
  transition:opacity .16s linear,transform .2s var(--ease),visibility 0s .2s}
.menu.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .18s linear,transform .34s var(--ease2),visibility 0s}
.menu .items{position:relative}
.mi{position:relative;z-index:1;display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:5px;color:var(--mut);cursor:pointer;transition:color .2s linear;white-space:nowrap}
.mi:hover{color:var(--txt)}
.mi .chk{margin-left:auto;opacity:0;color:var(--acc)}
.mi.on .chk{opacity:1}
.mi.on{color:var(--txt)}
.menu.sy{width:520px;max-width:calc(100vw - 16px)}
.sin{display:flex;align-items:center;gap:8px;padding:6px 10px 8px;border-bottom:1px solid var(--line);margin:0 -5px 5px;padding-left:15px;color:var(--mut)}
.sin input{flex:1;background:none;border:0;outline:0;color:var(--txt);font:inherit;min-width:0}
.sin input::placeholder{color:var(--dim)}
.sl{position:relative;max-height:320px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.sl .mi{padding:7px 10px}
.sl .mi .a{color:var(--txt);font-weight:500;min-width:74px}
.sl .mi .b{color:var(--mut);font-size:11.5px;overflow:hidden;text-overflow:ellipsis}
.sl .mi .x{margin-left:auto;color:var(--dim);font-size:11px}
.empty{padding:16px;text-align:center;color:var(--dim)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Symbol search (bigger, live) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.sy .sl{max-height:min(440px,62vh)}
.stabs{display:flex;gap:2px;padding:0 10px 6px;margin:0 -5px 5px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.stabs::-webkit-scrollbar{display:none}
.stabs .btn{height:26px;padding:0 11px;font-size:12px}
.sy .mi{gap:12px;padding:9px 10px}
.sy .mi .a{min-width:74px}
/* Symbol logo slot \u2014 dummy colour + initials until real logos are added (sym.logo = image url) */
.slogo{width:22px;height:22px;flex:none;display:grid;place-items:center;border-radius:50%;background:var(--lc,#5b8def) center/cover no-repeat;
  color:#fff;font-size:8.5px;font-weight:700;letter-spacing:.02em;line-height:1;box-shadow:inset 0 0 0 var(--bw) rgba(255,255,255,.14);text-shadow:0 1px 1px rgba(0,0,0,.25)}
.slogo.img{color:transparent;text-shadow:none}
.btn.sym .slogo{width:20px;height:20px;font-size:8px}
.sy .mi .b{flex:1;min-width:0}
.sy .mi .x{margin-left:0;min-width:96px;text-align:right}
.sy .mi .pr{min-width:84px;text-align:right;color:var(--txt)}
.sy .mi .ch{min-width:56px;text-align:right;font-size:12px}
#tfMenu{min-width:190px}
#tfMenu .a{color:var(--txt);font-weight:500;min-width:34px}
#tfMenu .b{color:var(--mut);font-size:11.5px}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Script + positions panels \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.scr{display:flex;flex-direction:column;gap:8px;padding:2px 10px 10px;flex:1;min-height:0;overflow:auto}
.tpls{display:flex;gap:4px;flex-wrap:wrap}
.tpls .btn{height:24px;padding:0 9px;font-size:11.5px;background:var(--pill)}
.scr textarea{flex:1;min-height:150px;resize:none;border:0;outline:0;border-radius:5px;background:var(--pill);color:var(--txt);font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;padding:10px;tab-size:2;white-space:pre;overflow:auto;transition:box-shadow .2s}
.scr textarea:focus{box-shadow:none}
.scrbar{display:flex;gap:6px}
.scrmsg{min-height:16px;font-size:11.5px;color:var(--mut)}.scrmsg.err{color:var(--dn)}.scrmsg.ok{color:var(--up)}

/* Code editor: a highlighted <pre> sits under a transparent textarea \u2014 same background as before, coloured text */
.ed{position:relative;flex:1;min-height:150px;border-radius:5px;background:var(--pill);overflow:hidden;transition:box-shadow .2s}
.ed pre,.ed textarea{position:absolute;inset:0;margin:0;padding:10px 10px 10px 48px;border:0;font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2;white-space:pre;letter-spacing:normal;word-spacing:normal}
.ed pre{pointer-events:none;color:var(--txt);overflow:hidden}
.ed textarea{resize:none;outline:0;min-height:0;border-radius:0;background:transparent;color:transparent;-webkit-text-fill-color:transparent;caret-color:var(--txt);overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.ed textarea:focus{box-shadow:none}
.ed textarea::selection{background:var(--sx-sel)}
.ed .tc{color:var(--sx-c)}.ed .ts{color:var(--sx-s)}.ed .tn{color:var(--sx-n)}.ed .tk{color:var(--sx-k)}.ed .tl{color:var(--sx-l)}
.ed .tv{color:var(--sx-v)}.ed .tf{color:var(--sx-f)}.ed .to{color:var(--sx-o)}.ed .tx{color:var(--sx-x)}

/* Line numbers + caret status */
.ed .gut{position:absolute;left:0;top:0;bottom:0;width:38px;pointer-events:none;border-right:var(--bw) solid var(--bd);
  background:linear-gradient(var(--pill),var(--pill)),linear-gradient(var(--pill),var(--pill)),var(--panel);z-index:1}
#edGut{position:absolute;inset:0;margin:0;padding:10px 10px 10px 48px;font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2;white-space:pre;
  letter-spacing:normal;word-spacing:normal;color:transparent;overflow:hidden;pointer-events:none;z-index:2;scrollbar-width:thin;scrollbar-gutter:stable}
#edGut>div{position:relative}
#edGut>div::before{content:attr(data-n);position:absolute;left:-48px;top:0;width:38px;padding-right:8px;box-sizing:border-box;text-align:right;color:var(--dim);transition:color .15s}
#edGut>div.cl::before{color:var(--txt)}
.ed pre,.ed textarea{scrollbar-gutter:stable}
.ed pre{scrollbar-width:thin}
.ed.wrap pre,.ed.wrap textarea,.ed.wrap #edGut{white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal}
.edw{height:18px;padding:0 6px;border:0;border-radius:4px;background:none;color:var(--dim);font:inherit;font-size:11px;cursor:pointer;transition:background .15s,color .15s}
.edw:hover{background:var(--hl);color:var(--txt)}
.edw.on{color:var(--acc)}
.edst{display:flex;justify-content:space-between;gap:12px;padding:0 2px;color:var(--dim);font-size:11px;font-variant-numeric:tabular-nums}
.edst b{font-weight:500;color:var(--mut)}

/* Script header actions (dock / hide) */
.dh.sdh{justify-content:flex-start;gap:8px}
.dtl{display:flex;align-items:center;gap:8px}
.dtl svg{display:none}
.dha{display:flex;gap:2px;margin-left:auto}
.dhb{width:26px;height:26px;padding:0;display:grid;place-items:center;border:0;border-radius:4px;background:none;color:var(--mut);cursor:pointer;transition:background .15s,color .15s}
.dhb:hover{background:var(--hl);color:var(--txt)}
#scrHide{display:none}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Bottom dock: the script editor laid out under the chart \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bdock{position:relative;height:0;margin-top:calc(var(--gap) * -1);overflow:hidden;container-type:inline-size;
  transition:height .42s var(--ease2),margin .42s var(--ease2),border-color .3s,background .3s}
.bdock:not(.open){border-color:transparent}
.bdock.open{height:var(--bh,280px);margin-top:0}
.bdock.open.settled{overflow:visible}
.bdock.resizing{transition:none}
.bdin{height:100%;display:flex;min-height:0}
.bgrip{position:absolute;left:0;right:0;top:-5px;height:11px;cursor:ns-resize;z-index:9;touch-action:none}
.bgrip::after{content:"";position:absolute;left:50%;top:4px;width:44px;height:3px;margin-left:-22px;border-radius:2px;background:var(--dim);opacity:0;transform:scaleX(.6);transition:opacity .2s,transform .3s var(--ease2),background .2s}
.bgrip:hover::after,.bdock.resizing .bgrip::after{opacity:1;transform:none}
.bdock.resizing .bgrip::after{background:var(--acc)}
body.rzv{user-select:none;-webkit-user-select:none;cursor:ns-resize}
.dp.dk,.dp.dk.show{display:flex;flex-direction:column;flex:1;min-width:0;height:100%}
.dp.dk .dh{padding:8px 8px 8px 14px;border-bottom:var(--bw) solid var(--bd);flex:none}
.dp.dk .dtl svg{display:block;color:var(--acc)}
.dp.dk #scrCount{padding:2px 8px;border-radius:4px;background:var(--pill)}
.dp.dk #scrCount:empty{display:none}
.dp.dk #scrHide{display:grid}
.dp.dk .scr{display:none}                      /* its parts move into .bwrap */
.bwrap{flex:1;min-height:0;min-width:0;display:flex}
.bmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;padding:10px 10px 8px}
.bmain .ed{flex:1;min-height:0}
.bside{width:300px;flex:none;min-height:0;display:flex;flex-direction:column;gap:8px;padding:10px 10px 10px 12px;border-left:var(--bw) solid var(--bd)}
.bside .sfbar{padding:0;z-index:20}
.bside .sfmenu{left:0;right:0;top:auto;bottom:calc(100% + 6px);transform-origin:bottom center}
.bside .sfmenu:not(.open){transform:translateY(6px) scale(.98)}
.bside #scrList{flex:1;min-height:0;overflow:auto}
@container (max-width:640px){
  .bwrap{flex-direction:column;overflow:auto}
  .bmain .ed{flex:none;height:180px}
  .bside{width:auto;border-left:0;border-top:var(--bw) solid var(--bd)}
  .bside .sfmenu{top:calc(100% + 4px);bottom:auto}
}

/* Saved-script picker */
.sfbar{position:relative;z-index:5;display:flex;gap:4px;padding:0 10px 8px}
.sfbtn{flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:30px;padding:0 8px 0 10px;border:var(--bw) solid var(--bd);border-radius:5px;background:var(--pill);color:var(--txt);cursor:pointer;transition:background .15s}
.sfbtn:hover,.sfbtn.act{background:var(--hl)}
.sfbtn>span{flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.sfbtn>svg:first-child{color:var(--mut)}
.sfbtn .chv{color:var(--mut);transition:transform .32s var(--ease2)}
.sfbtn.act .chv{transform:rotate(180deg)}
.sib{width:30px;height:30px;flex:none;display:grid;place-items:center;padding:0;border:var(--bw) solid var(--bd);border-radius:5px;background:var(--pill);color:var(--mut);cursor:pointer;transition:background .15s,color .15s}
.sib:hover{background:var(--hl);color:var(--txt)}
.sfmenu{position:absolute;left:10px;right:10px;top:calc(100% - 2px);padding:4px;background:var(--panel2);border:var(--bw) solid var(--bd2);border-radius:6px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(-6px) scale(.98);transform-origin:top center;pointer-events:none;visibility:hidden;
  transition:opacity .16s linear,transform .2s var(--ease),visibility 0s .2s}
.sfmenu.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .18s linear,transform .34s var(--ease2),visibility 0s}
.sfs{display:flex;align-items:center;gap:8px;padding:4px 10px 7px;margin:0 -4px 4px;border-bottom:var(--bw) solid var(--bd);color:var(--mut)}
.sfs input{flex:1;min-width:0;height:22px;background:none;border:0;outline:0;color:var(--txt);font:inherit}
.sfs input::placeholder{color:var(--dim)}
.sfl{position:relative;max-height:228px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.sfi{position:relative;z-index:1;display:flex;align-items:center;gap:8px;height:32px;padding:0 4px 0 8px;border-radius:5px;color:var(--mut);cursor:pointer;transition:color .2s linear}
.sfi:hover,.sfi.on{color:var(--txt)}
.sfi.on .sfn{font-weight:500}
.sfn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sfi .fic{transition:color .2s}
.sfi.live .fic,#sfBtn.live>svg:first-child{color:var(--up)}   /* file already on the chart */
.sfa{display:flex;gap:1px;opacity:0;transition:opacity .15s}
.sfi:hover .sfa,.sfi.ren .sfa,.sfi.cdel .sfa{opacity:1}
.sfi.cdel .cb.del{color:var(--dn);background:color-mix(in srgb,var(--dn) 15%,transparent)}
.sfi input{flex:1;min-width:0;height:24px;padding:0 6px;border:0;outline:0;border-radius:4px;background:var(--pill);box-shadow:inset 0 0 0 1px var(--selb);color:var(--txt);font:inherit}
.sfadd{display:flex;align-items:center;gap:8px;width:100%;height:32px;margin-top:4px;padding:0 8px;border:0;border-top:var(--bw) solid var(--bd);border-radius:0 0 4px 4px;background:none;color:var(--mut);cursor:pointer;transition:color .15s}
.sfadd:hover{color:var(--txt)}
@media (hover:none){.sfa{opacity:1}}

/* Icon buttons in the script bar */
.scrbar .pbtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px}
.pbtn.pri{color:var(--acc)}
.pbtn.pend::after{content:"";width:5px;height:5px;border-radius:50%;background:currentColor;flex:none}
.dwin{container-type:inline-size}
@container (max-width:262px){ #scrClr span{display:none} #scrClr{flex:0 0 34px} .tpls .btn{padding:0 7px} }

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Smooth typing: new characters fade in, a gliding caret replaces the native one \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
@keyframes tin{from{opacity:0;filter:blur(3px)}to{opacity:1;filter:none}}
@keyframes tinUp{from{opacity:0;filter:blur(2.5px);transform:translateY(.4em)}to{opacity:1;filter:none;transform:none}}
:root{--cw:1px}                                   /* caret width \u2014 hairline on sharp screens */
@media (min-resolution:2dppx){:root{--cw:.75px}}
@keyframes cblink{0%,45%{opacity:1}60%,88%{opacity:0}100%{opacity:1}}
.ed .ti{font-style:normal;animation:tin .22s cubic-bezier(.2,.8,.2,1) both}
.ed textarea{caret-color:transparent}
.ecar{position:absolute;left:0;top:0;width:var(--cw);height:15px;background:var(--txt);
  pointer-events:none;z-index:3;opacity:0;transition:transform .1s cubic-bezier(.2,.8,.2,1),opacity .12s linear}
.ecar.on{opacity:1}
.ecar.on.blink,.smc.on.blink{animation:cblink 1.06s ease-in-out infinite}
input.smx{-webkit-text-fill-color:transparent;caret-color:transparent}
input.smx::placeholder{-webkit-text-fill-color:var(--dim);color:var(--dim)}
.smm{position:absolute;box-sizing:border-box;display:flex;align-items:center;overflow:hidden;white-space:pre;pointer-events:none;border-style:solid;border-color:transparent;background:none;z-index:1}
.smt{display:inline-block;white-space:pre;will-change:transform}
.smt .ti{display:inline-block;font-style:normal;animation:tinUp .22s cubic-bezier(.2,.8,.2,1) both}
.smt b{display:inline-block;width:0}
.smc{position:absolute;left:0;top:50%;width:var(--cw);height:1.2em;margin-top:-.6em;background:var(--txt);
  opacity:0;transition:transform .1s cubic-bezier(.2,.8,.2,1),opacity .12s linear}
.smc.on{opacity:1}
@media (prefers-reduced-motion:reduce){.ed .ti,.smt .ti{animation:none}}

/* Floating tooltip (works inside scrolling lists) */
.tip{position:fixed;left:0;top:0;z-index:95;display:flex;align-items:center;gap:7px;padding:5px 9px;border-radius:5px;
  background:var(--tipbg);color:var(--txt);border:var(--bw) solid var(--tipbd);box-shadow:var(--tipsh);-webkit-backdrop-filter:blur(10px) saturate(1.3);backdrop-filter:blur(10px) saturate(1.3);
  font-size:11.5px;font-weight:500;letter-spacing:.005em;white-space:nowrap;pointer-events:none;
  opacity:0;transform:translateY(4px) scale(.94);transform-origin:var(--ax,50%) 100%;transition:opacity .1s linear,transform .16s var(--pop)}
.tip.dn{transform:translateY(-4px) scale(.94);transform-origin:var(--ax,50%) 0}
.tip.show{opacity:1;transform:none}
.tip::before{content:"";position:absolute;left:var(--ax,50%);bottom:-4.5px;width:7px;height:7px;margin-left:-3.5px;background:var(--tipbg);
  border:var(--bw) solid var(--tipbd);border-top:0;border-left:0;border-radius:0 0 1.5px 0;transform:rotate(45deg)}
.tip.dn::before{bottom:auto;top:-4.5px;transform:rotate(-135deg)}
.tip::after{content:"";position:absolute;left:14%;right:14%;top:-1px;height:1px;border-radius:1px;background:linear-gradient(90deg,transparent,var(--acc),transparent);
  opacity:.75;transform:scaleX(.15);transition:transform .16s var(--ease2)}       /* accent glint along the edge */
.tip.dn::after{top:auto;bottom:-1px}
.tip.show::after{transform:none}
.tip .tm{color:var(--mut);font-weight:400}
.tip .tk{display:inline-flex;gap:3px}
.tip kbd{font:inherit;font-size:10.5px;font-weight:500;line-height:1;padding:3px 5px;border-radius:3px;background:var(--pill);box-shadow:inset 0 0 0 var(--bw) var(--tipbd),inset 0 -1px 0 var(--tipbd);color:var(--txt)}
.pl{display:flex;align-items:center;gap:8px;padding:4px 4px;color:var(--mut)}
.pl i{width:6px;height:6px;border-radius:50%;flex:none}.pl b{margin-left:auto;font-weight:400;color:var(--txt)}
.row.tr .c{display:flex;justify-content:flex-end}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Selected toggles: border only once selected \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
#magBtn,#logBtn{transition:color .2s linear,background .25s,box-shadow .25s}
#magBtn.on,#logBtn.on{background:var(--pill);box-shadow:inset 0 0 0 1px var(--selb)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Dropdown items ease in \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
@keyframes miIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#typeMenu.open .mi,#indMenu.open .mi{animation:miIn .34s var(--ease2) both}
#typeMenu.open .mi:nth-child(2),#indMenu.open .mi:nth-child(2){animation-delay:.025s}
#typeMenu.open .mi:nth-child(3),#indMenu.open .mi:nth-child(3){animation-delay:.05s}
#typeMenu.open .mi:nth-child(4),#indMenu.open .mi:nth-child(4){animation-delay:.075s}
#typeMenu.open .mi:nth-child(5),#indMenu.open .mi:nth-child(5){animation-delay:.1s}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Indicator settings popover \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.pop{position:fixed;z-index:70;width:244px;padding:10px 10px 8px;background:var(--panel2);border:var(--bw) solid var(--bd2);border-radius:7px;box-shadow:var(--shadow);
  opacity:0;transform:translateY(-6px) scale(.97);transform-origin:top left;pointer-events:none;visibility:hidden;
  transition:opacity .16s linear,transform .2s var(--ease),visibility 0s .2s}
.pop.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .18s linear,transform .34s var(--ease2),visibility 0s}
.pop h4{margin:2px 4px 8px;font-size:12.5px;font-weight:600;color:var(--txt)}
.pf{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 4px;color:var(--mut)}
.sw{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end;max-width:136px}
.sw button{width:16px;height:16px;padding:0;border:0;border-radius:50%;cursor:pointer;transition:transform .2s var(--ease2),box-shadow .2s}
.sw button:hover{transform:scale(1.18)}
.sw button.on{box-shadow:0 0 0 2px var(--panel2),0 0 0 3.5px var(--txt)}
.stp{display:flex;align-items:center;background:var(--pill);border-radius:5px;overflow:hidden;transition:box-shadow .2s}
.stp button{width:26px;height:28px;border:0;background:none;color:var(--mut);cursor:pointer;font-size:15px;line-height:1;transition:background .15s,color .15s}
.stp button:hover{background:var(--hl);color:var(--txt)}
.stp input{width:50px;height:28px;border:0;outline:0;background:none;color:var(--txt);font:inherit;text-align:center;-moz-appearance:textfield}
.stp input::-webkit-outer-spin-button,.stp input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.stp:focus-within{box-shadow:inset 0 0 0 1px var(--selb)}
.pfoot{display:flex;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)}
.pbtn{flex:1;height:28px;border:0;border-radius:5px;background:var(--pill);color:var(--txt);cursor:pointer;transition:background .15s,color .15s}
.pbtn:hover{background:var(--hl)}.pbtn.dng:hover{color:var(--dn)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Price alerts \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.abtn{position:relative}
.abadge{position:absolute;top:0;right:0;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:var(--acc);color:#fff;font-size:9px;font-weight:600;line-height:14px;text-align:center;
  transform:scale(0);transition:transform .3s var(--pop);pointer-events:none}
.abadge.show{transform:scale(1)}
.abtn.ring svg{animation:aring 1s ease 2;transform-origin:50% 15%}
@keyframes aring{0%,100%{transform:rotate(0)}15%{transform:rotate(16deg)}30%{transform:rotate(-14deg)}45%{transform:rotate(9deg)}60%{transform:rotate(-6deg)}75%{transform:rotate(3deg)}}
.aadd{position:absolute;left:0;top:0;z-index:3;width:24px;height:22px;padding:0;display:grid;place-items:center;border:var(--bw) solid var(--bd2);border-radius:4px;
  background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--mut);cursor:pointer;opacity:0;pointer-events:none;
  transition:opacity .15s linear,color .15s,background .15s,border-color .15s}
.aadd.show{opacity:1;pointer-events:auto}
.aadd:hover{color:var(--txt);border-color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,var(--panel2))}
.menu.amenu{width:340px;transform-origin:bottom right;padding:5px}
.menu.amenu:not(.open){transform:translateY(6px) scale(.97)}
.amh{display:flex;align-items:center;gap:8px;padding:6px 6px 10px 10px;margin:0 -5px 5px;border-bottom:var(--bw) solid var(--bd);color:var(--mut)}
.amh b{color:var(--txt);font-weight:600}
.amh small{color:var(--dim);font-size:11.5px}
.amh .pbtn{flex:none;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px}
#alertItems{max-height:min(360px,55vh);overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
.arow{gap:10px!important;padding:8px 6px 8px 10px!important;white-space:normal!important}
.arow .adot{width:8px;height:8px;border-radius:50%;flex:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 22%,transparent);background:var(--c)}
.arow .atx{flex:1;min-width:0}
.arow .atx b{display:block;color:var(--txt);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.arow .atx small{display:block;color:var(--mut);font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.arow .atx small i{font-style:normal;color:var(--dim)}
.arow.off .atx,.arow.off .adot{opacity:.45}
.arow .tgl{flex:none}
.aempty{padding:22px 16px;text-align:center;color:var(--dim);line-height:1.6}
.aempty svg{width:26px;height:26px;margin:0 auto 6px;color:var(--mut)}
.pop.apop{width:300px}
.apop h4{display:flex;align-items:center;gap:8px}
.apop h4 i{width:8px;height:8px;border-radius:50%;background:var(--c)}
.apop .pf{min-height:34px}
.apop .ain{width:150px;height:28px;padding:0 9px;border:0;outline:0;border-radius:4px;background:var(--pill);color:var(--txt);font:inherit;transition:box-shadow .2s}
.apop .ain:focus{box-shadow:inset 0 0 0 1px var(--selb)}
.apop .stp input{width:84px}
.apop .sseg button{padding:0 7px}
.anotes{position:absolute;right:88px;top:12px;z-index:4;display:flex;flex-direction:column;gap:8px;pointer-events:none}
.anote{pointer-events:auto;display:flex;align-items:flex-start;gap:10px;width:264px;padding:10px 12px;border-radius:6px;cursor:pointer;
  background:var(--glass);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:var(--bw) solid var(--bd2);border-left:3px solid var(--c);box-shadow:var(--shadow);
  animation:anIn .42s var(--ease2) both}
.anote.out{animation:anOut .28s var(--ease) both}
@keyframes anIn{from{opacity:0;transform:translateX(26px) scale(.97)}to{opacity:1;transform:none}}
@keyframes anOut{to{opacity:0;transform:translateX(26px) scale(.98)}}
.anote .aic{width:28px;height:28px;flex:none;display:grid;place-items:center;border-radius:50%;color:var(--c);background:color-mix(in srgb,var(--c) 18%,transparent)}
.anote .aic svg{animation:aring 1s ease 2;transform-origin:50% 15%}
.anote b{display:block;font-size:12.5px;font-weight:600;color:var(--txt)}
.anote small{display:block;margin-top:2px;color:var(--mut);font-size:11.5px}
.anote .ap{color:var(--c);font-weight:600}
@media (prefers-reduced-motion:reduce){.anote,.anote.out,.anote .aic svg,.abtn.ring svg{animation:none}}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Buy / Sell \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.trade{display:flex;align-items:center;gap:6px;pointer-events:auto;margin:3px 0 2px}
.tbx,.qbox{display:flex;align-items:center;height:44px;padding:3px;border-radius:6px;background:var(--glass);border:var(--bw) solid var(--bd);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:box-shadow .2s,border-color .2s}
.tbx{gap:2px}
.tbtn{position:relative;display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:94px;height:100%;padding:0 12px;border:0;border-radius:5px;cursor:pointer;
  transition:background .22s var(--ease),color .22s var(--ease),transform .16s var(--ease),box-shadow .25s var(--ease)}
.tbtn small{font-size:9.5px;font-weight:600;letter-spacing:.11em;opacity:.78;line-height:1}
.tbtn b{font-size:13px;font-weight:600;line-height:1}
.tbtn.sell{background:var(--sellBg);color:var(--sellT);align-items:flex-start}
.tbtn.buy{background:var(--buyBg);color:var(--buyT);align-items:flex-end}
.tbtn.sell:hover{background:var(--sell);color:#fff;box-shadow:0 6px 18px -8px var(--sell)}
.tbtn.buy:hover{background:var(--buy);color:#fff;box-shadow:0 6px 18px -8px var(--buy)}
.tbtn:active{transform:scale(.97)}
.tbtn:focus-visible{outline:1px solid var(--acc);outline-offset:1px}
.spr{display:grid;place-items:center;min-width:30px;padding:0 3px;color:var(--mut);font-size:10px;font-weight:500;letter-spacing:.02em}
.qb{width:24px;height:100%;padding:0;border:0;border-radius:5px;background:none;color:var(--mut);font-size:15px;line-height:1;cursor:pointer;transition:background .15s,color .15s}
.qb:hover{background:var(--hl);color:var(--txt)}
.qty{width:52px;height:100%;border:0;border-radius:4px;outline:0;background:none;color:var(--txt);font:inherit;font-weight:500;text-align:center;-moz-appearance:textfield;appearance:textfield}
.qty::-webkit-outer-spin-button,.qty::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.qbox:focus-within{box-shadow:inset 0 0 0 1px var(--selb)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Auto-scale reset (shows once the price scale was adjusted) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.autob{position:absolute;right:8px;bottom:3px;width:60px;height:18px;border:0;border-radius:4px;background:var(--pill);color:var(--mut);font-size:10.5px;cursor:pointer;
  opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .2s,transform .3s var(--ease2),background .15s,color .15s}
.autob.show{opacity:1;transform:none;pointer-events:auto}.autob:hover{background:var(--hl);color:var(--txt)}

@media (max-height:640px){.tb{height:29px;width:32px}.tline{margin:3px 0}}
@media (max-width:640px){.rail{display:none}}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}

/* Hand-written overrides on top of the source stylesheet (appended after it, so they win). */

/* Readability: in dark mode (every dark terminal theme too) text and icons are pure white.
   Opt out with <html data-contrast="normal">. */
/* Matte Black theme: flat, low-sheen near-black surfaces, soft silver accent. Candle colours are left alone. */
:root[data-theme="dark"][data-ui="matte"]{--bg:#000000; --panel:#000000; --panel2:#070707; --line:#101010; --line2:#1c1c1c; --bd:#151515; --bd2:#1f1f1f; --hl:rgba(255,255,255,.06); --pill:rgba(255,255,255,.04); --grid:rgba(255,255,255,.028); --cross:#6e6e73; --lbl:#1c1c1c; --lbltx:#f5f5f7; --acc:#d4d4d8; --glass:rgba(0,0,0,.92); --tipbg:rgba(10,10,10,.97); --tipbd:rgba(255,255,255,.08); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.55); --txt:#ececee; --mut:#a1a1a6; --dim:#6e6e73}
:root[data-theme="dark"][data-ui="matte"] .slide>.pill{background:#1c1c1c;box-shadow:none}
:root[data-theme="dark"][data-ui="matte"] .tb.on,:root[data-theme="dark"][data-ui="matte"] .btn.on{color:#ffffff}

/* Matte Black only: a fine, still film grain over the whole terminal gives the black a matte finish
   (it never takes clicks and sits under the loading screen). Other themes have no grain. */
:root[data-theme="dark"][data-ui="matte"] body::after{content:'';position:fixed;inset:0;z-index:2147482000;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.95'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px;opacity:.13}

:root[data-theme="dark"]:not([data-contrast="normal"]){--txt:#ffffff; --mut:#ffffff; --dim:#ffffff}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Alerts & notifications panel (right rail) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dp.an{position:relative}
/* Alerts | Log segmented switch, with a sliding pill */
.an-seg{position:relative;display:flex;margin:12px 12px 8px;padding:3px;height:36px;border-radius:9px;background:color-mix(in srgb,var(--txt) 11%,transparent);flex:none}
.an-seg button{position:relative;z-index:1;flex:1;border:0;background:none;color:var(--mut);font:inherit;font-size:13.5px;font-weight:500;cursor:pointer;border-radius:7px;transition:color .2s linear}
.an-seg button.on{color:var(--txt)}
.an-pill{position:absolute;z-index:0;left:3px;top:3px;bottom:3px;width:calc(50% - 3px);border-radius:7px;
  background:color-mix(in srgb,var(--txt) 24%,transparent);box-shadow:inset 0 0 0 var(--bw) color-mix(in srgb,var(--txt) 10%,transparent),0 1px 3px rgba(0,0,0,.35);
  transition:transform .36s var(--ease2)}
.dp.an.logtab .an-pill{transform:translateX(100%)}
:root[data-theme="light"] .an-seg{background:rgba(20,23,28,.07)}
:root[data-theme="light"] .an-pill{background:#fff;box-shadow:0 1px 3px rgba(20,23,28,.18),inset 0 0 0 var(--bw) rgba(20,23,28,.06)}
.an-cnt{display:none;margin-left:6px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:var(--acc);color:#fff;font-size:10px;font-weight:600;line-height:16px;vertical-align:1px}
.an-cnt.show{display:inline-block}
/* toolbar: + on the left, search / sort / more on the right */
.an-bar{display:flex;align-items:center;gap:4px;padding:0 8px 8px 6px;border-bottom:var(--bw) solid var(--bd);flex:none}
.an-ic{width:32px;height:30px;display:grid;place-items:center;padding:0;border:0;border-radius:6px;background:none;color:var(--txt);cursor:pointer;transition:background .15s,color .15s}
.an-ic svg.i{width:21px;height:21px;stroke-width:1.15}
.an-ic[data-ana="more"] svg.i{width:19px;height:19px}
.an-ic:hover,.an-ic.on,.an-ic.act{background:var(--hl)}
/* search field (slides open) */
.an-find{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:8px;margin:0 12px;padding:0 10px;height:0;overflow:hidden;opacity:0;border-radius:7px;
  background:var(--pill);color:var(--mut);transition:height .3s var(--ease2),margin .3s var(--ease2),opacity .2s linear;flex:none}
.dp.an.finding .an-find{height:32px;margin:8px 12px 2px;opacity:1}
.an-find input{min-width:0;border:0;outline:0;background:none;color:var(--txt);font:inherit;font-size:12.5px}
.an-find input::placeholder{color:var(--dim)}
/* body */
.an-body{position:relative;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column}
.an-empty{margin:auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px 22px 64px;max-width:380px}
.an-empty .an-art{width:88px;height:88px;fill:none;stroke:var(--txt);stroke-width:1.05;stroke-linecap:round;stroke-linejoin:round;margin-bottom:14px;opacity:.92}
.an-empty p{margin:0 0 16px;color:var(--mut);font-size:14px;line-height:1.45}
.an-empty.an-none{padding-top:40px}
.an-cta{border:0;border-radius:7px;padding:8px 13px;background:#fff;color:#0b0b0c;font:inherit;font-size:14.5px;font-weight:500;cursor:pointer;
  box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .18s var(--pop),background .15s}
.an-cta:hover{background:#e9ebef}.an-cta:active{transform:scale(.97)}
:root[data-theme="light"] .an-cta{background:var(--txt);color:#fff}
/* rows */
.an-list{padding:6px 6px 10px}
.an-day{padding:10px 8px 4px;color:var(--dim);font-size:11px;font-weight:500;letter-spacing:.02em;text-transform:uppercase}
.an-row{display:flex;align-items:center;gap:10px;padding:9px 8px 9px 10px;border-radius:6px;cursor:pointer;transition:background .15s}
.an-row:hover{background:var(--hl)}
.an-row .adot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 22%,transparent)}
.an-row .atx{flex:1;min-width:0}
.an-row .atx b{display:block;color:var(--txt);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.an-row .atx small{display:block;color:var(--mut);font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.an-row .atx small i{font-style:normal;color:var(--dim)}
.an-row.off .atx,.an-row.off .adot{opacity:.45}
.an-row.cur .atx b::after{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:var(--acc);margin-left:7px;vertical-align:middle}
.an-acts{display:inline-flex;max-width:0;overflow:hidden;opacity:0;transition:max-width .3s var(--ease2),opacity .2s}
.an-row:hover .an-acts{max-width:48px;opacity:1}
@media (hover:none){.an-acts{max-width:48px;opacity:1}}
.an-row time{color:var(--mut);font-size:11.5px;flex:none}
.an-row.an-log.new{background:color-mix(in srgb,var(--c) 9%,transparent)}
/* menus opened from the toolbar */
.menu.an-menu{min-width:220px}
.menu.an-menu .an-note{cursor:default;font-size:11.5px;color:var(--dim)}
/* unread count on the rail bell */
.rail .tb .anbadge{position:absolute;top:3px;right:2px;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:var(--acc);color:#fff;font-size:9px;font-weight:600;
  line-height:14px;text-align:center;transform:scale(0);transition:transform .3s var(--pop);pointer-events:none}
.rail .tb .anbadge.show{transform:scale(1)}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 Icons: Lucide, thin and sharp \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Only the glyphs change; every button, bar and panel keeps its size (rail/tools .tb stay 34px, .btn.ic 30px\u2026).
   Thin hairline stroke + mitred corners and square ends give a crisp, sharp look. */
svg.i{width:22px;height:22px;stroke-width:1.25;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:4;shape-rendering:geometricPrecision}
svg.i.s{width:17px;height:17px;stroke-width:1.4}
:root[data-theme="light"] svg.i{stroke-width:1.4}
:root[data-theme="light"] svg.i.s{stroke-width:1.5}
.tools .tb svg.i,.rail .tb svg.i{width:24px;height:24px}          /* left drawing tools + right rail */
.cb svg.i,.cb svg.i.s{width:16px;height:16px}                       /* 20px legend buttons: fill them, don't overflow */
.an-ic svg.i{width:24px;height:24px;stroke-width:1.25}
.an-ic[data-ana="more"] svg.i{width:22px;height:22px}
.ck svg{stroke-width:1.8;stroke-linecap:square;stroke-linejoin:miter}
`;

  // src/ui-kit/terminal.html
  var terminal_default2 = `<!-- GENERATED from chart (1).html \u2014 the terminal's markup (chart canvas + legend come from the SDK). -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="i-cursor" viewBox="0 0 24 24"><path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/></symbol>
    <symbol id="i-trend" viewBox="0 0 24 24"><circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="m6.5 17.5 11-11"/></symbol>
    <symbol id="i-hline" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><line x1="3" x2="9" y1="12" y2="12"/><line x1="15" x2="21" y1="12" y2="12"/></symbol>
    <symbol id="i-vline" viewBox="0 0 24 24"><path d="M12 3v6"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6"/></symbol>
    <symbol id="i-rect" viewBox="0 0 24 24"><rect width="20" height="12" x="2" y="6" rx="2"/></symbol>
    <symbol id="i-fib" viewBox="0 0 24 24"><path d="M3 12h18"/><path d="M3 18h18"/><path d="M3 6h18"/></symbol>
    <symbol id="i-measure" viewBox="0 0 24 24"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></symbol>
    <symbol id="i-magnet" viewBox="0 0 24 24"><path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/><path class="slash" d="m2 2 20 20"/></symbol>
    <symbol id="i-trash" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
    <symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
    <symbol id="i-candles" viewBox="0 0 24 24"><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/></symbol>
    <symbol id="i-hollow" viewBox="0 0 24 24"><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1" fill="currentColor"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/></symbol>
    <symbol id="i-bars" viewBox="0 0 24 24"><path d="M8 4v16M5 8h3M16 4v16M16 15h3"/></symbol>
    <symbol id="i-line" viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></symbol>
    <symbol id="i-area" viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/></symbol>
    <symbol id="i-ind" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3"/><path d="M9 11.2h5.7"/></symbol>
    <symbol id="i-cam" viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></symbol>
    <symbol id="i-full" viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></symbol>
    <symbol id="i-right" viewBox="0 0 24 24"><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></symbol>
    <symbol id="i-eye2" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></symbol>
    <symbol id="i-gear" viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></symbol>
    <symbol id="i-pos" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></symbol>
    <symbol id="i-ai" viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></symbol>
    <symbol id="i-live" viewBox="0 0 24 24"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>
    <symbol id="i-key" viewBox="0 0 24 24"><path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/></symbol>
    <symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></symbol>
    <symbol id="i-grip" viewBox="0 0 24 24"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></symbol>
    <symbol id="i-reset" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></symbol>
    <symbol id="i-status" viewBox="0 0 24 24"><path d="M15 12H3"/><path d="M17 18H3"/><path d="M21 6H3"/></symbol>
    <symbol id="i-scales" viewBox="0 0 24 24"><path d="M4 4v16h16"/><path d="m4 20 7-7"/></symbol>
    <symbol id="i-grid" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 12h18"/><path d="M12 3v18"/></symbol>
    <symbol id="i-dockb" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 15h18"/></symbol>
    <symbol id="i-dockr" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></symbol>
    <symbol id="i-bellplus" viewBox="0 0 24 24"><path d="M19.3 14.8C20.1 16.4 21 17 21 17H3s3-2 3-9c0-3.3 2.7-6 6-6 1 0 1.9.2 2.8.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M15 8h6"/><path d="M18 5v6"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></symbol>
    <symbol id="i-pen" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></symbol>
    <symbol id="i-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></symbol>
  <symbol id="i-sort" viewBox="0 0 24 24"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/></symbol><symbol id="i-more" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/><path d="M12 10v6"/><path d="M9 13h6"/></symbol></defs>
</svg>

<div class="app">
  <!-- Top bar -->
  <header class="panel top slide" id="top">
    <button class="btn sym" id="symBtn"><svg class="i s"><use href="#i-search"/></svg><span class="slogo" id="symLogo"></span><span id="symTxt">BTCUSD</span></button>
    <span class="sep"></span>
    <button class="btn" id="tfBtn" title="Timeframe"><span id="tfTxt">1D</span><svg class="i s"><use href="#i-chev"/></svg></button>
    <span class="sep"></span>
    <button class="btn" id="typeBtn"><svg class="i"><use id="typeUse" href="#i-candles"/></svg><span id="typeTxt">Candles</span><svg class="i s"><use href="#i-chev"/></svg></button>
    <button class="btn" id="indBtn"><svg class="i"><use href="#i-ind"/></svg><span>Indicators</span><svg class="i s"><use href="#i-chev"/></svg></button>
    <button class="btn" id="setBtn" aria-haspopup="dialog"><svg class="i"><use href="#i-gear"/></svg><span>Settings</span></button>
    <span class="sp"></span>
    <div class="seg">
      <button class="btn ic" id="shotBtn" title="Save image"><svg class="i"><use href="#i-cam"/></svg></button>
      <button class="btn ic" id="liveBtn" title="Start live" aria-pressed="false"><svg class="i"><use href="#i-live"/></svg></button>
      <button class="btn ic" id="fsBtn" title="Fullscreen"><svg class="i"><use href="#i-full"/></svg></button>
    </div>
    <span class="sep"></span>
    <button class="btn avb" id="avBtn" title="Account" aria-haspopup="menu"><span class="av" id="avTop"></span></button>
  </header>

  <div class="mid">
    <!-- Drawing tools -->
    <aside class="panel tools slide" id="tools">
      <button class="tb" data-tool="cursor" data-tip="Cursor"><svg class="i"><use href="#i-cursor"/></svg></button>
      <span class="tline"></span>
      <button class="tb" data-tool="trend" data-tip="Trend line"><svg class="i"><use href="#i-trend"/></svg></button>
      <button class="tb" data-tool="hline" data-tip="Horizontal line"><svg class="i"><use href="#i-hline"/></svg></button>
      <button class="tb" data-tool="vline" data-tip="Vertical line"><svg class="i"><use href="#i-vline"/></svg></button>
      <button class="tb" data-tool="rect" data-tip="Rectangle"><svg class="i"><use href="#i-rect"/></svg></button>
      <button class="tb" data-tool="fib" data-tip="Fib retracement"><svg class="i"><use href="#i-fib"/></svg></button>
      <button class="tb" data-tool="measure" data-tip="Measure"><svg class="i"><use href="#i-measure"/></svg></button>
      <span class="tline"></span>
      <button class="tb" id="magBtn" data-tip="Magnet"><svg class="i"><use href="#i-magnet"/></svg></button>
      <button class="tb" id="eyeBtn" data-tip="Hide drawings"><svg class="i"><use href="#i-eye"/></svg></button>
      <span class="grow"></span>
      <button class="tb" id="clearBtn" data-tip="Remove all drawings"><svg class="i"><use href="#i-trash"/></svg></button>
    </aside>

    <!-- Chart -->
    <main class="panel chart" id="chartBox">
      
      <div class="trade" id="trade">
          <div class="tbx">
            <button class="tbtn sell" id="sellBtn" data-tt="Sell at market"><small>SELL</small><b id="bidTxt">\u2014</b></button>
            <span class="spr" id="sprTxt" data-tt="Spread">\u2014</span>
            <button class="tbtn buy" id="buyBtn" data-tt="Buy at market"><small>BUY</small><b id="askTxt">\u2014</b></button>
          </div>
          <div class="qbox" id="qbox">
            <button class="qb" data-q="-1" data-tt="Decrease quantity" aria-label="Decrease quantity">\u2212</button>
            <input class="qty" id="qty" type="number" min="0" step="any" value="1" data-tt="Quantity" aria-label="Quantity">
            <button class="qb" data-q="1" data-tt="Increase quantity" aria-label="Increase quantity">+</button>
          </div>
        </div>
      <button class="aadd" id="alertAdd" data-tt="Add alert here \xB7 Alt + A" aria-label="Add alert at this price"><svg class="i s"><use href="#i-bellplus"/></svg></button>
      <div class="anotes" id="anotes" aria-live="polite"></div>
    </main>

    <!-- Slide-out panels (hidden until a rail icon is clicked) -->
    <div class="drawer" id="drawer">
      <div class="panel dwin">
        <div class="grip" id="grip" title="Drag to resize \xB7 double-click to reset"></div>
        <section class="dp" data-p="watch">
          <div class="dh">Watchlist<small id="wlCount"></small></div>
          <div class="rows slide" id="wlRows"></div>
        </section>
        <section class="dp" data-p="info">
          <div class="dh">Overview<small id="infoSym"></small></div>
          <div class="rows slide" id="infoRows"></div>
        </section>
        <section class="dp" data-p="script">
          <div class="dh sdh"><span class="dtl"><svg class="i s"><use href="#i-code"/></svg>Script</span><small id="scrCount"></small>
            <span class="dha"><button class="dhb" id="scrDock" data-tt="Move to bottom panel" aria-label="Move script editor"><svg class="i s"><use href="#i-dockb"/></svg></button><button class="dhb" id="scrHide" data-tt="Hide panel" aria-label="Hide script panel"><svg class="i s"><use href="#i-chev"/></svg></button></span></div>
          <div class="sfbar" id="sfBar">
            <button class="sfbtn" id="sfBtn" data-tt="Saved scripts" aria-haspopup="listbox"><svg class="i s"><use href="#i-file"/></svg><span id="sfName"></span><svg class="i s chv"><use href="#i-chev"/></svg></button>
            <button class="sib ai" id="sfAi" data-tt="AI assist" aria-label="AI assist"><svg class="i s"><use href="#i-ai"/></svg></button>
            <div class="sfmenu" id="sfMenu">
              <div class="sfs"><svg class="i s"><use href="#i-search"/></svg><input id="sfIn" placeholder="Search scripts" autocomplete="off" spellcheck="false"></div>
              <div class="sfl slide" id="sfList"><div id="sfItems"></div></div>
              <button class="sfadd" id="sfAdd"><svg class="i s"><use href="#i-plus"/></svg>New script</button>
            </div>
          </div>
          <div class="scr">
            <div class="ed wrap"><div class="gut" aria-hidden="true"></div><div id="edGut" aria-hidden="true"></div><i class="ecar" id="edCar" aria-hidden="true"></i><pre id="scrHl" aria-hidden="true"></pre><textarea id="scrSrc" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea></div>
            <div class="edst"><span id="edPos">Ln 1, Col 1</span><span><button class="edw on" id="edWrap" data-tt="Word wrap: long lines continue on the next line" aria-pressed="true">Wrap</button> \xB7 <b>JavaScript</b> \xB7 <span id="edLines"></span></span></div>
            <div class="scrbar"><button class="pbtn pri" id="scrRun" data-tt="Ctrl + Enter"><svg class="i s"><use id="runUse" href="#i-plus"/></svg><span id="runTxt">Add to chart</span></button><button class="pbtn" id="scrClr" data-tt="Remove all scripts from chart"><svg class="i s"><use href="#i-x"/></svg><span>Clear</span></button></div>
            <div class="scrmsg" id="scrMsg"></div>
            <div id="scrList"></div>
          </div>
        </section>
        <section class="dp" data-p="trades">
          <div class="dh">Positions<small id="trTot"></small></div>
          <div class="rows slide" id="trRows"><div id="trList"></div></div>
        </section>
      </div>
    </div>

    <!-- Right rail -->
    <aside class="panel rail slide" id="rail">
      <button class="tb" data-panel="watch" data-tip="Watchlist"><svg class="i"><use href="#i-list"/></svg></button>
      <button class="tb" data-panel="info" data-tip="Overview"><svg class="i"><use href="#i-info"/></svg></button>
      <button class="tb" data-panel="script" data-tip="Script"><svg class="i"><use href="#i-code"/></svg></button>
      <button class="tb" data-panel="trades" data-tip="Positions"><svg class="i"><use href="#i-pos"/></svg></button>
    </aside>
  </div>

  <!-- Bottom dock (script editor can live here) -->
  <div class="panel bdock" id="bdock"><div class="bgrip" id="bgrip" title="Drag to resize \xB7 double-click to reset"></div><div class="bdin" id="bdockIn"></div></div>

  <!-- Bottom bar -->
  <footer class="panel bot slide" id="bot">
    <button class="btn" data-r="86400000">1D</button>
    <button class="btn" data-r="432000000">5D</button>
    <button class="btn" data-r="2592000000">1M</button>
    <button class="btn" data-r="7776000000">3M</button>
    <button class="btn" data-r="15552000000">6M</button>
    <button class="btn" data-r="31536000000">1Y</button>
    <button class="btn" data-r="0">All</button>
    <span class="sp"></span>
    <button class="btn ic abtn" id="alertBtn" data-tt="Alerts \xB7 Alt + A" aria-label="Alerts"><svg class="i"><use href="#i-bell"/></svg><span class="abadge" id="alertBadge"></span></button>
    <span class="bart" id="barT" aria-live="off"><i></i><span id="barTx"></span></span>
    <span class="clock" id="clock"></span>
    <button class="btn" id="logBtn">log</button>
  </footer>
</div>

<!-- Dropdown menus (fixed-positioned, outside the scrolling bars) -->
<div class="menu sy" id="symMenu">
  <div class="sin"><svg class="i s"><use href="#i-search"/></svg><input id="symIn" placeholder="Search symbol" autocomplete="off" spellcheck="false"></div>
  <div class="stabs slide" id="symTabs"></div>
  <div class="sl slide" id="symList"><div class="items" id="symItems"></div></div>
</div>
<div class="menu" id="tfMenu"><div class="items slide" id="tfBox"><div id="tfItems"></div></div></div>
<div class="menu" id="typeMenu"><div class="items slide" id="typeBox"><div id="typeItems"></div></div></div>
<div class="menu" id="indMenu"><div class="items slide" id="indBox"><div id="indItems"></div></div></div>
<div class="pop" id="pop"></div>
<div class="menu amenu" id="alertMenu">
  <div class="amh"><svg class="i s"><use href="#i-bell"/></svg><b>Alerts</b><small id="alertSub"></small><span class="sp"></span><button class="pbtn pri" id="alertNew"><svg class="i s"><use href="#i-plus"/></svg>New alert</button></div>
  <div class="items slide" id="alertBox"><div id="alertItems"></div></div>
</div>
<div class="pop apop" id="alertPop" role="dialog" aria-label="Alert"></div>
<div class="tip" id="tip" role="tooltip"></div>
<div class="menu prof" id="profMenu">
  <div class="phd"><span class="av lg" id="avBig"></span><div class="pnm"><b id="pName"></b><small id="pMail"></small></div></div>
  <div class="items slide" id="profBox"><div id="profItems">
    <div class="mi" data-pa="photo"><svg class="i"><use href="#i-cam"/></svg>Change photo</div>
    <div class="mi" data-pa="settings"><svg class="i"><use href="#i-gear"/></svg>Chart settings</div>
    <div class="mi" id="themeBtn" role="switch"><svg class="i"><use id="themeUse" href="#i-sun"/></svg>Dark mode<span class="tgl"></span></div>
    <div class="msep"></div>
    <div class="mi" data-pa="keys"><svg class="i"><use href="#i-key"/></svg>Keyboard shortcuts</div>
    <div class="mi" data-pa="help"><svg class="i"><use href="#i-help"/></svg>Help &amp; support</div>
  </div></div>
  <input type="file" id="photoIn" accept="image/*" hidden>
</div>
<div class="setw" id="setw" role="dialog" aria-label="Chart settings">
  <div class="swh" id="swh"><span class="swic"><svg class="i"><use href="#i-gear"/></svg></span><b>Chart settings</b><span class="sp"></span><svg class="i s swgrip" aria-hidden="true"><use href="#i-grip"/></svg><button class="cb swx" id="swX" data-tt="Close" aria-label="Close settings"><svg class="i"><use href="#i-x"/></svg></button></div>
  <div class="swmain">
    <aside class="swside">
      <nav class="swtabs slide" id="swTabs" aria-label="Settings sections"></nav>
      <div class="swpv"><div class="pvh">Appearance preview</div>
        <div class="pvbox"><div class="pvtop"><span>Sample data</span><b id="pvSym"></b></div><canvas id="pvCv"></canvas></div>
        <p class="pvnote">Simulated prices \xB7 scroll to zoom, drag to pan.</p></div>
    </aside>
    <div class="swb" id="swBody"></div>
  </div>
  <div class="swf">
    <div class="tplw"><button class="tplb" id="tplBtn" aria-haspopup="menu">Template<svg class="i s"><use href="#i-chev"/></svg></button>
      <div class="tplm" id="tplMenu"><div class="items slide" id="tplBox"><div id="tplItems"></div></div></div></div>
    <span class="swst"><i></i>Changes apply instantly</span>
    <button class="donebtn" id="swDone">Done</button>
  </div>
</div>

`;

  // src/core/emitter.js
  var Emitter = class {
    constructor() {
      this._h = /* @__PURE__ */ new Map();
    }
    on(ev, fn) {
      if (!this._h.has(ev)) this._h.set(ev, /* @__PURE__ */ new Set());
      this._h.get(ev).add(fn);
      return () => this.off(ev, fn);
    }
    off(ev, fn) {
      const s = this._h.get(ev);
      if (s) {
        fn ? s.delete(fn) : s.clear();
      }
    }
    emit(ev, arg) {
      const s = this._h.get(ev);
      if (s) for (const fn of [...s]) {
        try {
          fn(arg);
        } catch (e) {
          console.error(e);
        }
      }
    }
    clearAll() {
      this._h.clear();
    }
  };

  // src/core/springs.js
  var Springs = class {
    constructor(reduce = false) {
      this.map = /* @__PURE__ */ new Map();
      this.fr = 0;
      this.reduce = reduce;
    }
    /** Ease towards `target`; returns the current value. */
    sm(key, target, k = 45) {
      const s = this.map.get(key);
      if (this.reduce || !s || this.fr - s.f > 1 || !isFinite(s.x)) {
        this.map.set(key, { x: target, v: 0, t: target, k, f: this.fr });
        return target;
      }
      s.t = target;
      s.k = k;
      s.f = this.fr;
      return s.x;
    }
    /** Pin a spring at a value (no motion). */
    pin(key, x, k) {
      this.map.set(key, { x, v: 0, t: x, k, f: this.fr });
    }
    delete(key) {
      this.map.delete(key);
    }
    clear() {
      this.map.clear();
    }
    /** Advance all springs by dt seconds. Returns true while any is still moving. */
    step(dt) {
      let busy = false;
      const n = Math.ceil(dt * 240), h = dt / n;
      for (const s of this.map.values()) {
        if (s.x === s.t && s.v === 0) continue;
        const dmp = 2 * Math.sqrt(s.k);
        for (let i = 0; i < n; i++) {
          s.v += (s.k * (s.t - s.x) - dmp * s.v) * h;
          s.x += s.v * h;
        }
        const eps = (Math.abs(s.t) + 1e-6) * 2e-7;
        if (Math.abs(s.t - s.x) < eps && Math.abs(s.v) < eps * 20) {
          s.x = s.t;
          s.v = 0;
        } else busy = true;
      }
      return busy;
    }
  };

  // src/data/symbols.js
  var SYMBOLS = [
    { s: "BTCUSD", d: "Bitcoin / US Dollar", x: "Crypto", t: "crypto", p: 67420, dec: 2, vol: 0.028, v: 900 },
    { s: "ETHUSD", d: "Ethereum / US Dollar", x: "Crypto", t: "crypto", p: 3510.4, dec: 2, vol: 0.032, v: 5200 },
    { s: "SOLUSD", d: "Solana / US Dollar", x: "Crypto", t: "crypto", p: 168.4, dec: 2, vol: 0.04, v: 7e3 },
    { s: "NIFTY", d: "Nifty 50 Index", x: "NSE", t: "index", p: 24350.6, dec: 2, vol: 9e-3, v: 2400 },
    { s: "SPX", d: "S&P 500 Index", x: "SP", t: "index", p: 5885.7, dec: 2, vol: 8e-3, v: 3e3 },
    { s: "RELIANCE", d: "Reliance Industries", x: "NSE", t: "stock", p: 2945.3, dec: 2, vol: 0.016, v: 8e3 },
    { s: "AAPL", d: "Apple Inc.", x: "NASDAQ", t: "stock", p: 228.4, dec: 2, vol: 0.015, v: 6e3 },
    { s: "MSFT", d: "Microsoft Corporation", x: "NASDAQ", t: "stock", p: 421.3, dec: 2, vol: 0.014, v: 5e3 },
    { s: "AMZN", d: "Amazon.com, Inc.", x: "NASDAQ", t: "stock", p: 186.5, dec: 2, vol: 0.018, v: 6500 },
    { s: "TSLA", d: "Tesla, Inc.", x: "NASDAQ", t: "stock", p: 252.1, dec: 2, vol: 0.034, v: 7e3 },
    { s: "NVDA", d: "NVIDIA Corporation", x: "NASDAQ", t: "stock", p: 138.7, dec: 2, vol: 0.03, v: 9e3 },
    { s: "ES1!", d: "E-mini S&P 500 Futures", x: "CME", t: "futures", p: 5890.25, dec: 2, vol: 9e-3, v: 4e3 },
    { s: "NQ1!", d: "E-mini Nasdaq-100 Futures", x: "CME", t: "futures", p: 20450.5, dec: 2, vol: 0.012, v: 3500 },
    { s: "CL1!", d: "Crude Oil Futures", x: "NYMEX", t: "futures", p: 71.85, dec: 2, vol: 0.018, v: 5200 },
    { s: "GC1!", d: "Gold Futures", x: "COMEX", t: "futures", p: 2756.8, dec: 2, vol: 9e-3, v: 2600 },
    { s: "BTC1!", d: "Bitcoin Futures", x: "CME", t: "futures", p: 67890, dec: 2, vol: 0.028, v: 1200 },
    { s: "EURUSD", d: "Euro / US Dollar", x: "Forex", t: "forex", p: 1.0824, dec: 5, vol: 45e-4, v: 3e3 },
    { s: "GBPUSD", d: "British Pound / US Dollar", x: "Forex", t: "forex", p: 1.2951, dec: 5, vol: 5e-3, v: 2800 },
    { s: "XAUUSD", d: "Gold Spot / US Dollar", x: "Metal", t: "metal", p: 2742.5, dec: 2, vol: 9e-3, v: 1800 }
  ];
  var TIMEFRAMES = [["1m", 6e4], ["5m", 3e5], ["15m", 9e5], ["1h", 36e5], ["4h", 144e5], ["1D", 864e5], ["1W", 6048e5]];
  var tfLabel = (ms) => (TIMEFRAMES.find((t) => t[1] === ms) || [])[0] || "";
  var findSymbol = (s) => SYMBOLS.find((x) => x.s === s) || null;

  // src/core/state.js
  var TYPES = ["candles", "hollow", "bars", "line", "area", "footprint", "fpdelta", "fpvolume", "fpprofile"];
  var IND_DEF = {
    vol: { op: 26 },
    sma: { p: 20, col: "#e9b44c", w: 1.2 },
    ema: { p: 50, col: "#6ea8ff", w: 1.2 },
    bb: { p: 20, m: 2, col: "#b393ff", w: 1 },
    rsi: { p: 14, lo: 30, hi: 70, col: "#b393ff", w: 1.2 }
  };
  var ST_DEF = {
    bgType: "solid",
    bg1: "",
    bg2: "",
    gridH: true,
    gridV: true,
    gridCol: "",
    gridOp: 35,
    cross: "dashed",
    crossCol: "",
    wm: false,
    upCol: "#089981",
    dnCol: "#f23645",
    body: 72,
    wick: true,
    lastLine: true,
    lastLabel: true,
    cd: true,
    yLabels: true,
    xLabels: true,
    h12: false,
    padTop: 8,
    padBot: 8,
    axisCol: "",
    axisSize: 11,
    trade: true,
    posLine: true,
    ohlc: true,
    scrDock: "right",
    edWrap: true,
    ui: "",
    tplScope: "terminal",
    look: "",
    spooky: true,
    festive: true,
    bodyOn: true,
    borderOn: false,
    borderUp: "",
    borderDn: "",
    wickUp: "",
    wickDn: "",
    aZoom: true,
    momentum: true,
    aScale: true,
    aPrice: true,
    reveal: true,
    tz: "local",
    wmDesc: true,
    sTitle: true,
    sChg: true,
    iTitle: true,
    iVal: true,
    lBg: false,
    lastStyle: "dotted",
    crossMode: "both",
    crossDash: 2,
    crossGap: 3,
    crossW: 1,
    gridStyle: "solid",
    hoverCard: true,
    fpTick: 0
  };
  var lastDash = (st) => st.lastStyle === "solid" ? [] : st.lastStyle === "dashed" ? [4, 3] : [1.5, 3];
  var gridDash = (st) => st.gridStyle === "dashed" ? [4, 4] : st.gridStyle === "dotted" ? [1, 3] : [];
  var crossDash = (st) => st.cross === "solid" ? [] : st.cross === "dotted" ? [1, st.crossGap] : [st.crossDash, st.crossGap];
  var clone = (o) => JSON.parse(JSON.stringify(o));
  function createState(opts = {}) {
    const ind = { vol: true, sma: true, ema: false, bb: false, rsi: false };
    if (opts.indicators) for (const [k, v] of Object.entries(opts.indicators)) ind[k] = !!v;
    const cfg = clone(IND_DEF);
    if (opts.indicators) {
      for (const [k, v] of Object.entries(opts.indicators)) if (v && typeof v === "object" && cfg[k]) Object.assign(cfg[k], v);
    }
    return {
      sym: Object.assign({ dec: 2 }, opts.symbol || SYMBOLS[0]),
      tf: typeof opts.timeframe === "number" ? opts.timeframe : TIMEFRAMES[5][1],
      type: TYPES.includes(opts.type) ? opts.type : "candles",
      ind,
      cfg,
      hid: {},
      data: [],
      cache: { sma: [], ema: [], bb: { U: [], M: [], L: [] }, rsi: [] },
      log: !!opts.logScale,
      view: { start: 0, barW: 7 },
      init: true,
      t0: 0,
      intro: false,
      tween: null,
      yfix: null,
      liveT: null,
      zt: null,
      inertia: null,
      drag: null,
      rsiY: null,
      scripts: [],
      plots: [],
      tool: "cursor",
      magnet: false,
      hide: false,
      drawings: {},
      undo: {},
      sel: null,
      hov: null,
      creating: null,
      priceLines: []
    };
  }

  // src/core/utils.js
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var pad = (n) => String(n).padStart(2, "0");
  var AXW = 76;
  var AXH = 24;
  var prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function rng(a) {
    return () => {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function gauss(r) {
    let u = 0;
    while (!u) u = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * r());
  }
  var easeBack = (p) => {
    const c1 = 1.05, c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  };
  var easeOut = (p) => 1 - Math.pow(1 - p, 3);
  var dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);
  function segDist(x, y, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
    let t = l ? ((x - x1) * dx + (y - y1) * dy) / l : 0;
    t = clamp(t, 0, 1);
    return dist(x, y, x1 + t * dx, y1 + t * dy);
  }
  var rgba = (h, a) => {
    const n = parseInt(h.slice(1), 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  };
  var hexCv = null;
  function hex6(col) {
    hexCv || (hexCv = document.createElement("canvas").getContext("2d"));
    hexCv.fillStyle = "#000";
    hexCv.fillStyle = col;
    const v = hexCv.fillStyle;
    if (v[0] === "#") return v;
    return "#" + v.match(/[\d.]+/g).slice(0, 3).map((n) => (+n | 0).toString(16).padStart(2, "0")).join("");
  }
  var inkMemo = /* @__PURE__ */ new Map();
  var inkFor = (col) => {
    let v = inkMemo.get(col);
    if (v) return v;
    const h = hex6(col), r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16);
    v = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#16171b" : "#fff";
    inkMemo.set(col, v);
    return v;
  };
  function chip(c, text, x, y, bg, fg, w = AXW - 6, h = 18) {
    c.fillStyle = bg;
    c.beginPath();
    c.roundRect(x, y - h / 2, w, h, 3);
    c.fill();
    c.fillStyle = fg;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x + w / 2, y + 0.5);
  }

  // src/orderflow/footprint.js
  var FP_TYPES = ["footprint", "fpdelta", "fpvolume", "fpprofile"];
  var isFootprint = (t) => FP_TYPES.includes(t);
  var NICE = [1, 2, 2.5, 5];
  function niceStep(x) {
    if (!(x > 0)) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(x)));
    for (const m of NICE) if (m * p >= x * (1 - 1e-9)) return m * p;
    return 10 * p;
  }
  function baseTick(data) {
    const n = data.length;
    if (!n) return 1;
    const rs = [];
    for (let i = Math.max(0, n - 300); i < n; i++) rs.push(data[i].h - data[i].l);
    rs.sort((x, y) => x - y);
    const med = rs[rs.length >> 1] || Math.abs(data[n - 1].c) * 1e-3;
    return niceStep(Math.max(med / 50, Math.abs(data[n - 1].c) * 1e-7, 1e-9));
  }
  function footprintBar(b, tick) {
    const K = (p) => Math.round(p / tick);
    const bar = { t: b.t, o: K(b.o), h: K(b.h), l: K(b.l), c: K(b.c), v: 0, d: 0, rows: /* @__PURE__ */ new Map(), ver: 0, _c: null };
    if (Array.isArray(b.levels) && b.levels.length) {
      for (const lv of b.levels) {
        const k = K(lv.p), r = bar.rows.get(k) || { b: 0, a: 0 };
        r.b += +lv.bid || 0;
        r.a += +lv.ask || 0;
        bar.rows.set(k, r);
        if (k > bar.h) bar.h = k;
        if (k < bar.l) bar.l = k;
      }
    } else synth(b, bar);
    for (const r of bar.rows.values()) {
      bar.v += r.a + r.b;
      bar.d += r.a - r.b;
    }
    return bar;
  }
  function synth(b, bar) {
    const r = rng(hash("fp" + b.t));
    const lo = bar.l, hi = bar.h, n = hi - lo + 1, range = Math.max(1, hi - lo);
    const center = (bar.o + bar.c) / 2 + (r() - 0.5) * range * 0.3;
    const sig = range * (0.26 + r() * 0.2) + 0.6;
    const dir = Math.sign(bar.c - bar.o), strength = Math.min(1, Math.abs(bar.c - bar.o) / range);
    const ws = [];
    let tot = 0;
    for (let k = lo; k <= hi; k++) {
      const z = (k - center) / sig;
      const w = (Math.exp(-z * z / 2) + 0.1) * (0.5 + r()) * (k === bar.c || k === bar.o ? 1.25 : 1);
      ws.push(w);
      tot += w;
    }
    const V = b.v > 0 ? b.v : n * 50;
    for (let j = 0; j < n; j++) {
      const vol = V * ws[j] / tot, pos = n > 1 ? j / (n - 1) : 0.5;
      let s = 0.5 + dir * strength * 0.16 + (pos - 0.5) * dir * 0.14 + (r() - 0.5) * 0.34;
      if (r() < 0.07) s = r() < 0.5 ? 0.1 : 0.9;
      s = Math.min(0.95, Math.max(0.05, s));
      bar.rows.set(lo + j, { a: vol * s, b: vol * (1 - s) });
    }
  }

  // src/core/scale.js
  var maxBarW = (ch) => isFootprint(ch.S.type) ? 260 : 44;
  var isOn = (ch, k) => !!ch.S.ind[k] && !ch.S.hid[k];
  function layout(ch) {
    const L = ch.L, cv = ch.canvas;
    L.W = cv.clientWidth;
    L.H = cv.clientHeight;
    L.pw = L.W - AXW;
    const area = L.H - AXH;
    L.rsiH = isOn(ch, "rsi") ? Math.round(area * 0.2) : 0;
    L.mh = area - L.rsiH;
  }
  var px = (ch, i) => (i + 0.5 - ch.S.view.start) * ch.S.view.barW;
  var py = (ch, p) => {
    const R = ch.R;
    return (R.mx - R.f(p)) / (R.mx - R.mn) * ch.L.mh;
  };
  var priceAt = (ch, y) => {
    const R = ch.R;
    return R.inv(R.mx - y / ch.L.mh * (R.mx - R.mn));
  };
  function timeAt(ch, i) {
    const d = ch.S.data, n = d.length, ms = ch.S.tf;
    return i < 0 ? d[0].t + i * ms : i < n ? d[i].t : d[n - 1].t + (i - (n - 1)) * ms;
  }
  function visRange(ch) {
    const v = ch.S.view, n = ch.S.data.length;
    return [Math.max(0, Math.floor(v.start)), Math.min(n - 1, Math.ceil(v.start + ch.L.pw / v.barW))];
  }
  function calcRange(ch) {
    const S = ch.S, ST = ch.ST, sp = ch.sp;
    const [a, b] = visRange(ch), d = S.data;
    let lo = Infinity, hi = -Infinity;
    for (let i = a; i <= b; i++) {
      if (d[i].l < lo) lo = d[i].l;
      if (d[i].h > hi) hi = d[i].h;
    }
    if (!isFinite(lo)) {
      const c = d[d.length - 1].c;
      lo = c * 0.99;
      hi = c * 1.01;
    }
    const f = S.log ? Math.log : (x) => x, inv = S.log ? Math.exp : (x) => x;
    let mn = f(lo), mx = f(hi);
    const rg = mx - mn || mx * 0.01;
    mx += rg * ST.padTop / 100;
    mn -= rg * (ST.padBot / 100 + (isOn(ch, "vol") ? 0.17 : 0));
    if (S.yfix) {
      mn = S.yfix.mn;
      mx = S.yfix.mx;
      sp.pin("rmn", mn, 120);
      sp.pin("rmx", mx, 120);
    } else if (ST.aScale) {
      mn = sp.sm("rmn", mn, 120);
      mx = sp.sm("rmx", mx, 120);
    }
    ch.R = { mn, mx, f, inv };
  }
  function niceTicks(lo, hi, cnt) {
    const raw = (hi - lo) / cnt, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) out.push(+v.toFixed(10));
    return out;
  }
  function resetView(ch, bars) {
    const S = ch.S, L = ch.L, n = S.data.length;
    const fp = isFootprint(S.type);
    bars = Math.min(n, bars || (fp ? Math.max(4, Math.round(L.pw / 130)) : L.pw && L.pw < 520 ? 55 : 120));
    const vis = bars + (fp ? 1.5 : 10);
    S.view.barW = clamp(L.pw / vis, 2, fp ? 260 : 40);
    S.view.start = n - bars;
    S.tween = null;
    S.yfix = null;
    ch.dirty = true;
  }
  function clampView(ch) {
    const v = ch.S.view, n = ch.S.data.length, vis = ch.L.pw / v.barW;
    v.start = clamp(v.start, -vis + 8, n - vis + vis * 0.6);
  }

  // src/theme/tokens.css
  var tokens_default = `/* Chart SDK tokens \u2014 copied verbatim from chart (1).html, scoped from :root to .csdk.
   Only the shell changes with the theme. Candle colours are identical in light and dark. */
.csdk{
  --up:#089981; --dn:#f23645;          /* TradingView's default candle green / red */
  --buy:#26a07b; --sell:#d94a61;
  --ease:cubic-bezier(.2,.8,.2,1);
  --ease2:cubic-bezier(.16,1,.3,1);
  --pop:cubic-bezier(.34,1.56,.64,1);   /* tiny overshoot for tooltips */
  --r:5px; --gap:3px; --bw:1px;
  --sellBg:color-mix(in srgb,var(--sell) 15%,transparent); --buyBg:color-mix(in srgb,var(--buy) 15%,transparent);
}
.csdk[data-theme="dark"]{
  --bg:#0f1013; --panel:#050505; --panel2:#0a0a0b;
  --bd:#1c1f26; --bd2:#262a33; --tipbg:rgba(21,23,29,.94); --tipbd:rgba(255,255,255,.11); --tipsh:0 10px 24px -10px rgba(0,0,0,.8); --glass:rgba(10,10,12,.74); --sellT:#f27a8c; --buyT:#4cc9a0;
  --sx-c:#5d636e; --sx-s:#7fd1a8; --sx-n:#f0a35e; --sx-k:#c3a6ff; --sx-l:#f0a35e; --sx-v:#6fcfe0; --sx-f:#8fa8ff; --sx-o:#9aa3b2; --sx-x:#e9c46a; --sx-sel:rgba(143,168,255,.26);
  --line:rgba(255,255,255,.085); --line2:rgba(255,255,255,.16);
  --txt:#e9ebef; --mut:#80868f; --dim:#4b5059;
  --hl:rgba(255,255,255,.065); --pill:rgba(255,255,255,.05); --selb:rgba(255,255,255,.2);
  --grid:rgba(255,255,255,.04); --cross:rgba(255,255,255,.34);
  --lbl:#1b1e24; --lbltx:#f1f3f6; --acc:#8fa8ff; --shadow:0 14px 40px rgba(0,0,0,.7);
}
.csdk[data-theme="light"]{
  --bg:#e3e6eb; --panel:#ffffff; --panel2:#ffffff;
  --bd:#d9dde4; --bd2:#cdd2da; --tipbg:rgba(255,255,255,.96); --tipbd:rgba(20,23,28,.13); --tipsh:0 10px 24px -10px rgba(20,23,28,.28); --glass:rgba(255,255,255,.84); --sellT:#c63c53; --buyT:#1b8763;
  --sx-c:#8a929e; --sx-s:#1f8a5b; --sx-n:#c2570c; --sx-k:#7c3aed; --sx-l:#c2570c; --sx-v:#0e7490; --sx-f:#3b5bdb; --sx-o:#5b6472; --sx-x:#a16207; --sx-sel:rgba(59,91,219,.18);
  --line:#e2e5ea; --line2:#c9cfd8;
  --txt:#07090c; --mut:#363d48; --dim:#6a7280;
  --hl:rgba(20,23,28,.07); --pill:rgba(20,23,28,.05); --selb:rgba(20,23,28,.24);
  --grid:rgba(20,23,28,.055); --cross:rgba(20,23,28,.4);
  --lbl:#1a1d23; --lbltx:#fff; --acc:#3b5bdb; --shadow:0 14px 40px rgba(20,23,28,.14);
}
.csdk[data-theme="dark"][data-ui="graphite"]{--bg:#1a1c21; --panel:#1a1c21; --panel2:#1f2127; --line:#2a2c30; --line2:#3b3d44; --bd:#35373d; --bd2:#3b3d44; --txt:#d8dee9; --mut:#959aa5; --dim:#6e737d; --hl:rgba(255,255,255,.087); --pill:rgba(255,255,255,.052); --grid:rgba(255,255,255,.035); --cross:#868b96; --lbl:#3b3d44; --lbltx:#d8dee9; --acc:#d97757; --glass:rgba(26,28,33,.86); --tipbg:rgba(31,33,39,.97); --tipbd:rgba(255,255,255,.09); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="orchid"]{--bg:#16131b; --panel:#16131b; --panel2:#1c1823; --line:#26212f; --line2:#352e40; --bd:#2d2738; --bd2:#372f43; --txt:#e7e2ee; --mut:#9d94ab; --dim:#6c6479; --hl:rgba(235,225,250,.07); --pill:rgba(235,225,250,.045); --grid:rgba(235,225,250,.03); --cross:#7d7490; --lbl:#2f2839; --lbltx:#e7e2ee; --acc:#b49cf5; --glass:rgba(22,19,27,.86); --tipbg:rgba(29,24,36,.97); --tipbd:rgba(235,225,250,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="obsidian"]{--bg:#111111; --panel:#111111; --panel2:#171717; --line:#222222; --line2:#333333; --bd:#2a2a2a; --bd2:#343434; --txt:#ece8df; --mut:#9c978d; --dim:#6b675f; --hl:rgba(255,250,235,.07); --pill:rgba(255,250,235,.045); --grid:rgba(255,250,235,.03); --cross:#7f7a70; --lbl:#2c2b28; --lbltx:#ece8df; --acc:#e3c07a; --glass:rgba(17,17,17,.86); --tipbg:rgba(23,23,23,.97); --tipbd:rgba(255,250,235,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="light"][data-ui="paper"]{--bg:#f3efe7; --panel:#f3efe7; --panel2:#faf8f3; --line:#e2dccf; --line2:#cfc7b6; --bd:#ddd6c8; --bd2:#d2cab9; --txt:#1f1d1a; --mut:#6f685c; --dim:#9b9384; --hl:rgba(31,29,26,.06); --pill:rgba(31,29,26,.045); --grid:rgba(31,29,26,.05); --cross:#8c8475; --lbl:#1f1d1a; --lbltx:#f3efe7; --acc:#2b59c3; --glass:rgba(250,248,243,.9); --tipbg:rgba(250,248,243,.98); --tipbd:rgba(31,29,26,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
.csdk[data-theme="light"][data-ui="porcelain"]{--bg:#f3f5f8; --panel:#f3f5f8; --panel2:#ffffff; --line:#e3e7ed; --line2:#ccd3dd; --bd:#dde2e9; --bd2:#d0d7e1; --txt:#161b26; --mut:#5f6b7d; --dim:#95a0b0; --hl:rgba(22,27,38,.06); --pill:rgba(22,27,38,.045); --grid:rgba(22,27,38,.05); --cross:#8a95a6; --lbl:#161b26; --lbltx:#f3f5f8; --acc:#4f5bd5; --glass:rgba(255,255,255,.9); --tipbg:rgba(255,255,255,.98); --tipbd:rgba(22,27,38,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
.csdk[data-theme="dark"][data-ui="halloween"]{--bg:#120d16; --panel:#120d16; --panel2:#19121e; --line:#241a2b; --line2:#35273e; --bd:#2c2034; --bd2:#38293f; --txt:#f2e6d8; --mut:#a8939f; --dim:#6f5f6c;
  --hl:rgba(255,200,150,.07); --pill:rgba(255,200,150,.045); --grid:rgba(255,200,150,.03); --cross:#8a6f8f; --lbl:#2e2036; --lbltx:#f2e6d8; --acc:#ff8a1f;
  --glass:rgba(18,13,22,.86); --tipbg:rgba(25,18,30,.97); --tipbd:rgba(255,200,150,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="xmas"]{--bg:#0b1311; --panel:#0b1311; --panel2:#101a17; --line:#18241f; --line2:#24352e; --bd:#1d2b26; --bd2:#263830; --txt:#eef3ee; --mut:#93a69c; --dim:#5f7268;
  --hl:rgba(220,245,230,.07); --pill:rgba(220,245,230,.045); --grid:rgba(220,245,230,.03); --cross:#6f8a7d; --lbl:#1f2f29; --lbltx:#eef3ee; --acc:#ef5350;
  --glass:rgba(11,19,17,.86); --tipbg:rgba(16,26,23,.97); --tipbd:rgba(220,245,230,.11); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="crimson"]{--bg:#000; --panel:#030000; --panel2:#070101; --line:#220909; --line2:#341111; --bd:#230a0a; --bd2:#311010; --txt:#f3e6e3; --mut:#b08c88; --dim:#6f4e4b;
  --hl:rgba(255,120,110,.07); --pill:rgba(255,120,110,.045); --grid:rgba(255,120,110,.03); --cross:#8a5a56; --lbl:#2e0f0f; --lbltx:#f3e6e3; --acc:#ff4d4d;
  --glass:rgba(6,1,1,.86); --tipbg:rgba(10,2,2,.97); --tipbd:rgba(255,120,110,.13); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.9); --shadow:0 14px 40px rgba(0,0,0,.8)}
.csdk{--cw:1px}
/* Hairline borders on high-density screens (one device pixel), a touch brighter so they still read */
@media (min-resolution:2dppx){
  .csdk{--bw:.5px}
  .csdk[data-theme="dark"]{--bd:#2a2e37; --bd2:#343944}
  .csdk[data-theme="light"]{--bd:#c9ced7; --bd2:#bfc5cf}
}

/* Readability: in dark mode (every dark terminal theme too) text and icons are pure white.
   Placed last so it wins over the theme blocks above. Opt out per chart with createChart(el, {contrast: 'normal'}). */
/* Matte Black: flat, low-sheen near-black surfaces */
.csdk[data-theme="dark"][data-ui="matte"]{--bg:#000000; --panel:#000000; --panel2:#070707; --line:#101010; --line2:#1c1c1c; --bd:#151515; --bd2:#1f1f1f; --hl:rgba(255,255,255,.06); --pill:rgba(255,255,255,.04); --grid:rgba(255,255,255,.028); --cross:#6e6e73; --lbl:#1c1c1c; --lbltx:#f5f5f7; --acc:#d4d4d8; --glass:rgba(0,0,0,.92); --tipbg:rgba(10,10,10,.97); --tipbd:rgba(255,255,255,.08); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.55); --txt:#ececee; --mut:#a1a1a6; --dim:#6e6e73}
.csdk[data-theme="dark"]:not([data-contrast="normal"]){--txt:#ffffff; --mut:#ffffff; --dim:#ffffff}
`;

  // src/theme/sdk.css
  var sdk_default = `/* Chart SDK base styles \u2014 copied from chart (1).html (.panel, .chart, #cv, legend, jump, Auto, tooltip, icons), scoped to .csdk.  */
/* Descendant rules use :where(.csdk) so they weigh the same as the source's plain rules: host CSS (like the terminal's) can restyle them. */
.csdk{position:relative;width:100%;height:100%;min-width:0;overflow:hidden;box-sizing:border-box;
  color:var(--txt);font:400 12.5px/1.3 "Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
:where(.csdk) *{box-sizing:border-box}
:where(.csdk) button{font:inherit;color:inherit}
:where(.csdk) button:focus:not(:focus-visible){outline:none}
:where(.csdk) svg.i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.25;shape-rendering:geometricPrecision;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:4;flex:none;display:block}
:where(.csdk) svg.i.s{width:17px;height:17px;stroke-width:1.4}
:where(.csdk) .cb svg.i{width:16px;height:16px}
:where(.csdk[data-theme="light"]) svg.i{stroke-width:1.4}
/* .panel */
.csdk.csdk-frame{background:var(--panel);border:var(--bw) solid var(--bd);border-radius:var(--r);transition:background .3s,border-color .3s}
.csdk:not(.csdk-frame){background:var(--panel)}
/* #cv */
.csdk-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}

/* Legend (HTML overlay) */
:where(.csdk) .legend{position:absolute;left:14px;top:12px;pointer-events:none;display:flex;flex-direction:column;gap:5px;max-width:calc(100% - 100px);z-index:2}
:where(.csdk) .l1{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
:where(.csdk) .l1 b{font-weight:600;font-size:13.5px}
:where(.csdk) .l1 .tf{color:var(--mut)}
:where(.csdk) .l1 span.v{color:var(--mut)}
:where(.csdk) .l1 span.v em{font-style:normal;margin-left:3px}
:where(.csdk) .up{color:var(--up)}.csdk .dn{color:var(--dn)}
:where(.csdk) .l2{display:flex;flex-direction:column;align-items:flex-start;gap:1px;margin-left:-7px}   /* one indicator per line, scripts stack below */
/* Collapsible indicator list */
:where(.csdk) .l2w{display:grid;grid-template-rows:1fr;opacity:1;transition:grid-template-rows .38s var(--ease2),opacity .22s linear}
:where(.csdk) .l2w>.l2{min-height:0;overflow:hidden;padding-right:2px}
:where(.csdk) .legend.lgc .l2w{grid-template-rows:0fr;opacity:0;pointer-events:none}
:where(.csdk) .lgt{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;height:20px;margin:-2px 0 0 -7px;padding:0 7px 0 4px;border:0;border-radius:4px;background:none;
  color:var(--mut);font:inherit;font-size:11px;cursor:pointer;pointer-events:auto;transition:background .15s,color .15s}
:where(.csdk) .lgt:hover{background:var(--hl);color:var(--txt)}
:where(.csdk) .lgt[hidden]{display:none}
:where(.csdk) .lgt svg{transform:rotate(180deg);transition:transform .32s var(--ease2)}
:where(.csdk) .legend.lgc .lgt{margin-top:0;background:var(--pill);box-shadow:inset 0 0 0 var(--bw) var(--bd)}
:where(.csdk) .legend.lgc .lgt svg{transform:none}
:where(.csdk) .lgt span{display:none}.csdk .legend.lgc .lgt span{display:inline}
:where(.csdk) .chip{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 3px 0 7px;border-radius:4px;color:var(--mut);font-size:11.5px;pointer-events:auto;transition:background .2s,color .2s}
:where(.csdk) .chip:hover,:where(.csdk) .chip.hov,:where(.csdk) .chip.sel{background:var(--hl);color:var(--txt)}
:where(.csdk) .chip .cv em{font-style:normal}.csdk .chip .cv em+em{margin-left:7px}
:where(.csdk) .chip.isc .cn{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where(.csdk) .chip i{width:6px;height:6px;border-radius:50%;flex:none}
:where(.csdk) .chip .cn{cursor:pointer}.csdk .chip .cv{color:var(--txt)}
:where(.csdk) .chip.off i,:where(.csdk) .chip.off .cn,:where(.csdk) .chip.off .cv{opacity:.4}
:where(.csdk) .chip .ca{display:inline-flex;align-items:center;max-width:0;overflow:hidden;opacity:0;transition:max-width .32s var(--ease2),opacity .2s}
:where(.csdk) .chip:hover .ca,:where(.csdk) .chip.hov .ca,:where(.csdk) .chip.sel .ca{max-width:80px;opacity:1}
:where(.csdk) .cb{width:20px;height:20px;padding:0;border:0;border-radius:4px;background:none;color:var(--mut);display:grid;place-items:center;cursor:pointer;flex:none;transition:background .15s,color .15s}
:where(.csdk) .cb:hover{background:var(--hl);color:var(--txt)}.csdk .cb.del:hover{color:var(--dn)}
@media (hover:none){:where(.csdk) .chip .ca{max-width:80px;opacity:1}}
/* Legend options (settings: sTitle, sChg, iTitle, iVal, lBg, ohlc) */
:where(.csdk) .legend.nottl .l1>b,:where(.csdk) .legend.nottl .l1>.tf{display:none}
:where(.csdk) .legend.nochg .l1 .chg{display:none}
:where(.csdk) .legend.noititle .chip .cn{display:none}
:where(.csdk) .legend.noival .chip .cv{display:none}
:where(.csdk) .legend.lbg .l1{align-self:flex-start;margin-left:-8px;padding:3px 8px;border-radius:4px;background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
:where(.csdk) .legend.lbg .chip:not(:hover):not(.hov):not(.sel){background:var(--glass)}
:where(.csdk) .legend.noohlc .l1 .v:not(.chg){display:none}

/* Jump to latest + Auto price scale */
:where(.csdk) .jump{position:absolute;right:76px;bottom:34px;width:30px;height:30px;border-radius:50%;border:var(--bw) solid var(--bd2);background:var(--panel2);color:var(--mut);
  display:grid;place-items:center;cursor:pointer;opacity:0;transform:translateY(6px) scale(.9);pointer-events:none;transition:opacity .18s,transform .22s var(--ease),color .1s}
:where(.csdk) .jump.show{opacity:1;transform:none;pointer-events:auto}.csdk .jump:hover{color:var(--txt)}
:where(.csdk) .autob{position:absolute;right:8px;bottom:3px;width:60px;height:18px;border:0;border-radius:4px;background:var(--pill);color:var(--mut);font-size:10.5px;cursor:pointer;
  opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .2s,transform .3s var(--ease2),background .15s,color .15s}
:where(.csdk) .autob.show{opacity:1;transform:none;pointer-events:auto}.csdk .autob:hover{background:var(--hl);color:var(--txt)}

/* Toast */
:where(.csdk) .toast{position:absolute;left:50%;bottom:44px;transform:translate(-50%,8px);background:var(--lbl);color:var(--lbltx);padding:6px 12px;border-radius:5px;font-size:11.5px;opacity:0;pointer-events:none;transition:opacity .16s,transform .22s var(--ease)}
:where(.csdk) .toast.show{opacity:1;transform:translate(-50%,0)}

/* Tooltips for anything with data-tt */
:where(.csdk) .tip{position:fixed;left:0;top:0;z-index:95;display:flex;align-items:center;gap:7px;padding:5px 9px;border-radius:5px;
  background:var(--tipbg);color:var(--txt);border:var(--bw) solid var(--tipbd);box-shadow:var(--tipsh);-webkit-backdrop-filter:blur(10px) saturate(1.3);backdrop-filter:blur(10px) saturate(1.3);
  font-size:11.5px;font-weight:500;letter-spacing:.005em;white-space:nowrap;pointer-events:none;
  opacity:0;transform:translateY(4px) scale(.94);transform-origin:var(--ax,50%) 100%;transition:opacity .1s linear,transform .16s var(--pop)}
:where(.csdk) .tip.dn{transform:translateY(-4px) scale(.94);transform-origin:var(--ax,50%) 0}
:where(.csdk) .tip.show{opacity:1;transform:none}
:where(.csdk) .tip::before{content:"";position:absolute;left:var(--ax,50%);bottom:-4.5px;width:7px;height:7px;margin-left:-3.5px;background:var(--tipbg);
  border:var(--bw) solid var(--tipbd);border-top:0;border-left:0;border-radius:0 0 1.5px 0;transform:rotate(45deg)}
:where(.csdk) .tip.dn::before{bottom:auto;top:-4.5px;transform:rotate(-135deg)}
:where(.csdk) .tip::after{content:"";position:absolute;left:14%;right:14%;top:-1px;height:1px;border-radius:1px;background:linear-gradient(90deg,transparent,var(--acc),transparent);
  opacity:.75;transform:scaleX(.15);transition:transform .16s var(--ease2)}       /* accent glint along the edge */
:where(.csdk) .tip.dn::after{top:auto;bottom:-1px}
:where(.csdk) .tip.show::after{transform:none}

/* Hover card: trader read-out of the candle / footprint cell under the pointer (src/ui/hover-card.js).
   Only theme variables, so it follows every theme and template. */
:where(.csdk) .hc{position:absolute;left:0;top:0;z-index:40;width:244px;box-sizing:border-box;padding:11px 12px 10px;border-radius:10px;
  background:var(--tipbg);border:var(--bw,1px) solid var(--tipbd);box-shadow:var(--tipsh);
  -webkit-backdrop-filter:blur(12px) saturate(1.3);backdrop-filter:blur(12px) saturate(1.3);
  color:var(--txt);font:11.5px/1.45 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;
  pointer-events:none;opacity:0;transform:translateY(4px) scale(.98);transform-origin:0 50%;
  transition:opacity .12s linear,transform .16s var(--pop,ease)}
:where(.csdk) .hc.show{opacity:1;transform:none}
:where(.csdk) .hc-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
:where(.csdk) .hc-t{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.csdk) .hc-chg{font-weight:600;flex:none}
:where(.csdk) .hc-sub{color:var(--mut);font-size:10.5px;margin-top:1px}
:where(.csdk) .hc-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
:where(.csdk) .hc-tag{padding:1px 7px;border-radius:999px;font-size:10px;font-weight:600;color:var(--txt);background:var(--pill);border:1px solid var(--line)}
:where(.csdk) .hc-tag.u{color:var(--up);background:color-mix(in srgb,var(--up) 13%,transparent);border-color:color-mix(in srgb,var(--up) 32%,transparent)}
:where(.csdk) .hc-tag.d{color:var(--dn);background:color-mix(in srgb,var(--dn) 13%,transparent);border-color:color-mix(in srgb,var(--dn) 32%,transparent)}
:where(.csdk) .hc-tag.a{color:var(--acc);background:color-mix(in srgb,var(--acc) 13%,transparent);border-color:color-mix(in srgb,var(--acc) 32%,transparent)}
:where(.csdk) .hc-ohlc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 14px;margin-top:8px;padding:6px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
:where(.csdk) .hc-ohlc div{display:flex;justify-content:space-between;align-items:baseline;gap:6px;min-width:0}
:where(.csdk) .hc-ohlc span{font-size:9.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}
:where(.csdk) .hc-ohlc b{font-weight:500;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.csdk) .hc-s{margin:9px 0 3px;font-size:9.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--dim)}
:where(.csdk) .hc-r{display:flex;justify-content:space-between;gap:12px;color:var(--mut)}
:where(.csdk) .hc-r b{color:var(--txt);font-weight:500;text-align:right}
:where(.csdk) .hc-r em{font-style:normal;color:var(--mut);font-weight:400;margin-left:3px}
:where(.csdk) .hc .hc-u{color:var(--up)}:where(.csdk) .hc .hc-d{color:var(--dn)}:where(.csdk) .hc .hc-a{color:var(--acc)}
:where(.csdk) .hc-bar{display:flex;height:5px;border-radius:3px;overflow:hidden;background:var(--pill);margin:5px 0 2px}
:where(.csdk) .hc-bar i{display:block;height:100%}
:where(.csdk) .hc-leg{display:flex;justify-content:space-between;font-size:9.5px;color:var(--dim);margin-bottom:3px}
:where(.csdk) .hc-trk{position:relative;height:4px;border-radius:2px;background:var(--pill);margin:5px 4px 4px}
:where(.csdk) .hc-trk i{position:absolute;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 2px var(--tipbg)}
:where(.csdk) .hc-trk.rsi em{position:absolute;top:0;bottom:0;border-radius:2px;background:color-mix(in srgb,var(--mut) 28%,transparent)}
:where(.csdk) .hc-read{display:grid;gap:3px}
:where(.csdk) .hc-read div{display:flex;gap:7px;align-items:flex-start;color:var(--txt)}
:where(.csdk) .hc-read div::before{content:"";flex:none;width:5px;height:5px;border-radius:50%;margin-top:5px;background:var(--mut)}
:where(.csdk) .hc-read .u::before{background:var(--up)}:where(.csdk) .hc-read .d::before{background:var(--dn)}:where(.csdk) .hc-read .a::before{background:var(--acc)}
`;

  // src/theme/themes.js
  var CSS2 = tokens_default + "\n" + sdk_default;
  function injectStyles(doc = document) {
    if (doc.getElementById("csdk-styles")) return;
    const st = doc.createElement("style");
    st.id = "csdk-styles";
    st.textContent = CSS2;
    (doc.head || doc.documentElement).prepend(st);
  }
  function readTheme(el) {
    const cs = getComputedStyle(el), g = (n) => cs.getPropertyValue(n).trim();
    return {
      panel: g("--panel"),
      txt: g("--txt"),
      mut: g("--mut"),
      dim: g("--dim"),
      grid: g("--grid"),
      line: g("--line"),
      line2: g("--line2"),
      cross: g("--cross"),
      lbl: g("--lbl"),
      lbltx: g("--lbltx"),
      acc: g("--acc"),
      panel2: g("--panel2"),
      bd2: g("--bd2")
    };
  }
  var UI_MODE = { matte: "dark", graphite: "dark", orchid: "dark", obsidian: "dark", paper: "light", porcelain: "light", halloween: "dark", crimson: "dark", xmas: "dark" };
  var PRESETS = [
    ["Default", {}, ["#089981", "#f23645"]],
    ["Midnight", { bgType: "gradient", bg1: "#0e1631", bg2: "#050507", gridCol: "#3b4a7a", gridOp: 25, upCol: "#4cc9a0", dnCol: "#f27a8c", wm: true }, ["#0e1631", "#4cc9a0"]],
    ["Ocean", { upCol: "#26a7ff", dnCol: "#ff8a3d", wickUp: "#26a7ff", wickDn: "#ff8a3d" }, ["#26a7ff", "#ff8a3d"]],
    ["Monochrome", { upCol: "#a7adb8", dnCol: "#5b6170", borderOn: true, borderUp: "#c9ced6", borderDn: "#8a909c" }, ["#a7adb8", "#5b6170"]],
    ["Nebula", {
      bgType: "gradient",
      bg1: "#0c1222",
      bg2: "#150b25",
      upCol: "#5ee0f0",
      dnCol: "#f472b6",
      wickUp: "",
      wickDn: "",
      gridCol: "#6b7bbd",
      gridOp: 12,
      crossCol: "#7c86b8",
      axisCol: "#8f97c2"
    }, ["#5ee0f0", "#f472b6", "#0c1222"], { volOp: 24 }],
    ["Phosphor", {
      bgType: "solid",
      bg1: "#0a0e0b",
      upCol: "#3ddc84",
      dnCol: "#f5a524",
      gridCol: "#3ddc84",
      gridOp: 9,
      gridStyle: "dotted",
      cross: "dotted",
      crossCol: "#3a7a52",
      axisCol: "#5fae7c"
    }, ["#3ddc84", "#f5a524", "#0a0e0b"], { volOp: 22 }],
    ["Minimal", { gridH: false, gridV: false, lastLine: false, cd: false, wick: true, crossMode: "vert" }, ["#9aa3b2", "#4b5059"]],
    ["Matte Black", { bgType: "solid", bg1: "#000000", upCol: "#3f9a84", dnCol: "#cf5a5f", wickUp: "#3f9a84", wickDn: "#cf5a5f", gridH: false, gridV: false, cross: "dashed", crossCol: "#6e6e73", axisCol: "#a1a1a6", ui: "matte" }, ["#3f9a84", "#cf5a5f", "#000000"], { volOp: 20 }],
    ["Graphite Copper", {
      bgType: "solid",
      bg1: "#1a1c21",
      upCol: "#cecece",
      dnCol: "#d97757",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#868b96",
      axisCol: "#959aa5",
      ui: "graphite"
    }, ["#cecece", "#d97757", "#1a1c21"], { volOp: 20 }],
    ["Orchid", {
      bgType: "solid",
      bg1: "#16131b",
      upCol: "#8fd9c0",
      dnCol: "#ef8fa6",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#7d7490",
      axisCol: "#9d94ab",
      ui: "orchid"
    }, ["#8fd9c0", "#ef8fa6", "#16131b"], { volOp: 22 }],
    ["Paper", {
      bgType: "solid",
      bg1: "#f3efe7",
      upCol: "#2a2723",
      dnCol: "#d9502f",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#1f1d1a",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#8c8475",
      axisCol: "#6f685c",
      ui: "paper"
    }, ["#2a2723", "#d9502f", "#f3efe7"], { volOp: 18 }],
    ["Obsidian", {
      bgType: "solid",
      bg1: "#111111",
      upCol: "#e3c07a",
      dnCol: "#7d8ba1",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#7f7a70",
      axisCol: "#9c978d",
      ui: "obsidian"
    }, ["#e3c07a", "#7d8ba1", "#111111"], { volOp: 20 }],
    ["Porcelain", {
      bgType: "solid",
      bg1: "#f3f5f8",
      upCol: "#1f9e89",
      dnCol: "#e5534b",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#161b26",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#8a95a6",
      axisCol: "#5f6b7d",
      ui: "porcelain"
    }, ["#1f9e89", "#e5534b", "#f3f5f8"], { volOp: 18 }],
    ["Crimson Noir", {
      bgType: "gradient",
      bg1: "#180101",
      bg2: "#000000",
      upCol: "#efe3d6",
      dnCol: "#e5383b",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#ff6b6b",
      gridOp: 6,
      cross: "dashed",
      crossCol: "#8a5a56",
      axisCol: "#b08c88",
      ui: "crimson"
    }, ["#efe3d6", "#e5383b", "#180101"], { volOp: 22 }],
    ["Halloween Hell", {
      bgType: "gradient",
      bg1: "#1c1024",
      bg2: "#0d0910",
      upCol: "#ff8a1f",
      dnCol: "#9d5cff",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#8a6f8f",
      axisCol: "#a8939f",
      ui: "halloween"
    }, ["#ff8a1f", "#9d5cff", "#1c1024"], { volOp: 24 }],
    ["Silent Night", {
      bgType: "gradient",
      bg1: "#10201b",
      bg2: "#070c0b",
      upCol: "#4fbf86",
      dnCol: "#e5484d",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#6f8a7d",
      axisCol: "#93a69c",
      ui: "xmas"
    }, ["#4fbf86", "#e5484d", "#10201b"], { volOp: 22 }],
    ["Candy Cane", {
      bgType: "gradient",
      bg1: "#141b26",
      bg2: "#08090d",
      upCol: "#f4efe6",
      dnCol: "#e23d4b",
      wickUp: "#f4efe6",
      wickDn: "#e23d4b",
      gridCol: "#f4efe6",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#7d8597",
      axisCol: "#9aa1b0"
    }, ["#f4efe6", "#e23d4b", "#141b26"], { volOp: 20 }],
    ["Classic", { ui: "" }, ["#089981", "#f23645", "#050505"]]
  ];
  var KEEP = [
    "tz",
    "h12",
    "aZoom",
    "momentum",
    "aScale",
    "aPrice",
    "reveal",
    "trade",
    "posLine",
    "ohlc",
    "sTitle",
    "sChg",
    "iTitle",
    "iVal",
    "lBg",
    "yLabels",
    "xLabels",
    "padTop",
    "padBot",
    "axisSize",
    "body",
    "tplScope",
    "spooky",
    "festive"
  ];

  // src/indicators/math.js
  var math_exports = {};
  __export(math_exports, {
    HLP: () => HLP,
    boll: () => boll,
    ema: () => ema,
    rsi: () => rsi,
    sma: () => sma
  });
  function sma(d, p) {
    const o = new Array(d.length).fill(null);
    let s = 0;
    for (let i = 0; i < d.length; i++) {
      s += d[i].c;
      if (i >= p) s -= d[i - p].c;
      if (i >= p - 1) o[i] = s / p;
    }
    return o;
  }
  function ema(d, p) {
    const o = new Array(d.length).fill(null);
    const k = 2 / (p + 1);
    let e = null;
    for (let i = 0; i < d.length; i++) {
      e = e == null ? d[i].c : d[i].c * k + e * (1 - k);
      if (i >= p - 1) o[i] = e;
    }
    return o;
  }
  function boll(d, p, m) {
    const U = [], M = [], Lw = [];
    for (let i = 0; i < d.length; i++) {
      if (i < p - 1) {
        U.push(null);
        M.push(null);
        Lw.push(null);
        continue;
      }
      let s = 0;
      for (let j = i - p + 1; j <= i; j++) s += d[j].c;
      const mu = s / p;
      let q = 0;
      for (let j = i - p + 1; j <= i; j++) q += (d[j].c - mu) ** 2;
      const sd = Math.sqrt(q / p);
      U.push(mu + m * sd);
      M.push(mu);
      Lw.push(mu - m * sd);
    }
    return { U, M, L: Lw };
  }
  function rsi(d, p) {
    const o = new Array(d.length).fill(null);
    let ag = 0, al = 0;
    for (let i = 1; i < d.length; i++) {
      const ch = d[i].c - d[i - 1].c, g = Math.max(ch, 0), l = Math.max(-ch, 0);
      if (i <= p) {
        ag += g / p;
        al += l / p;
      } else {
        ag = (ag * (p - 1) + g) / p;
        al = (al * (p - 1) + l) / p;
      }
      if (i >= p) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return o;
  }
  var HLP = {
    sma(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null);
      let s = 0;
      for (let i = 0; i < a.length; i++) {
        s += a[i];
        if (i >= n) s -= a[i - n];
        if (i >= n - 1) o[i] = s / n;
      }
      return o;
    },
    ema(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null), k = 2 / (n + 1);
      let e = null;
      for (let i = 0; i < a.length; i++) {
        e = e == null ? a[i] : a[i] * k + e * (1 - k);
        if (i >= n - 1) o[i] = e;
      }
      return o;
    },
    rsi(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null);
      let ag = 0, al = 0;
      for (let i = 1; i < a.length; i++) {
        const ch = a[i] - a[i - 1], g = Math.max(ch, 0), l = Math.max(-ch, 0);
        if (i <= n) {
          ag += g / n;
          al += l / n;
        } else {
          ag = (ag * (n - 1) + g) / n;
          al = (al * (n - 1) + l) / n;
        }
        if (i >= n) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
      }
      return o;
    },
    highest(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let m = -Infinity;
        for (let j = i - n + 1; j <= i; j++) if (a[j] > m) m = a[j];
        return m;
      });
    },
    lowest(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let m = Infinity;
        for (let j = i - n + 1; j <= i; j++) if (a[j] < m) m = a[j];
        return m;
      });
    },
    stdev(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let s = 0;
        for (let j = i - n + 1; j <= i; j++) s += a[j];
        const mu = s / n;
        let q = 0;
        for (let j = i - n + 1; j <= i; j++) q += (a[j] - mu) ** 2;
        return Math.sqrt(q / n);
      });
    }
  };

  // src/indicators/index.js
  var IND_KEYS = ["vol", "sma", "ema", "bb", "rsi"];
  var SW = ["#e9b44c", "#6ea8ff", "#b393ff", "#2fb58a", "#e2556a", "#f08d49", "#4fc3d9", "#9aa3b2"];
  var SCRIPT_EXAMPLES = {
    "EMA cross": `const fast = ema(close, 12);
const slow = ema(close, 26);
plot(fast, "EMA 12", "#6ea8ff");
plot(slow, "EMA 26", "#f08d49");`,
    "Donchian 20": `const hi = highest(high, 20), lo = lowest(low, 20);
plot(hi, "Upper 20", "#2fb58a");
plot(lo, "Lower 20", "#e2556a");
plot(hi.map((v, i) => v == null ? null : (v + lo[i]) / 2), "Mid", "#9aa3b2");`,
    "Bands \xB12\u03C3": `const mid = sma(close, 30), sd = stdev(close, 30);
plot(mid, "Basis", "#e9b44c");
plot(mid.map((v, i) => v == null ? null : v + 2 * sd[i]), "Upper", "#b393ff");
plot(mid.map((v, i) => v == null ? null : v - 2 * sd[i]), "Lower", "#b393ff");`
  };
  var iname = (k, cfg) => {
    const c = cfg[k];
    return k === "vol" ? "Volume" : k === "sma" ? `SMA ${c.p}` : k === "ema" ? `EMA ${c.p}` : k === "bb" ? `BB ${c.p} \xB7 ${c.m}` : `RSI ${c.p}`;
  };
  var idot = (k, cfg, up, dn) => k === "vol" ? `linear-gradient(135deg,${up} 50%,${dn} 50%)` : cfg[k].col;
  function computeCache(d, g) {
    return { sma: sma(d, g.sma.p), ema: ema(d, g.ema.p), bb: boll(d, g.bb.p, g.bb.m), rsi: rsi(d, g.rsi.p) };
  }
  function evalScript(src, d) {
    const out = [];
    const plot = (vals, name, col) => {
      if (!Array.isArray(vals) || vals.length !== d.length) throw new Error("plot() needs a series with one value per bar");
      out.push({ name: String(name || "Plot " + (out.length + 1)), col: /^#[0-9a-f]{6}$/i.test(col) ? col : SW[out.length % SW.length], vals });
    };
    new Function("open", "high", "low", "close", "volume", "plot", ...Object.keys(HLP), '"use strict";\n' + src)(d.map((b) => b.o), d.map((b) => b.h), d.map((b) => b.l), d.map((b) => b.c), d.map((b) => b.v), plot, ...Object.values(HLP));
    return out;
  }

  // src/drawings/hit-test.js
  var cur = (ch) => {
    var _a, _b;
    return (_a = ch.S.drawings)[_b = ch.S.sym.s] || (_a[_b] = []);
  };
  var anc = (ch, i, p) => ({ i, p, t: ch.S.data[0].t + i * ch.S.tf });
  function near(ch, o, x, y) {
    const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
    switch (o.type) {
      case "trend":
        return segDist(x, y, x1, y1, x2, y2) < 7;
      case "hline":
        return Math.abs(y - y1) < 6;
      case "vline":
        return Math.abs(x - x1) < 6;
      case "rect":
      case "measure":
        return x >= Math.min(x1, x2) - 4 && x <= Math.max(x1, x2) + 4 && y >= Math.min(y1, y2) - 4 && y <= Math.max(y1, y2) + 4;
      case "fib":
        return x >= Math.min(x1, x2) - 6 && x <= Math.max(x1, x2) + 6 && y >= Math.min(y1, y2) - 6 && y <= Math.max(y1, y2) + 6;
    }
    return false;
  }
  function hitTest(ch, x, y) {
    const S = ch.S;
    if (S.hide) return null;
    const s = S.sel;
    if (s && s.b) {
      if (dist(px(ch, s.a.i), py(ch, s.a.p), x, y) < 9) return { d: s, h: "a" };
      if (dist(px(ch, s.b.i), py(ch, s.b.p), x, y) < 9) return { d: s, h: "b" };
    }
    const list = cur(ch);
    for (let k = list.length - 1; k >= 0; k--) if (near(ch, list[k], x, y)) return { d: list[k], h: null };
    return null;
  }
  function dataAt(ch, x, y, snap) {
    const S = ch.S;
    let i = x / S.view.barW + S.view.start - 0.5, p = priceAt(ch, Math.min(y, ch.L.mh));
    if (snap) {
      i = Math.round(i);
      if (S.magnet) {
        const bar = S.data[i];
        if (bar) {
          let best = null, bd = 24;
          for (const k of ["o", "h", "l", "c"]) {
            const dd = Math.abs(py(ch, bar[k]) - y);
            if (dd < bd) {
              bd = dd;
              best = bar[k];
            }
          }
          if (best != null) p = best;
        }
      }
    }
    return anc(ch, i, p);
  }
  function reanchor(ch) {
    const S = ch.S;
    if (!S.data.length) return;
    for (const list of Object.values(S.drawings)) for (const o of list) for (const q of [o.a, o.b]) if (q && q.t != null) q.i = (q.t - S.data[0].t) / S.tf;
  }

  // src/drawings/history.js
  function remember(ch, snap) {
    var _a, _b;
    const S = ch.S, u = (_a = S.undo)[_b = S.sym.s] || (_a[_b] = []);
    u.push(snap ?? JSON.stringify(cur(ch)));
    if (u.length > 60) u.shift();
  }
  function undo(ch) {
    const S = ch.S, u = S.undo[S.sym.s];
    if (!u || !u.length) return false;
    S.drawings[S.sym.s] = JSON.parse(u.pop());
    S.sel = null;
    S.hov = null;
    S.creating = null;
    S.drag = null;
    ch.dirty = true;
    return true;
  }

  // src/interaction/pointer.js
  function attachPointer(ch) {
    const cv = ch.canvas, M = ch.M, S = ch.S, L = ch.L, doc = ch.doc;
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      M.x = e.clientX - r.left;
      M.y = e.clientY - r.top;
      M.in = true;
    };
    const inPlot = () => M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - AXH;
    const onYAxis = () => M.x > L.pw && M.x <= L.W && M.y >= 0 && M.y <= L.H - AXH;
    const onXAxis = () => M.y > L.H - AXH && M.x >= 0 && M.x <= L.pw;
    const dirty = () => {
      ch.dirty = true;
    };
    const hook = (name, ...args) => {
      for (const h of ch._hooks) if (h[name] && h[name](...args)) return true;
      return false;
    };
    const hookVal = (name, ...args) => {
      for (const h of ch._hooks) if (h[name]) {
        const v = h[name](...args);
        if (v) return v;
      }
      return null;
    };
    const capture = (e) => {
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {
      }
    };
    function yZoom(a) {
      if (!S.yfix) S.yfix = { mn: ch.R.mn, mx: ch.R.mx };
      const f = Math.exp(a), mid = (S.yfix.mn + S.yfix.mx) / 2, half = (S.yfix.mx - S.yfix.mn) / 2 * f;
      S.yfix = { mn: mid - half, mx: mid + half };
      dirty();
    }
    function updCursor() {
      if (!M.in) {
        cv.style.cursor = "crosshair";
        return;
      }
      const dr = S.drag;
      let c = hookVal("cursor", M, dr) || "crosshair";
      if (c !== "crosshair") {
        cv.style.cursor = c;
        return;
      }
      if (dr) {
        c = dr.mode === "pan" ? "grabbing" : dr.mode === "yscale" ? "ns-resize" : dr.mode === "xscale" ? "ew-resize" : "crosshair";
      } else if (onYAxis()) c = "ns-resize";
      else if (onXAxis()) c = "ew-resize";
      else if (!inPlot()) c = "default";
      else if (S.tool === "cursor" && !S.creating && hitTest(ch, M.x, M.y)) c = "pointer";
      cv.style.cursor = c;
    }
    ch._updCursor = updCursor;
    function finish(p) {
      const o = S.creating;
      o.b = p;
      delete o.stage;
      const obj = { id: Date.now() + Math.random(), type: o.type, a: o.a, b: o.b };
      remember(ch);
      cur(ch).push(obj);
      S.sel = obj;
      S.creating = null;
      ch.emit("drawing", { action: "add", drawing: JSON.parse(JSON.stringify(obj)) });
      ch.setTool("cursor");
    }
    function hit() {
      if (!inPlot() || !S.data.length) return null;
      const n = S.data.length, idx = Math.round(M.x / S.view.barW + S.view.start - 0.5);
      const i = clamp(idx, 0, n - 1);
      return { x: M.x, y: M.y, index: idx, time: timeAt(ch, idx), price: M.y <= L.mh ? priceAt(ch, M.y) : null, bar: idx === i ? { ...S.data[i] } : null };
    }
    ch._hit = hit;
    const down = (e) => {
      if (e.button !== 0 || !S.data.length) return;
      pos(e);
      S.zt = null;
      S.inertia = null;
      if (hook("down", M, e)) return;
      if (onYAxis()) {
        capture(e);
        if (!S.yfix) S.yfix = { mn: ch.R.mn, mx: ch.R.mx };
        S.drag = { mode: "yscale", sy: M.y, fix: { ...S.yfix } };
        updCursor();
        dirty();
        return;
      }
      if (onXAxis()) {
        capture(e);
        const v = S.view;
        S.tween = null;
        S.drag = { mode: "xscale", sx: M.x, bw: v.barW, end: v.start + L.pw / v.barW };
        updCursor();
        return;
      }
      if (!inPlot()) return;
      capture(e);
      if (S.creating && S.creating.stage === "await") {
        finish(dataAt(ch, M.x, M.y, true));
        return;
      }
      if (S.tool === "cursor" && hook("plotDown", M, e)) {
        dirty();
        return;
      }
      if (S.tool !== "cursor") {
        const p = dataAt(ch, M.x, M.y, true);
        if (S.tool === "hline" || S.tool === "vline") {
          const obj = { id: Date.now() + Math.random(), type: S.tool, a: p };
          remember(ch);
          cur(ch).push(obj);
          S.sel = obj;
          ch.emit("drawing", { action: "add", drawing: JSON.parse(JSON.stringify(obj)) });
          ch.setTool("cursor");
          return;
        }
        S.creating = { type: S.tool, a: p, b: p, stage: "drag", sx: M.x, sy: M.y };
        dirty();
        return;
      }
      const h = hitTest(ch, M.x, M.y);
      if (h) {
        S.sel = h.d;
        const snap = JSON.stringify(cur(ch));
        S.drag = h.h ? { mode: "handle", d: h.d, h: h.h, snap } : { mode: "move", d: h.d, last: dataAt(ch, M.x, M.y, false), snap };
      } else {
        S.sel = null;
        S.drag = { mode: "pan", sx: M.x, sy: M.y, start: S.view.start, fix: S.yfix ? { ...S.yfix } : null, moved: 0 };
        S.tween = null;
        updCursor();
      }
      dirty();
    };
    const move = (e) => {
      pos(e);
      dirty();
      const dr = S.drag;
      if (dr) {
        if (dr.mode === "pan") {
          dr.moved = Math.max(dr.moved, Math.hypot(M.x - dr.sx, M.y - dr.sy));
          S.view.start = dr.start - (M.x - dr.sx) / S.view.barW;
          clampView(ch);
          (dr.hist || (dr.hist = [])).push([performance.now(), S.view.start]);
          if (dr.hist.length > 8) dr.hist.shift();
          if (dr.fix) {
            const k = (dr.fix.mx - dr.fix.mn) / L.mh * (M.y - dr.sy);
            S.yfix = { mn: dr.fix.mn + k, mx: dr.fix.mx + k };
          }
        } else if (dr.mode === "yscale") {
          const k = Math.exp((M.y - dr.sy) * 6e-3), mid = (dr.fix.mn + dr.fix.mx) / 2, half = (dr.fix.mx - dr.fix.mn) / 2 * k;
          S.yfix = { mn: mid - half, mx: mid + half };
        } else if (dr.mode === "xscale") {
          const v = S.view, nb = clamp(dr.bw * Math.exp((M.x - dr.sx) * 5e-3), 1.5, maxBarW(ch));
          v.barW = nb;
          v.start = dr.end - L.pw / nb;
          clampView(ch);
        } else if (dr.mode === "handle") {
          dr.d[dr.h] = dataAt(ch, M.x, M.y, true);
        } else if (!["pan", "yscale", "xscale", "handle", "move"].includes(dr.mode)) hook("drag", M, dr);
        if (dr.mode === "move") {
          const q = dataAt(ch, M.x, M.y, false), di = q.i - dr.last.i, dp = q.p - dr.last.p;
          dr.d.a = anc(ch, dr.d.a.i + di, dr.d.a.p + dp);
          if (dr.d.b) dr.d.b = anc(ch, dr.d.b.i + di, dr.d.b.p + dp);
          dr.last = q;
        }
      } else if (S.creating) {
        S.creating.b = dataAt(ch, M.x, M.y, true);
      }
      S.hov = !dr && !S.creating && S.tool === "cursor" && inPlot() ? (hitTest(ch, M.x, M.y) || {}).d || null : null;
      hook("move", M, e);
      updCursor();
      ch.emit("crosshair", hit());
    };
    const up = () => {
      const dr = S.drag;
      if (dr) hook("up", dr);
      if (dr) {
        if (dr.snap && JSON.stringify(cur(ch)) !== dr.snap) {
          remember(ch, dr.snap);
          ch.emit("drawing", { action: "change", drawing: JSON.parse(JSON.stringify(dr.d)) });
        }
        const hs = dr.mode === "pan" && ch.ST.momentum && !ch.reduce && dr.hist;
        if (hs) {
          const now = performance.now(), h = hs.filter((x) => now - x[0] < 90);
          if (h.length > 1) {
            const vel = (h[h.length - 1][1] - h[0][1]) / Math.max(8, h[h.length - 1][0] - h[0][0]);
            if (Math.abs(vel * S.view.barW) > 0.25) S.inertia = { v: vel };
          }
        }
        if (dr.mode === "pan" && dr.moved < 4) {
          const h = hit();
          if (h) ch.emit("click", h);
        }
        S.drag = null;
        updCursor();
      }
      const o = S.creating;
      if (o && o.stage === "drag") {
        if (dist(M.x, M.y, o.sx, o.sy) > 6) finish(dataAt(ch, M.x, M.y, true));
        else o.stage = "await";
      }
      dirty();
    };
    const leave = (e) => {
      if (!S.drag) {
        M.in = false;
        S.hov = null;
        dirty();
        ch.emit("crosshair", null);
      }
      hook("leave", e);
    };
    const dbl = (e) => {
      pos(e);
      if (inPlot() && hook("dblclick", M, e)) return;
      if (onYAxis()) {
        S.yfix = null;
        dirty();
      } else if (onXAxis()) {
        resetView(ch);
      }
    };
    const wheel = (e) => {
      e.preventDefault();
      pos(e);
      if (onYAxis()) {
        yZoom(e.deltaY * 16e-4);
        return;
      }
      const v = S.view;
      S.tween = null;
      S.inertia = null;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !e.ctrlKey) {
        S.zt = null;
        v.start += e.deltaX / v.barW;
      } else {
        const f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 16e-4)), ax = clamp(M.x, 0, L.pw);
        if (ch.ST.aZoom && !ch.reduce) {
          const z = S.zt && Math.abs(S.zt.ax - ax) < 2 ? S.zt : { w: v.barW, idx: ax / v.barW + v.start, ax };
          z.w = clamp(z.w * f, 1.5, maxBarW(ch));
          S.zt = z;
        } else {
          const idx = ax / v.barW + v.start;
          v.barW = clamp(v.barW * f, 1.5, maxBarW(ch));
          v.start = idx - ax / v.barW;
        }
      }
      clampView(ch);
      dirty();
    };
    let active = false;
    const docDown = (e) => {
      active = ch.root.contains(e.target);
    };
    const key = (e) => {
      if (!active || ch.opts.keyboard === false) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        ch.undo();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && S.sel) {
        e.preventDefault();
        ch.deleteSelected();
      } else if (e.key === "Escape") {
        S.creating = null;
        S.sel = null;
        ch.setTool("cursor");
      }
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("pointerleave", leave);
    cv.addEventListener("dblclick", dbl);
    cv.addEventListener("wheel", wheel, { passive: false });
    doc.addEventListener("pointerdown", docDown, true);
    doc.addEventListener("keydown", key);
    return () => {
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      cv.removeEventListener("pointerleave", leave);
      cv.removeEventListener("dblclick", dbl);
      cv.removeEventListener("wheel", wheel);
      doc.removeEventListener("pointerdown", docDown, true);
      doc.removeEventListener("keydown", key);
    };
  }

  // src/core/format.js
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var TZS = [
    ["local", "Local"],
    ["UTC", "UTC"],
    ["America/New_York", "New York"],
    ["America/Chicago", "Chicago"],
    ["Europe/London", "London"],
    ["Europe/Berlin", "Frankfurt"],
    ["Asia/Dubai", "Dubai"],
    ["Asia/Kolkata", "Kolkata"],
    ["Asia/Singapore", "Singapore"],
    ["Asia/Hong_Kong", "Hong Kong"],
    ["Asia/Tokyo", "Tokyo"],
    ["Australia/Sydney", "Sydney"]
  ];
  var fmtP = (v, dec = 2) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  var fmtV = (v) => v >= 1e9 ? (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? (v / 1e6).toFixed(2) + "M" : v >= 1e3 ? (v / 1e3).toFixed(2) + "K" : v.toFixed(0);
  var tzF = {};
  var tpMemo = /* @__PURE__ */ new Map();
  function tp(t, tz = "local") {
    const key = tz + t;
    let r = tpMemo.get(key);
    if (r) return r;
    if (tz === "local") {
      const d = new Date(t);
      r = { Y: d.getFullYear(), M: d.getMonth(), D: d.getDate(), h: d.getHours(), m: d.getMinutes(), s: d.getSeconds(), w: d.getDay() };
    } else {
      try {
        const f = tzF[tz] || (tzF[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", weekday: "short" }));
        const o = {};
        for (const x of f.formatToParts(t)) o[x.type] = x.value;
        r = { Y: +o.year, M: o.month - 1, D: +o.day, h: +o.hour % 24, m: +o.minute, s: +o.second, w: DOW.indexOf(o.weekday) };
      } catch (_) {
        return tp(t, "local");
      }
    }
    if (tpMemo.size > 600) tpMemo.clear();
    tpMemo.set(key, r);
    return r;
  }
  function hm(d, full, h12) {
    if (!h12) return pad(d.h) + ":" + pad(d.m);
    return (d.h % 12 || 12) + ":" + pad(d.m) + (full ? d.h < 12 ? " AM" : " PM" : d.h < 12 ? "a" : "p");
  }
  function fmtTick(t, prev, tfMs, st) {
    const d = tp(t, st.tz), q = prev != null ? tp(prev, st.tz) : null;
    if (tfMs < 864e5) {
      if (q && q.D !== d.D) return d.D + " " + MON[d.M];
      return hm(d, false, st.h12);
    }
    return q && q.Y !== d.Y ? String(d.Y) : d.D + " " + MON[d.M];
  }
  function fmtFull(t, tfMs, st) {
    const d = tp(t, st.tz), base = DOW[d.w] + " " + d.D + " " + MON[d.M] + " '" + String(d.Y).slice(2);
    return tfMs < 864e5 ? base + "  " + hm(d, true, st.h12) : base;
  }
  function countdown(lastT, tfMs, now = Date.now()) {
    const left = Math.max(0, lastT + tfMs - now), s = Math.floor(left / 1e3);
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sc = s % 60;
    return d ? d + "d " + pad(h) + "h" : h ? pad(h) + ":" + pad(m) + ":" + pad(sc) : pad(m) + ":" + pad(sc);
  }

  // src/theme/icons.js
  var P = {
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
    eye2: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    cursor: '<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',
    trend: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="m6.5 17.5 11-11"/>',
    hline: '<circle cx="12" cy="12" r="3"/><line x1="3" x2="9" y1="12" y2="12"/><line x1="15" x2="21" y1="12" y2="12"/>',
    vline: '<path d="M12 3v6"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6"/>',
    rect: '<rect width="20" height="12" x="2" y="6" rx="2"/>',
    fib: '<path d="M3 12h18"/><path d="M3 18h18"/><path d="M3 6h18"/>',
    measure: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    magnet: '<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/><path class="slash" d="m2 2 20 20"/>',
    live: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>'
  };
  var ICON_NAMES = Object.keys(P);
  var icon = (name, cls2 = "i s") => `<svg class="${cls2}" viewBox="0 0 24 24" aria-hidden="true">${P[name]}</svg>`;

  // src/ui/legend.js
  var esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  var TKEY = /^(?:Ctrl|⌘|Cmd|Shift|Alt|Esc|Del|Enter|Tab)\b/;
  var tipHTML = (t) => t.split(/\s+·\s+/).map((p, i) => TKEY.test(p) ? `<span class="tk">${p.split(/\s*\+\s*/).map((k) => `<kbd>${esc(k)}</kbd>`).join("")}</span>` : i ? `<span class="tm">${esc(p)}</span>` : `<span>${esc(p)}</span>`).join("");
  function createLegend(ch) {
    const root = ch.root, doc = ch.doc;
    const wrap = doc.createElement("div");
    wrap.innerHTML = `<div class="legend"><div class="l1"></div><div class="l2w"><div class="l2"></div></div><button class="lgt" data-tt="Collapse indicators" aria-expanded="true">${icon("chev")}<span class="lgcnt"></span></button></div><button class="jump" title="Jump to latest">${icon("right")}</button><button class="autob" title="Reset price scale to auto">Auto</button><div class="toast" role="status"></div><div class="tip" role="tooltip"></div>`;
    const els = [...wrap.children];
    for (const el of els) root.appendChild(el);
    const [lg, jump, autoB, toastEl, tip] = els;
    let toastT = 0;
    function toast(msg) {
      if (ch.opts.toasts === false) return;
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastT);
      toastT = setTimeout(() => toastEl.classList.remove("show"), 1400);
    }
    const l1 = lg.querySelector(".l1"), l2 = lg.querySelector(".l2"), lgTog = lg.querySelector(".lgt"), lgCnt = lg.querySelector(".lgcnt");
    if (ch.opts.legend === false) lg.style.display = "none";
    let lastKey = "";
    function items() {
      const S = ch.S, selK = api.selKey ? api.selKey() : null;
      const out = IND_KEYS.filter((x) => S.ind[x]).map((k) => ({ k, name: iname(k, S.cfg), dot: idot(k, S.cfg, ch.ST.upCol, ch.ST.dnCol), off: !!S.hid[k], sel: selK === k }));
      for (const s of S.scripts) out.push({ k: "s:" + s.id, name: s.name, dot: (s.plots[0] || {}).col || ch.C.acc, off: s.hid, sel: false, script: s });
      return out;
    }
    function chipHTML(it) {
      const off = it.off, n = esc(it.name), sc = !!it.script;
      const cv = sc ? it.script.plots.map((p, j) => `<em data-pi="${j}" style="color:${p.col}"></em>`).join("") : "";
      return `<span class="chip${sc ? " isc" : ""}${off ? " off" : ""}${it.sel ? " sel" : ""}" data-k="${esc(it.k)}"><i style="background:${it.dot}"></i><span class="cn" data-act="cfg">${n}</span><span class="cv" data-v="${esc(it.k)}">${cv}</span><span class="ca"><button class="cb" data-act="eye" data-tt="${off ? "Show" : "Hide"}" aria-label="${off ? "Show" : "Hide"} ${n}">${icon(off ? "eyeoff" : "eye2")}</button><button class="cb" data-act="cfg" data-tt="${sc ? "Edit script" : "Settings"}" aria-label="${n} ${sc ? "edit" : "settings"}">${icon(sc ? "code" : "gear")}</button><button class="cb del" data-act="del" data-tt="Remove" aria-label="Remove ${n}">${icon("trash")}</button></span></span>`;
    }
    function syncChips() {
      const its = items(), want = new Set(its.map((x) => x.k));
      for (const el of [...l2.children]) if (!want.has(el.dataset.k)) el.remove();
      its.forEach((it, idx) => {
        const sig = JSON.stringify([it.name, it.dot, it.off, it.sel, it.script ? it.script.plots.map((p) => p.col) : 0]);
        let el = [...l2.children].find((x) => x.dataset.k === it.k);
        const t = doc.createElement("template");
        if (!el) {
          t.innerHTML = chipHTML(it);
          el = t.content.firstChild;
        } else if (el._sig !== sig) {
          t.innerHTML = chipHTML(it);
          const hov = el.classList.contains("hov");
          el.className = t.content.firstChild.className;
          if (hov) el.classList.add("hov");
          el.innerHTML = t.content.firstChild.innerHTML;
        }
        el._sig = sig;
        if (l2.children[idx] !== el) l2.insertBefore(el, l2.children[idx] || null);
      });
    }
    function sync(force) {
      const S = ch.S, M = ch.M, L = ch.L, n = S.data.length;
      if (force) lastKey = "";
      if (!n) {
        l1.innerHTML = "";
        return;
      }
      let i = n - 1;
      if (M.in && M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - 24) i = clamp(Math.round(M.x / S.view.barW + S.view.start - 0.5), 0, n - 1);
      const key = i + "|" + S.data[i].c + "|" + S.type + S.sym.s + S.tf + JSON.stringify([S.ind, S.cfg, S.hid, S.scripts.map((s) => [s.id, s.name, s.hid, s.plots.length])]) + ch.ST.upCol + ch.ST.dnCol + (api.selKey ? api.selKey() : "");
      if (key === lastKey) return;
      lastKey = key;
      const dec = S.sym.dec, b = S.data[i], pv = S.data[i - 1] || b, chg = b.c - pv.c, pc = chg / pv.c * 100, k = chg >= 0 ? "up" : "dn";
      const v = (lbl, val2) => `<span class="v">${lbl}<em class="${k}">${val2}</em></span>`;
      l1.innerHTML = `<b>${esc(S.sym.s || "")}</b><span class="tf">${tfLabel(S.tf)}</span>` + v("O", fmtP(b.o, dec)) + v("H", fmtP(b.h, dec)) + v("L", fmtP(b.l, dec)) + v("C", fmtP(b.c, dec)) + `<span class="v chg"><em class="${k}">${chg >= 0 ? "+" : ""}${fmtP(chg, dec)} (${pc >= 0 ? "+" : ""}${pc.toFixed(2)}%)</em></span>`;
      syncChips();
      const cnt = l2.children.length;
      lgTog.hidden = !cnt;
      lgCnt.textContent = cnt + (cnt === 1 ? " indicator" : " indicators");
      const val = (a, d = dec) => a[i] == null ? "\u2014" : fmtP(a[i], d);
      const vals = { vol: fmtV(b.v), sma: val(S.cache.sma), ema: val(S.cache.ema), bb: val(S.cache.bb.M), rsi: val(S.cache.rsi, 1) };
      for (const x of IND_KEYS) if (S.ind[x]) {
        const el = l2.querySelector(`[data-v="${x}"]`);
        if (el) el.textContent = vals[x];
      }
      for (const s of S.scripts) {
        const el = l2.querySelector(`[data-v="s:${CSS.escape(String(s.id))}"]`);
        if (!el) continue;
        s.plots.forEach((p, j) => {
          const em = el.children[j];
          if (em) em.textContent = val(p.vals);
        });
      }
    }
    function syncClasses() {
      const ST = ch.ST, c = lg.classList;
      c.toggle("noohlc", !ST.ohlc);
      c.toggle("nottl", !ST.sTitle);
      c.toggle("nochg", !ST.sChg);
      c.toggle("noititle", !ST.iTitle);
      c.toggle("noival", !ST.iVal);
      c.toggle("lbg", ST.lBg);
    }
    function setCollapsed(on) {
      lg.classList.toggle("lgc", on);
      lgTog.dataset.tt = on ? "Show indicators" : "Collapse indicators";
      lgTog.setAttribute("aria-expanded", !on);
    }
    const onTog = () => {
      hideTip();
      setCollapsed(!lg.classList.contains("lgc"));
      ch.emit("legendcollapse", lg.classList.contains("lgc"));
    };
    lgTog.addEventListener("click", onTog);
    l2.addEventListener("pointerover", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      clearTimeout(c._ht);
      c.classList.add("hov");
      for (const o of l2.children) if (o !== c && o.classList.contains("hov")) {
        clearTimeout(o._ht);
        o.classList.remove("hov");
      }
    });
    l2.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".chip");
      if (!c || c.contains(e.relatedTarget)) return;
      clearTimeout(c._ht);
      c._ht = setTimeout(() => c.classList.remove("hov"), 380);
    });
    l2.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const chip2 = b.closest(".chip");
      ch._legendAction(chip2.dataset.k, b.dataset.act, chip2);
    });
    jump.addEventListener("click", () => ch.scrollToLatest());
    autoB.addEventListener("click", () => ch.resetPriceScale());
    let tipT = 0, tipEl = null;
    function showTip(el) {
      if (!el || !el.isConnected || !el.dataset.tt) return;
      tip.innerHTML = tipHTML(el.dataset.tt);
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, iw = doc.defaultView.innerWidth;
      let y = r.top - h - 9, dn = false;
      if (y < 6) {
        y = r.bottom + 9;
        dn = true;
      }
      const x = clamp(r.left + r.width / 2 - w / 2, 6, iw - w - 6);
      tip.classList.toggle("dn", dn);
      tip.style.setProperty("--ax", clamp(r.left + r.width / 2 - x, 9, w - 9) + "px");
      tip.style.left = x + "px";
      tip.style.top = y + "px";
      tip.classList.add("show");
    }
    function hideTip() {
      clearTimeout(tipT);
      tipEl = null;
      tip.classList.remove("show");
    }
    const onOver = (e) => {
      const el = e.target.closest && e.target.closest("[data-tt]");
      if (el === tipEl) return;
      hideTip();
      if (!el || e.pointerType === "touch") return;
      tipEl = el;
      tipT = setTimeout(() => showTip(el), 420);
    };
    if (ch.opts.tooltips !== false) {
      root.addEventListener("pointerover", onOver);
      root.addEventListener("pointerdown", hideTip, true);
      root.addEventListener("pointerleave", hideTip);
    }
    function frame() {
      const S = ch.S, n = S.data.length;
      jump.classList.toggle("show", !!(n && (n - 1 + 0.5 - S.view.start) * S.view.barW > ch.L.pw));
      autoB.classList.toggle("show", !!S.yfix);
    }
    function destroy() {
      hideTip();
      clearTimeout(toastT);
      for (const el of els) el.remove();
    }
    syncClasses();
    const api = {
      sync,
      syncClasses,
      setCollapsed,
      isCollapsed: () => lg.classList.contains("lgc"),
      frame,
      destroy,
      hideTip,
      toast,
      invalidate: () => {
        lastKey = "";
      },
      selKey: null,
      // host sets a () => key function to mark one chip as selected (e.g. its settings popup is open)
      el: lg
    };
    return api;
  }

  // src/orderflow/compute.js
  var floorDiv = (k, m) => Math.floor(k / m);
  function valueArea(rowsDesc, pocIdx, total, pct2) {
    let lo = pocIdx, hi = pocIdx, acc = rowsDesc[pocIdx].v;
    const goal = total * pct2;
    while (acc < goal && (lo < rowsDesc.length - 1 || hi > 0)) {
      const up = hi > 0 ? rowsDesc[hi - 1].v : -1, dn = lo < rowsDesc.length - 1 ? rowsDesc[lo + 1].v : -1;
      if (up >= dn) {
        hi--;
        acc += up;
      } else {
        lo++;
        acc += dn;
      }
    }
    return { vah: rowsDesc[hi].r, val: rowsDesc[lo].r };
  }
  function barRows(bar, mult, opt) {
    const key = mult + "|" + opt.ratio + "|" + opt.minImb + "|" + opt.minFrac + "|" + opt.va;
    const cc = bar._c;
    if (cc && cc.ver === bar.ver && cc.key === key) return cc;
    const byR = /* @__PURE__ */ new Map();
    for (const [k, x] of bar.rows) {
      const r = floorDiv(k, mult);
      let o = byR.get(r);
      if (!o) {
        o = { r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false };
        byR.set(r, o);
      }
      o.b += x.b;
      o.a += x.a;
    }
    const hR = floorDiv(bar.h, mult), lR = floorDiv(bar.l, mult);
    for (let r = lR; r <= hR; r++) if (!byR.has(r)) byR.set(r, { r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false });
    const rows = [...byR.values()].sort((x, y) => y.r - x.r);
    let max = 0, maxD = 0, pocIdx = 0, total = 0, imbA = 0, imbB = 0;
    rows.forEach((o, i) => {
      o.v = o.a + o.b;
      o.d = o.a - o.b;
      total += o.v;
      if (o.v > max) {
        max = o.v;
        pocIdx = i;
      }
      if (Math.abs(o.d) > maxD) maxD = Math.abs(o.d);
    });
    const minI = Math.max(opt.minImb || 0, (opt.minFrac || 0) * total), floor = Math.max(minI * 0.05, 1e-9);
    for (const o of rows) {
      const below = byR.get(o.r - 1), above = byR.get(o.r + 1);
      if (o.a >= minI && o.a >= opt.ratio * Math.max(below ? below.b : 0, floor)) {
        o.ai = true;
        imbA++;
      }
      if (o.b >= minI && o.b >= opt.ratio * Math.max(above ? above.a : 0, floor)) {
        o.bi = true;
        imbB++;
      }
    }
    const va = rows.length ? valueArea(rows, pocIdx, total, opt.va) : { vah: hR, val: lR };
    const out = {
      ver: bar.ver,
      key,
      rows,
      byR,
      max: max || 1,
      maxD: maxD || 1,
      poc: rows.length ? rows[pocIdx].r : hR,
      vah: va.vah,
      val: va.val,
      o: floorDiv(bar.o, mult),
      h: hR,
      l: lR,
      c: floorDiv(bar.c, mult),
      imbA,
      imbB
    };
    bar._c = out;
    return out;
  }
  function stackedZones(bars, mult, opt, minRun = 3) {
    const zones = [];
    for (let i = 0; i < bars.length; i++) {
      const R = barRows(bars[i], mult, opt), asc = [...R.rows].reverse();
      for (const side of ["ai", "bi"]) {
        let start = null;
        for (let j = 0; j <= asc.length; j++) {
          const on = j < asc.length && asc[j][side];
          if (on && start == null) start = j;
          if (!on && start != null) {
            if (j - start >= minRun) zones.push({ i, end: -1, lo: asc[start].r, hi: asc[j - 1].r, buy: side === "ai" });
            start = null;
          }
        }
      }
    }
    for (const z of zones) {
      for (let j = z.i + 1; j < bars.length; j++) {
        const R = barRows(bars[j], mult, opt);
        if (z.buy ? R.l < z.lo : R.h > z.hi) {
          z.end = j;
          break;
        }
      }
    }
    return zones;
  }

  // src/render/footprint.js
  var FP_MIN_BAR = 22;
  var MULTS = [1, 2, 4, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3];
  var OPT = { ratio: 3, minImb: 0, minFrac: 4e-3, va: 0.7 };
  var FONT = "Inter, system-ui, sans-serif";
  var fmtQ = (v) => {
    const a = Math.abs(v);
    return a >= 1e9 ? (v / 1e9).toFixed(1) + "B" : a >= 1e6 ? (v / 1e6).toFixed(1) + "M" : a >= 1e4 ? Math.round(v / 1e3) + "K" : a >= 1e3 ? (v / 1e3).toFixed(1) + "K" : a >= 10 || a === 0 ? String(Math.round(v)) : v.toFixed(1);
  };
  var fmtS = (v) => (v > 0 ? "+" : "") + fmtQ(v);
  function state(ch) {
    const S = ch.S, tickSet = +ch.ST.fpTick || 0;
    let st = ch._fp;
    if (!st || st.data !== S.data || st.sym !== S.sym.s || st.tickSet !== tickSet) {
      st = ch._fp = { data: S.data, sym: S.sym.s, tickSet, tick: tickSet > 0 ? tickSet : baseTick(S.data), bars: /* @__PURE__ */ new Map(), mult: 0 };
    }
    return st;
  }
  function fpBar(st, b) {
    const sig = b.o + "|" + b.h + "|" + b.l + "|" + b.c + "|" + b.v + "|" + (b.levels ? b.levels.length : 0);
    let e = st.bars.get(b.t);
    if (!e || e.sig !== sig) {
      e = { sig, bar: footprintBar(b, st.tick) };
      st.bars.set(b.t, e);
    }
    return e.bar;
  }
  function rowMult(ch, st) {
    const d = ch.S.data, p = d[d.length - 1].c;
    const unit = Math.abs(py(ch, p) - py(ch, p + st.tick)) || 1e-6;
    const ok = (m) => unit * m >= 12 && unit * m <= 40;
    if (!st.mult || !ok(st.mult)) st.mult = MULTS.find((m) => unit * m >= 15) || MULTS[MULTS.length - 1];
    return { mult: st.mult, rowPx: unit * st.mult };
  }
  function footprintAt(ch, i, price) {
    const d = ch.S.data, b = d[i];
    if (!b || ch.S.view.barW < FP_MIN_BAR) return null;
    const st = state(ch);
    if (!st.mult) rowMult(ch, st);
    const step = st.tick * st.mult, fb = fpBar(st, b), R = barRows(fb, st.mult, OPT);
    const row2 = price == null ? null : R.byR.get(Math.floor(price / step)) || null;
    return { R, row: row2, step, bar: fb, tick: st.tick, ratio: OPT.ratio };
  }
  function drawFootprint(ch, f) {
    const bw = ch.S.view.barW;
    if (bw < FP_MIN_BAR) return false;
    const { c, a, b, d, prog, anim, bgFill } = f, { pw, mh } = ch.L, C = ch.C, M = ch.M, type = ch.S.type;
    const st = state(ch), { mult, rowPx } = rowMult(ch, st), step = st.tick * mult;
    const UP = hex6(f.UP), DN = hex6(f.DN), ACC = hex6(C.acc), TXT = hex6(C.txt), MUT = hex6(C.mut || C.txt);
    const Y = (r) => Math.round(py(ch, r * step));
    const gapR = rowPx > 6 ? 1 : 0;
    const fs = clamp(rowPx * 0.64, 8.5, 12);
    const heat = (x) => 0.07 + 0.5 * Math.pow(clamp(x, 0, 1), 0.8);
    const a0 = Math.max(0, a - 80), fps = [];
    for (let i = a0; i <= b; i++) fps.push(fpBar(st, d[i]));
    for (const z of stackedZones(fps, mult, OPT)) {
      const zi = z.i + a0, end = z.end >= 0 ? z.end + a0 : -1;
      if (end >= 0 && end < a) continue;
      const x0 = px(ch, zi) + bw / 2, x1 = end >= 0 ? px(ch, end) : pw;
      if (x1 <= x0 || x0 > pw) continue;
      const yT = Y(z.hi + 1), yB = Y(z.lo), col = z.buy ? UP : DN;
      const gr = c.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, rgba(col, 0.16));
      gr.addColorStop(1, rgba(col, end >= 0 ? 0.03 : 0.07));
      c.fillStyle = gr;
      c.fillRect(x0, yT, x1 - x0, yB - yT);
      c.fillStyle = rgba(col, 0.5);
      c.fillRect(x0, yT, x1 - x0, 1);
      c.fillRect(x0, yB - 1, x1 - x0, 1);
      c.fillRect(x0, yT, 2, yB - yT);
    }
    for (let i = a; i <= b; i++) {
      const p = prog(i);
      if (p <= 0) continue;
      if (anim) c.globalAlpha = Math.min(1, p * 1.6);
      const bar = d[i], fb = fpBar(st, bar), R = barRows(fb, mult, OPT);
      const up = bar.c >= bar.o, col = up ? UP : DN;
      const gap = clamp(bw * 0.1, 2, 12), sx = px(ch, i) - bw / 2 + gap / 2, cw = bw - gap;
      const stripW = clamp(cw * 0.06, 2, 5), cx = Math.round(sx + stripW + 3), cW = Math.round(sx + cw) - cx, half = cW / 2;
      const text = rowPx >= 10 && (type === "footprint" ? cW >= 58 : cW >= 30);
      const xs = Math.round(sx + stripW / 2);
      c.fillStyle = rgba(col, 0.85);
      c.fillRect(xs, Math.round(py(ch, bar.h)), 1, Math.max(1, Math.round(py(ch, bar.l) - py(ch, bar.h))));
      c.fillStyle = col;
      const bt = Math.round(py(ch, Math.max(bar.o, bar.c))), bb = Math.round(py(ch, Math.min(bar.o, bar.c)));
      c.fillRect(Math.round(sx), bt, Math.max(1, Math.round(stripW)), Math.max(1, bb - bt));
      c.font = "500 " + fs + "px " + FONT;
      c.textBaseline = "middle";
      for (const o of R.rows) {
        const top = Y(o.r + 1), bot = Y(o.r);
        if (bot < 0 || top > mh) continue;
        const hh = Math.max(1, bot - top - gapR), ym = top + (bot - top) / 2 + 0.5;
        const inVA = o.r <= R.vah && o.r >= R.val;
        if (inVA) {
          c.fillStyle = rgba(TXT, 0.035);
          c.fillRect(cx, top, cW, hh);
        }
        if (type === "footprint") {
          c.fillStyle = rgba(DN, heat(o.b / R.max));
          c.fillRect(cx, top, half - 0.5, hh);
          c.fillStyle = rgba(UP, heat(o.a / R.max));
          c.fillRect(cx + half + 0.5, top, half - 0.5, hh);
          if (text) {
            c.font = (o.bi ? "700 " : "500 ") + fs + "px " + FONT;
            c.textAlign = "right";
            c.fillStyle = o.b ? rgba(TXT, o.bi ? 1 : 0.82) : rgba(TXT, 0.3);
            c.fillText(fmtQ(o.b), cx + half - 5, ym);
            c.font = (o.ai ? "700 " : "500 ") + fs + "px " + FONT;
            c.textAlign = "left";
            c.fillStyle = o.a ? rgba(TXT, o.ai ? 1 : 0.82) : rgba(TXT, 0.3);
            c.fillText(fmtQ(o.a), cx + half + 5, ym);
          }
        } else if (type === "fpdelta") {
          c.fillStyle = rgba(o.d >= 0 ? UP : DN, heat(Math.abs(o.d) / R.maxD));
          c.fillRect(cx, top, cW, hh);
          if (text) {
            c.textAlign = "center";
            c.fillStyle = rgba(TXT, o.d ? 0.9 : 0.3);
            c.fillText(fmtS(o.d), cx + half, ym);
          }
        } else if (type === "fpvolume") {
          c.fillStyle = rgba(ACC, heat(o.v / R.max) * 0.85);
          c.fillRect(cx, top, cW, hh);
          if (text) {
            c.textAlign = "center";
            c.fillStyle = rgba(TXT, o.v ? 0.9 : 0.3);
            c.fillText(fmtQ(o.v), cx + half, ym);
          }
        } else {
          const bl = o.b / R.max * cW, al = o.a / R.max * cW;
          c.fillStyle = rgba(DN, inVA ? 0.72 : 0.38);
          c.fillRect(cx, top, bl, hh);
          c.fillStyle = rgba(UP, inVA ? 0.72 : 0.38);
          c.fillRect(cx + bl, top, al, hh);
          if (text && o.v) {
            const t = fmtQ(o.v), end = cx + bl + al;
            c.fillStyle = rgba(TXT, 0.85);
            if (end + c.measureText(t).width + 6 < cx + cW) {
              c.textAlign = "left";
              c.fillText(t, end + 4, ym);
            } else {
              c.textAlign = "right";
              c.fillStyle = bgFill || "#000";
              c.fillText(t, end - 4, ym);
            }
          }
        }
        if (o.ai) {
          c.fillStyle = UP;
          c.fillRect(cx + cW - 2, top, 2, hh);
        }
        if (o.bi) {
          c.fillStyle = DN;
          c.fillRect(cx, top, 2, hh);
        }
      }
      const oT = Y(Math.max(R.o, R.c) + 1), oB = Y(Math.min(R.o, R.c));
      c.strokeStyle = rgba(col, 0.45);
      c.lineWidth = 1;
      c.strokeRect(cx - 0.5, oT - 0.5, cW + 1, oB - oT);
      const pT = Y(R.poc + 1), pB = Y(R.poc);
      c.strokeStyle = ACC;
      c.lineWidth = 1.3;
      c.strokeRect(cx + 0.65, pT + 0.65, cW - 1.3, Math.max(1, pB - pT - gapR - 1.3));
      if (M.in && M.x >= cx && M.x <= cx + cW && M.y < mh) {
        const r = R.byR.get(Math.floor(ch.R.inv(ch.R.mx - M.y / mh * (ch.R.mx - ch.R.mn)) / step));
        if (r) {
          const t = Y(r.r + 1);
          c.strokeStyle = rgba(TXT, 0.75);
          c.lineWidth = 1;
          c.strokeRect(cx + 0.5, t + 0.5, cW - 1, Y(r.r) - t - gapR - 1);
        }
      }
      const yS = Y(R.l) + 6;
      if (bw >= 46 && yS + 22 < mh) {
        c.textAlign = "center";
        c.font = "500 " + Math.min(10.5, fs) + "px " + FONT;
        c.fillStyle = rgba(MUT, 0.9);
        c.fillText(fmtQ(fb.v), cx + half, yS + 3);
        c.fillStyle = fb.d >= 0 ? UP : DN;
        c.fillText(fmtS(fb.d), cx + half, yS + 16);
      }
      if (anim) c.globalAlpha = 1;
    }
    c.textAlign = "left";
    return true;
  }

  // src/ui/hover-card.js
  var pct = (v, d = 2) => (v > 0 ? "+" : "") + v.toFixed(d) + "%";
  var cls = (v) => v > 0 ? "hc-u" : v < 0 ? "hc-d" : "";
  var row = (l, v, c = "") => `<div class="hc-r"><span>${l}</span><b class="${c}">${v}</b></div>`;
  var sec = (t) => `<div class="hc-s">${t}</div>`;
  function studies(ch) {
    const d = ch.S.data, n = d.length, last = d[n - 1];
    const key = n + "|" + last.t + "|" + last.c + "|" + last.h + "|" + last.l + "|" + last.v;
    const c = ch._hcStudies;
    if (c && c.data === d && c.key === key) return c;
    const atr = new Array(n).fill(null), vavg = new Array(n).fill(null);
    let a = 0, vs = 0;
    for (let i = 0; i < n; i++) {
      const b = d[i], p = d[i - 1];
      const tr = p ? Math.max(b.h - b.l, Math.abs(b.h - p.c), Math.abs(b.l - p.c)) : b.h - b.l;
      if (i < 14) {
        a += tr / 14;
        if (i === 13) atr[i] = a;
      } else {
        a = (a * 13 + tr) / 14;
        atr[i] = a;
      }
      vs += b.v;
      if (i >= 20) vs -= d[i - 20].v;
      if (i >= 19) vavg[i] = vs / 20;
    }
    return ch._hcStudies = { data: d, key, atr, vavg, rsi: rsi(d, 14), sma: sma(d, 20) };
  }
  function patterns(d, i) {
    const b = d[i], p = d[i - 1], rg = b.h - b.l || 1e-12, body = Math.abs(b.c - b.o), up = b.c >= b.o;
    const uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l, out = [];
    if (p) {
      const pb = Math.abs(p.c - p.o), pUp = p.c >= p.o;
      if (up && !pUp && b.c >= p.o && b.o <= p.c && body > pb) out.push(["Bullish engulfing", "u"]);
      else if (!up && pUp && b.o >= p.c && b.c <= p.o && body > pb) out.push(["Bearish engulfing", "d"]);
      else if (b.h <= p.h && b.l >= p.l) out.push(["Inside bar", ""]);
      else if (b.h > p.h && b.l < p.l) out.push(["Outside bar", ""]);
    }
    if (body <= rg * 0.1) out.push(["Doji", ""]);
    else if (body >= rg * 0.85) out.push([up ? "Bullish marubozu" : "Bearish marubozu", up ? "u" : "d"]);
    else if (lw >= body * 2 && uw <= rg * 0.25) out.push(["Hammer", "u"]);
    else if (uw >= body * 2 && lw <= rg * 0.25) out.push(["Shooting star", "d"]);
    if (i >= 20) {
      let hh = -Infinity, ll = Infinity;
      for (let j = i - 20; j < i; j++) {
        if (d[j].h > hh) hh = d[j].h;
        if (d[j].l < ll) ll = d[j].l;
      }
      if (b.h > hh) out.push(["20-bar high", "u"]);
      if (b.l < ll) out.push(["20-bar low", "d"]);
    }
    return out.slice(0, 3);
  }
  function streak(d, i) {
    const up = d[i].c >= d[i].o;
    let k = 0;
    while (i - k >= 0 && d[i - k].c >= d[i - k].o === up) k++;
    return { up, k };
  }
  var ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  function render(ch, i, price) {
    const S = ch.S, d = S.data, b = d[i], p = d[i - 1], dec = S.sym.dec, st = studies(ch);
    const P2 = (v) => fmtP(v, dec);
    const chg = p ? b.c - p.c : b.c - b.o, chgP = chg / (p ? p.c : b.o) * 100;
    const rg = b.h - b.l, body = Math.abs(b.c - b.o), uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l;
    const share = (x) => rg ? x / rg * 100 : 0;
    const clv = rg ? (b.c - b.l) / rg : 0.5;
    const relV = i > 0 && st.vavg[i - 1] ? b.v / st.vavg[i - 1] : null;
    const atr = st.atr[i], rv = st.rsi[i], sm = st.sma[i], gap = p ? b.o - p.c : 0;
    const up = b.c >= b.o, pats = patterns(d, i), sk = streak(d, i);
    const read = [];
    let h = `<div class="hc-h"><span class="hc-t">${fmtFull(b.t, S.tf, ch.ST)}</span><span class="hc-chg ${cls(chg)}">${pct(chgP)}</span></div>`;
    h += `<div class="hc-sub">${S.sym.s} \xB7 ${chg >= 0 ? "+" : ""}${P2(chg)} vs prev close</div>`;
    if (pats.length) h += `<div class="hc-tags">${pats.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join("")}</div>`;
    h += `<div class="hc-ohlc">${[["Open", b.o], ["High", b.h], ["Low", b.l], ["Close", b.c]].map(([l, v]) => `<div><span>${l}</span><b>${P2(v)}</b></div>`).join("")}</div>`;
    h += sec("Candle");
    h += row("Range", P2(rg) + ` <em>${(rg / b.l * 100).toFixed(2)}%</em>`);
    h += `<div class="hc-bar" title="lower wick \xB7 body \xB7 upper wick"><i style="width:${share(lw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i><i style="width:${share(body)}%;background:var(${up ? "--up" : "--dn"})"></i><i style="width:${share(uw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i></div>`;
    h += `<div class="hc-leg"><span>Wick ${share(lw).toFixed(0)}%</span><span>Body ${share(body).toFixed(0)}%</span><span>Wick ${share(uw).toFixed(0)}%</span></div>`;
    h += row("Close in range", (clv * 100).toFixed(0) + "%", clv >= 0.7 ? "hc-u" : clv <= 0.3 ? "hc-d" : "");
    h += `<div class="hc-trk"><i style="left:${clv * 100}%"></i></div>`;
    if (p && Math.abs(gap) > rg * 0.02) h += row("Gap", (gap > 0 ? "+" : "") + P2(gap), cls(gap));
    h += sec("Volume & volatility");
    h += row("Volume", fmtV(b.v) + (relV ? ` <em class="${relV >= 1.5 ? "hc-a" : ""}">${relV.toFixed(2)}\xD7 avg</em>` : ""));
    if (atr) h += row("ATR 14", P2(atr) + ` <em class="${rg / atr >= 1.5 ? "hc-a" : ""}">range ${(rg / atr).toFixed(2)}\xD7</em>`);
    h += sec("Context");
    if (rv != null) {
      h += row("RSI 14", rv.toFixed(1), rv >= 70 ? "hc-d" : rv <= 30 ? "hc-u" : "");
      h += `<div class="hc-trk rsi"><em style="left:0;width:30%"></em><em style="left:70%;width:30%"></em><i style="left:${clamp(rv, 0, 100)}%"></i></div>`;
    }
    if (sm != null) {
      const dv = (b.c - sm) / sm * 100;
      h += row("vs SMA 20", pct(dv), cls(dv));
    }
    h += row("Streak", `${ord(sk.k)} ${sk.up ? "green" : "red"} in a row`, sk.k >= 3 ? sk.up ? "hc-u" : "hc-d" : "");
    if (isFootprint(S.type)) {
      const F = footprintAt(ch, i, price);
      if (F) {
        const { R, row: o, step, bar: fb } = F, fdp = fb.v ? fb.d / fb.v * 100 : 0;
        if (o) {
          const tot = o.a + o.b || 1;
          h += sec(`Row ${P2(o.r * step)} \u2013 ${P2((o.r + 1) * step)}`);
          h += row("Ask (buyers)", fmtV(o.a), "hc-u") + row("Bid (sellers)", fmtV(o.b), "hc-d");
          h += `<div class="hc-bar"><i style="width:${o.b / tot * 100}%;background:var(--dn)"></i><i style="width:${o.a / tot * 100}%;background:var(--up)"></i></div>`;
          h += row("Delta", (o.d > 0 ? "+" : "") + fmtV(o.d) + ` <em>${(o.a / tot * 100).toFixed(0)}% buy</em>`, cls(o.d));
          const tags = [];
          if (o.r === R.poc) tags.push(["POC", "a"]);
          else if (o.r <= R.vah && o.r >= R.val) tags.push(["Value area", ""]);
          if (o.ai) tags.push([`Buy imbalance ${F.ratio}:1`, "u"]);
          if (o.bi) tags.push([`Sell imbalance ${F.ratio}:1`, "d"]);
          if (tags.length) h += `<div class="hc-tags">${tags.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join("")}</div>`;
        }
        h += sec("Bar order flow");
        h += row("Delta", (fb.d > 0 ? "+" : "") + fmtV(fb.d) + ` <em>${pct(fdp, 1)}</em>`, cls(fb.d));
        h += row("POC", P2(R.poc * step + step / 2), "hc-a");
        h += row("Value area", P2(R.val * step) + " \u2013 " + P2((R.vah + 1) * step));
        h += row("Imbalances", `<span class="hc-u">${R.imbA} buy</span> \xB7 <span class="hc-d">${R.imbB} sell</span>`);
        if (up && fb.d < 0) read.push(["d", "Absorption: price rose on net selling"]);
        if (!up && fb.d > 0) read.push(["u", "Absorption: price fell on net buying"]);
        if (R.imbA >= 3 && R.imbA > R.imbB * 2) read.push(["u", "Aggressive buyers dominated the bar"]);
        if (R.imbB >= 3 && R.imbB > R.imbA * 2) read.push(["d", "Aggressive sellers dominated the bar"]);
      }
    }
    if (clv >= 0.8) read.push(["u", "Closed near the high \u2014 buyers in control"]);
    else if (clv <= 0.2) read.push(["d", "Closed near the low \u2014 sellers in control"]);
    if (relV != null && relV >= 1.5) read.push(["a", `High participation: ${relV.toFixed(1)}\xD7 average volume`]);
    else if (relV != null && relV <= 0.6) read.push(["", "Light volume \u2014 weak conviction"]);
    if (atr && rg / atr >= 1.5) read.push(["a", `Wide-range bar (${(rg / atr).toFixed(1)}\xD7 ATR)`]);
    else if (atr && rg / atr <= 0.5) read.push(["", "Narrow range \u2014 volatility compression"]);
    if (rv != null && rv >= 70) read.push(["d", "RSI overbought"]);
    else if (rv != null && rv <= 30) read.push(["u", "RSI oversold"]);
    if (read.length) h += sec("Read") + `<div class="hc-read">${read.slice(0, 4).map(([c, t]) => `<div class="${c}">${t}</div>`).join("")}</div>`;
    return h;
  }
  function createHoverCard(ch) {
    const el = ch.doc.createElement("div");
    el.className = "hc";
    el.setAttribute("role", "tooltip");
    ch.root.appendChild(el);
    let key = "", shown = false;
    const hide = () => {
      if (shown) {
        el.classList.remove("show");
        shown = false;
      }
      key = "";
    };
    function update(hit) {
      const S = ch.S, M = ch.M, L = ch.L;
      if (!hit || !ch.ST.hoverCard || S.drag || S.creating || S.tool !== "cursor" || S.hov || !hit.bar || hit.price == null) return hide();
      const i = hit.index, b = S.data[i];
      if (!b) return hide();
      const fp = isFootprint(S.type), x = px(ch, i), half = Math.max(S.view.barW / 2, 5), tol = fp ? 10 : 6;
      if (Math.abs(M.x - x) > half || M.y < py(ch, b.h) - tol || M.y > py(ch, b.l) + tol) return hide();
      const rowK = fp && ch._fp ? Math.floor(hit.price / (ch._fp.tick * (ch._fp.mult || 1))) : "";
      const k = i + "|" + S.type + "|" + rowK + "|" + b.o + b.h + b.l + b.c + b.v + "|" + ch.root.dataset.theme + (ch.ST.ui || "");
      if (k !== key) {
        key = k;
        el.innerHTML = render(ch, i, hit.price);
      }
      const w = el.offsetWidth, hh = el.offsetHeight, plotR = L.W - AXW;
      let left = x + half + 14;
      if (left + w > plotR - 6) left = x - half - 14 - w;
      if (left < 6) left = clamp(M.x + 16, 6, plotR - w - 6);
      const top = clamp(M.y - hh / 2, 6, Math.max(6, L.H - hh - 30));
      el.style.transform = "";
      el.style.left = Math.round(left) + "px";
      el.style.top = Math.round(top) + "px";
      if (!shown) {
        el.classList.add("show");
        shown = true;
      }
    }
    ch.on("crosshair", update);
    ch.on("rangechange", () => {
      if (shown) update(ch._hit && ch._hit());
    });
    ch.on("tick", () => {
      if (shown) {
        key = "";
        update(ch._hit && ch._hit());
      }
    });
    return { el, hide, update };
  }

  // src/render/background.js
  function drawBackground(ch, f) {
    const { c } = f, { W, H, pw, mh } = ch.L, ST = ch.ST, C = ch.C, S = ch.S;
    const bgc = ST.bg1 || C.panel;
    let bgFill = bgc;
    if (ST.bgType === "gradient") {
      bgFill = c.createLinearGradient(0, 0, 0, H);
      bgFill.addColorStop(0, bgc);
      bgFill.addColorStop(1, ST.bg2 || C.panel);
    }
    c.fillStyle = bgFill;
    c.fillRect(0, 0, W, H);
    f.bgFill = bgFill;
    if (ST.wm) {
      const fs = Math.round(clamp(Math.min(pw * 0.11, mh * 0.2), 24, 120));
      c.save();
      c.globalAlpha = 0.06;
      c.fillStyle = C.txt;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `600 ${fs}px Inter, system-ui, sans-serif`;
      c.fillText(S.sym.s, pw / 2, mh / 2 - fs * 0.2);
      if (ST.wmDesc) {
        c.font = `500 ${Math.round(fs * 0.26)}px Inter, system-ui, sans-serif`;
        c.fillText((S.sym.d || "") + "  \xB7  " + tfLabel(S.tf), pw / 2, mh / 2 + fs * 0.48);
      }
      c.restore();
    }
  }

  // src/render/grid.js
  function drawGrid(ch, f) {
    const { c, gA } = f, { pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, v = ch.S.view, bw = v.barW;
    const pTicks = niceTicks(priceAt(ch, mh), priceAt(ch, 0), Math.max(2, Math.floor(mh / 58)));
    c.globalAlpha = gA;
    c.lineWidth = 1;
    c.strokeStyle = ST.gridCol || C.grid;
    c.beginPath();
    if (ST.gridCol) c.globalAlpha = gA * ST.gridOp / 100;
    c.setLineDash(gridDash(ST));
    if (ST.gridH) for (const p of pTicks) {
      const y = Math.round(py(ch, p)) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
    }
    const step = Math.max(1, Math.ceil(120 / bw));
    const i0 = Math.floor(v.start / step) * step, iEnd = v.start + pw / bw;
    const tickList = [];
    let prevT = null;
    for (let i = i0; i <= iEnd; i += step) {
      const x = px(ch, i);
      if (x < 10 || x > pw - 18) continue;
      const t = timeAt(ch, i);
      tickList.push([x, fmtTick(t, prevT, ch.S.tf, ST)]);
      prevT = t;
      if (ST.gridV) {
        const xr = Math.round(x) + 0.5;
        c.moveTo(xr, 0);
        c.lineTo(xr, mh + rsiH);
      }
    }
    c.stroke();
    c.setLineDash([]);
    c.globalAlpha = gA;
    f.pTicks = pTicks;
    f.tickList = tickList;
  }

  // src/render/axes.js
  function drawAxes(ch, f) {
    const { c, pTicks, tickList } = f, { W, H, pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, dec = ch.S.sym.dec;
    c.fillStyle = ST.axisCol || C.mut;
    c.textAlign = "left";
    c.textBaseline = "middle";
    if (ST.yLabels) for (const p of pTicks) {
      const y = py(ch, p);
      if (y > 8 && y < mh - 8) c.fillText(fmtP(p, dec), pw + 8, y + 0.5);
    }
    c.textAlign = "center";
    if (ST.xLabels) for (const [x, t] of tickList) c.fillText(t, x, H - AXH / 2 + 1);
    c.strokeStyle = C.line;
    c.beginPath();
    c.moveTo(0, H - AXH + 0.5);
    c.lineTo(W, H - AXH + 0.5);
    c.moveTo(pw + 0.5, 0);
    c.lineTo(pw + 0.5, H - AXH);
    if (rsiH) {
      c.moveTo(0, mh + 0.5);
      c.lineTo(pw, mh + 0.5);
    }
    c.stroke();
    c.globalAlpha = 1;
  }

  // src/render/volume.js
  function drawVolume(ch, f) {
    const { c, a, b, d, prog, barAt, UP, DN } = f, { mh } = ch.L, bw = ch.S.view.barW;
    let vm = 0;
    for (let i = a; i <= b; i++) if (d[i].v > vm) vm = d[i].v;
    const vw = Math.max(1, Math.floor(isFootprint(ch.S.type) ? Math.min(bw * 0.72, 6) : bw * 0.72)), vh = mh * 0.15;
    for (let i = a; i <= b; i++) {
      const p = prog(i), s = easeOut(p);
      if (p <= 0) continue;
      const vb = barAt(i), h = Math.max(1, vb.v / vm * vh * s);
      c.globalAlpha = ch.S.cfg.vol.op / 100 * Math.min(1, p * 1.6);
      c.fillStyle = vb.c >= vb.o ? UP : DN;
      c.fillRect(Math.round(px(ch, i) - vw / 2), mh - h, vw, h);
    }
    c.globalAlpha = 1;
  }

  // src/render/series.js
  function drawSeries(ch, f) {
    const { c, a, b, n, T, anim, prog, barAt, UP, DN, bgFill } = f, { pw, mh } = ch.L, ST = ch.ST, C = ch.C, bw = ch.S.view.barW;
    const type = ch.S.type;
    if (isFootprint(type) && drawFootprint(ch, f)) return;
    if (type === "line" || type === "area") {
      c.save();
      if (anim) {
        c.beginPath();
        c.rect(0, 0, pw * easeOut(clamp(T / 1100, 0, 1)), mh);
        c.clip();
      }
      c.beginPath();
      let first = true;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        const x = px(ch, i), y = py(ch, barAt(i).c);
        first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y);
      }
      if (type === "area") {
        const lx = px(ch, Math.min(n - 1, b + 1)), fx = px(ch, Math.max(0, a - 1));
        c.save();
        c.lineTo(lx, mh);
        c.lineTo(fx, mh);
        c.closePath();
        const gr = c.createLinearGradient(0, 0, 0, mh);
        gr.addColorStop(0, C.acc + "38");
        gr.addColorStop(1, C.acc + "00");
        c.fillStyle = gr;
        c.fill();
        c.restore();
        c.beginPath();
        first = true;
        for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
          const x = px(ch, i), y = py(ch, barAt(i).c);
          first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y);
        }
      }
      c.strokeStyle = C.acc;
      c.lineWidth = 1.5;
      c.lineJoin = "round";
      c.stroke();
      c.restore();
      return;
    }
    const bodyW = Math.max(1, Math.floor(bw * ST.body / 100));
    for (let i = a; i <= b; i++) {
      const p = prog(i);
      if (p <= 0) continue;
      const k = anim ? easeBack(p) : 1;
      const bar = barAt(i), up = bar.c >= bar.o, col = up ? UP : DN;
      let yO = py(ch, bar.o), yC = py(ch, bar.c), yH = py(ch, bar.h), yL = py(ch, bar.l);
      if (anim) {
        const mid = (yO + yC) / 2;
        yO = mid + (yO - mid) * k;
        yC = mid + (yC - mid) * k;
        yH = mid + (yH - mid) * k;
        yL = mid + (yL - mid) * k;
        c.globalAlpha = Math.min(1, p * 1.8);
      }
      const x = px(ch, i), xc = Math.floor(x);
      c.fillStyle = col;
      if (type === "bars") {
        c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
        const tw = Math.max(1, Math.floor(bw * 0.36));
        c.fillRect(xc - tw, Math.round(yO), tw, 1);
        c.fillRect(xc + 1, Math.round(yC), tw, 1);
      } else {
        if (ST.wick) {
          c.fillStyle = (up ? ST.wickUp : ST.wickDn) || col;
          c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
        }
        const top = Math.min(yO, yC), h = Math.max(1, Math.abs(yC - yO)), bx = Math.round(x - bodyW / 2);
        if (ST.bodyOn) {
          c.fillStyle = col;
          c.fillRect(bx, top, bodyW, h);
          if (type === "hollow" && up && bodyW > 3 && h > 2) {
            c.fillStyle = bgFill;
            c.fillRect(bx + 1, top + 1, bodyW - 2, h - 2);
          }
        }
        if (ST.borderOn && bodyW > 2) {
          c.strokeStyle = (up ? ST.borderUp : ST.borderDn) || col;
          c.lineWidth = 1;
          c.strokeRect(bx + 0.5, top + 0.5, bodyW - 1, Math.max(0, h - 1));
        }
      }
      if (anim) c.globalAlpha = 1;
    }
  }

  // src/render/overlays.js
  function drawOverlays(ch, f) {
    const { c, a, b, n, T, anim, ov } = f, S = ch.S;
    const iA = anim ? clamp((T - 400) / 700, 0, 1) : 1;
    f.iA = iA;
    c.globalAlpha = iA;
    c.lineJoin = "round";
    const line = (arr, col, w = 1.2, key) => {
      c.beginPath();
      let on = false;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        const val = ov(arr, i, key);
        if (val == null) {
          on = false;
          continue;
        }
        const x = px(ch, i), y = py(ch, val);
        on ? c.lineTo(x, y) : c.moveTo(x, y);
        on = true;
      }
      c.strokeStyle = col;
      c.lineWidth = w;
      c.stroke();
    };
    if (isOn(ch, "bb")) {
      const bb = S.cache.bb, bc = S.cfg.bb;
      c.beginPath();
      let on = false;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        if (bb.U[i] == null) continue;
        const x = px(ch, i), y = py(ch, ov(bb.U, i, "bbU"));
        on ? c.lineTo(x, y) : c.moveTo(x, y);
        on = true;
      }
      for (let i = Math.min(n - 1, b + 1); i >= Math.max(0, a - 1); i--) {
        if (bb.L[i] == null) continue;
        c.lineTo(px(ch, i), py(ch, ov(bb.L, i, "bbL")));
      }
      c.closePath();
      c.fillStyle = rgba(bc.col, 0.07);
      c.fill();
      line(bb.U, rgba(bc.col, 0.75), bc.w, "bbU");
      line(bb.L, rgba(bc.col, 0.75), bc.w, "bbL");
      line(bb.M, rgba(bc.col, 0.45), bc.w, "bbM");
    }
    if (isOn(ch, "sma")) line(S.cache.sma, S.cfg.sma.col, S.cfg.sma.w, "sma");
    if (isOn(ch, "ema")) line(S.cache.ema, S.cfg.ema.col, S.cfg.ema.w, "ema");
    for (const p of S.plots) line(p.vals, p.col, 1.4, p.key);
    c.globalAlpha = 1;
  }

  // src/render/rsi-pane.js
  function drawRsiPane(ch, f) {
    const { c, a, b, n, ov, iA } = f, { pw, mh, rsiH } = ch.L, S = ch.S, C = ch.C;
    const y0 = mh, top = y0 + 8, bot = y0 + rsiH - 8;
    const ry = (val) => top + (100 - val) / 100 * (bot - top);
    c.save();
    c.beginPath();
    c.rect(0, y0 + 1, pw, rsiH - 1);
    c.clip();
    c.globalAlpha = iA;
    c.setLineDash([3, 4]);
    c.strokeStyle = C.line2;
    c.lineWidth = 1;
    c.beginPath();
    for (const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]) {
      const y = Math.round(ry(lv)) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
    }
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    let on = false;
    for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
      const val = ov(S.cache.rsi, i, "rsi");
      if (val == null) {
        on = false;
        continue;
      }
      const x = px(ch, i), y = ry(val);
      on ? c.lineTo(x, y) : c.moveTo(x, y);
      on = true;
    }
    c.strokeStyle = S.cfg.rsi.col;
    c.lineWidth = S.cfg.rsi.w;
    c.stroke();
    c.restore();
    c.globalAlpha = 1;
    c.fillStyle = C.mut;
    c.textAlign = "left";
    c.textBaseline = "middle";
    for (const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]) c.fillText(String(lv), pw + 8, ry(lv));
    S.rsiY = ry;
  }

  // src/render/price-lines.js
  var DASH = { dashed: [5, 4], dotted: [1.5, 3], solid: [] };
  function drawPriceLines(ch, f, chips) {
    const { c } = f, { pw, mh } = ch.L, list = ch.S.priceLines;
    if (!list.length) return;
    c.save();
    for (const pl of list) {
      const col = pl.color || ch.C.acc, y = py(ch, pl.price);
      if (pl.axisLabel !== false) chips.push({ p: pl.price, bg: col, fg: inkFor(col) });
      if (y < 0 || y > mh) continue;
      const yy = Math.round(y) + 0.5;
      c.strokeStyle = col;
      c.lineWidth = pl.lineWidth || 1;
      c.setLineDash(DASH[pl.style] || DASH.dashed);
      c.globalAlpha = 0.9;
      c.beginPath();
      c.moveTo(0, yy);
      c.lineTo(pw, yy);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      if (pl.label) {
        c.font = "500 11px Inter, system-ui, sans-serif";
        const x0 = 14, w = c.measureText(pl.label).width + 16, top = y - 10, ink = inkFor(col);
        c.fillStyle = col;
        c.beginPath();
        c.roundRect(x0, top, w, 20, 3);
        c.fill();
        c.fillStyle = ink;
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText(pl.label, x0 + 8, y + 0.5);
      }
    }
    c.restore();
  }
  function drawAxisChips(ch, f, chips) {
    const { c } = f, { pw, mh } = ch.L, C = ch.C, dec = ch.S.sym.dec;
    c.font = "500 11px Inter, system-ui, sans-serif";
    for (const q of chips) {
      const y = py(ch, q.p);
      if (y > 9 && y < mh - 9) chip(c, fmtP(q.p, dec), pw + 3, y, q.bg || C.acc, q.fg || "#fff");
    }
  }
  function drawLastLine(ch, f) {
    const { c, LB, T, anim, UP, DN } = f, { pw, mh } = ch.L, ST = ch.ST;
    const last = LB, lastUp = last.c >= last.o, lc = lastUp ? UP : DN, ly = py(ch, last.c);
    const lA = anim ? clamp((T - 900) / 400, 0, 1) : 1;
    f.lc = lc;
    f.ly = ly;
    f.lA = lA;
    if (ST.lastLine && ly >= 0 && ly <= mh && lA > 0) {
      c.globalAlpha = lA;
      c.strokeStyle = lc;
      c.lineWidth = 1;
      c.setLineDash(lastDash(ST));
      c.beginPath();
      const yy = Math.round(ly) + 0.5;
      c.moveTo(0, yy);
      c.lineTo(pw, yy);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
    }
  }
  function drawLastLabel(ch, f) {
    const { c, LB, lc, ly, lA } = f, { pw, mh } = ch.L, ST = ch.ST, S = ch.S, dec = S.sym.dec;
    c.font = "500 11px Inter, system-ui, sans-serif";
    if (ST.lastLabel && ly >= 9 && ly <= mh - 9 && lA > 0) {
      c.globalAlpha = lA;
      if (ST.cd) {
        c.fillStyle = lc;
        c.beginPath();
        c.roundRect(pw + 3, ly - 15, AXW - 6, 30, 3);
        c.fill();
        c.fillStyle = inkFor(lc);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(fmtP(LB.c, dec), pw + AXW / 2, ly - 4.5);
        c.globalAlpha = 0.8;
        c.font = "400 10px Inter, system-ui, sans-serif";
        c.fillText(countdown(S.data[S.data.length - 1].t, S.tf), pw + AXW / 2, ly + 8.5);
      } else chip(c, fmtP(LB.c, dec), pw + 3, ly, lc, inkFor(lc));
      c.globalAlpha = 1;
      c.font = "500 11px Inter, system-ui, sans-serif";
    }
  }

  // src/drawings/tools.js
  var TOOLS = ["cursor", "trend", "hline", "vline", "rect", "fib", "measure"];
  var DRAW_TYPES = ["trend", "hline", "vline", "rect", "fib", "measure"];
  function drawObj(ch, c, o, sel, chips, preview) {
    const S = ch.S, C = ch.C, { pw, mh } = ch.L, dec = S.sym.dec, UP = ch.ST.upCol, DN = ch.ST.dnCol;
    const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
    const col = C.acc, hot = !sel && !preview && o === S.hov;
    c.lineWidth = sel ? 2.2 : hot ? 2.1 : 1.7;
    c.strokeStyle = col;
    c.fillStyle = col;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.font = "11px Inter, system-ui, sans-serif";
    if (o.type === "trend") {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    } else if (o.type === "hline") {
      c.beginPath();
      const y = Math.round(y1) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
      c.stroke();
      chips.push({ p: o.a.p });
    } else if (o.type === "vline") {
      c.beginPath();
      const x = Math.round(x1) + 0.5;
      c.moveTo(x, 0);
      c.lineTo(x, mh);
      c.stroke();
    } else if (o.type === "rect") {
      c.globalAlpha = 0.09;
      c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.globalAlpha = 1;
      c.strokeRect(Math.min(x1, x2) + 0.5, Math.min(y1, y2) + 0.5, Math.abs(x2 - x1), Math.abs(y2 - y1));
    } else if (o.type === "fib") {
      const lv = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1], xa = Math.min(x1, x2), xb = Math.max(x1, x2);
      const pr = (l) => o.b.p + (o.a.p - o.b.p) * l;
      for (let k = 0; k < lv.length; k++) {
        const y = py(ch, pr(lv[k]));
        if (k < lv.length - 1 && k % 2 === 0) {
          c.globalAlpha = 0.045;
          c.fillRect(xa, Math.min(y, py(ch, pr(lv[k + 1]))), xb - xa, Math.abs(py(ch, pr(lv[k + 1])) - y));
        }
        c.globalAlpha = 0.75;
        c.beginPath();
        c.moveTo(xa, Math.round(y) + 0.5);
        c.lineTo(xb, Math.round(y) + 0.5);
        c.stroke();
        c.globalAlpha = 1;
        c.fillStyle = C.mut;
        c.textAlign = "left";
        c.textBaseline = "bottom";
        c.fillText(lv[k] + "  " + fmtP(pr(lv[k]), dec), xa + 6, y - 3);
        c.fillStyle = col;
      }
      c.globalAlpha = 0.35;
      c.setLineDash([2, 4]);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
    } else if (o.type === "measure") {
      const dp = o.b.p - o.a.p, pc = dp / o.a.p * 100, nb = Math.round(o.b.i - o.a.i), mc = dp >= 0 ? UP : DN;
      c.strokeStyle = mc;
      c.fillStyle = mc;
      c.globalAlpha = 0.1;
      c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.globalAlpha = 1;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      const txt = (dp >= 0 ? "+" : "") + fmtP(dp, dec) + "  (" + (pc >= 0 ? "+" : "") + pc.toFixed(2) + "%)  \xB7  " + Math.abs(nb) + " bars";
      c.font = "500 11px Inter, system-ui, sans-serif";
      const tw = c.measureText(txt).width + 16, tx = (x1 + x2) / 2, ty = dp >= 0 ? Math.min(y1, y2) - 16 : Math.max(y1, y2) + 16;
      c.fillStyle = C.lbl;
      c.beginPath();
      c.roundRect(tx - tw / 2, ty - 10, tw, 20, 4);
      c.fill();
      c.fillStyle = C.lbltx;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(txt, tx, ty + 0.5);
    }
    if ((sel || preview || hot) && o.b) {
      if (hot) c.globalAlpha = 0.6;
      for (const [x, y] of [[x1, y1], [x2, y2]]) {
        c.fillStyle = C.panel;
        c.strokeStyle = o.type === "measure" ? o.b.p >= o.a.p ? UP : DN : col;
        c.lineWidth = 1.3;
        c.beginPath();
        c.arc(x, y, 4, 0, 6.2832);
        c.fill();
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    c.textAlign = "left";
  }

  // src/render/crosshair.js
  function drawCrosshair(ch) {
    const c = ch.ctx, M = ch.M, S = ch.S, ST = ch.ST, C = ch.C, { H, pw, mh, rsiH } = ch.L, v = S.view, bw = v.barW;
    if (!(M.in && ST.crossMode !== "off" && !(S.drag && ["pan", "yscale", "xscale"].includes(S.drag.mode)) && M.x >= 0 && M.x <= pw && M.y >= 0 && M.y <= H - AXH)) return;
    const idx = Math.round(M.x / bw + v.start - 0.5), cx = Math.round(px(ch, idx)) + 0.5;
    c.strokeStyle = ST.crossCol || C.cross;
    c.lineWidth = ST.crossW;
    c.setLineDash(crossDash(ST));
    c.beginPath();
    if (ST.crossMode !== "horz") {
      c.moveTo(cx, 0);
      c.lineTo(cx, H - AXH);
    }
    if (ST.crossMode !== "vert") {
      c.moveTo(0, Math.round(M.y) + 0.5);
      c.lineTo(pw, Math.round(M.y) + 0.5);
    }
    c.stroke();
    c.setLineDash([]);
    c.lineWidth = 1;
    let txt = null;
    if (M.y <= mh) txt = fmtP(priceAt(ch, M.y), S.sym.dec);
    else if (rsiH && S.rsiY) {
      txt = String(Math.round(clamp(100 - (M.y - (mh + 8)) / (rsiH - 16) * 100, 0, 100)));
    }
    if (txt && ST.crossMode !== "vert") chip(c, txt, pw + 3, clamp(M.y, 9, H - AXH - 9), C.lbl, C.lbltx);
    const tl = fmtFull(timeAt(ch, idx), S.tf, ST), tw = c.measureText(tl).width + 18;
    if (ST.crossMode !== "horz") chip(c, tl, clamp(cx - tw / 2, 2, pw - tw + AXW - 4), H - AXH / 2 + 1, C.lbl, C.lbltx, tw, 18);
  }

  // src/render/renderer.js
  function draw(ch, now) {
    const L = ch.L, S = ch.S, ST = ch.ST, sp = ch.sp, d = S.data, n = d.length;
    if (!L.W || !n) return;
    const fp = isFootprint(S.type);
    if (ch._wasFp !== fp) {
      const first = ch._wasFp === void 0;
      ch._wasFp = fp;
      if (fp || !first) ch._fitType(fp, first);
    }
    sp.fr++;
    const c = ch.ctx, { pw, mh, rsiH } = L;
    const T = now - S.t0;
    if (S.intro && T > 2400) S.intro = false;
    const anim = S.intro;
    const lb = d[n - 1];
    if (S.liveT !== lb.t) {
      S.liveT = lb.t;
      for (const k of ["c", "h", "l", "v"]) sp.delete(k);
    }
    const lC = ST.aPrice ? sp.sm("c", lb.c) : lb.c;
    const LB = ST.aPrice ? { t: lb.t, o: lb.o, c: lC, h: Math.max(sp.sm("h", lb.h), lC, lb.o), l: Math.min(sp.sm("l", lb.l), lC, lb.o), v: Math.max(0, sp.sm("v", lb.v, 30)) } : lb;
    const barAt = (i) => i === n - 1 ? LB : d[i];
    const ov = (arr, i, key) => {
      const val = arr[i];
      return val != null && key && ST.aPrice && i === n - 1 ? sp.sm(key, val) : val;
    };
    const f = { c, T, anim, d, n, LB, barAt, ov, UP: ST.upCol, DN: ST.dnCol };
    drawBackground(ch, f);
    calcRange(ch);
    const [a, b] = visRange(ch);
    f.a = a;
    f.b = b;
    f.gA = anim ? clamp(T / 380, 0, 1) : 1;
    const vis = Math.max(1, b - a + 1), per = Math.min(16, 560 / vis);
    f.prog = (i) => anim ? clamp((T - 140 - (i - a) * per) / 430, 0, 1) : 1;
    c.font = ST.axisSize + "px Inter, system-ui, sans-serif";
    drawGrid(ch, f);
    drawAxes(ch, f);
    c.save();
    c.beginPath();
    c.rect(0, 0, pw, mh);
    c.clip();
    if (isOn(ch, "vol")) drawVolume(ch, f);
    drawSeries(ch, f);
    drawOverlays(ch, f);
    const axisChips = [];
    if (!S.hide) {
      for (const o of cur(ch)) drawObj(ch, c, o, o === S.sel, axisChips);
      if (S.creating) drawObj(ch, c, S.creating, false, axisChips, true);
    }
    drawPriceLines(ch, f, axisChips);
    for (const fn of ch._layers) {
      c.save();
      try {
        fn(c, { chips: axisChips, now, chart: ch });
      } catch (err) {
        console.error(err);
      }
      c.restore();
    }
    drawLastLine(ch, f);
    c.restore();
    if (rsiH) drawRsiPane(ch, f);
    drawAxisChips(ch, f, axisChips);
    drawLastLabel(ch, f);
    drawCrosshair(ch);
    c.textAlign = "left";
  }

  // src/core/chart.js
  var styleUsers = /* @__PURE__ */ new WeakMap();
  var normBar = (b) => {
    const o = { t: +b.t, o: +b.o, h: +b.h, l: +b.l, c: +b.c, v: b.v == null ? 0 : +b.v };
    if (Array.isArray(b.levels)) o.levels = b.levels;
    return o;
  };
  var isHex = (c) => /^#[0-9a-f]{6}$/i.test(c);
  var clone2 = (o) => JSON.parse(JSON.stringify(o));
  var Chart = class extends Emitter {
    /**
     * @param {HTMLElement} container
     * @param {object} [opts]
     * @param {'dark'|'light'} [opts.theme]
     * @param {string} [opts.ui]        terminal theme: matte | graphite | orchid | obsidian | crimson | halloween | xmas | paper | porcelain
     * @param {string} [opts.type]      candles | hollow | bars | line | area
     * @param {object} [opts.symbol]    {s, d, dec}
     * @param {number} [opts.timeframe] bar size in ms
     * @param {object} [opts.indicators] e.g. {vol: true, sma: {p: 20}, rsi: true, ema: false}
     * @param {object} [opts.settings]  any ST_DEF key
     * @param {object} [opts.datafeed]  {getBars, subscribe?} — see data/datafeed.js
     * @param {boolean} [opts.live]     subscribe to the datafeed's live ticks (default true)
     * @param {'high'|'normal'} [opts.contrast] dark mode text + icons: pure white (default) or the source's greys
     * @param {boolean} [opts.frame]    draw the source's panel border + radius (default true)
     * @param {boolean} [opts.legend]   show the legend overlay (default true)
     * @param {boolean} [opts.keyboard] Ctrl/⌘+Z, Delete, Esc for drawings (default true)
     * @param {boolean} [opts.toasts]   small status messages like "Undone" (default true)
     * @param {Array}  [opts.data]      initial bars [{t,o,h,l,c,v}]
     */
    constructor(container, opts = {}) {
      super();
      if (!container || !container.appendChild) throw new TypeError("createChart: container must be a DOM element");
      const doc = this.doc = container.ownerDocument;
      injectStyles(doc);
      styleUsers.set(doc, (styleUsers.get(doc) || 0) + 1);
      this.opts = opts;
      this.ST = Object.assign({}, ST_DEF, opts.settings || {});
      if (opts.ui !== void 0) this.ST.ui = opts.ui;
      if (opts.hoverCard !== void 0) this.ST.hoverCard = !!opts.hoverCard;
      if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
      this.S = createState(opts);
      if (opts.indicators?.vol && typeof opts.indicators.vol === "object" && opts.indicators.vol.op != null) this.S.cfg.vol.op = +opts.indicators.vol.op;
      this.L = { W: 0, H: 0, pw: 0, mh: 0, rsiH: 0 };
      this.R = { mn: 0, mx: 1, f: (x) => x, inv: (x) => x };
      this.M = { x: 0, y: 0, in: false };
      this.dirty = true;
      this.dpr = 1;
      this.reduce = prefersReducedMotion();
      this.sp = new Springs(this.reduce);
      this._sid = 0;
      this._pid = 0;
      this._rangeKey = "";
      this._loadTok = 0;
      this._unsub = null;
      this._layers = [];
      this._hooks = [];
      this.feed = opts.datafeed || null;
      this._live = opts.live !== false;
      const root = this.root = doc.createElement("div");
      root.className = "csdk" + (opts.frame === false ? "" : " csdk-frame");
      const theme = opts.theme || this.ST.ui && UI_MODE[this.ST.ui] || "dark";
      root.dataset.theme = theme === "light" ? "light" : "dark";
      if (opts.contrast === "normal") root.dataset.contrast = "normal";
      if (this.ST.ui) root.dataset.ui = this.ST.ui;
      const cv = this.canvas = doc.createElement("canvas");
      cv.className = "csdk-cv";
      root.appendChild(cv);
      container.appendChild(root);
      this.ctx = cv.getContext("2d");
      this.C = readTheme(root);
      this._syncCandleVars();
      this.legend = createLegend(this);
      this.hoverCard = createHoverCard(this);
      this._detachPointer = attachPointer(this);
      this._lastNow = 0;
      this._loop = this._loop.bind(this);
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(root);
      this._cd = setInterval(() => {
        if (this.ST.cd && this.ST.lastLabel) this.dirty = true;
      }, 1e3);
      (doc.fonts?.ready || Promise.resolve()).then(() => {
        this.dirty = true;
      });
      this._raf = requestAnimationFrame(this._loop);
      if (opts.data) this.setData(opts.data);
      else if (this.feed) this._load();
    }
    /* ───────── data ───────── */
    /** Replace all bars. [{t,o,h,l,c,v}] sorted by time. */
    setData(bars, { animate = true } = {}) {
      const S = this.S;
      S.data = (bars || []).map(normBar);
      S.liveT = null;
      this.sp.clear();
      reanchor(this);
      S.sel = null;
      S.hov = null;
      S.creating = null;
      S.drag = null;
      this._recalc();
      if (this.L.pw > 0) {
        S.init = false;
        resetView(this);
      } else S.init = true;
      if (animate) this._playIntro();
      this.dirty = true;
      this.legend.sync(true);
      this.emit("data", S.data);
      return this;
    }
    getData() {
      return this.S.data.map((b) => ({ ...b }));
    }
    /**
     * Live update. A bar with the last bar's time replaces it (the candle glides there via springs when aPrice is on);
     * a later time appends a new bar, and the view follows it if the latest bar was in view. Older bars are ignored.
     */
    update(bar) {
      const S = this.S, d = S.data, b = normBar(bar);
      if (!isFinite(b.t) || !isFinite(b.c)) return this;
      if (!d.length) return this.setData([b], { animate: false });
      const last = d[d.length - 1];
      if (b.t < last.t) return this;
      if (b.t === last.t) d[d.length - 1] = b;
      else {
        const v = S.view, n = d.length, follow = v.start + this.L.pw / v.barW >= n - 1;
        d.push(b);
        if (follow) {
          if (S.tween) S.tween.ts += 1;
          else if (S.drag || this.reduce) v.start += 1;
          else S.tween = { fw: v.barW, fs: v.start, tw: v.barW, ts: v.start + 1, t0: performance.now(), dur: 420 };
        }
      }
      this._recalc();
      this.legend.sync(true);
      this.dirty = true;
      this.emit("tick", { ...b });
      return this;
    }
    /** Change symbol and/or timeframe. With a datafeed the bars are reloaded (and live ticks re-subscribed). */
    setSymbol(sym, timeframe) {
      const S = this.S, prev = S.sym.s + "|" + S.tf;
      if (sym) S.sym = sym.dec != null ? sym : Object.assign({ dec: 2 }, sym);
      if (typeof timeframe === "number") S.tf = timeframe;
      this.dirty = true;
      this.legend.sync(true);
      if (this.feed && prev !== S.sym.s + "|" + S.tf) this._load();
      return this;
    }
    getSymbol() {
      return { symbol: { ...this.S.sym }, timeframe: this.S.tf };
    }
    /** Swap the datafeed (null to detach). Reloads the current symbol. */
    setDatafeed(feed) {
      this._unsubscribe();
      this.feed = feed || null;
      if (this.feed) this._load();
      return this;
    }
    /** Start / stop the datafeed's live ticks. */
    setLive(on) {
      this._live = !!on;
      if (!this._live) this._unsubscribe();
      else this._subscribe();
      return this;
    }
    isLive() {
      return !!this._unsub;
    }
    /* ───────── look ───────── */
    setType(type) {
      if (!TYPES.includes(type)) throw new RangeError('setType: unknown type "' + type + '"');
      this.S.type = type;
      this._playIntro();
      this.legend.sync(true);
      return this;
    }
    /** @param {'dark'|'light'} theme  @param {string} [ui] terminal theme ('' for none) */
    setTheme(theme, ui) {
      this.root.dataset.theme = theme === "light" ? "light" : "dark";
      if (ui !== void 0) this.ST.ui = UI_MODE[ui] ? ui : "";
      this._syncUi();
      return this;
    }
    getTheme() {
      return { theme: this.root.dataset.theme, ui: this.ST.ui };
    }
    /** Merge any ST_DEF keys (same names as the source's settings). */
    applySettings(patch = {}) {
      Object.assign(this.ST, patch);
      if ("ui" in patch) {
        if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
        this._syncUi();
      }
      this._afterSettings();
      return this;
    }
    getSettings() {
      return { ...this.ST };
    }
    /** Apply one of the built-in looks by name (source: Templates menu). */
    applyPreset(name) {
      const pr = PRESETS.find((p) => p[0] === name);
      if (!pr) throw new RangeError('applyPreset: unknown preset "' + name + '"');
      const keep = {}, isTheme = "ui" in pr[1];
      for (const k of KEEP) keep[k] = this.ST[k];
      if (!isTheme) keep.ui = this.ST.ui;
      Object.assign(this.ST, ST_DEF, pr[1], keep);
      this.ST.look = pr[0];
      this.S.cfg.vol.op = pr[3] && pr[3].volOp || IND_DEF.vol.op;
      const mode = isTheme && UI_MODE[this.ST.ui];
      if (mode) this.root.dataset.theme = mode;
      this._syncUi();
      this._afterSettings();
      return this;
    }
    /** Turn the hover card (trader read-out on candle / footprint hover) on or off. Same as applySettings({hoverCard}). */
    setHoverCard(on) {
      return this.applySettings({ hoverCard: !!on });
    }
    getHoverCard() {
      return !!this.ST.hoverCard;
    }
    setLogScale(on) {
      this.S.log = !!on;
      this.S.yfix = null;
      this.sp.delete("rmn");
      this.sp.delete("rmx");
      this.dirty = true;
      return this;
    }
    getLogScale() {
      return this.S.log;
    }
    /* ───────── indicators ───────── */
    /** Add or update a built-in indicator: vol | sma | ema | bb | rsi. cfg: {p, m, lo, hi, col, w, op}. */
    setIndicator(key, cfg = {}) {
      if (!IND_KEYS.includes(key)) throw new RangeError('setIndicator: unknown indicator "' + key + '"');
      const S = this.S, c = S.cfg[key];
      for (const [k, v] of Object.entries(cfg || {})) {
        if (!(k in c)) continue;
        if (k === "col") {
          if (isHex(v)) c.col = v;
        } else if (typeof v === "number" && isFinite(v)) c[k] = k === "p" ? Math.max(1, Math.round(v)) : v;
      }
      S.ind[key] = true;
      S.hid[key] = false;
      this._indChanged();
      return this;
    }
    removeIndicator(key) {
      if (!IND_KEYS.includes(key)) return this;
      this.S.ind[key] = false;
      this.S.hid[key] = false;
      this._indChanged();
      return this;
    }
    /** Hide / show an indicator without removing it (the legend eye). */
    setIndicatorVisible(key, visible) {
      if (!this.S.ind[key]) return this;
      this.S.hid[key] = !visible;
      this._indChanged();
      return this;
    }
    /** Active indicators: {key: {...settings, visible}} */
    getIndicators() {
      const out = {};
      for (const k of IND_KEYS) if (this.S.ind[k]) out[k] = { ...this.S.cfg[k], visible: !this.S.hid[k] };
      return out;
    }
    /* ───────── scripts + custom plots ───────── */
    /**
     * Run user code like the source's Script panel. Arrays: open, high, low, close, volume.
     * Helpers: sma, ema, rsi, highest, lowest, stdev. plot(series, "Name", "#color") draws on the chart.
     * Re-runs automatically when the data changes. Pass the same id to update a script. Throws on errors.
     * @returns {{id, name, plots: {name, color}[]}}
     */
    runScript(src, { id, name } = {}) {
      const plots = evalScript(String(src), this.S.data);
      let s = id != null && this.S.scripts.find((x) => x.id === id);
      if (!s) {
        s = { id: id != null ? id : "script" + ++this._sid, hid: false };
        this.S.scripts.push(s);
      }
      s.src = String(src);
      s.name = name || s.name || "Script " + this.S.scripts.length;
      s.plots = plots;
      s.static = false;
      this._keyPlots(s);
      this._rebuildPlots();
      return this._scriptInfo(s);
    }
    /** Draw a ready-made series: {id?, name, color, values} (one value per bar, null for gaps). */
    addPlot({ id, name, color, values } = {}) {
      if (!Array.isArray(values)) throw new TypeError("addPlot: values must be an array");
      let s = id != null && this.S.scripts.find((x) => x.id === id);
      if (!s) {
        s = { id: id != null ? id : "plot" + ++this._sid, hid: false };
        this.S.scripts.push(s);
      }
      s.static = true;
      s.src = null;
      s.name = name || s.name || "Plot";
      s.plots = [{ name: s.name, col: isHex(color) ? color : "#6ea8ff", vals: values.map((v) => v == null || !isFinite(v) ? null : +v) }];
      this._keyPlots(s);
      this._rebuildPlots();
      return this._scriptInfo(s);
    }
    removeScript(id) {
      const i = this.S.scripts.findIndex((x) => x.id === id);
      if (i > -1) {
        this.S.scripts.splice(i, 1);
        this._rebuildPlots();
      }
      return this;
    }
    removePlot(id) {
      return this.removeScript(id);
    }
    setScriptVisible(id, visible) {
      const s = this.S.scripts.find((x) => x.id === id);
      if (s) {
        s.hid = !visible;
        this._rebuildPlots();
      }
      return this;
    }
    getScripts() {
      return this.S.scripts.map((s) => this._scriptInfo(s));
    }
    /* ───────── drawings ───────── */
    /** cursor | trend | hline | vline | rect | fib | measure. After one drawing the tool returns to cursor. */
    setTool(tool) {
      if (!TOOLS.includes(tool)) throw new RangeError('setTool: unknown tool "' + tool + '"');
      const S = this.S;
      S.tool = tool;
      S.creating = null;
      if (tool !== "cursor" && S.hide) S.hide = false;
      this._updCursor?.();
      this.dirty = true;
      this.emit("toolchange", tool);
      return this;
    }
    getTool() {
      return this.S.tool;
    }
    /** Snap drawing points to the nearest open / high / low / close. */
    setMagnet(on) {
      this.S.magnet = !!on;
      return this;
    }
    getMagnet() {
      return this.S.magnet;
    }
    setDrawingsHidden(hidden) {
      this.S.hide = !!hidden;
      if (hidden) {
        this.S.sel = null;
        this.S.hov = null;
      }
      this.dirty = true;
      return this;
    }
    areDrawingsHidden() {
      return this.S.hide;
    }
    /** Drawings of the current symbol: [{id, type, a: {i, p, t}, b?}] */
    getDrawings() {
      return clone2(cur(this));
    }
    /** Replace the current symbol's drawings. Points may give a time `t` or a bar index `i`, plus a price `p`. */
    setDrawings(list = []) {
      this.S.drawings[this.S.sym.s] = (list || []).filter((o) => o && DRAW_TYPES.includes(o.type) && o.a).map((o) => this._normDrawing(o));
      this.S.sel = null;
      this.S.hov = null;
      this.dirty = true;
      return this;
    }
    /** Add one drawing, e.g. {type: 'trend', a: {t, p}, b: {t, p}}. Returns its id. Undoable. */
    addDrawing(o) {
      if (!o || !DRAW_TYPES.includes(o.type) || !o.a) throw new TypeError("addDrawing: needs {type, a, b?}");
      if (!this.S.data.length) throw new Error("addDrawing: set data first");
      const d = this._normDrawing(o);
      if (!["hline", "vline"].includes(d.type) && !d.b) throw new TypeError('addDrawing: "' + d.type + '" needs a second point b');
      remember(this);
      cur(this).push(d);
      this.dirty = true;
      this.emit("drawing", { action: "add", drawing: clone2(d) });
      return d.id;
    }
    removeDrawing(id) {
      const l = cur(this), k = l.findIndex((o) => o.id === id);
      if (k > -1) {
        remember(this);
        const [o] = l.splice(k, 1);
        if (this.S.sel === o) this.S.sel = null;
        this.S.hov = null;
        this.dirty = true;
        this.emit("drawing", { action: "remove", drawing: clone2(o) });
      }
      return this;
    }
    /** Remove the selected drawing (the Delete key). */
    deleteSelected() {
      if (this.S.sel) this.removeDrawing(this.S.sel.id);
      return this;
    }
    getSelectedDrawing() {
      return this.S.sel ? clone2(this.S.sel) : null;
    }
    clearDrawings() {
      if (!cur(this).length) return this;
      remember(this);
      this.S.drawings[this.S.sym.s] = [];
      this.S.sel = null;
      this.S.hov = null;
      this.legend.toast("Drawings removed  \xB7  Ctrl + Z to undo");
      this.dirty = true;
      this.emit("drawing", { action: "clear" });
      return this;
    }
    /** Undo the last drawing change (60 steps per symbol). Returns false when there is nothing to undo. */
    undo() {
      const ok = undo(this);
      this.legend.toast(ok ? "Undone" : "Nothing to undo");
      if (ok) {
        this._updCursor?.();
        this.emit("drawing", { action: "undo" });
      }
      return ok;
    }
    /* ───────── price lines ───────── */
    /**
     * A horizontal line at a price, with an axis chip and an optional label (the base for alerts / positions).
     * @param {{price:number, color?:string, label?:string, style?:'dashed'|'dotted'|'solid', lineWidth?:number, axisLabel?:boolean, id?:any}} o
     * @returns {{id, update(patch): void, remove(): void}}
     */
    addPriceLine(o = {}) {
      if (typeof o.price !== "number" || !isFinite(o.price)) throw new TypeError("addPriceLine: price must be a number");
      const pl = {
        id: o.id != null ? o.id : "pl" + ++this._pid,
        price: o.price,
        color: o.color || "",
        label: o.label || "",
        style: o.style || "dashed",
        lineWidth: o.lineWidth || 1,
        axisLabel: o.axisLabel !== false
      };
      this.S.priceLines = this.S.priceLines.filter((x) => x.id !== pl.id).concat(pl);
      this.dirty = true;
      return { id: pl.id, update: (patch) => this.updatePriceLine(pl.id, patch), remove: () => this.removePriceLine(pl.id) };
    }
    updatePriceLine(id, patch = {}) {
      const pl = this.S.priceLines.find((x) => x.id === id);
      if (pl) {
        for (const k of ["price", "color", "label", "style", "lineWidth", "axisLabel"]) if (k in patch) pl[k] = patch[k];
        this.dirty = true;
      }
      return this;
    }
    removePriceLine(id) {
      this.S.priceLines = this.S.priceLines.filter((x) => x.id !== id);
      this.dirty = true;
      return this;
    }
    getPriceLines() {
      return clone2(this.S.priceLines);
    }
    /* ───────── extensions ───────── */
    /**
     * Draw extra things on the main pane, after drawings and price lines, before the last-price line.
     * fn(ctx, {chips, now, chart}) — push {p, bg, fg} to chips for a price-axis label. Set chart.dirty = true to animate.
     * @returns {() => void} remove
     */
    addRenderLayer(fn) {
      this._layers.push(fn);
      this.dirty = true;
      return () => {
        this._layers = this._layers.filter((f) => f !== fn);
        this.dirty = true;
      };
    }
    /**
     * Extra pointer behaviour (alerts, positions…). Every method is optional; M is {x, y, in} in chart pixels.
     *   down(M, e) → true if handled (runs first)      plotDown(M, e) → true if handled (cursor tool, inside the plot)
     *   drag(M, drag) for a S.drag.mode you set         move(M, e) after every move
     *   up(drag)    leave(e)    dblclick(M, e) → true if handled    cursor(M, drag) → a CSS cursor or nothing
     * @returns {() => void} remove
     */
    addPointerHook(h) {
      this._hooks.push(h);
      return () => {
        this._hooks = this._hooks.filter((x) => x !== h);
      };
    }
    /** Pixel ↔ data helpers for layers and hooks. */
    get coords() {
      const ch = this;
      return { px: (i) => px(ch, i), py: (p) => py(ch, p), priceAt: (y) => priceAt(ch, y), indexAt: (x) => x / ch.S.view.barW + ch.S.view.start - 0.5, layout: ch.L };
    }
    /* ───────── view ───────── */
    /** Glide to the latest bar, keeping the zoom (source: jump button). */
    scrollToLatest() {
      const v = this.S.view, n = this.S.data.length;
      if (!n) return this;
      this.S.tween = { fw: v.barW, fs: v.start, tw: v.barW, ts: n - this.L.pw / v.barW + 10, t0: performance.now(), dur: 320 };
      return this;
    }
    /** Show the last `ms` of data (0 / omitted = everything). Source: bottom-bar range buttons. */
    setVisibleRange(ms) {
      const n = this.S.data.length;
      if (!n) return this;
      this._tweenTo(ms ? clamp(Math.round(ms / this.S.tf), 24, n) : n);
      return this;
    }
    fitContent() {
      return this.setVisibleRange(0);
    }
    /** Back to the default view (latest ~120 bars). */
    resetView() {
      resetView(this);
      this.legend.sync();
      return this;
    }
    /** Auto price scale again after a manual axis drag (source: Auto button). */
    resetPriceScale() {
      this.S.yfix = null;
      this.dirty = true;
      return this;
    }
    getVisibleRange() {
      if (!this.S.data.length || !this.L.pw) return null;
      const [a, b] = visRange(this);
      return { from: a, to: b, fromTime: timeAt(this, a), toTime: timeAt(this, b), barWidth: this.S.view.barW };
    }
    setLegendCollapsed(on) {
      this.legend.setCollapsed(!!on);
      return this;
    }
    /* ───────── state ───────── */
    /** Everything needed to rebuild this chart's look and annotations (not the bars). Plain JSON — the host decides where to keep it. */
    getState() {
      const S = this.S, n = S.data.length;
      return {
        v: 1,
        symbol: { ...S.sym },
        timeframe: S.tf,
        type: S.type,
        theme: this.root.dataset.theme,
        settings: { ...this.ST },
        logScale: S.log,
        indicators: { on: { ...S.ind }, cfg: clone2(S.cfg), hidden: { ...S.hid } },
        scripts: S.scripts.map((s) => s.static ? { id: s.id, name: s.name, hidden: s.hid, plot: { color: s.plots[0].col, values: s.plots[0].vals } } : { id: s.id, name: s.name, hidden: s.hid, src: s.src }),
        drawings: clone2(S.drawings),
        priceLines: clone2(S.priceLines),
        magnet: S.magnet,
        drawingsHidden: S.hide,
        legendCollapsed: this.legend.isCollapsed(),
        view: n ? { barsFromEnd: n - S.view.start, barWidth: S.view.barW } : null,
        priceScale: S.yfix ? { ...S.yfix } : null
      };
    }
    /** Restore from getState(). Bars are not part of the state: they come from setData() or the datafeed. */
    setState(st) {
      if (!st || typeof st !== "object") return this;
      const S = this.S;
      if (st.settings) {
        Object.assign(this.ST, ST_DEF, st.settings);
        if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
      }
      if (st.theme) this.root.dataset.theme = st.theme === "light" ? "light" : "dark";
      this._syncUi();
      this._syncCandleVars();
      this.legend.syncClasses();
      if (TYPES.includes(st.type)) S.type = st.type;
      if ("logScale" in st) {
        S.log = !!st.logScale;
        this.sp.delete("rmn");
        this.sp.delete("rmx");
      }
      if (st.indicators) {
        for (const k of IND_KEYS) {
          S.ind[k] = !!(st.indicators.on || {})[k];
          S.hid[k] = !!(st.indicators.hidden || {})[k];
          if (st.indicators.cfg && st.indicators.cfg[k]) Object.assign(S.cfg[k], st.indicators.cfg[k]);
        }
      }
      if (st.drawings) {
        S.drawings = clone2(st.drawings);
        S.undo = {};
        S.sel = null;
        S.hov = null;
        S.creating = null;
        reanchor(this);
      }
      if (st.priceLines) S.priceLines = clone2(st.priceLines);
      if ("magnet" in st) S.magnet = !!st.magnet;
      if ("drawingsHidden" in st) S.hide = !!st.drawingsHidden;
      if ("legendCollapsed" in st) this.legend.setCollapsed(!!st.legendCollapsed);
      const view = () => {
        const n = S.data.length;
        if (st.view && n) {
          S.view.barW = clamp(st.view.barWidth, 1.5, maxBarW(this));
          S.view.start = n - st.view.barsFromEnd;
          S.tween = null;
          S.zt = null;
          S.inertia = null;
          clampView(this);
        }
        S.yfix = st.priceScale ? { ...st.priceScale } : null;
      };
      const symChanged = st.symbol && (st.symbol.s !== S.sym.s || st.timeframe && st.timeframe !== S.tf);
      if (symChanged && this.feed) {
        this._pendingView = view;
        this.setSymbol(st.symbol, st.timeframe);
      } else if (st.symbol) {
        S.sym = Object.assign({ dec: 2 }, st.symbol);
        if (typeof st.timeframe === "number") S.tf = st.timeframe;
      }
      if (st.scripts) {
        S.scripts = [];
        for (const s of st.scripts) {
          try {
            if (s.plot) this.addPlot({ id: s.id, name: s.name, color: s.plot.color, values: s.plot.values });
            else this.runScript(s.src, { id: s.id, name: s.name });
            if (s.hidden) this.setScriptVisible(s.id, false);
          } catch (err) {
            this.emit("scripterror", { id: s.id, error: err });
          }
        }
      }
      S.cache = computeCache(S.data, S.cfg);
      this._rebuildPlots(true);
      layout(this);
      if (!(symChanged && this.feed)) view();
      this.legend.sync(true);
      this.dirty = true;
      this.emit("state");
      return this;
    }
    /** PNG data URL of the chart canvas (source: camera button). */
    screenshot(type = "image/png") {
      this._draw(performance.now());
      return this.canvas.toDataURL(type);
    }
    /* ───────── lifecycle ───────── */
    resize() {
      if (this._dead) return;
      const L = this.L, v = this.S.view, cv = this.canvas, oldPw = L.pw;
      const end = oldPw ? v.start + oldPw / v.barW : null;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = Math.round(W * this.dpr);
      cv.height = Math.round(H * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      layout(this);
      if (this.S.init && L.pw > 0 && this.S.data.length) {
        this.S.init = false;
        resetView(this);
      } else if (end != null && this.S.data.length) {
        v.start = end - L.pw / v.barW;
        clampView(this);
      }
      this._draw(performance.now());
    }
    /** Stop everything and remove every node, listener, timer and frame this chart made. */
    destroy() {
      if (this._dead) return;
      this._dead = true;
      this._loadTok++;
      this._unsubscribe();
      cancelAnimationFrame(this._raf);
      clearInterval(this._cd);
      this._ro.disconnect();
      this._detachPointer();
      this.legend.destroy();
      this.root.remove();
      const n = (styleUsers.get(this.doc) || 1) - 1;
      styleUsers.set(this.doc, n);
      if (n <= 0) this.doc.getElementById("csdk-styles")?.remove();
      this.emit("destroy");
      this.clearAll();
    }
    isDestroyed() {
      return !!this._dead;
    }
    /* ───────── internals ───────── */
    _load() {
      const tok = ++this._loadTok, S = this.S;
      this._unsubscribe();
      this.emit("loading", { symbol: { ...S.sym }, timeframe: S.tf });
      Promise.resolve().then(() => this.feed.getBars(S.sym, S.tf)).then((bars) => {
        if (tok !== this._loadTok || this._dead) return;
        this.setData(bars || []);
        if (this._pendingView) {
          this._pendingView();
          this._pendingView = null;
        }
        this._subscribe();
      }).catch((err) => {
        if (tok === this._loadTok) this.emit("error", err);
      });
    }
    _subscribe() {
      if (this._unsub || !this._live || !this.feed || typeof this.feed.subscribe !== "function" || !this.S.data.length || this._dead) return;
      const tok = this._loadTok;
      const un = this.feed.subscribe(this.S.sym, this.S.tf, (bar) => {
        if (tok === this._loadTok && !this._dead) this.update(bar);
      });
      this._unsub = typeof un === "function" ? un : () => {
      };
    }
    _unsubscribe() {
      if (this._unsub) {
        try {
          this._unsub();
        } catch (_) {
        }
        this._unsub = null;
      }
    }
    _anchor(q) {
      const S = this.S, t0 = S.data.length ? S.data[0].t : 0;
      const p = +(q.p ?? q.price);
      if (q.t != null) return { i: (q.t - t0) / S.tf, p, t: +q.t };
      if (q.time != null) return { i: (q.time - t0) / S.tf, p, t: +q.time };
      return { i: +q.i, p, t: t0 + q.i * S.tf };
    }
    _normDrawing(o) {
      return { id: o.id != null ? o.id : Date.now() + Math.random(), type: o.type, a: this._anchor(o.a), ...o.b ? { b: this._anchor(o.b) } : {} };
    }
    _syncUi() {
      if (this.ST.ui) this.root.dataset.ui = this.ST.ui;
      else delete this.root.dataset.ui;
      Object.assign(this.C, readTheme(this.root));
      this.dirty = true;
      this.legend?.sync(true);
    }
    _syncCandleVars() {
      const s = this.root.style;
      s.setProperty("--up", this.ST.upCol);
      s.setProperty("--dn", this.ST.dnCol);
    }
    _afterSettings() {
      this._syncCandleVars();
      this.legend.syncClasses();
      this.legend.sync(true);
      if (!this.ST.hoverCard) this.hoverCard?.hide();
      this.dirty = true;
      this.emit("settings", { ...this.ST });
    }
    _playIntro() {
      this.S.t0 = performance.now();
      this.S.intro = !this.reduce && this.ST.reveal;
      this.dirty = true;
    }
    _recalc() {
      const S = this.S;
      S.cache = computeCache(S.data, S.cfg);
      for (const s of S.scripts) {
        if (s.static) continue;
        try {
          s.plots = evalScript(s.src, S.data);
          this._keyPlots(s);
        } catch (err) {
          this.emit("scripterror", { id: s.id, error: err });
        }
      }
      this._rebuildPlots(true);
    }
    _keyPlots(s) {
      s.plots.forEach((p, j) => p.key = "s" + s.id + ":" + j);
    }
    _rebuildPlots(quiet) {
      this.S.plots = this.S.scripts.filter((s) => !s.hid).flatMap((s) => s.plots);
      this.dirty = true;
      if (!quiet) this.legend.sync(true);
    }
    _scriptInfo(s) {
      return { id: s.id, name: s.name, visible: !s.hid, plots: s.plots.map((p) => ({ name: p.name, color: p.col })) };
    }
    _indChanged() {
      this.S.cache = computeCache(this.S.data, this.S.cfg);
      layout(this);
      this.legend.sync(true);
      this.dirty = true;
      this.emit("indicators", this.getIndicators());
    }
    _legendAction(k, a, el) {
      const s = k.startsWith("s:") ? this.S.scripts.find((x) => String(x.id) === k.slice(2)) : null;
      if (k.startsWith("s:") && !s) return;
      const ev = {
        kind: s ? "script" : "indicator",
        id: s ? s.id : k,
        action: a === "del" ? "remove" : a === "eye" ? "toggle" : s ? "edit" : "settings",
        el,
        defaultPrevented: false,
        preventDefault() {
          this.defaultPrevented = true;
        }
      };
      this.emit("legendaction", ev);
      if (ev.defaultPrevented) return;
      if (s) {
        if (a === "del") this.removeScript(s.id);
        else if (a === "eye") this.setScriptVisible(s.id, s.hid);
        return;
      }
      if (a === "del") this.removeIndicator(k);
      else if (a === "eye") this.setIndicatorVisible(k, !!this.S.hid[k]);
    }
    _tweenTo(bars) {
      this.S.yfix = null;
      const n = this.S.data.length, v = this.S.view, vis = bars + 10;
      const toW = clamp(this.L.pw / vis, 1.5, maxBarW(this)), toStart = n - bars;
      this.S.tween = { fw: v.barW, fs: v.start, tw: toW, ts: toStart, t0: performance.now(), dur: 380 };
    }
    /** Footprint types need wide columns: zoom in when one is picked, and back to the old zoom when leaving it. */
    _fitType(fp, instant) {
      const S = this.S, v = S.view, pw = this.L.pw, n = S.data.length;
      if (!n || !pw) return;
      let tw;
      if (fp) {
        if (v.barW < 60) this._preFpW = v.barW;
        tw = clamp(Math.max(v.barW, 124), 2, 260);
      } else {
        tw = clamp(this._preFpW || pw / 130, 1.5, 44);
        if (v.barW <= 44) return;
      }
      const end = Math.min(v.start + pw / v.barW, n + 1.5);
      const ts = end - pw / tw;
      S.yfix = null;
      S.zt = null;
      S.inertia = null;
      if (instant || this.reduce) {
        v.barW = tw;
        v.start = ts;
        S.tween = null;
        clampView(this);
      } else S.tween = { fw: v.barW, fs: v.start, tw, ts, t0: performance.now(), dur: 460 };
      this.dirty = true;
    }
    _draw(now) {
      if (!this.S.data.length) {
        const { W, H } = this.L;
        if (!W) return;
        this.ctx.fillStyle = this.ST.bg1 || this.C.panel;
        this.ctx.fillRect(0, 0, W, H);
        return;
      }
      draw(this, now);
      this.legend.sync();
    }
    _loop(now) {
      if (this._dead) return;
      const S = this.S;
      const dt = this._lastNow ? Math.min(0.05, Math.max(1e-3, (now - this._lastNow) / 1e3)) : 0.016;
      this._lastNow = now;
      if (this.sp.step(dt)) this.dirty = true;
      if (S.tween || S.drag) {
        S.zt = null;
        if (S.tween) S.inertia = null;
      }
      const z = S.zt, ine = S.inertia;
      if (z) {
        const v = S.view;
        v.barW += (z.w - v.barW) * (1 - Math.exp(-dt / 0.075));
        if (Math.abs(z.w - v.barW) < 3e-3) {
          v.barW = z.w;
          S.zt = null;
        }
        v.start = z.idx - z.ax / v.barW;
        clampView(this);
        this.dirty = true;
      }
      if (ine) {
        const v = S.view, s0 = v.start;
        v.start += ine.v * dt * 1e3;
        clampView(this);
        ine.v *= Math.exp(-dt / 0.32);
        if (v.start === s0 || Math.abs(ine.v * v.barW) < 0.02) S.inertia = null;
        this.dirty = true;
      }
      const tw = S.tween;
      if (tw) {
        const p = clamp((now - tw.t0) / tw.dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
        S.view.barW = tw.fw + (tw.tw - tw.fw) * e;
        S.view.start = tw.fs + (tw.ts - tw.fs) * e;
        if (p >= 1) S.tween = null;
        clampView(this);
        this.dirty = true;
      }
      this.legend.frame();
      if (this.dirty || S.intro) {
        this.dirty = false;
        this._draw(now);
      }
      const rk = S.data.length && this.L.pw ? S.view.start.toFixed(3) + "|" + S.view.barW.toFixed(4) + "|" + S.data.length : "";
      if (rk && rk !== this._rangeKey) {
        this._rangeKey = rk;
        this.emit("rangechange", this.getVisibleRange());
      }
      this._raf = requestAnimationFrame(this._loop);
    }
  };
  var createChart = (container, opts) => new Chart(container, opts);

  // src/data/demo-feed.js
  function generateBars(sym, ms) {
    const n = ms >= 6048e5 ? 320 : 900;
    const r = rng(hash(sym.s + ms));
    const sig = sym.vol * Math.sqrt(ms / 864e5);
    const end = Math.floor(Date.now() / ms) * ms;
    const out = [];
    let price = 100, g = 1, tr = 0;
    for (let i = 0; i < n; i++) {
      g = 0.93 * g + 0.07 * (0.4 + r() * 1.6);
      tr = 0.97 * tr + 0.03 * gauss(r) * sig * 0.9;
      const ret = tr + sig * g * gauss(r);
      const o = price, c = o * Math.exp(ret), w = sig * g;
      const h = Math.max(o, c) * (1 + Math.abs(gauss(r)) * w * 0.4);
      const l = Math.min(o, c) * (1 - Math.abs(gauss(r)) * w * 0.4);
      const v = sym.v * (0.5 + r()) * (1 + Math.abs(ret) / sig * 0.7);
      out.push({ t: end - (n - 1 - i) * ms, o, h, l, c, v });
      price = c;
    }
    const k = sym.p / out[n - 1].c;
    for (const b of out) {
      b.o *= k;
      b.h *= k;
      b.l *= k;
      b.c *= k;
    }
    return out;
  }
  var fill = (sym) => Object.assign({ vol: 0.02, v: 1e3, p: 100 }, sym);
  var DemoFeed = class {
    constructor({ interval = 700 } = {}) {
      this.interval = interval;
      this._last = /* @__PURE__ */ new Map();
    }
    getBars(sym, ms) {
      const bars = generateBars(fill(sym), ms);
      this._last.set(sym.s + "|" + ms, { ...bars[bars.length - 1] });
      return Promise.resolve(bars);
    }
    subscribe(sym, ms, onTick) {
      const s = fill(sym), key = s.s + "|" + ms;
      let b = this._last.get(key);
      if (!b) {
        const g = generateBars(s, ms);
        b = { ...g[g.length - 1] };
      }
      let tv = 1;
      const tick = () => {
        const now = Date.now(), r = Math.random;
        while (now >= b.t + ms) {
          b = { t: b.t + ms, o: b.c, h: b.c, l: b.c, c: b.c, v: 0 };
          onTick({ ...b });
        }
        const g = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
        tv = tv * 0.92 + 0.08 * (0.4 + r() * 1.6);
        let mv = g * s.vol * 55e-4 * tv;
        if (r() < 0.06) mv *= 3.5;
        b.c = Math.max(b.c * Math.exp(mv), 1e-6);
        b.h = Math.max(b.h, b.c);
        b.l = Math.min(b.l, b.c);
        b.v += s.v * r() * 0.01;
        this._last.set(key, { ...b });
        onTick({ ...b });
      };
      const id = setInterval(tick, this.interval);
      return () => clearInterval(id);
    }
  };

  // src/ui-kit/terminal.js
  function mountTerminal(opts = {}) {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const reduce = prefersReducedMotion();
    const esc2 = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
    const SYMS = SYMBOLS, TFS = TIMEFRAMES, DEF = IND_DEF, ST_DEF2 = ST_DEF;
    const TYPES2 = [
      ["candles", "Candles", "i-candles"],
      ["hollow", "Hollow candles", "i-hollow"],
      ["bars", "Bars", "i-bars"],
      ["line", "Line", "i-line"],
      ["area", "Area", "i-area"],
      // order flow (footprint) types, drawn by the SDK — src/render/footprint.js
      ["footprint", "Footprint", "i-footprint"],
      ["fpdelta", "Delta footprint", "i-fpdelta"],
      ["fpvolume", "Volume footprint", "i-fpvolume"],
      ["fpprofile", "Footprint profile", "i-fpprofile"]
    ];
    $("symbol#i-candles")?.parentNode.insertAdjacentHTML(
      "beforeend",
      '<symbol id="i-footprint" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M12 3.5v17M4.5 7.75h15M4.5 12h15M4.5 16.25h15"/></symbol><symbol id="i-fpdelta" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M4.5 12h15M10 7.75h4M12 5.75v4M10 16.25h4"/></symbol><symbol id="i-fpvolume" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M4.5 7.75h15M4.5 16.25h15"/><rect x="7" y="10.25" width="10" height="3.5" rx=".6" fill="currentColor" fill-opacity=".45"/></symbol><symbol id="i-fpprofile" viewBox="0 0 24 24"><path d="M5 3.5v17M5 6h6M5 9.5h10M5 13h14M5 16.5h8M5 20h4"/></symbol>'
    );
    const gen = generateBars;
    const savedST = (() => {
      try {
        return JSON.parse(localStorage.getItem("chart-settings")) || {};
      } catch (_) {
        return {};
      }
    })();
    if (savedST.upCol === "#2fb58a" && savedST.dnCol === "#e2556a") {
      delete savedST.upCol;
      delete savedST.dnCol;
    }
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("chart-theme");
    } catch (_) {
    }
    document.documentElement.dataset.theme = savedTheme || "dark";
    const chartBox = $("#chartBox");
    const chart = createChart(chartBox, {
      theme: savedTheme || "dark",
      frame: false,
      tooltips: false,
      keyboard: false,
      symbol: SYMS[0],
      timeframe: TFS[5][1],
      settings: savedST,
      indicators: { vol: true, sma: true, ema: false, bb: false, rsi: false },
      ...opts.chart || {}
    });
    chartBox.prepend(chart.root);
    chart.legend.el.querySelector(".l1").after($("#trade"));
    const S = new Proxy(chart.S, {
      get(t, k) {
        if (k === "tf") return TFS.find((x) => x[1] === t.tf) || ["", t.tf];
        return t[k];
      },
      set(t, k, v) {
        if (k === "tf") t.tf = Array.isArray(v) ? v[1] : v;
        else t[k] = v;
        return true;
      }
    });
    Object.assign(chart.S, { pos: {}, posHit: null, ahov: null });
    chart.setData(gen(chart.S.sym, chart.S.tf), { animate: false });
    const ST = chart.ST, L = chart.L, M = chart.M, C = chart.C, SP = chart.sp, cv = chart.canvas;
    let UP = ST.upCol, DN = ST.dnCol;
    let liveT = 0;
    const crossDash2 = () => crossDash(ST), lastDash2 = () => lastDash(ST), gridDash2 = () => gridDash(ST);
    const tp2 = (t) => tp(t, ST.tz), hm2 = (d, full) => hm(d, full, ST.h12);
    const fmtP2 = (v, d = S.sym.dec) => fmtP(v, d);
    const fmtTick2 = (t, prev) => fmtTick(t, prev, chart.S.tf, ST), fmtFull2 = (t) => fmtFull(t, chart.S.tf, ST);
    const countdown2 = () => countdown(S.data[S.data.length - 1].t, chart.S.tf);
    const timeAt2 = (i) => timeAt(chart, i), visRange2 = () => visRange(chart);
    const px2 = (i) => px(chart, i), py2 = (p) => py(chart, p), priceAt2 = (y) => priceAt(chart, y);
    const isOn2 = (k) => isOn(chart, k);
    const iname2 = (k) => iname(k, S.cfg), idot2 = (k) => idot(k, S.cfg, UP, DN);
    const cur2 = () => cur(chart), remember2 = (snap) => remember(chart, snap);
    const layout2 = () => layout(chart), resize = () => chart.resize(), draw2 = (now) => chart._draw(now);
    const resetView2 = (bars) => resetView(chart, bars), clampView2 = () => clampView(chart);
    const playIntro = () => chart._playIntro();
    const syncLegend = () => chart.legend.sync(), invalidateLegend = () => chart.legend.invalidate();
    const undo2 = () => chart.undo(), updCursor = () => chart._updCursor && chart._updCursor();
    function setTool(t) {
      chart.setTool(t);
    }
    function recalc() {
      chart._recalc();
      syncScrList();
    }
    function readTheme2() {
      chart.setTheme(document.documentElement.dataset.theme, ST.ui);
    }
    function load(replay = true) {
      chart.setSymbol(chart.S.sym, chart.S.tf);
      chart.setData(gen(chart.S.sym, chart.S.tf), { animate: replay });
      syncLegend();
      syncInfo();
      syncWatch();
      syncTrade();
      syncScrList();
    }
    function setLegendCollapsed(on) {
      chart.setLegendCollapsed(on);
      if (on && popK) closePop();
      try {
        localStorage.setItem("chart-legend-min", on ? "1" : "");
      } catch (_) {
      }
    }
    function drawPos(c, chips) {
      S.posHit = null;
      if (!ST.posLine) return;
      const p = S.pos[S.sym.s];
      if (!p || !S.data.length) return;
      const last = S.data[S.data.length - 1].c, y = py2(p.entry), q = p.q, long = q > 0;
      const pnl = (last - p.entry) * q, up = pnl >= 0, col = up ? UP : DN, ink = inkFor(col);
      chips.push({ p: p.entry, bg: col, fg: ink });
      if (y < 0 || y > L.mh) return;
      c.save();
      c.strokeStyle = col;
      c.lineWidth = 1;
      c.setLineDash([5, 4]);
      c.globalAlpha = 0.9;
      c.beginPath();
      const yy = Math.round(y) + 0.5;
      c.moveTo(0, yy);
      c.lineTo(L.pw, yy);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      c.font = "500 11px Inter, system-ui, sans-serif";
      const txt = (long ? "LONG " : "SHORT ") + +Math.abs(q).toFixed(6) + "   " + (up ? "+" : "") + fmtP2(pnl, 2);
      const x0 = 14, w = c.measureText(txt).width + 14 + 24, top = y - 10;
      c.fillStyle = col;
      c.beginPath();
      c.roundRect(x0, top, w, 20, 3);
      c.fill();
      c.fillStyle = ink;
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.fillText(txt, x0 + 8, y + 0.5);
      const cx = x0 + w - 12;
      c.strokeStyle = ink;
      c.lineWidth = 1.4;
      c.globalAlpha = 0.8;
      c.beginPath();
      c.moveTo(cx - 3.5, y - 3.5);
      c.lineTo(cx + 3.5, y + 3.5);
      c.moveTo(cx + 3.5, y - 3.5);
      c.lineTo(cx - 3.5, y + 3.5);
      c.stroke();
      c.restore();
      S.posHit = { x: x0 + w - 24, y: top, w: 24, h: 20 };
    }
    const lastPx = () => S.data[S.data.length - 1].c;
    function spreadOf(p) {
      const t = Math.pow(10, -S.sym.dec);
      return Math.max(t * (S.sym.dec >= 5 ? 4 : 2), +(p * 3e-5).toFixed(S.sym.dec));
    }
    function syncTrade() {
      if (!S.data.length) return;
      const p = lastPx(), sp = spreadOf(p);
      $("#bidTxt").textContent = fmtP2(p - sp / 2);
      $("#askTxt").textContent = fmtP2(p + sp / 2);
      $("#sprTxt").textContent = fmtP2(sp);
    }
    function order(side) {
      const qty = parseFloat($("#qty").value);
      if (!(qty > 0)) {
        toast("Enter a quantity");
        return;
      }
      const p = lastPx(), sp = spreadOf(p), fill2 = side > 0 ? p + sp / 2 : p - sp / 2, sym = S.sym.s, c0 = S.pos[sym];
      let q = c0 ? c0.q : 0, e = c0 ? c0.entry : 0, real = null;
      if (!q || Math.sign(q) === side) {
        e = (Math.abs(q) * e + qty * fill2) / (Math.abs(q) + qty);
        q += side * qty;
      } else {
        const cl = Math.min(Math.abs(q), qty);
        real = (fill2 - e) * cl * Math.sign(q);
        q += side * qty;
        if (Math.abs(q) < 1e-9) q = 0;
        else if (Math.sign(q) === side) e = fill2;
      }
      if (q) S.pos[sym] = { q, entry: e };
      else delete S.pos[sym];
      toast((side > 0 ? "Bought " : "Sold ") + +qty.toFixed(6) + " " + sym + " @ " + fmtP2(fill2) + (real != null ? "  \xB7  P&L " + (real >= 0 ? "+" : "") + fmtP2(real, 2) : ""));
      chart.dirty = true;
      syncTrades();
    }
    function closePos() {
      const p = S.pos[S.sym.s];
      if (!p) return;
      const pnl = (lastPx() - p.entry) * p.q;
      delete S.pos[S.sym.s];
      toast("Position closed  \xB7  P&L " + (pnl >= 0 ? "+" : "") + fmtP2(pnl, 2));
      S.posHit = null;
      chart.dirty = true;
      updCursor();
      syncTrades();
    }
    $("#sellBtn").onclick = () => order(-1);
    $("#buyBtn").onclick = () => order(1);
    $("#qbox").addEventListener("click", (e) => {
      const b = e.target.closest("[data-q]");
      if (!b) return;
      const el = $("#qty"), up = +b.dataset.q > 0;
      let q = parseFloat(el.value) || 0;
      const st = up ? q >= 1 ? 1 : 0.1 : q > 1 ? 1 : 0.1;
      el.value = Math.max(0.1, +(q + (up ? st : -st)).toFixed(4));
    });
    const Glide = /* @__PURE__ */ (() => {
      const live = /* @__PURE__ */ new Set(), CH = ["x", "y", "w", "h", "o"], K = { x: 360, y: 360, w: 360, h: 360, o: 900 };
      let raf = 0, lt = 0;
      const mk = () => ({ x: 0, v: 0, t: 0 });
      function paint(g) {
        const st = g.el.style;
        st.transform = `translate3d(${g.x.x}px,${g.y.x}px,0)`;
        st.width = Math.max(0, g.w.x) + "px";
        st.height = Math.max(0, g.h.x) + "px";
        st.opacity = Math.min(1, Math.max(0, g.o.x));
      }
      function frame(t) {
        raf = 0;
        const dt = Math.min(0.05, Math.max(1e-3, (t - lt) / 1e3));
        lt = t;
        const n = Math.ceil(dt * 120), h = dt / n;
        for (const g of live) {
          let still = true;
          for (const k of CH) {
            const c = g[k], s = K[k] * g.f, d = 2 * Math.sqrt(s);
            for (let i = 0; i < n; i++) {
              c.v += (s * (c.t - c.x) - d * c.v) * h;
              c.x += c.v * h;
            }
            if (Math.abs(c.t - c.x) < 0.02 && Math.abs(c.v) < 0.05) {
              c.x = c.t;
              c.v = 0;
            } else still = false;
          }
          paint(g);
          if (still) live.delete(g);
        }
        if (live.size) raf = requestAnimationFrame(frame);
      }
      const wake = (g) => {
        live.add(g);
        if (!raf) {
          lt = performance.now();
          raf = requestAnimationFrame(frame);
        }
      };
      return (el, f = 1) => {
        const g = { el, f, x: mk(), y: mk(), w: mk(), h: mk(), o: mk() };
        return {
          alpha: () => g.o.x,
          snap(r) {
            for (const k of ["x", "y", "w", "h"]) {
              g[k].x = g[k].t = r[k];
              g[k].v = 0;
            }
            paint(g);
          },
          to(r) {
            if (reduce) return this.snap(r);
            g.x.t = r.x;
            g.y.t = r.y;
            g.w.t = r.w;
            g.h.t = r.h;
            wake(g);
          },
          show(v) {
            g.o.t = v;
            if (reduce) {
              g.o.x = v;
              paint(g);
            } else wake(g);
          }
        };
      };
    })();
    function relBox(el, box) {
      let x = 0, y = 0, e = el;
      while (e && e !== box) {
        x += e.offsetLeft;
        y += e.offsetTop;
        e = e.offsetParent;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    }
    function slider(box, sel, opt = {}) {
      const hl = document.createElement("i"), pill = document.createElement("i");
      hl.className = "hl";
      pill.className = "pill";
      box.prepend(pill);
      box.prepend(hl);
      const gh = Glide(hl), gp = Glide(pill, 1.7);
      let cur3 = null, mx = 0, my = 0, activeEl = null;
      const aim = (it) => {
        cur3 = it;
        const r = relBox(it, box);
        if (gh.alpha() < 0.05) gh.snap(r);
        else gh.to(r);
        gh.show(1);
      };
      const pick = (el) => {
        const it = el && el.closest && el.closest(sel);
        return it && box.contains(it) ? it : null;
      };
      if (opt.hover !== false) {
        box.addEventListener("pointerover", (e) => {
          const it = pick(e.target);
          if (it && it !== cur3) aim(it);
        });
        box.addEventListener("pointermove", (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!cur3) {
            const it = pick(e.target);
            if (it) aim(it);
          }
        }, { passive: true });
        box.addEventListener("pointerleave", () => {
          cur3 = null;
          gh.show(0);
        });
        box.addEventListener("scroll", () => {
          const it = pick(document.elementFromPoint(mx, my));
          if (it && it !== cur3) aim(it);
        }, { passive: true });
      }
      return {
        active(el) {
          activeEl = el;
          if (!el) {
            gp.show(0);
            return;
          }
          const r = relBox(el, box);
          if (gp.alpha() < 0.05) gp.snap(r);
          else gp.to(r);
          gp.show(1);
        },
        refresh() {
          if (activeEl) gp.snap(relBox(activeEl, box));
        }
      };
    }
    const menus = [$("#symMenu"), $("#tfMenu"), $("#typeMenu"), $("#indMenu"), $("#profMenu"), $("#alertMenu")];
    let openMenu = null;
    function closeMenus() {
      menus.forEach((m) => m.classList.remove("open"));
      $$(".btn.act").forEach((b) => b.classList.remove("act"));
      openMenu = null;
      closePop();
    }
    function toggleMenu(menu, trigger) {
      if (openMenu === menu) {
        closeMenus();
        return;
      }
      closeMenus();
      const r = trigger.getBoundingClientRect();
      menu.style.top = r.bottom + 8 + "px";
      menu.style.left = clamp(r.left, 8, innerWidth - menu.offsetWidth - 8) + "px";
      menu.classList.add("open");
      trigger.classList.add("act");
      openMenu = menu;
    }
    document.addEventListener("pointerdown", (e) => {
      if (openMenu && !openMenu.contains(e.target) && !e.target.closest("#symBtn,#tfBtn,#typeBtn,#indBtn,#avBtn,#alertBtn,#alertPop")) closeMenus();
      if (popK && !$("#pop").contains(e.target) && !e.target.closest(".legend .l2")) closePop();
    });
    const symSlide = slider($("#symList"), ".mi");
    let symTab = "all";
    const STABS = [["all", "All"], ["stock", "Stocks"], ["futures", "Futures"], ["crypto", "Crypto"], ["forex", "Forex"], ["index", "Indices"], ["metal", "Metals"]];
    const TYLBL = { stock: "Stock", futures: "Futures", crypto: "Crypto", forex: "Forex", index: "Index", metal: "Metal" };
    $("#symTabs").innerHTML = STABS.map((t) => `<button class="btn" data-k="${t[0]}">${t[1]}</button>`).join("");
    const symTabSlide = slider($("#symTabs"), ".btn");
    function markSymTab() {
      const el = $(`#symTabs [data-k="${symTab}"]`);
      $$("#symTabs .btn").forEach((b) => b.classList.toggle("on", b === el));
      symTabSlide.active(el);
    }
    $("#symTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      symTab = b.dataset.k;
      markSymTab();
      renderSyms($("#symIn").value);
    });
    const LOGO_COL = ["#5b8def", "#e9a23b", "#2fb58a", "#e2556a", "#9b7bf2", "#f08d49", "#3fb6cf", "#d16ba5", "#6cbf4a", "#8e9aaf"];
    const symLogo = (sym) => {
      const col = LOGO_COL[hash(sym.s) % LOGO_COL.length], ini = sym.s.replace(/[^A-Z]/gi, "").slice(0, 2).toUpperCase();
      return sym.logo ? `<span class="slogo img" style="background-image:url('${esc2(sym.logo)}')" aria-hidden="true">${ini}</span>` : `<span class="slogo" style="--lc:${col}" aria-hidden="true">${ini}</span>`;
    };
    function syncSymLogo() {
      const t = document.createElement("template");
      t.innerHTML = symLogo(S.sym);
      const n = t.content.firstChild;
      n.id = "symLogo";
      $("#symLogo").replaceWith(n);
    }
    function renderSyms(q = "") {
      q = q.trim().toLowerCase();
      const list = SYMS.filter((s) => (symTab === "all" || s.t === symTab) && (!q || s.s.toLowerCase().includes(q) || s.d.toLowerCase().includes(q) || s.x.toLowerCase().includes(q) || TYLBL[s.t].toLowerCase().includes(q)));
      $("#symItems").innerHTML = list.length ? list.map((s) => `<div class="mi${s === S.sym ? " on" : ""}" data-s="${s.s}">${symLogo(s)}<span class="a">${s.s}</span><span class="b">${s.d}</span><span class="x">${s.x} \xB7 ${TYLBL[s.t]}</span><span class="pr"></span><span class="ch"></span></div>`).join("") : '<div class="empty">No matches</div>';
      syncSymLive();
    }
    function syncSymLive() {
      $$("#symItems .mi[data-s]").forEach((m) => {
        const w = WL.find((x) => x.sym.s === m.dataset.s);
        if (!w) return;
        const ch = (w.price / w.base - 1) * 100;
        $(".pr", m).textContent = fmtP2(w.price, w.sym.dec);
        const c = $(".ch", m);
        c.textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2) + "%";
        c.className = "ch " + (ch >= 0 ? "up" : "dn");
      });
    }
    $("#symBtn").onclick = () => {
      renderSyms();
      markSymTab();
      $("#symIn").value = "";
      smSync($("#symIn"));
      toggleMenu($("#symMenu"), $("#symBtn"));
      setTimeout(() => $("#symIn").focus(), 30);
    };
    $("#symIn").addEventListener("input", (e) => renderSyms(e.target.value));
    $("#symIn").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const f = $("#symItems .mi[data-s]");
        if (f) pickSym(f.dataset.s);
      }
    });
    $("#symItems").addEventListener("click", (e) => {
      const it = e.target.closest("[data-s]");
      if (it) pickSym(it.dataset.s);
    });
    function pickSym(s) {
      closeMenus();
      const sym = SYMS.find((x) => x.s === s);
      if (!sym || sym === S.sym) return;
      S.sym = sym;
      $("#symTxt").textContent = sym.s;
      syncSymLogo();
      load();
    }
    const typeSlide = slider($("#typeBox"), ".mi");
    $("#typeItems").innerHTML = TYPES2.map((t) => `<div class="mi${t[0] === S.type ? " on" : ""}" data-t="${t[0]}"><svg class="i"><use href="#${t[2]}"/></svg>${t[1]}<svg class="i s chk"><use href="#i-check"/></svg></div>`).join("");
    $("#typeBtn").onclick = () => toggleMenu($("#typeMenu"), $("#typeBtn"));
    $("#typeItems").addEventListener("click", (e) => {
      const it = e.target.closest("[data-t]");
      if (!it) return;
      S.type = it.dataset.t;
      const t = TYPES2.find((x) => x[0] === S.type);
      $("#typeTxt").textContent = t[1];
      $("#typeUse").setAttribute("href", "#" + t[2]);
      $$("#typeItems .mi").forEach((m) => m.classList.toggle("on", m === it));
      closeMenus();
      playIntro();
      invalidateLegend();
      syncLegend();
    });
    const indSlide = slider($("#indBox"), ".mi");
    function renderIndMenu() {
      $("#indItems").innerHTML = IND_KEYS.map((k) => `<div class="mi${S.ind[k] ? " on" : ""}" data-i="${k}"><span style="width:6px;height:6px;border-radius:50%;background:${idot2(k)}"></span>${iname2(k)}<svg class="i s chk"><use href="#i-check"/></svg></div>`).join("");
    }
    renderIndMenu();
    $("#indBtn").onclick = () => toggleMenu($("#indMenu"), $("#indBtn"));
    $("#indItems").addEventListener("click", (e) => {
      const it = e.target.closest("[data-i]");
      if (it) toggleInd(it.dataset.i);
    });
    function syncIndMenu() {
      $$("#indItems .mi").forEach((m) => m.classList.toggle("on", !!S.ind[m.dataset.i]));
    }
    function toggleInd(k) {
      S.ind[k] = !S.ind[k];
      if (S.ind[k]) S.hid[k] = false;
      syncIndMenu();
      layout2();
      invalidateLegend();
      syncLegend();
      chart.dirty = true;
    }
    function removeInd(k) {
      S.ind[k] = false;
      S.hid[k] = false;
      if (popK === k) closePop();
      syncIndMenu();
      layout2();
      invalidateLegend();
      syncLegend();
      chart.dirty = true;
    }
    const pop = $("#pop");
    let popK = null;
    const SW2 = ["#e9b44c", "#6ea8ff", "#b393ff", "#2fb58a", "#e2556a", "#f08d49", "#4fc3d9", "#9aa3b2"];
    const FIELDS = {
      vol: [["op", "Opacity %", { min: 5, max: 100, step: 5 }]],
      sma: [["p", "Period", { min: 1, max: 500, step: 1 }], ["col", "Color"], ["w", "Thickness", { min: 0.5, max: 4, step: 0.5 }]],
      ema: [["p", "Period", { min: 1, max: 500, step: 1 }], ["col", "Color"], ["w", "Thickness", { min: 0.5, max: 4, step: 0.5 }]],
      bb: [["p", "Period", { min: 2, max: 500, step: 1 }], ["m", "Std dev", { min: 0.5, max: 5, step: 0.5 }], ["col", "Color"], ["w", "Thickness", { min: 0.5, max: 4, step: 0.5 }]],
      rsi: [["p", "Period", { min: 2, max: 100, step: 1 }], ["lo", "Oversold", { min: 1, max: 49, step: 1 }], ["hi", "Overbought", { min: 51, max: 99, step: 1 }], ["col", "Color"], ["w", "Thickness", { min: 0.5, max: 4, step: 0.5 }]]
    };
    const fopt = (f) => FIELDS[popK].find((x) => x[0] === f)[2];
    function renderPop() {
      const k = popK, cfg = S.cfg[k];
      pop.innerHTML = `<h4>${iname2(k)}</h4>` + FIELDS[k].map((f) => {
        if (f[0] === "col") return `<div class="pf"><span>${f[1]}</span><div class="sw">${SW2.map((c) => `<button data-c="${c}" class="${c === cfg.col ? "on" : ""}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div></div>`;
        const o = f[2];
        return `<div class="pf"><span>${f[1]}</span><div class="stp"><button data-f="${f[0]}" data-d="-1" aria-label="Decrease">\u2212</button><input type="number" data-f="${f[0]}" min="${o.min}" max="${o.max}" step="${o.step}" value="${cfg[f[0]]}"><button data-f="${f[0]}" data-d="1" aria-label="Increase">+</button></div></div>`;
      }).join("") + `<div class="pfoot"><button class="pbtn" data-a="reset">Reset</button><button class="pbtn dng" data-a="del">Remove</button></div>`;
    }
    function applyCfg() {
      recalc();
      invalidateLegend();
      syncLegend();
      chart.dirty = true;
      const h = $("h4", pop);
      if (h && popK) h.textContent = iname2(popK);
      const ind = $(`#indItems [data-i="${popK}"]`);
      if (ind && popK) syncIndLabel();
    }
    function syncIndLabel() {
      $$("#indItems .mi").forEach((m) => {
        const k = m.dataset.i;
        m.childNodes[1].nodeValue = iname2(k);
        m.firstChild.style.background = idot2(k);
      });
    }
    function openPop(k, chipEl) {
      if (popK === k && pop.classList.contains("open")) {
        closePop();
        return;
      }
      closeMenus();
      popK = k;
      renderPop();
      const r = chipEl.getBoundingClientRect();
      pop.style.top = r.bottom + 8 + "px";
      pop.style.left = clamp(r.left, 8, innerWidth - 244 - 8) + "px";
      pop.classList.add("open");
      invalidateLegend();
      syncLegend();
    }
    function closePop() {
      if (!popK) return;
      popK = null;
      pop.classList.remove("open");
      invalidateLegend();
      if (S.data.length) syncLegend();
    }
    pop.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-c]");
      if (sw) {
        S.cfg[popK].col = sw.dataset.c;
        $$(".sw button", pop).forEach((b) => b.classList.toggle("on", b === sw));
        syncIndLabel();
        applyCfg();
        return;
      }
      const st = e.target.closest("button[data-d]");
      if (st) {
        const f = st.dataset.f, o = fopt(f);
        let v = +(S.cfg[popK][f] + +st.dataset.d * o.step).toFixed(2);
        v = clamp(v, o.min, o.max);
        S.cfg[popK][f] = v;
        $(`input[data-f="${f}"]`, pop).value = v;
        applyCfg();
        return;
      }
      const a = e.target.closest("[data-a]");
      if (a) {
        if (a.dataset.a === "reset") {
          S.cfg[popK] = JSON.parse(JSON.stringify(DEF[popK]));
          renderPop();
          applyCfg();
        } else {
          const k = popK;
          closePop();
          removeInd(k);
        }
      }
    });
    pop.addEventListener("input", (e) => {
      const i = e.target.closest("input[data-f]");
      if (!i) return;
      const f = i.dataset.f, o = fopt(f);
      let v = parseFloat(i.value);
      if (!isFinite(v)) return;
      if (f === "p" || f === "lo" || f === "hi") v = Math.round(v);
      if (v >= o.min && v <= o.max) {
        S.cfg[popK][f] = v;
        applyCfg();
      }
    });
    pop.addEventListener("change", (e) => {
      const i = e.target.closest("input[data-f]");
      if (!i) return;
      const f = i.dataset.f, o = fopt(f);
      let v = parseFloat(i.value);
      if (!isFinite(v)) v = S.cfg[popK][f];
      if (f === "p" || f === "lo" || f === "hi") v = Math.round(v);
      v = clamp(v, o.min, o.max);
      S.cfg[popK][f] = v;
      i.value = v;
      applyCfg();
    });
    const TFNAME = { "1m": "1 minute", "5m": "5 minutes", "15m": "15 minutes", "1h": "1 hour", "4h": "4 hours", "1D": "1 day", "1W": "1 week" };
    const tfSlide = slider($("#tfBox"), ".mi");
    $("#tfItems").innerHTML = TFS.map((t) => `<div class="mi" data-tf="${t[0]}"><span class="a">${t[0]}</span><span class="b">${TFNAME[t[0]] || ""}</span><svg class="i s chk"><use href="#i-check"/></svg></div>`).join("");
    function markTf() {
      $("#tfTxt").textContent = S.tf[0];
      $$("#tfItems .mi").forEach((m) => m.classList.toggle("on", m.dataset.tf === S.tf[0]));
    }
    $("#tfBtn").onclick = () => toggleMenu($("#tfMenu"), $("#tfBtn"));
    $("#tfItems").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tf]");
      if (!b) return;
      const t = TFS.find((x) => x[0] === b.dataset.tf);
      closeMenus();
      if (t === S.tf) return;
      S.tf = t;
      markTf();
      load();
    });
    const topSlide = slider($("#top"), ".btn");
    const toolSlide = slider($("#tools"), ".tb");
    $("#tools").addEventListener("click", (e) => {
      const b = e.target.closest(".tb");
      if (!b) return;
      if (b.dataset.tool) {
        setTool(b.dataset.tool === S.tool ? "cursor" : b.dataset.tool);
        if (S.tool !== "cursor" && S.hide) {
          S.hide = false;
          $("#eyeBtn").classList.remove("off");
          chart.dirty = true;
        }
        if (S.tool !== "cursor") toast(S.tool === "hline" || S.tool === "vline" ? "Click on the chart to place" : "Click and drag on the chart (or click two points)");
      }
    });
    $("#magBtn").onclick = (e) => {
      S.magnet = !S.magnet;
      e.currentTarget.classList.toggle("on", S.magnet);
      toast(S.magnet ? "Magnet on" : "Magnet off");
    };
    $("#eyeBtn").onclick = (e) => {
      S.hide = !S.hide;
      e.currentTarget.classList.toggle("off", S.hide);
      toast(S.hide ? "Drawings hidden" : "Drawings visible");
      chart.dirty = true;
    };
    $("#clearBtn").onclick = () => {
      if (cur2().length) {
        remember2();
        S.drawings[S.sym.s] = [];
        S.sel = null;
        S.hov = null;
        toast("Drawings removed  \xB7  Ctrl + Z to undo");
        chart.dirty = true;
      }
    };
    const railSlide = slider($("#rail"), ".tb");
    let panel = null;
    function openPanel(id, toggle) {
      if (id === "script" && ST.scrDock === "bottom") {
        setDockOpen(toggle ? !dockOpen() : true);
        return;
      }
      panel = toggle && panel === id ? null : id;
      $("#drawer").classList.toggle("open", !!panel);
      if (panel) $$(".dp").forEach((p) => p.classList.toggle("show", p.dataset.p === panel));
      const b = panel ? $(`#rail [data-panel="${panel}"]`) : null;
      $$("#rail .tb").forEach((t) => t.classList.toggle("on", t === b));
      railSlide.active(b);
      if (ST.scrDock === "bottom") $('#rail [data-panel="script"]').classList.toggle("on", dockOpen());
      else if (panel !== "script") closeSf();
    }
    $("#rail").addEventListener("click", (e) => {
      const b = e.target.closest("[data-panel]");
      if (!b) return;
      openPanel(b.dataset.panel, true);
    });
    const drawer = $("#drawer"), grip = $("#grip");
    let dw = 340, dwNext = 340, dwRaf = 0, rz = null;
    const dwMax = () => Math.max(240, Math.min(600, innerWidth * 0.5, innerWidth - 520));
    function setDw(w) {
      dw = clamp(w, 220, dwMax());
      drawer.style.setProperty("--dw", dw + "px");
    }
    grip.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      rz = { x: e.clientX, w: dw };
      drawer.classList.add("resizing");
      document.body.classList.add("rz");
    });
    grip.addEventListener("pointermove", (e) => {
      if (!rz) return;
      dwNext = rz.w + (rz.x - e.clientX);
      if (!dwRaf) dwRaf = requestAnimationFrame(() => {
        dwRaf = 0;
        setDw(dwNext);
      });
    });
    const endRz = () => {
      if (!rz) return;
      rz = null;
      drawer.classList.remove("resizing");
      document.body.classList.remove("rz");
    };
    grip.addEventListener("pointerup", endRz);
    grip.addEventListener("pointercancel", endRz);
    grip.addEventListener("dblclick", () => {
      drawer.classList.remove("resizing");
      setDw(340);
    });
    const bdock = $("#bdock"), scrSec = $('.dp[data-p="script"]');
    let bh = 280;
    try {
      bh = +localStorage.getItem("chart-bh") || 280;
    } catch (_) {
    }
    const bhMax = () => Math.max(220, innerHeight * 0.7);
    function setBh(h) {
      bh = clamp(h, 170, bhMax());
      bdock.style.setProperty("--bh", bh + "px");
    }
    setBh(bh);
    const dockOpen = () => bdock.classList.contains("open");
    function setDockOpen(on) {
      bdock.classList.remove("settled");
      bdock.classList.toggle("open", on);
      if (ST.scrDock === "bottom") $('#rail [data-panel="script"]').classList.toggle("on", on);
      if (!on) closeSf();
      else setTimeout(() => {
        if (dockOpen()) bdock.classList.add("settled");
      }, 460);
    }
    function setDock(where, open = true) {
      if (where === "bottom") {
        if (panel === "script") openPanel("script", true);
        ST.scrDock = "bottom";
        $("#bdockIn").appendChild(scrSec);
        scrSec.classList.add("dk");
        if (!$(".bwrap", scrSec)) {
          const wrap = document.createElement("div"), main = document.createElement("div"), side = document.createElement("div");
          wrap.className = "bwrap";
          main.className = "bmain";
          side.className = "bside";
          main.append($(".ed", scrSec), $(".edst", scrSec));
          side.append($("#sfBar"), $(".scrbar", scrSec), $("#scrMsg"), $("#scrList"));
          wrap.append(main, side);
          scrSec.append(wrap);
        }
        if (open) setDockOpen(true);
      } else {
        setDockOpen(false);
        ST.scrDock = "right";
        $('#rail [data-panel="script"]').classList.remove("on");
        $(".dwin").insertBefore(scrSec, $('.dp[data-p="trades"]'));
        scrSec.classList.remove("dk");
        const wrap = $(".bwrap", scrSec);
        if (wrap) {
          $(".dh", scrSec).after($("#sfBar"));
          $(".scr", scrSec).append($(".ed", scrSec), $(".edst", scrSec), $(".scrbar", scrSec), $("#scrMsg"), $("#scrList"));
          wrap.remove();
        }
        if (open) openPanel("script");
        else scrSec.classList.toggle("show", panel === "script");
      }
      try {
        localStorage.setItem("chart-settings", JSON.stringify(ST));
      } catch (_) {
      }
      const b = $("#scrDock");
      b.dataset.tt = where === "bottom" ? "Move to right panel" : "Move to bottom panel";
      $("use", b).setAttribute("href", where === "bottom" ? "#i-dockr" : "#i-dockb");
      sfSlide.refresh();
      paintGut();
    }
    $("#scrDock").onclick = () => {
      hideTip();
      setDock(ST.scrDock === "bottom" ? "right" : "bottom");
    };
    $("#scrHide").onclick = () => {
      hideTip();
      setDockOpen(false);
    };
    let brz = null, bNext = 0, bRaf = 0;
    $("#bgrip").addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault();
      $("#bgrip").setPointerCapture(e.pointerId);
      brz = { y: e.clientY, h: bh };
      bdock.classList.add("resizing");
      document.body.classList.add("rzv");
    });
    $("#bgrip").addEventListener("pointermove", (e) => {
      if (!brz) return;
      bNext = brz.h + (brz.y - e.clientY);
      if (!bRaf) bRaf = requestAnimationFrame(() => {
        bRaf = 0;
        setBh(bNext);
      });
    });
    const endBrz = () => {
      if (!brz) return;
      brz = null;
      bdock.classList.remove("resizing");
      document.body.classList.remove("rzv");
      try {
        localStorage.setItem("chart-bh", bh);
      } catch (_) {
      }
    };
    $("#bgrip").addEventListener("pointerup", endBrz);
    $("#bgrip").addEventListener("pointercancel", endBrz);
    $("#bgrip").addEventListener("dblclick", () => {
      setBh(280);
      try {
        localStorage.setItem("chart-bh", 280);
      } catch (_) {
      }
    });
    addEventListener("resize", () => setBh(bh));
    const WL = SYMS.map((s) => {
      const r = rng(hash("wl" + s.s));
      return { sym: s, price: s.p, base: s.p / (1 + (r() - 0.45) * 0.05) };
    });
    $("#wlCount").textContent = WL.length + " symbols";
    $("#wlRows").insertAdjacentHTML("beforeend", WL.map((w) => `<div class="row" data-s="${w.sym.s}"><div class="n">${w.sym.s}<small>${w.sym.x}</small></div><div class="p"></div><div class="c"></div></div>`).join(""));
    slider($("#wlRows"), ".row");
    $("#wlRows").addEventListener("click", (e) => {
      const r = e.target.closest("[data-s]");
      if (r) {
        pickSym(r.dataset.s);
        markWatch();
      }
    });
    function markWatch() {
      $$("#wlRows .row").forEach((r) => r.classList.toggle("cur", r.dataset.s === S.sym.s));
    }
    function syncWatch() {
      const rows = $$("#wlRows .row");
      WL.forEach((w, i) => {
        if (w.sym === S.sym && S.data.length) w.price = S.data[S.data.length - 1].c;
        const ch = (w.price / w.base - 1) * 100, r = rows[i];
        r.children[1].textContent = fmtP2(w.price, w.sym.dec);
        const c = r.children[2];
        c.textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2) + "%";
        c.className = "c " + (ch >= 0 ? "up" : "dn");
      });
      markWatch();
      syncTrades();
      if ($("#symMenu").classList.contains("open")) syncSymLive();
    }
    const INFO = ["Last", "Change", "Open", "High", "Low", "Volume", "Visible high", "Visible low", "Bars loaded"];
    $("#infoRows").insertAdjacentHTML("beforeend", INFO.map((k) => `<div class="kv">${k}<b></b></div>`).join(""));
    slider($("#infoRows"), ".kv");
    function syncInfo() {
      $("#infoSym").textContent = S.sym.s + " \xB7 " + S.tf[0];
      const d = S.data, n = d.length;
      if (!n) return;
      const b = d[n - 1], p = d[n - 2] || b, [a, z] = visRange2();
      let hi = -Infinity, lo = Infinity;
      for (let i = a; i <= z; i++) {
        hi = Math.max(hi, d[i].h);
        lo = Math.min(lo, d[i].l);
      }
      const ch = b.c - p.c, vals = [fmtP2(b.c), (ch >= 0 ? "+" : "") + fmtP2(ch) + " (" + (ch / p.c * 100).toFixed(2) + "%)", fmtP2(b.o), fmtP2(b.h), fmtP2(b.l), fmtV(b.v), fmtP2(hi), fmtP2(lo), n];
      $$("#infoRows .kv b").forEach((el, i) => el.textContent = vals[i]);
    }
    const SCR_EMA = `// Arrays: open, high, low, close, volume
// Helpers: sma, ema, rsi, highest, lowest, stdev
// plot(series, "Name", "#color") draws on the chart
const fast = ema(close, 12);
const slow = ema(close, 26);
plot(fast, "EMA 12", "#6ea8ff");
plot(slow, "EMA 26", "#f08d49");`;
    const SCR_TPL = {
      "EMA cross": SCR_EMA,
      "Donchian 20": `const hi = highest(high, 20), lo = lowest(low, 20);
plot(hi, "Upper 20", "#2fb58a");
plot(lo, "Lower 20", "#e2556a");
plot(hi.map((v, i) => v == null ? null : (v + lo[i]) / 2), "Mid", "#9aa3b2");`,
      "Bands \xB12\u03C3": `const mid = sma(close, 30), sd = stdev(close, 30);
plot(mid, "Basis", "#e9b44c");
plot(mid.map((v, i) => v == null ? null : v + 2 * sd[i]), "Upper", "#b393ff");
plot(mid.map((v, i) => v == null ? null : v - 2 * sd[i]), "Lower", "#b393ff");`
    };
    const HLP2 = {
      sma(a, n) {
        n = Math.max(1, n | 0);
        const o = Array(a.length).fill(null);
        let s = 0;
        for (let i = 0; i < a.length; i++) {
          s += a[i];
          if (i >= n) s -= a[i - n];
          if (i >= n - 1) o[i] = s / n;
        }
        return o;
      },
      ema(a, n) {
        n = Math.max(1, n | 0);
        const o = Array(a.length).fill(null), k = 2 / (n + 1);
        let e = null;
        for (let i = 0; i < a.length; i++) {
          e = e == null ? a[i] : a[i] * k + e * (1 - k);
          if (i >= n - 1) o[i] = e;
        }
        return o;
      },
      rsi(a, n) {
        n = Math.max(1, n | 0);
        const o = Array(a.length).fill(null);
        let ag = 0, al = 0;
        for (let i = 1; i < a.length; i++) {
          const ch = a[i] - a[i - 1], g = Math.max(ch, 0), l = Math.max(-ch, 0);
          if (i <= n) {
            ag += g / n;
            al += l / n;
          } else {
            ag = (ag * (n - 1) + g) / n;
            al = (al * (n - 1) + l) / n;
          }
          if (i >= n) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
        }
        return o;
      },
      highest(a, n) {
        n = Math.max(1, n | 0);
        return a.map((_, i) => {
          if (i < n - 1) return null;
          let m = -Infinity;
          for (let j = i - n + 1; j <= i; j++) if (a[j] > m) m = a[j];
          return m;
        });
      },
      lowest(a, n) {
        n = Math.max(1, n | 0);
        return a.map((_, i) => {
          if (i < n - 1) return null;
          let m = Infinity;
          for (let j = i - n + 1; j <= i; j++) if (a[j] < m) m = a[j];
          return m;
        });
      },
      stdev(a, n) {
        n = Math.max(1, n | 0);
        return a.map((_, i) => {
          if (i < n - 1) return null;
          let s = 0;
          for (let j = i - n + 1; j <= i; j++) s += a[j];
          const mu = s / n;
          let q = 0;
          for (let j = i - n + 1; j <= i; j++) q += (a[j] - mu) ** 2;
          return Math.sqrt(q / n);
        });
      }
    };
    const SCR_NEW = `// New script \u2014 arrays: open, high, low, close, volume
const basis = sma(close, 20);
plot(basis, "SMA 20", "#e9b44c");
`;
    let scrKey = "";
    function scrMsg(t, k) {
      const m = $("#scrMsg");
      m.textContent = t;
      m.className = "scrmsg" + (k ? " " + k : "");
    }
    function evalScript2(src) {
      const d = S.data, out = [];
      const plot = (vals, name, col) => {
        if (!Array.isArray(vals) || vals.length !== d.length) throw new Error("plot() needs a series with one value per bar");
        out.push({ name: String(name || "Plot " + (out.length + 1)), col: /^#[0-9a-f]{6}$/i.test(col) ? col : SW2[out.length % SW2.length], vals });
      };
      new Function("open", "high", "low", "close", "volume", "plot", ...Object.keys(HLP2), '"use strict";\n' + src)(d.map((b) => b.o), d.map((b) => b.h), d.map((b) => b.l), d.map((b) => b.c), d.map((b) => b.v), plot, ...Object.values(HLP2));
      return out;
    }
    function runScript(src, quiet) {
      try {
        return evalScript2(src);
      } catch (err) {
        if (!quiet) scrMsg(err.message, "err");
        return false;
      }
    }
    const keyPlots = (s) => s.plots.forEach((p, j) => p.key = "s" + s.id + ":" + j);
    function runAll() {
      for (const s of S.scripts) {
        const out = runScript(s.src, true);
        if (out) {
          s.plots = out;
          keyPlots(s);
        }
      }
      rebuildPlots();
    }
    function rebuildPlots() {
      S.plots = S.scripts.filter((s) => !s.hid).flatMap((s) => s.plots);
      syncScrList();
      chart.dirty = true;
    }
    function syncScrList() {
      const s = onChart(FS.cur), out = s ? s.plots : [];
      const key = (s ? s.id : "") + "|" + out.map((p) => p.name + p.col).join("|");
      if (key !== scrKey) {
        scrKey = key;
        $("#scrList").innerHTML = out.map((p, i) => `<div class="pl"><i style="background:${p.col}"></i>${esc2(p.name)}<b data-pv="${i}"></b></div>`).join("");
      }
      out.forEach((p, i) => {
        const el = $(`#scrList [data-pv="${i}"]`), v = p.vals[p.vals.length - 1];
        if (el) el.textContent = v == null ? "\u2014" : fmtP2(v);
      });
      const ns = S.scripts.length, np = S.scripts.reduce((t, x) => t + x.plots.length, 0);
      $("#scrCount").textContent = ns ? ns + (ns === 1 ? " script" : " scripts") + " \xB7 " + np + (np === 1 ? " plot" : " plots") : "";
    }
    const FKEY = "chart-scripts";
    const newId = () => "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const FS = (() => {
      let st = null;
      try {
        st = JSON.parse(localStorage.getItem(FKEY));
      } catch (_) {
      }
      if (!st || !Array.isArray(st.files) || !st.files.length)
        st = { files: Object.entries(SCR_TPL).map(([name, src], i) => ({ id: "f" + i, name, src })), cur: "f0", on: [] };
      if (!st.files.some((f) => f.id === st.cur)) st.cur = st.files[0].id;
      if (!Array.isArray(st.on)) st.on = [];
      return st;
    })();
    let fsT = 0;
    function saveFiles() {
      clearTimeout(fsT);
      fsT = setTimeout(() => {
        FS.on = S.scripts.map((s) => ({ id: s.id, hid: s.hid, src: s.src }));
        try {
          localStorage.setItem(FKEY, JSON.stringify(FS));
        } catch (_) {
        }
      }, 250);
    }
    const curFile = () => FS.files.find((f) => f.id === FS.cur);
    const onChart = (id) => S.scripts.find((s) => s.id === id);
    for (const o of FS.on) {
      const f = FS.files.find((x) => x.id === o.id);
      if (f) S.scripts.push({ id: f.id, name: f.name, src: typeof o.src === "string" ? o.src : f.src, plots: [], hid: !!o.hid });
    }
    const ta = $("#scrSrc"), hlPre = $("#scrHl"), gut = $("#edGut");
    let gutSrc = null;
    function paintGut() {
      const v = ta.value, lines = v.split("\n"), n = lines.length, at = ta.selectionStart, ln = v.slice(0, at).split("\n").length;
      if (v !== gutSrc) {
        gutSrc = v;
        gut.innerHTML = lines.map((t, i) => `<div data-n="${i + 1}">${esc2(t) || " "}</div>`).join("");
      }
      const pc = $(".cl", gut);
      if (pc) pc.classList.remove("cl");
      const cl = gut.children[ln - 1];
      if (cl) cl.classList.add("cl");
      gut.scrollTop = ta.scrollTop;
      placeEdCaret();
      $("#edPos").textContent = `Ln ${ln}, Col ${at - v.lastIndexOf("\n", at - 1)}`;
      $("#edLines").textContent = n + (n === 1 ? " line" : " lines");
    }
    for (const ev of ["keyup", "click", "select", "focus"]) ta.addEventListener(ev, paintGut);
    const edCar = $("#edCar");
    function placeEdCaret() {
      const on = document.activeElement === ta && ta.selectionStart === ta.selectionEnd;
      edCar.classList.toggle("on", on);
      if (!on) return;
      const v = ta.value, at = ta.selectionStart, ln = v.slice(0, at).split("\n").length, col = at - (v.lastIndexOf("\n", at - 1) + 1);
      const line = gut.children[ln - 1];
      if (!line) return;
      const rc = caretRect(line, col), er = ta.closest(".ed").getBoundingClientRect();
      if (!rc) return;
      edCar.style.transform = `translate(${Math.round(rc.left - er.left)}px,${Math.round(rc.top - er.top + (rc.height - 15) / 2)}px)`;
      caretKick(edCar);
    }
    ta.addEventListener("keydown", () => requestAnimationFrame(placeEdCaret));
    ta.addEventListener("blur", () => edCar.classList.remove("on"));
    ta.addEventListener("scroll", placeEdCaret, { passive: true });
    function syncWrap() {
      const on = !!ST.edWrap;
      $(".ed").classList.toggle("wrap", on);
      const b = $("#edWrap");
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
      if (on) {
        ta.scrollLeft = 0;
        hlPre.scrollLeft = 0;
      }
      gutSrc = null;
      paintGut();
    }
    $("#edWrap").onclick = () => {
      ST.edWrap = !ST.edWrap;
      try {
        localStorage.setItem("chart-settings", JSON.stringify(ST));
      } catch (_) {
      }
      syncWrap();
    };
    new ResizeObserver(() => {
      gut.scrollTop = ta.scrollTop;
    }).observe(ta);
    const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|(\b(?:const|let|var|function|return|if|else|for|while|do|of|in|new|typeof|break|continue|switch|case|default)\b)|(\b(?:true|false|null|undefined|NaN|Infinity|Math)\b)|(\b(?:open|high|low|close|volume)\b)|(\b(?:plot|sma|ema|rsi|highest|lowest|stdev)\b)|(=>|[+\-*/%=<>!&|?:]+)|([A-Za-z_$][\w$]*)(?=\s*\()/g;
    const TCLS = [null, "tc", "ts", "tn", "tk", "tl", "tv", "tf", "to", "tx"];
    function hiJS(src, a = 0, b = 0) {
      const seg = (t, st) => {
        if (a >= b || st + t.length <= a || st >= b) return esc2(t);
        const i1 = Math.max(0, a - st), i2 = Math.min(t.length, b - st);
        return esc2(t.slice(0, i1)) + '<i class="ti">' + esc2(t.slice(i1, i2)) + "</i>" + esc2(t.slice(i2));
      };
      let out = "", last = 0, m;
      TOK.lastIndex = 0;
      while (m = TOK.exec(src)) {
        if (!m[0].length) {
          TOK.lastIndex++;
          continue;
        }
        if (m.index > last) out += seg(src.slice(last, m.index), last);
        let g = 1;
        while (m[g] === void 0) g++;
        out += `<span class="${TCLS[g]}">${seg(m[0], m.index)}</span>`;
        last = TOK.lastIndex;
      }
      return out + seg(src.slice(last), last);
    }
    let hlPrev = null, hlRange = null;
    function paintHl() {
      const r = hlRange;
      hlRange = null;
      hlPre.innerHTML = (r ? hiJS(ta.value, r[0], r[1]) : hiJS(ta.value)) + "\n";
      hlPrev = ta.value;
      hlPre.scrollTop = ta.scrollTop;
      hlPre.scrollLeft = ta.scrollLeft;
      paintGut();
    }
    function setSrc(v) {
      ta.value = v;
      ta.scrollTop = 0;
      ta.scrollLeft = 0;
      paintHl();
    }
    ta.addEventListener("scroll", () => {
      hlPre.scrollTop = ta.scrollTop;
      hlPre.scrollLeft = ta.scrollLeft;
      gut.scrollTop = ta.scrollTop;
    }, { passive: true });
    ta.addEventListener("input", () => {
      hlRange = typedRange(hlPrev, ta.value);
      paintHl();
      const f = curFile();
      if (f) {
        f.src = ta.value;
        saveFiles();
      }
      syncRunBtn();
    });
    function syncRunBtn() {
      const s = onChart(FS.cur), b = $("#scrRun");
      $("#runUse").setAttribute("href", s ? "#i-refresh" : "#i-plus");
      $("#runTxt").textContent = s ? "Update chart" : "Add to chart";
      b.dataset.tt = (s ? "Update the chart" : "Add this script to the chart") + "  \xB7  Ctrl + Enter";
      b.classList.toggle("pend", !!s && s.src !== ta.value);
      $("#sfBtn").classList.toggle("live", !!s);
    }
    const doRun = () => {
      const f = curFile();
      if (!f) return;
      const src = ta.value;
      f.src = src;
      const out = runScript(src, false);
      if (!out) return;
      if (!out.length) {
        scrMsg("Ran, but nothing was plotted");
        return;
      }
      let s = onChart(f.id);
      const added = !s;
      if (!s) {
        s = { id: f.id, name: f.name, src, plots: out, hid: false };
        S.scripts.push(s);
      } else {
        s.src = src;
        s.plots = out;
        s.name = f.name;
        s.hid = false;
      }
      keyPlots(s);
      S.scriptSrc = src;
      rebuildPlots();
      saveFiles();
      syncRunBtn();
      renderFiles();
      invalidateLegend();
      syncLegend();
      scrMsg((added ? "Added to chart \xB7 " : "Chart updated \xB7 ") + out.length + (out.length === 1 ? " plot" : " plots"), "ok");
    };
    function removeScript(id) {
      S.scripts = S.scripts.filter((s) => s.id !== id);
      rebuildPlots();
      saveFiles();
      syncRunBtn();
      renderFiles();
      invalidateLegend();
      syncLegend();
    }
    function scriptAct(id, a) {
      const s = onChart(id);
      if (!s) return;
      if (a === "del") {
        removeScript(id);
        toast("Removed \u201C" + s.name + "\u201D from chart");
      } else if (a === "eye") {
        s.hid = !s.hid;
        rebuildPlots();
        saveFiles();
        invalidateLegend();
        syncLegend();
      } else if (a === "cfg") {
        openPanel("script");
        selectFile(id);
      }
    }
    const sfSlide = slider($("#sfList"), ".sfi");
    function renderFiles() {
      const q = $("#sfIn").value.trim().toLowerCase(), list = FS.files.filter((f) => !q || f.name.toLowerCase().includes(q));
      $("#sfItems").innerHTML = list.length ? list.map((f) => `<div class="sfi${f.id === FS.cur ? " on" : ""}${onChart(f.id) ? " live" : ""}" data-id="${f.id}" role="option"><svg class="i s fic"${onChart(f.id) ? ' data-tt="On chart"' : ""}><use href="#i-file"/></svg><span class="sfn">${esc2(f.name)}</span><span class="sfa"><button class="cb" data-fa="ren" data-tt="Rename" aria-label="Rename ${esc2(f.name)}"><svg class="i s"><use href="#i-pen"/></svg></button><button class="cb del" data-fa="del" data-tt="Delete" aria-label="Delete ${esc2(f.name)}"><svg class="i s"><use href="#i-trash"/></svg></button></span></div>`).join("") : '<div class="empty">No scripts found</div>';
      sfSlide.active($("#sfItems .sfi.on"));
    }
    function selectFile(id) {
      const f = FS.files.find((x) => x.id === id);
      if (!f) return;
      FS.cur = id;
      $("#sfName").textContent = f.name;
      setSrc(f.src);
      scrMsg("");
      syncScrList();
      syncRunBtn();
      renderFiles();
      saveFiles();
    }
    function openSf(focus = true) {
      $("#sfIn").value = "";
      smSync($("#sfIn"));
      renderFiles();
      $("#sfMenu").classList.add("open");
      $("#sfBtn").classList.add("act");
      if (focus) setTimeout(() => $("#sfIn").focus(), 30);
    }
    function closeSf() {
      $("#sfMenu").classList.remove("open");
      $("#sfBtn").classList.remove("act");
    }
    function newFile() {
      let k = 1;
      while (FS.files.some((f2) => f2.name === "Untitled " + k)) k++;
      const f = { id: newId(), name: "Untitled " + k, src: SCR_NEW };
      FS.files.push(f);
      selectFile(f.id);
      openSf(false);
      startRename(f.id);
    }
    function startRename(id) {
      const row2 = $(`#sfItems .sfi[data-id="${id}"]`), f = FS.files.find((x) => x.id === id);
      if (!row2 || !f) return;
      row2.classList.add("ren");
      const inp = document.createElement("input");
      inp.value = f.name;
      inp.maxLength = 40;
      inp.setAttribute("aria-label", "Script name");
      $(".sfn", row2).replaceWith(inp);
      smoothInput(inp);
      inp.focus();
      inp.select();
      let done = false;
      const commit = (ok) => {
        if (done) return;
        done = true;
        const v = inp.value.trim();
        if (ok && v && v !== f.name) {
          f.name = v;
          const s = onChart(id);
          if (s) {
            s.name = v;
            invalidateLegend();
            syncLegend();
          }
          if (id === FS.cur) $("#sfName").textContent = v;
          saveFiles();
        }
        renderFiles();
      };
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit(true);
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          commit(false);
        }
      });
      inp.addEventListener("blur", () => commit(true));
      inp.addEventListener("click", (e) => e.stopPropagation());
    }
    function delFile(id, btn) {
      const row2 = btn.closest(".sfi");
      if (!row2.classList.contains("cdel")) {
        row2.classList.add("cdel");
        btn.dataset.tt = "Click again to delete";
        showTip(btn);
        clearTimeout(row2._dt);
        row2._dt = setTimeout(() => {
          row2.classList.remove("cdel");
          btn.dataset.tt = "Delete";
        }, 2600);
        return;
      }
      hideTip();
      const f = FS.files.find((x) => x.id === id);
      if (!f) return;
      FS.files = FS.files.filter((x) => x.id !== id);
      if (onChart(id)) removeScript(id);
      if (!FS.files.length) FS.files.push({ id: newId(), name: "Untitled 1", src: SCR_NEW });
      if (FS.cur === id) selectFile(FS.files[0].id);
      else {
        renderFiles();
        saveFiles();
      }
      toast("Deleted \u201C" + f.name + "\u201D");
    }
    $("#sfBtn").onclick = () => $("#sfMenu").classList.contains("open") ? closeSf() : openSf();
    $("#sfAi").onclick = () => toast("AI assist is coming soon");
    $("#sfAdd").onclick = newFile;
    $("#sfIn").addEventListener("input", renderFiles);
    $("#sfIn").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const r = $("#sfItems .sfi");
        if (r) {
          selectFile(r.dataset.id);
          closeSf();
        }
      } else if (e.key === "Escape") {
        e.stopPropagation();
        closeSf();
      }
    });
    $("#sfItems").addEventListener("click", (e) => {
      const row2 = e.target.closest(".sfi");
      if (!row2) return;
      const a = e.target.closest("[data-fa]");
      if (a) {
        a.dataset.fa === "ren" ? startRename(row2.dataset.id) : delFile(row2.dataset.id, a);
        return;
      }
      if (row2.classList.contains("ren")) return;
      selectFile(row2.dataset.id);
      closeSf();
    });
    document.addEventListener("pointerdown", (e) => {
      if ($("#sfMenu").classList.contains("open") && !e.target.closest("#sfBar")) closeSf();
    });
    $("#sfName").textContent = curFile().name;
    setSrc(curFile().src);
    syncRunBtn();
    $("#scrRun").onclick = doRun;
    $("#scrClr").onclick = () => {
      S.scripts = [];
      S.plots = [];
      S.scriptSrc = "";
      scrKey = "";
      rebuildPlots();
      saveFiles();
      syncRunBtn();
      renderFiles();
      invalidateLegend();
      syncLegend();
      scrMsg("Cleared");
    };
    $("#scrSrc").addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const t = e.target, a = t.selectionStart;
        t.setRangeText("  ", a, t.selectionEnd, "end");
        t.dispatchEvent(new Event("input"));
      } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        doRun();
      }
    });
    slider($("#trRows"), ".row");
    let trKey = "";
    function closePosSym(sym) {
      const p = S.pos[sym];
      if (!p) return;
      const w = WL.find((x) => x.sym.s === sym), px3 = sym === S.sym.s ? lastPx() : w ? w.price : p.entry, pnl = (px3 - p.entry) * p.q;
      delete S.pos[sym];
      toast(sym + " closed  \xB7  P&L " + (pnl >= 0 ? "+" : "") + fmtP2(pnl, 2));
      chart.dirty = true;
      syncTrades();
    }
    function syncTrades() {
      const ents = Object.entries(S.pos), key = ents.map(([s, p]) => s + "|" + p.q + "|" + p.entry).join(";");
      if (key !== trKey) {
        trKey = key;
        $("#trList").innerHTML = ents.length ? ents.map(([s, p]) => `<div class="row tr" data-s="${s}"><div class="n">${s}<small>${p.q > 0 ? "LONG" : "SHORT"} ${+Math.abs(p.q).toFixed(6)} @ ${fmtP2(p.entry, (SYMS.find((x) => x.s === s) || S.sym).dec)}</small></div><div class="p"></div><div class="c"><button class="cb del" data-x title="Close position" aria-label="Close ${s}"><svg class="i s"><use href="#i-x"/></svg></button></div></div>`).join("") : '<div class="empty">No open positions<br>Use Buy / Sell on the chart</div>';
      }
      let tot = 0;
      for (const [s, p] of ents) {
        const w = WL.find((x) => x.sym.s === s), px3 = s === S.sym.s && S.data.length ? lastPx() : w ? w.price : p.entry, pnl = (px3 - p.entry) * p.q;
        tot += pnl;
        const el = $(`#trList [data-s="${s}"] .p`);
        if (el) {
          el.textContent = (pnl >= 0 ? "+" : "") + fmtP2(pnl, 2);
          el.className = "p " + (pnl >= 0 ? "up" : "dn");
        }
      }
      $("#trTot").textContent = ents.length ? "P&L " + (tot >= 0 ? "+" : "") + fmtP2(tot, 2) : "";
    }
    $("#trRows").addEventListener("click", (e) => {
      const x = e.target.closest("[data-x]");
      if (x) {
        closePosSym(x.closest(".row").dataset.s);
        return;
      }
      const r = e.target.closest(".row[data-s]");
      if (r) pickSym(r.dataset.s);
    });
    const botSlide = slider($("#bot"), ".btn");
    $("#bot").addEventListener("click", (e) => {
      const b = e.target.closest("[data-r]");
      if (!b) return;
      const ms = +b.dataset.r, n = S.data.length;
      const bars = ms ? clamp(Math.round(ms / S.tf[1]), 24, n) : n;
      tweenTo(bars);
    });
    $("#logBtn").onclick = (e) => {
      S.log = !S.log;
      S.yfix = null;
      SP.delete("rmn");
      SP.delete("rmx");
      e.currentTarget.classList.toggle("on", S.log);
      chart.dirty = true;
    };
    function tweenTo(bars) {
      S.yfix = null;
      const n = S.data.length, v = S.view, vis = bars + 10;
      const toW = clamp(L.pw / vis, 1.5, 44), toStart = n - bars;
      S.tween = { fw: v.barW, fs: v.start, tw: toW, ts: toStart, t0: performance.now(), dur: 380 };
    }
    function tick1s() {
      const d = /* @__PURE__ */ new Date(), o = -d.getTimezoneOffset(), sg = o >= 0 ? "+" : "-", a = Math.abs(o), p = tp2(Math.floor(d.getTime() / 1e3) * 1e3);
      const zl = ST.tz === "local" ? "UTC" + sg + pad(Math.floor(a / 60)) + ":" + pad(a % 60) : (TZS.find((z) => z[0] === ST.tz) || [0, ST.tz])[1];
      $("#clock").textContent = pad(p.h) + ":" + pad(p.m) + ":" + pad(p.s) + "  " + zl;
      if (liveT && S.data.length) $("#barTx").innerHTML = "<small>" + S.tf[0] + " bar closes in</small> " + countdown2();
    }
    let toastT;
    function toast(msg) {
      chart.legend.toast(msg);
    }
    function typedRange(prev, v) {
      if (prev == null || v.length <= prev.length) return null;
      let a = 0;
      const max = Math.min(prev.length, v.length);
      while (a < max && prev[a] === v[a]) a++;
      let e = 0;
      while (e < prev.length - a && prev[prev.length - 1 - e] === v[v.length - 1 - e]) e++;
      const b = v.length - e;
      return b > a && b - a <= 400 ? [a, b] : null;
    }
    function caretRect(root, idx) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n, left = idx;
      while (n = w.nextNode()) {
        if (left <= n.length) {
          const r = document.createRange();
          r.setStart(n, left);
          r.collapse(true);
          const rs = r.getClientRects();
          return rs.length ? rs[rs.length - 1] : r.getBoundingClientRect();
        }
        left -= n.length;
      }
      return null;
    }
    function caretKick(el) {
      el.classList.remove("blink");
      clearTimeout(el._bt);
      el._bt = setTimeout(() => el.classList.add("blink"), 520);
    }
    function smoothInput(inp) {
      if (!inp || inp._sm || reduce) return;
      const par = inp.parentElement;
      if (getComputedStyle(par).position === "static") par.style.position = "relative";
      const m = document.createElement("span"), t = document.createElement("span"), car = document.createElement("i");
      m.className = "smm";
      t.className = "smt";
      car.className = "smc";
      m.setAttribute("aria-hidden", "true");
      m.append(t, car);
      inp.after(m);
      inp.classList.add("smx");
      const st = inp._sm = { m, t, car, prev: inp.value };
      const place = () => {
        if (!m.isConnected) return;
        const cs = getComputedStyle(inp);
        Object.assign(m.style, {
          left: inp.offsetLeft + "px",
          top: inp.offsetTop + "px",
          width: inp.offsetWidth + "px",
          height: inp.offsetHeight + "px",
          paddingLeft: cs.paddingLeft,
          paddingRight: cs.paddingRight,
          borderWidth: cs.borderTopWidth + " " + cs.borderRightWidth + " " + cs.borderBottomWidth + " " + cs.borderLeftWidth,
          font: cs.font,
          letterSpacing: cs.letterSpacing,
          color: cs.color,
          justifyContent: cs.textAlign === "center" ? "center" : "flex-start"
        });
        t.style.transform = `translateX(${-inp.scrollLeft}px)`;
        const on = document.activeElement === inp && inp.selectionStart === inp.selectionEnd;
        car.classList.toggle("on", on);
        if (!on) return;
        const mr = m.getBoundingClientRect(), rc = caretRect(t, inp.selectionStart) || $("b", t).getBoundingClientRect();
        car.style.transform = `translateX(${Math.round(rc.left - mr.left)}px)`;
        caretKick(car);
      };
      const render2 = (anim) => {
        const v = inp.value, r = anim ? typedRange(st.prev, v) : null;
        st.prev = v;
        t.innerHTML = (r ? esc2(v.slice(0, r[0])) + '<i class="ti">' + esc2(v.slice(r[0], r[1])) + "</i>" + esc2(v.slice(r[1])) : esc2(v)) + "<b></b>";
        place();
      };
      st.render = render2;
      st.place = place;
      inp.addEventListener("input", () => requestAnimationFrame(() => render2(true)));
      for (const ev of ["keydown", "keyup", "click", "mouseup", "select", "focus", "scroll"]) inp.addEventListener(ev, () => requestAnimationFrame(place));
      inp.addEventListener("blur", () => car.classList.remove("on"));
      render2(false);
    }
    const smSync = (inp) => {
      if (inp && inp._sm) inp._sm.render(false);
    };
    addEventListener("resize", () => {
      const a = document.activeElement;
      if (a && a._sm) a._sm.place();
    });
    const tip = $("#tip");
    let tipT = 0, tipEl = null;
    const TKEY2 = /^(?:Ctrl|⌘|Cmd|Shift|Alt|Esc|Del|Enter|Tab)\b/;
    const tipHTML2 = (t) => t.split(/\s+·\s+/).map((p, i) => TKEY2.test(p) ? `<span class="tk">${p.split(/\s*\+\s*/).map((k) => `<kbd>${esc2(k)}</kbd>`).join("")}</span>` : i ? `<span class="tm">${esc2(p)}</span>` : `<span>${esc2(p)}</span>`).join("");
    function showTip(el) {
      if (!el || !el.isConnected || !el.dataset.tt) return;
      tip.innerHTML = tipHTML2(el.dataset.tt);
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      let y = r.top - h - 9, dn = false;
      if (y < 6) {
        y = r.bottom + 9;
        dn = true;
      }
      const x = clamp(r.left + r.width / 2 - w / 2, 6, innerWidth - w - 6);
      tip.classList.toggle("dn", dn);
      tip.style.setProperty("--ax", clamp(r.left + r.width / 2 - x, 9, w - 9) + "px");
      tip.style.left = x + "px";
      tip.style.top = y + "px";
      tip.classList.add("show");
    }
    function hideTip() {
      clearTimeout(tipT);
      tipEl = null;
      tip.classList.remove("show");
    }
    document.addEventListener("pointerover", (e) => {
      const el = e.target.closest && e.target.closest("[data-tt]");
      if (el === tipEl) return;
      hideTip();
      if (!el || e.pointerType === "touch") return;
      tipEl = el;
      tipT = setTimeout(() => showTip(el), 420);
    });
    document.addEventListener("pointerdown", hideTip, true);
    addEventListener("scroll", hideTip, true);
    addEventListener("blur", hideTip);
    $("#shotBtn").onclick = () => {
      draw2(performance.now());
      cv.toBlob((bl) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(bl);
        a.download = S.sym.s + "-" + S.tf[0] + ".png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2e3);
        toast("Image saved");
      });
    };
    $("#fsBtn").onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
    };
    $("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    function setTheme(t) {
      document.documentElement.dataset.theme = t;
      $("#themeUse").setAttribute("href", t === "dark" ? "#i-sun" : "#i-moon");
      try {
        localStorage.setItem("chart-theme", t);
      } catch (_) {
      }
      readTheme2();
      syncSpooky();
      syncXmas();
      if ($("#setw").classList.contains("open")) renderSet();
    }
    const saveST = () => {
      try {
        localStorage.setItem("chart-settings", JSON.stringify(ST));
      } catch (_) {
      }
    };
    function applySettings() {
      const root = document.documentElement;
      if (ST.ui && !UI_MODE2[ST.ui]) ST.ui = "";
      if ((root.dataset.ui || "") !== ST.ui) {
        root.dataset.ui = ST.ui;
        readTheme2();
      }
      syncSpooky();
      syncXmas();
      UP = ST.upCol;
      DN = ST.dnCol;
      chart._syncCandleVars();
      const rs = document.documentElement.style;
      rs.setProperty("--up", UP);
      rs.setProperty("--dn", DN);
      const lg = $(".legend").classList;
      lg.toggle("noohlc", !ST.ohlc);
      lg.toggle("nottl", !ST.sTitle);
      lg.toggle("nochg", !ST.sChg);
      lg.toggle("noititle", !ST.iTitle);
      lg.toggle("noival", !ST.iVal);
      lg.toggle("lbg", ST.lBg);
      $("#trade").style.display = ST.trade ? "" : "none";
      syncWrap();
      invalidateLegend();
      if (S.data.length) {
        syncLegend();
        tick1s();
      }
      chart.dirty = true;
      pvDraw();
    }
    const hexCv2 = document.createElement("canvas").getContext("2d");
    function hex62(col) {
      hexCv2.fillStyle = "#000";
      hexCv2.fillStyle = col;
      const v = hexCv2.fillStyle;
      if (v[0] === "#") return v;
      return "#" + v.match(/[\d.]+/g).slice(0, 3).map((n) => (+n | 0).toString(16).padStart(2, "0")).join("");
    }
    const SPEC = {
      vol: { get: () => !!S.ind.vol, set: (v) => {
        if (!!S.ind.vol !== v) toggleInd("vol");
      } },
      log: { get: () => S.log, set: (v) => {
        if (S.log !== v) $("#logBtn").click();
      } },
      theme: { get: () => document.documentElement.dataset.theme === "dark", set: (v) => setTheme(v ? "dark" : "light") },
      type: { get: () => S.type, set: (v) => {
        const it = $(`#typeItems [data-t="${v}"]`);
        if (it) it.click();
      } },
      lgMin: { get: () => $(".legend").classList.contains("lgc"), set: (v) => setLegendCollapsed(v) },
      live: { get: () => !!liveT, set: (v) => {
        if (!!liveT !== v) setLive(v);
      } },
      scrDock: { get: () => ST.scrDock, set: (v) => setDock(v) },
      bh: { get: () => Math.round(bh), set: (v) => {
        setBh(v);
        try {
          localStorage.setItem("chart-bh", bh);
        } catch (_) {
        }
      } }
    };
    const getS = (k) => SPEC[k] ? SPEC[k].get() : ST[k];
    const NUM = {
      body: { min: 20, max: 95, step: 5 },
      padTop: { min: 0, max: 40, step: 1 },
      padBot: { min: 0, max: 40, step: 1 },
      axisSize: { min: 9, max: 14, step: 1 },
      gridOp: { min: 5, max: 100, step: 5 },
      bh: { min: 170, max: 800, step: 10 },
      crossDash: { min: 1, max: 12, step: 1 },
      crossGap: { min: 1, max: 12, step: 1 },
      crossW: { min: 1, max: 3, step: 0.5 }
    };
    const COLT = { upCol: "Up color", dnCol: "Down color", borderUp: "Up border", borderDn: "Down border", wickUp: "Up wick", wickDn: "Down wick" };
    const colDef = {
      bg1: () => C.panel,
      bg2: () => C.panel,
      gridCol: () => C.grid,
      crossCol: () => C.cross,
      axisCol: () => C.mut,
      borderUp: () => ST.upCol,
      borderDn: () => ST.dnCol,
      wickUp: () => ST.upCol,
      wickDn: () => ST.dnCol
    };
    const SET_TABS = [
      ["symbol", "Symbol", "i-candles", [
        [null, [{ k: "type", t: "sel", l: "Chart style", o: TYPES2.map((x) => [x[0], x[1]]) }], true],
        ["Candles", [
          { k: "bodyOn", t: "chk", l: "Body", cols: ["upCol", "dnCol"] },
          { k: "borderOn", t: "chk", l: "Borders", cols: ["borderUp", "borderDn"] },
          { k: "wick", t: "chk", l: "Wick", cols: ["wickUp", "wickDn"] },
          { k: "body", t: "num", l: "Body width %" },
          { k: "vol", t: "sw", l: "Volume" }
        ]],
        ["Animation", [
          { k: "aZoom", t: "sw", l: "Animate zoom", tip: "Mouse-wheel zoom glides to the new scale" },
          { k: "momentum", t: "sw", l: "Pan momentum", tip: "Chart keeps sliding briefly after a quick drag" },
          { k: "aScale", t: "sw", l: "Animate price scale", tip: "Auto price scale eases instead of snapping" },
          { k: "aPrice", t: "sw", l: "Animate price changes", tip: "The live candle and lines glide to each new tick" },
          { k: "reveal", t: "sw", l: "Reveal on load", tip: "Candles build in when a symbol, timeframe or style loads" }
        ]],
        ["Time zone", [
          { k: "tz", t: "sel", l: "Time zone", o: TZS },
          { k: "h12", t: "sw", l: "12-hour time" }
        ]],
        ["Hover insights", [
          { k: "hoverCard", t: "sw", l: "Hover card", tip: "Trader read-out when you hover a candle or footprint cell" }
        ]],
        ["Watermark", [
          { k: "wm", t: "sw", l: "Symbol watermark" },
          { k: "wmDesc", t: "sw", l: "Show description", show: () => ST.wm }
        ]]
      ]],
      ["status", "Status line", "i-status", [
        ["Symbol", [
          { k: "sTitle", t: "sw", l: "Title", tip: "Symbol and timeframe" },
          { k: "ohlc", t: "sw", l: "Open, high, low, close" },
          { k: "sChg", t: "sw", l: "Change" }
        ]],
        ["Indicators", [
          { k: "iTitle", t: "sw", l: "Titles" },
          { k: "iVal", t: "sw", l: "Values" },
          { k: "lgMin", t: "sw", l: "Collapse indicator list" }
        ]],
        ["Appearance", [
          { k: "lBg", t: "sw", l: "Background", tip: "Soft backdrop so the legend reads on any background" },
          { k: "trade", t: "sw", l: "Buy / Sell buttons" }
        ]]
      ]],
      ["scales", "Scales and lines", "i-scales", [
        ["Price scale", [
          { k: "yLabels", t: "sw", l: "Labels" },
          { k: "log", t: "sw", l: "Log scale" },
          { k: "padTop", t: "num", l: "Top margin %" },
          { k: "padBot", t: "num", l: "Bottom margin %" }
        ]],
        ["Time scale", [
          { k: "xLabels", t: "sw", l: "Labels" },
          { k: "h12", t: "sw", l: "12-hour time" }
        ]],
        ["Crosshair", [
          { k: "crossMode", t: "seg", l: "Lines", o: [["both", "Both"], ["vert", "X"], ["horz", "Y"], ["off", "Off"]] },
          { k: "cross", t: "seg", l: "Style", o: [["dashed", "Dashed"], ["dotted", "Dotted"], ["solid", "Solid"]] },
          { k: "crossDash", t: "num", l: "Dash length", show: () => ST.cross === "dashed" },
          { k: "crossGap", t: "num", l: "Gap", show: () => ST.cross !== "solid" },
          { k: "crossW", t: "num", l: "Thickness" },
          { k: "crossCol", t: "col", l: "Color" }
        ]],
        ["Last price", [
          { k: "lastLine", t: "sw", l: "Price line" },
          { k: "lastStyle", t: "seg", l: "Line style", o: [["dotted", "Dotted"], ["dashed", "Dashed"], ["solid", "Solid"]], show: () => ST.lastLine },
          { k: "lastLabel", t: "sw", l: "Price label" },
          { k: "cd", t: "sw", l: "Bar countdown", show: () => ST.lastLabel }
        ]],
        ["Labels", [
          { k: "axisCol", t: "col", l: "Text color" },
          { k: "axisSize", t: "num", l: "Text size" }
        ]]
      ]],
      ["chart", "Canvas", "i-grid", [
        ["Background", [
          { k: "bgType", t: "seg", l: "Fill", o: [["solid", "Solid"], ["gradient", "Gradient"]] },
          { k: "bg1", t: "col", l: () => ST.bgType === "gradient" ? "Top color" : "Color" },
          { k: "bg2", t: "col", l: "Bottom color", show: () => ST.bgType === "gradient" }
        ]],
        ["Grid lines", [
          { k: "gridH", t: "sw", l: "Horizontal" },
          { k: "gridV", t: "sw", l: "Vertical" },
          { k: "gridStyle", t: "seg", l: "Style", o: [["solid", "Solid"], ["dashed", "Dashed"], ["dotted", "Dotted"]] },
          { k: "gridCol", t: "col", l: "Color" },
          { k: "gridOp", t: "num", l: "Opacity %", show: () => !!ST.gridCol }
        ]],
        ["Halloween", [
          { k: "spooky", t: "sw", l: "Witches, bats & pumpkins", tip: "Cartoon creatures drifting around the chart", show: () => ST.ui === "halloween" }
        ]],
        ["Christmas", [
          { k: "festive", t: "sw", l: "Santa, snow & tree", tip: "A quiet Christmas scene around the chart", show: () => isXmas() }
        ]],
        ["Panels", [
          { k: "scrDock", t: "seg", l: "Script editor", o: [["right", "Right"], ["bottom", "Bottom"]], tip: "Dock the script editor beside or under the chart" },
          { k: "bh", t: "num", l: "Bottom panel height", show: () => ST.scrDock === "bottom" },
          { k: "edWrap", t: "sw", l: "Editor word wrap", tip: "Long lines continue on the next line instead of scrolling sideways" }
        ]]
      ]],
      ["trading", "Trading", "i-pos", [
        ["On the chart", [
          { k: "trade", t: "sw", l: "Buy / Sell buttons" },
          { k: "posLine", t: "sw", l: "Position line" }
        ]],
        ["Market data", [
          { k: "live", t: "sw", l: "Live ticks", tip: "Same as the Live button in the top bar" }
        ]]
      ]],
      ["keys", "Shortcuts", "i-key", null]
    ];
    let setTab = "symbol";
    const swTabSlide = slider($("#swTabs"), ".btn");
    $("#swTabs").insertAdjacentHTML("beforeend", SET_TABS.map((t) => `<button class="btn" data-st="${t[0]}"><span class="tic"><svg class="i s"><use href="#${t[2]}"/></svg></span><span>${t[1]}</span></button>`).join(""));
    const KEYS = [
      ["Undo drawing", ["Ctrl / \u2318", "Z"]],
      ["Delete selected drawing", ["Del"]],
      ["Cancel tool \xB7 close menus", ["Esc"]],
      ["Run script", ["Ctrl / \u2318", "Enter"]],
      ["Zoom time", ["Scroll"]],
      ["Zoom faster", ["Ctrl", "Scroll"]],
      ["Add price alert", ["Alt", "A"]],
      ["Edit alert", ["Double-click alert line"]],
      ["Reset price scale", ["Double-click price axis"]],
      ["Reset time scale", ["Double-click time axis"]]
    ];
    const CHK = '<svg class="i"><use href="#i-check"/></svg>';
    function swatch(k, dim) {
      const cur3 = ST[k] || (colDef[k] ? colDef[k]() : ST_DEF2[k]);
      return `<label class="csw${dim ? " off" : ""}" data-tt="${COLT[k] || "Pick color"}"><i style="background:${cur3}"></i><input type="color" data-ck="${k}" value="${hex62(cur3)}" aria-label="${COLT[k] || k}"></label>`;
    }
    function rowHTML(r) {
      if (r.show && !r.show()) return "";
      const k = r.k, label = typeof r.l === "function" ? r.l() : r.l, tip2 = r.tip ? `<span class="inf" data-tt="${r.tip}">i</span>` : "";
      if (r.t === "sw") {
        const on = !!getS(k);
        return `<div class="sr"><span class="sl">${label}</span>${tip2}<button class="tgl${on ? " on" : ""}" data-sk="${k}" role="switch" aria-checked="${on}" aria-label="${label}"></button></div>`;
      }
      if (r.t === "chk") {
        const on = !!ST[k];
        return `<div class="sr"><button class="ck${on ? " on" : ""}" data-sk="${k}" role="checkbox" aria-checked="${on}" aria-label="${label}">${CHK}</button><span class="sl">${label}</span>${r.cols.map((c) => swatch(c, !on)).join("")}</div>`;
      }
      if (r.t === "seg") return `<div class="sr"><span class="sl">${label}</span>${tip2}<div class="sseg">${r.o.map((o) => `<button data-sk="${k}" data-v="${o[0]}" class="${getS(k) === o[0] ? "on" : ""}">${o[1]}</button>`).join("")}</div></div>`;
      if (r.t === "sel") return `<div class="sr"><span class="sl">${label}</span><span class="sselw"><select data-sk="${k}" aria-label="${label}">${r.o.map((o) => `<option value="${o[0]}"${getS(k) === o[0] ? " selected" : ""}>${o[1]}</option>`).join("")}</select><svg class="i s"><use href="#i-chev"/></svg></span></div>`;
      if (r.t === "num") {
        const o = NUM[k];
        return `<div class="sr"><span class="sl">${label}</span><div class="stp"><button data-nk="${k}" data-d="-1" aria-label="Decrease ${label}">\u2212</button><input type="number" data-nk="${k}" min="${o.min}" max="${o.max}" step="${o.step}" value="${getS(k)}" aria-label="${label}"><button data-nk="${k}" data-d="1" aria-label="Increase ${label}">+</button></div></div>`;
      }
      if (r.t === "col") {
        const custom = ST[k] !== ST_DEF2[k];
        return `<div class="sr"><span class="sl">${label}<small>${ST[k] ? hex62(ST[k]) : "Theme"}</small></span>` + (custom ? `<button class="cb" data-rk="${k}" data-tt="${ST_DEF2[k] ? "Default color" : "Use theme color"}" aria-label="Reset ${label}"><svg class="i s"><use href="#i-reset"/></svg></button>` : "") + swatch(k) + `</div>`;
      }
      return "";
    }
    function renderSet() {
      const t = SET_TABS.find((x) => x[0] === setTab), body = $("#swBody"), sc = body.scrollTop;
      if (setTab === "keys") {
        body.innerHTML = `<div class="swgrid"><section class="card"><h5>Keyboard &amp; mouse</h5>` + KEYS.map(([n, ks]) => `<div class="kr"><span>${n}</span><span>${ks.map((x) => `<span class="kb">${x}</span>`).join(" ")}</span></div>`).join("") + `</section></div>`;
      } else body.innerHTML = `<div class="swgrid">` + t[3].map(([title, rows, wide]) => {
        const h = rows.map(rowHTML).join("");
        if (!h) return "";
        return `<section class="card${wide ? " wide" : ""}">${title ? `<h5>${title}</h5>` : ""}${h}</section>`;
      }).join("") + `</div>`;
      body.scrollTop = sc;
      const tb = $(`#swTabs [data-st="${setTab}"]`);
      $$("#swTabs .btn").forEach((b) => b.classList.toggle("on", b === tb));
      swTabSlide.active(tb);
      $$("input[data-pf]", body).forEach(smoothInput);
      pvDraw();
    }
    function setS(k, v, rerender = true) {
      if (SPEC[k]) SPEC[k].set(v);
      else {
        ST[k] = v;
        saveST();
        applySettings();
      }
      if (rerender) renderSet();
      else pvDraw();
    }
    $("#swTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-st]");
      if (!b) return;
      setTab = b.dataset.st;
      $("#swBody").scrollTop = 0;
      renderSet();
    });
    $("#swBody").addEventListener("click", (e) => {
      const tg = e.target.closest(".tgl[data-sk],.ck[data-sk]");
      if (tg) {
        setS(tg.dataset.sk, !getS(tg.dataset.sk));
        return;
      }
      const sg = e.target.closest(".sseg [data-sk]");
      if (sg) {
        setS(sg.dataset.sk, sg.dataset.v);
        return;
      }
      const rk = e.target.closest("[data-rk]");
      if (rk) {
        hideTip();
        setS(rk.dataset.rk, ST_DEF2[rk.dataset.rk]);
        return;
      }
      const st = e.target.closest("button[data-nk]");
      if (st) {
        const k = st.dataset.nk, o = NUM[k];
        setS(k, clamp(+(getS(k) + +st.dataset.d * o.step).toFixed(2), o.min, o.max));
        return;
      }
      const ac = e.target.closest("[data-acc]");
      if (ac) {
        if (ac.dataset.acc === "photo") $("#photoIn").click();
        else {
          PF.photo = "";
          savePF();
          renderAvatars();
          renderSet();
          toast("Photo removed");
        }
      }
    });
    $("#swBody").addEventListener("input", (e) => {
      const ci = e.target.closest("input[data-ck]");
      if (ci) {
        setS(ci.dataset.ck, ci.value, false);
        $("i", ci.closest(".csw")).style.background = ci.value;
        const sm2 = ci.closest(".sr").querySelector(".sl small");
        if (sm2) sm2.textContent = ci.value;
        return;
      }
      const ni = e.target.closest("input[data-nk]");
      if (ni) {
        const k = ni.dataset.nk, o = NUM[k], v = parseFloat(ni.value);
        if (isFinite(v) && v >= o.min && v <= o.max) setS(k, v, false);
        return;
      }
      const pi = e.target.closest("input[data-pf]");
      if (pi) {
        PF[pi.dataset.pf] = pi.value.trim();
        savePF();
        renderAvatars();
      }
    });
    $("#swBody").addEventListener("change", (e) => {
      if (e.target.closest("input[data-ck]")) renderSet();
      const sl = e.target.closest("select[data-sk]");
      if (sl) {
        setS(sl.dataset.sk, sl.value);
        return;
      }
      const ni = e.target.closest("input[data-nk]");
      if (ni) {
        const k = ni.dataset.nk, o = NUM[k];
        let v = parseFloat(ni.value);
        if (!isFinite(v)) v = getS(k);
        setS(k, clamp(v, o.min, o.max));
      }
    });
    const PRESETS2 = [
      ["Default", {}, ["#089981", "#f23645"]],
      ["Midnight", { bgType: "gradient", bg1: "#0e1631", bg2: "#050507", gridCol: "#3b4a7a", gridOp: 25, upCol: "#4cc9a0", dnCol: "#f27a8c", wm: true }, ["#0e1631", "#4cc9a0"]],
      ["Ocean", { upCol: "#26a7ff", dnCol: "#ff8a3d", wickUp: "#26a7ff", wickDn: "#ff8a3d" }, ["#26a7ff", "#ff8a3d"]],
      ["Monochrome", { upCol: "#a7adb8", dnCol: "#5b6170", borderOn: true, borderUp: "#c9ced6", borderDn: "#8a909c" }, ["#a7adb8", "#5b6170"]],
      ["Nebula", {
        bgType: "gradient",
        bg1: "#0c1222",
        bg2: "#150b25",
        upCol: "#5ee0f0",
        dnCol: "#f472b6",
        wickUp: "",
        wickDn: "",
        gridCol: "#6b7bbd",
        gridOp: 12,
        crossCol: "#7c86b8",
        axisCol: "#8f97c2"
      }, ["#5ee0f0", "#f472b6", "#0c1222"], { volOp: 24 }],
      ["Phosphor", {
        bgType: "solid",
        bg1: "#0a0e0b",
        upCol: "#3ddc84",
        dnCol: "#f5a524",
        gridCol: "#3ddc84",
        gridOp: 9,
        gridStyle: "dotted",
        cross: "dotted",
        crossCol: "#3a7a52",
        axisCol: "#5fae7c"
      }, ["#3ddc84", "#f5a524", "#0a0e0b"], { volOp: 22 }],
      ["Minimal", { gridH: false, gridV: false, lastLine: false, cd: false, wick: true, crossMode: "vert" }, ["#9aa3b2", "#4b5059"]],
      ["Matte Black", { bgType: "solid", bg1: "#000000", upCol: "#3f9a84", dnCol: "#cf5a5f", wickUp: "#3f9a84", wickDn: "#cf5a5f", gridH: false, gridV: false, cross: "dashed", crossCol: "#6e6e73", axisCol: "#a1a1a6", ui: "matte" }, ["#3f9a84", "#cf5a5f", "#000000"], { volOp: 20 }],
      ["Graphite Copper", {
        bgType: "solid",
        bg1: "#1a1c21",
        upCol: "#cecece",
        dnCol: "#d97757",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: false,
        gridV: false,
        cross: "dashed",
        crossCol: "#868b96",
        axisCol: "#959aa5",
        ui: "graphite"
      }, ["#cecece", "#d97757", "#1a1c21"], { volOp: 20 }],
      ["Orchid", {
        bgType: "solid",
        bg1: "#16131b",
        upCol: "#8fd9c0",
        dnCol: "#ef8fa6",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: false,
        gridV: false,
        cross: "dashed",
        crossCol: "#7d7490",
        axisCol: "#9d94ab",
        ui: "orchid"
      }, ["#8fd9c0", "#ef8fa6", "#16131b"], { volOp: 22 }],
      ["Paper", {
        bgType: "solid",
        bg1: "#f3efe7",
        upCol: "#2a2723",
        dnCol: "#d9502f",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: true,
        gridV: true,
        gridCol: "#1f1d1a",
        gridOp: 5,
        cross: "dashed",
        crossCol: "#8c8475",
        axisCol: "#6f685c",
        ui: "paper"
      }, ["#2a2723", "#d9502f", "#f3efe7"], { volOp: 18 }],
      ["Obsidian", {
        bgType: "solid",
        bg1: "#111111",
        upCol: "#e3c07a",
        dnCol: "#7d8ba1",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: false,
        gridV: false,
        cross: "dashed",
        crossCol: "#7f7a70",
        axisCol: "#9c978d",
        ui: "obsidian"
      }, ["#e3c07a", "#7d8ba1", "#111111"], { volOp: 20 }],
      ["Porcelain", {
        bgType: "solid",
        bg1: "#f3f5f8",
        upCol: "#1f9e89",
        dnCol: "#e5534b",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: true,
        gridV: true,
        gridCol: "#161b26",
        gridOp: 5,
        cross: "dashed",
        crossCol: "#8a95a6",
        axisCol: "#5f6b7d",
        ui: "porcelain"
      }, ["#1f9e89", "#e5534b", "#f3f5f8"], { volOp: 18 }],
      ["Crimson Noir", {
        bgType: "gradient",
        bg1: "#180101",
        bg2: "#000000",
        upCol: "#efe3d6",
        dnCol: "#e5383b",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: true,
        gridV: true,
        gridCol: "#ff6b6b",
        gridOp: 6,
        cross: "dashed",
        crossCol: "#8a5a56",
        axisCol: "#b08c88",
        ui: "crimson"
      }, ["#efe3d6", "#e5383b", "#180101"], { volOp: 22 }],
      ["Halloween Hell", {
        bgType: "gradient",
        bg1: "#1c1024",
        bg2: "#0d0910",
        upCol: "#ff8a1f",
        dnCol: "#9d5cff",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: false,
        gridV: false,
        cross: "dashed",
        crossCol: "#8a6f8f",
        axisCol: "#a8939f",
        ui: "halloween"
      }, ["#ff8a1f", "#9d5cff", "#1c1024"], { volOp: 24 }],
      ["Silent Night", {
        bgType: "gradient",
        bg1: "#10201b",
        bg2: "#070c0b",
        upCol: "#4fbf86",
        dnCol: "#e5484d",
        bodyOn: true,
        wick: true,
        borderOn: false,
        gridH: false,
        gridV: false,
        cross: "dashed",
        crossCol: "#6f8a7d",
        axisCol: "#93a69c",
        ui: "xmas"
      }, ["#4fbf86", "#e5484d", "#10201b"], { volOp: 22 }],
      ["Candy Cane", {
        bgType: "gradient",
        bg1: "#141b26",
        bg2: "#08090d",
        upCol: "#f4efe6",
        dnCol: "#e23d4b",
        wickUp: "#f4efe6",
        wickDn: "#e23d4b",
        gridCol: "#f4efe6",
        gridOp: 5,
        cross: "dashed",
        crossCol: "#7d8597",
        axisCol: "#9aa1b0"
      }, ["#f4efe6", "#e23d4b", "#141b26"], { volOp: 20 }],
      ["Classic", { ui: "" }, ["#089981", "#f23645", "#050505"]]
    ];
    const KEEP2 = [
      "tz",
      "h12",
      "aZoom",
      "momentum",
      "aScale",
      "aPrice",
      "reveal",
      "trade",
      "posLine",
      "ohlc",
      "sTitle",
      "sChg",
      "iTitle",
      "iVal",
      "lBg",
      "yLabels",
      "xLabels",
      "padTop",
      "padBot",
      "axisSize",
      "body",
      "tplScope",
      "spooky",
      "festive"
    ];
    const UI_MODE2 = { matte: "dark", graphite: "dark", orchid: "dark", obsidian: "dark", paper: "light", porcelain: "light", halloween: "dark", crimson: "dark", xmas: "dark" };
    let myTpl = null;
    try {
      myTpl = JSON.parse(localStorage.getItem("chart-template"));
    } catch (_) {
    }
    function renderTpl() {
      const sw = (p) => p[2][2] ? `linear-gradient(135deg,${p[2][0]} 0 34%,${p[2][2]} 34% 66%,${p[2][1]} 66%)` : `linear-gradient(135deg,${p[2][0]} 50%,${p[2][1]} 50%)`;
      const item = (i) => `<div class="mi" data-tp="${i}"><i style="background:${sw(PRESETS2[i])}"></i>${PRESETS2[i][0]}${ST.look === PRESETS2[i][0] ? '<svg class="i s chk" style="opacity:1"><use href="#i-check"/></svg>' : ""}</div>`;
      const idx = PRESETS2.map((_, i) => i), chartOnly = ST.tplScope === "chart", isTheme = (i) => "ui" in PRESETS2[i][1];
      $("#tplItems").innerHTML = `<div class="tsc"><span>Apply to</span><div class="sseg"><button data-scope="chart" class="${chartOnly ? "on" : ""}" data-tt="Looks that change only the chart">Chart only</button><button data-scope="terminal" class="${chartOnly ? "" : "on"}" data-tt="Themes that recolour the whole terminal">Whole terminal</button></div></div>` + (chartOnly ? `<div class="mh">Chart looks</div>` + idx.filter((i) => !isTheme(i)).map(item).join("") : `<div class="mh">Terminal themes</div>` + idx.filter(isTheme).map(item).join("")) + `<div class="msep"></div>` + (myTpl ? `<div class="mi" data-ta="apply"><svg class="i s"><use href="#i-file"/></svg>Apply my template</div>` : "") + `<div class="mi" data-ta="save"><svg class="i s"><use href="#i-plus"/></svg>${myTpl ? "Update my template" : "Save as my template"}</div><div class="mi" data-ta="reset"><svg class="i s"><use href="#i-reset"/></svg>Reset to defaults</div>`;
    }
    slider($("#tplBox"), ".mi");
    const closeTpl = () => {
      $("#tplMenu").classList.remove("open");
      $("#tplBtn").classList.remove("act");
    };
    $("#tplBtn").onclick = () => {
      if ($("#tplMenu").classList.contains("open")) return closeTpl();
      renderTpl();
      $("#tplMenu").classList.add("open");
      $("#tplBtn").classList.add("act");
    };
    $("#tplItems").addEventListener("click", (e) => {
      const sc = e.target.closest("[data-scope]");
      if (sc) {
        hideTip();
        ST.tplScope = sc.dataset.scope;
        saveST();
        renderTpl();
        toast(ST.tplScope === "chart" ? "Templates now change the chart only" : "Templates now change the whole terminal");
        return;
      }
      const p = e.target.closest("[data-tp]"), a = e.target.closest("[data-ta]");
      if (!p && !a) return;
      if (p) {
        const pr = PRESETS2[+p.dataset.tp], keep = {}, theme = "ui" in pr[1];
        for (const k of KEEP2) keep[k] = ST[k];
        if (!theme) keep.ui = ST.ui;
        Object.assign(ST, ST_DEF2, pr[1], keep);
        ST.look = pr[0];
        toast(pr[0] + (theme ? " theme applied to the whole terminal" : " chart look applied"));
        S.cfg.vol.op = pr[3] && pr[3].volOp || DEF.vol.op;
        invalidateLegend();
        const mode = theme && UI_MODE2[ST.ui];
        if (mode && document.documentElement.dataset.theme !== mode) setTheme(mode);
      } else if (a.dataset.ta === "save") {
        myTpl = { ...ST };
        try {
          localStorage.setItem("chart-template", JSON.stringify(myTpl));
        } catch (_) {
        }
        toast("Template saved");
      } else if (a.dataset.ta === "apply") {
        const scp = ST.tplScope;
        Object.assign(ST, ST_DEF2, myTpl, { tplScope: scp });
        toast("Template applied");
      } else {
        const scp = ST.tplScope;
        Object.assign(ST, ST_DEF2, { tplScope: scp });
        toast("Settings reset");
      }
      closeTpl();
      saveST();
      applySettings();
      renderSet();
    });
    document.addEventListener("pointerdown", (e) => {
      if ($("#tplMenu").classList.contains("open") && !e.target.closest(".tplw")) closeTpl();
    });
    const pcv = $("#pvCv"), pcx = pcv.getContext("2d");
    const PV = { d: [], sym: null, bw: 9, start: -1, m: null, drag: null };
    function pvDraw() {
      if (!setw.classList.contains("open") || !pcv.offsetParent) return;
      if (PV.sym !== S.sym.s) {
        PV.sym = S.sym.s;
        PV.d = gen(S.sym, 9e5).slice(-180);
        PV.start = -1;
        $("#pvSym").textContent = S.sym.s;
      }
      const W = pcv.clientWidth, H = pcv.clientHeight;
      if (!W || !H) return;
      const r = Math.min(devicePixelRatio || 1, 2);
      if (pcv.width !== Math.round(W * r) || pcv.height !== Math.round(H * r)) {
        pcv.width = Math.round(W * r);
        pcv.height = Math.round(H * r);
      }
      const c = pcx, d = PV.d, n = d.length, AW = 62, AH = 22, pw = W - AW, mh = H - AH, bw = PV.bw;
      c.setTransform(r, 0, 0, r, 0, 0);
      if (PV.start < 0) PV.start = n - pw / bw + 4;
      PV.start = clamp(PV.start, -pw / bw + 8, n - pw / bw * 0.4);
      const X = (i) => (i + 0.5 - PV.start) * bw;
      const bgc = ST.bg1 || C.panel;
      let bg = bgc;
      if (ST.bgType === "gradient") {
        bg = c.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, bgc);
        bg.addColorStop(1, ST.bg2 || C.panel);
      }
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      const a = Math.max(0, Math.floor(PV.start)), b = Math.min(n - 1, Math.ceil(PV.start + pw / bw));
      let lo = Infinity, hi = -Infinity;
      for (let i = a; i <= b; i++) {
        lo = Math.min(lo, d[i].l);
        hi = Math.max(hi, d[i].h);
      }
      const rg = hi - lo || hi * 0.01, mx = hi + rg * ST.padTop / 100, mn = lo - rg * (ST.padBot / 100 + (S.ind.vol ? 0.17 : 0));
      const Y = (p) => (mx - p) / (mx - mn) * mh;
      if (ST.wm) {
        const fs = Math.round(clamp(pw * 0.13, 18, 44));
        c.save();
        c.globalAlpha = 0.07;
        c.fillStyle = C.txt;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = `600 ${fs}px Inter, system-ui, sans-serif`;
        c.fillText(S.sym.s, pw / 2, mh / 2);
        if (ST.wmDesc) {
          c.font = `500 ${Math.round(fs * 0.3)}px Inter, system-ui, sans-serif`;
          c.fillText("15m", pw / 2, mh / 2 + fs * 0.62);
        }
        c.restore();
      }
      const ticks = niceTicks(mn, mx, Math.max(2, Math.floor(mh / 48))), step = Math.max(1, Math.ceil(80 / bw)), tl = [];
      c.save();
      c.lineWidth = 1;
      c.strokeStyle = ST.gridCol || C.grid;
      if (ST.gridCol) c.globalAlpha = ST.gridOp / 100;
      c.setLineDash(gridDash2());
      c.beginPath();
      if (ST.gridH) for (const p of ticks) {
        const yy = Math.round(Y(p)) + 0.5;
        c.moveTo(0, yy);
        c.lineTo(pw, yy);
      }
      for (let i = Math.ceil(PV.start / step) * step; i <= PV.start + pw / bw; i += step) {
        const x = X(i);
        if (x < 8 || x > pw - 14 || i < 0 || i >= n) continue;
        tl.push([x, hm2(tp2(d[i].t))]);
        if (ST.gridV) {
          const xr = Math.round(x) + 0.5;
          c.moveTo(xr, 0);
          c.lineTo(xr, mh);
        }
      }
      c.stroke();
      c.restore();
      if (S.ind.vol) {
        let vm = 0;
        for (let i = a; i <= b; i++) vm = Math.max(vm, d[i].v);
        c.globalAlpha = 0.26;
        for (let i = a; i <= b; i++) {
          const h = d[i].v / vm * mh * 0.15;
          c.fillStyle = d[i].c >= d[i].o ? UP : DN;
          c.fillRect(Math.round(X(i) - bw * 0.36), mh - h, Math.max(1, Math.floor(bw * 0.72)), h);
        }
        c.globalAlpha = 1;
      }
      if (S.type === "line" || S.type === "area") {
        c.beginPath();
        for (let i = a; i <= b; i++) {
          const x = X(i), yy = Y(d[i].c);
          i === a ? c.moveTo(x, yy) : c.lineTo(x, yy);
        }
        if (S.type === "area") {
          c.save();
          c.lineTo(X(b), mh);
          c.lineTo(X(a), mh);
          c.closePath();
          const gr = c.createLinearGradient(0, 0, 0, mh);
          gr.addColorStop(0, C.acc + "38");
          gr.addColorStop(1, C.acc + "00");
          c.fillStyle = gr;
          c.fill();
          c.restore();
          c.beginPath();
          for (let i = a; i <= b; i++) {
            const x = X(i), yy = Y(d[i].c);
            i === a ? c.moveTo(x, yy) : c.lineTo(x, yy);
          }
        }
        c.strokeStyle = C.acc;
        c.lineWidth = 1.5;
        c.lineJoin = "round";
        c.stroke();
      } else {
        const bodyW = Math.max(1, Math.floor(bw * ST.body / 100));
        for (let i = a; i <= b; i++) {
          const k = d[i], up = k.c >= k.o, col = up ? UP : DN, x = X(i), xc = Math.floor(x);
          const yO = Y(k.o), yC = Y(k.c), yH = Y(k.h), yL = Y(k.l);
          if (S.type === "bars") {
            const tw = Math.max(1, Math.floor(bw * 0.36));
            c.fillStyle = col;
            c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
            c.fillRect(xc - tw, Math.round(yO), tw, 1);
            c.fillRect(xc + 1, Math.round(yC), tw, 1);
            continue;
          }
          if (ST.wick) {
            c.fillStyle = (up ? ST.wickUp : ST.wickDn) || col;
            c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
          }
          const top = Math.min(yO, yC), h = Math.max(1, Math.abs(yC - yO)), bx = Math.round(x - bodyW / 2);
          if (ST.bodyOn) {
            c.fillStyle = col;
            c.fillRect(bx, top, bodyW, h);
            if (S.type === "hollow" && up && bodyW > 3 && h > 2) {
              c.fillStyle = bg;
              c.fillRect(bx + 1, top + 1, bodyW - 2, h - 2);
            }
          }
          if (ST.borderOn && bodyW > 2) {
            c.strokeStyle = (up ? ST.borderUp : ST.borderDn) || col;
            c.lineWidth = 1;
            c.strokeRect(bx + 0.5, top + 0.5, bodyW - 1, Math.max(0, h - 1));
          }
        }
      }
      const last = d[n - 1], lc = last.c >= last.o ? UP : DN, ly = Y(last.c);
      if (ST.lastLine && ly >= 0 && ly <= mh) {
        c.strokeStyle = lc;
        c.lineWidth = 1;
        c.setLineDash(lastDash2());
        c.beginPath();
        c.moveTo(0, Math.round(ly) + 0.5);
        c.lineTo(pw, Math.round(ly) + 0.5);
        c.stroke();
        c.setLineDash([]);
      }
      c.font = ST.axisSize + "px Inter, system-ui, sans-serif";
      c.fillStyle = ST.axisCol || C.mut;
      c.textBaseline = "middle";
      c.strokeStyle = C.line;
      c.beginPath();
      c.moveTo(pw + 0.5, 0);
      c.lineTo(pw + 0.5, mh);
      c.moveTo(0, mh + 0.5);
      c.lineTo(W, mh + 0.5);
      c.stroke();
      if (ST.yLabels) {
        c.textAlign = "left";
        for (const p of ticks) {
          const yy = Y(p);
          if (yy > 8 && yy < mh - 8) c.fillText(fmtP2(p), pw + 6, yy);
        }
      }
      if (ST.xLabels) {
        c.textAlign = "center";
        for (const [x, t] of tl) c.fillText(t, x, H - AH / 2 + 1);
      }
      c.font = "500 10.5px Inter, system-ui, sans-serif";
      if (ST.lastLabel && ly > 8 && ly < mh - 8) chip(c, fmtP2(last.c), pw + 2, ly, lc, inkFor(lc), AW - 4, 18);
      c.textAlign = "left";
      c.textBaseline = "top";
      c.font = "600 12px Inter, system-ui, sans-serif";
      let tx = 10;
      if (ST.sTitle) {
        c.fillStyle = C.txt;
        const tt = S.sym.s + " \xB7 15m";
        c.fillText(tt, tx, 10);
        tx += c.measureText(tt).width + 10;
      }
      if (ST.ohlc) {
        c.font = "500 11.5px Inter, system-ui, sans-serif";
        c.fillStyle = lc;
        c.fillText("C " + fmtP2(last.c), tx, 10.5);
      }
      const m = PV.m;
      if (m && ST.crossMode !== "off" && m.x <= pw && m.y <= mh) {
        c.strokeStyle = ST.crossCol || C.cross;
        c.lineWidth = ST.crossW;
        c.setLineDash(crossDash2());
        c.beginPath();
        if (ST.crossMode !== "horz") {
          const xx = Math.round(m.x) + 0.5;
          c.moveTo(xx, 0);
          c.lineTo(xx, mh);
        }
        if (ST.crossMode !== "vert") {
          const yy = Math.round(m.y) + 0.5;
          c.moveTo(0, yy);
          c.lineTo(pw, yy);
        }
        c.stroke();
        c.setLineDash([]);
        if (ST.crossMode !== "vert") chip(c, fmtP2(mx - m.y / mh * (mx - mn)), pw + 2, m.y, C.lbl, C.lbltx, AW - 4, 18);
      }
    }
    pcv.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = pcv.getBoundingClientRect(), ax = clamp(e.clientX - r.left, 0, pcv.clientWidth - 62), idx = ax / PV.bw + PV.start;
      PV.bw = clamp(PV.bw * Math.exp(-e.deltaY * 2e-3), 3, 30);
      PV.start = idx - ax / PV.bw;
      pvDraw();
    }, { passive: false });
    const pvPos = (e) => {
      const r = pcv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    pcv.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      pcv.setPointerCapture(e.pointerId);
      PV.drag = { x: e.clientX, s: PV.start };
      pcv.style.cursor = "grabbing";
    });
    pcv.addEventListener("pointermove", (e) => {
      PV.m = pvPos(e);
      if (PV.drag) PV.start = PV.drag.s - (e.clientX - PV.drag.x) / PV.bw;
      pvDraw();
    });
    const pvUp = () => {
      PV.drag = null;
      pcv.style.cursor = "";
    };
    pcv.addEventListener("pointerup", pvUp);
    pcv.addEventListener("pointercancel", pvUp);
    pcv.addEventListener("pointerleave", () => {
      if (!PV.drag) {
        PV.m = null;
        pvDraw();
      }
    });
    new ResizeObserver(() => pvDraw()).observe(pcv);
    const setw = $("#setw");
    let swPos = null;
    try {
      swPos = JSON.parse(localStorage.getItem("chart-setw2"));
    } catch (_) {
    }
    const saveSw = () => {
      try {
        localStorage.setItem("chart-setw2", JSON.stringify(swPos));
      } catch (_) {
      }
    };
    function placeSet(x, y) {
      const w = setw.offsetWidth, h = setw.offsetHeight;
      x = clamp(x, 4, Math.max(4, innerWidth - w - 4));
      y = clamp(y, 4, Math.max(4, innerHeight - Math.min(h, 60) - 4));
      setw.style.left = x + "px";
      setw.style.top = y + "px";
    }
    function openSet(tab) {
      if (tab) setTab = tab;
      closeMenus();
      if (swPos && swPos.w) {
        setw.style.width = Math.min(swPos.w, innerWidth - 8) + "px";
        setw.style.height = Math.min(swPos.h, innerHeight - 8) + "px";
      }
      if (swPos) placeSet(swPos.x, swPos.y);
      else placeSet((innerWidth - setw.offsetWidth) / 2, (innerHeight - setw.offsetHeight) / 2);
      setw.classList.add("open");
      $("#setBtn").classList.add("on");
      renderSet();
    }
    function closeSet() {
      setw.classList.remove("open");
      $("#setBtn").classList.remove("on");
      closeTpl();
    }
    $("#setBtn").onclick = () => setw.classList.contains("open") ? closeSet() : openSet();
    $("#swX").onclick = closeSet;
    $("#swDone").onclick = closeSet;
    let swDrag = null;
    $("#swh").addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest("button")) return;
      e.preventDefault();
      $("#swh").setPointerCapture(e.pointerId);
      swDrag = { x: e.clientX, y: e.clientY, l: setw.offsetLeft, t: setw.offsetTop };
      setw.classList.add("drag");
    });
    $("#swh").addEventListener("pointermove", (e) => {
      if (swDrag) placeSet(swDrag.l + e.clientX - swDrag.x, swDrag.t + e.clientY - swDrag.y);
    });
    const endSw = () => {
      if (!swDrag) return;
      swDrag = null;
      setw.classList.remove("drag");
      swPos = { x: setw.offsetLeft, y: setw.offsetTop, w: setw.offsetWidth, h: setw.offsetHeight };
      saveSw();
    };
    $("#swh").addEventListener("pointerup", endSw);
    $("#swh").addEventListener("pointercancel", endSw);
    new ResizeObserver(() => {
      if (!setw.classList.contains("open")) return;
      swPos = { x: setw.offsetLeft, y: setw.offsetTop, w: setw.offsetWidth, h: setw.offsetHeight };
      saveSw();
      swTabSlide.refresh();
    }).observe(setw);
    addEventListener("resize", () => {
      if (setw.classList.contains("open")) placeSet(setw.offsetLeft, setw.offsetTop);
    });
    const SPOOK_SVG = {
      witch: `<svg viewBox="0 -10 120 92">
    <path d="M6 60L108 44" stroke="#8a5a2b" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M20 57L3 50 0 59l3 9 17-6z" fill="#e8b85c"/><path d="M5 53l12 4M2 59l15 .5M5 65l12-3.5" stroke="#b8862f" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M57 30C39 27 26 40 19 54c13-7 24-5 33-1z" fill="#4e2275"/>
    <path d="M53 26c11-3 19 8 21 24l-19 2c-4-10-6-18-2-26z" fill="#7a3fb0"/>
    <path d="M66 50l13 9 6-2-4-5-9-4z" fill="#1f1326"/>
    <path d="M63 34c8 2 15 7 21 13" stroke="#7a3fb0" stroke-width="5.5" stroke-linecap="round" fill="none"/><circle cx="85.5" cy="47.5" r="3.2" fill="#8fd14f"/>
    <path d="M53 15c-7 2-10 10-15 15 8-1 13-5 16-8z" fill="#ff8a1f"/>
    <circle cx="60" cy="20" r="8.5" fill="#8fd14f"/><path d="M66.5 18.5L76 22l-9.5 2z" fill="#7cc243"/>
    <circle cx="63" cy="17.5" r="1.4" fill="#1f1326"/><path d="M62 24.5q2.5 1.5 4.5 0" stroke="#1f1326" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M46 14.5l29-1.5-4-4-21 1z" fill="#1f1326"/><path d="M52 11l17-1-9-17c-1-2-3-2-4 0l-1 6-5 3z" fill="#1f1326"/>
    <path d="M52.5 10.5l16.5-1-1-3-15 1z" fill="#ff8a1f"/></svg>`,
      cat: `<svg viewBox="0 0 64 56"><path d="M10 58V26L6 5l16 13q10-4 20 0L58 5l-4 21v32z" fill="#1d1424"/>
    <path d="M12 9l7 8-6 3zM52 9l-7 8 6 3z" fill="#ff9ec0" opacity=".55"/>
    <ellipse cx="23" cy="31" rx="5.5" ry="6.5" fill="#ffd34d"/><ellipse cx="41" cy="31" rx="5.5" ry="6.5" fill="#ffd34d"/>
    <ellipse cx="23" cy="31" rx="1.7" ry="5.4" fill="#1d1424"/><ellipse cx="41" cy="31" rx="1.7" ry="5.4" fill="#1d1424"/>
    <path d="M29.5 40h5l-2.5 2.6z" fill="#ff9ec0"/><path d="M32 42.6v2.4M32 45c-2 2-4 2-6 .5M32 45c2 2 4 2 6 .5" stroke="#3a2a44" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M6 38l12 2M6 44l12-1M58 38l-12 2M58 44l-12-1" stroke="#5a4766" stroke-width="1" stroke-linecap="round"/>
    <ellipse cx="17" cy="55" rx="8" ry="4.5" fill="#2a1d33"/><ellipse cx="47" cy="55" rx="8" ry="4.5" fill="#2a1d33"/></svg>`,
      bat: `<svg viewBox="0 0 80 40"><g class="wing"><path d="M40 17C34 7 22 3 4 7c7 3 9 8 8 13 4-3 9-2 11 3 3-4 9-4 12 0 2-3 3-5 5-6z" fill="#6b3d86"/>
    <path d="M40 17c6-10 18-14 36-10-7 3-9 8-8 13-4-3-9-2-11 3-3-4-9-4-12 0-2-3-3-5-5-6z" fill="#6b3d86"/></g>
    <ellipse cx="40" cy="21" rx="6.5" ry="8.5" fill="#55306b"/><path d="M35.5 15l1-6 2.6 4.4zM44.5 15l-1-6-2.6 4.4z" fill="#55306b"/>
    <circle cx="37.6" cy="19" r="1.6" fill="#ffb02e"/><circle cx="42.4" cy="19" r="1.6" fill="#ffb02e"/><path d="M38.5 24l1 2 1-2z" fill="#fff"/></svg>`,
      spider: `<svg viewBox="0 0 40 40"><g stroke="#55306b" stroke-width="2.4" stroke-linecap="round" fill="none">
    <g class="lg1"><path d="M14 18L4 10M14 21L2 21M14 24L4 32"/></g><g class="lg2"><path d="M26 18l10-8M26 21h12M26 24l10 8"/></g></g>
    <circle cx="20" cy="21" r="8" fill="#55306b"/><circle cx="20" cy="12.5" r="4.5" fill="#55306b"/>
    <circle cx="18.4" cy="12" r="1.3" fill="#ff8a1f"/><circle cx="21.6" cy="12" r="1.3" fill="#ff8a1f"/></svg>`,
      web: `<svg viewBox="-31 -31 62 62"><g stroke="#fff" stroke-width=".9" fill="none" stroke-linejoin="round">
    <path d="M0-29V29M-29 0H29M-20-20 20 20M20-20-20 20"/>
    <path d="M0-8 5.7-5.7 8 0 5.7 5.7 0 8-5.7 5.7-8 0-5.7-5.7Z"/><path d="M0-17 12-12 17 0 12 12 0 17-12 12-17 0-12-12Z" opacity=".85"/>
    <path d="M0-26 18.4-18.4 26 0 18.4 18.4 0 26-18.4 18.4-26 0-18.4-18.4Z" opacity=".7"/></g></svg>`,
      pump: `<svg viewBox="0 0 64 56"><path d="M31 10c-1-4 1-8 5-9l2 3c-3 1-4 3-4 6z" fill="#5d8a2f"/>
    <ellipse cx="19" cy="32" rx="14" ry="19" fill="#d9590c"/><ellipse cx="45" cy="32" rx="14" ry="19" fill="#d9590c"/><ellipse cx="32" cy="32" rx="14" ry="21" fill="#ff7f1f"/>
    <path d="M19 27l6-7 5 7zM34 27l6-7 5 7z" fill="#ffd34d"/><path d="M17 37c7 7 23 7 30 0l-4 1.5-2 4-4-3-3 4-3-4-4 3-2-4z" fill="#ffd34d"/></svg>`
    };
    const SPOOK = { on: false, layer: null, t: 0, n: 0 };
    const SPOOK_ORDER = [() => spawnWitch(), () => spawnBat(), () => spawnPeek(), () => spawnSpider(), () => spawnBat(), () => spawnWitch()];
    const sRand = (a, b) => a + Math.random() * (b - a);
    function syncSpooky() {
      const on = ST.ui === "halloween" && ST.spooky && document.documentElement.dataset.theme === "dark";
      if (on === SPOOK.on) return;
      SPOOK.on = on;
      clearTimeout(SPOOK.t);
      if (!on) {
        if (SPOOK.layer) SPOOK.layer.remove();
        SPOOK.layer = null;
        return;
      }
      const L2 = SPOOK.layer = document.createElement("div");
      L2.className = "spook";
      L2.setAttribute("aria-hidden", "true");
      $("#chartBox").appendChild(L2);
      const pump = (css, sz) => {
        const e = document.createElement("div");
        e.className = "spk pump";
        e.innerHTML = SPOOK_SVG.pump;
        Object.assign(e.style, css, { width: sz + "px", height: sz * 0.875 + "px" });
        L2.appendChild(e);
      };
      pump({ left: "12px", top: "auto", bottom: AXH + 6 + "px" }, 40);
      if (!reduce) SPOOK.t = setTimeout(spookTick, 1200);
    }
    function spookTick() {
      if (!SPOOK.on) return;
      if (!document.hidden && SPOOK.layer.querySelectorAll(".spk:not(.pump)").length < 1) {
        SPOOK_ORDER[SPOOK.n++ % SPOOK_ORDER.length]();
      }
      SPOOK.t = setTimeout(spookTick, sRand(5e3, 9e3));
    }
    function spookEl(kind, rtl) {
      const e = document.createElement("div");
      e.className = "spk " + kind + (rtl ? " rtl" : "");
      e.innerHTML = kind === "witch" ? `<div class="win">${SPOOK_SVG.witch}</div>` : kind === "bat" ? `<div class="bin">${SPOOK_SVG.bat}</div>` : kind === "cat" ? `<div class="cin">${SPOOK_SVG.cat}</div>` : SPOOK_SVG[kind];
      SPOOK.layer.appendChild(e);
      return e;
    }
    const spookRun = (e, frames, dur) => {
      e.animate(frames, { duration: dur, easing: "linear", fill: "both" }).onfinish = () => e.remove();
    };
    function spawnWitch() {
      const W = L_W(), H = L_H(), rtl = Math.random() < 0.5, e = spookEl("witch", rtl), y0 = H - AXH - 92 - sRand(0, 10), amp = sRand(4, 8), n = 8, fr = [];
      for (let k = 0; k <= n; k++) {
        const t = k / n, x = rtl ? W + 60 - t * (W + 200) : -140 + t * (W + 200), y = y0 + Math.sin(t * Math.PI * 3) * amp;
        fr.push({ transform: `translate(${x}px,${y}px) rotate(${Math.sin(t * Math.PI * 3 + 1) * 6}deg)`, opacity: k === 0 || k === n ? 0 : 0.88, offset: t });
      }
      spookRun(e, fr, sRand(1e4, 14e3));
    }
    function spawnPeek() {
      const W = L_W(), H = L_H(), e = spookEl("cat", Math.random() < 0.5), x = sRand(0.15, 0.7) * W, top = H - AXH - 50, low = H + 10;
      spookRun(e, [
        { transform: `translate(${x}px,${low}px)`, opacity: 0, offset: 0 },
        { transform: `translate(${x}px,${top}px) rotate(-6deg)`, opacity: 0.9, offset: 0.25 },
        { transform: `translate(${x + 6}px,${top - 6}px) rotate(5deg)`, opacity: 0.9, offset: 0.55 },
        { transform: `translate(${x}px,${top}px) rotate(-3deg)`, opacity: 0.9, offset: 0.75 },
        { transform: `translate(${x}px,${low}px)`, opacity: 0, offset: 1 }
      ], 4800);
    }
    function spawnBat() {
      const W = L_W(), H = L_H(), rtl = Math.random() < 0.5, e = spookEl("bat", rtl), y0 = sRand(0.06, 0.3) * H, n = 10, fr = [];
      for (let k = 0; k <= n; k++) {
        const t = k / n, x = rtl ? W + 40 - t * (W + 120) : -60 + t * (W + 120), y = y0 + Math.sin(t * Math.PI * 5) * 18 - t * sRand(0, 30);
        fr.push({ transform: `translate(${x}px,${y}px) rotate(${Math.cos(t * Math.PI * 5) * 10}deg)`, opacity: k === 0 || k === n ? 0 : 0.95, offset: t });
      }
      spookRun(e, fr, sRand(5e3, 6800));
    }
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    async function spawnSpider() {
      const W = L_W(), fromL = Math.random() < 0.5, e = spookEl("spider"), sx = sRand(0.32, 0.72) * W, y = 6, x0 = fromL ? -44 : W + 10;
      e.classList.add("walk");
      await e.animate(
        [{ transform: `translate(${x0}px,${y}px)` }, { transform: `translate(${sx}px,${y}px)` }],
        { duration: 2400, easing: "cubic-bezier(.3,.6,.4,1)", fill: "forwards" }
      ).finished;
      e.classList.remove("walk");
      if (!SPOOK.on) return e.remove();
      await sleep(350);
      const ox = sx + 17, oy = y + 27, tx = ox + sRand(-90, 90), ty = oy + sRand(110, 200);
      const len = Math.hypot(tx - ox, ty - oy), rot = -Math.atan2(tx - ox, ty - oy) * 180 / Math.PI;
      const silk = document.createElement("div");
      silk.className = "spk silk";
      Object.assign(silk.style, { left: ox + "px", top: oy + "px", height: len + "px" });
      SPOOK.layer.appendChild(silk);
      e.animate([{ transform: `translate(${sx}px,${y}px)` }, { transform: `translate(${sx}px,${y - 5}px)` }, { transform: `translate(${sx}px,${y}px)` }], { duration: 260 });
      await silk.animate(
        [{ transform: `rotate(${rot}deg) scaleY(0)` }, { transform: `rotate(${rot}deg) scaleY(1)` }],
        { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
      ).finished;
      const web = document.createElement("div");
      web.className = "spk web";
      web.innerHTML = SPOOK_SVG.web;
      Object.assign(web.style, { left: tx - 31 + "px", top: ty - 31 + "px" });
      SPOOK.layer.appendChild(web);
      web.animate(
        [{ transform: "scale(.2) rotate(-40deg)", opacity: 0 }, { transform: "scale(1.08) rotate(4deg)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }],
        { duration: 400, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
      );
      await sleep(420);
      e.classList.add("walk", "run");
      e.animate(
        [{ transform: `translate(${sx}px,${y}px)` }, { transform: `translate(${fromL ? W + 30 : -60}px,${y}px)` }],
        { duration: 650, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" }
      ).finished.then(() => e.remove());
      await sleep(1500);
      for (const el of [silk, web]) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove());
    }
    const L_W = () => SPOOK.layer.clientWidth - AXW, L_H = () => SPOOK.layer.clientHeight;
    const XMAS_SVG = {
      tree: `<svg viewBox="0 0 48 64"><rect x="20.5" y="54" width="7" height="9" rx="1" fill="#6b4425"/>
    <path d="M24 27L3 56h42z" fill="#1f6b43"/><path d="M24 16L7 40h34z" fill="#278152"/><path d="M24 7L11 26h26z" fill="#2f9660"/>
    <path d="M10 48q14 6 28-4M14 34q10 5 20-3M17 22q7 3 14-2" stroke="#e9d9a6" stroke-width=".8" fill="none" opacity=".55"/>
    <circle class="tw" cx="13" cy="49" r="1.7" fill="#ff5a5f"/><circle class="tw" cx="24" cy="52" r="1.7" fill="#ffd166" style="animation-delay:-.9s"/>
    <circle class="tw" cx="35" cy="46" r="1.7" fill="#6ec6ff" style="animation-delay:-1.7s"/><circle class="tw" cx="17" cy="36" r="1.6" fill="#ffd166" style="animation-delay:-.4s"/>
    <circle class="tw" cx="30" cy="34" r="1.6" fill="#ff5a5f" style="animation-delay:-2.1s"/><circle class="tw" cx="20" cy="23" r="1.5" fill="#6ec6ff" style="animation-delay:-1.2s"/>
    <circle class="tw" cx="28" cy="21" r="1.5" fill="#ffd166" style="animation-delay:-.2s"/>
    <path class="star" d="M24 .5l1.7 3.7 4 .4-3 2.7.9 4L24 9.3l-3.6 2 .9-4-3-2.7 4-.4z" fill="#ffd166"/></svg>`,
      gifts: `<svg viewBox="0 0 40 24"><rect x="1" y="9" width="18" height="15" rx="1.5" fill="#d6303b"/><rect x="8.5" y="9" width="3" height="15" fill="#ffd166"/>
    <rect x="1" y="14" width="18" height="2.6" fill="#ffd166"/><path d="M10 9c-3-4-7-3-5 0zM10 9c3-4 7-3 5 0z" fill="#ffd166"/>
    <rect x="22" y="13" width="15" height="11" rx="1.5" fill="#eef3ee"/><rect x="28" y="13" width="3" height="11" fill="#2f9660"/>
    <path d="M29.5 13c-2.5-3-5.5-2-4 0zM29.5 13c2.5-3 5.5-2 4 0z" fill="#2f9660"/></svg>`,
      sleigh: `<svg viewBox="0 0 150 60">
    <path d="M72 29q20-5 38-1" stroke="#c9a24a" stroke-width="1.1" fill="none"/>
    <g stroke="#6e4528" stroke-width="2.4" stroke-linecap="round"><path class="lgA" d="M108 33v10"/><path class="lgB" d="M112 34v10"/><path class="lgA" d="M123 34v10"/><path class="lgB" d="M127 33v10"/></g>
    <path d="M105 27l-5-3 2 5z" fill="#eadfcf"/><ellipse cx="117" cy="30" rx="13" ry="6.5" fill="#8a5a35"/>
    <path d="M125 27l6-9 5 2-5 10z" fill="#8a5a35"/><ellipse cx="136" cy="18" rx="5.6" ry="4" fill="#8a5a35"/><path d="M131.5 15l-3.5-2 1.2 3.4z" fill="#6e4528"/>
    <path d="M133 14l-3-7M131.2 10.2l-3.4-1M136 14l1.2-7M136.9 9.4l3.2-2" stroke="#d9c09a" stroke-width="1.3" stroke-linecap="round" fill="none"/>
    <circle cx="137.4" cy="16.6" r=".9" fill="#1b1b1b"/><circle class="nose" cx="141.6" cy="19" r="2.2" fill="#ff3b3b"/><circle cx="128.5" cy="25.5" r="1.6" fill="#ffd166"/>
    <path d="M27 27c-6-8-2-17 8-17s12 9 8 17z" fill="#8b5e34"/><path d="M30 12q5 3 9 0" stroke="#5e3d20" stroke-width="1.2" fill="none"/>
    <path d="M45 30c0-9 5-14 12-14s11 5 11 14z" fill="#d6303b"/>
    <circle cx="58.5" cy="14" r="5" fill="#f5cfae"/><path d="M53.5 14c0 7 3 10 5.5 10s5.5-3 5.5-9c-2 2-3.6 2-5.5 1-2 1-3.6 0-5.5-2z" fill="#fff"/>
    <circle cx="60.5" cy="12.6" r=".8" fill="#1b1b1b"/>
    <path d="M53 10c1-6 7-8.5 12-5.5l5.5 6.5-3 1-3-3.4c-3-1-7 0-11.5 1.4z" fill="#d6303b"/><rect x="52" y="9" width="13.5" height="3" rx="1.5" fill="#fff"/><circle cx="70.5" cy="12" r="2.1" fill="#fff"/>
    <path d="M22 28h52c3 0 5-2 6-5l3 1c-1 7-5 12-12 12H30c-5 0-8-3-8-8z" fill="#c42a35"/><path d="M24 31.5h52" stroke="#ffd166" stroke-width="1.3"/>
    <path d="M24 44h52c5 0 8-3 9-7M34 36.5V44M66 36.5V44" stroke="#ffd166" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`
    };
    const XMAS = { on: false, layer: null, t: 0 };
    const isXmas = () => ST.ui === "xmas" || ST.look === "Candy Cane" && ST.ui !== "halloween";
    function syncXmas() {
      const dark = document.documentElement.dataset.theme === "dark";
      const on = ST.festive && (ST.ui === "xmas" ? dark : isXmas());
      document.documentElement.toggleAttribute("data-xmas", on);
      if (on === XMAS.on) return;
      XMAS.on = on;
      clearTimeout(XMAS.t);
      if (!on) {
        if (XMAS.layer) XMAS.layer.remove();
        XMAS.layer = null;
        return;
      }
      const L2 = XMAS.layer = document.createElement("div");
      L2.className = "spook";
      L2.setAttribute("aria-hidden", "true");
      $("#chartBox").appendChild(L2);
      const deco = (kind, left, sz) => {
        const e = document.createElement("div");
        e.className = "spk " + kind;
        e.innerHTML = XMAS_SVG[kind];
        Object.assign(e.style, { left: left + "px", top: "auto", bottom: AXH + 4 + "px" });
        L2.appendChild(e);
      };
      deco("tree", 12);
      deco("gifts", 54);
      if (reduce) return;
      const fall = L2.clientHeight + "px";
      for (let i = 0; i < 22; i++) {
        const f = document.createElement("div"), sz = sRand(1.6, 3.4), d = sRand(11, 20);
        f.className = "xm-flake";
        Object.assign(f.style, {
          left: sRand(0, 100) + "%",
          width: sz + "px",
          height: sz + "px",
          opacity: sRand(0.22, 0.55).toFixed(2),
          animationDuration: d + "s",
          animationDelay: -sRand(0, d) + "s"
        });
        f.style.setProperty("--dx", sRand(-40, 40) + "px");
        f.style.setProperty("--fall", fall);
        L2.appendChild(f);
      }
      XMAS.t = setTimeout(xmasTick, 4e3);
    }
    function xmasTick() {
      if (!XMAS.on) return;
      if (!document.hidden && !XMAS.layer.querySelector(".sleigh")) spawnSleigh();
      XMAS.t = setTimeout(xmasTick, sRand(16e3, 26e3));
    }
    function spawnSleigh() {
      const L2 = XMAS.layer, W = L2.clientWidth - AXW, H = L2.clientHeight, rtl = Math.random() < 0.5, n = 8, fr = [];
      const e = document.createElement("div");
      e.className = "spk sleigh" + (rtl ? " rtl" : "");
      e.innerHTML = `<div class="sin">${XMAS_SVG.sleigh}</div>`;
      L2.appendChild(e);
      const y0 = H - AXH - 128 - sRand(0, 14), dur = sRand(12e3, 16e3), at = (t) => ({ x: rtl ? W + 60 - t * (W + 220) : -160 + t * (W + 220), y: y0 + Math.sin(t * Math.PI * 2) * 6 });
      for (let k = 0; k <= n; k++) {
        const t = k / n, p = at(t);
        fr.push({ transform: `translate(${p.x}px,${p.y}px) rotate(${Math.cos(t * Math.PI * 2) * (rtl ? 2 : -2)}deg)`, opacity: k === 0 || k === n ? 0 : 0.92, offset: t });
      }
      spookRun(e, fr, dur);
      const t0 = performance.now(), dust = setInterval(() => {
        const t = (performance.now() - t0) / dur;
        if (t >= 0.95 || !XMAS.on || !e.isConnected) return clearInterval(dust);
        const p = at(t), d = document.createElement("div");
        d.className = "spk dust";
        const x = p.x + (rtl ? 128 : 22), y = p.y + 42 + sRand(-3, 3);
        L2.appendChild(d);
        d.animate(
          [{ transform: `translate(${x}px,${y}px)`, opacity: 0.9 }, { transform: `translate(${x + sRand(-6, 6)}px,${y + sRand(14, 26)}px)`, opacity: 0 }],
          { duration: 1300, easing: "ease-out", fill: "forwards" }
        ).onfinish = () => d.remove();
      }, 180);
    }
    const PF = Object.assign({ name: "Trader", email: "", photo: "" }, (() => {
      try {
        return JSON.parse(localStorage.getItem("chart-profile")) || {};
      } catch (_) {
        return {};
      }
    })());
    const savePF = () => {
      try {
        localStorage.setItem("chart-profile", JSON.stringify(PF));
      } catch (_) {
        toast("Could not save \u2014 photo too large");
      }
    };
    const initials = (n) => (n || "Trader").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
    function renderAvatars() {
      for (const el of $$(".av")) {
        el.textContent = initials(PF.name);
        el.classList.toggle("ph", !!PF.photo);
        el.style.backgroundImage = PF.photo ? `url("${PF.photo}")` : "";
      }
      $("#pName").textContent = PF.name || "Trader";
      $("#pMail").textContent = PF.email || "Add your email in Account settings";
    }
    const profSlide = slider($("#profBox"), ".mi");
    $("#avBtn").onclick = () => toggleMenu($("#profMenu"), $("#avBtn"));
    $("#profItems").addEventListener("click", (e) => {
      const it = e.target.closest("[data-pa]");
      if (!it) return;
      const a = it.dataset.pa;
      if (a === "photo") {
        $("#photoIn").click();
        return;
      }
      closeMenus();
      if (a === "settings") openSet(setTab === "keys" ? "symbol" : setTab);
      else if (a === "keys") openSet("keys");
      else if (a === "help") toast("Help centre is not connected yet \u2014 see Settings \u203A Shortcuts");
    });
    $("#photoIn").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const n = 160, cv2 = document.createElement("canvas");
        cv2.width = cv2.height = n;
        const s = Math.min(img.width, img.height), g = cv2.getContext("2d");
        g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, n, n);
        PF.photo = cv2.toDataURL("image/jpeg", 0.86);
        URL.revokeObjectURL(url);
        savePF();
        renderAvatars();
        toast("Photo updated");
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        toast("That file is not an image");
      };
      img.src = url;
    });
    renderAvatars();
    applySettings();
    function liveTick() {
      const d = S.data, n = d.length, b = d[n - 1], ms = S.tf[1], now = Date.now();
      const sig = S.sym.vol * Math.sqrt(ms / 864e5);
      if (now >= b.t + ms) {
        const v = S.view, follow = v.start + L.pw / v.barW >= n - 1;
        let k = 0;
        while (now >= d[d.length - 1].t + ms) {
          const p = d[d.length - 1];
          d.push({ t: p.t + ms, o: p.c, h: p.c, l: p.c, c: p.c, v: 0 });
          k++;
        }
        if (follow) {
          if (S.tween) S.tween.ts += k;
          else if (S.drag || reduce) v.start += k;
          else S.tween = { fw: v.barW, fs: v.start, tw: v.barW, ts: v.start + k, t0: performance.now(), dur: 420 };
        }
      }
      const t = d[d.length - 1], r = Math.random;
      const g = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
      const pc0 = t.c;
      S.tv = (S.tv || 1) * 0.92 + 0.08 * (0.4 + r() * 1.6);
      let mv = g * S.sym.vol * 55e-4 * S.tv;
      if (r() < 0.06) mv *= 3.5;
      t.c = Math.max(t.c * Math.exp(mv), 1e-6);
      t.h = Math.max(t.h, t.c);
      t.l = Math.min(t.l, t.c);
      t.v += S.sym.v * r() * 0.01;
      recalc();
      checkAlerts(S.sym, pc0, t.c);
      WL.forEach((w) => {
        if (w.sym !== S.sym) {
          const gg = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()), p0 = w.price;
          w.price *= Math.exp(gg * w.sym.vol * 55e-4 * (r() < 0.06 ? 3.5 : 1));
          checkAlerts(w.sym, p0, w.price);
        }
      });
      invalidateLegend();
      syncLegend();
      syncWatch();
      syncInfo();
      syncTrade();
      chart.dirty = true;
    }
    const ACOL = ["#f0b429", "#4fc3d9", "#b393ff", "#2fb58a", "#e2556a", "#f08d49", "#6ea8ff", "#d8dee9"];
    const CONDN = { cross: "Crossing", up: "Crossing up", down: "Crossing down" };
    S.alerts = (() => {
      try {
        return JSON.parse(localStorage.getItem("chart-alerts")) || {};
      } catch (_) {
        return {};
      }
    })();
    let alertAnimUntil = 0, alertDraft = null;
    const saveAlerts = () => {
      try {
        localStorage.setItem("chart-alerts", JSON.stringify(S.alerts, (k, v) => k[0] === "_" || k === "flash" ? void 0 : v));
      } catch (_) {
      }
    };
    const roundP = (v, dec = S.sym.dec) => +v.toFixed(dec);
    const BELL = new Path2D("M12 3.5a5.5 5.5 0 00-5.5 5.5v3.2L5 15.5h14l-1.5-3.3V9A5.5 5.5 0 0012 3.5zM10 18.5a2 2 0 004 0");
    function drawAlerts(c, chips, now) {
      const list = (S.alerts[S.sym.s] || []).concat(alertDraft && alertDraft.sym === S.sym.s && !alertDraft.a ? [alertDraft.d] : []);
      if (!list.length) return;
      c.save();
      c.font = "500 11px Inter, system-ui, sans-serif";
      c.textBaseline = "middle";
      c.textAlign = "left";
      const placed = [];
      for (const a of list) {
        a._lbl = null;
        const y = py2(a.price);
        if (y < -12 || y > L.mh + 12) continue;
        const yy = Math.round(y) + 0.5, draft = a === (alertDraft && alertDraft.d), hot = !draft && (S.ahov && S.ahov.a === a || S.drag && S.drag.a === a);
        const fl = a.flash ? clamp((now - a.flash) / 1400, 0, 1) : 1;
        c.globalAlpha = draft ? 0.7 : a.active ? 1 : 0.45;
        if (fl < 1) {
          c.strokeStyle = a.col;
          c.globalAlpha = (1 - fl) * 0.35;
          c.lineWidth = 6;
          c.beginPath();
          c.moveTo(0, yy);
          c.lineTo(L.pw, yy);
          c.stroke();
          c.globalAlpha = 1;
        }
        c.strokeStyle = a.col;
        c.lineWidth = hot ? 1.6 : 1;
        c.setLineDash(a.active || draft ? [5, 4] : [2, 4]);
        c.beginPath();
        c.moveTo(0, yy);
        c.lineTo(L.pw, yy);
        c.stroke();
        c.setLineDash([]);
      }
      for (const a of list) {
        const y = py2(a.price);
        if (y < -12 || y > L.mh + 12) continue;
        const yy = Math.round(y) + 0.5, draft = a === (alertDraft && alertDraft.d), hot = !draft && (S.ahov && S.ahov.a === a || S.drag && S.drag.a === a);
        const fl = a.flash ? clamp((now - a.flash) / 1400, 0, 1) : 1;
        c.globalAlpha = draft ? 0.7 : a.active ? 1 : 0.45;
        let txt = a.msg || CONDN[a.cond];
        while (txt.length > 4 && c.measureText(txt).width > 150) txt = txt.slice(0, -2) + "\u2026";
        const tw = c.measureText(txt).width, h = 22, w = 24 + tw + 8 + (draft ? 0 : 22), ty = clamp(yy - h / 2, 2, L.mh - h - 2), hair = 1 / chart.dpr;
        let x = L.pw - w - 8;
        for (const q of placed) if (ty < q.y + q.h + 2 && ty + h > q.y - 2) x = Math.min(x, q.x - w - 6);
        placed.push({ x, y: ty, h });
        const xHot = hot && S.ahov && S.ahov.a === a && S.ahov.x, mid = ty + h / 2;
        const ga = c.globalAlpha;
        c.globalAlpha = 1;
        c.fillStyle = C.panel2;
        c.beginPath();
        c.roundRect(x, ty, w, h, 4);
        c.fill();
        c.globalAlpha = ga;
        c.fillStyle = rgba(hex62(a.col), hot ? 0.1 : 0.06);
        c.fill();
        c.strokeStyle = rgba(hex62(a.col), hot ? 0.95 : 0.6);
        c.lineWidth = hair;
        c.beginPath();
        c.roundRect(x + hair / 2, ty + hair / 2, w - hair, h - hair, 4);
        c.stroke();
        c.fillStyle = rgba(hex62(a.col), 0.2);
        c.beginPath();
        c.roundRect(x + 3, ty + 3, 16, 16, 3);
        c.fill();
        c.save();
        c.translate(x + 5, ty + 5);
        c.scale(12 / 24, 12 / 24);
        c.lineWidth = 3;
        c.strokeStyle = a.col;
        c.stroke(BELL);
        c.restore();
        c.fillStyle = C.txt;
        c.fillText(txt, x + 24, mid + 0.5);
        if (!draft) {
          const dx = x + w - 22;
          c.strokeStyle = C.bd2;
          c.lineWidth = hair;
          c.beginPath();
          c.moveTo(dx + hair / 2, ty + 5);
          c.lineTo(dx + hair / 2, ty + h - 5);
          c.stroke();
          if (xHot) {
            c.fillStyle = rgba("#e2556a", 0.18);
            c.beginPath();
            c.roundRect(dx + 2, ty + 3, 18, h - 6, 3);
            c.fill();
          }
          const cx = dx + 11;
          c.strokeStyle = xHot ? "#f0707f" : C.mut;
          c.lineWidth = 1.3;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(cx - 3.2, mid - 3.2);
          c.lineTo(cx + 3.2, mid + 3.2);
          c.moveTo(cx + 3.2, mid - 3.2);
          c.lineTo(cx - 3.2, mid + 3.2);
          c.stroke();
        }
        if (fl < 1) {
          c.globalAlpha = 1 - fl;
          c.strokeStyle = a.col;
          c.lineWidth = 2;
          c.beginPath();
          c.arc(x + 11, mid, 8 + fl * 34, 0, 6.2832);
          c.stroke();
          c.globalAlpha = 1;
        }
        if (!draft) a._lbl = { x, y: ty, w, h, xz: x + w - 22 };
        chips.push({ p: a.price, bg: a.col, fg: inkFor(a.col) });
      }
      c.restore();
    }
    function alertHit(x, y) {
      const list = S.alerts[S.sym.s] || [];
      for (let k = list.length - 1; k >= 0; k--) {
        const a = list[k], l = a._lbl;
        if (l && x >= l.x && x <= l.x + l.w && y >= l.y && y <= l.y + l.h) return { a, x: l.xz != null && x >= l.xz };
        if (x >= 0 && x <= L.pw && Math.abs(y - py2(a.price)) <= 5) return { a, x: false };
      }
      return null;
    }
    function placeAlertAdd() {
      const b = $("#alertAdd"), on = M.in && !S.drag && !S.creating && !S.ahov && S.tool === "cursor" && M.x >= 0 && M.x <= L.pw && M.y >= 4 && M.y <= L.mh - 4;
      if (!on) {
        if (S.ahov || !b.matches(":hover")) b.classList.remove("show");
        return;
      }
      b.dataset.p = roundP(priceAt2(M.y));
      b.style.transform = `translate(${L.pw - 30}px,${Math.round(M.y - 11)}px)`;
      b.classList.add("show");
    }
    $("#alertAdd").addEventListener("pointerleave", (e) => {
      if (e.relatedTarget !== cv) $("#alertAdd").classList.remove("show");
    });
    $("#alertAdd").onclick = (e) => {
      hideTip();
      openAlertEditor(null, S.sym.s, e.currentTarget.getBoundingClientRect(), +e.currentTarget.dataset.p);
    };
    function quickAlert() {
      const p = M.in && M.y >= 0 && M.y <= L.mh ? roundP(priceAt2(M.y)) : roundP(lastPx()), r = $("#chartBox").getBoundingClientRect();
      openAlertEditor(null, S.sym.s, { x: r.left + r.width / 2 - 150, y: r.top + 90 }, p);
    }
    function checkAlerts(sym, p0, p1) {
      for (const a of S.alerts[sym.s] || []) {
        if (!a.active) continue;
        const up = p0 < a.price && p1 >= a.price, dn = p0 > a.price && p1 <= a.price;
        if (a.cond === "cross" ? up || dn : a.cond === "up" ? up : dn) fireAlert(sym, a, up);
      }
    }
    function fireAlert(sym, a, up) {
      a.hits = (a.hits || 0) + 1;
      a.last = Date.now();
      if (a.once) a.active = false;
      a.flash = performance.now();
      alertAnimUntil = a.flash + 1400;
      chart.dirty = true;
      saveAlerts();
      renderAlerts();
      const b = $("#alertBtn");
      b.classList.remove("ring");
      void b.offsetWidth;
      b.classList.add("ring");
      if (a.sound) chime();
      const n = document.createElement("div");
      n.className = "anote";
      n.style.setProperty("--c", a.col);
      const d = new Date(a.last);
      n.innerHTML = `<span class="aic"><svg class="i s"><use href="#i-bell"/></svg></span><div><b>${esc2(sym.s)} \xB7 ${up ? "Crossed up" : "Crossed down"}</b><small><span class="ap">${fmtP2(a.price, sym.dec)}</span>${a.msg ? " \xB7 " + esc2(a.msg) : ""}</small><small>${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${a.once ? " \xB7 alert off" : ""}</small></div>`;
      const box = $("#anotes");
      box.prepend(n);
      while (box.children.length > 3) box.lastChild.remove();
      const bye = () => {
        n.classList.add("out");
        setTimeout(() => n.remove(), 300);
      };
      n.onclick = () => {
        if (sym !== S.sym) pickSym(sym.s);
        bye();
      };
      setTimeout(bye, 7e3);
    }
    function chime() {
      try {
        const ac = chime.ac || (chime.ac = new (window.AudioContext || window.webkitAudioContext)()), t = ac.currentTime;
        [[880, 0], [1318.5, 0.13]].forEach(([f, dl]) => {
          const o = ac.createOscillator(), g = ac.createGain();
          o.type = "sine";
          o.frequency.value = f;
          g.gain.setValueAtTime(1e-4, t + dl);
          g.gain.exponentialRampToValueAtTime(0.16, t + dl + 0.02);
          g.gain.exponentialRampToValueAtTime(1e-4, t + dl + 0.5);
          o.connect(g).connect(ac.destination);
          o.start(t + dl);
          o.stop(t + dl + 0.55);
        });
      } catch (_) {
      }
    }
    function deleteAlert(sym, a) {
      const l = S.alerts[sym];
      if (!l) return;
      const k = l.indexOf(a);
      if (k < 0) return;
      l.splice(k, 1);
      if (!l.length) delete S.alerts[sym];
      S.ahov = null;
      saveAlerts();
      renderAlerts();
      chart.dirty = true;
      updCursor();
      toast("Alert removed");
    }
    slider($("#alertBox"), ".mi");
    function renderAlerts() {
      const all = [];
      for (const [sym, l] of Object.entries(S.alerts)) for (const a of l) all.push([sym, a]);
      all.sort((x, y) => (y[0] === S.sym.s) - (x[0] === S.sym.s) || y[1].active - x[1].active || x[1].price - y[1].price);
      const act = all.filter((x) => x[1].active).length;
      const bd = $("#alertBadge");
      bd.textContent = act;
      bd.classList.toggle("show", act > 0);
      $("#alertSub").textContent = all.length ? act + " active" + (all.length > act ? " \xB7 " + (all.length - act) + " off" : "") : "";
      $("#alertItems").innerHTML = all.length ? all.map(([sym, a]) => {
        const dec = (SYMS.find((x) => x.s === sym) || S.sym).dec, last = a.last ? new Date(a.last) : null;
        return `<div class="mi arow${a.active ? "" : " off"}" data-sym="${sym}" data-aid="${a.id}" style="--c:${a.col}"><i class="adot"></i><div class="atx"><b>${esc2(sym)} \xB7 ${CONDN[a.cond]} ${fmtP2(a.price, dec)}</b><small>${a.msg ? esc2(a.msg) : "<i>No message</i>"}${a.hits ? ` \xB7 <i>fired ${a.hits}\xD7 \xB7 ${pad(last.getHours())}:${pad(last.getMinutes())}</i>` : ""} \xB7 <i>${a.once ? "once" : "every time"}</i></small></div><button class="tgl${a.active ? " on" : ""}" data-aa="tog" role="switch" aria-checked="${a.active}" aria-label="Alert on/off"></button><button class="cb" data-aa="edit" data-tt="Edit" aria-label="Edit alert"><svg class="i s"><use href="#i-pen"/></svg></button><button class="cb del" data-aa="del" data-tt="Delete" aria-label="Delete alert"><svg class="i s"><use href="#i-trash"/></svg></button></div>`;
      }).join("") : `<div class="aempty"><svg class="i"><use href="#i-bell"/></svg>No alerts yet<br><small>Use \u201CNew alert\u201D, the bell + next to the price scale, or Alt + A</small></div>`;
    }
    $("#alertBtn").onclick = () => {
      const m = $("#alertMenu");
      if (openMenu === m) {
        closeMenus();
        return;
      }
      closeMenus();
      renderAlerts();
      const r = $("#alertBtn").getBoundingClientRect();
      m.style.top = "auto";
      m.style.bottom = innerHeight - r.top + 8 + "px";
      m.style.left = clamp(r.right - 340, 8, innerWidth - 348) + "px";
      m.classList.add("open");
      $("#alertBtn").classList.add("act");
      openMenu = m;
      $("#alertBtn").classList.remove("ring");
    };
    $("#alertNew").onclick = () => openAlertEditor(null, S.sym.s, $("#alertNew").getBoundingClientRect(), roundP(lastPx()));
    $("#alertItems").addEventListener("click", (e) => {
      const row2 = e.target.closest(".arow");
      if (!row2) return;
      const sym = row2.dataset.sym, a = (S.alerts[sym] || []).find((x) => String(x.id) === row2.dataset.aid);
      if (!a) return;
      const act = e.target.closest("[data-aa]");
      if (act && act.dataset.aa === "tog") {
        a.active = !a.active;
        saveAlerts();
        renderAlerts();
        chart.dirty = true;
        return;
      }
      if (act && act.dataset.aa === "del") {
        hideTip();
        deleteAlert(sym, a);
        return;
      }
      if (act && act.dataset.aa === "edit") {
        hideTip();
        openAlertEditor(a, sym, row2.getBoundingClientRect());
        return;
      }
      if (sym !== S.sym.s) pickSym(sym);
      a.flash = performance.now();
      alertAnimUntil = a.flash + 1400;
      chart.dirty = true;
    });
    const apop = $("#alertPop");
    function openAlertEditor(a, sym, anchor, price) {
      closeMenus();
      const symO = SYMS.find((x) => x.s === sym) || S.sym;
      const d = a ? { ...a } : {
        id: Date.now() + Math.random(),
        price: price != null ? price : roundP(lastPx(), symO.dec),
        cond: "cross",
        msg: "",
        once: true,
        sound: true,
        col: (() => {
          try {
            return localStorage.getItem("chart-alert-col") || ACOL[0];
          } catch (_) {
            return ACOL[0];
          }
        })(),
        active: true
      };
      alertDraft = { a, sym, d, dec: symO.dec };
      renderAlertEditor();
      const r = anchor || { x: innerWidth / 2 - 150, y: 120 }, ax = r.left != null ? r.left : r.x, ay = r.bottom != null ? r.bottom : r.y;
      apop.style.left = clamp(ax - 120, 8, innerWidth - 308) + "px";
      apop.style.top = clamp(ay + 8, 8, innerHeight - apop.offsetHeight - 8) + "px";
      apop.classList.add("open");
      chart.dirty = true;
      setTimeout(() => {
        const m = $('input[data-af="msg"]', apop);
        if (m && !a) m.focus();
      }, 60);
    }
    function closeAlertEditor() {
      if (!alertDraft) return;
      alertDraft = null;
      apop.classList.remove("open");
      chart.dirty = true;
    }
    const pstep = (p, dec) => Math.max(Math.pow(10, -dec), Math.pow(10, Math.floor(Math.log10(Math.max(Math.abs(p), 1e-9))) - 3));
    function renderAlertEditor() {
      const { a, sym, d, dec } = alertDraft, seg = (k, opts2) => `<div class="sseg">${opts2.map(([v, l]) => `<button data-af="${k}" data-v="${v}" class="${String(d[k]) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
      apop.style.setProperty("--c", d.col);
      apop.innerHTML = `<h4><i></i>${a ? "Edit alert" : "New alert"} \xB7 ${esc2(sym)}</h4><div class="pf"><span>Condition</span>${seg("cond", [["cross", "Crossing"], ["up", "Up"], ["down", "Down"]])}</div><div class="pf"><span>Price</span><div class="stp"><button data-ap="-1" aria-label="Lower price">\u2212</button><input type="number" data-af="price" step="${pstep(d.price, dec)}" value="${d.price.toFixed(dec)}" aria-label="Alert price"><button data-ap="1" aria-label="Raise price">+</button></div></div><div class="pf"><span>Message</span><input class="ain" data-af="msg" maxlength="60" placeholder="e.g. Breakout!" value="${esc2(d.msg)}" autocomplete="off" spellcheck="false"></div><div class="pf"><span>Trigger</span>${seg("once", [["true", "Once"], ["false", "Every time"]])}</div><div class="pf"><span>Sound</span><button class="tgl${d.sound ? " on" : ""}" data-af="sound" role="switch" aria-checked="${d.sound}" aria-label="Sound"></button></div><div class="pf"><span>Color</span><div class="sw">${ACOL.map((c) => `<button data-ac="${c}" class="${c === d.col ? "on" : ""}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div></div><div class="pfoot">${a ? '<button class="pbtn dng" data-ax="del">Delete</button>' : '<button class="pbtn" data-ax="cancel">Cancel</button>'}<button class="pbtn pri" data-ax="save">${a ? "Save" : "Create alert"}</button></div>`;
      smoothInput($('input[data-af="msg"]', apop));
    }
    apop.addEventListener("click", (e) => {
      var _a;
      if (!alertDraft) return;
      const d = alertDraft.d, t = e.target;
      const sg = t.closest(".sseg [data-af]");
      if (sg) {
        d[sg.dataset.af] = sg.dataset.af === "once" ? sg.dataset.v === "true" : sg.dataset.v;
        renderAlertEditor();
        return;
      }
      if (t.closest('.tgl[data-af="sound"]')) {
        d.sound = !d.sound;
        renderAlertEditor();
        if (d.sound) chime();
        return;
      }
      const sw = t.closest("[data-ac]");
      if (sw) {
        d.col = sw.dataset.ac;
        renderAlertEditor();
        chart.dirty = true;
        return;
      }
      const st = t.closest("[data-ap]");
      if (st) {
        d.price = roundP(d.price + +st.dataset.ap * pstep(d.price, alertDraft.dec), alertDraft.dec);
        $('input[data-af="price"]', apop).value = d.price.toFixed(alertDraft.dec);
        chart.dirty = true;
        return;
      }
      const ax = t.closest("[data-ax]");
      if (!ax) return;
      const { a, sym } = alertDraft;
      if (ax.dataset.ax === "save") {
        d.msg = $('input[data-af="msg"]', apop).value.trim();
        if (a) {
          Object.assign(a, d);
          if (!a.active && a.once) a.active = true;
        } else ((_a = S.alerts)[sym] || (_a[sym] = [])).push(d);
        try {
          localStorage.setItem("chart-alert-col", d.col);
        } catch (_) {
        }
        saveAlerts();
        renderAlerts();
        toast((a ? "Alert updated \xB7 " : "Alert set \xB7 ") + CONDN[d.cond] + " " + fmtP2(d.price, alertDraft.dec));
      } else if (ax.dataset.ax === "del") deleteAlert(sym, a);
      closeAlertEditor();
    });
    apop.addEventListener("input", (e) => {
      if (!alertDraft) return;
      const t = e.target;
      if (t.dataset.af === "price") {
        const v = parseFloat(t.value);
        if (isFinite(v) && v > 0) {
          alertDraft.d.price = v;
          chart.dirty = true;
        }
      }
      if (t.dataset.af === "msg") alertDraft.d.msg = t.value;
    });
    apop.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.tagName === "INPUT") {
        e.preventDefault();
        $('[data-ax="save"]', apop).click();
      }
    });
    document.addEventListener("pointerdown", (e) => {
      if (alertDraft && !apop.contains(e.target) && !e.target.closest('#alertAdd,#alertNew,#alertItems [data-aa="edit"]')) closeAlertEditor();
    });
    {
      let allAlerts = function() {
        const out = [];
        for (const [sym, l] of Object.entries(S.alerts)) for (const a of l) out.push([sym, a]);
        const qq = q.trim().toLowerCase();
        const f = qq ? out.filter(([sym, a]) => sym.toLowerCase().includes(qq) || (a.msg || "").toLowerCase().includes(qq)) : out;
        const by = {
          symbol: (x, y) => (y[0] === S.sym.s) - (x[0] === S.sym.s) || y[1].active - x[1].active || x[1].price - y[1].price,
          price: (x, y) => x[1].price - y[1].price,
          newest: (x, y) => y[1].id - x[1].id,
          fired: (x, y) => (y[1].last || 0) - (x[1].last || 0)
        }[sortBy];
        return { total: out.length, list: f.sort(by) };
      }, empty = function(kind) {
        if (kind === "alerts") return `<div class="an-empty">${ic("clock", "an-art")}<p>Alerts notify you instantly when your conditions are met. Create one to get started.</p><button class="an-cta" data-ana="new">Create alert</button></div>`;
        if (kind === "log") return `<div class="an-empty">${ic("bell", "an-art")}<p>No notifications yet. Every time an alert triggers, it is logged here.</p></div>`;
        return `<div class="an-empty an-none"><p>Nothing matches \u201C${esc2(q)}\u201D.</p></div>`;
      }, render2 = function() {
        $$(".an-seg [data-an]", sec2).forEach((b) => {
          const on = b.dataset.an === tab;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", on);
        });
        sec2.classList.toggle("logtab", tab === "log");
        const lc = $(".an-cnt", sec2);
        lc.textContent = unread ? unread : "";
        lc.classList.toggle("show", unread > 0);
        badge.textContent = unread > 9 ? "9+" : unread || "";
        badge.classList.toggle("show", unread > 0);
        $('[data-ana="new"]', sec2).style.visibility = tab === "alerts" ? "" : "hidden";
        $('[data-ana="sort"]', sec2).style.visibility = tab === "alerts" ? "" : "hidden";
        if (tab === "alerts") {
          const { total, list } = allAlerts();
          if (!total) {
            body.innerHTML = empty("alerts");
            return;
          }
          if (!list.length) {
            body.innerHTML = empty("none");
            return;
          }
          body.innerHTML = '<div class="an-list">' + list.map(([sym, a]) => {
            const dec = decOf(sym);
            return `<div class="an-row${a.active ? "" : " off"}${sym === S.sym.s ? " cur" : ""}" data-sym="${esc2(sym)}" data-aid="${a.id}" style="--c:${a.col}"><i class="adot"></i><div class="atx"><b>${esc2(sym)} \xB7 ${CONDN[a.cond]} ${fmtP2(a.price, dec)}</b><small>${a.msg ? esc2(a.msg) : "<i>No message</i>"} \xB7 <i>${a.once ? "Once" : "Every time"}</i>${a.hits ? ` \xB7 <i>fired ${a.hits}\xD7</i>` : ""}</small></div><span class="an-acts"><button class="cb" data-aa="edit" data-tt="Edit" aria-label="Edit alert"><svg class="i s"><use href="#i-pen"/></svg></button><button class="cb del" data-aa="del" data-tt="Delete" aria-label="Delete alert"><svg class="i s"><use href="#i-trash"/></svg></button></span><button class="tgl${a.active ? " on" : ""}" data-aa="tog" role="switch" aria-checked="${a.active}" aria-label="Alert on/off"></button></div>`;
          }).join("") + "</div>";
        } else {
          const qq = q.trim().toLowerCase();
          const list = qq ? LOG.filter((e) => e.sym.toLowerCase().includes(qq) || (e.msg || "").toLowerCase().includes(qq)) : LOG;
          if (!LOG.length) {
            body.innerHTML = empty("log");
            return;
          }
          if (!list.length) {
            body.innerHTML = empty("none");
            return;
          }
          let day = "", html = '<div class="an-list">';
          list.forEach((e, i) => {
            const d = dayLbl(e.t);
            if (d !== day) {
              day = d;
              html += `<div class="an-day">${d}</div>`;
            }
            html += `<div class="an-row an-log${i < unreadShown ? " new" : ""}" data-sym="${esc2(e.sym)}" style="--c:${e.col}"><i class="adot"></i><div class="atx"><b>${esc2(e.sym)} \xB7 ${e.up ? "Crossed up" : "Crossed down"} ${fmtP2(e.price, decOf(e.sym))}</b><small>${e.msg ? esc2(e.msg) : "<i>No message</i>"}${e.off ? " \xB7 <i>alert off</i>" : ""}</small></div><time>${hhmmss(e.t)}</time></div>`;
          });
          body.innerHTML = html + "</div>";
        }
      }, setTab2 = function(t) {
        tab = t;
        if (t === "log") {
          unreadShown = unread;
          unread = 0;
        } else unreadShown = 0;
        render2();
      }, renderSortMenu = function() {
        $("#anSortItems").innerHTML = `<div class="mh">Sort alerts by</div>` + SORTS.map(([k, l]) => `<div class="mi${k === sortBy ? " on" : ""}" data-sort="${k}">${l}<svg class="i s chk"><use href="#i-check"/></svg></div>`).join("");
      }, renderMoreMenu = function() {
        const all = allAlerts().list, act = all.filter((x) => x[1].active).length;
        $("#anMoreItems").innerHTML = `<div class="mi" data-more="on"><svg class="i s"><use href="#i-refresh"/></svg>Turn all alerts on</div><div class="mi" data-more="off"><svg class="i s"><use href="#i-eyeoff"/></svg>Pause all alerts</div><div class="mi" data-more="clean"><svg class="i s"><use href="#i-trash"/></svg>Delete paused alerts</div><div class="msep"></div><div class="mi" data-more="log"><svg class="i s"><use href="#i-x"/></svg>Clear log</div><div class="msep"></div><div class="mi an-note">${all.length} alert${all.length === 1 ? "" : "s"} \xB7 ${act} on \xB7 ${LOG.length} in log</div>`;
      };
      $('#rail [data-panel="info"]').remove();
      $('.dp[data-p="info"]').remove();
      syncInfo = () => {
      };
      const _closeMenus = closeMenus;
      closeMenus = () => {
        _closeMenus();
        $$(".an-ic.act").forEach((b) => b.classList.remove("act"));
      };
      $('#rail [data-panel="watch"]').insertAdjacentHTML(
        "afterend",
        `<button class="tb" data-panel="alerts" data-tip="Alerts"><svg class="i"><use href="#i-bell"/></svg><span class="anbadge"></span></button>`
      );
      const ic = (k, cls2 = "i") => `<svg class="${cls2}" aria-hidden="true"><use href="#i-${k}"/></svg>`;
      $(".dwin").insertAdjacentHTML("beforeend", `
  <section class="dp an" data-p="alerts">
    <div class="an-seg" role="tablist"><i class="an-pill"></i>
      <button role="tab" data-an="alerts" class="on" aria-selected="true">Alerts</button>
      <button role="tab" data-an="log" aria-selected="false">Log<span class="an-cnt"></span></button>
    </div>
    <div class="an-bar">
      <button class="an-ic" data-ana="new" data-tt="New alert \xB7 Alt + A" aria-label="New alert">${ic("plus")}</button>
      <span class="sp"></span>
      <button class="an-ic" data-ana="search" data-tt="Search" aria-label="Search">${ic("search")}</button>
      <button class="an-ic" data-ana="sort" data-tt="Sort" aria-label="Sort">${ic("sort")}</button>
      <button class="an-ic" data-ana="more" data-tt="More" aria-label="More">${ic("more")}</button>
    </div>
    <div class="an-find"><svg class="i s"><use href="#i-search"/></svg><input id="anIn" placeholder="Search symbol or message" autocomplete="off" spellcheck="false"></div>
    <div class="an-body" id="anBody"></div>
  </section>`);
      $("body").insertAdjacentHTML("beforeend", `
  <div class="menu an-menu" id="anSort"><div class="items" id="anSortItems"></div></div>
  <div class="menu an-menu" id="anMore"><div class="items" id="anMoreItems"></div></div>`);
      menus.push($("#anSort"), $("#anMore"));
      const sec2 = $('.dp[data-p="alerts"]'), body = $("#anBody"), badge = $('#rail [data-panel="alerts"] .anbadge');
      let tab = "alerts", q = "", sortBy = "symbol", unread = 0;
      try {
        sortBy = localStorage.getItem("chart-alert-sort") || "symbol";
      } catch (_) {
      }
      let LOG = [];
      try {
        LOG = JSON.parse(localStorage.getItem("chart-alert-log")) || [];
      } catch (_) {
      }
      const saveLog = () => {
        try {
          localStorage.setItem("chart-alert-log", JSON.stringify(LOG.slice(0, 200)));
        } catch (_) {
        }
      };
      const SORTS = [["symbol", "Current symbol first"], ["price", "Price"], ["newest", "Newest first"], ["fired", "Last triggered"]];
      const hhmmss = (t) => {
        const d = new Date(t);
        return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
      };
      const dayLbl = (t) => {
        const d = new Date(t), n = /* @__PURE__ */ new Date();
        return d.toDateString() === n.toDateString() ? "Today" : d.getDate() + " " + MON[d.getMonth()];
      };
      const decOf = (sym) => (SYMS.find((x) => x.s === sym) || S.sym).dec;
      const panelOpen = () => sec2.classList.contains("show");
      let unreadShown = 0;
      const _renderAlerts = renderAlerts;
      renderAlerts = () => {
        _renderAlerts();
        if (panelOpen()) render2();
      };
      const _fireAlert = fireAlert;
      fireAlert = (sym, a, up) => {
        _fireAlert(sym, a, up);
        LOG.unshift({ sym: sym.s, price: a.price, up, msg: a.msg || "", col: a.col, t: a.last, off: !!a.once });
        saveLog();
        if (panelOpen() && tab === "log") unreadShown++;
        else unread++;
        render2();
      };
      $("#rail").addEventListener("click", (e) => {
        if (e.target.closest('[data-panel="alerts"]')) requestAnimationFrame(() => {
          if (panelOpen() && tab === "log") {
            unreadShown = unread;
            unread = 0;
          }
          render2();
        });
      });
      $(".an-seg", sec2).addEventListener("click", (e) => {
        const b = e.target.closest("[data-an]");
        if (b && b.dataset.an !== tab) setTab2(b.dataset.an);
      });
      const findIn = $("#anIn");
      sec2.addEventListener("click", (e) => {
        const b = e.target.closest("[data-ana]");
        if (!b) return;
        const a = b.dataset.ana;
        if (a === "new") {
          hideTip();
          openAlertEditor(null, S.sym.s, b.getBoundingClientRect(), roundP(lastPx()));
        } else if (a === "search") {
          const on = !sec2.classList.contains("finding");
          sec2.classList.toggle("finding", on);
          b.classList.toggle("on", on);
          if (on) setTimeout(() => findIn.focus(), 60);
          else {
            findIn.value = "";
            q = "";
            smSync(findIn);
            render2();
          }
        } else if (a === "sort") {
          renderSortMenu();
          toggleMenu($("#anSort"), b);
          placeRight($("#anSort"), b);
        } else if (a === "more") {
          renderMoreMenu();
          toggleMenu($("#anMore"), b);
          placeRight($("#anMore"), b);
        }
      });
      $$('[data-ana="sort"],[data-ana="more"]', sec2).forEach((b) => b.addEventListener("pointerdown", (e) => e.stopPropagation()));
      const placeRight = (m, b) => {
        if (!m.classList.contains("open")) return;
        const r = b.getBoundingClientRect();
        m.style.left = clamp(r.right - m.offsetWidth, 8, innerWidth - m.offsetWidth - 8) + "px";
        m.style.transformOrigin = "top right";
      };
      findIn.addEventListener("input", () => {
        q = findIn.value;
        render2();
      });
      findIn.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          $('[data-ana="search"]', sec2).click();
        }
      });
      smoothInput(findIn);
      slider($("#anSortItems"), ".mi[data-sort]");
      slider($("#anMoreItems"), ".mi[data-more]");
      $("#anSortItems").addEventListener("click", (e) => {
        const it = e.target.closest("[data-sort]");
        if (!it) return;
        sortBy = it.dataset.sort;
        try {
          localStorage.setItem("chart-alert-sort", sortBy);
        } catch (_) {
        }
        closeMenus();
        render2();
      });
      $("#anMoreItems").addEventListener("click", (e) => {
        const it = e.target.closest("[data-more]");
        if (!it) return;
        const k = it.dataset.more;
        closeMenus();
        if (k === "on" || k === "off") {
          for (const l of Object.values(S.alerts)) for (const a of l) a.active = k === "on";
          saveAlerts();
          renderAlerts();
          chart.dirty = true;
          toast(k === "on" ? "All alerts on" : "All alerts paused");
        } else if (k === "clean") {
          let n = 0;
          for (const [sym, l] of Object.entries(S.alerts)) {
            const keep = l.filter((a) => a.active);
            n += l.length - keep.length;
            if (keep.length) S.alerts[sym] = keep;
            else delete S.alerts[sym];
          }
          saveAlerts();
          renderAlerts();
          chart.dirty = true;
          toast(n ? `Deleted ${n} paused alert${n === 1 ? "" : "s"}` : "No paused alerts");
        } else if (k === "log") {
          LOG = [];
          unread = 0;
          unreadShown = 0;
          saveLog();
          render2();
          toast("Log cleared");
        }
      });
      body.addEventListener("click", (e) => {
        const row2 = e.target.closest(".an-row");
        if (!row2) return;
        const sym = row2.dataset.sym;
        if (row2.classList.contains("an-log")) {
          if (sym !== S.sym.s) pickSym(sym);
          return;
        }
        const a = (S.alerts[sym] || []).find((x) => String(x.id) === row2.dataset.aid);
        if (!a) return;
        const act = e.target.closest("[data-aa]");
        if (act && act.dataset.aa === "tog") {
          a.active = !a.active;
          saveAlerts();
          renderAlerts();
          chart.dirty = true;
          return;
        }
        if (act && act.dataset.aa === "del") {
          hideTip();
          deleteAlert(sym, a);
          return;
        }
        if (act && act.dataset.aa === "edit") {
          hideTip();
          openAlertEditor(a, sym, row2.getBoundingClientRect());
          return;
        }
        if (sym !== S.sym.s) pickSym(sym);
        a.flash = performance.now();
        alertAnimUntil = a.flash + 1400;
        chart.dirty = true;
      });
      document.addEventListener("pointerdown", (e) => {
        if (e.target.closest('.dp[data-p="alerts"] [data-ana="new"],.dp[data-p="alerts"] [data-aa="edit"]')) e.stopPropagation();
      }, true);
      chart.on("data", () => {
        if (panelOpen()) render2();
      });
      $("#anotes").addEventListener("click", () => {
        if (!panelOpen()) openPanel("alerts");
        setTab2("log");
      }, true);
      render2();
    }
    chart.addRenderLayer((c, { chips, now }) => {
      drawAlerts(c, chips, now);
      drawPos(c, chips);
      if (now < alertAnimUntil) chart.dirty = true;
    });
    const inPlot = () => M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - AXH;
    const posHitAt = (x, y) => {
      const h = S.posHit;
      return !!h && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h;
    };
    chart.addPointerHook({
      down() {
        if (posHitAt(M.x, M.y)) {
          closePos();
          return true;
        }
      },
      plotDown() {
        const ah = alertHit(M.x, M.y);
        if (!ah) return;
        if (ah.x) {
          deleteAlert(S.sym.s, ah.a);
          return true;
        }
        S.drag = { mode: "alert", a: ah.a, p0: ah.a.price };
        updCursor();
        return true;
      },
      drag(m, dr) {
        if (dr.mode === "alert") dr.a.price = roundP(priceAt2(clamp(M.y, 0, L.mh)));
      },
      move() {
        const dr = S.drag;
        S.ahov = !dr && !S.creating && S.tool === "cursor" && inPlot() ? alertHit(M.x, M.y) : null;
        placeAlertAdd();
      },
      up(dr) {
        if (dr.mode === "alert") {
          const a = dr.a;
          if (a.price !== dr.p0) {
            saveAlerts();
            renderAlerts();
            toast("Alert moved to " + fmtP2(a.price));
          }
        }
      },
      leave(e) {
        if (!S.drag) S.ahov = null;
        if (!(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("#alertAdd"))) $("#alertAdd").classList.remove("show");
      },
      dblclick(m, e) {
        const ah = alertHit(M.x, M.y);
        if (ah && !ah.x) {
          openAlertEditor(ah.a, S.sym.s, { x: e.clientX, y: e.clientY });
          return true;
        }
      },
      cursor(m, dr) {
        if (dr) return dr.mode === "alert" ? "ns-resize" : null;
        if (posHitAt(M.x, M.y)) return "pointer";
        if (inPlot() && S.tool === "cursor" && !S.creating) {
          const ah = alertHit(M.x, M.y);
          if (ah) return ah.x ? "pointer" : "ns-resize";
        }
      }
    });
    chart.legend.selKey = () => popK;
    chart.on("legendaction", (ev) => {
      ev.preventDefault();
      const a = { remove: "del", toggle: "eye", settings: "cfg", edit: "cfg" }[ev.action];
      if (ev.kind === "script") {
        scriptAct(ev.id, a);
        return;
      }
      const k = ev.id;
      if (a === "del") removeInd(k);
      else if (a === "eye") {
        S.hid[k] = !S.hid[k];
        layout2();
        invalidateLegend();
        syncLegend();
        chart.dirty = true;
      } else if (a === "cfg") openPop(k, ev.el);
    });
    chart.on("legendcollapse", (on) => {
      if (on && popK) closePop();
      try {
        localStorage.setItem("chart-legend-min", on ? "1" : "");
      } catch (_) {
      }
    });
    try {
      if (localStorage.getItem("chart-legend-min")) chart.setLegendCollapsed(true);
    } catch (_) {
    }
    chart.on("toolchange", (t) => {
      $$("#tools [data-tool]").forEach((b) => b.classList.toggle("on", b.dataset.tool === t));
      toolSlide.active($(`#tools [data-tool="${t}"]`));
      $("#eyeBtn").classList.toggle("off", S.hide);
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (e.target.tagName === "INPUT") e.target.blur();
      } else if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo2();
        return;
      }
      if (e.altKey && e.code === "KeyA") {
        e.preventDefault();
        quickAlert();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && S.sel) {
        chart.deleteSelected();
        S.hov = null;
        e.preventDefault();
      } else if (e.key === "Escape") {
        closeAlertEditor();
        closeMenus();
        closeSet();
        S.creating = null;
        S.sel = null;
        setTool("cursor");
      }
    });
    $("#themeUse").setAttribute("href", (savedTheme || "dark") === "dark" ? "#i-sun" : "#i-moon");
    readTheme2();
    if (ST.scrDock === "bottom") setDock("bottom", false);
    recalc();
    markTf();
    setTool("cursor");
    tick1s();
    setInterval(tick1s, 1e3);
    syncWatch();
    syncInfo();
    syncLegend();
    syncTrade();
    addEventListener("resize", () => {
      closeMenus();
      setDw(dw);
      tfSlide.refresh();
      toolSlide.refresh();
      railSlide.refresh();
    });
    (document.fonts?.ready || Promise.resolve()).then(() => {
      chart.dirty = true;
      tfSlide.refresh();
      toolSlide.refresh();
    });
    playIntro();
    syncSymLogo();
    renderAlerts();
    smoothInput($("#symIn"));
    smoothInput($("#sfIn"));
    function setLive(on) {
      clearInterval(liveT);
      liveT = on ? setInterval(liveTick, 700) : 0;
      const b = $("#liveBtn");
      b.classList.toggle("on", on);
      b.title = on ? "Stop live" : "Start live";
      b.setAttribute("aria-pressed", on);
      $("#barT").classList.toggle("show", on);
      if (on) {
        liveTick();
        tick1s();
      }
      toast(on ? "Live ticks on" : "Live ticks paused");
    }
    $("#liveBtn").onclick = () => setLive(!liveT);
    return { chart, setLive, setTheme, applySettings, pickSym, openPanel, openSet, closeSet };
  }

  // src/ui-kit/loader.js
  var CSS3 = `
.csdk-loader{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;
  align-items:center;justify-content:center;opacity:1;
  transition:opacity .5s cubic-bezier(.4,0,.2,1),visibility 0s linear .5s}
.csdk-loader.out{opacity:0;visibility:hidden;pointer-events:none}
.csdk-loader canvas{display:block;width:160px;height:124px;transition:transform .55s cubic-bezier(.4,0,.2,1)}
.csdk-loader.out canvas{transform:scale(1.08)}
`;
  var BARS = [
    [3, 2, 3.5, 1.3],
    [2, 3.4, 3.9, 1.6],
    [3.4, 2.8, 4, 2.3],
    [2.8, 4.6, 5, 2.5],
    [4.6, 4, 5.2, 3.5],
    [4, 5.9, 6.4, 3.8],
    [5.9, 5.2, 6.2, 4.6],
    [5.2, 7.1, 7.7, 5],
    [7.1, 8.6, 9.2, 6.7]
  ];
  var clamp2 = (t) => t < 0 ? 0 : t > 1 ? 1 : t;
  var outBack = (t) => {
    const c = 1.6;
    return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
  };
  var outCubic = (t) => 1 - Math.pow(1 - t, 3);
  var inOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function showLoader({ duration = 2e3, onHide } = {}) {
    const doc = document;
    if (!doc.getElementById("csdk-loader-css")) {
      const st = doc.createElement("style");
      st.id = "csdk-loader-css";
      st.textContent = CSS3;
      doc.head.appendChild(st);
    }
    const el = doc.createElement("div");
    el.className = "csdk-loader";
    el.setAttribute("role", "progressbar");
    el.setAttribute("aria-label", "Loading chart");
    el.innerHTML = "<canvas></canvas>";
    doc.body.appendChild(el);
    const cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
    const W = 160, H = 124, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const STEP = 16, BODY = 6, X0 = (W - STEP * (BARS.length - 1)) / 2;
    const y = (v) => H - 10 - v / 10 * (H - 20);
    const snap = (v) => Math.round(v * dpr) / dpr + 0.5 / dpr;
    const pts = BARS.map((b, i) => [X0 + i * STEP, y(b[1])]);
    const CYCLE = 2.4;
    let raf = 0;
    const t0 = performance.now();
    function linePath(f) {
      const n = pts.length - 1, end = f * n;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      let head = pts[0];
      for (let i = 0; i < n && i < end; i++) {
        const a = pts[i], b = pts[i + 1], s = Math.min(1, end - i);
        const c1 = [a[0] + STEP / 2, a[1]], c2 = [b[0] - STEP / 2, b[1]];
        const steps = 12;
        for (let k = 1; k <= steps; k++) {
          const t = s * k / steps, u = 1 - t;
          const px2 = u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0];
          const py2 = u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1];
          ctx.lineTo(px2, py2);
          head = [px2, py2];
        }
      }
      return head;
    }
    function frame(now) {
      const t = reduce ? 1.6 : (now - t0) / 1e3 % CYCLE;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1 - inOut(clamp2((t - 2.05) / 0.3));
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#fff";
      ctx.fillStyle = "#000";
      BARS.forEach(([o, c, h, l], i) => {
        const p = clamp2((t - i * 0.07) / 0.55);
        if (p <= 0) return;
        const s = outBack(p), a = clamp2(p * 3);
        const mid = y((o + c) / 2), cx = snap(X0 + i * STEP);
        const top = mid + (y(Math.max(o, c)) - mid) * s, bot = mid + (y(Math.min(o, c)) - mid) * s;
        const hi = mid + (y(h) - mid) * s, lo = mid + (y(l) - mid) * s;
        const prev = ctx.globalAlpha;
        ctx.globalAlpha = prev * a;
        ctx.beginPath();
        ctx.moveTo(cx, hi);
        ctx.lineTo(cx, top);
        ctx.moveTo(cx, bot);
        ctx.lineTo(cx, lo);
        ctx.stroke();
        ctx.beginPath();
        ctx.rect(snap(cx - BODY / 2) - 0.5 / dpr, top, BODY, Math.max(1, bot - top));
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = prev;
      });
      const lp = inOut(clamp2((t - 0.55) / 0.8));
      if (lp > 0) {
        ctx.save();
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowColor = "rgba(255,255,255,.75)";
        ctx.shadowBlur = 8;
        ctx.strokeStyle = "rgba(255,255,255,.95)";
        const head = linePath(lp);
        ctx.stroke();
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(head[0], head[1], 2.2, 0, Math.PI * 2);
        ctx.fill();
        const rp = clamp2((t - 1.35) / 0.7);
        if (rp > 0 && rp < 1) {
          ctx.shadowBlur = 0;
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(255,255,255,${(1 - rp) * 0.8})`;
          ctx.beginPath();
          ctx.arc(head[0], head[1], 2.2 + outCubic(rp) * 10, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    let ready = false, hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      el.classList.add("out");
      try {
        onHide && onHide();
      } catch (_) {
      }
      setTimeout(() => {
        cancelAnimationFrame(raf);
        el.remove();
      }, 560);
    };
    setTimeout(() => {
      if (ready) hide();
      else ready = true;
    }, duration);
    return { el, done() {
      if (ready) hide();
      else ready = true;
    }, hide };
  }

  // src/index.js
  var version = "0.1.0";

  // src/ui-kit/index.js
  var mounted = null;
  function createTerminal(opts = {}) {
    if (mounted) return mounted;
    const doc = document, host = opts.host || doc.body;
    const loader = opts.loader === false ? null : showLoader({ duration: typeof opts.loader === "number" ? opts.loader : 2e3, onHide: () => mounted && mounted.chart._playIntro() });
    if (!doc.getElementById("csdk-terminal")) {
      const st = doc.createElement("style");
      st.id = "csdk-terminal";
      st.textContent = terminal_default;
      doc.head.appendChild(st);
    }
    host.insertAdjacentHTML("beforeend", terminal_default2);
    try {
      mounted = mountTerminal(opts);
    } finally {
      loader && loader.done();
    }
    return mounted;
  }
  return __toCommonJS(index_exports);
})();
//# sourceMappingURL=chart-terminal.js.map

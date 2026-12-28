import {cities, type Schedule} from "./schedule";

// Barakah-Orbit: one shared document for Expo Go and web.
const documentLines = [
  "<!doctype html><html lang=\"ru\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><title>Barakah Day</title>",
  "<style>",
  "*{box-sizing:border-box}body{margin:0;background:#dce5df;color:var(--ink);font:16px/1.4 -apple-system,BlinkMacSystemFont,Arial,sans-serif;--ink:#193d37;--soft:#61756f;--bg:#faf9f4;--card:white;--line:#dee6de;--mint:#e0efe6;--green:#116756}body.dark{--ink:#ebf5ee;--soft:#adbfba;--bg:#102421;--card:#19302c;--line:#33514a;--mint:#24473d;--green:#88dbc0;background:#081815}",
  "main,nav,dialog{width:min(100%,462px);margin:auto;background:var(--bg)}main{min-height:100dvh;padding:22px 19px 120px}button,input,select{color:inherit;background:none;border:0;font:inherit;padding:0;cursor:pointer;touch-action:manipulation}button{min-height:42px}button:active{opacity:.6}svg{width:22px;height:22px;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}h1,h2,p{margin:0}h1{font-size:31px;letter-spacing:-1.2px}h2{font-size:19px;margin:22px 0 12px}small,.sub{color:var(--soft);font-size:13px}small{display:block}.row,header,nav,.task,.pr{display:flex;align-items:center;justify-content:space-between;gap:9px}header{margin-bottom:17px}.icon,.check{width:42px;flex:none}.icon{border-radius:50%;background:var(--card);border:1px solid var(--line)}.hero{background:linear-gradient(120deg,#10483f,#286557);color:#fff;padding:20px;border-radius:24px;position:relative;overflow:hidden}.hero svg{position:absolute;bottom:0;right:0;width:54%;height:auto;stroke:none}.hero small{color:#d0e7de}.hero strong{display:block;font-size:clamp(31px,10vw,39px);letter-spacing:-1px;margin:4px 0;position:relative}.hero span{font-size:14px;color:#f5dbab;position:relative}",
  ".card,.task{border:1px solid var(--line);border-radius:17px;background:var(--card);padding:16px;margin:10px 0}.task{padding:3px 9px 3px 0;gap:0;margin:5px 0 5px 32px;min-height:50px}.task button+button{flex:1;text-align:left;overflow-wrap:anywhere}.pr{justify-content:start;min-height:48px}.pr b{flex:1}.pr time{font-weight:bold;font-size:15px}.pr.active{color:var(--green)}.check i{display:inline-grid;place-items:center;border:1.6px solid var(--soft);width:22px;height:22px;border-radius:50%;font:14px Arial}.task i{border-radius:7px}.done i,.primary,.add,.selected{color:var(--bg);background:var(--green);border:none}.task.done button+button{text-decoration:line-through;color:var(--soft)}.line{position:relative;isolation:isolate}.line:before{content:'';position:absolute;background:var(--line);width:1px;top:20px;bottom:23px;left:21px;z-index:-1}.pr i{background:var(--bg)}.pr.done i{background:var(--green)}.tag{background:var(--mint);color:var(--green);padding:5px 10px;border-radius:13px;font-size:13px}.link{color:var(--green);font-weight:600;font-size:14px}.add{width:43px;height:43px;border-radius:50%;font-size:25px}nav{position:fixed;bottom:0;left:0;right:0;padding:11px 9px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line);z-index:4}nav button{flex:1;font-size:12px;color:var(--soft)}nav svg{display:block;margin:0 auto 4px}.on{color:var(--green);font-weight:bold}.on svg{stroke-width:2.3}dialog{color:inherit;border:0;border-radius:25px 25px 0 0;margin-bottom:0;padding:22px;max-width:100%;max-height:92dvh}dialog::backdrop{background:#102e2866}label{display:block;margin:16px 0 6px;color:var(--soft);font-size:14px}input:not([type=checkbox]),select,.primary,.secondary{background:var(--card);padding:13px;width:100%;border:1px solid var(--line);border-radius:14px;min-width:0}.primary,.secondary{margin-top:14px;font-weight:bold}.primary{background:var(--green);border:none}.grid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:3px}.grid button{border-radius:14px;font-size:15px}.grid button:disabled{opacity:.35}.dot{display:block;height:5px;line-height:4px;color:#ce953d}.dial{width:235px;height:235px;display:grid;place-content:center;background:var(--card);border:10px solid var(--mint);border-radius:50%;margin:36px auto;text-align:center;font-size:46px;font-variant-numeric:tabular-nums}.row>.secondary{margin:0;padding:11px 3px}.wide{width:100%;text-align:left}progress{width:100%;accent-color:var(--green)}a{color:var(--green)}.center{text-align:center}",
  "body{--bg:#f7f7f1;--green:#11695e;--ink:#143b3b;--mint:#e3f0e9;--soft:#58706d;background:radial-gradient(ellipse at top,#f1e8d4,#c4dad5);background-attachment:fixed}",
  "main{padding:20px 18px 120px;box-shadow:0 0 65px #12393316}header{margin-bottom:14px}header small:first-child{color:var(--green);font-weight:600;font-size:12px}h1{font-size:30px;letter-spacing:-1px}.icon{box-shadow:0 4px 13px #16322a0a}",
  ".week{display:flex;justify-content:space-between;margin:10px 0 16px}.week button{width:13%;border-radius:19px;padding:7px 0;font-weight:600}.week small{font-weight:400;margin-bottom:4px}.selected small{color:inherit}.selected,.add{box-shadow:0 5px 13px #19574827}",
  ".vista{position:relative;overflow:hidden;border-radius:26px;background:#0a393e;color:white;box-shadow:0 10px 20px -10px #06373466}.land{position:absolute;width:100%;height:165px;inset:0;stroke:none}.copy{position:relative;padding:22px 0 0 21px;height:154px;font-size:13px;color:#daefee}.copy strong{font:normal 46px/1.38 Georgia,serif;letter-spacing:-1px;color:white}.copy span{margin-left:11px;font-size:23px;color:#ffdea3}.eta{color:white;font-size:14px}.rail{display:flex;position:relative;padding:0 9px 12px;justify-content:space-around}.rail button{font-weight:600;font-size:14px;width:20%;padding:6px 0}.rail small{font-size:12px;color:#c9dfdb;margin-bottom:2px}.rail .next{background:#ffe2ac;border-radius:15px;color:#133b3a}.next small{color:inherit}",
  ".dark .sky{fill:#25314c}.dark .glow{opacity:.27}.dark .land{filter:saturate(.75)}.plan{margin:18px 0 7px}.plan h2{font-size:22px;margin:0 auto 0 0;letter-spacing:-.7px}.meter{width:53px;height:5px;background:linear-gradient(to right,var(--green) var(--pct),var(--line) var(--pct));border-radius:6px}",
  ".fold{font-size:13px;background:var(--bg);color:var(--soft);padding:0 12px;display:flex;align-items:center;gap:12px}.dh{display:flex;align-items:center;background:var(--mint);width:calc(100% - 28px);margin:4px 0 5px 28px;border-radius:17px;padding:5px 14px;gap:8px;font-size:14px;font-weight:500}.dh span{font-size:22px}.dh small{margin-left:auto;color:inherit}.pr{height:50px}.pr.active time{color:var(--green)}.pr.active i{border:2px solid #cf9651;box-shadow:0 0 0 4px #dba74922}.task{padding:8px 9px 8px 2px;box-shadow:0 4px 14px #12332e06;border:0;margin:3px 0 8px 29px;font-size:15px}.task small{margin-top:3px;font-size:12px}.task .start{flex:none;width:40px;height:40px;text-align:center;background:var(--mint);color:var(--green);border-radius:14px}",
  "nav{background:var(--card);box-shadow:0 -6px 25px #12332e09;border:0;border-radius:23px 23px 0 0;padding:9px 7px calc(10px + env(safe-area-inset-bottom))}.on{background:var(--mint);border-radius:17px}nav button{padding:6px 0;transition:background .2s}.dial{background:radial-gradient(circle,var(--card) 62%,transparent 63%),repeating-conic-gradient(var(--green) 0deg 1deg,transparent 1deg 6deg),var(--mint);border:7px solid var(--mint);box-shadow:0 0 0 10px var(--card),0 18px 38px #13413821;font-weight:300;font-size:44px}.card{border:0;box-shadow:0 4px 18px #153e3409}.wide.card{margin:6px 0;padding:19px}.wide.card:nth-of-type(2){background:var(--mint)}progress{height:7px}.quote{background:radial-gradient(ellipse at top right,#376e68,#103e43);color:#fff;padding:23px;border-radius:22px}.quote small,.quote a,.quote button{color:#ffe2ac;margin-top:13px}.grid{border-radius:21px;background:var(--card);padding:12px 6px}.grid small{padding:6px 0}.grid button{font-weight:500}.grid .selected{border-radius:50%}.hero{background:linear-gradient(110deg,#0a393e,#31726b)}.primary{border-radius:18px}",
  "@media(max-width:355px){main{padding:14px 12px 110px}.tag{font-size:11px}.copy strong{font-size:38px}.copy span{font-size:19px}.task{font-size:14px}.week button{font-size:14px}nav button{font-size:11px}.dh{padding:4px 9px}}",
  "@media(prefers-reduced-motion:no-preference){dialog[open]{animation:up .22s ease-out}.done i{animation:pop .26s ease-out}@keyframes up{from{transform:translateY(16px);opacity:.2}}@keyframes pop{50%{transform:scale(1.13)}}}",
  ".task.done button+button{text-decoration:none}.task.done button+button span{text-decoration:line-through}.copy strong{font-family:Georgia,serif}",
  ".seg,.filters,.marks,.collection,.score,.read,.legend{display:flex;align-items:center;justify-content:space-between}.seg{background:var(--mint);border-radius:16px;padding:4px;margin:15px 0}.seg button{flex:1;font-size:14px;min-height:36px}.seg .sel{background:var(--card);border-radius:12px;box-shadow:0 2px 6px #16322a0d;font-weight:600}.score,.read{border-radius:26px;background:radial-gradient(circle at 80% 25%,#448776,#134c4b 55%,#09363b);color:#fff;padding:22px 19px;overflow:hidden}.score h2{margin:5px 0 12px;font-size:clamp(16px,5vw,21px)}.score span,.read small{font-size:14px;color:#cdebe3}.score button{padding:0 13px;border-radius:18px;background:#ffffff20;font-size:14px}.score svg{width:18px}.ring,.ring b,.book{display:grid;place-items:center;border-radius:50%}.ring{background:conic-gradient(#ffda94 var(--p),#ffffff30 0);width:92px;height:92px;box-shadow:0 0 0 10px #ffffff08,0 0 0 21px #ffffff08,0 0 0 34px #ffffff06}.ring b{background:#245d56;width:80px;height:80px;font-size:22px}.filters{margin:0 0 13px}.filters button{font-size:13px;padding:0 10px;min-height:34px;border-radius:19px}.full{margin:12px 0;padding:12px 8px}.flag{font-size:21px;width:37px;color:var(--soft)}.gold{color:#c98a24}.cal{background:var(--card);border-radius:25px;padding:12px 8px 3px;box-shadow:0 5px 22px #0a393e08;margin-bottom:6px}.cal b{text-transform:capitalize}.cal .icon{font-size:23px;border:0;box-shadow:none;color:var(--green)}.cal .grid{padding:0;gap:2px}.cal .grid button{border-radius:14px}.dots,.legend{display:flex;justify-content:center;align-items:center;gap:4px;height:8px}.dots i,.legend i{width:6px;height:6px;background:#dc9f42;border-radius:50%}i.fin{background:#41aa90}i.prayed{background:#908ad1}.now{border:1px solid var(--green)}.legend{height:46px;font-size:11px;color:var(--soft);justify-content:start;padding:0 7px;gap:6px}.legend button{margin-left:auto;font-size:12px}.marks{margin:12px 0;text-align:center}.read{text-decoration:none;background:linear-gradient(125deg,#1d3d53,#39747c)}.read strong{display:block;font:34px Georgia;margin:6px 0 13px}.read span{color:#ffe2ac;font-size:14px}.book{border:1px solid #ffe6ac99;border-radius:60px 60px 15px 15px;width:86px;height:104px;box-shadow:0 0 0 9px #ffffff12,0 0 0 18px #ffffff0e,0 0 0 28px #ffffff0b;position:relative;margin-right:12px}.book svg{color:#ffe6ac;width:38px;height:38px}.collection{width:100%;background:var(--card);border-radius:18px;margin:9px 0;padding:11px 14px;gap:12px}.collection span{font-size:24px;width:42px;line-height:42px;border-radius:15px;color:#986021;background:#fbebc9}.collection:nth-of-type(2) span{background:#e4e6fa;color:#534a85}.collection:nth-of-type(3) span{background:#d4eee2;color:#17664e}.collection b{margin-right:auto;font-weight:500}input[type=date]{max-width:100%}",
  "@media(max-width:355px){.filters button{padding:0 6px}.cal{padding:8px 4px}.legend{gap:4px}.ring{transform:scale(.85)}.score{padding:16px 10px}.full{font-size:14px}.cal .grid button{min-height:39px}}",
  ".task button.flag{flex:none;text-align:center}.task button.start{flex:none}.cal{padding-top:0;overflow:hidden}.cal>.row{margin:0 -8px 6px;padding:7px 12px;background:radial-gradient(circle at 79% 140%,#327369 0 18%,#27645f 18% 23%,#215a56 23% 28%,transparent 28%),linear-gradient(110deg,#0a393e,#23685e);color:white}.cal>.row button{color:white;background:#ffffff15}.cal>.row b{font-size:16px}.cal>.row b:before{content:'☾';color:#ffdc98;margin-right:8px;font-size:20px}.task.full span{font-weight:500}",
  "body,body.dark{--bg:#141718;--card:#1e2223;--ink:#f1f0eb;--soft:#abb1b0;--line:#33393a;--green:#ddbf8e;--mint:#292e2e;background:#0d1011;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif;font-variant-numeric:tabular-nums;color-scheme:dark}",
  "body:not(.dark){--bg:#f6f5f1;--card:#fff;--ink:#202423;--soft:#596260;--line:#deded8;--green:#805529;--mint:#ecebe6;background:#dfdfda;color-scheme:light}",
  "body[data-tone=jade]{--green:#87d4bd}body[data-tone=slate]{--green:#aebfe8}body:not(.dark)[data-tone=jade]{--green:#11634e}body:not(.dark)[data-tone=slate]{--green:#344f8b}",
  "main{padding-top:24px}h1{font-size:29px;letter-spacing:-.9px;font-weight:550}h2,.plan h2{font-weight:550;letter-spacing:-.4px;font-size:19px}header small:first-child{font-size:11px;letter-spacing:1.2px;text-transform:uppercase}header .icon{background:none;border:none;color:var(--soft)}.icon svg{stroke-width:1.45}.week{border-top:1px solid var(--line);padding-top:10px}.week button,.seg,.seg button,.filters button,.task .start,.tag,.dh,.primary,.secondary,select,input,.grid button,.cal .grid button{border-radius:8px}.selected,.add,.on,.card,.cal,.task,.vista,.ring{box-shadow:none}.week button{font-size:15px}.week .selected,.filters .selected{background:var(--mint);color:var(--green)}.week small{font-size:11px;text-transform:uppercase}.vista,.cal,.score,.card,.feature{border:1px solid var(--line);border-radius:15px;background:var(--card)}.vista{color:var(--ink)}.copy{height:138px;color:var(--soft);padding:17px 0 0 18px;font-size:12px}.copy strong{font:500 32px/1.9 inherit;font-family:inherit;font-size:30px;font-weight:500;line-height:1.95;color:var(--ink)}.copy span,.eta,.rail .next,.quote a,.quote button,.gold,.cal>.row b:before{color:var(--green)}.copy span{font-size:25px}.eta{font-size:13px}.rail{padding:8px 5px;border-top:1px solid var(--line)}.rail button,.rail .next{background:none;border-radius:0;font-weight:500}.rail small,.quote small,.score span{color:var(--soft)}.rail .next small{color:inherit}.rail .next{border-bottom:1px solid}.land{height:138px;width:49%;left:auto;right:0;color:var(--green);opacity:.88}.dark .land{filter:none}.pr.active i{border-color:var(--green);box-shadow:none}.pr b,.pr time{font-weight:500}.dh{background:none;color:var(--green);padding-left:8px}.dh span{display:none}.task,.task.full{border-radius:10px;border:1px solid var(--line)}.task .start{background:none;color:var(--green)}.task.full{margin:7px 0}.check i{border-width:1px}.task i{border-radius:5px}nav{background:var(--bg);border-top:1px solid var(--line);border-radius:0;box-shadow:none}.on{background:none}.on svg{stroke-width:1.8}nav svg{stroke-width:1.4}nav button{font-size:11px}.score{color:var(--ink)}.score button,.cal>.row,.cal>.row button{background:var(--mint);color:var(--ink)}.ring{background:conic-gradient(var(--green) var(--p),var(--line) 0)}.ring b{width:86px;height:86px;background:var(--card);font-weight:400}.cal>.row{background:var(--card);border-bottom:1px solid var(--line)}.cal>.row b{font-weight:500}.cal .icon{background:none}.feature{display:block;width:100%;text-align:left;padding:20px;background:linear-gradient(110deg,var(--card),var(--mint));overflow:hidden}.feature small:first-child{letter-spacing:2px;font-size:11px;color:var(--green)}.feature b{font-weight:500;font-size:20px}.feature [lang=ar],.reading [lang=ar]{font:36px/1.65 serif;text-align:center;color:var(--green);margin:8px 0}.reading [lang=ar]{font-size:29px}.tools{display:flex;gap:10px;margin:13px 0}.tools button{flex:1;display:flex;align-items:center;justify-content:center;gap:12px;border:1px solid var(--line);padding:12px;border-radius:10px}.tools svg{color:var(--green)}.item{width:100%;display:flex;align-items:center;gap:12px;text-align:left;color:inherit;text-decoration:none;border-bottom:1px solid var(--line);padding:14px 4px;min-height:62px}.item div{flex:1}.item span{font-size:22px;color:var(--green);max-width:43%}.item small{margin-top:3px}.reading{text-align:center;padding:16px 4px}.reading small{margin-top:13px}.dial{background:var(--card);border:1px solid var(--green);box-shadow:0 0 0 10px var(--mint);font-size:35px;width:205px;height:205px}.sub{margin-top:12px}dialog{border:1px solid var(--line);border-radius:18px 18px 0 0}dialog header{position:sticky;top:-22px;z-index:5;background:var(--bg)}#results{min-height:48vh;max-height:56vh;overflow:auto}#degree{font-size:36px;color:var(--green);font-weight:300}",
  "#rose{width:226px;height:226px;position:relative;margin:22px auto;border-radius:50%;background:radial-gradient(circle,var(--bg) 64%,transparent 64%),repeating-conic-gradient(var(--soft) 0deg 0.6deg,transparent .6deg 5deg);border:1px solid var(--line)}",
  "#rose b{position:absolute;font-size:13px;font-weight:400}#rose b:nth-of-type(1){left:48%;top:7%}#rose b:nth-of-type(2){top:46%;right:7%}#rose b:nth-of-type(3){bottom:7%;left:47%}#rose b:nth-of-type(4){top:46%;left:7%}#needle{position:absolute;inset:0;z-index:2}#needle:before{content:'';position:absolute;inset:19% 45%;background:linear-gradient(var(--green) 50%,var(--line) 50%);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}#needle:after{content:'';position:absolute;inset:47%;border-radius:100%;background:var(--ink);border:3px solid var(--bg)}",
  "body.compact .full{padding:3px}body.compact .pr{height:42px;min-height:42px}body.compact .copy,body.compact .land{height:105px}body.compact .copy{padding-top:9px}body.compact .copy strong{line-height:1.45}body.compact .week{margin-bottom:9px}body.compact .item{padding:9px 3px}body.hideweek .week{display:none}",
  "@media(max-width:360px){.copy strong{font-size:24px}.copy span{font-size:20px}.land{width:45%}.rail button{font-size:13px}.rail small{font-size:11px}header .icon{width:34px}.tools button{padding:9px 4px}}",
  "body:not(.dark){--bg:#f7f7f5;--card:#fff;--ink:#202329;--soft:#595f68;--line:#e8e9ec;--mint:#eef0f3;--green:#355a97;background:#e5e7ea}",
  "body.dark{--bg:#11141a;--card:#1b2029;--ink:#f1f3f7;--soft:#afb8ca;--line:#2c3341;--mint:#242c39;--green:#9bbdfc;background:#080b10}",
  "body[data-tone=sand]{--green:#94642b}body.dark[data-tone=sand]{--green:#efc48a}body.dark[data-tone=jade]{--green:#8bdcc0}",
  "main{padding:12px 16px 110px;box-shadow:none}button,a{-webkit-tap-highlight-color:transparent}",
  ".intro{margin:0 0 7px;gap:3px}.intro small{font-size:12px}.buttons{display:flex}.buttons button{width:35px;color:var(--ink)}.buttons svg{width:20px;stroke-width:1.55}.place{min-height:24px;font-weight:550;font-size:14px}.intro h1{font-size:26px}.mini{display:flex;align-items:center;justify-content:space-between;font-size:13px;margin-top:3px}.mini button{min-height:27px;color:var(--soft)}",
  ".orbit{display:block;width:min(77%,32dvh,305px);margin:0 auto 10px}.orbit svg{width:100%;height:auto;display:block;stroke:none;fill:inherit;overflow:visible}",
  ".facts,.schedule,.jump,nav{background:var(--card);border-radius:16px}.facts{display:grid;grid-template-columns:1fr 1.2fr 1fr;padding:13px 0;margin:0 0 10px}.facts div{padding-left:12px;color:var(--soft);font-size:clamp(11px,3.2vw,13px);white-space:nowrap}.facts div+div{border-left:1px solid var(--line)}.facts b{display:block;color:var(--ink);font-size:clamp(14px,4vw,17px);margin-top:3px;font-weight:600}",
  ".schedule{padding:5px}.entry{display:flex;align-items:center;border-radius:12px;padding-left:10px;gap:9px}.entry:before{content:'';width:5px;height:24px;border-radius:6px;background:var(--c)}.entry.coming{background:color-mix(in srgb,var(--c) 19%,var(--card));font-weight:600}.entry .mark{flex:1;display:grid;grid-template-columns:38% 1fr auto;align-items:center;text-align:left;min-height:clamp(42px,5.45dvh,50px);font-size:16px}.entry small{font-size:12px}.mark:disabled{opacity:1;cursor:default}.entry:has(.mark:disabled){padding-right:51px}.alarm{width:42px;color:var(--soft)}.alarm svg{width:18px;stroke-width:1.6}.alarm[aria-pressed=true] svg{fill:var(--green);stroke:var(--green)}.foot{margin:10px 4px;font-size:11px}.jump{display:flex;margin:15px 0}.jump button{flex:1;color:var(--green);font-size:14px;font-weight:550}.jump button+button{border-left:1px solid var(--line)}",
  "nav{bottom:9px;width:min(calc(100% - 26px),438px);border:1px solid var(--line);border-radius:21px;box-shadow:0 5px 26px #111c3312;padding:5px 3px calc(5px + env(safe-area-inset-bottom))}nav button{font-size:12px;color:var(--soft);border-radius:15px}nav button.on{background:var(--mint);color:var(--ink)}nav svg{height:19px}",
  ".task,.full,.cal,.score,.feature,.card,.tools button,.item,.seg,.primary,.secondary,.dial,select,input:not([type=checkbox]){border-color:transparent}.task,.task.full,.seg,.primary,.secondary,.tools button,.filters button,select,input:not([type=checkbox]){border-radius:14px}.card,.feature,.score,.cal{border-radius:18px}.feature,.tools button,.item,.cal>.row,.score,.card,.quote{background:var(--card)}.item{padding:16px;border-bottom:1px solid var(--line)}.tools+.item{border-radius:16px 16px 0 0}.item:last-of-type:not(button){border-radius:0 0 16px 16px}#results .item{padding:12px 8px}.full:before{content:'';height:28px;width:4px;border-radius:4px;background:var(--slot);margin-left:4px}.full.done:before{opacity:.35}.feature [lang=ar]{font-size:40px}.ring{background:conic-gradient(#7aa8ee 0 calc(var(--p)*.35),#e5b540 0 calc(var(--p)*.65),#df8954 0 var(--p),var(--mint) 0)}.ring b{width:78px;height:78px}.cal>.row{border:none}.cal>.row b:before{display:none}.cal .grid button{border-radius:13px}.cal .grid .selected{background:var(--green)}.dial{border:7px solid var(--mint);border-top-color:#7aa8ee;border-right-color:#df8954;box-shadow:none}.dark .primary,.dark .selected{color:var(--bg)}dialog{border-radius:24px 24px 0 0}.compact .orbit{width:195px}.compact .entry .mark,.compact .alarm{min-height:38px}#toast{position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--bg);width:max-content;max-width:90%;padding:12px 16px;border-radius:16px;font-size:14px;z-index:9}",
  "@media(max-width:355px){main{padding:10px 10px 108px}.entry{gap:6px;padding-left:7px}.entry .mark{font-size:14px}.entry small{font-size:11px}.entry:has(.mark:disabled){padding-right:48px}.facts div{padding-left:7px}.intro small{font-size:11px}.buttons button{width:31px}.jump button,nav button{font-size:11px}}",
  ".dark .week .selected{color:var(--green)}.dark .cal .grid .selected{color:var(--bg)}.dark .filters .selected{color:var(--green)}.compact .orbit{width:218px}.orbit svg text{font-family:inherit}",
  `html { -webkit-text-size-adjust:100% }
html:has(dialog[open]) { overflow:hidden }
body { margin:0; background:var(--bg); overflow-wrap:anywhere }
body.dark { color-scheme:dark }
main { width:min(100%,600px); padding:14px clamp(12px,4vw,24px) calc(112px + env(safe-area-inset-bottom)) }
main > *, .row > *, .intro > div:first-child, .task button, .item div { min-width:0 }
.intro .buttons { flex-shrink:0 }
.buttons button { width:clamp(34px,11vw,44px); min-height:44px }
nav { width:min(calc(100% - 20px),554px); gap:2px }
nav button { min-width:0; font-size:clamp(11px,3vw,14px) }
nav button, .filters button, .jump button, .seg button { min-height:44px }
.facts { grid-template-columns: minmax(0,1fr) minmax(0,1.22fr) minmax(0,1fr) }
.facts div { white-space:normal; padding:0 5px; text-align:center; text-wrap:balance }
.entry .mark { min-width:0; grid-template-columns: minmax(0,1fr) minmax(0,1fr) auto; gap:4px }
.orbit { width:min(86%,clamp(235px,34dvh,340px)) }
.compact .orbit { max-width:85% }
.filters, .legend, .marks { flex-wrap:wrap; height:auto }
.legend { min-height:46px }
.pr { height:auto }
.ring, .add, .check, .alarm { flex-shrink:0 }
.grid { grid-template-columns:repeat(7,minmax(0,1fr)) }
.grid button { min-width:0 }
.dial { max-width:88%; height:auto; aspect-ratio:1 }
dialog { --pad:clamp(14px,4vw,24px); padding:0 var(--pad) calc(var(--pad) + env(safe-area-inset-bottom));
  width:min(100%,540px); max-height:calc(100dvh - max(52px,9dvh)); margin:auto auto 0;
  overflow:auto; overscroll-behavior:contain; scroll-padding-top:75px }
dialog header { top:0; padding:12px 0 8px; margin:0 0 10px; border-bottom:1px solid var(--line) }
dialog header .icon { background:var(--card); font-size:22px; color:var(--ink) }
dialog input,dialog select { font-size:16px; max-width:100%; min-height:44px }
dialog input[type=checkbox] { min-height:auto; width:19px; height:19px; vertical-align:middle; accent-color:var(--green) }
dialog label:has(input) { display:flex; gap:9px; align-items:center; min-height:42px; margin:5px 0 }
#results { min-height:0; max-height:none; overflow:visible; margin-top:14px }
#results .item small { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
#results .item { gap:8px }
#results [lang=ar] { line-height:1.7 }
.reading { padding:4px 0 10px; font-size:17px; line-height:1.55 }
.reading [lang=ar] { font-size:clamp(25px,6.8vw,34px); line-height:1.95; margin:6px 0 18px }
.pronunciation { text-align:left; background:var(--mint); padding:16px; border-radius:18px;
  color:var(--ink); font-weight:500; font-size:clamp(18px,4.8vw,22px); line-height:1.55 }
.pronunciation small { color:var(--green); font-weight:650; margin:0 0 4px }
.reading small a { display:inline-block; padding:6px 0 }
@media(max-width:365px){
 .filters button { padding:0 5px }
 .intro h1 { font-size:23px }
 .pr { gap:5px }
 .tag { font-size:11px; padding:4px 5px }
 .entry .mark { font-size:14px }
 .entry small { font-size:11px }
 .score { padding:16px 10px }
 .task.full { padding:5px 2px }
 .tools button { gap:6px; padding:10px 4px }
 .card { padding:12px }
 .marks small { font-size:11px }
 .legend { padding:0; gap:4px }
 .reading .pronunciation { padding:13px }
}
@media(min-width:640px){
 dialog { margin:auto; border-radius:24px; max-height:min(86dvh,820px); box-shadow:0 18px 90px #09122533 }
 .grid button { min-height:52px }
}
@media(min-width:760px){
 main.home { width:min(100%,1100px); display:grid; grid-template-columns:1fr 1fr; gap:0 clamp(20px,4vw,52px); align-content:start }
 .home .intro { grid-column:1/-1; border-bottom:1px solid var(--line); padding-bottom:12px }
 .agenda .plan { margin-top:8px }
 .agenda .plan h2 { margin:0 }
 .agenda .line { margin-top:14px }
 .agenda .task { margin-bottom:10px }
}
@media(max-height:500px) and (orientation:landscape){
 main { padding-bottom:78px }
 nav button { display:flex; align-items:center; justify-content:center; gap:6px }
 nav svg { margin:0 }
 dialog { max-height:calc(100dvh - 48px) }
 dialog header { padding:4px 0 }
}
</style>`,
  "<main></main><aside role=\"status\" id=\"toast\" hidden></aside><nav></nav><dialog></dialog>",
  "<script>",
  "const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),tabs=['Намаз','Задачи','Календарь','Духовное','Фокус'],paths=['M3 10L12 3 21 10V21H15V14H9V21H3Z','M14 2H10M12 5A8 8 0 1 1 11.99 5M12 9V14L15 16','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M4 5H20V21H4ZM4 10H20M8 3V7M16 3V7','M12 8A4 4 0 1 1 11.99 8M12 3A9 9 0 1 1 11.99 3M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4']",
  "const icon=i=>'<svg viewBox=\"0 0 24 24\"><path d=\"'+paths[i]+'\"/></svg>', art='<svg viewBox=\"0 0 200 160\"><circle cx=\"128\" cy=\"55\" r=\"32\" fill=\"#f9d999\"/><path fill=\"#528679\" d=\"M0 160L80 79 98 94 152 44 200 88V160\"/><path fill=\"#366f61\" d=\"M0 160L68 114 124 135 200 74V160\"/><path fill=\"#133f39\" d=\"M0 160Q90 130 200 125V160M87 144V111H135V144M90 111Q86 96 111 84Q136 96 132 111M150 140V82H148V78H151V62L155 50 159 62V78H162V82H160V140\"/><path stroke=\"#ffda97\" d=\"M111 84V78M61 60h6m-3 -3v6M75 34h5m-2 -3v6\"/></svg>'",
  "const prayers=['Фаджр','Зухр','Аср','Магриб','Иша'],times=[],slots=['До Фаджра','Фаджр → Зухр','Зухр → Аср','Аср → Магриб','Магриб → Иша','После Иша','Точное время'],az=['Утренние','Вечерние','После намаза']",
  "let schedule=__SCHEDULE__",
  "const zonedNow=()=>new Date(Date.now()+schedule.offset*60000)",
  "function date(n=0,d){",
  " if(d)return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12)",
  " const local=zonedNow()",
  " return new Date(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate()+n,12)",
  "}",
  "const key=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-'),fmt=(d,o)=>d.toLocaleDateString('ru',o),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\"','&quot;')",
  "let day=date(),tab=0,month=new Date(day.getFullYear(),day.getMonth(),1,12),chosen=day,S={}",
  "S=__INITIAL_STATE__",
  "function send(type,value){",
  " const message=JSON.stringify({type,value})",
  " if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(message)",
  " else parent.postMessage(message,parent.location.origin)",
  "}",
  "document.addEventListener(\"click\",e=>{",
  " const link=e.target.closest(\"a[href]\")",
  " if(link){e.preventDefault();send(\"link\",link.href)}",
  "})",
  "let saved=''",
  "function persist(){",
  " const value=JSON.stringify(S)",
  " if(value!==saved){send('save',value);saved=value}",
  "}",
  "const data=d=>S.days[key(d)]??={p:[],a:[],t:[]},D=()=>data(day),hij=d=>fmt(date(S.offset,d),{calendar:'islamic-umalqura',day:'numeric',month:'long',year:'numeric'}),save=()=>{persist()}",
  "function go(i){tab=i;scrollTo(0,0);render()}",
  "function render(){save();document.body.className=(S.dark?'dark':'')+(S.compact?' compact':'')+(S.hide?' hideweek':'');document.body.dataset.tone=S.tone||'sand'",
  "main.classList.toggle('home',tab===0)",
  "$('nav').innerHTML=tabs.slice(0,4).map((t,i)=>'<button class=\"'+(i===(tab===4?1:tab)?'on':'')+'\" onclick=\"go('+i+')\">'+(i===1?'<svg viewBox=\"0 0 24 24\"><path d=\"M4 6l2 2 4-5M4 16l2 2 4-5M13 7H21M13 17H21\"/></svg>':icon([0,1,3,2][i]))+t+'</button>').join('')",
  "main.innerHTML=topbar()+[today,tasks,calendar,worship,()=>'<button class=\"link\" onclick=\"go(back)\">‹ Назад</button>'+focusPage()][tab]();tick()}",
  "function check(c,action,name){return '<button class=\"check\" aria-label=\"'+name+'\" aria-pressed=\"'+!!c+'\" onclick=\"'+action+'\"><i>'+(c?'✓':'')+'</i></button>'}",
  "const scene=`<svg class=\"land\" viewBox=\"0 0 360 178\" preserveAspectRatio=\"none\" aria-hidden=\"true\">",
  "<defs><linearGradient id=\"sky\" x2=\".32\" y2=\"1\"><stop stop-color=\"#347985\"/><stop offset=\".55\" stop-color=\"#e8b68c\"/><stop offset=\"1\" stop-color=\"#ffc575\"/></linearGradient><linearGradient id=\"shade\"><stop stop-color=\"#073c40\"/><stop offset=\".46\" stop-color=\"#114c50\" stop-opacity=\".81\"/><stop offset=\".85\" stop-color=\"#195758\" stop-opacity=\"0\"/></linearGradient>",
  "<radialGradient id=\"halo\"><stop stop-color=\"#ffe294\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#ffe294\" stop-opacity=\"0\"/></radialGradient>",
  "<g id=\"tower\"><path d=\"M-4 0V-65H-6L-8-70H-4V-89L0-107 4-89V-70H8L6-65H4V0Z\"/><path stroke=\"#f8c986\" d=\"M0-106V-115M-5-68H5M0-88V-79\"/></g>",
  "<g id=\"dome\"><path d=\"M-33 0V-24H-30Q-42-49 0-67Q42-49 30-24H33V0\"/><path d=\"M0-66V-76\" stroke=\"#ffd699\"/><path fill=\"#ffda9a\" d=\"M-2-75Q-5-80 1-81Q-3-77 3-76Q1-73-2-75\"/><path fill=\"none\" stroke=\"#ffcf88\" stroke-width=\"2\" d=\"M-20-7V-16M-10-7V-16M0-7V-16M10-7V-16M20-7V-16\"/></g></defs>",
  "<rect width=\"360\" height=\"178\" fill=\"url(#sky)\" class=\"sky\"/>",
  "<circle cx=\"257\" cy=\"75\" r=\"88\" fill=\"url(#halo)\" class=\"glow\"/><circle cx=\"257\" cy=\"75\" r=\"31\" fill=\"#fff2bd\"/>",
  "<path fill=\"#a18477\" d=\"M0 128L190 91L216 108L240 91L256 102L315 65L331 76L360 55V178H0Z\"/>",
  "<path fill=\"#647675\" d=\"M0 110L160 95L194 115L226 104L240 115L292 90L320 102L360 77V178H0Z\"/>",
  "<path fill=\"#385f61\" d=\"M0 163Q117 87 208 130T360 90V178H0Z\"/>",
  "<rect width=\"360\" height=\"178\" fill=\"url(#shade)\"/>",
  "<g fill=\"#103e43\"><use href=\"#tower\" transform=\"translate(243 152) scale(.68)\"/><use href=\"#tower\" transform=\"translate(330 151) scale(1.09)\"/><use href=\"#dome\" transform=\"translate(291 148) scale(1.1)\"/><use href=\"#dome\" transform=\"translate(253 149) scale(.54)\"/><use href=\"#dome\" transform=\"translate(329 148) scale(.51)\"/></g>",
  "<path stroke=\"#214b4e\" fill=\"none\" stroke-width=\"1.5\" d=\"M196 58q6-2 10 4q1-6 8-7M215 45q5 0 7 4q2-6 7-5M192 37q3 0 5 3q2-4 5-4\"/>",
  "<path fill=\"#0a393e\" d=\"M0 158Q70 145 155 156T290 142L360 129V178H0Z\"/>",
  "<path stroke=\"#ffe8bc\" d=\"M173 22v8m-4-4h8M290 22v6m-3-3h6M348 42v5m-2-2h4\"/></svg>`",
  "let expanded=true",
  "function showDay(n){chosen=date(n);month=new Date(chosen.getFullYear(),chosen.getMonth(),1,12);go(2)}",
  "function week(){return '<div class=\"week\">'+Array.from({length:7},(_,i)=>{let n=i-(day.getDay()+6)%7,d=date(n);return `<button class=\"${n?'':'selected'}\" onclick=\"showDay(${n})\"><small>${fmt(d,{weekday:'short'})}</small>${d.getDate()}</button>`}).join('')+'</div>'}",
  "function today(){",
  "let d=D(),total=d.t.length,complete=d.t.filter(t=>t.c).length",
  "let group=j=>d.t.map((t,k)=>({...t,k})).filter(t=>(t.s===6?times.filter(v=>v<=t.time).length:t.s)===j).sort((a,b)=>(a.time||'').localeCompare(b.time||'')).map(t=>`<div class=\"task ${t.c?'done':''}\">${check(t.c,'D().t['+t.k+'].c=!D().t['+t.k+'].c;render()','Выполнение задачи')}<button onclick=\"edit(${t.k})\"><span>${esc(t.n)}</span><small>${t.time||slots[j]}</small></button><button class=\"start\" aria-label=\"Фокус\" onclick=\"focusTask(${t.k})\">${icon(1)}</button></div>`).join('')",
  "let prayer=i=>`<div class=\"pr ${d.p[i]?'done ':''}${i===state().next?'active':''}\">${check(d.p[i],'D().p['+i+']=!D().p['+i+'];render()',prayers[i])}<b>${prayers[i]}</b>${i===state().next?'<span class=\"tag\">Следующий</span>':''}<time>${times[i]}</time></div>`",
  "let dh=i=>`<button class=\"dh\" onclick=\"count(${i})\"><span>${i?'☾':'☼'}</span>${az[i]} азкары <small>${d.a[i]||0}/100　›</small></button>`",
  "let early=expanded",
  "return '<div class=\"overview\">'+block()+'</div>'+ `<section class=\"agenda\"><div class=\"row plan\"><h2>План дня</h2><span class=\"meter\" style=\"--pct:${total?complete/total*100:0}%\"></span><small>${complete} из ${total}</small><button class=\"add\" aria-label=\"Добавить задачу\" onclick=\"edit()\">+</button></div>",
  "<div class=\"line\"><button class=\"fold\" onclick=\"expanded=!expanded;render()\">${!events.length?'Утро':early?'Утро　·　Восход '+clockText(events[1]):'Утро　·　Фаджр '+times[0]} <span>${early?'⌃':'⌄'}</span></button><div id=\"early\" ${early?'':'hidden'}>${group(0)+prayer(0)+group(1)}</div>${dh(0)+prayer(1)+group(2)+prayer(2)+group(3)+prayer(3)+dh(1)+group(4)+prayer(4)+group(5)}</div><button class=\"secondary\" onclick=\"edit()\">＋ Добавить дело</button><p class=\"sub center\">Напоминания работают только при открытом приложении.</p></section>`",
  "}",
  "function sheet(title,html){dlg.innerHTML='<header><b id=\"sheetTitle\">'+title+'</b><button aria-label=\"Закрыть\" class=\"icon\" onclick=\"dlg.close()\">×</button></header>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}",
  "dlg.setAttribute('aria-labelledby','sheetTitle')",
  "function outside(e){",
  " const r=dlg.getBoundingClientRect()",
  " return e.target===dlg && (e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)",
  "}",
  "let backdropPress=false",
  "dlg.addEventListener('pointerdown',e=>{backdropPress=outside(e)})",
  "dlg.addEventListener('pointercancel',()=>{backdropPress=false})",
  "dlg.addEventListener('click',e=>{",
  " const dismiss=backdropPress&&outside(e)",
  " backdropPress=false",
  " if(!dismiss)return",
  " e.preventDefault()",
  " dlg.close()",
  " // Allow one tap on a visible tab, never activate a task behind the sheet.",
  " const tabButton=[...document.querySelectorAll('nav button')].find(button=>{",
  "   const r=button.getBoundingClientRect()",
  "   return e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom",
  " })",
  " if(tabButton)tabButton.click()",
  "})",
  "function closeSheet(){dlg.close();render()}",
  "function applySettings(gps){",
  " S.city=$('#city').value",
  " S.offset=+$('#off').value",
  " S.dark=$('#night').checked",
  " S.tone=$('#tone').value",
  " S.compact=$('#compact').checked",
  " S.hide=$('#hide').checked",
  " S.hanafi=$('#hanafi').checked",
  " S.ready=true",
  " if(gps)send('gps')",
  " else if($('#city').dataset.changed)send('city')",
  " closeSheet()",
  "}",
  "function settings(first=false){sheet(first?'Добро пожаловать':'Barakah Day · Настройки','<button class=\"primary\" onclick=\"applySettings(true)\">Расписание по GPS</button><label><input type=\"checkbox\" id=\"hanafi\" '+(S.hanafi?'checked':'')+'> Ханафитский Аср</label><label>Цвет акцента</label><select id=\"tone\"><option value=\"blue\">Синий</option><option value=\"sand\">Бронза</option><option value=\"jade\">Нефрит</option><option value=\"slate\">Сталь</option></select><label><input type=\"checkbox\" id=\"compact\" '+(S.compact?'checked':'')+'> Компактный вид</label><label><input type=\"checkbox\" id=\"hide\" '+(S.hide?'checked':'')+'> Скрыть неделю на главной</label><label>Город для расчёта</label><select id=\"city\" onchange=\"this.dataset.changed=1\">'+Object.keys(cityMap).map(c=>'<option '+(S.city===c?'selected':'')+'>'+c+'</option>').join('')+'</select><button class=\"secondary\" onclick=\"document.getElementById(&quot;city&quot;).dataset.changed=1;applySettings(false)\">Использовать город</button><small>Расчёт MWL по центру города. GPS использует часовой пояс телефона до перезапуска.</small><label>Поправка Хиджры · дней</label><select id=\"off\">'+[-2,-1,0,1,2].map(v=>'<option '+(v===S.offset?'selected':'')+'>'+v+'</option>').join('')+'</select><label><input type=\"checkbox\" id=\"night\" '+(S.dark?'checked':'')+'> Тёмная тема</label><button class=\"primary\" onclick=\"applySettings(false)\">'+(first?'Открыть мой день':'Готово')+'</button>'+(first?'':'<button class=\"secondary\" onclick=\"settings(true)\">Первый запуск</button>'));$('#tone').value=S.tone||'sand'}",
  "function focusPage(){return (S.focusName?'<div class=\"card row\" style=\"overflow-wrap:anywhere\"><b>'+esc(S.focusName)+'</b><button class=\"icon\" onclick=\"delete S.focusName;render()\">×</button></div>':'')+ '<p class=\"sub\">Выбери продолжительность занятия</p><div class=\"row\">'+[25,45,60].map(n=>'<button '+(S.end?'disabled':'')+' class=\"'+(S.min===n?'primary':'secondary')+'\" style=\"margin-top:14px\" onclick=\"S.min='+n+';S.left=0;render()\">'+n+' мин</button>').join('')+'</div><div class=\"dial\"><div id=\"clock\"></div><small>'+(S.end?'Время для работы':S.left?'Пауза':'Фокус')+'</small></div><button class=\"primary\" onclick=\"toggleTimer()\">'+(S.end?'Пауза':S.left?'Продолжить':'Начать')+'</button><button class=\"secondary\" onclick=\"S.end=S.left=0;render()\">Сбросить</button><div class=\"card\">Спокойная сессия<small>Для тишины включи «Не беспокоить» в Пункте управления iPhone. Таймер не ограничивает другие приложения.</small></div>'}",
  "function toggleTimer(){if(S.end){S.left=Math.max(0,S.end-Date.now());S.end=0}else S.end=Date.now()+(S.left||S.min*60000);render()}",
  "function tick(){if(key(day)!==key(date())){day=date();if(schedule.day!==key(day))setTimes([]);chosen=day;month=new Date(day.getFullYear(),day.getMonth(),1,12);closeSheet();return}",
  "if(S.end&&S.end<=Date.now()){S.end=S.left=0;render();if(!dlg.open)sheet('Сессия завершена','Время сделать перерыв.');return}",
  "if($('#clock')){let n=Math.ceil((S.end?S.end-Date.now():S.left||S.min*60000)/1000);$('#clock').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}}",
  "function spirit(){return '<h2>Азкары</h2>'+az.map((a,i)=>'<button class=\"card wide\" onclick=\"count('+i+')\"><div class=\"row\">'+a+'<small>'+(D().a[i]||0)+' / 3　›</small></div><progress max=\"3\" value=\"'+(D().a[i]||0)+'\"></progress></button>').join('')+'<h2>Хадис дня</h2><div class=\"card quote\"><p style=\"font:21px/1.5 Georgia\">Аллаху особенно любимы дела, которые совершают постоянно, даже если они малы.</p><small>Пересказ фрагмента · <a href=\"https://sunnah.com/bukhari/81/53\" target=\"_blank\">Аль-Бухари, 6464</a></small><button class=\"link\" onclick=\"S.fav=!S.fav;render()\">'+(S.fav?'★ В избранном':'☆ Сохранить')+'</button></div>'}",
  "let mode=0,filter=0,source=day,back=1",
  "const list=d=>S.days[key(d)]?.t||[],iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),short=d=>fmt(d,{day:'numeric',month:'long'}),same=(a,b)=>key(a)===key(b)",
  "function pick(d){chosen=d;month=new Date(d.getFullYear(),d.getMonth(),1,12)}",
  "function edit(k=-1,n=0){",
  " source=date(n);let t=list(source)[k]||{n:'',s:2}",
  " sheet(k<0?'Новая задача':'Изменить задачу',`<form onsubmit=\"commit(event,${k})\"><input id=\"name\" required maxlength=\"120\" placeholder=\"Что нужно сделать?\" value=\"${esc(t.n)}\"><label>Дата</label><input type=\"date\" id=\"when\" required value=\"${iso(source)}\"><label>Время или промежуток</label><select id=\"slot\" onchange=\"document.getElementById('at').hidden=this.value!=6\">${slots.map((s,i)=>`<option value=\"${i}\" ${t.s===i?'selected':''}>${s}</option>`).join('')}</select><input type=\"time\" id=\"at\" value=\"${t.time||'14:30'}\" ${t.s===6?'':'hidden'}><label><input type=\"checkbox\" id=\"star\" ${t.star?'checked':''}> Важная задача</label><button class=\"primary\">Сохранить</button></form>`+(k<0?'':`<button class=\"secondary\" onclick=\"document.getElementById('when').value='${iso(date(1))}';document.querySelector('form').requestSubmit()\">На завтра</button><button class=\"wide\" style=\"color:#b34c37;text-align:center\" onclick=\"if(confirm('Удалить задачу?')){data(source).t.splice(${k},1);closeSheet()}\">Удалить</button>`));$('#name').focus()",
  "}",
  "const diff=d=>Math.round((d-day)/86400000)",
  "function commit(e,k){e.preventDefault();let n=$('#name').value.trim(),s=+$('#slot').value,time=s===6?$('#at').value:'',target=new Date($('#when').value+'T12:00:00')",
  "if(!n||s===6&&!time||isNaN(target))return",
  "let task={n,s,time,star:$('#star').checked,c:!!list(source)[k]?.c}",
  "if(k>=0&&same(source,target))data(source).t[k]=task",
  "else{if(k>=0)data(source).t.splice(k,1);data(target).t.push(task)}",
  "if(s<2||s===6&&time<times[1])expanded=true",
  "pick(target);filter=0;closeSheet()",
  "if(tab===0&&!same(day,target)||tab===1&&(diff(target)<0||diff(target)>6))go(2)",
  "else if(tab===1){range=diff(target)>1?2:diff(target);render()}",
  "}",
  "let range=0",
  "function seg(items,v,field){return '<div class=\"seg\">'+items.map((a,i)=>`<button class=\"${v===i?'sel':''}\" onclick=\"${field}=${i};render()\">${a}</button>`).join('')+'</div>'}",
  "function rows(d,all=false){let n=diff(d),arr=list(d).map((t,k)=>({...t,k})).filter(t=>all||!filter||(filter===1?!t.c:filter===2?t.star:t.c)),sort=t=>t.time||(['00:00',...times][t.s])",
  "return arr.sort((a,b)=>+!!a.c-+!!b.c||sort(a).localeCompare(sort(b))).map(t=>`<div style=\"--slot:${colors[t.s===6?events.filter(e=>e<=Number(t.time.slice(0,2))*60+Number(t.time.slice(-2))).length-1:([5,0,2,3,4,5][t.s])]||colors[5]}\" class=\"task full ${t.c?'done':''}\">${check(t.c,'data(date('+n+')).t['+t.k+'].c=!data(date('+n+')).t['+t.k+'].c;render()','Выполнение задачи')}<button onclick=\"edit(${t.k},${n})\"><span>${esc(t.n)}</span><small>${t.time||slots[t.s]}</small></button><button class=\"flag ${t.star?'gold':''}\" aria-label=\"Важная задача\" onclick=\"data(date(${n})).t[${t.k}].star=${!t.star};render()\">${t.star?'★':'☆'}</button><button class=\"start\" aria-label=\"Фокус\" onclick=\"focusTask(${t.k},${n})\">${icon(1)}</button></div>`).join('')}",
  "function tasks(){",
  "let dates=range===2?Array.from({length:7},(_,i)=>date(i)):[date(range)],arr=dates.flatMap(list),c=arr.filter(t=>t.c).length,p=arr.length?Math.round(c/arr.length*100):0",
  "return seg(['Сегодня','Завтра','7 дней'],range,'range')+`<section class=\"score\"><div><span>${['Сегодня','Завтра','На 7 дней'][range]}</span><h2>${c} из ${arr.length} выполнено</h2><button onclick=\"focusTask(-1)\">${icon(1)} ${S.end||S.left?'К таймеру':'Фокус · '+S.min+' мин'}</button></div><div class=\"ring\" style=\"--p:${p}%\"><b>${p}%</b></div></section><div class=\"row\"><h2>Мои задачи</h2><button class=\"add\" onclick=\"edit(-1,${range===1?1:0})\">+</button></div><div class=\"filters\">${['Все','В работе','Важные','Готово'].map((s,i)=>`<button class=\"${filter===i?'selected':''}\" onclick=\"filter=${i};render()\">${s}</button>`).join('')}</div>`+(dates.map(d=>{let r=rows(d);return r&&((range===2?`<button class=\"link\" onclick=\"showDay(${diff(d)})\">${short(d)} ›</button>`:'')+r)}).join('')||'<div class=\"card center\">Здесь пока нет задач</div>')+`<button class=\"secondary\" onclick=\"edit(-1,${range===1?1:0})\">＋ Добавить задачу</button>`",
  "}",
  "function focusTask(k,n=0){back=tab;if(k>=0&&!S.end&&!S.left)S.focusName=list(date(n))[k].n;go(4)}",
  "const hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'})",
  "function hd(d){return +hf.formatToParts(date(S.offset,d)).find(x=>x.type==='day').value}",
  "const num=d=>mode?hd(d):d.getDate(),first=d=>date(1-num(d),d)",
  "function span(d){let x=27;while(num(date(x,d))!==1&&x<32)x++;return x}",
  "function shift(n){let f=first(chosen);pick(n<0?first(date(-1,f)):date(span(f),f));render()}",
  "function calendar(){",
  "let f=first(chosen),len=span(f),o=S.days[key(chosen)],h=mode?fmt(date(S.offset,f),{calendar:'islamic-umalqura',month:'long',year:'numeric'}):fmt(f,{month:'long',year:'numeric'})",
  "return seg(['Обычный','Хиджра'],mode,'mode')+`<section class=\"cal\"><div class=\"row\"><button class=\"icon\" onclick=\"shift(-1)\">‹</button><b>${h}</b><button class=\"icon\" onclick=\"shift(1)\">›</button></div><div class=\"grid\">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(v=>'<small>'+v+'</small>').join('')}${'<div></div>'.repeat((f.getDay()+6)%7)}${Array.from({length:len},(_,i)=>{let d=date(i,f),a=list(d),m=S.days[key(d)]?.p.some(Boolean);return `<button class=\"${same(d,chosen)?'selected':''} ${same(d,day)?'now':''}\" onclick=\"pick(date(${diff(d)}));render()\">${num(d)}<div class=\"dots\">${a.length?'<i class=\"'+(a.every(t=>t.c)?'fin':'')+'\"></i>':''}${m?'<i class=\"prayed\"></i>':''}</div></button>`}).join('')}</div><div class=\"legend\"><i></i>Дела <i class=\"fin\"></i>Готово <i class=\"prayed\"></i>Намаз<button class=\"link\" onclick=\"pick(day);render()\">Сегодня</button></div></section>",
  "<div class=\"row\"><div><h2 style=\"margin-bottom:1px\">${short(chosen)}</h2><small>${hij(chosen)}</small></div><button class=\"add\" onclick=\"edit(-1,${diff(chosen)})\">+</button></div>${rows(chosen,true)||'<button class=\"secondary\" onclick=\"edit(-1,'+diff(chosen)+')\">＋ Запланировать дело</button>'}",
  "${chosen<=day&&o?`<div class=\"card\"><b>Отметки дня</b><div class=\"marks\">${prayers.map((p,i)=>`<small>${o.p[i]?'✓':'○'}<br>${p}</small>`).join('')}</div>${az.map((v,i)=>'<small>'+v+' азкары · '+(o.a[i]||0)+'/'+(i===2?3:100)+'</small>').join('')}</div>`:''}`",
  "}",
  "function beads(){dlg.close();send(\"tasbih\")}",
  "const names=[[\"الرحمن\", \"Ар-Рахман\", \"Всемилостивый\"], [\"الرحيم\", \"Ар-Рахим\", \"Милосердный\"], [\"الملك\", \"Аль-Малик\", \"Владыка\"], [\"القدوس\", \"Аль-Куддус\", \"Пресвятой\"], [\"السلام\", \"Ас-Салям\", \"Источник мира\"], [\"المؤمن\", \"Аль-Мумин\", \"Дарующий безопасность\"], [\"المهيمن\", \"Аль-Мухаймин\", \"Оберегающий\"], [\"العزيز\", \"Аль-Азиз\", \"Могущественный\"], [\"الجبار\", \"Аль-Джаббар\", \"Всевластный\"], [\"المتكبر\", \"Аль-Мутакаббир\", \"Обладающий величием\"], [\"الخالق\", \"Аль-Халик\", \"Творец\"], [\"البارئ\", \"Аль-Бари\", \"Создатель\"], [\"المصور\", \"Аль-Мусаввир\", \"Придающий облик\"], [\"الغفار\", \"Аль-Гаффар\", \"Многократно прощающий\"], [\"القهار\", \"Аль-Каххар\", \"Всепокоряющий\"], [\"الوهاب\", \"Аль-Ваххаб\", \"Дарующий\"], [\"الرزاق\", \"Ар-Раззак\", \"Наделяющий уделом\"], [\"الفتاح\", \"Аль-Фаттах\", \"Открывающий\"], [\"العليم\", \"Аль-Алим\", \"Всезнающий\"], [\"القابض\", \"Аль-Кабид\", \"Удерживающий\"], [\"الباسط\", \"Аль-Басит\", \"Расширяющий\"], [\"الخافض\", \"Аль-Хафид\", \"Понижающий\"], [\"الرافع\", \"Ар-Рафи\", \"Возвышающий\"], [\"المعز\", \"Аль-Муизз\", \"Дарующий честь\"], [\"المذل\", \"Аль-Музилль\", \"Лишающий чести\"], [\"السميع\", \"Ас-Сами\", \"Всеслышащий\"], [\"البصير\", \"Аль-Басир\", \"Всевидящий\"], [\"الحكم\", \"Аль-Хакам\", \"Судья\"], [\"العدل\", \"Аль-Адль\", \"Справедливый\"], [\"اللطيف\", \"Аль-Латыф\", \"Проницательный, добрый\"], [\"الخبير\", \"Аль-Хабир\", \"Всеведущий\"], [\"الحليم\", \"Аль-Халим\", \"Сдержанный\"], [\"العظيم\", \"Аль-Азым\", \"Великий\"], [\"الغفور\", \"Аль-Гафур\", \"Всепрощающий\"], [\"الشكور\", \"Аш-Шакур\", \"Воздающий за благодарность\"], [\"العلي\", \"Аль-Алий\", \"Всевышний\"], [\"الكبير\", \"Аль-Кабир\", \"Величайший\"], [\"الحفيظ\", \"Аль-Хафиз\", \"Хранитель\"], [\"المقيت\", \"Аль-Мукит\", \"Дающий пропитание\"], [\"الحسيب\", \"Аль-Хасиб\", \"Ведущий счёт\"], [\"الجليل\", \"Аль-Джалиль\", \"Величественный\"], [\"الكريم\", \"Аль-Карим\", \"Щедрый\"], [\"الرقيب\", \"Ар-Ракиб\", \"Наблюдающий\"], [\"المجيب\", \"Аль-Муджиб\", \"Отвечающий на мольбы\"], [\"الواسع\", \"Аль-Васи\", \"Всеобъемлющий\"], [\"الحكيم\", \"Аль-Хаким\", \"Мудрый\"], [\"الودود\", \"Аль-Вадуд\", \"Любящий\"], [\"المجيد\", \"Аль-Маджид\", \"Преславный\"], [\"الباعث\", \"Аль-Баис\", \"Воскрешающий\"], [\"الشهيد\", \"Аш-Шахид\", \"Свидетель\"], [\"الحق\", \"Аль-Хакк\", \"Истинный\"], [\"الوكيل\", \"Аль-Вакиль\", \"Попечитель\"], [\"القوي\", \"Аль-Кавий\", \"Всесильный\"], [\"المتين\", \"Аль-Матин\", \"Несокрушимый\"], [\"الولي\", \"Аль-Валий\", \"Покровитель\"], [\"الحميد\", \"Аль-Хамид\", \"Достойный хвалы\"], [\"المحصي\", \"Аль-Мухси\", \"Всё исчисляющий\"], [\"المبدئ\", \"Аль-Мубди\", \"Начинающий творение\"], [\"المعيد\", \"Аль-Муид\", \"Возвращающий\"], [\"المحيي\", \"Аль-Мухйи\", \"Дарующий жизнь\"], [\"المميت\", \"Аль-Мумит\", \"Умерщвляющий\"], [\"الحي\", \"Аль-Хайй\", \"Вечно живой\"], [\"القيوم\", \"Аль-Кайюм\", \"Поддерживающий существование всего\"], [\"الواجد\", \"Аль-Ваджид\", \"Находящий\"], [\"الماجد\", \"Аль-Мааджид\", \"Благородный\"], [\"الواحد\", \"Аль-Вахид\", \"Единый\"], [\"الأحد\", \"Аль-Ахад\", \"Единственный\"], [\"الصمد\", \"Ас-Самад\", \"Тот, в Ком все нуждаются\"], [\"القادر\", \"Аль-Кадир\", \"Всемогущий\"], [\"المقتدر\", \"Аль-Муктадир\", \"Обладающий полной властью\"], [\"المقدم\", \"Аль-Мукаддим\", \"Выдвигающий вперёд\"], [\"المؤخر\", \"Аль-Муаххир\", \"Отодвигающий\"], [\"الأول\", \"Аль-Авваль\", \"Первый\"], [\"الآخر\", \"Аль-Ахир\", \"Последний\"], [\"الظاهر\", \"Аз-Захир\", \"Явный\"], [\"الباطن\", \"Аль-Батын\", \"Сокровенный\"], [\"الوالي\", \"Аль-Ваали\", \"Правящий\"], [\"المتعالي\", \"Аль-Мутаали\", \"Превознесённый\"], [\"البر\", \"Аль-Барр\", \"Благодетельный\"], [\"التواب\", \"Ат-Тавваб\", \"Принимающий покаяние\"], [\"المنتقم\", \"Аль-Мунтаким\", \"Воздающий за зло\"], [\"العفو\", \"Аль-Афувв\", \"Стирающий грехи\"], [\"الرؤوف\", \"Ар-Рауф\", \"Сострадательный\"], [\"مالك الملك\", \"Малик аль-Мульк\", \"Владыка царства\"], [\"ذو الجلال والإكرام\", \"Зуль-Джаляли валь-Икрам\", \"Обладатель величия и щедрости\"], [\"المقسط\", \"Аль-Муксит\", \"Беспристрастный\"], [\"الجامع\", \"Аль-Джами\", \"Собирающий\"], [\"الغني\", \"Аль-Ганий\", \"Самодостаточный\"], [\"المغني\", \"Аль-Мугни\", \"Обогащающий\"], [\"المانع\", \"Аль-Мани\", \"Удерживающий\"], [\"الضار\", \"Ад-Дарр\", \"Властный причинить вред\"], [\"النافع\", \"Ан-Нафи\", \"Приносящий пользу\"], [\"النور\", \"Ан-Нур\", \"Свет\"], [\"الهادي\", \"Аль-Хади\", \"Ведущий прямым путём\"], [\"البديع\", \"Аль-Бади\", \"Создающий без образца\"], [\"الباقي\", \"Аль-Баки\", \"Вечный\"], [\"الوارث\", \"Аль-Варис\", \"Наследующий всё\"], [\"الرشيد\", \"Ар-Рашид\", \"Наставляющий\"], [\"الصبور\", \"Ас-Сабур\", \"Терпеливый\"]],duas=[",
  "['О знании','رَبِّ زِدْنِي عِلْمًا','Господи, умножь мои знания.','20:114','Рабби зидни ‘ильма.'],",
  "['Перед трудным делом','رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي','Господи, раскрой мою грудь и облегчи мне моё дело.','20:25-26','Раббишрах ли садри. Ва яссир ли амри.'],",
  "['О родителях','رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا','Господи, помилуй их обоих, как они растили меня в детстве.','17:24','Раббирхамхума кама раббаяни сагыра.'],",
  "['О благе','رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ','Господь наш, даруй нам благо в этом мире и в мире вечном и защити нас от мук Огня.','2:201','Раббана атина фид-дунья хасанатан ва филь-ахирати хасанатан ва кына ‘азабан-нар.'],",
  "['О прощении','رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ','Господь наш, мы поступили несправедливо к себе. Если Ты не простишь и не помилуешь нас, мы понесём убыток.','7:23','Раббана залямна анфусана ва ин лям тагфир ляна ва тархамна лянакуннанна миналь-хасирин.'],",
  "['О стойкости','رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ','Господь наш, не дай нашим сердцам уклониться после Твоего наставления. Даруй нам милость от Себя. Ты — Дарующий.','3:8','Раббана ля тузиг кулюбана ба‘да из хадайтана ва хаб ляна мин лядунка рахматан. Иннака анталь-Ваххаб.']]",
  "const compassIcon='<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M17 6l-3 8-7 4 3-8Z\"/></svg>'",
  "S.books??={}",
  "function star(id){S.books[id]=!S.books[id];save();$('#mark').textContent=S.books[id]?'В избранном ✓':'В избранное';if($('#results'))results();render()}",
  "function pronunciation(value){",
  " return '<div class=\"pronunciation\"><small>Как читать</small><div lang=\"ru\">'+esc(value)+'</div></div>'",
  "}",
  "function detail(i,isName=true){",
  "let group=isName?names:duas,id=(isName?'n':'d')+i,[a,b,c,r,reading]=group[i]",
  "sheet(isName?'Имя '+(i+1)+' / 99':a,`<div class=\"reading\"><div lang=\"ar\" dir=\"rtl\">${isName?a:b}</div>${pronunciation(isName?b:reading)}<small>Смысл</small><p>${c}</p><small>${isName?'Краткий смысл · <a target=\"_blank\" href=\"https://www.islamic-relief.org.uk/resources/knowledge-base/99-names-of-allah/\">Перечень имён ›</a>':'Передача смысла · <a target=\"_blank\" href=\"https://quran.com/'+r.replace(':','/')+'\">Коран '+r+' ›</a>'}</small></div><button id=\"mark\" class=\"secondary\" onclick=\"star('${id}')\">${S.books[id]?'В избранном ✓':'В избранное'}</button><div class=\"row\"><button onclick=\"detail(${(i+group.length-1)%group.length},${isName})\">‹ Назад</button><button class=\"link\" onclick=\"library(${isName},true)\">Список</button><button onclick=\"detail(${(i+1)%group.length},${isName})\">Далее ›</button></div>`)",
  "}",
  "let nameMode=true,only=false,term=''",
  "function library(n,keep=false){if(!keep){term='';only=false}nameMode=n;sheet(n?'99 имён Аллаха':'Дуа из Корана',`<input type=\"search\" id=\"find\" aria-label=\"Поиск\" placeholder=\"Название или произношение\" value=\"${esc(term)}\" oninput=\"term=this.value;results()\"><label><input type=\"checkbox\" ${only?'checked':''} onchange=\"only=this.checked;results()\"> Только избранное</label><p class=\"sub\">Транскрипция приблизительная. Она помогает читать, но не передаёт все звуки арабского языка.</p><div id=\"results\"></div>`);results()}",
  "function results(){let norm=s=>s.toLowerCase().replace(/[^а-яёa-z0-9\\u0621-\\u064a]/g,'');$('#results').innerHTML=(nameMode?names:duas).map(([a,b,c,,reading],i)=>{let fav=S.books[(nameMode?'n':'d')+i];return (only&&!fav)||!norm([i+1,a,b,c,reading].join(' ')).includes(norm(term))?'':`<button class=\"item\" onclick=\"detail(${i},${nameMode})\"><small>${fav?'★':String(i+1).padStart(2,'0')}</small><div>${nameMode?b:a}<small>${nameMode?c:reading}</small></div>${nameMode?'<span lang=\"ar\" dir=\"rtl\">'+a+'</span>':'›'}</button>`}).join('')||'<small>Нет совпадений</small>'}",
  "const cityMap=__CITY_MAP__",
  "function bearing(a,b){const r=Math.PI/180,l=(39.8262-b)*r,t=21.4225*r,p=a*r;return (Math.atan2(Math.sin(l)*Math.cos(t),Math.cos(p)*Math.sin(t)-Math.sin(p)*Math.cos(t)*Math.cos(l))/r+360)%360}",
  "let angle=0,live=false,delay,geoId=0",
  "function stop(){clearTimeout(delay);geoId++;live=false;for(let event of ['deviceorientationabsolute','deviceorientation'])window.removeEventListener(event,heading)}",
  "dlg.addEventListener('close',stop)",
  "function locate(a,b,title){angle=bearing(a,b);$('#where').textContent=title;$('#degree').textContent=angle.toFixed(1)+'°';$('#needle').style.transform='rotate('+angle+'deg)'}",
  "function gps(){let token=++geoId;$('#where').textContent='Определяем координаты…';let fail=()=>{if(token===geoId&&$('#where'))locate(...cityMap[$('#qc').value],'GPS недоступен · '+$('#qc').value)};if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(p=>{if(token===geoId&&$('#where'))locate(p.coords.latitude,p.coords.longitude,'По GPS · ±'+Math.round(p.coords.accuracy)+' м')},fail,{timeout:9000,enableHighAccuracy:true})}",
  "function heading(e){if(!$('#rose')||!live)return;let h=Number.isFinite(e.webkitCompassHeading)?e.webkitCompassHeading:e.absolute&&Number.isFinite(e.alpha)?360-e.alpha:null;if(h===null||h<0)return",
  "clearTimeout(delay);h=(h+(screen.orientation?.angle??window.orientation??0)+360)%360;$('#rose').style.transform='rotate('+(-h)+'deg)';let delta=((angle-h+540)%360)-180;$('#sense').textContent=Math.abs(delta)<4?'Примерно в сторону Киблы':(delta>0?'Вправо на ':'Влево на ')+Math.round(Math.abs(delta))+'°';delay=setTimeout(staticRose,4500)}",
  "function staticRose(){if(!$('#rose'))return;$('#rose').style.transform='none';$('#sense').textContent='Статичная схема · север сверху'}",
  "async function sensor(){try{let api=window.DeviceOrientationEvent;if(!api||api.requestPermission&&await api.requestPermission()!=='granted')throw Error();if(!$('#rose')||!dlg.open)return;live=true;$('#sense').textContent='Ожидание датчика…';for(let e of ['deviceorientationabsolute','deviceorientation'])window.addEventListener(e,heading);delay=setTimeout(staticRose,4000)}catch{staticRose()}}",
  "function qibla(){if(window.ReactNativeWebView){send('compass',cityMap[S.city]);return}sheet('Компас Киблы',`<div class=\"center\"><div id=\"where\"></div><div id=\"degree\"></div><small>От истинного севера по часовой стрелке</small>",
  "<div id=\"rose\"><div id=\"needle\"></div><b>С</b><b>В</b><b>Ю</b><b>З</b></div><div id=\"sense\">Статичная схема · север сверху</div></div>",
  "<div class=\"row\"><button class=\"primary\" onclick=\"gps()\">Моё место</button><button class=\"primary\" onclick=\"sensor()\">Датчик</button></div><label>Или выбрать город</label><select id=\"qc\" onchange=\"geoId++;locate(...cityMap[this.value],this.value)\">${Object.keys(cityMap).map(c=>'<option '+(c===S.city?'selected':'')+'>'+c+'</option>').join('')}</select><p class=\"sub\">Держи телефон горизонтально, вдали от металла. Датчик может показывать магнитный север. Без доступа к нему совмести «С» с истинным севером вручную. По городу расчёт приблизительный.</p>`);locate(...cityMap[S.city],S.city)}",
  "function worship(){let i=(Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000)%99);return `<button class=\"feature\" onclick=\"detail(${i})\"><small>ИМЯ ДНЯ　 /　${i+1}</small><div lang=\"ar\" dir=\"rtl\">${names[i][0]}</div><b>${names[i][1]}</b><small>${names[i][2]}</small></button>",
  "<div class=\"tools\"><button onclick=\"qibla()\">${compassIcon}Кибла</button><button onclick=\"beads()\">${icon(1)}Тасбих</button></div>",
  "${[['Дуа','6 мольб из Корана','library(false)'],['99 имён Аллаха','Смысл, поиск и избранное','library(true)'],['Зикр','Утро, вечер и после намаза','zmenu()']].map(([a,b,c])=>`<button class=\"item\" onclick=\"${c}\"><div>${a}<small>${b}</small></div>›</button>`).join('')}<a class=\"item\" href=\"https://quran.com/ru\" target=\"_blank\" rel=\"noopener\"><div>Коран<small>Чтение и аудио · Quran.com</small></div>›</a>`+spirit().slice(spirit().indexOf('<h2>Хадис')).replace('Хадис дня','Хадис')}",
  "function zmenu(){sheet('Зикр','<button class=\"primary\" onclick=\"beads()\">Тасбих · Мои зикры</button>'+az.map((a,i)=>`<button class=\"item\" onclick=\"count(${i})\"><div>${a} азкары</div><small>${D().a[i]||0} / ${i===2?3:100}</small></button>`).join('')+'<button class=\"secondary\" onclick=\"beads()\">Свободный счётчик</button>')}",
  "function count(i){let n=D().a[i]||0,max=i===2?3:100;sheet(az[i]+' · зикр',`<div class=\"reading\"><div lang=\"ar\" dir=\"rtl\">${i===2?'أَسْتَغْفِرُ اللَّهَ':'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'}</div>${pronunciation(i===2?'Астагфируллах':'Субханаллахи ва бихамдихи')}<small>${i===2?'Прошу прощения у Аллаха.':'Пречист Аллах, и Ему хвала.'} <a href=\"https://sunnah.com/muslim:${i===2?591:2692}\" target=\"_blank\">Муслим, ${i===2?591:2692}</a></small></div><button class=\"dial\" onclick=\"D().a[${i}]=Math.min(${max},(D().a[${i}]||0)+1);render();this.firstChild.textContent=Math.min(${max},D().a[${i}])+' / ${max}';if(D().a[${i}]===${max})this.lastElementChild.textContent='Завершено'\">${n} / ${max}<small>${n===max?'Завершено':'Нажми для счёта'}</small></button><button class=\"secondary\" onclick=\"D().a[${i}]=0;render();count(${i})\">Начать заново</button>`)}",
  "",
  "const minutes=[], genitive=['Фаджра','Зухра','Асра','Магриба','Иша'],colors=['#78aaf0','#dfaf30','#e8bd48','#df8b4c','#a77adb','#425da0'],events=[],labels=['Фаджр','Восход','Зухр','Аср','Магриб','Иша']",
  "let played=0",
  "",
  "S.bells??={}",
  "const nowMin=()=>Math.floor(zonedNow().getTime()/60000)%1440,clockText=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0'),duration=m=>Math.floor(m/60)+' ч '+m%60+' мин'",
  "function state(){",
  " let m=nowMin()%1440,next=minutes.findIndex(t=>t>m);if(next<0)next=0",
  " const upcoming=minutes.find(t=>t>m)??(1440+schedule.tomorrow[0])",
  " return {m,next:minutes.length?next:-1,left:upcoming-m,period:m>=events[1]&&m<events[2]?'После восхода':'Сейчас '+prayers[(next+4)%5]}",
  "}",
  "function topbar(){",
  "return `<header class=\"intro\"><div><button class=\"place\" onclick=\"settings()\">${esc(schedule.place)} · MWL</button>${tab?'<h1>'+tabs[tab]+'</h1>':''}<small>${short(day)} · ${hij(day).replace(/г\\. AH|г\\. х\\./,'').trim()}</small></div><div class=\"buttons\"><button aria-label=\"Кибла\" onclick=\"qibla()\">${compassIcon}</button><button aria-label=\"Сменить тему\" onclick=\"S.dark=!S.dark;render()\"><svg viewBox=\"0 0 24 24\">${S.dark?'<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2\"/>':'<path d=\"M20.8 14A9 9 0 0 1 10 3a9 9 0 1 0 10.8 11Z\"/>'}</svg></button><button aria-label=\"Настройки\" onclick=\"settings()\">${icon(4)}</button></div></header>`}",
  "function wheel(){",
  " let {m,next,left,period}=state()",
  " let point=(t,r=135)=>[155-r*Math.sin(t*Math.PI/720),155+r*Math.cos(t*Math.PI/720)]",
  " let arcs=events.map((t,i)=>{let end=events[i+1]||(1440+events[0]);return `<path d=\"M${point(t)} A135 135 0 ${end-t>720?1:0} 1 ${point(end)}\" stroke=\"${colors[i===1?0:i]}\" stroke-width=\"21.5\" fill=\"none\"/>`}).join('')",
  " let dots=events.map((t,i)=>{let [x,y]=point(t),[a,b]=point(t,112);return `<circle cx=\"${x}\" cy=\"${y}\" r=\"6.8\" stroke=\"${i===1?'var(--card)':'#ba5836'}\" stroke-width=\"3\" fill=\"${i===1?'#e4ad23':'var(--bg)'}\"/>${i===1?'':`<text x=\"${a}\" y=\"${b+4}\" text-anchor=\"${a>155?'end':'start'}\" fill=\"var(--ink)\" font-size=\"12\">${labels[i]}</text>`}`}).join('')",
  " let [x,y]=point(m,events.some(t=>Math.abs(t-m)<39)||m>975&&m<1180?135:112)",
  " return `<button class=\"orbit\" aria-label=\"Настроить время\" onclick=\"settings()\"><svg viewBox=\"0 0 310 310\">${arcs}${dots}<circle cx=\"${x}\" cy=\"${y}\" r=\"10\" fill=\"#ce532c\" stroke=\"var(--bg)\" stroke-width=\"2\"/><text x=\"155\" y=\"155\" font-size=\"40\" font-weight=\"600\" fill=\"var(--ink)\" text-anchor=\"middle\">${Number.isFinite(left)?clockText(left):\"—\"}</text><text x=\"155\" y=\"179\" fill=\"var(--soft)\" text-anchor=\"middle\" font-size=\"14\">до ${genitive[next]}</text></svg></button>`",
  "}",
  "",
  "",
  "function bell(i){S.bells[i]=!S.bells[i];render();toast(S.bells[i]?'Напоминание в приложении · '+times[i]:'Напоминание выключено')}",
  "let toastTimer",
  "function toast(message){let v=$('#toast');v.hidden=false;v.textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>v.hidden=true,3100)}",
  "function clockUpdate(){",
  " if(played===nowMin())return",
  " played=nowMin();let i=minutes.indexOf(played%1440)",
  " if(i>=0&&S.bells[i])toast('Время намаза · '+prayers[i])",
  " if(tab===0&&!dlg.open)render()",
  "}",
  "function block(){",
  " if(!events.length)return '<button class=\"card wide\" onclick=\"settings()\">Не удалось рассчитать расписание. Выбери другой город или проверь GPS.</button>'+week()",
  "let {m,next,left,period}=state(),d=D()",
  "return `<div class=\"mini\"><span>${period}</span><button onclick=\"settings()\">${clockText(m)}　⌄</button></div>${wheel()}",
  "<div class=\"facts\"><div>Прочитано<b>${d.p.filter(Boolean).length} из 5</b></div><div>Световой день<b>${duration(events[4]-events[1])}</b></div><div>До ифтара*<b>${m<events[4]?duration(events[4]-m):schedule.tomorrow.length?duration(1440+schedule.tomorrow[4]-m):\"—\"}</b></div></div>",
  "<div class=\"schedule\">${labels.map((l,j)=>{let i=j===0?0:j-1,checked=d.p[i],active=next===i&&j!==1;return `<div class=\"entry ${active?'coming':''}\" style=\"--c:${colors[j]}\"><button class=\"mark\" ${j===1?'disabled':`aria-pressed=\"${!!checked}\" onclick=\"D().p[${i}]=!D().p[${i}];render()\"`}><span>${l}</span><small>${j===1?'':checked?'✓ прочитан':active&&Number.isFinite(left)?'через '+clockText(left):''}</small><time>${clockText(events[j]).padStart(5,'0')}</time></button>${j===1?'':`<button class=\"alarm\" aria-label=\"Напоминание · ${l}\" aria-pressed=\"${!!S.bells[i]}\" onclick=\"bell(${i})\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4ZM10 21h4\"/></svg></button>`}</div>`}).join('')}</div><small class=\"foot\">* До Магриба. ${schedule.place===\"GPS\"?\"GPS · часовой пояс телефона\":\"Время города · \"+esc(schedule.place)}. ${schedule.seventh?\"Высокие широты: 1/7 ночи. \":\"\"}Сверь с местной мечетью.</small>",
  "<div class=\"jump\"><button onclick=\"go(1)\">Задачи · ${d.t.filter(t=>!t.c).length}</button><button onclick=\"go(2)\">Календарь</button><button onclick=\"zmenu()\">Зикр</button></div>${week()}`",
  "}",
  "",
  "function setTimes(values){",
  " events.splice(0,6,...values)",
  " minutes.splice(0,5,...values.filter((_,i)=>i!==1))",
  " times.splice(0,5,...minutes.map(m=>clockText(m).padStart(5,'0')))",
  " if(!values.length)times.push(...Array(5).fill(\"—\"))",
  "}",
  "window.updateSchedule=function(next){",
  " if(!Array.isArray(next?.values)||!Array.isArray(next?.tomorrow)||JSON.stringify(schedule)===JSON.stringify(next))return",
  " schedule=next",
  " setTimes(next.values)",
  "",
  "",
  " played=nowMin();render()",
  "}",
  "window.addEventListener(\"message\",e=>{if(e.source===parent&&e.data?.type===\"schedule\"&&parent!==window)window.updateSchedule(e.data.values)})",
  "setTimes(schedule.values)",
  "expanded=!D().p[0]||D().t.some(t=>!t.c&&(t.s===6?t.time<times[1]:t.s<2))",
  "played=nowMin();render();setInterval(tick,500);setInterval(clockUpdate,1000)",
  "</script></html>",
];
export function orbit(state: object, schedule: Schedule) {
  const safe = JSON.stringify(state).replace(/</g, "\\u003c");
  const points = Object.fromEntries(Object.entries(cities).map(([name, [lat,lon]])=>[name,[lat,lon]]));
  return documentLines.join("\n")
    .replace("__CITY_MAP__", () => JSON.stringify(points))
    .replace("__SCHEDULE__", () => JSON.stringify(schedule).replace(/</g, "\\u003c"))
    .replace("__INITIAL_STATE__", () => safe);
}

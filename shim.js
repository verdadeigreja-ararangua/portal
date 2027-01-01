/* Portal Verdade Igreja — ligação com o Supabase.
   Faz o papel do window.claude.use(...) que o Portal usava dentro do Claude:
   db (coleções e documentos ao vivo), user (quem está logado), assets (arquivos),
   downloads (baixar arquivos). sample (IA) e mcp (Google Drive) ficam desligados. */
(function () {
  'use strict';
  var CFG = {
    url: 'https://ehpfbeexjupomuckbwna.supabase.co',
    key: 'sb_publishable_NYNFt-6m3oPeIx-j8ibdmg_IKB9T5yF',
    igreja: 'ararangua',
    nome: 'Verdade Igreja Araranguá'
  };
  var BASES = ['integra.json', 'rh.json', 'membros.json', 'escala.json', 'familia.json', 'kids.json', 'hubs_seed.json', 'mins_seed.json', 'playhist.json'];
  var sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } });
  window.__sb = sb;

  /* ---------- tela de entrada ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#pvLogin{position:fixed;inset:0;z-index:9999;display:grid;grid-template-columns:minmax(260px,32%) 1fr;font-family:"IBM Plex Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f2f2f3;color:#0b0b0c}',
    '#pvLogin .lado{background:#0b0b0c;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:40px 36px}',
    '#pvLogin .lado .logo{width:190px;color:#fff}#pvLogin .lado .logo svg{display:block;width:100%;height:auto}',
    '#pvLogin .lado .tit{font-size:15px;color:#b4b4bb;margin:14px 0 0}',
    '#pvLogin .lado ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;font-size:15px;color:#d4d4d8}#pvLogin .lado li{display:flex;gap:10px;align-items:center}#pvLogin .lado li:before{content:"";width:8px;height:8px;border-radius:50%;background:#ffdd32;flex:none}',
    '#pvLogin .lado .rod2{font-size:12px;color:#8f8f98}',
    '#pvLogin .lado .tit{font-size:15px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#fff}#pvLogin .vers{margin:0;border-left:3px solid #ffdd32;padding:4px 0 4px 18px}#pvLogin .vers p{font-size:clamp(20px,2vw,28px);line-height:1.35;font-weight:500;color:#fff;margin:0}#pvLogin .vers cite{display:block;margin-top:12px;font-style:normal;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#ffdd32}',
    '#pvLogin .fld{display:block;font-size:13px;font-weight:600;color:#3f3f46;margin:0 0 12px}#pvLogin .fld input{display:block;width:100%;box-sizing:border-box;margin-top:6px;min-height:46px;border:1px solid #d4d4d8;border-radius:10px;padding:0 12px;font:inherit;font-size:16px;font-weight:400;color:#0b0b0c;background:#fff}#pvLogin .fld input:focus{outline:2px solid #0b0b0c;outline-offset:1px}',
    '#pvLogin .opc{display:flex;gap:10px;align-items:center;border:1px solid #e1e1e4;border-radius:10px;padding:12px;margin:0 0 8px;font-size:15px;cursor:pointer;color:#0b0b0c}#pvLogin .opc input{width:18px;height:18px;accent-color:#0b0b0c}#pvLogin .lnk2{background:none;border:0;padding:0;margin:14px 0 0;color:#0b0b0c;text-decoration:underline;font:inherit;font-size:14px;cursor:pointer}',
 ':where(#pvLogin,.ap-cam) .passos{list-style:none;margin:6px 0 18px;padding:0;display:grid;gap:8px}:where(#pvLogin,.ap-cam) .passos li{display:flex;gap:10px;align-items:center;font-size:15px;color:#3f3f46}:where(#pvLogin,.ap-cam) .passos .ok{width:22px;height:22px;border-radius:50%;background:#ffdd32;color:#0b0b0c;display:grid;place-items:center;font-size:13px;font-weight:700;flex:none}:where(#pvLogin,.ap-cam) .passos .no{width:20px;height:20px;border-radius:50%;border:1.5px solid #c4c4cc;flex:none}',
    '#pvLogin .card p.fam{color:#3f3f46;font-size:16px;margin:0 0 10px}#pvLogin .card p.fam2{color:#0b0b0c;font-size:16px;margin:0 0 24px}',
    '#pvLogin .main{display:grid;place-items:center;padding:32px 20px;overflow:auto}',
    '#pvLogin .card{width:min(440px,100%);background:#fff;border:1px solid #e1e1e4;border-radius:18px;padding:32px 28px;box-shadow:0 1px 2px rgba(0,0,0,.04)}',
    '#pvLogin h1{font-size:28px;line-height:1.15;margin:0 0 8px;font-weight:600}#pvLogin .card p{color:#5e5e66;margin:0 0 22px;line-height:1.5;font-size:15px}',
    '#pvLogin .gbtn{display:flex;gap:12px;align-items:center;justify-content:center;width:100%;min-height:52px;border:0;border-radius:12px;background:#0b0b0c;color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer}#pvLogin .gbtn .gi{width:26px;height:26px;border-radius:50%;background:#fff;display:grid;place-items:center}',
    '#pvLogin .gbtn:disabled{opacity:.6}#pvLogin .sec{display:block;width:100%;min-height:48px;margin-top:10px;border:1px solid #e1e1e4;border-radius:12px;background:transparent;color:#0b0b0c;font:inherit;font-weight:600;cursor:pointer}',
    '#pvLogin .er{color:#b3261e;margin-top:14px;font-size:14px;min-height:20px}#pvLogin .rod{font-size:13px;color:#5e5e66;margin:18px 0 0;line-height:1.45}',
 '#pvLogin .chip{display:inline-flex;align-items:center;border:0;background:#ffdd32;color:#0b0b0c;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:600;margin-bottom:14px}',
    '@media (max-width:820px){#pvLogin{grid-template-columns:1fr;grid-template-rows:auto 1fr}#pvLogin .lado{padding:18px 20px;flex-direction:row;align-items:center}#pvLogin .lado .logo{width:120px}#pvLogin .lado ul,#pvLogin .lado .vers,#pvLogin .lado .rod2{display:none}#pvLogin .lado .tit{margin:0 0 0 auto;font-size:13px}#pvLogin .main{place-items:start center;padding-top:28px}#pvLogin .card{padding:26px 20px}#pvLogin h1{font-size:24px}}',
    '@media (min-width:1600px){#pvLogin .card{width:480px;padding:40px 36px}#pvLogin h1{font-size:32px}}',
    '#asBtn[hidden],#asDlg[hidden]{display:none!important}',
    /* layout app: entrada e tela da pessoa */
    '#pvLogin .card{border-radius:28px;border-color:transparent;box-shadow:0 8px 30px rgba(0,0,0,.07)}#pvLogin .gbtn,#pvLogin .sec,#pvLogin .fld input,#pvLogin .fld select,#pvLogin .opc{border-radius:16px}#pvLogin .chip{border-radius:999px}',
    '@media (max-width:820px){#pvLogin .lado{border-radius:0 0 28px 28px}#pvLogin .main{place-items:start center;padding:22px 22px 40px}#pvLogin .card{padding:26px 22px}#pvLogin h1{font-size:30px}}',
 '#pvLogin.app{background:#f4f4f6}#pvLogin.app .main{place-items:start center;padding:24px 22px 120px}#pvLogin.app .card{width:min(480px,100%);background:transparent;border:0;border-radius:0;box-shadow:none!important;padding:0;overflow:visible}',
    '@media (max-width:820px){#pvLogin.app{grid-template-rows:1fr}#pvLogin.app .lado{display:none}}',
 '.ap-top{display:flex;align-items:flex-start;gap:12px;margin:4px 0 18px;padding-right:60px}.ap-oi{font-size:26px;line-height:1.1;color:var(--ap-ink)}.ap-nome{font-size:30px;line-height:1.15;font-weight:700;color:var(--ap-ink);margin-bottom:8px}.ap-top .chip{margin:0}',
 '.ap-cam{background:linear-gradient(120deg,#ffdd32 0%,#fff1a6 60%,#fff8d6 100%);border-radius:26px;padding:18px 18px 14px;margin:0 0 18px;color:#0b0b0c}.ap-cam .lbl{font-size:13px;color:#3f3f46}.ap-cam .big{font-size:28px;font-weight:700;margin:2px 0 10px}.ap-bar{height:8px;border-radius:8px;background:rgba(11,11,12,.12);overflow:hidden;margin-bottom:12px}.ap-bar i{display:block;height:100%;background:#0b0b0c;border-radius:8px}',
 '.ap-cam .passos .ok,.ap-cam .passos .no{width:22px;height:22px;box-sizing:border-box;flex:none}.ap-cam .passos{grid-template-columns:1fr 1fr;gap:6px 10px;margin:0}.ap-cam .passos li{font-size:13px;color:#0b0b0c}.ap-cam .passos .ok{background:#0b0b0c;color:#ffdd32}.ap-cam .passos .no{border-color:rgba(11,11,12,.35)}',
 '.ap-home .chip{display:inline-flex;align-items:center;border:0;background:#ffdd32;color:#0b0b0c;font-size:12px;font-weight:600;min-height:30px;padding:3px 12px}.ap-home .ap-top{padding-right:0;margin:4px 0 16px}.ap-home .ap-dt{font-size:13px;color:var(--ap-mut);margin-top:8px}.ap-home .ap-cam:empty{display:none}.ap-home .ap-h:first-child{margin-top:0}@media(min-width:901px){.ap-duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:24px;align-items:start}}',
 /* cartões da escala: os mesmos na tela da pessoa (sempre clara) e no Portal (segue o tema claro/escuro) */
 '#pvLogin{--ap-bg:#fff;--ap-ink:#0b0b0c;--ap-mut:#5e5e66;--ap-line:transparent;--ap-av:#f2f2f3;--ap-on:#0b0b0c;--ap-onink:#fff;--ap-ond:#ffdd32;--ap-onbt:#fff;--ap-onbtink:#0b0b0c}',
 ':root{--ap-bg:var(--card);--ap-ink:var(--ink);--ap-mut:var(--mut);--ap-line:light-dark(transparent,#2f2f35);--ap-av:var(--pan);--ap-on:light-dark(#0b0b0c,#ffdd32);--ap-onink:light-dark(#fff,#0b0b0c);--ap-ond:light-dark(#ffdd32,#0b0b0c);--ap-onbt:light-dark(#fff,#0b0b0c);--ap-onbtink:light-dark(#0b0b0c,#fff)}',
 '.ap-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:20px 0 10px}.ap-h h2{font-size:19px;margin:0;color:var(--ap-ink)}.ap-h small{font-size:13px;color:var(--ap-mut);text-align:right}',
 '.ap-hs{display:flex;gap:12px;overflow-x:auto;padding:2px 2px 12px;margin:0 -2px;scroll-snap-type:x mandatory;scrollbar-width:none}.ap-hs::-webkit-scrollbar{display:none}@media(max-width:820px){.ap-hs{margin:0 -22px;padding:2px 22px 12px;scroll-padding:0 22px}}.ap-dc{flex:0 0 74%;max-width:250px;box-sizing:border-box;scroll-snap-align:start;background:var(--ap-bg);border:1px solid var(--ap-line);border-radius:24px;padding:16px;box-shadow:0 4px 14px rgba(0,0,0,.05);color:var(--ap-ink);display:flex;flex-direction:column}.ap-dc.on{background:var(--ap-on);border-color:transparent;color:var(--ap-onink)}.ap-dc .d{font-size:26px;font-weight:700}.ap-dc.on .d{color:var(--ap-ond)}.ap-dc .t{font-size:13px;opacity:.8;margin-bottom:6px}.ap-dc .m{font-size:15px;line-height:1.35}',
 '.ap-bts{display:flex;gap:8px;margin-top:auto;padding-top:14px}.ap-bts button{flex:1;min-height:44px;border:1px solid currentColor;border-radius:14px;padding:6px 8px;font:inherit;font-size:15px;font-weight:600;white-space:nowrap;background:transparent;color:inherit;cursor:pointer}.ap-bts .ok{background:var(--ap-ink);color:var(--ap-bg);border-color:transparent}.ap-dc.on .ap-bts .ok{background:var(--ap-onbt);color:var(--ap-onbtink)}.ap-bts .ok.sel,.ap-dc.on .ap-bts .ok.sel{background:#ffdd32;color:#0b0b0c;border-color:#0b0b0c}.ap-bts .nao.sel{background:#c0392b;color:#fff;border-color:transparent}',
 '.ap-row{display:flex;gap:12px;align-items:center;background:var(--ap-bg);border:1px solid var(--ap-line);border-radius:20px;padding:12px 14px;margin:0 0 10px;box-shadow:0 2px 10px rgba(0,0,0,.04);color:var(--ap-ink)}.ap-row b{display:block}.ap-row small{color:var(--ap-mut);font-size:13px}.ap-av{flex:none;width:42px;height:42px;border-radius:21px;background:var(--ap-av);display:grid;place-items:center;font-weight:700}',
    '#pvLogin.app #pvMsgsP>div{background:#fff;border:0!important;border-radius:20px;padding:12px 14px!important;margin:0 0 10px;box-shadow:0 2px 10px rgba(0,0,0,.04)}#pvLogin.app #pvMsgsP h2{font-size:19px!important;margin:20px 0 10px!important}',
    '#pvLogin.app #pvAbaC>*{max-width:100%}#pvLogin.app #pvAbaC>div,#pvLogin.app #pvAbaC details{background:#fff;border:0!important;border-radius:20px;padding:12px 14px!important;margin:0 0 10px;box-shadow:0 2px 10px rgba(0,0,0,.04)}',
/* barra de baixo: a mesma na tela da pessoa e no Portal */
 '#pvApBot,#pvBot{--bb:#fff;--bi:#0b0b0c;--bm:#5e5e66;--bl:transparent;--bf:#f4f4f6;position:fixed;left:16px;right:16px;bottom:12px;max-width:520px;margin:0 auto;height:68px;box-sizing:border-box;background:var(--bb);border:1px solid var(--bl);border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.16);display:flex;align-items:center;justify-content:space-around}#pvApBot{z-index:10000}#pvBot{--bb:var(--card);--bi:var(--ink);--bm:var(--mut);--bl:light-dark(transparent,#2f2f35);--bf:var(--bg);z-index:30}',
 '#pvApBot button,#pvBot button{background:none;border:0;color:var(--bm);font:inherit;font-size:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;flex:1;min-width:0;min-height:52px;padding:0}#pvApBot button.on,#pvBot button.on{color:var(--bi);font-weight:700}#pvApBot svg,#pvBot svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#pvApBot .ctr,#pvBot .ctr{flex:none;width:64px;height:64px;border-radius:32px;background:#0b0b0c;color:#ffdd32;margin-top:-36px;border:5px solid var(--bf);box-shadow:0 8px 20px rgba(0,0,0,.25)}#pvBot .ctr{background:light-dark(#0b0b0c,#ffdd32);color:light-dark(#ffdd32,#0b0b0c)}'
  ].join('');
  document.head.appendChild(css);
  var LOGO = '<span style="font-weight:800;font-size:28px;letter-spacing:.08em">VERDADE</span>';
  function logo() { var l = document.querySelector('.side .logo .full'); return l ? l.innerHTML.replace(/id="([^"]+)"/g, 'id="pv$1"').replace(/url\(#([^)]+)\)/g, 'url(#pv$1)').replace(/(xlink:)?href="#([^"]+)"/g, function (m, x, id) { return (x || '') + 'href="#pv' + id + '"'; }) : LOGO; }
  function saud() { var h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; }
  function tela(html) {
    var d = document.getElementById('pvLogin');
    if (!d) { d = document.createElement('div'); d.id = 'pvLogin'; (document.body || document.documentElement).appendChild(d); }
    d.innerHTML = '<aside class="lado"><div><div class="logo">' + logo() + '</div></div>' +
      '<blockquote class="vers"><p>“E vocês conhecerão a verdade, e a verdade os libertará.”</p><cite>João 8.32 · NVT</cite></blockquote>' +
      '<p class="rod2">' + CFG.nome + '</p></aside><main class="main"><div class="card">' + html + '</div></main>';
    d.hidden = false; d.classList.remove('app'); var ob = document.getElementById('pvApBot'); if (ob) ob.remove();
    if (!document.querySelector('.side .logo .full')) document.addEventListener('DOMContentLoaded', function () { var l = d.querySelector('.lado .logo'); if (l) l.innerHTML = logo(); }, { once: true });
    return d;
  }
  function poeSair() {
    function po() {
      var me = document.getElementById('meBox');
      if (!me || document.getElementById('pvSair')) return;
      var st = document.createElement('style');
      st.textContent = '.meb.pvsair{min-height:40px;justify-content:center;gap:8px;background:transparent;color:#d4d4d8;font-size:14px;margin-top:6px}.meb.pvsair:hover{background:#1b1b1f;color:#fff}.meb.pvsair svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';
      document.head.appendChild(st);
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'pvSair'; b.className = 'meb pvsair';
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/></svg>Sair da conta';
      b.addEventListener('click', function (e) { e.stopPropagation(); if (confirmaSair()) user.sair(); });
      me.insertAdjacentElement('afterend', b);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', po); else po();
  }
  function confirmaSair() { return true; }
  function esconde() { var d = document.getElementById('pvLogin'); if (d) d.remove(); }
  var G = '<span class="gi"><svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.5 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.6 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg></span>';
  function pedeLogin(msg) {
    var d = tela('<span class="chip">' + saud() + '!</span><h1>Entrar no Portal</h1><p class="fam">Não somos apenas um local para você frequentar, mas uma família para pertencer.</p><p class="fam2">Venha fazer parte da família <b>Verdade Igreja</b>.</p><button class="gbtn" id="pvG">' + G + 'Entrar com Google</button><button class="sec" id="pvCel">Não tenho Gmail</button><div class="er">' + (msg || '') + '</div><p class="rod">Primeira vez? Toque em "Não tenho Gmail" ou entre com o Google e faça o seu cadastro.</p>');
    d.querySelector('#pvCel').onclick = function () { telaCelular(); };
    d.querySelector('#pvG').onclick = function () {
      this.disabled = true;
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } })
        .then(function (r) { if (r.error) { d.querySelector('.er').textContent = 'Não consegui abrir o login do Google. Tente de novo.'; d.querySelector('#pvG').disabled = false; } });
    };
  }
  function semAcesso(email) { telaCelular('', email); }
  function escT(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var MUITAS = 'Foram muitas tentativas hoje. Tente de novo amanhã ou fale com a secretaria da igreja.';
  function eMuitas(e) { return !!(e && /muitas_tentativas/.test(e.message || '')); }
  var ACESSO = { cel: '', nasc: '', emailGoogle: '' };
  function garanteSessao() {
    return sb.auth.getSession().then(function (r) {
      if (r.data && r.data.session) return r.data.session;
      return sb.auth.signInAnonymously().then(function (x) { if (x.error) throw x.error; return x.data.session; });
    });
  }
  function erroEm(d, t) { var e = d.querySelector('.er'); if (e) e.textContent = t || ''; }
  var MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  function campoData(rot, nome, val) {
    var p = String(val || '').split('-'), ano = p[0] || '', mes = p[1] ? String(+p[1]) : '', dia = p[2] ? String(+p[2]) : '', anoAtual = new Date().getFullYear(), st = 'min-height:46px;border:1px solid #d4d4d8;border-radius:10px;padding:0 8px;font:inherit;font-size:16px;background:#fff;color:#0b0b0c';
    var o = function (lista, sel, vazio) { return '<option value="">' + vazio + '</option>' + lista.map(function (x) { return '<option value="' + x[0] + '"' + (String(x[0]) === sel ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); };
    var dias = [], anos = []; for (var i = 1; i <= 31; i++) dias.push([i, i]); for (var y = anoAtual; y >= 1920; y--) anos.push([y, y]);
    return '<div class="fld" style="margin:0 0 12px">' + rot + '<div style="display:grid;grid-template-columns:1fr 1.6fr 1.2fr;gap:8px;margin-top:6px" data-dt="' + nome + '">' +
      '<select required aria-label="Dia" data-p="d" style="' + st + '">' + o(dias, dia, 'Dia') + '</select>' +
      '<select required aria-label="Mês" data-p="m" style="' + st + '">' + o(MESES.map(function (m, i) { return [i + 1, m]; }), mes, 'Mês') + '</select>' +
      '<select required aria-label="Ano" data-p="a" style="' + st + '">' + o(anos, ano, 'Ano') + '</select></div>' +
      '<input type="hidden" name="' + nome + '" value="' + escT(val || '') + '"></div>';
  }
  document.addEventListener('change', function (ev) {
    var box = ev.target.closest && ev.target.closest('[data-dt]'); if (!box) return;
    var g = function (k) { return box.querySelector('[data-p="' + k + '"]').value; }, d = g('d'), m = g('m'), a = g('a'), h = box.parentNode.querySelector('input[name="' + box.dataset.dt + '"]');
    if (!h) return;
    if (d && m && a) {
      var ult = new Date(+a, +m, 0).getDate(); if (+d > ult) { d = String(ult); box.querySelector('[data-p="d"]').value = d; }
      h.value = a + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2);
    } else h.value = '';
  }, true);
  function telaCelular(msg, emailGoogle) {
    if (emailGoogle) ACESSO.emailGoogle = emailGoogle;
    var topo = ACESSO.emailGoogle ? '<p>Você entrou como <b>' + escT(ACESSO.emailGoogle) + '</b>. Agora vamos encontrar o seu cadastro na igreja.</p>' : '<p>Sem problema! Use o seu celular e a sua data de nascimento.</p>';
    var d = tela('<span class="chip">Você já faz parte?</span><h1>Encontrar meu cadastro</h1>' + topo +
      '<form id="pvCelF"><label class="fld">Celular (com DDD)<input name="cel" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(48) 99999-9999" value="' + escT(ACESSO.cel) + '"></label>' +
      campoData('Data de nascimento', 'nasc', ACESSO.nasc) +
      '<button class="gbtn" type="submit">Continuar</button></form><div class="er">' + escT(msg || '') + '</div>' +
      '<button type="button" class="lnk2" id="pvVolta">' + (ACESSO.emailGoogle ? 'Entrar com outra conta' : 'Voltar') + '</button>');
    d.querySelector('#pvVolta').onclick = function () { ACESSO.emailGoogle = ''; sb.auth.signOut().then(function () { pedeLogin(); }); };
    d.querySelector('#pvCelF').onsubmit = function (ev) {
      ev.preventDefault();
      var f = new FormData(this); ACESSO.cel = String(f.get('cel') || '').trim(); ACESSO.nasc = String(f.get('nasc') || '');
      if (ACESSO.cel.replace(/\D/g, '').length < 10) { erroEm(d, 'Digite o celular com DDD.'); return; }
      if (!ACESSO.nasc) { erroEm(d, 'Escolha a data de nascimento.'); return; }
      var bt = this.querySelector('button'); bt.disabled = true; erroEm(d, '');
      garanteSessao().then(function () { return sb.rpc('acesso_procurar', { p_cel: ACESSO.cel }); }).then(function (r) {
        bt.disabled = false;
        if (r.error) { erroEm(d, eMuitas(r.error) ? MUITAS : 'Não consegui procurar agora. Tente de novo.'); return; }
        if (!r.data || !r.data.length) telaCadastro('Não encontramos esse celular. Faça o seu cadastro rapidinho:'); else telaEscolher(r.data);
      }).catch(function () { bt.disabled = false; erroEm(d, 'Não consegui conectar. Verifique a internet e tente de novo.'); });
    };
  }
  function telaEscolher(lista, msg) {
    var d = tela('<span class="chip">Encontramos</span><h1>É você?</h1><p>Escolha o seu nome' + (ACESSO.emailGoogle ? '.' : ' e informe o e-mail que você usa.') + '</p><form id="pvEscF">' +
      lista.map(function (p, i) { return '<label class="opc"><input type="radio" name="p" value="' + escT(p.pessoa_id) + '"' + (lista.length === 1 || i === 0 ? ' checked' : '') + '>' + escT(p.nome) + '</label>'; }).join('') +
      (ACESSO.emailGoogle ? '' : '<label class="fld" style="margin-top:14px">Seu e-mail<input name="email" type="email" inputmode="email" autocomplete="email" required placeholder="nome@exemplo.com"></label>') +
      '<button class="gbtn" type="submit">Sou eu, entrar</button></form><div class="er">' + escT(msg || '') + '</div>' +
      '<button type="button" class="lnk2" id="pvNao">Não sou nenhum desses</button>');
    d.querySelector('#pvNao').onclick = function () { telaCadastro(); };
    d.querySelector('#pvEscF').onsubmit = function (ev) {
      ev.preventDefault();
      var f = new FormData(this), pid = String(f.get('p') || ''), em = ACESSO.emailGoogle || String(f.get('email') || '').trim();
      if (!pid) { erroEm(d, 'Escolha o seu nome.'); return; }
      if (!/^\S+@\S+\.\S+$/.test(em)) { erroEm(d, 'Digite um e-mail válido.'); return; }
      var bt = this.querySelector('button'); bt.disabled = true; erroEm(d, '');
      sb.rpc('acesso_entrar', { p_pessoa: pid, p_cel: ACESSO.cel, p_nasc: ACESSO.nasc, p_email: em }).then(function (r) {
        bt.disabled = false;
        if (r.error) { erroEm(d, 'Não consegui entrar agora. Tente de novo.'); return; }
        if (r.data === 'ok') { try { localStorage.removeItem('pv-papel'); } catch (e) {} location.reload(); return; }
        if (r.data === 'muitas') { telaCelular(MUITAS); return; }
        if (r.data === 'nasc_errado') { telaCelular('A data de nascimento não confere com o cadastro. Confira e tente de novo.'); return; }
        if (r.data === 'use_google') { sb.auth.signOut().then(function () { pedeLogin('Você faz parte da liderança: entre com a sua conta Google.'); }); return; }
        erroEm(d, 'Não encontramos esse cadastro. Confira o celular.');
      });
    };
  }
  function telaCadastro(msg) {
    var d = tela('<span class="chip">Primeiro acesso</span><h1>Fazer meu cadastro</h1><p>' + escT(msg || 'Leva menos de um minuto.') + '</p><form id="pvCadF">' +
      '<label class="fld">Nome completo<input name="nome" required autocomplete="name" placeholder="Nome e sobrenome"></label>' +
      '<label class="fld">Celular (com DDD)<input name="cel" type="tel" inputmode="tel" required value="' + escT(ACESSO.cel) + '"></label>' +
      campoData('Data de nascimento', 'nasc', ACESSO.nasc) +
      (ACESSO.emailGoogle ? '' : '<label class="fld">Seu e-mail<input name="email" type="email" inputmode="email" required autocomplete="email" placeholder="nome@exemplo.com"></label>') +
      '<button class="gbtn" type="submit">Cadastrar e entrar</button></form><div class="er"></div><button type="button" class="lnk2" id="pvVolta">Voltar</button>');
    d.querySelector('#pvVolta').onclick = function () { telaCelular(); };
    d.querySelector('#pvCadF').onsubmit = function (ev) {
      ev.preventDefault();
      var f = new FormData(this), nome = String(f.get('nome') || '').trim().replace(/\s+/g, ' '), em = ACESSO.emailGoogle || String(f.get('email') || '').trim();
      ACESSO.cel = String(f.get('cel') || '').trim(); ACESSO.nasc = String(f.get('nasc') || '');
      if (nome.indexOf(' ') < 0) { erroEm(d, 'Digite o nome completo (nome e sobrenome).'); return; }
      if (ACESSO.cel.replace(/\D/g, '').length < 10) { erroEm(d, 'Digite o celular com DDD.'); return; }
      if (!ACESSO.nasc) { erroEm(d, 'Escolha a data de nascimento.'); return; }
      if (!/^\S+@\S+\.\S+$/.test(em)) { erroEm(d, 'Digite um e-mail válido.'); return; }
      var bt = this.querySelector('button'); bt.disabled = true; erroEm(d, '');
      var aceite = null;
      garanteSessao().then(function () { return privAntes(ACESSO.nasc); }).then(function (a) { aceite = a; return sb.rpc('acesso_cadastrar', { p_nome: nome, p_cel: ACESSO.cel, p_nasc: ACESSO.nasc, p_email: em }); }).then(function (r) { return !r.error && aceite ? privSalva(aceite).then(function () { return r; }) : r; }).then(function (r) {
        bt.disabled = false;
        if (r.error) { erroEm(d, /nome_incompleto/.test(r.error.message) ? 'Digite o nome completo.' : /celular/.test(r.error.message) ? 'Confira o celular.' : 'Não consegui cadastrar agora. Tente de novo.'); return; }
        try { localStorage.removeItem('pv-papel'); } catch (e) {} location.reload();
      }).catch(function (e) { bt.disabled = false; if (e === 'sair') return; erroEm(d, 'Não consegui conectar. Verifique a internet e tente de novo.'); });
    };
  }
  var PASSOS_P = [['Primeira visita', function (p) { return true; }], ['Fundamento', function (p) { return !!(p.fundamento || (p.escalada || {}).fundamento || p.fundConcluido); }],
    ['Imersão', function (p) { return !!(p.imersao || (p.escalada || {}).imersao); }],
    ['Batismo', function (p) { return !!(p.batismo || (p.escalada || {}).batismo); }], ['Identidade', function (p) { return !!(p.identidade || (p.escalada || {}).identidade); }],
    ['NT', function (p) { return !!(p.nt || (p.escalada || {}).nt); }], ['DCH', function (p) { return !!(p.dch || (p.escalada || {}).dch); }],
    ['História da Igreja', function (p) { return !!(p.historiaigreja || (p.escalada || {}).historiaigreja); }], ['Hub', function (p) { return !!(p.hub || p.emHub); }], ['Servindo', function (p) { return !!(p.ministerio || p.servindo); }]];
  var TIPOS = { visitante: 'Visitante', frequentador: 'Frequentador', membro: 'Membro', pastor: 'Pastor' };
  /* ---------- primeiro acesso completo (atualização de cadastro) ---------- */
  var GRAUS = ['Pai', 'Mãe', 'Filho(a)', 'Esposo(a)', 'Namorado(a)', 'Irmão(ã)', 'Avô(ó)', 'Neto(a)', 'Tio(a)', 'Sobrinho(a)', 'Primo(a)', 'Padrasto / Madrasta', 'Enteado(a)', 'Sogro(a)', 'Genro / Nora', 'Cunhado(a)', 'Outro'];
  var VINCULOS = ['Visitante', 'Frequentador', 'Membro', 'Pastor(a)'];
  var ESCALADA = [['fundamento', 'Classe Fundamento'], ['vocenaverdade', 'Você na Verdade'], ['batismo', 'Batismo'], ['imersao', 'Imersão'], ['identidade', 'Identidade'], ['nt', 'NT'], ['dch', 'DCH'], ['historiaigreja', 'História da Igreja'], ['inspiracao', 'Inspiração'], ['semlimites', 'Sem Limites'], ['rendicao', 'Rendição']];
  var WZ = null;
  function demoPerfil() {
    return { id: 'demo', pessoa: { nome: 'Eveline Faveri', celular: '(48) 99999-0000', email: 'eveline.faveri@verdadeigreja.com', nasc: '', sexo: 'F', estadoCivil: 'Casada', escalada: { fundamento: 'sim', batismo: 'sim' }, escaladaValidada: { fundamento: '2026-12-20' } },
      privado: {}, familia: [{ id: 'f1', paraNome: 'Exemplo de Esposo', grau: 'Esposo(a)', moraJunto: true, status: 'confirmado' }],
      pedidos: [{ id: 'p1', deNome: 'Exemplo de Filha', grau: 'Mãe' }], validacoes: [],
      servico: [{ tipo: 'ministerio', base: 'Celebração', ministerio: 'Boas Vindas', situacao: 'Ativo' }, { tipo: 'time', ministerio: 'Recepção', funcao: 'Recepção', time: 3, turno: 'Noite' }, { tipo: 'lider', ministerio: 'Boas Vindas', turno: 'Manhã' }],
      ministerios: ['Áudio', 'Boas Vindas', 'Conexão', 'Intercessão', 'Louvor', 'Mídia', 'Play 5 Noite', 'Recepção'],
      hubs: { meus: [{ id: 'hx', nome: 'Hub de Mulheres - Exemplo' }], todos: [{ id: 'hx', nome: 'Hub de Mulheres - Exemplo' }, { id: 'hy', nome: 'Hub de Casais - Exemplo' }] } };
  }
  /* quem já fez o primeiro acesso responde só o que entrou depois (escalada, hub) */
  function etapasFaltando(p) { if (!p) return false; if (!p.cadastroCompletoEm) return null; var ids = []; if (!p.escaladaConferidaEm) ids.push('escalada'); if (!p.hubConferidoEm) ids.push('hub'); return ids.length ? ids : false; }
  function soEtapas(ids) { return PASSOS_WZ.filter(function (x) { return ids.indexOf(x.id) >= 0 || x.id === 'fim'; }); }
  function soEscalada() { return PASSOS_WZ.filter(function (x) { return x.id === 'escalada' || x.id === 'fim'; }); }
  function abrePrimeiroAcesso(demo, modo) {
    if (demo) { WZ = { demo: true, p: demoPerfil(), i: 0, novos: [], remover: [] }; passoWZ(); return; }
    tela('<h1>Carregando…</h1>');
    Promise.all([sb.rpc('meu_perfil'), sb.rpc('meu_perfil_hub')]).then(function (rr) {
      var r = rr[0]; if (r.error || !r.data) { telaPessoa(); return; }
      r.data.hubs = (rr[1] && !rr[1].error && rr[1].data) || { meus: [], todos: [] };
      WZ = { demo: false, p: r.data, i: 0, novos: [], remover: [], lista: Array.isArray(modo) ? soEtapas(modo) : modo === 'escalada' ? soEscalada() : null }; passoWZ();
    });
  }
  window.pvPreviaPrimeiroAcesso = function () { abrePrimeiroAcesso(true); };
  function salvaWZ(etapa, dados) {
    if (WZ.demo) return Promise.resolve('ok');
    return sb.rpc('perfil_salvar', { p_etapa: etapa, p_dados: dados }).then(function (r) { if (r.error) throw r.error; return r.data; });
  }
  function opts(lista, atual, vazio) { return (vazio ? '<option value="">' + escT(vazio) + '</option>' : '') + lista.map(function (x) { var v = Array.isArray(x) ? x[0] : x, t = Array.isArray(x) ? x[1] : x; return '<option value="' + escT(v) + '"' + (String(atual || '') === String(v) ? ' selected' : '') + '>' + escT(t) + '</option>'; }).join(''); }
  function campo(rot, nome, val, extra) { return '<label class="fld">' + rot + '<input name="' + nome + '" value="' + escT(val || '') + '" ' + (extra || '') + '></label>'; }
  function selecao(rot, nome, lista, val, vazio, extra) { return '<label class="fld">' + rot + '<select name="' + nome + '" ' + (extra || '') + ' style="display:block;width:100%;margin-top:6px;min-height:46px;border:1px solid #d4d4d8;border-radius:10px;padding:0 10px;font:inherit;font-size:16px;background:#fff">' + opts(lista, val, vazio) + '</select></label>'; }
  function aviso(t) { return '<div style="background:#fff8d6;border:1px solid #f3df7a;color:#5c4a00;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.45;margin:0 0 14px">' + t + '</div>'; }
  /* "Onde você serve": junta tudo de um mesmo ministério numa linha só (líder, RH, times) */
  function chaveMin(n) {
    return String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ')
      .split(/\s+/).filter(function (w) { return w && ['tec', 'de', 'do', 'da', 'dos', 'das', 'e'].indexOf(w) < 0; }).map(function (w) { return w.length > 3 ? w.replace(/s$/, '') : w; });
  }
  function dist(a, b) { var m = a.length, n = b.length, d = []; for (var i = 0; i <= m; i++) { d[i] = [i]; } for (var j = 0; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
  function mesmoMin(a, b) {
    var A = chaveMin(a), B = chaveMin(b), ca = A.join(''), cb = B.join('');
    if (ca === cb) return true;
    if (A.length === B.length && A.every(function (w, k) { return w.indexOf(B[k]) === 0 || B[k].indexOf(w) === 0; })) return true;
    return Math.min(ca.length, cb.length) >= 8 && dist(ca, cb) <= 2;
  }
  function agrupaServico(L) {
    var areas = {}, out = [], grupos = [];
    L.forEach(function (x) {
      if (x.tipo === 'responsavel') { var k = x.area || 'Ministérios'; if (!areas[k]) { areas[k] = { tipo: 'responsavelArea', area: k, ministerios: [], itens: [] }; out.push(areas[k]); } areas[k].ministerios.push(x.ministerio); areas[k].itens.push(x); return; }
      var g = null; for (var i = 0; i < grupos.length; i++) if (mesmoMin(grupos[i].nome, x.ministerio)) { g = grupos[i]; break; }
      if (!g) { g = { tipo: 'grupo', nome: x.ministerio, base: '', situacao: '', lider: false, turnosLider: [], liderTime: [], times: [], itens: [] }; grupos.push(g); }
      g.itens.push(x);
      if (x.tipo === 'ministerio') { g.nome = x.ministerio || g.nome; g.base = x.base || g.base; g.situacao = x.situacao || g.situacao; }
      else if (x.tipo === 'liderMin') { g.lider = true; g.base = g.base || x.area || ''; g.nome = x.ministerio || g.nome; }
      else if (x.tipo === 'lider') { if (g.turnosLider.indexOf(x.turno) < 0) g.turnosLider.push(x.turno); }
      else if (x.tipo === 'liderTime') g.liderTime.push(x);
      else if (x.tipo === 'time') g.times.push(x);
    });
    return out.concat(grupos);
  }
  function listaTimes(arr) {
    var por = {}; arr.forEach(function (t) { (por[t.turno] = por[t.turno] || []).indexOf(+t.time) < 0 && por[t.turno].push(+t.time); });
    return Object.keys(por).map(function (tu) { var n = por[tu].sort(function (a, b) { return a - b; }); return (n.length > 1 ? 'Times ' + n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1] : 'Time ' + n[0]) + ' (' + tu.toLowerCase() + ')'; }).join(' · ');
  }
  function descGrupo(g) {
    var papeis = [];
    if (g.lider || g.turnosLider.length) papeis.push('Líder do ministério' + (g.turnosLider.length && !g.lider && g.turnosLider.length < 2 ? ' (' + g.turnosLider[0].toLowerCase() + ')' : ''));
    if (g.liderTime.length) papeis.push('Líder do time · ' + listaTimes(g.liderTime));
    var fun = []; g.times.forEach(function (t) { if (t.funcao && fun.indexOf(t.funcao) < 0 && !mesmoMin(t.funcao, g.nome)) fun.push(t.funcao); });
    var semLid = g.times.filter(function (t) { return !g.liderTime.some(function (l) { return +l.time === +t.time && l.turno === t.turno; }); });
    if (semLid.length) papeis.push('Escala: ' + listaTimes(semLid));
    if (fun.length) papeis.push(fun.join(', '));
    return '<b>' + escT(g.nome) + '</b>' + (g.base && !mesmoMin(g.base, g.nome) ? ' · ' + escT(g.base) : '') + (g.situacao ? ' · ' + escT(g.situacao) : '') +
      (papeis.length ? '<br><span class="rod" style="margin:0">' + escT(papeis.join(' · ')) + '</span>' : '');
  }
  /* ---------- Minha escala: onde serve, próximas datas e choques de time ---------- */
  var ESC_ANC = '2027-01-03', ESC_ANC_T = 4, CONF_INI = '2027-01-01';
  function confLigada() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10) >= CONF_INI; }
  function timeDoDia(iso) { var w = Math.round((Date.parse(iso + 'T12:00:00') - Date.parse(ESC_ANC + 'T12:00:00')) / (7 * 864e5)); return ((ESC_ANC_T - 1 + w) % 6 + 6) % 6 + 1; }
  function proxDomingos(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); var L = []; for (var i = 0; i < n; i++) { L.push(d.toISOString().slice(0, 10)); d.setDate(d.getDate() + 7); } return L; }
  var ondeAb = false; window.pvOndeAb = function (v) { ondeAb = v; };
  function minhaEscalaHtml(E, C, app) {
    var it = (E && E.itens) || []; if (!it.length) return ''; C = C || {};
    var tn = function (k) { return k === 'm' ? 'manhã' : 'noite'; }, br = function (iso) { var p = iso.split('-'); return p[2] + '/' + p[1]; };
    // choques: no mesmo time e turno, em ministérios diferentes (Edição de Comunicação não conta, é na segunda)
    var por = {}; it.forEach(function (x) { if (/edi[cç][aã]o/i.test(x.funcao || '')) return; var k = x.time + x.turno; (por[k] = por[k] || []); if (!por[k].some(function (y) { return mesmoMin(y.ministerio, x.ministerio); })) por[k].push(x); });
    var choques = Object.keys(por).filter(function (k) { return por[k].length > 1; }).map(function (k) { return por[k]; });
    var pastor = /\((pr|pra)\.?\s/i.test(E.nome || '');
    var alerta = choques.length && !pastor ? '<div style="background:#fff4d6;border:1px solid #f0c040;border-radius:12px;padding:10px 12px;margin:10px 0;color:#0b0b0c"><b>Atenção: você está em mais de um ministério no mesmo time.</b>' +
      choques.map(function (g) { return '<div style="margin-top:6px">Time ' + g[0].time + ' (' + tn(g[0].turno) + '): ' + g.map(function (x) { return escT(x.ministerio) + (x.liderMin ? ' (líder: ' + escT(x.liderMin) + ')' : ''); }).join(' e ') + '</div>'; }).join('') +
      '<div style="margin-top:6px">Converse com os seus líderes para ver como fica.</div></div>' : '';
    var onde = {}; it.forEach(function (x) { var k = x.ministerio; (onde[k] = onde[k] || []).push(x); });
    var lista = Object.keys(onde).map(function (k) { return '<li><b>' + escT(k) + '</b> · ' + escT(listaTimes(onde[k].map(function (x) { return { time: x.time, turno: tn(x.turno).replace(/^./, function (c) { return c.toUpperCase(); }) }; }))) + '</li>'; }).join('');
    var dow = new Date().getDay(), prox = null;
    var datas = proxDomingos(8).map(function (d) { var t = timeDoDia(d), qs = it.filter(function (x) { return +x.time === t; }); if (!qs.length) return ''; if (!prox) prox = d;
      var st = C[d] || '', urg = confLigada() && d === prox && !st && dow >= 1 && dow <= 6 && (Date.parse(d + 'T12:00:00') - Date.now()) < 7 * 864e5;
      var bt = !confLigada() ? '' : '<span style="display:inline-flex;gap:6px;margin-left:6px;flex-wrap:wrap"><button type="button" class="pvConfB" data-d="' + d + '" data-s="ok" style="border:1px solid ' + (st === 'ok' ? '#0b0b0c;background:#0b0b0c;color:#fff' : '#d4d4d8;background:#fff;color:#0b0b0c') + ';border-radius:8px;padding:2px 10px;font:inherit;font-size:14px">' + (st === 'ok' ? '✓ Confirmado' : 'Confirmo') + '</button><button type="button" class="pvConfB" data-d="' + d + '" data-s="nao" style="border:1px solid ' + (st === 'nao' ? '#c0392b;background:#c0392b;color:#fff' : '#d4d4d8;background:#fff;color:#0b0b0c') + ';border-radius:8px;padding:2px 10px;font:inherit;font-size:14px">Não posso</button></span>';
      return '<li style="margin:6px 0' + (urg ? ';background:#fff4d6;border-radius:8px;padding:6px 8px;list-style:none;margin-left:-18px' : '') + '">' + (urg ? '<b>Confirme a sua escala deste domingo:</b><br>' : '') + '<b>' + br(d) + '</b> · Time ' + t + ': ' + qs.map(function (x) { return escT(x.ministerio) + ' (' + tn(x.turno) + (x.funcao && !mesmoMin(x.funcao, x.ministerio) ? ', ' + escT(x.funcao) : '') + ')'; }).join(', ') + bt + '</li>'; }).join('');
    if (app) {
      var prim = true;
      var cards = proxDomingos(8).map(function (d) { var t = timeDoDia(d), qs = it.filter(function (x) { return +x.time === t; }); if (!qs.length) return '';
        var st = C[d] || '', on = prim; prim = false;
 var bt = !confLigada() ? '' : '<div class="ap-bts"><button type="button" class="pvConfB ok' + (st === 'ok' ? ' sel' : '') + '" data-d="' + d + '" data-s="ok">' + (st === 'ok' ? '✓ Confirmado' : 'Confirmo') + '</button><button type="button" class="pvConfB nao' + (st === 'nao' ? ' sel' : '') + '" data-d="' + d + '" data-s="nao">Não posso</button></div>';
        return '<div class="ap-dc' + (on ? ' on' : '') + '"><div class="d">' + br(d) + '</div><div class="t">Domingo · Time ' + t + '</div><div class="m">' + qs.map(function (x) { return escT(x.ministerio) + ' <span style="opacity:.7">(' + tn(x.turno) + (x.funcao && !mesmoMin(x.funcao, x.ministerio) ? ', ' + escT(x.funcao) : '') + ')</span>'; }).join('<br>') + '</div>' + bt + '</div>'; }).join('');
      var rows = Object.keys(onde).map(function (k) { return '<div class="ap-row"><span class="ap-av">' + escT(k.charAt(0).toUpperCase()) + '</span><div><b>' + escT(k) + '</b><small>' + escT(listaTimes(onde[k].map(function (x) { return { time: x.time, turno: tn(x.turno).replace(/^./, function (c) { return c.toUpperCase(); }) }; }))) + '</small></div></div>'; }).join('');
      return '<div class="ap-h" id="apDatas"><h2>Próximas datas</h2><small>' + (confLigada() ? 'confirme cada domingo' : 'confirmação a partir de 01/01') + '</small></div>' + alerta + '<div class="ap-hs">' + (cards || '<div class="ap-dc">Nenhuma data nas próximas 8 semanas.</div>') + '</div>' +
        (Object.keys(onde).length > 3 ? '<details class="ap-onde"' + (ondeAb ? ' open' : '') + ' ontoggle="window.pvOndeAb&&window.pvOndeAb(this.open)"><summary class="ap-h" style="cursor:pointer"><h2>Onde eu sirvo</h2><small>' + Object.keys(onde).length + ' ministérios · toque para ver</small></summary>' + rows + '</details>' : '<div class="ap-h"><h2>Onde eu sirvo</h2></div>' + rows);
    }
    return '<h2 style="font-size:18px;margin:18px 0 6px">Minha escala</h2>' + alerta + '<ul style="margin:0 0 8px;padding-left:18px">' + lista + '</ul>' +
      '<p style="margin:10px 0 4px;font-weight:600">Próximas datas</p><p style="margin:0 0 6px;font-size:13px;color:#6b6b70">' + (confLigada() ? 'Confirme cada domingo em que você serve.' : 'A confirmação de cada domingo começa em 01/01/2027.') + '</p><ul style="margin:0;padding-left:18px">' + (datas || '<li>Nenhuma data nas próximas 8 semanas.</li>') + '</ul>';
  }
  var avisouConf = false;
  /* ao redesenhar a tela, reaproveita a resposta de até 30 s atrás; ações da pessoa sempre buscam de novo */
  var RECEM = {};
  function recem(k, usa, fn) { var x = RECEM[k]; if (usa && x && Date.now() - x.t < 30000) return x.p; var p = Promise.resolve(fn()); RECEM[k] = { t: Date.now(), p: p }; p.then(function (r) { if (r && (r.error || (r[0] && r[0].error))) delete RECEM[k]; }, function () { delete RECEM[k]; }); return p; }
  function carregaMinhaEsc(usa) {
    return recem('esc', usa === true, function () { return Promise.all([sb.rpc('minha_escala', { p_igreja: CFG.igreja }), sb.rpc('minha_confirmacoes', { p_igreja: CFG.igreja })]); }).then(function (rs) {
      var e = rs[0] && rs[0].data, c = (rs[1] && rs[1].data) || {};
      // segunda a sábado: lembra quem ainda não confirmou o próximo domingo em que serve
      try { var it = (e && e.itens) || [], dow = new Date().getDay(); if (!avisouConf && confLigada() && it.length && dow >= 1 && dow <= 6) { var d = proxDomingos(1)[0], t = timeDoDia(d); if (it.some(function (x) { return +x.time === t; }) && !c[d]) { avisouConf = true; alertaPv('Confirme a sua escala deste domingo (Time ' + t + ')'); } } } catch (x) {}
      return { e: e, c: c };
    });
  }
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('.pvConfB'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation();
    b.disabled = true;
    var r = await sb.rpc('escala_confirmar', { p_igreja: CFG.igreja, p_data: b.dataset.d, p_status: b.dataset.s });
    if (r.error) { alertaPv('Não deu para confirmar: ' + r.error.message); b.disabled = false; return; }
    alertaPv(b.dataset.s === 'ok' ? 'Escala confirmada. Obrigado!' : 'Avisamos que você não pode. Fale também com o seu líder.');
 var x = await carregaMinhaEsc(), h = minhaEscalaHtml(x.e, x.c, true);
    var p1 = document.getElementById('pvMinhaEscP'); if (p1) p1.innerHTML = h;
 var p2 = document.getElementById('pvMinhaEsc'); if (p2) p2.innerHTML = h;
  }, true);
  /* ---------- Mensagens dentro do app ---------- */
  var msgsL = null, avisouMsg = false;
  function msgsHtml(L, cardMode, todas) {
    if (!L || !L.length) return '';
    var nl = L.filter(function (m) { return !m.lida_em; }).length;
    if (!todas) { L = L.filter(function (m) { return !m.lida_em; }); if (!L.length) return ''; }
    var it = L.slice(0, todas ? 40 : 15).map(function (m) {
      return '<div style="border-top:1px solid #e6e6ea;padding:8px 0' + (m.lida_em ? ';opacity:.6' : '') + '"><b>' + escT(m.titulo) + '</b><div style="font-size:13px;color:#6b6b70">' + escT(m.de_nome || 'Portal') + ' · ' + escT(fmtD(m.criado_em)) + '</div><div style="white-space:pre-wrap;margin-top:4px">' + escT(m.texto) + '</div>' +
        (m.lida_em ? '' : '<button type="button" class="pvMsgLida" data-id="' + m.id + '" style="margin-top:6px;border:1px solid #d4d4d8;background:#fff;border-radius:8px;padding:2px 10px;font:inherit;font-size:13px">Marcar como lida</button>') + '</div>';
    }).join('');
    return (cardMode ? '' : '<h2 style="font-size:18px;margin:18px 0 6px">Mensagens' + (nl ? ' (' + nl + ' nova' + (nl > 1 ? 's' : '') + ')' : '') + '</h2>') + it;
  }
  function carregaMsgs(usa) {
    return recem('msg', usa === true, function () { return sb.from('mensagens').select('id,titulo,texto,de_nome,criado_em,lida_em,tipo').eq('igreja_id', CFG.igreja).order('criado_em', { ascending: false }).limit(40); }).then(function (r) {
      msgsL = (r && r.data) || [];
      var nl = msgsL.filter(function (m) { return !m.lida_em; }).length;
      if (nl && !avisouMsg) { avisouMsg = true; alertaPv(nl + (nl > 1 ? ' mensagens novas' : ' mensagem nova') + ' no Portal'); }
      var c = document.getElementById('pvMsgs'); if (c) { var semAni = msgsL.filter(function (m) { return m.tipo !== 'aniver'; }), nlc = semAni.filter(function (m) { return !m.lida_em; }).length, h = msgsHtml(semAni, true); c.style.display = h ? '' : 'none'; c.innerHTML = '<header><h3>Mensagens</h3>' + (nlc ? '<span class="count">' + nlc + '</span>' : '') + '</header><div class="body" style="padding:0 18px 12px">' + h + '</div>'; }
      var pp = document.getElementById('pvMsgsP'); if (pp) pp.innerHTML = msgsHtml(msgsL, false);
      sinoAtualiza(nl);
      return msgsL;
    });
  }
  /* ---------- sininho: mensagens lidas ficam guardadas aqui ---------- */
  function sinoAtualiza(nl) {
    var s = document.getElementById('pvSino');
    if (!s) {
      var st = document.createElement('style');
      st.textContent = '#pvSino{position:fixed;top:10px;right:12px;z-index:32;width:42px;height:42px;border-radius:21px;border:1px solid #d4d4d8;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.15);font-size:20px;cursor:pointer;display:grid;place-items:center;padding:0}@media(max-width:900px){#pvSino{top:9px;right:22px;width:44px;height:44px;border-radius:22px}}#pvLogin:not([hidden])~#pvSino{z-index:10001}#pvLogin.app~#pvSino{top:16px;right:22px;width:48px;height:48px;border-radius:24px}body.mnav #pvSino{display:none}#pvSino b{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#e5484d;color:#fff;font:700 12px/20px system-ui;padding:0 5px}#pvSinoP{position:fixed;inset:0;z-index:9995;background:rgba(0,0,0,.35);display:flex;justify-content:flex-end}#pvSinoP>div{background:#fff;color:#0b0b0c;width:min(440px,100%);height:100%;overflow-y:auto;overflow-x:hidden;padding:16px 18px;box-sizing:border-box}';
      document.head.appendChild(st);
      s = document.createElement('button'); s.id = 'pvSino'; s.type = 'button'; s.setAttribute('aria-label', 'Mensagens'); document.body.appendChild(s);
      s.onclick = sinoAbre;
    }
    s.innerHTML = '🔔' + (nl ? '<b>' + nl + '</b>' : '');
    var p = document.getElementById('pvSinoP'); if (p) p.querySelector('.lista').innerHTML = msgsHtml(msgsL, true, true) || '<p style="color:#6b6b70">Nenhuma mensagem.</p>';
  }
  function sinoAbre() {
    var p = document.createElement('div'); p.id = 'pvSinoP';
    var nl = (msgsL || []).filter(function (m) { return !m.lida_em; }).length;
    p.innerHTML = '<div role="dialog" aria-label="Mensagens"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="font-size:18px;flex:1">Mensagens</b>' + (nl ? '<button type="button" id="pvSinoTodas" style="border:1px solid #d4d4d8;background:#fff;border-radius:8px;padding:4px 10px;font:inherit;font-size:13px">Marcar todas como lidas</button>' : '') + '<button type="button" id="pvSinoX" aria-label="Fechar" style="border:0;background:none;font-size:24px;cursor:pointer">×</button></div><div class="lista">' + (msgsHtml(msgsL, true, true) || '<p style="color:#6b6b70">Nenhuma mensagem.</p>') + '</div></div>';
    document.body.appendChild(p);
    p.onclick = function (e) { if (e.target === p || e.target.id === 'pvSinoX') p.remove(); };
    var td = p.querySelector('#pvSinoTodas'); if (td) td.onclick = async function () { var ids = (msgsL || []).filter(function (m) { return !m.lida_em; }).map(function (m) { return m.id; }); if (ids.length) await sb.rpc('msg_lidas', { p_igreja: CFG.igreja, p_ids: ids }); td.remove(); carregaMsgs(); };
  }
  /* ---------- Notificações no celular ---------- */
  var PUSH_URL = CFG.url + '/functions/v1/push';
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pushPossivel() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function pushBotao() {
    if (!pushPossivel()) return '<p style="font-size:13px;color:#6b6b70;margin:6px 0">' + (/iPhone|iPad/.test(navigator.userAgent) ? 'Para receber notificações no iPhone, adicione o Portal à tela de início (Compartilhar › Adicionar à Tela de Início) e abra por lá.' : 'Este aparelho não recebe notificações.') + '</p>';
    if (Notification.permission === 'granted' && localStorage.getItem('pv-push') === '1') return '<p style="font-size:13px;color:#6b6b70;margin:6px 0">🔔 Notificações ativadas neste aparelho.</p>';
    if (Notification.permission === 'denied') return '<p style="font-size:13px;color:#6b6b70;margin:6px 0">As notificações estão bloqueadas neste aparelho. Libere nas configurações do navegador.</p>';
    return '<button type="button" class="pvPushAtivar" style="border:1px solid #0b0b0c;background:#ffdd32;color:#0b0b0c;border-radius:10px;padding:8px 14px;font:inherit;font-weight:600;margin:6px 0">🔔 Ativar notificações no celular</button>';
  }
  async function ativarPush() {
    var perm = await Notification.requestPermission(); if (perm !== 'granted') { alertaPv('Notificações não autorizadas'); return false; }
    var k = await fetch(PUSH_URL + '?acao=chave').then(function (r) { return r.json(); });
    var reg = await navigator.serviceWorker.ready;
    var sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(k.chave) });
    var j = sub.toJSON();
    await sb.from('push_subs').delete().eq('endpoint', j.endpoint);
    var r = await sb.from('push_subs').insert({ igreja_id: CFG.igreja, user_id: usuario && usuario.id, endpoint: j.endpoint, sub: j });
    if (r.error) { alertaPv('Não deu para ativar: ' + r.error.message); return false; }
    localStorage.setItem('pv-push', '1'); alertaPv('Notificações ativadas'); return true;
  }
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('.pvPushAtivar'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation();
    b.disabled = true; try { await ativarPush(); } catch (x) { alertaPv('Não deu para ativar: ' + (x.message || x)); }
    document.querySelectorAll('.pvPushBox').forEach(function (el) { el.innerHTML = pushBotao(); });
  }, true);
  /* o aparelho diz "ativado", mas a inscrição pode ter sumido ou ser de outra conta: aí o botão de ativar volta */
  async function confPush() {
    if (confPush.feito || !pushPossivel() || localStorage.getItem('pv-push') !== '1' || !usuario) return; confPush.feito = true;
    try {
      var reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(), tem = false;
      if (sub) { var r = await sb.from('push_subs').select('endpoint').eq('user_id', usuario.id).eq('endpoint', sub.endpoint); if (r.error) return; tem = (r.data || []).length > 0; }
      if (!tem) { localStorage.removeItem('pv-push'); document.querySelectorAll('.pvPushBox').forEach(function (el) { el.innerHTML = pushBotao(); }); }
    } catch (e) {}
  }
  window.pvMsgCard = function () { setTimeout(function () { carregaMsgs(true); confPush(); }, 0); return '<div class="pvPushBox" style="margin:0 0 8px">' + pushBotao() + '</div><section class="card" id="pvMsgs" style="margin:0 0 14px;display:none"></section>'; };
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('.pvMsgLida'); if (b) { ev.preventDefault(); ev.stopImmediatePropagation(); await sb.rpc('msg_lidas', { p_igreja: CFG.igreja, p_ids: [+b.dataset.id] }); carregaMsgs(); return; }
    var e = ev.target.closest && ev.target.closest('[data-pvmsg]'); if (!e) return; ev.preventDefault(); ev.stopImmediatePropagation();
    var para = String(e.dataset.pvmsg || '').split('|').filter(Boolean); if (!para.length) { alertaPv('Sem destinatário'); return; }
    e.disabled = true;
    var r = await sb.rpc('msg_enviar', { p_igreja: CFG.igreja, p_para: para, p_titulo: e.dataset.titulo || 'Mensagem', p_texto: e.dataset.texto || '', p_tipo: e.dataset.tipo || 'livre', p_ref: e.dataset.ref || null });
    if (r.error) { alertaPv('Não deu para enviar: ' + r.error.message); e.disabled = false; return; }
    e.textContent = '✓ Enviado pelo app'; alertaPv('Mensagem enviada pelo app');
    if (e.dataset.depois && window[e.dataset.depois]) try { window[e.dataset.depois](e); } catch (x) {}
  }, true);
  window.pvMinhaEscalaCard = function () {
 setTimeout(function () { carregaMinhaEsc(true).then(function (x) { var el = document.getElementById('pvMinhaEsc'); if (!el) return; var h = minhaEscalaHtml(x.e, x.c, true); el.innerHTML = h; el.style.display = h ? '' : 'none'; }); }, 0);
 return '<section id="pvMinhaEsc" aria-label="Minha escala" style="margin:0 0 18px;display:none"></section>';
  };
  var PASSOS_WZ = [
    { id: 'inicio', titulo: 'Atualize o seu cadastro', html: function (p) {
        return '<p>Olá, <b>' + escT(String(p.pessoa.nome || '').split(' ')[0]) + '</b>! Para fazer parte do Portal, precisamos que você confira e complete o seu cadastro. Leva uns 5 minutos.</p>' +
          '<ul class="passos" style="grid-template-columns:1fr"><li><span class="no"></span>Dados pessoais</li><li><span class="no"></span>Documentos (opcional)</li><li><span class="no"></span>Endereço</li><li><span class="no"></span>Na igreja</li><li><span class="no"></span>Sua Escalada</li><li><span class="no"></span>Família na igreja</li><li><span class="no"></span>Onde serve</li></ul>'; },
      salvar: function () { return Promise.resolve(); } },
    { id: 'pessoais', titulo: 'Dados pessoais', html: function (p) { var x = p.pessoa;
        return campo('Nome completo', 'nome', x.nome, 'required autocomplete="name"') + campo('Celular (com DDD)', 'celular', x.celular, 'type="tel" required') + campo('E-mail', 'email', x.email, 'type="email" required') +
          (x.nasc ? '<p class="rod" style="margin:0 0 12px">Data de nascimento: <b>' + escT(String(x.nasc).split('-').reverse().join('/')) + '</b></p>' : campoData('Data de nascimento', 'nasc', '')) +
          selecao('Sexo', 'sexo', [['F', 'Feminino'], ['M', 'Masculino']], x.sexo, 'Escolha', 'required') +
          selecao('Estado civil', 'estadoCivil', ['Solteiro(a)', 'Namorando', 'Noivo(a)', 'Casado(a)', 'União estável', 'Divorciado(a)', 'Viúvo(a)'], x.estadoCivil, 'Escolha', 'required') +
          campo('Profissão', 'profissao', x.profissao, '') + '<p class="rod" style="margin:0">Se mudar o nome, a mudança passa por validação antes de valer.</p>'; },
      salvar: function (f) {
        var d = { nome: f.get('nome'), celular: f.get('celular'), email: f.get('email'), nasc: f.get('nasc') || '', sexo: f.get('sexo'), estadoCivil: f.get('estadoCivil'), profissao: f.get('profissao') };
        if (String(d.nome || '').trim().indexOf(' ') < 0) return Promise.reject('Digite o nome completo.');
        if (String(d.celular || '').replace(/\D/g, '').length < 10) return Promise.reject('Digite o celular com DDD.');
        if (!/^\S+@\S+\.\S+$/.test(d.email || '')) return Promise.reject('Digite um e-mail válido.');
        return salvaWZ('pessoais', d); } },
    { id: 'documentos', titulo: 'Documentos', html: function (p) { var x = p.privado || {};
        return '<p>Estes campos são <b>opcionais</b>. Só o RH e a administração da igreja veem esses dados.</p>' + campo('CPF', 'cpf', x.cpf, 'inputmode="numeric" placeholder="000.000.000-00"') + campo('RG', 'rg', x.rg, '') + campo('Órgão emissor do RG', 'rgOrgao', x.rgOrgao, 'placeholder="SSP/SC"') +
          aviso('<b>Vai servir como voluntário?</b> Procure o RH da igreja: o termo de voluntário tem validade e precisa estar em dia. Para servir no <b>Play</b> (crianças), também é preciso entregar a certidão de antecedentes criminais.'); },
      salvar: function (f) { return salvaWZ('documentos', { cpf: f.get('cpf'), rg: f.get('rg'), rgOrgao: f.get('rgOrgao') }); } },
    { id: 'endereco', titulo: 'Endereço', html: function (p) { var x = p.privado || {};
        return '<p>Digite o CEP e o endereço aparece sozinho.</p>' + campo('CEP', 'cep', x.cep, 'inputmode="numeric" required placeholder="88900-000" id="wzCep"') + '<div class="er" id="wzCepMsg" style="margin:-6px 0 8px;min-height:0"></div>' +
          campo('Rua', 'rua', x.rua, 'required id="wzRua"') + campo('Número', 'numero', x.numero, 'required inputmode="numeric" id="wzNum"') + campo('Complemento', 'compl', x.compl, 'placeholder="Apto, bloco, casa…"') +
          campo('Bairro', 'bairro', x.bairro, 'required id="wzBairro"') + campo('Cidade', 'cidade', x.cidade, 'required id="wzCidade"') + campo('Estado (UF)', 'uf', x.uf, 'required maxlength="2" id="wzUf"'); },
      depois: function (d) {
        var cep = d.querySelector('#wzCep'), msg = d.querySelector('#wzCepMsg');
        cep.addEventListener('input', function () {
          var n = cep.value.replace(/\D/g, ''); if (n.length > 5) cep.value = n.slice(0, 5) + '-' + n.slice(5, 8);
          if (n.length !== 8) { msg.textContent = ''; return; }
          msg.textContent = 'Buscando o endereço…';
          fetch('https://viacep.com.br/ws/' + n + '/json/').then(function (r) { return r.json(); }).then(function (j) {
            if (j.erro) { msg.textContent = 'CEP não encontrado. Preencha o endereço à mão.'; return; }
            msg.textContent = '';
            d.querySelector('#wzRua').value = j.logradouro || ''; d.querySelector('#wzBairro').value = j.bairro || ''; d.querySelector('#wzCidade').value = j.localidade || ''; d.querySelector('#wzUf').value = j.uf || '';
            d.querySelector('#wzNum').focus();
          }).catch(function () { msg.textContent = 'Não consegui buscar o CEP agora. Preencha à mão.'; });
        });
      },
      salvar: function (f) { var d = {}; ['cep', 'rua', 'numero', 'compl', 'bairro', 'cidade', 'uf'].forEach(function (k) { d[k] = String(f.get(k) || '').trim(); }); d.uf = d.uf.toUpperCase();
        if (d.cep.replace(/\D/g, '').length !== 8) return Promise.reject('Digite o CEP com 8 números.');
        return salvaWZ('endereco', d); } },
    { id: 'vinculo', titulo: 'Na igreja', html: function (p) { var x = p.pessoa, pend = (p.validacoes || []).filter(function (v) { return v.tipo === 'vinculo' && v.status === 'pendente'; })[0];
        if (x.vinculoValidadoEm) return '<p>O seu vínculo com a igreja já foi validado:</p><div class="opc" style="cursor:default"><b>' + escT(x.vinculo) + '</b></div><p class="rod">Mudanças de vínculo acontecem pelo arrolamento, feito pela administração.</p>';
        return '<p>Como você se considera hoje na Verdade Igreja?</p>' + VINCULOS.map(function (v) { return '<label class="opc"><input type="radio" name="valor" value="' + escT(v) + '" required' + (pend && pend.dados && pend.dados.valor === v ? ' checked' : '') + '>' + escT(v) + '</label>'; }).join('') +
          campo('Desde quando? (ano)', 'desde', pend && pend.dados ? pend.dados.desde : '', 'inputmode="numeric" maxlength="4" placeholder="2020"') + campo('Observação (opcional)', 'obs', pend && pend.dados ? pend.dados.obs : '', '') +
          aviso('A sua resposta vai para validação da administração. Depois de validada, ela não pode mais ser alterada por aqui.') + (pend ? '<p class="rod" style="margin:0">Você já enviou: <b>' + escT(pend.dados.valor) + '</b> (aguardando validação).</p>' : ''); },
      salvar: function (f) { if (WZ.p.pessoa.vinculoValidadoEm) return Promise.resolve(); if (!f.get('valor')) return Promise.reject('Escolha uma opção.');
        return salvaWZ('vinculo', { valor: f.get('valor'), desde: f.get('desde'), obs: f.get('obs') }); } },
    { id: 'escalada', titulo: 'Sua Escalada', html: function (p) {
        var x = p.pessoa || {}, esc = x.escalada || {}, val = x.escaladaValidada || {}, pend = ((p.validacoes || []).filter(function (v) { return v.tipo === 'escalada' && v.status === 'pendente'; })[0] || {}).dados || {}, pm = {};
        (pend.marcados || []).forEach(function (m) { pm[m.k] = m; });
        return '<p>Marque os passos da Escalada que você <b>já fez</b>. Eles vão para validação da administração e, depois de validados, não podem mais ser alterados.</p>' +
          ESCALADA.map(function (e) {
            var k = e[0], feito = esc[k] && esc[k] !== 'nao' && esc[k] !== false, ok = !!val[k], pe = pm[k];
            if (ok) return '<div class="opc" style="cursor:default"><span class="ok" style="width:22px;height:22px;border-radius:50%;background:#ffdd32;display:grid;place-items:center;font-weight:700;font-size:13px">✓</span><span style="flex:1">' + escT(e[1]) + '</span><span class="rod" style="margin:0">validado</span></div>';
            return '<label class="opc" style="flex-wrap:wrap"><input type="checkbox" name="e_' + k + '"' + (feito || pe ? ' checked' : '') + '><span style="flex:1">' + escT(e[1]) + (pe ? ' <span class="rod" style="margin:0">(aguardando validação)</span>' : '') + '</span></label>';
          }).join('') +
          '<label class="fld" style="margin-top:10px">Observação (opcional)<input name="eobs" placeholder="Ex.: fiz o Fundamento em outra igreja"></label>'; },
      salvar: function (f) {
        var val = (WZ.p.pessoa || {}).escaladaValidada || {}, marc = [];
        ESCALADA.forEach(function (e) { if (!val[e[0]] && f.get('e_' + e[0])) marc.push({ k: e[0], nome: e[1] }); });
        return salvaWZ('escalada', { marcados: marc, obs: String(f.get('eobs') || '').trim() }); } },
    { id: 'familia', titulo: 'Família na igreja', html: function (p) {
        var ped = (p.pedidos || []).map(function (x) { return '<div class="opc" style="cursor:default;flex-wrap:wrap"><span style="flex:1"><b>' + escT(x.deNome) + '</b> disse que você é ' + escT(x.grau || 'familiar') + ' dela(e).</span><span style="display:flex;gap:6px"><button type="button" class="sec" style="width:auto;min-height:36px;margin:0;padding:0 12px" data-fam="nao" data-id="' + escT(x.id) + '">Não</button><button type="button" class="gbtn" style="width:auto;min-height:36px;padding:0 14px;font-size:14px" data-fam="sim" data-id="' + escT(x.id) + '">Confirmar</button></span></div>'; }).join('');
        var lista = (p.familia || []).filter(function (x) { return WZ.remover.indexOf(x.id) < 0; }).map(function (x) { return '<div class="opc" style="cursor:default"><span style="flex:1"><b>' + escT(x.paraNome) + '</b><br><span class="rod" style="margin:0">' + escT(x.grau) + ' · ' + (x.moraJunto ? 'mora junto' : 'não mora junto') + ' · ' + escT({ confirmado: 'confirmado', aguardando: 'aguardando confirmação', aguardando_cadastro: 'aguardando o cadastro dela(e) no Portal', sem_cadastro: 'aguardando o cadastro dela(e) no Portal', recusado: 'não confirmado' }[x.status] || '') + '</span></span><button type="button" class="lnk2" style="margin:0" data-famrem="' + escT(x.id) + '">Tirar</button></div>'; }).join('') +
          WZ.novos.map(function (x, i) { return '<div class="opc" style="cursor:default"><span style="flex:1"><b>' + escT(x.nome) + '</b><br><span class="rod" style="margin:0">' + escT(x.grau) + ' · ' + (x.moraJunto ? 'mora junto' : 'não mora junto') + ' · ' + (x.para ? 'novo' : 'aguardando o cadastro dela(e) no Portal') + '</span></span><button type="button" class="lnk2" style="margin:0" data-famnovo="' + i + '">Tirar</button></div>'; }).join('');
        return '<p>Cadastre só os familiares que <b>frequentam a Verdade Igreja</b>.</p>' + (ped ? '<p><b>Confirme os seus familiares:</b></p>' + ped : '') + '<p><b>Sua família na igreja</b></p>' + (lista || '<p class="rod" style="margin:0 0 12px">Nenhum familiar ainda.</p>') +
          '<div style="border:1px dashed #c4c4cc;border-radius:12px;padding:12px;margin:8px 0 12px" id="wzFamAdd"><p style="margin:0 0 8px"><b>Adicionar familiar</b></p>' +
          campo('Celular do familiar', 'fcel', '', 'type="tel" id="wzFcel" placeholder="(48) 99999-9999"') + '<button type="button" class="sec" id="wzFbusca" style="margin:0 0 10px">Procurar</button><div id="wzFres"></div></div>' +
          '<label class="opc"><input type="checkbox" name="semfam">Não tenho familiares que frequentam a igreja</label>'; },
      depois: function (d) {
        d.querySelectorAll('[data-fam]').forEach(function (b) { b.onclick = function () {
          var ok = b.dataset.fam === 'sim', id = b.dataset.id;
          var fim = function () { WZ.p.pedidos = WZ.p.pedidos.filter(function (x) { return x.id !== id; }); passoWZ(); };
          if (WZ.demo) { fim(); return; }
          sb.rpc('familia_responder', { p_id: id, p_ok: ok }).then(fim); }; });
        d.querySelectorAll('[data-famrem]').forEach(function (b) { b.onclick = function () { WZ.remover.push(b.dataset.famrem); passoWZ(); }; });
        d.querySelectorAll('[data-famnovo]').forEach(function (b) { b.onclick = function () { WZ.novos.splice(+b.dataset.famnovo, 1); passoWZ(); }; });
        var res = d.querySelector('#wzFres');
        function formFam(pessoa) {
          res.innerHTML = (pessoa ? '<p style="margin:0 0 8px">Familiar: <b>' + escT(pessoa.nome) + '</b></p>' : campo('Nome completo do familiar', 'fnome', '', 'id="wzFnome"')) +
            selecao('Grau de parentesco', 'fgrau', GRAUS, '', 'Escolha', 'id="wzFgrau"') +
            '<p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#3f3f46">Mora junto com você?</p><label class="opc"><input type="radio" name="fmora" value="1">Sim, mora junto</label><label class="opc"><input type="radio" name="fmora" value="0">Não</label>' +
            '<button type="button" class="gbtn" id="wzFadd" style="margin-top:6px">Adicionar à família</button>';
          res.querySelector('#wzFadd').onclick = function () {
            var grau = res.querySelector('#wzFgrau').value, mora = res.querySelector('input[name=fmora]:checked'), nome = pessoa ? pessoa.nome : String((res.querySelector('#wzFnome') || {}).value || '').trim();
            if (!pessoa && (!nome || nome.indexOf(' ') < 0)) { erroEm(d, 'Digite o nome completo do familiar (nome e sobrenome).'); return; }
            if (!grau) { erroEm(d, 'Escolha o grau de parentesco.'); return; }
            if (!mora) { erroEm(d, 'Responda se mora junto.'); return; }
            WZ.novos.push({ para: pessoa ? pessoa.pessoa_id : '', nome: nome, tel: d.querySelector('#wzFcel').value, grau: grau, moraJunto: mora.value === '1' }); passoWZ();
          };
        }
        d.querySelector('#wzFbusca').onclick = function () {
          var cel = d.querySelector('#wzFcel').value; erroEm(d, '');
          if (cel.replace(/\D/g, '').length < 10) { erroEm(d, 'Digite o celular do familiar com DDD.'); return; }
          var mostra = function (lista) {
            if (!lista.length) { formFam(null); res.insertAdjacentHTML('afterbegin', '<p class="rod" style="margin:0 0 8px">Essa pessoa ainda não está no Portal. Digite o nome completo: quando ela se cadastrar, já aparece ligada a você.</p>'); return; }
            res.innerHTML = '<p style="margin:0 0 8px">É esta pessoa?</p><p class="rod" style="margin:0 0 8px">O nome completo aparece quando ela confirmar.</p>' + lista.map(function (x, i) { return '<button type="button" class="sec" style="margin:0 0 6px;text-align:left;padding:0 12px" data-fpick="' + i + '">' + escT(x.nome) + '</button>'; }).join('') + '<button type="button" class="lnk2" style="margin:4px 0 0" id="wzFnenhum">Não é nenhuma destas</button>';
            res.querySelectorAll('[data-fpick]').forEach(function (b) { b.onclick = function () { formFam(lista[+b.dataset.fpick]); }; });
            res.querySelector('#wzFnenhum').onclick = function () { formFam(null); };
          };
          if (WZ.demo) { mostra([{ pessoa_id: 'x', nome: 'Ana P.' }]); return; }
          sb.rpc('familia_procurar', { p_cel: cel }).then(function (r) { if (r.error) { erroEm(d, eMuitas(r.error) ? MUITAS : 'Não consegui procurar agora. Tente de novo.'); return; } mostra(r.data || []); });
        };
      },
      salvar: function (f) {
        var tem = (WZ.p.familia || []).length - WZ.remover.length + WZ.novos.length;
        if (!tem && !f.get('semfam')) return Promise.reject('Adicione um familiar ou marque que não tem familiares na igreja.');
        if (!WZ.novos.length && !WZ.remover.length) return Promise.resolve();
        return salvaWZ('familia', { novos: WZ.novos, remover: WZ.remover }).then(function () { WZ.novos = []; WZ.remover = []; }); } },
    { id: 'servico', titulo: 'Onde você serve', html: function (p) {
        if (!p.servicoAgrupado) { p.servico = agrupaServico(p.servico || []); p.servicoAgrupado = true; }
        var it = (p.servico || []).map(function (s, i) {
          var t = s.tipo === 'responsavelArea' ? 'Responsável pela base <b>' + escT(s.area) + '</b><br><span class="rod" style="margin:0">' + escT(s.ministerios.join(', ')) + '</span>' : descGrupo(s);
          return '<div class="opc" style="cursor:default;flex-wrap:wrap"><span style="flex:1">' + t + '</span><span style="display:flex;gap:10px"><label style="display:flex;gap:4px;align-items:center"><input type="radio" name="s' + i + '" value="1" checked>Certo</label><label style="display:flex;gap:4px;align-items:center"><input type="radio" name="s' + i + '" value="0">Não</label></span></div>'; }).join('');
        return (it ? '<p>É isso que o Portal tem sobre onde você serve. Confira:</p>' + it : '<p>Não encontramos você em nenhum ministério ou time no Portal.</p>') +
          selecao('Quer servir em outro ministério?', 'novoMin', p.ministerios || [], '', 'Não, por enquanto') +
          '<label class="fld">Observação<textarea name="obs" rows="3" style="display:block;width:100%;box-sizing:border-box;margin-top:6px;border:1px solid #d4d4d8;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px" placeholder="Ex.: saí do time 3, mudei para a noite, quero ajudar no Louvor…"></textarea></label>' +
          aviso('Qualquer mudança do que está no Portal vai para validação da administração antes de valer.'); },
      salvar: function (f) {
        var nao = []; (WZ.p.servico || []).forEach(function (s, i) { if (f.get('s' + i) === '0') { if (s.itens) nao = nao.concat(s.itens); else nao.push(s); } });
        var novo = f.get('novoMin') || '', obs = String(f.get('obs') || '').trim();
        return salvaWZ('servico', { tudoCerto: !nao.length && !novo && !obs ? 'true' : 'false', naoConfere: nao, novoMinisterio: novo, obs: obs }); } },
    { id: 'hub', titulo: 'Hub', html: function (p) {
        var H = p.hubs || { meus: [], todos: [] }, meus = H.meus || [], tem = meus.length > 0;
        var rad = function (n, v, t, ck) { return '<label style="display:flex;gap:6px;align-items:center"><input type="radio" name="' + n + '" value="' + v + '"' + (ck ? ' checked' : '') + '>' + t + '</label>'; };
        return '<p>Você participa de um Hub?</p><div style="display:flex;gap:18px;margin:0 0 14px">' + rad('emHub', 'sim', 'Sim', tem) + rad('emHub', 'nao', 'Não', !tem) + '</div>' +
          '<div id="wzHubSim"' + (tem ? '' : ' style="display:none"') + '>' +
          (tem ? '<p>No Portal você está ' + (meus.length > 1 ? 'nestes Hubs' : 'neste Hub') + '. Confira:</p>' + meus.map(function (h, i) {
            return '<div class="opc" style="cursor:default;flex-wrap:wrap"><span style="flex:1">' + escT(h.nome) + '</span><span style="display:flex;gap:10px">' + rad('h' + i, '1', 'Estou', true) + rad('h' + i, '0', 'Saí', false) + '</span></div>'; }).join('') : '') +
          selecao(tem ? 'Está em outro Hub que não aparece aqui?' : 'Em qual Hub você está?', 'novoHub', (H.todos || []).filter(function (h) { return !meus.some(function (m) { return m.id === h.id; }); }).map(function (h) { return [h.id, h.nome]; }), '', tem ? 'Não, só esses' : 'Escolha o Hub') +
          '</div><label class="fld">Observação<textarea name="obsHub" rows="2" style="display:block;width:100%;box-sizing:border-box;margin-top:6px;border:1px solid #d4d4d8;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px" placeholder="Ex.: mudei de Hub, quero entrar em um Hub…"></textarea></label>' +
          aviso('Qualquer mudança do que está no Portal vai para validação da administração antes de valer.'); },
      depois: function (d) {
        var box = d.querySelector('#wzHubSim');
        d.querySelectorAll('input[name=emHub]').forEach(function (r) { r.onchange = function () { box.style.display = r.value === 'sim' && r.checked ? '' : 'none'; }; });
      },
      salvar: function (f) {
        var H = WZ.p.hubs || { meus: [] }, em = f.get('emHub'), sair = [];
        if (!em) return Promise.reject('Responda se você participa de um Hub.');
        if (em === 'sim') (H.meus || []).forEach(function (h, i) { if (f.get('h' + i) === '0') sair.push(h); });
        var novo = em === 'sim' ? (f.get('novoHub') || '') : '';
        if (em === 'sim' && !(H.meus || []).length && !novo) return Promise.reject('Escolha em qual Hub você está.');
        var dados = { emHub: em, sair: sair, novo: novo, obs: String(f.get('obsHub') || '').trim() };
        if (WZ.demo) return Promise.resolve();
        return sb.rpc('perfil_hub_salvar', { p_dados: dados }).then(function (r) { if (r.error) throw r.error; }); } },
    { id: 'fim', titulo: 'Tudo certo!', html: function (p) {
        return '<p>Obrigado! O seu cadastro foi atualizado.</p><p class="rod">O que precisa de validação (vínculo, mudanças em onde serve ou no nome) vai para a administração. Você pode acompanhar pelo Portal.</p>' + (WZ.demo ? aviso('Esta foi uma <b>prévia</b>: nada foi salvo.') : ''); },
      salvar: function () { return salvaWZ('concluir', {}); } }
  ];
  function passoWZ(msg) {
    var LST = WZ.lista || PASSOS_WZ, P = LST[WZ.i], n = LST.length, ult = WZ.i === n - 1;
    var barra = '<div style="display:flex;gap:4px;margin:0 0 14px">' + LST.map(function (x, j) { return '<span style="flex:1;height:4px;border-radius:4px;background:' + (j <= WZ.i ? '#0b0b0c' : '#e1e1e4') + '"></span>'; }).join('') + '</div>';
    var d = tela((WZ.demo ? '<div style="background:#ffdd32;color:#0b0b0c;border-radius:8px;padding:6px 10px;font-size:13px;font-weight:600;margin:0 0 12px">Prévia do primeiro acesso · nada é salvo</div>' : '') + barra +
      '<span class="chip">Etapa ' + (WZ.i + 1) + ' de ' + n + '</span><h1>' + escT(P.titulo) + '</h1><form id="wzF" novalidate>' + P.html(WZ.p) +
      '<button class="gbtn" type="submit" style="margin-top:6px">' + (WZ.i === 0 && !WZ.lista ? 'Começar' : ult ? (WZ.demo ? 'Fechar prévia' : 'Entrar no Portal') : 'Salvar e continuar') + '</button></form><div class="er">' + escT(msg || '') + '</div>' +
      (WZ.i > 0 && !ult ? '<button type="button" class="lnk2" id="wzVolta">Voltar</button>' : '') + (WZ.demo && !ult ? ' <button type="button" class="lnk2" id="wzSai" style="margin-left:14px">Sair da prévia</button>' : ''));
    var main = d.querySelector('.main'); if (main) main.scrollTop = 0;
    if (P.depois) P.depois(d);
    var v = d.querySelector('#wzVolta'); if (v) v.onclick = function () { WZ.i--; passoWZ(); };
    var sx = d.querySelector('#wzSai'); if (sx) sx.onclick = function () { esconde(); };
    d.querySelector('#wzF').onsubmit = function (ev) {
      ev.preventDefault();
      var f = this, bt = f.querySelector('button[type=submit]');
      var faltando = Array.prototype.filter.call(f.querySelectorAll('[required]'), function (el) { return el.type === 'radio' ? !f.querySelector('input[name="' + el.name + '"]:checked') : !String(el.value || '').trim(); });
      if (faltando.length && !WZ.demo) { erroEm(d, 'Preencha os campos obrigatórios.'); faltando[0].focus(); return; }
      bt.disabled = true; erroEm(d, '');
      Promise.resolve().then(function () { return WZ.demo ? 'ok' : P.salvar(new FormData(f)); }).then(function () {
        if (ult) { if (WZ.demo) esconde(); else { try { localStorage.removeItem('pv-papel'); } catch (e) {} location.reload(); } return; }
        WZ.i++; passoWZ();
      }).catch(function (e) { bt.disabled = false; erroEm(d, typeof e === 'string' ? e : 'Não consegui salvar agora. Tente de novo.'); });
    };
  }

  /* ---------- perfis Voluntário / Membro / Visitante: abas da tela da pessoa ---------- */
  function quadroPessoa(d, p) {
    sb.rpc('meu_quadro', { p_igreja: CFG.igreja }).then(function (r) {
      var q = r && !r.error && r.data; if (!q) return;
      var acc = q.acc || {}, pode = function (k) { return acc[k] && acc[k] !== 'n'; };
      var abas = [['inicio', 'Início']];
      if ((pode('escala') || pode('ministerios')) && ((q.escalas || []).length || (q.ministerios || []).length)) abas.push(['min', 'Meu ministério']);
      if (pode('agenda')) abas.push(['ag', 'Agenda']);
 if (pode('membros')) abas.push(['cad', 'Meu cadastro']); // sempre na ponta direita
      if (abas.length < 2) return;
 var chip = d.querySelector('.chip'); if (chip && q.perfil === 'voluntario' && !/Voluntário/.test(chip.textContent)) chip.textContent = chip.textContent + ' · Voluntário';
      var h1 = d.querySelector('.ap-top');
      var IC = { inicio: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', cad: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', min: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', ag: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', esc: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 14l3 3 5-6"/>' };
      var sv = function (k) { return '<svg viewBox="0 0 24 24">' + IC[k] + '</svg>'; };
      var temEsc = (q.escalas || []).length > 0;
      var lista = abas.slice(); if (temEsc) lista.splice(Math.min(2, lista.length), 0, ['esc', '']);
      var nav = document.createElement('nav'); nav.id = 'pvApBot'; nav.setAttribute('aria-label', 'Navegação');
      nav.innerHTML = lista.map(function (a2, i) { return a2[0] === 'esc' ? '<button type="button" class="ctr" data-pva="esc" aria-label="Minha escala">' + sv('esc') + '</button>' : '<button type="button" data-pva="' + a2[0] + '"' + (i ? '' : ' class="on"') + '>' + sv(a2[0]) + '<span>' + escT(a2[1] === 'Meu cadastro' ? 'Cadastro' : a2[1] === 'Meu ministério' ? 'Ministério' : a2[1]) + '</span></button>'; }).join('');
      var ob = document.getElementById('pvApBot'); if (ob) ob.remove(); document.body.appendChild(nav);
      var alvo = document.createElement('div'); alvo.id = 'pvAbaC'; alvo.style.display = 'none'; h1.parentNode.insertBefore(alvo, h1.nextSibling);
      var inicio = Array.prototype.slice.call(d.querySelectorAll('#pvAbaC ~ *')).filter(function (el) { return el.id !== 'pvSairP'; });
      var me = String(p.nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      var nl = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); };
      var nomeH = function (s) { return nl(s) === me ? '<b>' + escT(s) + '</b>' : escT(s); };
      function htmlAba(k) {
        if (k === 'cad') {
 return cadastroHtml(p) + '<button type="button" class="sec" id="pvAtuCad" style="margin:0">Atualizar meus dados</button>';
        }
        if (k === 'min') {
          var ms = (q.ministerios || []).map(function (m) { var L = [m.resp].concat(m.lideres || []).filter(Boolean); return '<div style="border-top:1px solid #e6e6ea;padding:8px 0"><b>' + escT(m.nome) + '</b>' + (m.area ? ' <span style="color:#6b6b70;font-size:13px">· ' + escT(m.area) + '</span>' : '') + (L.length ? '<div style="font-size:14px">Liderança: ' + L.filter(function (x, i) { return L.indexOf(x) === i; }).map(escT).join(', ') + '</div>' : '') + '</div>'; }).join('');
          var es = (q.escalas || []).map(function (e) {
            var linhas = e.linhas || [], t = '';
            ['m', 'n'].forEach(function (k2) {
              var rows = [];
              for (var j = 0; j < 6; j++) { var ns = linhas.map(function (l) { return ((l[k2] || [])[j] || '').trim() ? (l.funcao && linhas.length > 1 ? l.funcao + ': ' : '') + nomeH(String(l[k2][j]).trim()) : ''; }).filter(Boolean); if (ns.length) rows.push('<li><b>Time ' + (j + 1) + '</b> · ' + ns.join(', ') + '</li>'); }
              if (rows.length) t += '<div style="font-size:13px;color:#6b6b70;margin:6px 0 2px">' + (k2 === 'm' ? 'Manhã' : 'Noite') + '</div><ul style="margin:0 0 4px 18px;padding:0">' + rows.join('') + '</ul>';
            });
            var lid = e.lider || {}; return '<details style="border-top:1px solid #e6e6ea;padding:8px 0"><summary style="cursor:pointer"><b>' + escT(e.nome) + '</b>' + ((lid.manha || lid.noite) ? ' <span style="font-size:13px;color:#6b6b70">· líder: ' + escT([lid.manha, lid.noite].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(' / ')) + '</span>' : '') + '</summary>' + t + '</details>';
          }).join('');
          return '<h2 style="font-size:18px;margin:4px 0 6px">Meus ministérios</h2>' + (ms || '<p style="color:#6b6b70">Nenhum ministério encontrado.</p>') + (es ? '<h2 style="font-size:18px;margin:14px 0 6px">Escala dos meus ministérios</h2><p style="font-size:13px;color:#6b6b70;margin:0 0 4px">Toque no ministério para ver quem serve em cada time.</p>' + es : '');
        }
        if (k === 'ag') return '<h2 style="font-size:18px;margin:4px 0 6px">Agenda</h2><p style="color:#6b6b70">A agenda da igreja vai aparecer aqui.</p>';
        return '';
      }
      nav.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-pva]'); if (!b) return; var k = b.dataset.pva;
        if (k === 'esc') { k = 'inicio'; b = nav.querySelector('[data-pva=inicio]'); setTimeout(function () { var x = document.getElementById('apDatas'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }
        nav.querySelectorAll('[data-pva]').forEach(function (x) { if (!x.classList.contains('ctr')) x.classList.toggle('on', x === b); });
        inicio.forEach(function (el) { el.style.display = k === 'inicio' ? '' : 'none'; });
        alvo.style.display = k === 'inicio' ? 'none' : ''; alvo.innerHTML = htmlAba(k);
        var at = alvo.querySelector('#pvAtuCad'); if (at) at.onclick = function () { abrePrimeiroAcesso(false, ''); };
      });
    });
  }
 function caminhoHtml(p) {
 var feitos = PASSOS_P.filter(function (x) { return x[1](p); }).length, tot = PASSOS_P.length;
 return '<div class="lbl">Seu caminho na Verdade Igreja</div><div class="big">' + feitos + ' de ' + tot + ' passos</div><div class="ap-bar"><i style="width:' + Math.round(feitos / tot * 100) + '%"></i></div>' +
 '<ul class="passos">' + PASSOS_P.map(function (x) { var ok = x[1](p); return '<li>' + (ok ? '<span class="ok">✓</span>' : '<span class="no"></span>') + escT(x[0]) + '</li>'; }).join('') + '</ul>';
 }
 function cadastroHtml(p) {
 var m = String(p.nasc || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
 var li = function (l, v) { return '<div style="border-top:1px solid #e6e6ea;padding:8px 0"><div style="font-size:13px;color:#6b6b70">' + l + '</div><div>' + escT(v || '—') + '</div></div>'; };
 return '<h2 style="font-size:18px;margin:4px 0 6px">Meu cadastro</h2>' + li('Nome completo', p.nome) + li('Celular', p.celular) + li('E-mail', p.email) + li('Nascimento', m ? m[3] + '/' + m[2] + '/' + m[1] : p.nasc) + li('Vínculo', TIPOS[p.tipoPortal] || 'Visitante') + li('Hub', p.hub) +
 '<p style="font-size:13px;color:#6b6b70;margin:10px 0">Documentos e endereço ficam só com o RH. Mudanças passam pela conferência da administração.</p>';
 }
 /* Início do Portal: mesmo topo da tela da pessoa, para todos os perfis */
 var meusP = null;
 function meusDados() {
 if (!meusP) meusP = Promise.resolve(sb.rpc('meus_dados')).then(function (r) { if (r.error) { meusP = null; return null; } return r.data || null; }, function () { meusP = null; return null; });
 return meusP;
 }
 window.pvTopo = function (nome, perfil, data, extra) {
 return '<div class="ap-home"><div class="ap-top"><h1 style="flex:1;margin:0;font-weight:400"><span class="ap-oi" style="display:block">Olá' + (nome ? ',' : '!') + '</span>' + (nome ? '<span class="ap-nome" style="display:block">' + escT(nome) + '!</span>' : '') + '</h1>' + extra + '</div>' +
 '<div style="margin:-14px 0 18px">' + (perfil ? '<span class="chip">' + escT(perfil) + '</span>' : '') + '<div class="ap-dt">' + escT(data) + '</div></div>' +
 '<div class="ap-duo"><div class="ap-cam" id="pvCam"></div>' + window.pvMinhaEscalaCard() + '</div></div>';
 };
 window.pvMeuCadastro = function () {
 var box = document.getElementById('mbox'), md = document.getElementById('modal'); if (!box || !md) return;
 var fecha = '<div style="display:flex;justify-content:flex-end"><button class="x" data-a="mFechar" aria-label="Fechar">×</button></div>';
 box.innerHTML = '<div style="padding:18px 20px">' + fecha + '<p>Carregando…</p></div>'; md.hidden = false;
 meusDados().then(function (p) {
 box.innerHTML = '<div style="padding:18px 20px">' + fecha + (p ? cadastroHtml(p) + '<button type="button" class="btn pri" id="pvAtuCadP" style="width:100%">Atualizar meus dados</button>' + (PRIV && PRIV.ligado ? '<button type="button" class="btn" id="pvPrivM" style="width:100%;margin-top:8px">Meus dados e privacidade</button>' : '') : '<h2>Meu cadastro</h2><p>' + (meusP ? 'Não encontramos o seu cadastro. Fale com a administração.' : 'Não consegui carregar agora. Feche e tente de novo.') + '</p>') + '</div>';
 var bp = document.getElementById('pvPrivM'); if (bp) bp.onclick = function () { md.hidden = true; window.pvPrivMeus(); };
 var b = document.getElementById('pvAtuCadP');
 if (b) b.onclick = function () { b.disabled = true; sb.rpc('meu_perfil').then(function (r) { if (r.error || !r.data) { b.disabled = false; alertaPv('Não consegui abrir agora. Tente de novo.'); return; } md.hidden = true; abrePrimeiroAcesso(false, ''); }); };
 });
 };
  function telaPessoa(dados) {
    function mostra(p) {
      if (!p) { telaCelular('Não encontramos o seu cadastro. Tente de novo.'); return; }
      var d = tela('<div class="ap-top"><div><div class="ap-oi">Olá,</div><div class="ap-nome">' + escT(String(p.nome || '').split(' ')[0]) + '!</div><span class="chip">' + escT(TIPOS[p.tipoPortal] || 'Visitante') + '</span></div></div>' +
        '<h1 style="position:absolute;left:-9999px">Olá</h1>' +
 '<div class="ap-cam">' + caminhoHtml(p) + '</div>' +
        '<div id="pvMinhaEscP"></div><div id="pvMsgsP"></div><div class="pvPushBox">' + pushBotao() + '</div><button class="sec" id="pvPrivB" style="display:none;margin-top:16px">Meus dados e privacidade</button><button class="sec" id="pvSairP" style="margin-top:16px">Sair</button>');
      d.classList.add('app');
      carregaMsgs(); quadroPessoa(d, p);
      d.querySelector('#pvSairP').onclick = function () { user.sair(); };
      var pb = d.querySelector('#pvPrivB'); if (pb) pb.onclick = window.pvPrivMeus; if (!dados) privConfere(); privBotao();
      carregaMinhaEsc().then(function (x) { var el = d.querySelector('#pvMinhaEscP'); if (el) el.innerHTML = minhaEscalaHtml(x.e, x.c, true); });
    }
    if (dados) { mostra(dados); return; }
    tela('<h1>Carregando…</h1>');
    sb.rpc('meus_dados').then(function (r) { var p = r.error ? null : r.data; var falta = etapasFaltando(p); if (p && falta !== false && !telaPessoa.jaTentou) { telaPessoa.jaTentou = true; abrePrimeiroAcesso(false, falta || ''); return; } mostra(p); });
  }

  if (/[?&]previa=login/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { pedeLogin(); }); }
  if (/[?&]previa=semacesso/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { semAcesso('exemplo@gmail.com'); }); }
  if (/[?&]previa=celular/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { telaCelular(); }); }
  if (/[?&]previa=escolher/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { telaEscolher([{ pessoa_id: 'x', nome: 'Ana P.' }, { pessoa_id: 'y', nome: 'João P.' }]); }); }
  if (/[?&]previa=cadastro/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { telaCadastro(); }); }
  if (/[?&]previa=primeiroacesso/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { abrePrimeiroAcesso(true); }); }
  if (/[?&]previa=pessoa/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { telaPessoa({ nome: 'Ana Paula Souza', tipoPortal: 'membro', dataVisita: '2025-03-02', batismo: true, escalada: { batismo: true }, hub: 'Hub Mulheres' }); }); }
  /* ---------- sessão e papel ---------- */
  var sessaoP = null, papel = null, usuario = null, meuId = null, souMaior = false;
  function pronto() {
    if (sessaoP) return sessaoP;
    if (/[?&]previa=/.test(location.search)) return (sessaoP = new Promise(function () {}));
    sessaoP = new Promise(function (resolve) {
      function tenta() {
        sb.auth.getSession().then(function (r) {
          var s = r.data && r.data.session;
          if (!s) { pedeLogin(); return; }
          usuario = s.user;
          var guardado = null; try { guardado = JSON.parse(localStorage.getItem('pv-papel') || 'null'); } catch (e) {}
          var jaFoi = false;
          if (guardado && guardado.u === s.user.id && guardado.p === 'pessoa') { papel = 'pessoa'; jaFoi = true; telaPessoa(); }
          else if (guardado && guardado.u === s.user.id && guardado.p && 'e' in guardado) { papel = guardado.p; meuId = guardado.e || null; esconde(); poeSair(); jaFoi = true; resolve(s); previaAuto(); }
          sb.from('usuarios').select('papel,equipe_id,maior').eq('igreja_id', CFG.igreja).eq('user_id', s.user.id).maybeSingle().then(function (q) {
            if (q.error && jaFoi) return;
            if (q.error || !q.data) { try { localStorage.removeItem('pv-papel'); } catch (e) {} if (jaFoi) { window.pvLimpaAparelho().then(function () { location.reload(); }); return; } if (s.user.is_anonymous) { ACESSO.emailGoogle = ''; telaCelular(); } else semAcesso(s.user.email); return; }
            if (q.data.papel === 'pessoa') { try { localStorage.setItem('pv-papel', JSON.stringify({ u: s.user.id, p: 'pessoa', e: null })); } catch (e) {} if (!jaFoi) telaPessoa(); return; }
            try { localStorage.setItem('pv-papel', JSON.stringify({ u: s.user.id, p: q.data.papel, e: q.data.equipe_id || null })); } catch (e) {}
            if (jaFoi) { souMaior = !!q.data.maior; window.PV_MAIOR = souMaior; setTimeout(window.pvAvisosLogin, 2500); if (q.data.papel !== papel || (q.data.equipe_id || null) !== meuId) location.reload(); return; }
            papel = q.data.papel; meuId = q.data.equipe_id || null; souMaior = !!q.data.maior; window.PV_MAIOR = souMaior; esconde(); poeSair(); resolve(s); previaAuto(); setTimeout(window.pvAvisosLogin, 2500); setTimeout(window.pvLidPendLogin, 3000);
          });
        });
      }
      sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_IN' && !usuario) tenta(); if (ev === 'SIGNED_OUT' && usuario) location.reload(); });
      tenta();
    });
    return sessaoP;
  }

  /* Líder com visão limitada: os campos de nome com lista de sugestões procuram no cadastro geral só pelo nome. */
  var buscaT = null;
  document.addEventListener('input', function (ev) {
    var t = ev.target; if (!t || !t.getAttribute || !t.getAttribute('list')) return;
    var e = window.PV_ESC; if (!e || e.tudoVer) return;
    var q = String(t.value || '').trim(); if (q.length < 3) return;
    clearTimeout(buscaT);
    buscaT = setTimeout(function () {
      sb.rpc('pessoas_nomes', { p_igreja: CFG.igreja, p_q: q }).then(function (r) {
        var dl = document.getElementById(t.getAttribute('list')); if (!dl || !r || !r.data) return;
        var tem = new Set(Array.from(dl.options).map(function (o) { return o.value; }));
        r.data.forEach(function (x) { if (x.nome && !tem.has(x.nome)) { var o = document.createElement('option'); o.value = x.nome; dl.appendChild(o); tem.add(x.nome); } });
      });
    }, 300);
  }, true);

  /* ---------- banco: coleções ao vivo ---------- */
  var cache = {};          // colecao -> Map(id -> data)
  var ouvC = {};           // colecao -> Set(fn)
  var ouvD = {};           // 'col/id' -> Set(fn)
  var carregado = null;
  function mapa(c) { return cache[c] || (cache[c] = new Map()); }
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function snapC(c) {
    var docs = []; mapa(c).forEach(function (v, id) { docs.push({ id: id, exists: true, data: function () { return clone(v); } }); });
    return { docs: docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false } };
  }
  function snapD(c, id) { var m = mapa(c), ex = m.has(id), v = m.get(id); return { id: id, exists: ex, data: function () { return ex ? clone(v) : undefined; }, metadata: { fromCache: false } }; }
  var fila = new Set(), agendado = false;
  /* avisa o app dos dados novos; a tela é desenhada uma vez só no fim (PV_LOTE) */
  function chama(fn, v) { window.PV_LOTE = (window.PV_LOTE || 0) + 1; try { fn(v); } finally { window.PV_LOTE--; } }
  function avisa(c, id) {
    fila.add(c + '\u0000' + id);
    if (agendado) return; agendado = true;
    setTimeout(function () {
      agendado = false; var L = Array.from(fila); fila.clear(); var cs = new Set();
      L.forEach(function (k) { var p = k.split('\u0000'); cs.add(p[0]); (ouvD[p[0] + '/' + p[1]] || new Set()).forEach(function (fn) { try { chama(fn, snapD(p[0], p[1])); } catch (e) { console.error(e); } }); });
      cs.forEach(function (c) { (ouvC[c] || new Set()).forEach(function (fn) { try { chama(fn, snapC(c)); } catch (e) { console.error(e); } }); });
    }, 30);
  }
  /* Guarda uma cópia dos dados no aparelho (IndexedDB) para abrir na hora; depois busca só o que mudou. */
  var IDBK = 'docs-' + CFG.igreja, marca = '';
  function idb() {
    return new Promise(function (ok, no) {
      try { var q = indexedDB.open('portal-verdade', 1); q.onupgradeneeded = function () { q.result.createObjectStore('kv'); }; q.onsuccess = function () { ok(q.result); }; q.onerror = function () { no(q.error); }; } catch (e) { no(e); }
    });
  }
  function idbLe() { return idb().then(function (d) { return new Promise(function (ok) { var r = d.transaction('kv').objectStore('kv').get(IDBK); r.onsuccess = function () { ok(r.result || null); }; r.onerror = function () { ok(null); }; }); }).catch(function () { return null; }); }
  var gravaT = null;
  function idbGrava() {
    clearTimeout(gravaT);
    gravaT = setTimeout(function () {
      var L = []; Object.keys(cache).forEach(function (c) { cache[c].forEach(function (v, id) { L.push([c, id, v]); }); });
      idb().then(function (d) { d.transaction('kv', 'readwrite').objectStore('kv').put({ marca: marca, user: usuario && usuario.id, esc: escHash, escopo: window.PV_ESC || null, linhas: L }, IDBK); }).catch(function () {});
    }, 1500);
  }
  window.pvLimpaAparelho = function () { return idb().then(function (d) { return new Promise(function (ok) { var t = d.transaction('kv', 'readwrite'); t.objectStore('kv').clear(); t.oncomplete = ok; t.onerror = ok; }); }).catch(function () {}); };
  function poe(x) { mapa(x.colecao).set(x.id, x.data); if (x.atualizado_em && x.atualizado_em > marca) marca = x.atualizado_em; }
  async function quantos() {
    var r = await sb.from('docs').select('id', { count: 'exact', head: true }).eq('igreja_id', CFG.igreja);
    if (r.error || r.count == null) throw (r.error || new Error('contagem'));
    return r.count;
  }
  async function baixa(desde) {
    var de = 0, passo = 1000, todos = [];
    if (!desde) { // primeira vez no aparelho: baixa as páginas ao mesmo tempo
      var n = await quantos(), ps = [];
      for (var i = 0; i <= Math.floor(n / passo); i++) ps.push(sb.from('docs').select('colecao,id,data,atualizado_em').eq('igreja_id', CFG.igreja).order('colecao').order('id').range(i * passo, (i + 1) * passo - 1));
      (await Promise.all(ps)).forEach(function (r) { if (r.error) throw r.error; todos = todos.concat(r.data); });
      return todos;
    }
    for (;;) {
      var q = sb.from('docs').select('colecao,id,data,atualizado_em').eq('igreja_id', CFG.igreja);
      if (desde) q = q.gte('atualizado_em', desde);
      var r = await q.order('atualizado_em').order('colecao').order('id').range(de, de + passo - 1);
      if (r.error) throw r.error;
      todos = todos.concat(r.data);
      if (r.data.length < passo) break; de += passo;
    }
    return todos;
  }
  async function idsNoBanco() {
    var de = 0, passo = 1000, S = new Set();
    for (;;) {
      var r = await sb.from('docs').select('colecao,id').eq('igreja_id', CFG.igreja).order('colecao').order('id').range(de, de + passo - 1);
      if (r.error) throw r.error;
      r.data.forEach(function (x) { S.add(x.colecao + '\u0000' + x.id); });
      if (r.data.length < passo) break; de += passo;
    }
    return S;
  }
  async function sincroniza() {
    var h0 = escHash; await pegaEscopo(); if (escFalhou) return; // sem internet: segue com o que está no aparelho
    if (h0 && escHash !== h0) { await window.pvLimpaAparelho(); location.reload(); return; }
    var novos = await baixa(marca), mud = false;
    novos.forEach(function (x) { var a = mapa(x.colecao).get(x.id); if (JSON.stringify(a) !== JSON.stringify(x.data)) { mud = true; avisa(x.colecao, x.id); } poe(x); });
    // só confere a lista inteira quando a quantidade não bate (alguma coisa foi apagada)
    var aqui = Object.keys(cache).reduce(function (s, c) { return s + cache[c].size; }, 0);
    if (await quantos() === aqui) { if (mud || novos.length) idbGrava(); return; }
    var ids = await idsNoBanco();
    Object.keys(cache).forEach(function (c) { Array.from(cache[c].keys()).forEach(function (id) { if (!ids.has(c + '\u0000' + id)) { cache[c].delete(id); mud = true; avisa(c, id); } }); });
    var falta = false; ids.forEach(function (k) { var i = k.indexOf('\u0000'); if (!mapa(k.slice(0, i)).has(k.slice(i + 1))) falta = true; });
    if (falta) (await baixa('')).forEach(function (x) { if (!mapa(x.colecao).has(x.id)) { mud = true; avisa(x.colecao, x.id); } poe(x); });
    if (mud || novos.length) idbGrava();
  }
  function ouveMudancas() {
    sb.channel('docs-' + CFG.igreja)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'docs', filter: 'igreja_id=eq.' + CFG.igreja }, function (p) {
        if (p.eventType === 'DELETE') { var o = p.old || {}; if (o.colecao) { mapa(o.colecao).delete(o.id); avisa(o.colecao, o.id); idbGrava(); } return; }
        var n = p.new; if (!n || !n.colecao) return; poe(n); avisa(n.colecao, n.id); idbGrava();
      })
      .subscribe();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) recarrega(); });
  }
  /* O que cada líder vê: do quadrado dele para baixo (o banco filtra; aqui só guardamos para a tela). */
  var escHash = '', escFalhou = false;
  function pegaEscopo() {
    return sb.rpc('meu_escopo', { p_igreja: CFG.igreja }).then(function (r) {
      escFalhou = !r || !!r.error; if (escFalhou && window.PV_ESC) return window.PV_ESC;
      window.PV_ESC = (r && r.data) || null; escHash = (window.PV_ESC && window.PV_ESC.hash) || '';
      setTimeout(function () { try { if (typeof window.render === 'function') window.render(); } catch (x) {} }, 0);
      return window.PV_ESC;
    }, function () { escFalhou = true; return window.PV_ESC || null; });
  }
  window.pvPodeEditar = function (col, id) {
    var e = window.PV_ESC; if (!e) return true;
    if (col === 'pessoas' || col === 'membros') return !!(e.rh || (e.tudoEditar && e.perfil !== 'administrador'));
    if (e.tudoEditar) return true; if (e.rh && col === 'rhx') return true;
    if (col === 'ministerios') return (e.mins || []).indexOf(id) >= 0;
    if (col === 'hubs') return (e.hubs || []).indexOf(id) >= 0;
    if (col === 'escala') return (e.escalas || []).indexOf(id) >= 0;
    if (col === 'pessoas' || col === 'membros') return !!e.rh;
    return true;
  };
  function carrega() {
    if (carregado) return carregado;
    carregado = (async function () {
      var avisaRH = function () { if (window.PV_ESC && window.PV_ESC.rh && !souMaior) setTimeout(function () { carregaPedidos().then(function (L) { if (L.length) alertaPv(L.length + (L.length === 1 ? ' pedido' : ' pedidos') + ' de alteração de cadastro (veja no Início)'); }); }, 2500); };
      var g = await idbLe();
      var meu = !!(g && g.linhas && g.linhas.length && g.user === (usuario && usuario.id));
      // já tem cópia no aparelho com o acesso da pessoa: abre na hora e confere o acesso e as novidades por trás
      if (meu && g.escopo && g.esc) {
        window.PV_ESC = g.escopo; escHash = g.esc;
        g.linhas.forEach(function (l) { mapa(l[0]).set(l[1], l[2]); });
        marca = g.marca || '';
        ouveMudancas();
        setTimeout(function () { sincroniza().then(avisaRH).catch(function () {}); }, 50);
        return;
      }
      await pegaEscopo(); avisaRH();
      if (meu && g.esc === escHash) {
        g.linhas.forEach(function (l) { mapa(l[0]).set(l[1], l[2]); });
        marca = g.marca || '';
        ouveMudancas(); idbGrava();
        setTimeout(function () { sincroniza().catch(function () {}); }, 50);
        return;
      }
      (await baixa('')).forEach(poe);
      idbGrava();
      ouveMudancas();
    })();
    return carregado;
  }
  var ultimo = Date.now();
  async function recarrega() {
    if (Date.now() - ultimo < 60000) return; ultimo = Date.now();
    try { await sincroniza(); } catch (e) {}
  }
  function parte(path) { var i = String(path).indexOf('/'); return [path.slice(0, i), path.slice(i + 1)]; }
  function erro(e) { var x = new Error((e && e.message) || 'erro'); x.code = (e && (e.code === '42501' || /row-level security|permission/i.test(e.message || ''))) ? 'invalid_argument' : ((e && e.code) || 'erro'); return x; }
  function mescla(a, b) {
    var r = (a && typeof a === 'object' && !Array.isArray(a)) ? clone(a) : {};
    Object.keys(b || {}).forEach(function (k) {
      var v = b[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && v.__delete__ === true && Object.keys(v).length === 1) delete r[k];
      else if (v && typeof v === 'object' && !Array.isArray(v) && r[k] && typeof r[k] === 'object' && !Array.isArray(r[k])) r[k] = mescla(r[k], v);
      else r[k] = (v && typeof v === 'object' && !Array.isArray(v)) ? mescla({}, v) : clone(v);
    });
    return r;
  }
  function docRef(path) {
    var p = parte(path), c = p[0], id = p[1];
    return {
      id: id, path: path,
      onSnapshot: function (fn, ferr) {
        var k = c + '/' + id; (ouvD[k] || (ouvD[k] = new Set())).add(fn);
        carrega().then(function () { chama(fn, snapD(c, id)); }, function (e) { if (ferr) ferr(erro(e)); });
        return function () { ouvD[k].delete(fn); };
      },
      get: function () { return carrega().then(function () { return snapD(c, id); }); },
      set: async function (data) {
        var antes = mapa(c).has(id) ? mapa(c).get(id) : undefined;
        var limpo = mescla({}, data || {});
        mapa(c).set(id, limpo); avisa(c, id);
        var r = await sb.from('docs').upsert({ igreja_id: CFG.igreja, colecao: c, id: id, data: limpo });
        if (r.error) { if (antes === undefined) mapa(c).delete(id); else mapa(c).set(id, antes); avisa(c, id); throw erro(r.error); }
      },
      update: async function (data) {
        var antes = mapa(c).has(id) ? mapa(c).get(id) : undefined;
        mapa(c).set(id, mescla(antes || {}, data || {})); avisa(c, id);
        var r = await sb.rpc('doc_atualizar', { p_igreja: CFG.igreja, p_colecao: c, p_id: id, p_patch: data || {} });
        if (r.error) { if (antes === undefined) mapa(c).delete(id); else mapa(c).set(id, antes); avisa(c, id); throw erro(r.error); }
        if (r.data) { mapa(c).set(id, r.data); }
      },
      delete: async function () {
        var antes = mapa(c).get(id); mapa(c).delete(id); avisa(c, id);
        var r = await sb.from('docs').delete().eq('igreja_id', CFG.igreja).eq('colecao', c).eq('id', id);
        if (r.error) { if (antes !== undefined) { mapa(c).set(id, antes); avisa(c, id); } throw erro(r.error); }
      }
    };
  }
  window.pvRpc = function (fn, args) { return sb.rpc(fn, args || {}); };
  var db = {
    collection: function (c) {
      return {
        doc: function (id) { return docRef(c + '/' + id); },
        onSnapshot: function (fn, ferr) {
          (ouvC[c] || (ouvC[c] = new Set())).add(fn);
          carrega().then(function () { chama(fn, snapC(c)); }, function (e) { if (ferr) ferr(erro(e)); });
          return function () { ouvC[c].delete(fn); };
        },
        get: function () { return carrega().then(function () { return snapC(c); }); }
      };
    },
    doc: docRef
  };

  /* ---------- quem está logado ---------- */
  var user = {
    id: async function () { return meuId || (usuario && usuario.id); },
    canEdit: async function () { return papel === 'admin'; },
    name: async function () { var m = (usuario && usuario.user_metadata) || {}; return m.full_name || m.name || ''; },
    email: async function () { return usuario && usuario.email; },
    sair: function () { return window.pvLimpaAparelho().then(function () { try { localStorage.removeItem('pv-papel'); } catch (e) {} return sb.auth.signOut(); }).then(function () { location.reload(); }); }
  };

  /* ---------- arquivos (fotos, PDFs, flyers) ---------- */
  var assets = {
    upload: async function (file, opt) {
      var id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
      var r = await sb.storage.from('arquivos').upload(CFG.igreja + '/' + id, file, { contentType: (opt && opt.type) || file.type || 'application/octet-stream', upsert: false });
      if (r.error) throw erro(r.error);
      return { id: id, sizeBytes: file.size, url: '/_blob/' + id };
    },
    delete: async function (id) { await sb.storage.from('arquivos').remove([CFG.igreja + '/' + id]); }
  };

  /* ---------- downloads ---------- */
  var downloads = {
    save: async function (o) {
      var blob = o.data instanceof Blob ? o.data : new Blob([o.data], { type: o.type || 'application/octet-stream' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = o.filename || 'arquivo';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
      return { ok: true };
    }
  };

  window.claude = {
    use: async function (nome) {
      if (nome === 'db') { await pronto(); await carrega(); return db; }
      if (nome === 'user') { await pronto(); return user; }
      if (nome === 'assets') { await pronto(); return assets; }
      if (nome === 'downloads') return downloads;
      return null; // sample (IA) e mcp (Google Drive): desligados nesta versão
    }
  };

  /* ---------- os antigos arquivos .json de apoio agora vêm do banco ---------- */
  var fetch0 = window.fetch.bind(window);
  window.fetch = async function (u, o) {
    var s = typeof u === 'string' ? u : (u && u.url) || '';
    var nome = s.split('?')[0].split('/').pop();
    if (BASES.indexOf(nome) >= 0 && (s.indexOf('://') < 0 || s.indexOf(location.origin) === 0)) {
      await pronto();
      var r = await sb.storage.from('arquivos').download(CFG.igreja + '/bases/' + nome);
      if (r.error || !r.data) return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } });
      return new Response(await r.data.text(), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return fetch0(u, o);
  };

  /* ---------- imagens /_blob/... (fotos e flyers) com o login ---------- */
  var blobs = {};
  async function urlBlob(id) {
    if (blobs[id]) return blobs[id];
    var r = await sb.storage.from('arquivos').createSignedUrl(CFG.igreja + '/' + id, 3600);
    if (r.error) return null;
    blobs[id] = r.data.signedUrl; setTimeout(function () { delete blobs[id]; }, 3000000);
    return blobs[id];
  }
  function trocaBlobs(raiz) {
    (raiz.querySelectorAll ? raiz.querySelectorAll('img[src*="/_blob/"],a[href*="/_blob/"],iframe[src*="/_blob/"]') : []).forEach(function (el) {
      var at = el.tagName === 'A' ? 'href' : 'src', v = el.getAttribute(at) || '';
      var m = v.match(/\/_blob\/([A-Za-z0-9_-]+)/); if (!m || el.dataset.pvb === m[1]) return;
      el.dataset.pvb = m[1];
      urlBlob(m[1]).then(function (u) { if (u) el.setAttribute(at, u); });
    });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) trocaBlobs(n.parentNode || n); }); if (m.type === 'attributes') trocaBlobs(m.target.parentNode || m.target); }); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'href'] });

  /* ---------- Configurações › Usuários: liberar acesso por e-mail ---------- */
  var conv = null, convCarregando = false;
  function escH(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  async function carregaConv() {
    if (convCarregando) return; convCarregando = true;
    var r = await sb.from('convites').select('email,papel,nome,criado_em,equipe_id').eq('igreja_id', CFG.igreja).order('email');
    conv = r.error ? [] : r.data; convCarregando = false;
    var el = document.getElementById('pvConv'); if (el) el.outerHTML = window.pvConvites();
  }
  var PAP = { admin: 'Administrador', editor: 'Editor', leitor: 'Só leitura' };
  var TIPOV = { vinculo: 'Vínculo com a igreja', nome: 'Mudança de nome', servico: 'Onde serve', escalada: 'Escalada', hub: 'Hub' };
  function descVal(v) {
    var d = v.dados || {};
    if (v.tipo === 'vinculo') return 'Declarou: ' + (d.valor || '') + (d.desde ? ' · desde ' + d.desde : '') + (d.obs ? ' · ' + d.obs : '');
    if (v.tipo === 'nome') return 'De "' + (d.de || '') + '" para "' + (d.para || '') + '"';
    if (v.tipo === 'escalada') return 'Já fez: ' + (d.marcados || []).map(function (m) { return m.nome + (m.ano ? ' (' + m.ano + ')' : ''); }).join(', ') + (d.obs ? ' · Obs.: ' + d.obs : '');
    if (v.tipo === 'servico') {
      var t = []; (d.naoConfere || []).forEach(function (s) { t.push('Não confere: ' + (s.tipo === 'responsavelArea' ? 'Responsável pela base ' + s.area : s.tipo === 'liderMin' ? 'Líder de ' + s.ministerio : s.tipo === 'liderTime' ? 'Líder do time ' + s.time + ' (' + s.turno + ') em ' + s.ministerio : s.tipo === 'time' ? s.ministerio + ' · Time ' + s.time + ' · ' + s.turno : s.tipo === 'lider' ? 'Líder de ' + s.ministerio + ' · ' + s.turno : s.ministerio)); });
      if (d.novoMinisterio) t.push('Quer servir em: ' + d.novoMinisterio); if (d.obs) t.push('Obs.: ' + d.obs); return t.join(' · ');
    }
    if (v.tipo === 'hub') {
      var u = []; if (d.emHub === 'nao') u.push('Disse que não está em Hub');
      (d.sair || []).forEach(function (h) { u.push('Saiu de: ' + h.nome); });
      if (d.novoNome) u.push('Está em: ' + d.novoNome); if (d.obs) u.push('Obs.: ' + d.obs);
      return u.join(' · ') || 'Conferiu o Hub';
    }
    return JSON.stringify(d);
  }
  function cardValidacoes() {
    var L = []; mapa('validacoes').forEach(function (v, id) { if (v && v.status === 'pendente') L.push([id, v]); });
    L.sort(function (a, b) { return String(a[1].em || '').localeCompare(String(b[1].em || '')); });
    return '<section class="card" id="pvVal" style="margin-top:12px"><header><h3>Validações (administrador maior)</h3><span class="count">' + L.length + '</span></header><div class="body">' +
      (L.length ? L.map(function (x) { var v = x[1]; return '<div class="pr" style="flex-wrap:wrap;gap:8px"><span class="nm" style="flex:1 1 260px">' + escH(v.nome || '') + ' · <b>' + escH(TIPOV[v.tipo] || v.tipo) + '</b><small>' + escH(descVal(v)) + '</small></span><span style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><input class="inp" placeholder="Motivo (se recusar)" data-motivo="' + escH(x[0]) + '" style="min-height:32px;width:170px"><button type="button" class="btn sm" data-pvx="valnao" data-id="' + escH(x[0]) + '">Recusar</button><button type="button" class="btn sm pri" data-pvx="valsim" data-id="' + escH(x[0]) + '">Validar</button></span></div>'; }).join('')
        : '<p class="small muted" style="margin:8px 0">Nada para validar agora.</p>') + (L.some(function (x) { return x[1].tipo === 'servico'; }) ? '<p class="tiny muted" style="margin:8px 0 0">Depois de validar "Onde serve", ajuste a pessoa no RH e na escala.</p>' : '') + '</div></section>';
  }
  function cardConferir() {
    var L = []; mapa('conferir').forEach(function (v, id) { L.push([id, v || {}]); });
    L.sort(function (a, b) { return String(b[1].em || '').localeCompare(String(a[1].em || '')); });
    var fmt = function (t) { var m = String(t || '').match(/^(\d{4})-(\d{2})-(\d{2})T?(\d{2}:\d{2})?/); return m ? m[3] + '/' + m[2] + (m[4] ? ' ' + m[4] : '') : ''; };
    return '<section class="card" id="pvConf" style="margin-top:12px"><header><h3>Conferir primeiros acessos</h3><span class="count">' + L.length + '</span></header><div class="body">' +
      (L.length ? '<p class="small muted" style="margin:8px 0 10px">Pessoas que entraram pelo celular sem data de nascimento no cadastro, ou que se cadastraram pelo Portal. Confira e marque como conferido.</p>' +
        L.map(function (x) { var v = x[1]; return '<div class="pr"><span class="nm">' + escH(v.nome || 'Sem nome') + '<small>' + escH(v.email || 'sem e-mail') + ' · ' + escH(fmt(v.em)) + ' · ' + escH(v.motivo || '') + '</small></span><button type="button" class="btn sm" data-pvx="conferido" data-id="' + escH(x[0]) + '">Conferido</button></div>'; }).join('')
        : '<p class="small muted" style="margin:8px 0">Nada para conferir agora.</p>') + '</div></section>';
  }
  function nomeEquipe(id) { var v = mapa('equipe').get(id); return (v && v.nome) || 'cadastro removido'; }
  function opcEquipe() {
    var usados = new Set((conv || []).map(function (c) { return c.equipe_id; }).filter(Boolean));
    var L = []; mapa('equipe').forEach(function (v, id) { if (!usados.has(id)) L.push([id, (v && v.nome) || id]); });
    L.sort(function (a, b) { return a[1].localeCompare(b[1], 'pt'); });
    return '<option value="">Cadastro da equipe: pessoa nova</option>' + L.map(function (x) { return '<option value="' + escH(x[0]) + '">' + escH(x[1]) + '</option>'; }).join('');
  }
  /* ---------- Atendimento pastoral (só pastores veem) ---------- */
  var pastoresL = null;
  function fmtD(d) { var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
  window.pvAtendSec = function (cod) {
    setTimeout(function () { carregaAtend(cod); }, 0);
    return '<div class="sec" id="pvAtp" data-cod="' + escH(cod) + '"><p class="small muted" style="margin:0 0 10px">Só os pastores veem este painel.</p><p class="small muted">Carregando…</p></div>';
  };
  async function carregaAtend(cod) {
    var el = document.getElementById('pvAtp'); if (!el || el.dataset.cod !== cod) return;
    var rs = await Promise.all([
      sb.from('atendimentos').select('id,d,pastor,txt,por,em').eq('igreja_id', CFG.igreja).eq('cod', cod).order('d', { ascending: false }).order('em', { ascending: false }),
      pastoresL ? Promise.resolve({ data: pastoresL }) : sb.rpc('atend_pastores', { p_igreja: CFG.igreja })
    ]);
    if (rs[1] && rs[1].data) pastoresL = rs[1].data;
    el = document.getElementById('pvAtp'); if (!el || el.dataset.cod !== cod) return;
    if (rs[0].error) { el.innerHTML = '<p class="small muted">Não deu para abrir os atendimentos: ' + escH(rs[0].error.message) + '</p>'; return; }
    var hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var L = rs[0].data || [], uid = usuario && usuario.id;
    el.innerHTML = '<p class="small muted" style="margin:0 0 10px">Só os pastores veem este painel.</p>' +
      '<form id="pvAtpF" class="fg" data-cod="' + escH(cod) + '"><label class="f">Pastor que atendeu<select class="inp" name="pastor" required><option value="">Escolha</option>' +
      (pastoresL || []).map(function (n) { return '<option>' + escH(n) + '</option>'; }).join('') + '</select></label>' +
      '<label class="f">Data<input class="inp" type="date" name="d" value="' + hoje + '" required></label>' +
      '<label class="f full">Comentário breve<textarea class="inp" name="txt" rows="3" maxlength="600" required placeholder="O essencial do atendimento"></textarea></label>' +
      '<div class="full row"><span class="sp"></span><button class="btn sm pri">Registrar atendimento</button></div></form>' +
      '<ul class="tl mxtl" style="margin-top:14px">' + (L.length ? L.map(function (a) {
        return '<li class="mx-arrol"><small>' + escH(fmtD(a.d)) + ' · ' + escH(a.pastor) + '</small><p style="white-space:pre-wrap">' + escH(a.txt) +
          (a.por === uid ? ' <button type="button" class="lnk" data-pvx="atpdel" data-id="' + a.id + '">apagar</button>' : '') + '</p></li>';
      }).join('') : '<p class="none">Nenhum atendimento registrado.</p>') + '</ul>';
  }
  document.addEventListener('submit', async function (ev) {
    var f = ev.target; if (!f || f.id !== 'pvAtpF') return; ev.preventDefault(); ev.stopImmediatePropagation();
    var d = new FormData(f), b = f.querySelector('button'); if (b) b.disabled = true;
    var r = await sb.from('atendimentos').insert({ igreja_id: CFG.igreja, cod: f.dataset.cod, pastor: String(d.get('pastor') || ''), d: String(d.get('d') || ''), txt: String(d.get('txt') || '').trim(), por: usuario && usuario.id });
    if (r.error) { alertaPv('Não deu para registrar: ' + r.error.message); if (b) b.disabled = false; return; }
    alertaPv('Atendimento registrado'); carregaAtend(f.dataset.cod);
  }, true);

  /* ---------- Aviso de privacidade (LGPD): aceite, meus dados e pedidos ---------- */
  var PRIV = null, privPrevia = false;
  (function () {
    var s = document.createElement('style');
    s.textContent = '#pvPriv{position:fixed;inset:0;z-index:10003;background:#f2f2f3;color:#0b0b0c;overflow:auto;display:flex;justify-content:center;align-items:flex-start;font:16px/1.5 "IBM Plex Sans",system-ui,sans-serif}#pvPriv>div{background:#fff;width:100%;max-width:440px;min-height:100%;box-sizing:border-box;padding:32px 20px 24px;display:flex;flex-direction:column;gap:18px}#pvPriv h1{margin:0;font-size:27px;line-height:1.15;font-weight:700}#pvPriv p{margin:0}#pvPriv .ck{display:flex;gap:12px;align-items:flex-start;border:2px solid #0b0b0c;border-radius:14px;padding:16px;font-weight:600;line-height:1.4;cursor:pointer}#pvPriv .ck:has(input:checked){background:#fff6c4}#pvPriv .ck input{flex:none;width:24px;height:24px;margin:0;accent-color:#0b0b0c}#pvPriv .f{display:flex;flex-direction:column;gap:6px;font-weight:600}#pvPriv .f input{min-height:52px;box-sizing:border-box;border:1px solid #8d8d96;border-radius:12px;padding:0 14px;font:inherit;font-weight:400;background:#fff;color:#0b0b0c}#pvPriv .b{min-height:54px;border:2px solid #0b0b0c;border-radius:14px;background:#0b0b0c;color:#fff;font:inherit;font-size:17px;font-weight:600;cursor:pointer;width:100%}#pvPriv .b.o{background:#fff;color:#0b0b0c}#pvPriv .b:disabled{background:#e2e2e6;border-color:#e2e2e6;color:#5a5a62;cursor:default}#pvPriv .l{min-height:44px;border:0;background:none;color:#0b0b0c;font:inherit;font-weight:600;text-decoration:underline;cursor:pointer}#pvPriv .pe{margin-top:auto;display:flex;flex-direction:column;gap:6px}#pvPriv .it{border:1px solid #e3e3e7;border-radius:16px;overflow:hidden}#pvPriv .it button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #e3e3e7;background:#fff;color:#0b0b0c;padding:10px 18px;min-height:62px;font:inherit;font-size:17px;font-weight:600;cursor:pointer}#pvPriv .it button:last-child{border-bottom:0}#pvPriv .it small{display:block;font-size:14px;font-weight:400;color:#5e5e66}#pvPriv .er{color:#a82a16;min-height:0}#pvPriv .pv{background:#fff6c4;border-radius:10px;padding:8px 12px;font-size:14px}';
    document.head.appendChild(s);
  })();
  function privTela(h) {
    var d = document.getElementById('pvPriv');
    if (!d) { d = document.createElement('div'); d.id = 'pvPriv'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); document.body.appendChild(d); }
    d.innerHTML = '<div>' + (privPrevia ? '<div class="pv"><b>Prévia:</b> nada é salvo.</div>' : '') + h + '</div>'; d.scrollTop = 0; return d;
  }
  function privFecha() { var d = document.getElementById('pvPriv'); if (d) d.remove(); privPrevia = false; }
  function privData(t) { return t ? new Date(t).toLocaleDateString('pt-BR') : ''; }
  function privInfo() { return sb.rpc('priv_info', { p_igreja: CFG.igreja }).then(function (r) { PRIV = (r && !r.error && r.data) || null; return PRIV; }, function () { return null; }); }
  function privMenor(nasc) { var m = String(nasc || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return false; var d = new Date(); d.setFullYear(d.getFullYear() - 18); return new Date(+m[1], +m[2] - 1, +m[3]) > d; }
  function privMais(volta) {
    var it = [['O que guardamos', 'Contato, nascimento, família e a sua caminhada na igreja. De quem serve, também os documentos. Para ninguém ficar sem cuidado, também a presença no Hub, o último acesso ao Portal e quando um líder conversou com você, nunca o assunto.'], ['Quem vê', 'Você, e cada líder só na área dele. Documentos, só o RH e a administração.'], ['Com quem dividimos', 'Só com os serviços que fazem o Portal funcionar: Supabase, Google e GitHub.'],
      ['Até quando', 'Enquanto você estiver na igreja e por ' + PRIV.guarda + ' depois.'], ['Você decide', 'Corrija, peça uma cópia, peça para apagar ou retire a autorização em Meus dados.']];
    var d = privTela('<h1>Como cuidamos dos seus dados</h1>' + it.map(function (x) { return '<p><b>' + x[0] + '</b><br>' + escT(x[1]) + '</p>'; }).join('') +
      '<p><b>Fale com a gente</b><br>' + escT(PRIV.responsavel) + ': <a href="https://wa.me/55' + escT(String(PRIV.contato).replace(/\D/g, '')) + '" target="_blank" rel="noopener" style="color:#0b0b0c;font-weight:600">WhatsApp</a></p>' +
      '<div class="pe"><p style="font-size:14px;color:#5e5e66">' + escT(CFG.nome) + ', CNPJ 73.507.048/0012-17</p><button type="button" class="b o">Voltar</button></div>');
    d.querySelector('.b').onclick = volta;
  }
  /* mostra o aviso e espera o aceite; menor de idade passa pelo responsável */
  function privAceite(menor, salva, sair) {
    function um() {
      var d = privTela('<h1>Cuidamos dos seus dados</h1><p>Usamos o seu cadastro para <b>cuidar de você, organizar as escalas e mandar avisos da igreja</b>.</p><p>Só vê quem precisa. Não vendemos nem passamos para propaganda.</p>' +
        (menor ? '' : '<label class="ck"><input type="checkbox"><span>Autorizo a Verdade Igreja a usar os meus dados, inclusive os que mostram a minha fé.</span></label>') +
        '<p class="er" role="alert"></p><div class="pe"><button type="button" class="b"' + (menor ? '' : ' disabled') + '>Continuar</button><button type="button" class="l" data-x="mais">Saiba mais</button><button type="button" class="l" data-x="sair" style="font-weight:400">' + (privPrevia ? 'Fechar a prévia' : 'Agora não, sair') + '</button></div>');
      var b = d.querySelector('.b'), c = d.querySelector('input'); if (c) c.onchange = function () { b.disabled = !c.checked; };
      b.onclick = function () { if (menor) dois(); else vai(d, b, {}); };
      d.querySelector('[data-x=mais]').onclick = function () { privMais(um); }; d.querySelector('[data-x=sair]').onclick = sair;
    }
    function dois() {
      var d = privTela('<h1>Chame o seu responsável</h1><p>Você tem menos de 18 anos. Um responsável precisa autorizar.</p><label class="f">Nome do responsável<input name="n" autocomplete="off" placeholder="Nome e sobrenome"></label><label class="f">Celular do responsável<input name="c" type="tel" inputmode="tel" autocomplete="off" placeholder="(48) 99999-9999"></label>' +
        '<label class="ck"><input type="checkbox"><span>Sou o responsável e autorizo o uso dos dados dele(a) pela igreja, inclusive os que mostram a fé.</span></label><p class="er" role="alert"></p><div class="pe"><button type="button" class="b">Autorizar</button><button type="button" class="l">Voltar</button></div>');
      d.querySelector('.l').onclick = um;
      d.querySelector('.b').onclick = function () {
        var n = d.querySelector('[name=n]').value.trim(), c = d.querySelector('[name=c]').value, e = d.querySelector('.er');
        if (n.indexOf(' ') < 0) { e.textContent = 'Digite o nome e o sobrenome do responsável.'; return; }
        if (c.replace(/\D/g, '').length < 10) { e.textContent = 'Digite o celular com DDD.'; return; }
        if (!d.querySelector('input[type=checkbox]').checked) { e.textContent = 'O responsável precisa marcar a autorização.'; return; }
        vai(d, this, { p_resp_nome: n, p_resp_cel: c });
      };
    }
    function vai(d, b, x) { b.disabled = true; Promise.resolve(salva(x)).then(function (ok) { if (ok === false) { b.disabled = false; d.querySelector('.er').textContent = 'Não consegui salvar agora. Tente de novo.'; } }); }
    um();
  }
  function privSalva(x) { return sb.rpc('priv_aceitar', Object.assign({ p_igreja: CFG.igreja }, x)).then(function (r) { return !r.error && (r.data === 'ok' || r.data === 'desligado'); }, function () { return false; }); }
  function acessoMarca() { var t = Date.now(); if (t - (acessoMarca.em || 0) < 216e5) return; acessoMarca.em = t; sb.rpc('acesso_marcar', { p_igreja: CFG.igreja }).then(function () {}, function () {}); }
  document.addEventListener('visibilitychange', function () { if (acessoMarca.em && document.visibilityState === 'visible') acessoMarca(); });
  function privConfere() { if (privConfere.feito) return; privConfere.feito = true; acessoMarca(); privInfo().then(function (i) { if (!i) { privConfere.feito = false; return; } privBotao(); if (i.precisa) privAceite(i.menor, function (x) { return privSalva(x).then(function (ok) { if (ok) { privFecha(); privInfo().then(privBotao); } return ok; }); }, function () { user.sair(); }); }); }
  /* cadastro novo: o aviso vem antes de gravar qualquer dado */
  function privAntes(nasc) {
    return privInfo().then(function (i) { if (!i || !i.ligado) return null; return new Promise(function (ok, no) { privAceite(privMenor(nasc), function (x) { privFecha(); ok(x); return true; }, function () { privFecha(); no('sair'); }); }); });
  }
  function privBotao() { var b = document.getElementById('pvPrivB'); if (b) b.style.display = PRIV && PRIV.ligado ? '' : 'none'; }
  function privMeus() {
    var demo = privPrevia, P = (PRIV.pedidos || []), tem = function (t) { return P.filter(function (p) { return p.tipo === t; })[0]; };
    var sub = function (t) { var p = tem(t); return p ? '<small>Pedido feito em ' + privData(p.em) + '. Resposta até ' + String(p.prazo).split('-').reverse().join('/') + '.</small>' : ''; };
    var d = privTela('<h1>Meus dados</h1>' + (PRIV.aceite ? '<p>Você autorizou em ' + privData(PRIV.aceite) + '.</p>' : '') + '<div class="it"><button type="button" data-t="corrigir">Corrigir</button><button type="button" data-t="copia">Pedir uma cópia' + sub('copia') + '</button><button type="button" data-t="avisos">Parar de receber avisos' + sub('avisos') + '</button><button type="button" data-t="apagar" style="color:#a82a16">Retirar a autorização ou apagar' + sub('apagar') + '</button></div><p style="color:#4b4b52">A secretaria responde em até ' + escT(PRIV.dias) + ' dias.</p><p class="er" role="alert"></p><div class="pe"><button type="button" class="l" data-x="mais">Como cuidamos dos seus dados</button><button type="button" class="b o">Fechar</button></div>');
    d.querySelector('.b').onclick = privFecha; d.querySelector('[data-x=mais]').onclick = function () { privMais(privMeus); };
    d.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () {
      var t = b.dataset.t; if (t !== 'corrigir' && tem(t)) return;
      if (t === 'corrigir') { if (demo) return; b.disabled = true; sb.rpc('meu_perfil').then(function (r) { if (r.error || !r.data) { b.disabled = false; d.querySelector('.er').textContent = 'Não consegui abrir agora. Tente de novo.'; return; } privFecha(); var md = document.getElementById('modal'); if (md) md.hidden = true; abrePrimeiroAcesso(false, ''); }); return; }
      var T = { copia: ['Pedir uma cópia', 'A secretaria vai enviar para você tudo o que está no seu cadastro.', 'Pedir'], avisos: ['Parar de receber avisos', 'As notificações param agora neste aparelho. A secretaria tira você dos avisos no WhatsApp.', 'Parar'], apagar: ['Retirar a autorização ou apagar', 'A secretaria vai falar com você antes de apagar. Fica só o que a lei manda guardar. Se você serve em algum ministério, avise também o seu líder.', 'Pedir'] }[t];
      var c = privTela('<h1>' + T[0] + '</h1><p>' + T[1] + '</p><p class="er" role="alert"></p><div class="pe"><button type="button" class="b"' + (t === 'apagar' ? ' style="background:#a82a16;border-color:#a82a16"' : '') + '>' + T[2] + '</button><button type="button" class="l">Voltar</button></div>');
      c.querySelector('.l').onclick = privMeus;
      c.querySelector('.b').onclick = function () { var bt = this; if (demo) { privMeus(); return; } bt.disabled = true;
        sb.rpc('priv_pedir', { p_tipo: t, p_igreja: CFG.igreja }).then(function (r) { if (r.error || r.data === 'desligado') { bt.disabled = false; c.querySelector('.er').textContent = 'Não consegui enviar agora. Tente de novo.'; return; } if (t === 'avisos') try { localStorage.removeItem('pv-push'); } catch (e) {} alertaPv('Pedido enviado'); privInfo().then(function () { if (PRIV) privMeus(); else privFecha(); }); }); };
    }; });
  }
  window.pvPrivMeus = function () { privPrevia = false; privInfo().then(function (i) { if (i && i.ligado) privMeus(); }); };
  /* Configurações › Geral: ligar, desligar e ver as telas (administrador maior) */
  function cardPriv() { if (!souMaior) return ''; setTimeout(function () { privInfo().then(pintaPriv); }, 0); return '<section class="card" style="margin-top:16px;padding:16px 18px"><b>Aviso de privacidade</b><div id="pvPrivC"><p class="small muted" style="margin:6px 0 0">Carregando…</p></div></section>'; }
  function pintaPriv() {
    var d = document.getElementById('pvPrivC'); if (!d) return; if (!PRIV || PRIV.versao == null) { d.innerHTML = '<p class="small muted" style="margin:6px 0 0">Não consegui ver agora.</p>'; return; }
    d.innerHTML = '<p class="small" style="margin:6px 0 0">' + (PRIV.ligado ? '<b style="color:#14692f">Ligado.</b> Cada pessoa vê o aviso ao entrar e precisa aceitar para continuar.' : '<b>Desligado.</b> Ninguém vê o aviso ainda.') + '<br><span class="muted">' + (PRIV.aceitos || 0) + ' pessoa' + (PRIV.aceitos === 1 ? ' aceitou' : 's aceitaram') + ' até agora. Responsável: ' + escH(PRIV.responsavel) + '. Guarda: ' + escH(PRIV.guarda) + '. Resposta: ' + escH(PRIV.dias) + ' dias.</span></p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px"><button type="button" class="btn sm" data-pvx="privv" data-t="aviso">Ver o aviso</button><button type="button" class="btn sm" data-pvx="privv" data-t="menor">Ver menor de idade</button><button type="button" class="btn sm" data-pvx="privv" data-t="meus">Ver Meus dados</button><button type="button" class="btn sm ' + (PRIV.ligado ? '' : 'pri') + '" data-pvx="privl">' + (PRIV.ligado ? 'Desligar' : 'Ligar para todos') + '</button></div>';
  }
  async function privClique(b) {
    if (b.dataset.pvx === 'privv') { await privInfo(); if (!PRIV || PRIV.versao == null) return; privPrevia = true; if (b.dataset.t === 'meus') { PRIV.pedidos = []; privMeus(); } else privAceite(b.dataset.t === 'menor', function () { privFecha(); return true; }, privFecha); return; }
    if (b.dataset.pvx === 'privl') {
      if (!b.classList.contains('arm')) { b.classList.add('arm'); b.textContent = PRIV.ligado ? 'Confirmar: desligar?' : 'Confirmar: ligar para todos?'; return; }
      b.disabled = true; var r = await sb.rpc('priv_ligar', { p_ligado: !PRIV.ligado, p_igreja: CFG.igreja });
      if (r.error) { alertaPv('Não consegui mudar agora.'); b.disabled = false; return; }
      alertaPv(r.data ? 'Aviso de privacidade ligado' : 'Aviso de privacidade desligado'); await privInfo(); pintaPriv(); privBotao(); return;
    }
    if (b.dataset.pvx === 'privok') { if (!b.classList.contains('arm')) { b.classList.add('arm'); b.textContent = 'Confirmar?'; return; } b.disabled = true; var f = await sb.rpc('priv_feito', { p_id: +b.dataset.id, p_igreja: CFG.igreja }); if (f.error) { alertaPv('Não consegui marcar agora.'); b.disabled = false; return; } alertaPv('Pedido marcado como atendido'); delete RECEM.pdad; privPedCarrega(); return; }
    if (b.dataset.pvx === 'privc') {
      b.disabled = true; var c = await sb.rpc('priv_copia', { p_id: +b.dataset.id, p_igreja: CFG.igreja }); b.disabled = false; if (c.error || !c.data) { alertaPv('Não consegui gerar a cópia agora.'); return; }
      await downloads.save({ filename: 'Meus dados - ' + String(c.data.nome || 'pessoa').normalize('NFD').replace(/[^\w ]/g, '') + '.txt', data: '\ufeff' + privTexto(c.data), type: 'text/plain;charset=utf-8' }); alertaPv('Cópia baixada. Confira antes de enviar.');
    }
  }
  function privTexto(c) {
    var N = { nome: 'Nome', celular: 'Celular', email: 'E-mail', nasc: 'Nascimento', sexo: 'Sexo', estadoCivil: 'Estado civil', profissao: 'Profissão', bairro: 'Bairro', cidade: 'Cidade', dataVisita: 'Primeira visita', evento: 'Evento', batismo: 'Batismo', escalada: 'Cursos', cpf: 'CPF', rg: 'RG', rgOrgao: 'Órgão do RG', cep: 'CEP', rua: 'Rua', numero: 'Número', compl: 'Complemento', uf: 'Estado', ass: 'Termo de voluntário', ant: 'Antecedentes criminais', mins: 'Ministérios', tel: 'Telefone', m: 'Ministério', b: 'Base', f: 'Função', em: 'Data', tipo: 'Tipo', fundamento: 'Fundamento' };
    var v = function (x) { if (x == null || x === '') return ''; if (x === true) return 'sim'; if (x === false) return 'não'; if (Array.isArray(x)) return x.map(v).filter(Boolean).join('; '); if (typeof x === 'object') return Object.keys(x).map(function (k) { var t = v(x[k]); return t ? (N[k] || k) + ': ' + t : ''; }).filter(Boolean).join(', '); var m = String(x).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : String(x); };
    var bloco = function (t, o) { var L = Object.keys(o || {}).map(function (k) { var x = v(o[k]); return x ? '- ' + (N[k] || k) + ': ' + x : ''; }).filter(Boolean); return L.length ? t + '\r\n' + L.join('\r\n') + '\r\n\r\n' : ''; };
    return 'Dados de ' + c.nome + '\r\n' + CFG.nome + ', ' + new Date().toLocaleDateString('pt-BR') + '\r\n\r\n' + bloco('CADASTRO', c.cadastro) + bloco('DOCUMENTOS E ENDEREÇO', c.documentos) + ((c.hubs || []).length ? 'HUB\r\n- ' + c.hubs.join('\r\n- ') + '\r\n\r\n' : '') + (c.voluntariado || []).map(function (x) { return bloco('VOLUNTARIADO', x); }).join('') + ((c.familia || []).length ? 'FAMÍLIA INFORMADA\r\n- ' + c.familia.map(v).join('\r\n- ') + '\r\n\r\n' : '') + bloco('CUIDADO', c.cuidado) + ((c.autorizacoes || []).length ? 'AUTORIZAÇÕES\r\n- ' + c.autorizacoes.map(v).join('\r\n- ') + '\r\n' : '');
  }
  /* Início do RH e do administrador maior: pedidos das pessoas sobre os dados */
  function privPedCard() { var e = window.PV_ESC; if (!(souMaior || (e && e.rh))) return ''; setTimeout(privPedCarrega, 0); return '<section class="card" id="pvPDad" style="margin:0 0 14px;display:none"></section>'; }
  function privPedCarrega() {
    return recem('pdad', true, function () { return sb.rpc('priv_pedidos', { p_igreja: CFG.igreja }); }).then(function (r) {
      var d = document.getElementById('pvPDad'), L = (r && !r.error && r.data) || []; if (!d) return; d.style.display = L.length ? '' : 'none'; if (!L.length) { d.innerHTML = ''; return; }
      var T = { copia: 'Quer uma cópia dos dados', avisos: 'Não quer mais receber avisos', apagar: 'Quer retirar a autorização ou apagar' }, hj = new Date().toISOString().slice(0, 10);
      d.innerHTML = '<header><h3>Pedidos sobre dados pessoais</h3><span class="count">' + L.length + '</span></header><div class="body">' + L.map(function (p) { return '<div class="pr" style="flex-wrap:wrap;gap:8px"><span class="nm" style="flex:1 1 220px"><b>' + escH(p.nome || '') + '</b><small>' + T[p.tipo] + '<br><span' + (p.prazo < hj ? ' style="color:#b42318;font-weight:600"' : '') + '>Responder até ' + String(p.prazo).split('-').reverse().join('/') + '</span></small></span>' + (p.tipo === 'copia' ? '<button type="button" class="btn sm" data-pvx="privc" data-id="' + p.id + '">Baixar a cópia</button>' : '') + '<button type="button" class="btn sm pri" data-pvx="privok" data-id="' + p.id + '">Atendido</button></div>'; }).join('') + '</div>';
    });
  }

  /* ---------- Pedidos de alteração de cadastro ao RH ---------- */
  function podeCadastro() { var e = window.PV_ESC; return !e || !!(e.rh || (e.tudoEditar && e.perfil !== 'administrador')); }
  window.pvPedidoForm = function (ref, nome) {
    if (podeCadastro()) return '';
    return '<div class="sec" style="padding-bottom:0"><div class="banner" style="margin:0">Só o RH e o administrador maior alteram cadastros. Viu algo errado? Peça a alteração:' +
      '<form id="pvPedF" data-ref="' + escH(ref) + '" data-nome="' + escH(nome || '') + '" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><input class="inp" name="t" required maxlength="500" placeholder="O que precisa mudar" style="flex:1 1 240px"><button class="btn sm pri">Pedir alteração ao RH</button></form></div></div>';
  };
  var pedidosL = null;
  window.pvPedidosCard = function () { return privPedCard() + pedidosCard(); };
  function pedidosCard() {
    var e = window.PV_ESC; if (!(souMaior || (e && e.rh))) return '';
    if (pedidosL === null) { setTimeout(carregaPedidos, 0); return '<section class="card" id="pvPed" style="margin:0 0 14px"><header><h3>Pedidos de alteração de cadastro</h3></header><div class="body"><p class="small muted">Carregando…</p></div></section>'; }
    if (!pedidosL.length) return '<section class="card" id="pvPed" style="display:none"></section>';
    return '<section class="card" id="pvPed" style="margin:0 0 14px"><header><h3>Pedidos de alteração de cadastro</h3><span class="count">' + pedidosL.length + '</span></header><div class="body">' +
      pedidosL.map(function (p) {
        return '<div class="pr" style="flex-wrap:wrap;gap:8px"><span class="nm" style="flex:1 1 260px"><b>' + escH(p.nome || p.ref) + '</b> · ' + escH(p.texto) + '<small>Pedido por ' + escH(p.quem_nome || '') + ' · ' + escH(fmtD(p.em)) + '</small></span>' +
          '<span style="display:flex;gap:6px;flex-wrap:wrap"><input class="inp" placeholder="Resposta (opcional)" data-pedresp="' + p.id + '" style="min-height:32px;width:170px"><button type="button" class="btn sm pri" data-pvx="pedfeito" data-id="' + p.id + '">Feito</button></span></div>';
      }).join('') + '</div></section>';
  }
  async function carregaPedidos() {
    var r = await sb.from('pedidos_rh').select('id,ref,nome,texto,quem_nome,em').eq('igreja_id', CFG.igreja).is('feito_em', null).order('em');
    pedidosL = (r && r.data) || [];
    var el = document.getElementById('pvPed'); if (el) el.outerHTML = pedidosCard();
    return pedidosL;
  }
  document.addEventListener('submit', async function (ev) {
    var f = ev.target; if (!f || f.id !== 'pvPedF') return; ev.preventDefault(); ev.stopImmediatePropagation();
    var t = String(new FormData(f).get('t') || '').trim(); if (!t) return;
    var b = f.querySelector('button'); if (b) b.disabled = true;
    var nm = ''; try { var eq = meuId && mapa('equipe').get(meuId); nm = (eq && eq.nome) || (usuario && usuario.email) || ''; } catch (x) {}
    var r = await sb.from('pedidos_rh').insert({ igreja_id: CFG.igreja, ref: f.dataset.ref, nome: f.dataset.nome, texto: t, quem: usuario && usuario.id, quem_nome: nm });
    if (r.error) { alertaPv('Não deu para enviar: ' + r.error.message); if (b) b.disabled = false; return; }
    f.reset(); if (b) b.disabled = false; alertaPv('Pedido enviado ao RH');
  }, true);

  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-pvpedrh]'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation();
    b.disabled = true;
    var nm = ''; try { var eq = meuId && mapa('equipe').get(meuId); nm = (eq && eq.nome) || (usuario && usuario.email) || ''; } catch (x) {}
    var r = await sb.from('pedidos_rh').insert({ igreja_id: CFG.igreja, ref: 'rhx:' + b.dataset.pvpedrh, nome: b.dataset.nome, texto: b.dataset.texto, quem: usuario && usuario.id, quem_nome: nm });
    if (r.error) { alertaPv('Não deu para avisar: ' + r.error.message); b.disabled = false; return; }
    b.textContent = '✓ RH avisado'; alertaPv('RH avisado');
  }, true);
  /* ---------- Avisos do Administrador para o administrador maior ---------- */
  var avisosL = null;
  function cardAvisos() {
    if (avisosL === null) { setTimeout(carregaAvisos, 0); return '<section class="card" id="pvAv" style="margin-top:12px"><header><h3>Movimentações do Administrador</h3></header><div class="body"><p class="small muted">Carregando…</p></div></section>'; }
    var COL = { pessoas: 'Pessoa', membros: 'Ficha de membro', ministerios: 'Ministério', hubs: 'Hub', escala: 'Escala', rhx: 'RH', equipe: 'Usuário', config: 'Configuração', eventos: 'Evento' };
    var fmt = function (t) { var m = String(t || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/); return m ? m[3] + '/' + m[2] + ' ' + m[4] : ''; };
    return '<section class="card" id="pvAv" style="margin-top:12px"><header><h3>Movimentações do Administrador</h3><span class="count">' + avisosL.length + '</span></header><div class="body">' +
      (avisosL.length ? '<p class="small muted" style="margin:8px 0 10px">Tudo que o perfil Administrador mexeu e você ainda não viu.</p>' + avisosL.map(function (a) {
        return '<div class="pr"><span class="nm">' + escH(a.quem_nome || 'Administrador') + ' ' + escH(a.acao) + ' · <b>' + escH(COL[a.colecao] || a.colecao) + '</b> ' + escH(a.titulo || '') + '<small>' + escH(fmt(a.em)) + '</small></span><button type="button" class="btn sm" data-pvx="avvisto" data-id="' + a.id + '">Visto</button></div>';
      }).join('') + '<div class="row" style="margin-top:8px"><span class="sp"></span><button type="button" class="btn sm" data-pvx="avtodos">Marcar todos como vistos</button></div>'
        : '<p class="small muted" style="margin:8px 0">Nenhuma movimentação nova.</p>') + '</div></section>';
  }
  async function carregaAvisos() {
    var r = await sb.from('avisos_maior').select('id,em,quem_nome,colecao,doc_id,acao,titulo').eq('igreja_id', CFG.igreja).is('visto_em', null).order('em', { ascending: false }).limit(200);
    avisosL = (r && r.data) || [];
    var el = document.getElementById('pvAv'); if (el) el.outerHTML = cardAvisos();
    return avisosL;
  }
  window.pvAvisosLogin = function () {
    if (!souMaior) return;
    carregaAvisos().then(function (L) { if (L.length) alertaPv(L.length + (L.length === 1 ? ' movimentação nova' : ' movimentações novas') + ' do Administrador (veja em Usuários)'); });
  };

  /* ---------- Líderes que entraram como pessoa: o administrador libera o acesso de liderança ---------- */
  var lidPend = null;
  function cardLidPend() {
    if (lidPend === null) { setTimeout(carregaLidPend, 0); return '<section class="card" id="pvLidP" style="display:none"></section>'; }
    if (!lidPend.length) return '<section class="card" id="pvLidP" style="display:none"></section>';
    return '<section class="card" id="pvLidP" style="margin-top:12px"><header><h3>Líderes aguardando liberação</h3><span class="count">' + lidPend.length + '</span></header><div class="body"><p class="small muted" style="margin:8px 0 10px">Entraram no Portal e têm liderança no cadastro (ministério, faixa, base, Hub, escala ou time). Ao liberar, cada um vê e edita só o próprio quadrado.</p>' +
      lidPend.map(function (x) { return '<div class="pr"><span class="nm">' + escH(x.nome || '') + '<small>' + escH(x.email || '') + (x.google ? '' : ' · entrou sem Google (precisa entrar com o Google)') + '</small></span>' + (x.google ? '<button type="button" class="btn sm pri" data-pvx="liblid" data-id="' + escH(x.user_id) + '">Liberar acesso de liderança</button>' : '') + '</div>'; }).join('') + '</div></section>';
  }
  async function carregaLidPend() {
    var r = await sb.rpc('lideres_para_liberar', { p_igreja: CFG.igreja }); lidPend = (r && r.data) || [];
    var el = document.getElementById('pvLidP'); if (el) el.outerHTML = cardLidPend();
    return lidPend;
  }
  window.pvLidPendLogin = function () { if (papel !== 'admin') return; carregaLidPend().then(function (L) { if (L.length) alertaPv(L.length + (L.length > 1 ? ' líderes aguardam' : ' líder aguarda') + ' liberação (veja em Usuários)'); }); };
  window.pvConvites = function () {
    var eu = usuario ? escH(usuario.email) : '';
    var topo = '<p class="small muted" style="margin:14px 0 0">Você entrou como <b>' + eu + '</b> · <button type="button" class="lnk" data-pvx="sair">Sair</button></p>';
    var conf = (papel === 'admin' ? cardLidPend() : '') + (souMaior ? cardAvisos() + cardValidacoes() : '') + (papel === 'editor' || papel === 'admin' ? cardConferir() : '');
    if (papel !== 'admin') return '<div id="pvConv">' + topo + conf + '</div>';
    if (conv !== null && Date.now() - (window.__convT || 0) > 20000) { window.__convT = Date.now(); setTimeout(carregaConv, 0); }
    if (conv === null) { window.__convT = Date.now(); setTimeout(carregaConv, 0); return '<div id="pvConv">' + topo + '<p class="small muted">Carregando a lista de acesso…</p></div>'; }
    return '<div id="pvConv">' + topo + conf + '<section class="card" style="margin-top:12px"><header><h3>Lista de acesso (entrar com Google)</h3><span class="count">' + conv.length + '</span></header><div class="body">' +
      '<p class="small muted" style="margin:8px 0 10px">Só entra no Portal quem estiver nesta lista. A pessoa usa a conta Google desse e-mail.</p>' +
      '<form id="pvConvF" class="row" style="gap:8px;flex-wrap:wrap"><input class="inp" name="email" type="email" required placeholder="e-mail da pessoa" style="flex:2 1 220px"><input class="inp" name="nome" placeholder="nome completo" style="flex:2 1 200px"><select class="inp" name="papel" style="flex:1 1 140px"><option value="editor">Editor</option><option value="leitor">Só leitura</option><option value="admin">Administrador</option></select><select class="inp" name="equipe" style="flex:2 1 220px" aria-label="Cadastro da equipe">' + opcEquipe() + '</select><button class="btn pri">Liberar acesso</button></form>' +
      '<p class="tiny muted" style="margin:6px 0 10px">Se a pessoa já tem cadastro na equipe, escolha o nome dela para não criar outro. Para ligar alguém que já está na lista, preencha o mesmo e-mail de novo e escolha o cadastro.</p>' +
      conv.map(function (c) { return '<div class="pr"><span class="nm">' + escH(c.nome || c.email) + '<small>' + escH(c.email) + ' · ' + (PAP[c.papel] || c.papel) + (c.equipe_id ? ' · ligado a ' + escH(nomeEquipe(c.equipe_id)) : ' · <span style="color:#b45309">sem cadastro ligado</span>') + '</small></span>' + (usuario && c.email === String(usuario.email).toLowerCase() ? '<span class="tiny muted">você</span>' : '<button type="button" class="btn sm" data-pvx="tirar" data-email="' + escH(c.email) + '">Tirar acesso</button>') + '</div>'; }).join('') +
      '</div></section></div>';
  };
  document.addEventListener('submit', async function (ev) {
    if (!ev.target || ev.target.id !== 'pvConvF') return; ev.preventDefault(); ev.stopImmediatePropagation();
    var fd = new FormData(ev.target), email = String(fd.get('email') || '').trim().toLowerCase();
    if (!email) return;
    var eqId = String(fd.get('equipe') || '') || null, nm = String(fd.get('nome') || '').trim() || (eqId ? nomeEquipe(eqId) : '') || null;
    var reg = { igreja_id: CFG.igreja, email: email, papel: String(fd.get('papel') || 'editor'), nome: nm };
    var ant = (conv || []).filter(function (c) { return c.email === email; })[0];
    if (eqId || !ant) reg.equipe_id = eqId; else reg.equipe_id = ant.equipe_id || null;
    var r = await sb.from('convites').upsert(reg);
    if (!r.error && eqId) { var v = mapa('equipe').get(eqId); if (v && !v.email) try { await sb.rpc('doc_atualizar', { p_igreja: CFG.igreja, p_colecao: 'equipe', p_id: eqId, p_patch: { email: email } }); } catch (e) {} }
    if (r.error) { alertaPv('Não consegui liberar: ' + r.error.message); return; }
    alertaPv('Acesso liberado para ' + email); carregaConv();
  }, true);
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-pvx]'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation();
    if (b.dataset.pvx === 'sair') { user.sair(); return; }
    if (window.pvCliqueAtu && window.pvCliqueAtu(b)) return;
    if (b.dataset.pvx === 'valsim' || b.dataset.pvx === 'valnao') {
      var ok = b.dataset.pvx === 'valsim', idv = b.dataset.id, mi = document.querySelector('[data-motivo="' + idv + '"]'), mot = mi ? mi.value.trim() : '';
      if (!ok && !mot) { alertaPv('Escreva o motivo para recusar.'); if (mi) mi.focus(); return; }
      b.disabled = true;
      var rv = await sb.rpc('validacao_decidir', { p_id: idv, p_ok: ok, p_motivo: mot });
      if (rv.error) { b.disabled = false; alertaPv('Não consegui registrar.'); return; }
      var vv = mapa('validacoes').get(idv); if (vv) vv.status = ok ? 'aprovado' : 'recusado';
      alertaPv(ok ? 'Validado' : 'Recusado'); var elv = document.getElementById('pvConv'); if (elv) elv.outerHTML = window.pvConvites(); return;
    }
    if (/^priv/.test(b.dataset.pvx)) { privClique(b); return; }
    if (b.dataset.pvx === 'bkpbaixa') { bkpBaixa(b); return; }
    if (b.dataset.pvx === 'atpdel') {
      if (!b.classList.contains('arm')) { b.classList.add('arm'); b.textContent = 'confirmar?'; return; }
      var ra = await sb.from('atendimentos').delete().eq('id', +b.dataset.id);
      if (ra.error) { alertaPv('Não deu para apagar: ' + ra.error.message); return; }
      var ep = document.getElementById('pvAtp'); if (ep) carregaAtend(ep.dataset.cod); return;
    }
    if (b.dataset.pvx === 'liblid') {
      b.disabled = true; var rl = await sb.rpc('liberar_lider', { p_igreja: CFG.igreja, p_uid: b.dataset.id });
      if (rl.error) { alertaPv('Não deu para liberar: ' + rl.error.message); b.disabled = false; return; }
      alertaPv('Acesso de liderança liberado'); carregaLidPend(); return;
    }
    if (b.dataset.pvx === 'pedfeito') {
      var inp = document.querySelector('[data-pedresp="' + b.dataset.id + '"]');
      var rp = await sb.rpc('pedido_rh_feito', { p_igreja: CFG.igreja, p_id: +b.dataset.id, p_resposta: inp ? inp.value : '' });
      if (rp.error) { alertaPv('Não deu: ' + rp.error.message); return; }
      alertaPv('Pedido marcado como feito'); carregaPedidos(); return;
    }
    if (b.dataset.pvx === 'avvisto' || b.dataset.pvx === 'avtodos') {
      var ids = b.dataset.pvx === 'avvisto' ? [+b.dataset.id] : (avisosL || []).map(function (x) { return x.id; });
      var rv = await sb.rpc('avisos_vistos', { p_igreja: CFG.igreja, p_ids: ids });
      if (rv.error) { alertaPv('Não deu: ' + rv.error.message); return; }
      carregaAvisos(); return;
    }
    if (b.dataset.pvx === 'conferido') {
      b.disabled = true;
      var rc = await sb.from('docs').delete().eq('igreja_id', CFG.igreja).eq('colecao', 'conferir').eq('id', b.dataset.id);
      if (rc.error) { b.disabled = false; alertaPv('Não consegui marcar.'); return; }
      mapa('conferir').delete(b.dataset.id); idbGrava(); var el = document.getElementById('pvConv'); if (el) el.outerHTML = window.pvConvites(); return;
    }
    if (b.dataset.pvx === 'tirar') {
      if (!b.classList.contains('arm')) { b.classList.add('arm'); b.textContent = 'Confirmar?'; setTimeout(function () { if (b.isConnected) { b.classList.remove('arm'); b.textContent = 'Tirar acesso'; } }, 4000); return; }
      var em = b.dataset.email;
      var r1 = await sb.from('convites').delete().eq('igreja_id', CFG.igreja).eq('email', em);
      var r2 = await sb.from('usuarios').delete().eq('igreja_id', CFG.igreja).eq('email', em);
      if (r1.error || r2.error) { alertaPv('Não consegui tirar o acesso.'); return; }
      alertaPv('Acesso retirado: ' + em); carregaConv();
    }
  }, true);
  function alertaPv(t) { if (typeof window.toast === 'function') window.toast(t); else { var d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0b0b0c;color:#fff;padding:10px 16px;border-radius:12px;z-index:9998;font:14px system-ui'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500); } }

  /* ---------- app instalável ---------- */
  var PV_VERSAO = '1.75';
  window.PV_VERSAO = PV_VERSAO;
  var novs = null;
  function pegaNovidades() { return fetch('novidades.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { novs = j; return j; }).catch(function () { return novs; }); }
  function fmtData(d) { var p = String(d || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : d; }
  function listaNovs(j, so) {
    return (j && j.versoes || []).filter(function (v) { return !so || v.versao === so; }).map(function (v) {
      return '<div style="margin:10px 0 0"><b>Versão ' + escH(v.versao) + '</b> <span class="tiny muted">· ' + escH(fmtData(v.data)) + '</span><ul style="margin:6px 0 0;padding-left:18px">' + (v.itens || []).map(function (t) { return '<li class="small">' + escH(t) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }
  /* Card "Novidades e versão" em Configurações */
  function eMaiorLocal() { return souMaior; }
  function previaAuto() {
    setTimeout(privConfere, 300);
    if (papel === 'pessoa' || previaAuto.feito) return; previaAuto.feito = true;
    sb.rpc('meu_perfil').then(function (r) { var falta = r.error || !r.data ? false : etapasFaltando(r.data.pessoa); if (falta !== false) setTimeout(function () { abrePrimeiroAcesso(false, falta || ''); }, 600); });
  }
  /* ---------- Backup: situação para administradores; baixar só o administrador maior ---------- */
  function bkpHtml(x) {
    if (!x) return '<p class="small muted" style="margin:6px 0 0">Não consegui ver a situação agora.</p>';
    var q = function (d) { return d ? new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''; };
    var c = x.copia, u = x.ultimo, velha = !c || Date.now() - new Date(c.em) > 36 * 36e5;
    return '<p class="small" style="margin:6px 0 0">' + (c ? 'Última cópia automática: <b>' + escH(q(c.em)) + '</b> · ' + Number(c.registros).toLocaleString('pt-BR') + ' registros' : 'Ainda não há cópia automática.') + '<br><span class="muted">Roda toda madrugada e guarda os últimos 7 dias' + (x.copias ? ' (' + x.copias + ' de 7 guardados)' : '') + '. A cópia mais antiga dá lugar à nova.</span></p>' +
      (u && !u.ok ? '<p class="small" style="margin:8px 0 0;color:#b42318"><b>Atenção:</b> ' + escH(u.msg || 'a última cópia não foi feita.') + '</p>' : velha ? '<p class="small" style="margin:8px 0 0;color:#b42318"><b>Atenção:</b> a cópia automática está atrasada.</p>' : '') +
      (x.pode_baixar ? '<div style="margin-top:12px"><button type="button" class="btn pri sm" data-pvx="bkpbaixa">Baixar backup</button></div><p class="tiny muted" style="margin:8px 0 0">' + (x.baixado ? 'Baixado pela última vez em ' + escH(q(x.baixado)) + '. ' : 'Ainda não foi baixado. ') + 'O arquivo tem dados pessoais e documentos: guarde num lugar seguro e não mande em grupos.</p>'
        : '<p class="tiny muted" style="margin:8px 0 0">Só o administrador maior baixa o arquivo.' + (x.baixado ? ' Baixado pela última vez em ' + escH(q(x.baixado)) + '.' : '') + '</p>');
  }
  function cardBackup() {
    if (!(souMaior || papel === 'admin')) return '';
    setTimeout(function () { bkpCarrega(true); }, 0);
    return '<section class="card" style="margin-top:16px;padding:16px 18px"><b>Backup</b><div id="pvBkp"><p class="small muted" style="margin:6px 0 0">Carregando…</p></div></section>';
  }
  function bkpCarrega(usa) { return recem('bkp', usa === true, function () { return sb.rpc('backup_info', { p_igreja: CFG.igreja }); }).then(function (r) { var d = document.getElementById('pvBkp'); if (d) d.innerHTML = bkpHtml(r && !r.error && r.data); }, function () { var d = document.getElementById('pvBkp'); if (d) d.innerHTML = bkpHtml(null); }); }
  async function bkpBaixa(b) {
    b.disabled = true; b.textContent = 'Preparando…';
    var r = await sb.rpc('backup_baixar', { p_igreja: CFG.igreja }).then(function (x) { return x; }, function (e) { return { error: e }; });
    if (r.error || !r.data) { b.disabled = false; b.textContent = 'Baixar backup'; alertaPv('Não consegui baixar o backup agora.'); return; }
    var d = new Date(), z = function (n) { return String(n).padStart(2, '0'); };
    await downloads.save({ filename: 'Backup_Portal_Verdade_' + d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '.json', data: JSON.stringify(r.data), type: 'application/json' });
    alertaPv('Backup baixado: ' + Number(r.data.registros).toLocaleString('pt-BR') + ' registros'); bkpCarrega();
  }
  window.pvNovidades = function () { return cardBackup() + cardPriv() + novidadesCard(); };
  function novidadesCard() {
    if (!novs) pegaNovidades().then(function () { var d = document.getElementById('pvNov'); if (d) d.outerHTML = novidadesCard(); });
    var ult = novs && novs.versoes && novs.versoes[0] && novs.versoes[0].versao;
    var tem = ult && ult !== PV_VERSAO;
    return '<section class="card" id="pvNov" style="margin-top:16px"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><div><b>Novidades e versão</b><div class="small muted">Este aparelho está na versão <b>' + PV_VERSAO + '</b>' + (tem ? ' · versão ' + escH(ult) + ' disponível' : (novs ? ' · atualizado' : '')) + '</div></div>' +
      (tem ? '<button type="button" class="btn pri sm" data-pvx="atualizar">Atualizar agora</button>' : '<button type="button" class="btn sm" data-pvx="verAtual">Procurar atualização</button>') + '</div>' +
      (eMaiorLocal() ? '<p style="margin:12px 0 0"><button type="button" class="btn sm" onclick="window.pvPreviaPrimeiroAcesso()">Ver as telas do primeiro acesso</button></p>' : '') +
      (novs ? listaNovs(novs) : '<p class="small muted">Carregando as novidades…</p>') + '</section>';
  }
  /* Aviso de atualização: cada aparelho escolhe quando atualizar */
  var regSW = null, avisoFechado = false;
  /* Antes de atualizar, busca a versão mais nova: uma atualização cobre todas as que ficaram pendentes */
  function maisNova() {
    if (!regSW) return Promise.resolve();
    return regSW.update().catch(function () {}).then(function () {
      var n = regSW.installing; if (!n) return;
      return new Promise(function (ok) { n.addEventListener('statechange', function () { if (n.state !== 'installing') ok(); }); if (n.state !== 'installing') ok(); });
    });
  }
  function aplica() {
    Promise.race([maisNova(), new Promise(function (ok) { setTimeout(ok, 15000); })]).then(function () {
      var w = regSW && regSW.waiting;
      if (w) { w.postMessage('atualizar'); setTimeout(function () { location.reload(); }, 4000); }
      else location.reload();
    });
  }
  /* itens de todas as versões que este aparelho ainda não tem */
  function pendentes(j) { var V = (j && j.versoes) || [], i = V.findIndex(function (v) { return v.versao === PV_VERSAO; }); return V.slice(0, i < 0 ? 1 : i); }
  function mostraAviso() {
    if (avisoFechado) return;
    pegaNovidades().then(function (j) {
      var ja = document.getElementById('pvAtu'); if (ja) ja.remove(); // chegou outra: fica um aviso só, com a mais nova
      var ult = j && j.versoes && j.versoes[0], itens = [].concat.apply([], pendentes(j).map(function (v) { return v.itens || []; }));
      var d = document.createElement('div'); d.id = 'pvAtu';
      d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(440px,calc(100vw - 24px));background:#0b0b0c;color:#fff;border-radius:16px;padding:14px 16px;z-index:10001;box-shadow:0 10px 30px rgba(0,0,0,.35);font:14px/1.45 "IBM Plex Sans",system-ui,sans-serif';
      d.innerHTML = '<div style="display:flex;gap:10px;align-items:flex-start"><span style="background:#ffd60a;color:#0b0b0c;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;white-space:nowrap">Novo</span><div style="flex:1"><b>Nova atualização do Portal' + (ult ? ' · versão ' + escH(ult.versao) : '') + '</b>' +
        (itens.length ? '<ul style="margin:6px 0 0;padding-left:18px;color:#d4d4d8">' + itens.slice(0, 4).map(function (t) { return '<li>' + escH(t) + '</li>'; }).join('') + (itens.length > 4 ? '<li>e mais ' + (itens.length - 4) + '</li>' : '') + '</ul>' : '') +
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button type="button" data-pvx="depois" style="background:transparent;color:#d4d4d8;border:1px solid #3f3f46;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer">Depois</button><button type="button" data-pvx="atualizar" style="background:#ffd60a;color:#0b0b0c;border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer">Atualizar agora</button></div></div></div>';
      document.body.appendChild(d);
    });
  }
  function vigia(reg) {
    regSW = reg;
    if (reg.waiting && navigator.serviceWorker.controller) mostraAviso();
    reg.addEventListener('updatefound', function () {
      var n = reg.installing; if (!n) return;
      n.addEventListener('statechange', function () { if (n.state === 'installed' && navigator.serviceWorker.controller) mostraAviso(); });
    });
  }
  function procura() { if (regSW) regSW.update().catch(function () {}); }
  var recarregou = false;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (recarregou || !navigator.serviceWorker.controller) return; recarregou = true; location.reload(); });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(vigia).catch(function () {});
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) procura(); });
    setInterval(procura, 30 * 60 * 1000);
  }
  window.pvCliqueAtu = function (b) {
    var x = b.dataset.pvx;
    if (x === 'atualizar') { b.textContent = 'Atualizando…'; aplica(); return true; }
    if (x === 'depois') { avisoFechado = true; var d = document.getElementById('pvAtu'); if (d) d.remove(); return true; }
    if (x === 'verAtual') { b.textContent = 'Procurando…'; procura(); novs = null; pegaNovidades().then(function () { setTimeout(function () { var d = document.getElementById('pvNov'); if (d) d.outerHTML = novidadesCard(); if (!(regSW && regSW.waiting)) alertaPv('Este aparelho já está na versão mais nova'); }, 1500); }); return true; }
    return false;
  };

  pronto();
})();

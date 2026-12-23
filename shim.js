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
    '@media (prefers-color-scheme:dark){#pvLogin{background:#0d0d0f;color:#f4f4f5}#pvLogin .card{background:#17171a;border-color:#2f2f35}#pvLogin .card p,#pvLogin .rod{color:#a1a1aa}#pvLogin .gbtn{background:#f4f4f5;color:#0b0b0c}#pvLogin .sec{color:#f4f4f5;border-color:#2f2f35}}',
    '#pvLogin .lado{background:#0b0b0c;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:40px 36px}',
    '#pvLogin .lado .logo{width:190px;color:#fff}#pvLogin .lado .logo svg{display:block;width:100%;height:auto}',
    '#pvLogin .lado .tit{font-size:15px;color:#b4b4bb;margin:14px 0 0}',
    '#pvLogin .lado ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;font-size:15px;color:#d4d4d8}#pvLogin .lado li{display:flex;gap:10px;align-items:center}#pvLogin .lado li:before{content:"";width:8px;height:8px;border-radius:50%;background:#ffdd32;flex:none}',
    '#pvLogin .lado .rod2{font-size:12px;color:#8f8f98}',
    '#pvLogin .main{display:grid;place-items:center;padding:32px 20px;overflow:auto}',
    '#pvLogin .card{width:min(440px,100%);background:#fff;border:1px solid #e1e1e4;border-radius:18px;padding:32px 28px;box-shadow:0 1px 2px rgba(0,0,0,.04)}',
    '#pvLogin h1{font-size:28px;line-height:1.15;margin:0 0 8px;font-weight:600}#pvLogin .card p{color:#5e5e66;margin:0 0 22px;line-height:1.5;font-size:15px}',
    '#pvLogin .gbtn{display:flex;gap:12px;align-items:center;justify-content:center;width:100%;min-height:52px;border:0;border-radius:12px;background:#0b0b0c;color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer}#pvLogin .gbtn .gi{width:26px;height:26px;border-radius:50%;background:#fff;display:grid;place-items:center}',
    '#pvLogin .gbtn:disabled{opacity:.6}#pvLogin .sec{display:block;width:100%;min-height:48px;margin-top:10px;border:1px solid #e1e1e4;border-radius:12px;background:transparent;color:#0b0b0c;font:inherit;font-weight:600;cursor:pointer}',
    '#pvLogin .er{color:#b3261e;margin-top:14px;font-size:14px;min-height:20px}#pvLogin .rod{font-size:13px;color:#5e5e66;margin:18px 0 0;line-height:1.45}',
    '#pvLogin .chip{display:inline-block;background:#ffdd32;color:#0b0b0c;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:600;margin-bottom:14px}',
    '@media (max-width:820px){#pvLogin{grid-template-columns:1fr;grid-template-rows:auto 1fr}#pvLogin .lado{padding:18px 20px;flex-direction:row;align-items:center}#pvLogin .lado .logo{width:120px}#pvLogin .lado ul,#pvLogin .lado .rod2{display:none}#pvLogin .lado .tit{margin:0 0 0 auto;font-size:13px}#pvLogin .main{place-items:start center;padding-top:28px}#pvLogin .card{padding:26px 20px}#pvLogin h1{font-size:24px}}',
    '@media (min-width:1600px){#pvLogin .card{width:480px;padding:40px 36px}#pvLogin h1{font-size:32px}}',
    '#asBtn[hidden],#asDlg[hidden]{display:none!important}'
  ].join('');
  document.head.appendChild(css);
  var LOGO = '<span style="font-weight:800;font-size:28px;letter-spacing:.08em">VERDADE</span>';
  function logo() { var l = document.querySelector('.side .logo .full'); return l ? l.innerHTML.replace(/id="([^"]+)"/g, 'id="pv$1"').replace(/url\(#([^)]+)\)/g, 'url(#pv$1)').replace(/(xlink:)?href="#([^"]+)"/g, function (m, x, id) { return (x || '') + 'href="#pv' + id + '"'; }) : LOGO; }
  function saud() { var h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; }
  function tela(html) {
    var d = document.getElementById('pvLogin');
    if (!d) { d = document.createElement('div'); d.id = 'pvLogin'; (document.body || document.documentElement).appendChild(d); }
    d.innerHTML = '<aside class="lado"><div><div class="logo">' + logo() + '</div><p class="tit">Portal da liderança</p></div>' +
      '<ul><li>Conexão, Boas Vindas e Integra</li><li>Hubs, ministérios e voluntários</li><li>Escala, agenda e aniversários</li><li>Cada pessoa com um único cadastro</li></ul>' +
      '<p class="rod2">' + CFG.nome + '</p></aside><main class="main"><div class="card">' + html + '</div></main>';
    d.hidden = false;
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
    var d = tela('<span class="chip">' + saud() + '!</span><h1>Entrar no Portal</h1><p>Use a sua conta Google. Só entra quem está na lista de acesso da igreja.</p><button class="gbtn" id="pvG">' + G + 'Entrar com Google</button><div class="er">' + (msg || '') + '</div><p class="rod">Ainda não tem acesso? Peça ao administrador do Portal para liberar o seu e-mail.</p>');
    d.querySelector('#pvG').onclick = function () {
      this.disabled = true;
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } })
        .then(function (r) { if (r.error) { d.querySelector('.er').textContent = 'Não consegui abrir o login do Google. Tente de novo.'; d.querySelector('#pvG').disabled = false; } });
    };
  }
  function semAcesso(email) {
    var d = tela('<span class="chip">Quase lá</span><h1>Acesso ainda não liberado</h1><p>Você entrou como <b>' + String(email || '').replace(/[<>&"]/g, '') + '</b>, mas este e-mail ainda não está na lista de acesso. Peça ao administrador para liberar em Configurações › Usuários.</p><button class="gbtn" id="pvT">Tentar de novo</button><button class="sec" id="pvS">Entrar com outra conta</button>');
    d.querySelector('#pvT').onclick = function () { location.reload(); };
    d.querySelector('#pvS').onclick = function () { sb.auth.signOut().then(function () { location.reload(); }); };
  }

  if (/[?&]previa=login/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { pedeLogin(); }); }
  if (/[?&]previa=semacesso/.test(location.search)) { window.addEventListener('DOMContentLoaded', function () { semAcesso('exemplo@gmail.com'); }); }
  /* ---------- sessão e papel ---------- */
  var sessaoP = null, papel = null, usuario = null;
  function pronto() {
    if (sessaoP) return sessaoP;
    if (/[?&]previa=/.test(location.search)) return (sessaoP = new Promise(function () {}));
    sessaoP = new Promise(function (resolve) {
      function tenta() {
        sb.auth.getSession().then(function (r) {
          var s = r.data && r.data.session;
          if (!s) { pedeLogin(); return; }
          usuario = s.user;
          sb.from('usuarios').select('papel').eq('igreja_id', CFG.igreja).eq('user_id', s.user.id).maybeSingle().then(function (q) {
            if (q.error || !q.data) { semAcesso(s.user.email); return; }
            papel = q.data.papel; esconde(); poeSair(); resolve(s);
          });
        });
      }
      sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_IN' && !usuario) tenta(); if (ev === 'SIGNED_OUT' && usuario) location.reload(); });
      tenta();
    });
    return sessaoP;
  }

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
  function avisa(c, id) {
    fila.add(c + '\u0000' + id);
    if (agendado) return; agendado = true;
    setTimeout(function () {
      agendado = false; var L = Array.from(fila); fila.clear(); var cs = new Set();
      L.forEach(function (k) { var p = k.split('\u0000'); cs.add(p[0]); (ouvD[p[0] + '/' + p[1]] || new Set()).forEach(function (fn) { try { fn(snapD(p[0], p[1])); } catch (e) { console.error(e); } }); });
      cs.forEach(function (c) { (ouvC[c] || new Set()).forEach(function (fn) { try { fn(snapC(c)); } catch (e) { console.error(e); } }); });
    }, 30);
  }
  function carrega() {
    if (carregado) return carregado;
    carregado = (async function () {
      var de = 0, passo = 1000;
      for (;;) {
        var r = await sb.from('docs').select('colecao,id,data').eq('igreja_id', CFG.igreja).order('colecao').order('id').range(de, de + passo - 1);
        if (r.error) throw r.error;
        r.data.forEach(function (x) { mapa(x.colecao).set(x.id, x.data); });
        if (r.data.length < passo) break; de += passo;
      }
      sb.channel('docs-' + CFG.igreja)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'docs', filter: 'igreja_id=eq.' + CFG.igreja }, function (p) {
          if (p.eventType === 'DELETE') { var o = p.old || {}; if (o.colecao) { mapa(o.colecao).delete(o.id); avisa(o.colecao, o.id); } return; }
          var n = p.new; if (!n || !n.colecao) return; mapa(n.colecao).set(n.id, n.data); avisa(n.colecao, n.id);
        })
        .subscribe();
      document.addEventListener('visibilitychange', function () { if (!document.hidden) recarrega(); });
    })();
    return carregado;
  }
  var ultimo = Date.now();
  async function recarrega() {
    if (Date.now() - ultimo < 60000) return; ultimo = Date.now();
    try {
      var de = 0, passo = 1000, novo = {};
      for (;;) {
        var r = await sb.from('docs').select('colecao,id,data').eq('igreja_id', CFG.igreja).order('colecao').order('id').range(de, de + passo - 1);
        if (r.error) return;
        r.data.forEach(function (x) { (novo[x.colecao] || (novo[x.colecao] = new Map())).set(x.id, x.data); });
        if (r.data.length < passo) break; de += passo;
      }
      Object.keys(novo).concat(Object.keys(cache)).forEach(function (c) {
        var a = mapa(c), b = novo[c] || new Map(), mud = false;
        b.forEach(function (v, id) { if (JSON.stringify(a.get(id)) !== JSON.stringify(v)) { a.set(id, v); mud = true; avisa(c, id); } });
        Array.from(a.keys()).forEach(function (id) { if (!b.has(id)) { a.delete(id); mud = true; avisa(c, id); } });
      });
    } catch (e) {}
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
        carrega().then(function () { fn(snapD(c, id)); }, function (e) { if (ferr) ferr(erro(e)); });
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
  var db = {
    collection: function (c) {
      return {
        doc: function (id) { return docRef(c + '/' + id); },
        onSnapshot: function (fn, ferr) {
          (ouvC[c] || (ouvC[c] = new Set())).add(fn);
          carrega().then(function () { fn(snapC(c)); }, function (e) { if (ferr) ferr(erro(e)); });
          return function () { ouvC[c].delete(fn); };
        },
        get: function () { return carrega().then(function () { return snapC(c); }); }
      };
    },
    doc: docRef
  };

  /* ---------- quem está logado ---------- */
  var user = {
    id: async function () { return usuario && usuario.id; },
    canEdit: async function () { return papel === 'admin'; },
    name: async function () { var m = (usuario && usuario.user_metadata) || {}; return m.full_name || m.name || ''; },
    email: async function () { return usuario && usuario.email; },
    sair: function () { return sb.auth.signOut().then(function () { location.reload(); }); }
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
    var r = await sb.from('convites').select('email,papel,nome,criado_em').eq('igreja_id', CFG.igreja).order('email');
    conv = r.error ? [] : r.data; convCarregando = false;
    var el = document.getElementById('pvConv'); if (el) el.outerHTML = window.pvConvites();
  }
  var PAP = { admin: 'Administrador', editor: 'Editor', leitor: 'Só leitura' };
  window.pvConvites = function () {
    var eu = usuario ? escH(usuario.email) : '';
    var topo = '<p class="small muted" style="margin:14px 0 0">Você entrou como <b>' + eu + '</b> · <button type="button" class="lnk" data-pvx="sair">Sair</button></p>';
    if (papel !== 'admin') return '<div id="pvConv">' + topo + '</div>';
    if (conv === null) { setTimeout(carregaConv, 0); return '<div id="pvConv">' + topo + '<p class="small muted">Carregando a lista de acesso…</p></div>'; }
    return '<div id="pvConv">' + topo + '<section class="card" style="margin-top:12px"><header><h3>Lista de acesso (entrar com Google)</h3><span class="count">' + conv.length + '</span></header><div class="body">' +
      '<p class="small muted" style="margin:8px 0 10px">Só entra no Portal quem estiver nesta lista. A pessoa usa a conta Google desse e-mail.</p>' +
      '<form id="pvConvF" class="row" style="gap:8px;flex-wrap:wrap"><input class="inp" name="email" type="email" required placeholder="e-mail da pessoa" style="flex:2 1 220px"><input class="inp" name="nome" placeholder="nome completo" style="flex:2 1 200px"><select class="inp" name="papel" style="flex:1 1 140px"><option value="editor">Editor</option><option value="leitor">Só leitura</option><option value="admin">Administrador</option></select><button class="btn pri">Liberar acesso</button></form>' +
      conv.map(function (c) { return '<div class="pr"><span class="nm">' + escH(c.nome || c.email) + '<small>' + escH(c.email) + ' · ' + (PAP[c.papel] || c.papel) + '</small></span>' + (usuario && c.email === String(usuario.email).toLowerCase() ? '<span class="tiny muted">você</span>' : '<button type="button" class="btn sm" data-pvx="tirar" data-email="' + escH(c.email) + '">Tirar acesso</button>') + '</div>'; }).join('') +
      '</div></section></div>';
  };
  document.addEventListener('submit', async function (ev) {
    if (!ev.target || ev.target.id !== 'pvConvF') return; ev.preventDefault(); ev.stopImmediatePropagation();
    var fd = new FormData(ev.target), email = String(fd.get('email') || '').trim().toLowerCase();
    if (!email) return;
    var r = await sb.from('convites').upsert({ igreja_id: CFG.igreja, email: email, papel: String(fd.get('papel') || 'editor'), nome: String(fd.get('nome') || '').trim() || null });
    if (r.error) { alertaPv('Não consegui liberar: ' + r.error.message); return; }
    alertaPv('Acesso liberado para ' + email); carregaConv();
  }, true);
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-pvx]'); if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation();
    if (b.dataset.pvx === 'sair') { user.sair(); return; }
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
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });

  pronto();
})();

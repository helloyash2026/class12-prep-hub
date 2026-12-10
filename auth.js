/* Class 12 Study Hub accounts — step 1: accounts kept on this device.
   Each student gets a username + password and their own saved progress.
   Passwords are never stored: only a salted PBKDF2-SHA256 hash (150,000 rounds).
   The same API (signUp / signIn / signOut / ...) will later be backed by the cloud database. */
(function () {
  if (window.BPHAuth) return;
  var UKEY = "bphacct_users", SKEY = "bphacct_session", FKEY = "bphacct_fail";
  var DBN = "bph_accounts", ST = "profiles", ITER = 150000;
  var KEEP = { bph_skin: 1 };           // device setting, shared by everyone on this device
  var EXTRA = ["bphbak_prerestore"];    // per-person data that is not a bph_ key

  function lsOK() { try { var t = "__bph_t"; localStorage.setItem(t, "1"); localStorage.removeItem(t); return true; } catch (e) { return false; } }
  function available() { return lsOK(); }
  function subtleOK() { try { return !!(window.crypto && crypto.subtle && crypto.subtle.importKey && window.isSecureContext !== false); } catch (e) { return false; } }
  function norm(u) { return String(u == null ? "" : u).trim().toLowerCase(); }
  function validUser(u) { return /^[a-z0-9_.@-]{3,40}$/.test(u); }
  function readJSON(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } }
  function users() { var o = readJSON(UKEY, {}); return o && typeof o === "object" ? o : {}; }
  function saveUsers(o) { localStorage.setItem(UKEY, JSON.stringify(o)); }
  function b64(buf) { var a = new Uint8Array(buf), s = ""; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
  function unb64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function rnd(n) { var a = new Uint8Array(n); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256); } return a; }
  function same(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
  /* ---- password hashing that also works where the browser's crypto.subtle is missing
     (files opened from WhatsApp or a file manager are not a "secure context").
     Same PBKDF2-HMAC-SHA256 result as crypto.subtle, so accounts work in both. ---- */
  var K256 = new Int32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  var H0 = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var W = new Int32Array(64);
  function compress(st, blk) { // st: Int32Array(8) updated in place; blk: Int32Array(16) big-endian words
    var i, a = st[0], b = st[1], c = st[2], d = st[3], e = st[4], f = st[5], g = st[6], h = st[7], t1, t2, x, y;
    for (i = 0; i < 16; i++) W[i] = blk[i];
    for (i = 16; i < 64; i++) { x = W[i - 15]; y = W[i - 2];
      W[i] = (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + W[i - 16] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10)) + W[i - 7] | 0; }
    for (i = 0; i < 64; i++) {
      t1 = h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K256[i] + W[i] | 0;
      t2 = (((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c)) | 0;
      h = g; g = f; f = e; e = d + t1 | 0; d = c; c = b; b = a; a = t1 + t2 | 0; }
    st[0] = st[0] + a | 0; st[1] = st[1] + b | 0; st[2] = st[2] + c | 0; st[3] = st[3] + d | 0;
    st[4] = st[4] + e | 0; st[5] = st[5] + f | 0; st[6] = st[6] + g | 0; st[7] = st[7] + h | 0;
  }
  function sha256Bytes(bytes) { // full SHA-256 of a byte array -> Int32Array(8)
    var st = new Int32Array(H0), n = bytes.length, total = ((n + 9 + 63) >> 6) << 6, buf = new Uint8Array(total), blk = new Int32Array(16), i, j;
    buf.set(bytes); buf[n] = 0x80; var bits = n * 8; buf[total - 4] = (bits >>> 24) & 255; buf[total - 3] = (bits >>> 16) & 255; buf[total - 2] = (bits >>> 8) & 255; buf[total - 1] = bits & 255;
    buf[total - 5] = Math.floor(n / 0x20000000) & 255;
    for (i = 0; i < total; i += 64) { for (j = 0; j < 16; j++) blk[j] = (buf[i + 4 * j] << 24) | (buf[i + 4 * j + 1] << 16) | (buf[i + 4 * j + 2] << 8) | buf[i + 4 * j + 3]; compress(st, blk); }
    return st;
  }
  function wordsToBytes(w) { var o = new Uint8Array(w.length * 4); for (var i = 0; i < w.length; i++) { o[4 * i] = w[i] >>> 24; o[4 * i + 1] = (w[i] >>> 16) & 255; o[4 * i + 2] = (w[i] >>> 8) & 255; o[4 * i + 3] = w[i] & 255; } return o; }
  function pbkdf2js(pwBytes, salt, iter) { // PBKDF2-HMAC-SHA256, one 32-byte block
    var key = pwBytes.length > 64 ? wordsToBytes(sha256Bytes(pwBytes)) : pwBytes, kb = new Uint8Array(64); kb.set(key);
    var ipad = new Int32Array(16), opad = new Int32Array(16), i, j;
    for (j = 0; j < 16; j++) { var w = (kb[4 * j] << 24) | (kb[4 * j + 1] << 16) | (kb[4 * j + 2] << 8) | kb[4 * j + 3]; ipad[j] = w ^ 0x36363636; opad[j] = w ^ 0x5c5c5c5c; }
    var istate = new Int32Array(H0), ostate = new Int32Array(H0); compress(istate, ipad); compress(ostate, opad);
    // first round: HMAC(key, salt || INT(1)) computed the long way
    var msg = new Uint8Array(64 + salt.length + 4); msg.set(kb.map(function (x) { return x ^ 0x36; })); msg.set(salt, 64); msg[msg.length - 1] = 1;
    var inner = wordsToBytes(sha256Bytes(msg)), om = new Uint8Array(96); om.set(kb.map(function (x) { return x ^ 0x5c; })); om.set(inner, 64);
    var u = sha256Bytes(om), t = new Int32Array(u), blk = new Int32Array(16), st = new Int32Array(8);
    for (i = 1; i < iter; i++) { // fast path: 2 compressions per round using the saved pad states
      for (j = 0; j < 8; j++) blk[j] = u[j]; blk[8] = 0x80000000; for (j = 9; j < 15; j++) blk[j] = 0; blk[15] = 768;
      st.set(istate); compress(st, blk);
      for (j = 0; j < 8; j++) blk[j] = st[j];
      st.set(ostate); compress(st, blk);
      for (j = 0; j < 8; j++) { u[j] = st[j]; t[j] ^= st[j]; }
    }
    return wordsToBytes(t).buffer;
  }
  function utf8(s) { if (window.TextEncoder) return new TextEncoder().encode(s); var o = unescape(encodeURIComponent(s)), a = new Uint8Array(o.length); for (var i = 0; i < o.length; i++) a[i] = o.charCodeAt(i); return a; }
  function hash(secret, salt, iter) {
    iter = iter || ITER;
    if (subtleOK()) {
      return crypto.subtle.importKey("raw", utf8(secret), "PBKDF2", false, ["deriveBits"]).then(function (key) {
        return crypto.subtle.deriveBits({ name: "PBKDF2", salt: unb64(salt), iterations: iter, hash: "SHA-256" }, key, 256);
      }).then(b64, function () { return b64(pbkdf2js(utf8(secret), unb64(salt), iter)); });
    }
    return new Promise(function (res) { setTimeout(function () { res(b64(pbkdf2js(utf8(secret), unb64(salt), iter))); }, 30); });
  }
  function newCode() { var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = rnd(12), s = ""; for (var i = 0; i < 12; i++) { s += A[r[i] % A.length]; if (i === 3 || i === 7) s += "-"; } return s; }
  function normCode(c) { return String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function err(code, msg) { var e = new Error(msg); e.code = code; return e; }

  /* ---- IndexedDB: each person's saved progress ---- */
  var IDB = null, PKEY = "bphacct_p:";
  function withTime(p, ms) { return new Promise(function (res, rej) { var t = setTimeout(function () { rej(err("slow", "timeout")); }, ms); p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); }); }); }
  function idb() {
    if (IDB === false) return Promise.reject(err("noidb", "no IndexedDB"));
    if (IDB) return Promise.resolve(IDB);
    return withTime(new Promise(function (res, rej) { try { var r = indexedDB.open(DBN, 1); r.onupgradeneeded = function () { r.result.createObjectStore(ST); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); } }), 3000)
      .then(function (db) { IDB = db; return db; }, function (e) { IDB = false; throw e; });
  }
  function lsPut(k, v) { localStorage.setItem(PKEY + k, JSON.stringify(v)); }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(PKEY + k) || "null"); } catch (e) { return null; } }
  function put(k, v) { return idb().then(function (db) { return withTime(new Promise(function (res, rej) { var tx = db.transaction(ST, "readwrite"); tx.objectStore(ST).put(v, k); tx.oncomplete = function () { try { localStorage.removeItem(PKEY + k); } catch (e) {} res(); }; tx.onerror = function () { rej(tx.error); }; }), 4000); }).catch(function () { lsPut(k, v); }); }
  function get(k) { return idb().then(function (db) { return withTime(new Promise(function (res, rej) { var q = db.transaction(ST).objectStore(ST).get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; }), 4000); }).then(function (v) { return v || lsGet(k); }, function () { return lsGet(k); }); }
  function del(k) { try { localStorage.removeItem(PKEY + k); } catch (e) {} return idb().then(function (db) { return new Promise(function (res) { var tx = db.transaction(ST, "readwrite"); tx.objectStore(ST).delete(k); tx.oncomplete = function () { res(); }; tx.onerror = function () { res(); }; }); }).catch(function () {}); }

  /* ---- the progress currently on screen ---- */
  function liveKeys() { var ks = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf("bph_") === 0 && !KEEP[k] || EXTRA.indexOf(k) >= 0)) ks.push(k); } return ks; }
  function snapshot() {
    var o = {}, m = window.__MEM || {};
    Object.keys(m).forEach(function (k) { if (k.indexOf("bph_") === 0 && !KEEP[k]) o[k] = m[k]; });
    liveKeys().forEach(function (k) { o[k] = localStorage.getItem(k); });
    return o;
  }
  function hasProgress(o) { o = o || snapshot(); return Object.keys(o).some(function (k) { return !/^bph_(stream(9|10|11)?|days|class)$/.test(k) && k.indexOf("bph_") === 0; }); }
  function clearLive() {
    liveKeys().forEach(function (k) { localStorage.removeItem(k); });
    var m = window.__MEM || {};
    Object.keys(m).forEach(function (k) { if ((k.indexOf("bph_") === 0 && !KEEP[k]) || k === "__prerestore") delete m[k]; });
  }
  function loadLive(o) {
    if (!o) return;
    Object.keys(o).forEach(function (k) {
      if (((k.indexOf("bph_") === 0 && !KEEP[k]) || EXTRA.indexOf(k) >= 0) && typeof o[k] === "string") {
        try { localStorage.setItem(k, o[k]); } catch (e) {}
        if (window.__MEM) window.__MEM[k] = o[k];
      }
    });
  }

  /* ---- session ---- */
  function current() {
    var s = readJSON(SKEY, null); if (!s || !s.u) return null;
    var u = users()[s.u]; if (!u) return null;
    return { username: s.u, name: u.name || s.u, created: u.created, since: s.at };
  }
  function setSession(u) { localStorage.setItem(SKEY, JSON.stringify({ u: u, at: Date.now() })); }
  function endSession() { localStorage.removeItem(SKEY); }

  /* ---- slow down password guessing on this device ---- */
  function failState(u) { var f = readJSON(FKEY, {}); return (f && f[u]) || { n: 0, until: 0 }; }
  function noteFail(u) { var f = readJSON(FKEY, {}) || {}, s = f[u] || { n: 0, until: 0 }; s.n++; if (s.n >= 5) { s.until = Date.now() + 60000 * Math.min(10, s.n - 4); } f[u] = s; localStorage.setItem(FKEY, JSON.stringify(f)); }
  function failErr(u, msg) { noteFail(u); var s = failState(u); if (s.until > Date.now()) return err("locked", "Too many wrong tries. Wait " + Math.ceil((s.until - Date.now()) / 60000) + " minute" + (Math.ceil((s.until - Date.now()) / 60000) > 1 ? "s" : "") + ", then try again."); return err("wrong", msg); }
  function clearFail(u) { var f = readJSON(FKEY, {}) || {}; delete f[u]; localStorage.setItem(FKEY, JSON.stringify(f)); }
  function checkLock(u) { var s = failState(u); if (s.until > Date.now()) { var sec = Math.ceil((s.until - Date.now()) / 1000); throw err("locked", "Too many wrong tries. Wait " + (sec > 60 ? Math.ceil(sec / 60) + " minutes" : sec + " seconds") + ", then try again."); } }

  function checkPassword(p) {
    if (typeof p !== "string" || p.length < 8) throw err("weak", "Use at least 8 characters for the password.");
    if (p.length > 128) throw err("weak", "That password is too long (128 characters at most).");
    if (/^\s|\s$/.test(p)) throw err("weak", "The password can't start or end with a space.");
  }
  function cleanPw(p) { return String(p == null ? "" : p).replace(/^\s+|\s+$/g, ""); }
  function verify(u, password) {
    var rec = users()[u]; if (!rec) return Promise.resolve(false);
    return hash(cleanPw(password), rec.salt, rec.iter).then(function (h) { return same(h, rec.hash); });
  }

  var API = {
    available: available,
    current: current,
    hasProgress: function () { return hasProgress(); },
    count: function () { return Object.keys(users()).length; },
    list: function () { var all = users(); return Object.keys(all).sort().map(function (u) { return { username: u, name: all[u].name || u }; }); },
    validUser: function (u) { return validUser(norm(u)); },

    signUp: function (o) {
      return Promise.resolve().then(function () {
        if (!available()) throw err("unavailable", "Accounts need a browser that can save data, such as Chrome.");
        if (current()) throw err("busy", "Log out first, then create the new account.");
        var u = norm(o.username), name = String(o.name || "").trim().slice(0, 40);
        if (!validUser(u)) throw err("username", "Usernames are 3–40 characters: letters, numbers, and . _ - or @ (no spaces). An email address works too.");
        if (users()[u]) throw err("taken", "That username is already used on this device. Pick another, or log in.");
        checkPassword(o.password);
        if (o.password !== o.confirm) throw err("mismatch", "The two passwords don't match.");
        var salt = b64(rnd(16)), rsalt = b64(rnd(16)), code = newCode();
        return Promise.all([hash(o.password, salt), hash(normCode(code), rsalt, 60000)]).then(function (h) {
          var all = users();
          all[u] = { name: name || u, salt: salt, hash: h[0], iter: ITER, rsalt: rsalt, rhash: h[1], created: Date.now() };
          var step = Promise.resolve();
          if (!o.keepProgress) { var g = snapshot(); step = put("guest", { data: g, savedAt: Date.now() }).then(function () { clearLive(); }); }
          else { EXTRA.forEach(function (k) { localStorage.removeItem(k); }); step = put("guest", { data: {}, savedAt: Date.now() }); }
          return step.then(function () { saveUsers(all); setSession(u); return put("u:" + u, { data: snapshot(), savedAt: Date.now() }).catch(function () {}); })
            .then(function () { return { username: u, recovery: code }; });
        });
      });
    },

    signIn: function (username, password) {
      return Promise.resolve().then(function () {
        if (!available()) throw err("unavailable", "Accounts need a browser that can save data, such as Chrome.");
        var u = norm(username);
        if (!u || !password) throw err("empty", "Enter your username and password.");
        if (current()) throw err("busy", "Someone is already logged in. Log out first.");
        if (!users()[u]) throw err("nouser", "There is no account called \u201c" + u + "\u201d saved in this browser. An account only works in the browser, phone and web address where it was made. Check that, or create the account here.");
        checkLock(u);
        return verify(u, password).then(function (ok) {
          if (!ok) { throw failErr(u, "That password is not correct. Passwords care about capital letters, so check Caps Lock. Forgot it? Use \u201cForgot password\u201d with your recovery code."); }
          clearFail(u);
          return put("guest", { data: snapshot(), savedAt: Date.now() }).then(function () { return get("u:" + u); }).then(function (p) {
            clearLive(); loadLive(p && p.data); setSession(u); return { username: u };
          });
        });
      });
    },

    save: function () {
      var c = current(); if (!c || !available()) return Promise.resolve(false);
      return put("u:" + c.username, { data: snapshot(), savedAt: Date.now() }).then(function () { return true; }, function () { return false; });
    },

    signOut: function () {
      var c = current(); if (!c) return Promise.resolve(false);
      return put("u:" + c.username, { data: snapshot(), savedAt: Date.now() }).then(function () { return get("guest"); }).then(function (g) {
        clearLive(); endSession(); loadLive(g && g.data); return true;
      });
    },

    setName: function (name) {
      var c = current(); if (!c) return false; var all = users();
      all[c.username].name = String(name || "").trim().slice(0, 40) || c.username; saveUsers(all); return true;
    },

    changePassword: function (oldPw, newPw, confirm) {
      var c = current();
      return Promise.resolve().then(function () {
        if (!c) throw err("signedout", "Log in first.");
        checkPassword(newPw); if (newPw !== confirm) throw err("mismatch", "The two new passwords don't match.");
        checkLock(c.username);
        return verify(c.username, oldPw);
      }).then(function (ok) {
        if (!ok) { throw failErr(c.username, "Your current password is not correct."); }
        var salt = b64(rnd(16));
        return hash(newPw, salt).then(function (h) { var all = users(); all[c.username].salt = salt; all[c.username].hash = h; all[c.username].iter = ITER; saveUsers(all); clearFail(c.username); return true; });
      });
    },

    resetWithCode: function (username, code, newPw, confirm) {
      var u = norm(username);
      return Promise.resolve().then(function () {
        var rec = users()[u]; if (!rec) throw err("wrong", "Username or recovery code is not correct.");
        checkPassword(newPw); if (newPw !== confirm) throw err("mismatch", "The two new passwords don't match.");
        checkLock(u);
        return hash(normCode(code), rec.rsalt, 60000).then(function (h) { return same(h, rec.rhash); });
      }).then(function (ok) {
        if (!ok) { throw failErr(u, "Username or recovery code is not correct."); }
        var salt = b64(rnd(16)), rsalt = b64(rnd(16)), fresh = newCode();
        return Promise.all([hash(newPw, salt), hash(normCode(fresh), rsalt, 60000)]).then(function (h) {
          var all = users(); Object.assign(all[u], { salt: salt, hash: h[0], iter: ITER, rsalt: rsalt, rhash: h[1] }); saveUsers(all); clearFail(u);
          return { username: u, recovery: fresh };
        });
      });
    },

    newRecoveryCode: function (password) {
      var c = current();
      return Promise.resolve().then(function () { if (!c) throw err("signedout", "Log in first."); checkLock(c.username); return verify(c.username, password); }).then(function (ok) {
        if (!ok) { throw failErr(c.username, "Your password is not correct."); }
        var rsalt = b64(rnd(16)), fresh = newCode();
        return hash(normCode(fresh), rsalt, 60000).then(function (h) { var all = users(); all[c.username].rsalt = rsalt; all[c.username].rhash = h; saveUsers(all); clearFail(c.username); return fresh; });
      });
    },

    deleteAccount: function (password) {
      var c = current();
      return Promise.resolve().then(function () { if (!c) throw err("signedout", "Log in first."); checkLock(c.username); return verify(c.username, password); }).then(function (ok) {
        if (!ok) { throw failErr(c.username, "Your password is not correct."); }
        var lib = {}; try { lib = JSON.parse(localStorage.getItem("bph_libidx") || "{}") || {}; } catch (e) {}
        return del("u:" + c.username).then(function () { return get("guest"); }).then(function (g) {
          var all = users(); delete all[c.username]; saveUsers(all); clearFail(c.username);
          clearLive(); endSession(); loadLive(g && g.data);
          return Object.keys(lib);   // paper-library files to remove
        });
      });
    }
  };
  window.BPHAuth = API;
})();

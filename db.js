// Base de datos de Rutina (Supabase). Lo usan las tres solapas.
// Cada solapa guarda un solo bloque JSON en la tabla `datos` (una fila por solapa).
// Las reglas de la tabla (supabase/esquema.sql) hacen que cada usuaria vea solo sus filas,
// por eso la clave publicable puede estar en este repo público.
(function () {
  const URL = "https://htjtunuxfvziulvlpjdj.supabase.co";
  const CLAVE = "sb_publishable_zYsqOvWECCV7Giz2bI6GRQ_807aY_-6";
  const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js";

  let cliente = null;
  let usuaria = null;
  const listo = cargarLib().then(async () => {
    if (!window.supabase || !URL) return;
    cliente = window.supabase.createClient(URL, CLAVE);
    const { data } = await cliente.auth.getSession();
    usuaria = data.session ? data.session.user : null;
    cliente.auth.onAuthStateChange((_e, s) => {
      const antes = !!usuaria;
      usuaria = s ? s.user : null;
      pintar();
      if (antes !== !!usuaria) window.dispatchEvent(new CustomEvent("rutinadb:sesion", { detail: { conectada: !!usuaria } }));
    });
    pintar();
  });

  function cargarLib() {
    return new Promise((ok) => {
      if (window.supabase) return ok();
      const s = document.createElement("script");
      s.src = LIB;
      s.onload = ok;
      s.onerror = ok; // sin conexión: las solapas siguen con lo guardado en el dispositivo
      document.head.appendChild(s);
    });
  }

  async function leer(solapa) {
    await listo;
    if (!usuaria) return null;
    const { data, error } = await cliente.from("datos").select("contenido").eq("solapa", solapa).maybeSingle();
    if (error) throw error;
    return data ? data.contenido : null;
  }

  async function guardar(solapa, contenido) {
    await listo;
    if (!usuaria) throw new Error("sin sesión");
    const { error } = await cliente.from("datos").upsert(
      { user_id: usuaria.id, solapa, contenido, actualizado: new Date().toISOString() },
      { onConflict: "user_id,solapa" }
    );
    if (error) throw error;
  }

  // Lee lo último de la base, aplica el cambio y lo guarda.
  async function cambiar(solapa, fn) {
    const d = (await leer(solapa)) || {};
    const nuevo = fn(d) || d;
    await guardar(solapa, nuevo);
    return nuevo;
  }

  // ---------- botón de sesión ----------
  // Va en la barra de arriba (la arma ritmo.js) y usa los colores de ritmo.css.
  const css = `
    #rdb{position:relative;font-size:.875rem}
    #rdb button{min-height:44px;padding:0 10px;font-weight:500;color:var(--muted);white-space:nowrap}
    #rdb .entrar{color:var(--accent-ink);font-weight:600}
    #rdb .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--accent);margin-right:7px;vertical-align:1px}
    #rdb form{position:absolute;right:0;top:48px;z-index:50;width:min(288px,calc(100vw - 32px));display:grid;gap:10px;padding:16px;
      background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 12px 32px rgba(0,0,0,.16)}
    #rdb input{width:100%;min-height:44px;padding:8px 12px;font-size:1rem;background:var(--bg);border:1px solid var(--line-strong);border-radius:var(--radius-sm)}
    #rdb form button{background:var(--accent);color:var(--on-accent);font-weight:600;border-radius:var(--radius-sm)}
    #rdb form .cerrar{background:none;color:var(--muted);font-weight:500}
    #rdb small{color:var(--neg);font-size:.875rem}
    #rdb small:empty{display:none}`;
  let abierto = false;
  function pintar() {
    if (!cliente) return;
    let caja = document.getElementById("rdb");
    if (!caja) {
      const st = document.createElement("style");
      st.textContent = css;
      document.head.appendChild(st);
      caja = document.createElement("div");
      caja.id = "rdb";
      (document.querySelector(".r-acciones") || document.body).prepend(caja);
    }
    if (usuaria) {
      caja.innerHTML = `<button title="Guardando en la base. Tocá para salir"><span class="dot"></span>Conectada</button>`;
      caja.querySelector("button").onclick = async () => {
        if (confirm("¿Salir en este dispositivo? Lo anotado queda guardado en la base.")) await cliente.auth.signOut();
      };
    } else if (!abierto) {
      caja.innerHTML = `<button class="entrar">Entrar</button>`;
      caja.querySelector("button").onclick = () => { abierto = true; pintar(); };
    } else {
      caja.innerHTML = `<form><input type="email" placeholder="Tu mail" aria-label="Tu mail" autocomplete="username" required>
        <input type="password" placeholder="Contraseña" aria-label="Contraseña" autocomplete="current-password" required>
        <small role="alert"></small><button type="submit">Entrar</button><button type="button" class="cerrar">Cancelar</button></form>`;
      const f = caja.querySelector("form");
      f.onsubmit = async (e) => {
        e.preventDefault();
        const [mail, clave] = f.querySelectorAll("input");
        const { error } = await cliente.auth.signInWithPassword({ email: mail.value.trim(), password: clave.value });
        if (error) { f.querySelector("small").textContent = "No pude entrar. Revisá el mail y la contraseña."; return; }
        abierto = false;
      };
      f.querySelector(".cerrar").onclick = () => { abierto = false; pintar(); };
      f.querySelector("input").focus();
    }
  }

  window.RutinaDB = { listo, leer, guardar, cambiar, conectada: () => !!usuaria };
})();

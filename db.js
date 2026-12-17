// Base de datos de Rutina (Supabase). Lo usan las tres solapas.
// Cada solapa guarda un solo bloque JSON en la tabla `datos` (una fila por solapa).
// Las reglas de la tabla (supabase/esquema.sql) hacen que cada usuaria vea solo sus filas,
// por eso la clave publicable puede estar en este repo público.
(function () {
  const URL = "PEGAR_URL_DEL_PROYECTO"; // la completa Claude cuando el proyecto existe
  const CLAVE = "PEGAR_CLAVE_PUBLICABLE";
  const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.min.js";

  let cliente = null;
  let usuaria = null;
  const listo = cargarLib().then(async () => {
    if (!window.supabase || URL.startsWith("PEGAR")) return;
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
  const css = `
    #rdb{position:fixed;right:12px;bottom:12px;z-index:50;font:600 .85rem "Baloo 2",system-ui,sans-serif}
    #rdb button{font:inherit;border:1px solid #d1d5db;background:#fff;color:#111;border-radius:999px;padding:6px 14px;box-shadow:0 4px 12px rgba(16,24,40,.08);cursor:pointer}
    #rdb form{display:grid;gap:8px;background:#fff;border:1px solid #d1d5db;border-radius:16px;padding:14px;box-shadow:0 8px 24px rgba(16,24,40,.12);width:240px}
    #rdb input{font:inherit;font-weight:500;border:1px solid #d1d5db;border-radius:10px;padding:8px 10px}
    #rdb small{color:#b42318;font-weight:500}
    #rdb .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#0e7a43;margin-right:6px}`;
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
      document.body.appendChild(caja);
    }
    if (usuaria) {
      caja.innerHTML = `<button title="Tocá para salir"><span class="dot"></span>Guardando en la base</button>`;
      caja.querySelector("button").onclick = async () => {
        if (confirm("¿Salir en este dispositivo? Lo anotado queda guardado en la base.")) await cliente.auth.signOut();
      };
    } else if (!abierto) {
      caja.innerHTML = `<button>Entrar para guardar en la base</button>`;
      caja.querySelector("button").onclick = () => { abierto = true; pintar(); };
    } else {
      caja.innerHTML = `<form><input type="email" placeholder="Tu mail" autocomplete="username" required>
        <input type="password" placeholder="Contraseña" autocomplete="current-password" required>
        <button type="submit">Entrar</button><small></small></form>`;
      const f = caja.querySelector("form");
      f.onsubmit = async (e) => {
        e.preventDefault();
        const [mail, clave] = f.querySelectorAll("input");
        const { error } = await cliente.auth.signInWithPassword({ email: mail.value.trim(), password: clave.value });
        if (error) { f.querySelector("small").textContent = "No pude entrar. Revisá el mail y la contraseña."; return; }
        abierto = false;
      };
      f.querySelector("input").focus();
    }
  }

  window.RutinaDB = { listo, leer, guardar, cambiar, conectada: () => !!usuaria };
})();

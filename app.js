(() => {
  const config = window.SUBSCRIP || {};
  const $ = (nombre) => document.querySelector(`[data-${nombre}]`);

  const fecha = config.fechaLanzamiento ? new Date(config.fechaLanzamiento) : null;
  const hayFecha = fecha !== null && !Number.isNaN(fecha.getTime());
  if (config.fechaLanzamiento && !hayFecha) {
    console.warn("config.js: fechaLanzamiento no tiene un formato válido:", config.fechaLanzamiento);
  }
  const enlace = (config.enlacePlayStore || "").trim();

  const dos = (n) => String(n).padStart(2, "0");
  let reloj;

  function pintar() {
    const faltan = hayFecha ? fecha.getTime() - Date.now() : 0;
    const contando = hayFecha && faltan > 0;
    // Publicada: hay enlace y no queda nada que esperar.
    const publicada = Boolean(enlace) && !contando;

    $("contador").hidden = !contando;
    $("fecha").hidden = !contando;

    if (contando) {
      const s = Math.floor(faltan / 1000);
      $("dias").textContent = Math.floor(s / 86400);
      $("horas").textContent = dos(Math.floor(s / 3600) % 24);
      $("minutos").textContent = dos(Math.floor(s / 60) % 60);
      $("segundos").textContent = dos(s % 60);
      $("fecha").textContent = "El " + fecha.toLocaleDateString("es-ES", {
        day: "numeric", month: "long", year: "numeric",
      });
    }

    let estado = "Próximamente disponible en Android";
    let cierre = "Muy pronto en tu Android";
    if (contando) estado = "Disponible en Android en";
    if (publicada) {
      estado = "Ya disponible en Android";
      cierre = "Ya puedes descargar Subscrip";
    }
    $("estado").textContent = estado;
    $("cierre").textContent = cierre;

    const boton = $("play");
    boton.hidden = !(enlace && (publicada || config.mostrarBotonAntesDeLaFecha));
    if (!boton.hidden) boton.href = enlace;
    $("play-antes").textContent = contando ? "Resérvala en" : "Disponible en";

    if (!contando) clearInterval(reloj);
  }

  if (hayFecha) reloj = setInterval(pintar, 1000);
  pintar();

  $("anio").textContent = new Date().getFullYear();

  const carril = $("carril");
  const botones = [...document.querySelectorAll("[data-mover]")];
  const actualizarFlechas = () => {
    const fin = carril.scrollWidth - carril.clientWidth;
    botones.forEach((b) => {
      b.disabled = b.dataset.mover === "-1" ? carril.scrollLeft <= 2 : carril.scrollLeft >= fin - 2;
    });
  };
  botones.forEach((b) => b.addEventListener("click", () => {
    const paso = carril.querySelector("figure").offsetWidth + 28;
    carril.scrollBy({ left: paso * Number(b.dataset.mover) });
  }));
  carril.addEventListener("scroll", actualizarFlechas, { passive: true });
  window.addEventListener("resize", actualizarFlechas);
  actualizarFlechas();
})();

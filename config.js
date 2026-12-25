// ─────────────────────────────────────────────────────────────
//  Lo ÚNICO que tienes que tocar cuando tengas fecha de salida.
// ─────────────────────────────────────────────────────────────
window.SUBSCRIP = {
  // Fecha y hora de salida. Déjalo vacío "" mientras no la sepas.
  // Formato: "AAAA-MM-DDTHH:MM:SS+01:00"
  //   +01:00 = hora peninsular en invierno · +02:00 = en verano
  // Ejemplo: "2027-03-15T10:00:00+01:00"
  fechaLanzamiento: "",

  // Enlace a la ficha de Google Play. Déjalo vacío "" mientras no la tengas.
  // Ejemplo: "https://play.google.com/store/apps/details?id=com.daniellorenzo.suscrip"
  enlacePlayStore: "",

  // Con fecha y enlace puestos, el botón aparece al terminar el contador.
  // Pon true solo si la ficha ya se puede abrir antes (prerregistro).
  mostrarBotonAntesDeLaFecha: false,
};

/**
 * Ajustes temporales del sitio.
 * `reservasAbiertas` muestra u oculta la reserva online en la web. Desde qué día
 * se puede pedir cita, el horario y las duraciones NO se cambian aquí: los
 * decide Órbita (tabla `web_booking_settings`, archivo `supabase/reservas_web.sql`
 * de Órbita). Si Órbita tiene las reservas paradas o no responde, la página de
 * cita muestra el teléfono y WhatsApp.
 */
export const SITE = {
  nombre: 'Sinestesya',
  claim: 'Salud integral',
  reservasAbiertas: true,
  /** Cuándo abre el centro. Se muestra en el aviso superior, en la página de cita y en las preguntas frecuentes. Pon `null` cuando ya esté abierto. */
  apertura: 'febrero de 2027' as string | null,
  /** Online desde el 1 de febrero de 2027. Presencial solo desde el 12 y si Sanidad lo permite: poner true entonces. */
  onlineDesde: '2027-02-01',
  presencialDesde: '2027-02-12',
  presencialPermitida: false,
  /** Mientras no haya logopeda no se ofrece cita de logopedia: solo aviso por WhatsApp. */
  logopediaReservable: false,
  /** Especialidades que solo se atienden en el centro: no se reservan hasta que abra la atención presencial. */
  soloPresencial: ['fisioterapia'] as string[],
}

/** ¿Se puede reservar ya esta especialidad en la web? */
export const sePuedeReservar = (area: string) =>
  area === 'logopedia' ? SITE.logopediaReservable : !SITE.soloPresencial.includes(area) || SITE.presencialPermitida

/** Función de Órbita que da los huecos y recibe las solicitudes (Supabase). */
export const RESERVAS_API: string =
  import.meta.env.VITE_RESERVAS_API || 'https://qgcywuzantcgoitrybwb.supabase.co/functions/v1/web-booking'

export const WHATSAPP = 'https://wa.me/34602533313'

/** Perfiles en redes. Salen en el pie y en los datos para Google (sameAs). */
export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/sinestesyalpda/' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/1451276648072389' },
]

/**
 * Enlace a las reseñas del Perfil de Empresa de Google. Pon aquí el enlace de la ficha
 * cuando esté verificada y el botón «Ver reseñas en Google» aparecerá en el bloque de contacto.
 * No se copian opiniones en la web (publicidad sanitaria: sin testimonios de pacientes).
 */
export const RESENAS_GOOGLE: string | null = null

/** Enlace de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (texto: string) => `${WHATSAPP}?text=${encodeURIComponent(texto)}`

/**
 * Datos legales de la empresa. Los campos en `null` se muestran como
 * «pendiente» en las páginas legales y se ocultan en el pie hasta tenerlos.
 */
export const EMPRESA = {
  razonSocial: 'Sinestesya Villarroya S.L.',
  cif: 'B05747308' as string | null,
  domicilioSocial: 'C/ Fuertes, 1 Bis, 50171 La Puebla de Alfindén (Zaragoza)' as string | null,
  registroMercantil: null as string | null,
  autorizacionSanitaria: null as string | null,
  /** Delegado de Protección de Datos (nombre o empresa y correo). Obligatorio en centros sanitarios (art. 34.1.l LOPDGDD). */
  dpd: 'Soufia Anbar (dpd@sinestesya.es)' as string | null,
  email: 'hola@sinestesya.es',
  telefono: '602 533 313',
  /** Fecha de la última revisión de los textos legales. */
  revisionLegal: 'diciembre de 2026',
  /** Pon `true` cuando la asesoría haya validado los textos: quita el aviso de borrador. */
  legalRevisado: false,
}

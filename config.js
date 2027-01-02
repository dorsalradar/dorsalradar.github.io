// Configuración de la versión online (Supabase).
// Estos dos valores son PÚBLICOS por diseño (la seguridad la ponen las reglas RLS de supabase/esquema.sql).
// Se sacan de Supabase → Project Settings → API Keys (Legacy) → "anon public".
// ¡Nunca pongas aquí la clave "service_role"!
// ("self" es la ventana en la web y también existe en el service worker, que lo usa para los avisos)
self.RR_CONFIG = {
  supabaseUrl: "https://wejdswvnatmjghiujgew.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlamRzd3ZuYXRtamdoaXVqZ2V3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3NzAyNTcsImV4cCI6MjExMDM0NjI1N30.iPD8V63YSZp9B-PSnEVHRI0b5H2xBYabo-hT6r0Rvfs",
  // Strava → Ajustes → Mi aplicación de API → "ID de cliente" (es público). El "Secreto de cliente"
  // NO va aquí: se guarda en Supabase → Edge Functions → Secrets (STRAVA_CLIENT_SECRET).
  stravaClientId: "",
  // «Continuar con Google»: el ID de cliente es público (Google Cloud → Credenciales). Vacío = el botón no sale.
  // Tiene que ser el mismo que hay en Supabase → Authentication → Sign In / Providers → Google.
  googleCliente: "45475675859-4ld84bqn7gp6g2uglgqks7u3ioupqudr.apps.googleusercontent.com",
  // «Continuar con Apple»: hace falta una cuenta de desarrollador de Apple (de pago) y activarlo en Supabase. false = el botón no sale.
  entrarApple: false,
  // Planes de pago (premium.js). false = todo como siempre (Entreno gratis, Coach Radar "muy pronto").
  // Ponerlo a true SOLO cuando esté todo listo para cobrar: ver ACTIVAR-COBROS.md.
  cobros: false,
  // Coach Radar sin cobros: solo para las cuentas del secreto COACH_CORREOS (el dueño); los demás ven «muy pronto».
  // Ponerlo a true cuando la función "coach" esté desplegada y la clave ANTHROPIC_API_KEY guardada.
  coach: true,
  // Ponerlo a true SOLO cuando Google publique la app para todo el mundo: en Android, «Instalar» llevará a Google Play.
  // Mientras dure la prueba cerrada, quien no sea tester vería «no encontrada».
  enPlay: false,
  // Botón y aviso del widget, solo dentro de la app de Android (1.2.0 en Google Play desde el 22 dic. 2026).
  widget: true,
};

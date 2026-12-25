import type { SiteDictionary } from './types';

export const es: SiteDictionary = {
  meta: {
    homeTitle: 'Sewy — Tu música, tu voz, tu ritmo | Bot de Discord (Beta)',
    homeDesc:
      'Sewy es un bot de Discord en fase Beta para música, comandos de voz, transcripción con Whisper y traducción en tiempo real. Inspirado en Lia.',
    commandsTitle: 'Comandos — Sewy (Beta)',
    commandsDesc:
      'Catálogo completo y verificado de los 49 comandos públicos de Sewy en Discord, organizados por categoría con parámetros, permisos y ejemplos.',
    changelogTitle: 'Actualizaciones — Sewy (Beta)',
    changelogDesc:
      'Historial público de cambios de Sewy, incluyendo el cierre arquitectónico de Gate 0A (0.2.0-beta.1) y el estado de validación DAVE.',
    dashboardTitle: 'Dashboard — Próximamente | Sewy',
    dashboardDesc:
      'Vista previa del futuro panel web de Sewy. Actualmente en planificación, sin autenticación ni conexiones activas todavía.',
    privacyTitle: 'Borrador de Política de Privacidad — Sewy',
    privacyDesc:
      'Borrador pendiente de revisión del titular sobre el tratamiento de datos en Sewy (Discord IDs, audio temporal e historial opt-in).',
    termsTitle: 'Borrador de Términos del Servicio — Sewy',
    termsDesc:
      'Borrador pendiente de revisión del titular con las condiciones de uso previstas para Sewy en fase Beta.',
    inviteTitle: 'Invitar a Sewy a Discord',
    inviteDesc: 'Añade a Sewy a tu servidor de Discord mediante el enlace oficial de autorización.',
    notFoundTitle: '404 — Pista no encontrada | Sewy',
    notFoundDesc: 'La ruta solicitada no existe en el sitio oficial de Sewy.',
  },
  nav: {
    home: 'Inicio',
    features: 'Características',
    commands: 'Comandos',
    updates: 'Actualizaciones',
    dashboard: 'Dashboard',
    invite: 'Añadir a Discord',
    switchLabel: 'EN',
    skipToContent: 'Saltar al contenido principal',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },
  hero: {
    badge: 'Beta · v0.2.0-beta.1',
    slogan: 'Tu música, tu voz, tu ritmo.',
    description:
      'Sewy es un bot de Discord para música, comandos de voz con Whisper, transcripción y traducción en tiempo real, diseñado con arquitectura asíncrona, privacidad por defecto y una personalidad propia.',
    ctaPrimary: 'Añadir a Discord',
    ctaSecondary: 'Explorar comandos',
    bannerAlt: 'Ilustración de Sewy, la gatita atigrada gris y blanca con audífonos y mezcladora de DJ frente a un cielo crepuscular.',
    avatarAlt: 'Avatar oficial de Sewy, gatita DJ con ojos dorados y audífonos violeta.',
    honestyNote:
      'Versión Beta en desarrollo: la validación de voz en vivo con cifrado DAVE (E2EE) de Discord sigue en proceso.',
  },
  player: {
    eyebrow: 'Cabina interactiva',
    title: 'Prueba la consola de Sewy',
    subtitle:
      'Una demostración visual interactiva inspirada en la mezcladora de Lia. Cambia de pista, ajusta el volumen y observa cómo los comandos de voz controlan la reproducción.',
    demoBadge: 'Demo visual simulada — sin audio real ni conexión al bot',
    nowPlaying: 'Reproduciendo (simulación)',
    pausedLabel: 'En pausa',
    playingLabel: 'Activa',
    queueTitle: 'Cola de demostración',
    volumeLabel: 'Volumen simulado',
    progressLabel: 'Progreso de la pista simulada',
    prevLabel: 'Pista anterior',
    playLabel: 'Reproducir simulación',
    pauseLabel: 'Pausar simulación',
    nextLabel: 'Siguiente pista',
    voicePreviewTitle: 'Ejemplo de comando de voz',
    voicePreviewSubtitle: 'Así traduce el IntentProcessor las frases habladas a acciones reales:',
    voiceCueLabel: 'Intención detectada',
    tracks: [
      {
        id: 'twilight',
        title: 'Crepúsculo en la Ciudad',
        artist: 'Sewy Demo Deck',
        durationSec: 214,
        mood: 'Lo-Fi Crepuscular',
        voicePhrase: '"reproduce Crepúsculo en la Ciudad"',
        intent: 'play_song',
      },
      {
        id: 'neon',
        title: 'Neón a 48 kHz',
        artist: 'Lia Synth Club',
        durationSec: 186,
        mood: 'Chillwave',
        voicePhrase: '"volumen 75"',
        intent: 'volume',
      },
      {
        id: 'rooftop',
        title: 'Azotea de Medianoche',
        artist: 'Sewy Demo Deck',
        durationSec: 238,
        mood: 'Night Drive',
        voicePhrase: '"salta"',
        intent: 'skip',
      },
      {
        id: 'vinyl',
        title: 'Vinilo Estelar',
        artist: 'Lia Synth Club',
        durationSec: 199,
        mood: 'Ambient Beat',
        voicePhrase: '"muestra la cola"',
        intent: 'queue',
      },
    ],
  },
  features: {
    eyebrow: 'Capacidades reales',
    title: 'Construido con rigor técnico, sin promesas vacías',
    subtitle:
      'Cada funcionalidad indica con transparencia si forma parte de la arquitectura Beta probada con CI o si aún requiere validación de voz en vivo con Discord DAVE.',
    statusBeta: 'Implementado (Beta)',
    statusDave: 'Pendiente validación DAVE',
    items: [
      {
        id: 'music',
        icon: 'music',
        title: 'Reproducción musical',
        description:
          'Búsqueda por nombre o URL con soporte de YouTube y metadatos de Spotify, caché LRU y protección de archivos en uso.',
        status: 'dave_pending',
      },
      {
        id: 'queue',
        icon: 'list',
        title: 'Gestión de colas',
        description:
          'Colas aisladas por servidor, recomendaciones por historial y arbitraje de reproducción con prioridad musical sobre TTS.',
        status: 'beta',
      },
      {
        id: 'controls',
        icon: 'sliders',
        title: 'Controles y automatización',
        description:
          'Comandos slash para música, anuncios, mensajes automáticos, triggers de palabras clave, bienvenidas, autoroles y tickets.',
        status: 'beta',
      },
      {
        id: 'voice',
        icon: 'mic',
        title: 'Comandos de voz',
        description:
          'Controla la reproducción hablando tras usar /listen. Solo captura audio de los usuarios que activan explícitamente el modo.',
        status: 'dave_pending',
      },
      {
        id: 'stt',
        icon: 'audio',
        title: 'Transcripción Whisper',
        description:
          'Instancia única lazy de Whisper (local gratuito por defecto) con cola serializada de 1 worker y control de sobrecarga.',
        status: 'beta',
      },
      {
        id: 'translation',
        icon: 'languages',
        title: 'Traducción en tiempo real',
        description:
          'Flujo STT → traducción (deep-translator) → TTS con glosario personal editable e historial desactivado por defecto.',
        status: 'dave_pending',
      },
      {
        id: 'tts',
        icon: 'volume',
        title: 'Texto a voz (edge-tts)',
        description:
          'Síntesis neural por idioma con archivos temporales únicos eliminados en bloques finally incluso ante cancelaciones.',
        status: 'dave_pending',
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacidad y consentimiento',
        description:
          'Historial de traducción opt-in (/translate history_optin), purga atómica en SQLite, buffers acotados y sin transcripciones en logs.',
        status: 'beta',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre Sewy',
    title: 'Inspirada en Lia, diseñada para la noche',
    lead: 'Detrás del nombre Sewy hay una protagonista muy real: Lia, la gatita atigrada gris y blanca de ojos dorados que inspiró la identidad visual del proyecto.',
    body: 'La paleta nocturna, el cielo crepuscular, los audífonos violeta y la mezcladora de DJ nacen de ilustraciones originales creadas específicamente para el bot. Este sitio utiliza únicamente las ilustraciones autorizadas — nunca fotografías reales de Lia.',
    facts: [
      { label: 'Identidad', value: 'Bot de Discord en fase Beta' },
      { label: 'Inspiración', value: 'Lia (gatita atigrada gris y blanca)' },
      { label: 'Núcleo técnico', value: 'Python · discord.py · Whisper · SQLite' },
      { label: 'Verificación actual', value: '61 pruebas en CI (Python 3.10 y 3.11)' },
    ],
    avatarCaption: 'Ilustración oficial de Sewy (inspirada en Lia)',
    showcaseCaption: 'Banner animado "Crepúsculo" (680×240 nativo, sin audio)',
    pauseAnim: 'Pausar animación',
    playAnim: 'Reanudar animación',
    reducedMotionNote: 'Se muestra la ilustración estática porque tienes activa la reducción de movimiento.',
  },
  quickstart: {
    eyebrow: 'Inicio rápido',
    title: 'En marcha en tres pasos',
    steps: [
      {
        num: '01',
        title: 'Añade a Sewy a tu servidor',
        description:
          'Autoriza el bot usando /invite. No solicita permiso de Administrador; usa únicamente el conjunto de permisos necesario.',
        ctaLabel: 'Invitar a Discord',
        ctaHref: '/invite',
      },
      {
        num: '02',
        title: 'Entra en un canal de voz',
        description:
          'Únete a un canal de voz en tu servidor para preparar las sesiones de reproducción, escucha de comandos o traducción.',
      },
      {
        num: '03',
        title: 'Consulta los comandos disponibles',
        description:
          'Explora el catálogo verificado con parámetros, permisos y estado Beta/DAVE para cada comando.',
        ctaLabel: 'Ver 49 comandos',
        ctaHref: '/commands',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Información clara antes de invitarlo',
    items: [
      {
        q: '¿Por qué Sewy aparece marcado como Beta?',
        a: 'La arquitectura de concurrencia, la cola serializada de Whisper, las migraciones atómicas de privacidad y las 61 pruebas automatizadas en CI ya están listas (Gate 0A). Sin embargo, la validación de voz en vivo con el cifrado DAVE (E2EE) de Discord sigue en progreso, por lo que no se presenta como versión estable.',
      },
      {
        q: '¿Qué es DAVE y qué funcionalidades afecta?',
        a: 'DAVE (Discord Audio & Video End-to-End Encryption) es el cifrado de extremo a extremo obligatorio en llamadas de voz de Discord desde marzo de 2026. Mientras se completan las pruebas en vivo de envío y recepción, los comandos que requieren audio de voz en Discord llevan una etiqueta explícita de "Pendiente validación DAVE".',
      },
      {
        q: '¿Sewy pide permiso de Administrador?',
        a: 'No. La invitación oficial solicita permissions=3230720 con los scopes bot y applications.commands, sin permiso de Administrador.',
      },
      {
        q: '¿Se guarda lo que digo en los canales de voz?',
        a: 'Por defecto, no. Los sinks solo capturan audio de los usuarios que activaron explícitamente /listen o /translate join, los archivos temporales se eliminan al finalizar o cancelarse la tarea, y el historial de traducción está desactivado por defecto (save_history = 0) hasta usar /translate history_optin.',
      },
      {
        q: '¿El reproductor de la portada reproduce música real?',
        a: 'No. Es una demostración visual interactiva simulada localmente en el navegador, sin audio, sin canciones con copyright, sin APIs externas y sin conexión al bot.',
      },
      {
        q: '¿Dónde puedo revisar el código y el estado técnico?',
        a: 'El código público de esta etapa Beta (Gate 0A), las pruebas automatizadas y los flujos de GitHub Actions están disponibles en el repositorio AssuredPigeon/musicbot.',
      },
    ],
  },
  commandsPage: {
    eyebrow: 'Documentación verificada · Gate 0A Beta',
    title: 'Comandos públicos de Sewy',
    subtitle:
      'Catálogo construido directamente a partir del código real de Sewy (musicbot Gate 0A Beta). Excluye deliberadamente comandos internos o exclusivos del propietario.',
    searchPlaceholder: 'Buscar por comando, descripción o parámetro…',
    allCategories: 'Todas',
    allStatuses: 'Todos los estados',
    statusBeta: 'Beta',
    statusDave: 'Pendiente DAVE',
    copyBtn: 'Copiar',
    copiedMsg: 'Copiado',
    noResults: 'No se encontraron comandos con los filtros actuales.',
    paramsLabel: 'Parámetros',
    exampleLabel: 'Ejemplo',
    permissionsLabel: 'Permisos',
    limitationsLabel: 'Notas / limitaciones',
    requiredBadge: 'obligatorio',
    optionalBadge: 'opcional',
    noParams: 'Sin parámetros',
    showingCount: 'Mostrando {shown} de {total} comandos',
    excludedNote:
      'Por seguridad y claridad, los comandos internos de mantenimiento y depuración exclusivos del propietario no forman parte de este catálogo público.',
    voicePhrasesTitle: 'Frases de voz reconocidas (tras /listen)',
    voicePhrasesSubtitle:
      'El IntentProcessor analiza el texto transcrito por Whisper mediante expresiones regulares con protección contra negaciones.',
    categories: {
      music: {
        label: 'Música',
        description: 'Reproducción, cola y recomendaciones.',
      },
      voice: {
        label: 'Voz',
        description: 'Control por voz manos libres mediante Whisper.',
      },
      translation: {
        label: 'Traducción',
        description: 'Traducción en tiempo real, voces TTS, privacidad y glosario personal.',
      },
      automation: {
        label: 'Mensajes y automatización',
        description: 'Envío de mensajes, anuncios, mensajes programados y triggers.',
      },
      admin: {
        label: 'Administración',
        description: 'Bienvenidas, roles automáticos y sistema de tickets.',
      },
      utility: {
        label: 'Utilidades',
        description: 'Ayuda y comprobación de estado del bot.',
      },
    },
  },
  changelogPage: {
    eyebrow: 'Historial público',
    title: 'Actualizaciones de Sewy',
    subtitle:
      'Registro técnico de las versiones públicas del bot. Las pruebas reales de voz DAVE continúan en ramas de desarrollo separadas.',
    viewRepo: 'Ver repositorio del bot',
  },
  dashboardPage: {
    eyebrow: 'Próximamente',
    title: 'Dashboard web de Sewy',
    subtitle:
      'Esta sección está reservada para un futuro panel de configuración. Por ahora no incluye inicio de sesión OAuth2, backend ni conexión con el bot.',
    statusBadge: 'En planificación · Sin funcionalidad activa',
    plannedTitle: 'Lo que se contempla evaluar más adelante',
    plannedItems: [
      'Gestión visual de colas y sesiones por servidor autorizado.',
      'Preferencias de idioma, voz TTS y consentimiento de historial.',
      'Edición del glosario personal de traducción.',
      'Configuración de bienvenidas, mensajes automáticos y triggers.',
    ],
    backHome: 'Volver al inicio',
    exploreCommands: 'Explorar comandos',
  },
  invitePage: {
    heading: 'Redirigiendo a Discord…',
    subtitle: 'Si la redirección automática no comienza en unos segundos, usa el botón de abajo.',
    fallbackBtn: 'Invitar a Sewy a mi servidor',
    permsNote: 'Application ID: 1586113752711962767 · permissions=3230720 (sin permiso de Administrador).',
  },
  notFound: {
    code: '404',
    title: 'Esta pista no está en la cola',
    subtitle: 'La dirección que buscas no existe o fue movida. Puedes regresar al inicio en español o en inglés.',
    backEs: 'Ir al inicio (ES)',
    backEn: 'Go home (EN)',
  },
  footer: {
    tagline: 'Bot de Discord para música, voz y traducción en tiempo real. Inspirado en Lia.',
    betaNotice:
      'Sewy se encuentra en fase Beta. La compatibilidad en vivo con Discord DAVE (E2EE) sigue en validación.',
    productCol: 'Sewy',
    resourcesCol: 'Recursos',
    legalCol: 'Legal (borradores)',
    draftTag: 'Borrador',
    copyright: '© Sewy · Proyecto de AssuredPigeon. Sin trackers ni analíticas.',
    privacy: 'Política de Privacidad',
    terms: 'Términos del Servicio',
    changelog: 'Actualizaciones',
    dashboard: 'Dashboard',
    commands: 'Comandos',
    invite: 'Invitar a Discord',
    botRepo: 'Código del bot (musicbot)',
    webRepo: 'Código web (Sewy)',
  },
};

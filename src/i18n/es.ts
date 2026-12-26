import type { SiteDictionary } from './types';

export const es: SiteDictionary = {
  meta: {
    homeTitle: 'Sewy — Tu música, tu voz, tu ritmo | Bot de Discord (Beta)',
    homeDesc:
      'Sewy es un bot de Discord en fase Beta para música, comandos de voz, transcripción y traducción en tiempo real. Inspirado en Lia.',
    commandsTitle: 'Comandos — Sewy (Beta)',
    commandsDesc:
      'Catálogo completo de los 49 comandos públicos de Sewy en Discord, organizados por categoría con parámetros, permisos y ejemplos.',
    changelogTitle: 'Actualizaciones — Sewy (Beta)',
    changelogDesc:
      'Novedades, mejoras, correcciones y estado actual de las funciones de voz de Sewy.',
    dashboardTitle: 'Dashboard — Próximamente | Sewy',
    dashboardDesc:
      'Vista previa del futuro panel web de Sewy. Actualmente en planificación, sin inicio de sesión ni conexión activa todavía.',
    privacyTitle: 'Borrador de Política de Privacidad — Sewy',
    privacyDesc:
      'Borrador pendiente de revisión del titular sobre el tratamiento de datos en Sewy.',
    termsTitle: 'Borrador de Términos del Servicio — Sewy',
    termsDesc:
      'Borrador pendiente de revisión del titular con las condiciones de uso previstas para Sewy en fase Beta.',
    inviteTitle: 'Invitar a Sewy a Discord',
    inviteDesc: 'Añade a Sewy a tu servidor de Discord mediante el enlace oficial de autorización.',
    discordTitle: 'Únete a la comunidad oficial de Sewy',
    discordDesc:
      'Redirección al servidor oficial de Discord de Sewy para soporte, novedades, reportes de fallos y sugerencias.',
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
      'Sewy es un bot de Discord para música, comandos de voz, transcripción y traducción en tiempo real, pensado para acompañar tu servidor con privacidad por defecto y una personalidad propia.',
    ctaPrimary: 'Añadir a Discord',
    ctaSecondary: 'Explorar comandos',
    ctaCommunity: 'Únete a la comunidad',
    bannerAlt:
      'Ilustración de Sewy, la gatita atigrada gris y blanca con audífonos y mezcladora de DJ frente a un cielo crepuscular.',
    avatarAlt: 'Avatar oficial de Sewy, gatita DJ con ojos dorados y audífonos violeta.',
    honestyNote:
      'Versión Beta: seguimos validando la compatibilidad en vivo con el cifrado de voz de Discord.',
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
    voicePreviewSubtitle: 'Así interpreta Sewy las frases habladas en acciones de reproducción:',
    voiceCueLabel: 'Acción detectada',
    tracks: [
      {
        id: 'twilight',
        title: 'Crepúsculo en la Ciudad',
        artist: 'Sewy Demo Deck',
        durationSec: 214,
        mood: 'Lo-Fi Crepuscular',
        voicePhrase: '"reproduce Crepúsculo en la Ciudad"',
        intent: 'Reproducir',
      },
      {
        id: 'neon',
        title: 'Neón de Medianoche',
        artist: 'Lia Synth Club',
        durationSec: 186,
        mood: 'Chillwave',
        voicePhrase: '"volumen 75"',
        intent: 'Volumen',
      },
      {
        id: 'rooftop',
        title: 'Azotea de Medianoche',
        artist: 'Sewy Demo Deck',
        durationSec: 238,
        mood: 'Night Drive',
        voicePhrase: '"salta"',
        intent: 'Saltar',
      },
      {
        id: 'vinyl',
        title: 'Vinilo Estelar',
        artist: 'Lia Synth Club',
        durationSec: 199,
        mood: 'Ambient Beat',
        voicePhrase: '"muestra la cola"',
        intent: 'Ver cola',
      },
    ],
  },
  features: {
    eyebrow: 'Capacidades reales',
    title: 'Todo lo que Sewy ofrece, explicado con claridad',
    subtitle:
      'Cada función muestra con transparencia si ya está disponible en la Beta o si sigue esperando la validación en vivo con el cifrado de voz de Discord.',
    statusBeta: 'Disponible (Beta)',
    statusDave: 'En validación de voz',
    items: [
      {
        id: 'music',
        icon: 'music',
        title: 'Reproducción musical',
        description:
          'Búsqueda por nombre o enlace con soporte de YouTube y metadatos de Spotify, para escuchar música sin complicaciones.',
        status: 'dave_pending',
      },
      {
        id: 'queue',
        icon: 'list',
        title: 'Gestión de colas',
        description:
          'Colas independientes para cada servidor, recomendaciones según tu historial y prioridad de la música sobre los mensajes hablados.',
        status: 'beta',
      },
      {
        id: 'controls',
        icon: 'sliders',
        title: 'Controles y automatización',
        description:
          'Comandos para música, anuncios, mensajes programados, respuestas automáticas, bienvenidas, autoroles y tickets.',
        status: 'beta',
      },
      {
        id: 'voice',
        icon: 'mic',
        title: 'Comandos de voz',
        description:
          'Controla la reproducción hablando tras usar /listen. Solo escucha a las personas que activan el modo explícitamente.',
        status: 'dave_pending',
      },
      {
        id: 'stt',
        icon: 'audio',
        title: 'Transcripción de voz',
        description:
          'Convierte tus frases en texto para ejecutar comandos o traducir, con gestión ordenada cuando hablan varias personas.',
        status: 'beta',
      },
      {
        id: 'translation',
        icon: 'languages',
        title: 'Traducción en tiempo real',
        description:
          'Habla en tu idioma y comparte la traducción en voz y texto, con glosario personal e historial desactivado por defecto.',
        status: 'dave_pending',
      },
      {
        id: 'tts',
        icon: 'volume',
        title: 'Texto a voz',
        description:
          'Voces naturales en distintos idiomas para reproducir traducciones, eliminando los audios temporales al terminar.',
        status: 'dave_pending',
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacidad y consentimiento',
        description:
          'Historial de traducción opcional con /translate history_optin, borrado al revocar el permiso y sin transcripciones en los registros.',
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
      { label: 'Enfoque', value: 'Música, voz y traducción en tiempo real' },
      { label: 'Idiomas', value: 'Español e inglés' },
    ],
    avatarCaption: 'Ilustración oficial de Sewy (inspirada en Lia)',
    showcaseCaption: 'Banner animado "Crepúsculo" (sin audio)',
    pauseAnim: 'Pausar animación',
    playAnim: 'Reanudar animación',
    reducedMotionNote:
      'Se muestra la ilustración estática porque tienes activa la reducción de movimiento.',
  },
  quickstart: {
    eyebrow: 'Inicio rápido',
    title: 'En marcha en tres pasos',
    steps: [
      {
        num: '01',
        title: 'Añade a Sewy a tu servidor',
        description:
          'Autoriza el bot usando /invite. No solicita permiso de Administrador; usa únicamente los permisos necesarios.',
        ctaLabel: 'Invitar a Discord',
        ctaHref: '/invite',
      },
      {
        num: '02',
        title: 'Entra en un canal de voz',
        description:
          'Únete a un canal de voz en tu servidor para preparar las sesiones de reproducción, comandos de voz o traducción.',
      },
      {
        num: '03',
        title: 'Consulta los comandos disponibles',
        description:
          'Explora el catálogo completo con parámetros, permisos y el estado actual de cada comando.',
        ctaLabel: 'Ver 49 comandos',
        ctaHref: '/commands',
      },
    ],
  },
  community: {
    eyebrow: 'Comunidad y soporte',
    title: 'El servidor oficial de Sewy',
    subtitle:
      'Un espacio directo para recibir ayuda, enterarte de cada actualización, reportar fallos y proponer ideas para el bot.',
    cta: 'Únete a la comunidad',
    note: 'Servidor oficial en Discord · Invitación permanente a Sewy Community.',
    items: [
      {
        icon: 'support',
        title: 'Soporte directo',
        description:
          'Resuelve dudas sobre configuración, permisos o el uso de comandos en tu servidor.',
      },
      {
        icon: 'updates',
        title: 'Novedades y avisos',
        description:
          'Sigue los avances de la Beta y las notificaciones sobre nuevas versiones.',
      },
      {
        icon: 'bugs',
        title: 'Reportes de fallos',
        description:
          'Comparte cualquier problema que encuentres para ayudarnos a corregirlo más rápido.',
      },
      {
        icon: 'ideas',
        title: 'Sugerencias',
        description:
          'Propón funciones, mejoras o comandos que te gustaría ver en futuras actualizaciones.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Información clara antes de invitarlo',
    items: [
      {
        q: '¿Por qué Sewy aparece marcado como Beta?',
        a: 'Las funciones principales ya están listas para la Beta 0.2.0, pero seguimos validando en vivo el audio con el cifrado de voz de Discord antes de presentarlo como versión estable.',
      },
      {
        q: '¿Por qué algunos comandos dicen "En validación de voz"?',
        a: 'Discord exige cifrado de extremo a extremo en las llamadas de voz. Mientras completamos las pruebas reales de envío y recepción de audio en servidores, marcamos esas funciones con transparencia.',
      },
      {
        q: '¿Sewy pide permiso de Administrador?',
        a: 'No. La invitación oficial solicita únicamente los permisos necesarios para funcionar en tu servidor, sin pedir permiso de Administrador.',
      },
      {
        q: '¿Se guarda lo que digo en los canales de voz?',
        a: 'Por defecto, no. Sewy solo escucha a quienes activan explícitamente /listen o /translate join, elimina los archivos temporales de audio al terminar y mantiene el historial de traducciones desactivado hasta que tú lo actives con /translate history_optin.',
      },
      {
        q: '¿El reproductor de la portada reproduce música real?',
        a: 'No. Es una demostración visual interactiva simulada en tu navegador, sin audio, sin canciones con copyright y sin conexión al bot.',
      },
      {
        q: '¿Cómo puedo ver las novedades y cambios de Sewy?',
        a: 'Publicamos cada avance relevante, mejora y estado de validación en la sección de Actualizaciones de este sitio y también en nuestro servidor oficial (/discord).',
      },
      {
        q: '¿Dónde puedo pedir ayuda o reportar un problema?',
        a: 'Únete a la comunidad oficial de Sewy a través de /discord. Allí atendemos dudas de soporte, reportes de fallos y sugerencias de nuevas funciones.',
      },
    ],
  },
  commandsPage: {
    eyebrow: 'Catálogo público · Beta 0.2.0',
    title: 'Comandos públicos de Sewy',
    subtitle:
      'Consulta todos los comandos disponibles para tu servidor. Los comandos internos exclusivos del propietario no aparecen aquí.',
    searchPlaceholder: 'Buscar por comando, descripción o parámetro…',
    allCategories: 'Todas',
    allStatuses: 'Todos los estados',
    statusBeta: 'Beta',
    statusDave: 'En validación de voz',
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
      'Por seguridad y claridad, los comandos internos de mantenimiento exclusivos del propietario no forman parte de este catálogo público.',
    voicePhrasesTitle: 'Frases de voz reconocidas (tras /listen)',
    voicePhrasesSubtitle:
      'Ejemplos de frases que Sewy reconoce cuando activas el modo de comandos por voz:',
    categories: {
      music: {
        label: 'Música',
        description: 'Reproducción, cola y recomendaciones.',
      },
      voice: {
        label: 'Voz',
        description: 'Control por voz manos libres.',
      },
      translation: {
        label: 'Traducción',
        description: 'Traducción en tiempo real, voces, privacidad y glosario personal.',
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
      'Novedades, mejoras, correcciones y avances visibles en las versiones públicas de Sewy.',
  },
  dashboardPage: {
    eyebrow: 'Próximamente',
    title: 'Dashboard web de Sewy',
    subtitle:
      'Esta sección está reservada para un futuro panel de configuración. Por ahora no incluye inicio de sesión ni conexión activa con el bot.',
    statusBadge: 'En planificación · Sin funcionalidad activa',
    plannedTitle: 'Lo que se contempla evaluar más adelante',
    plannedItems: [
      'Gestión visual de colas y sesiones por servidor autorizado.',
      'Preferencias de idioma, voz y consentimiento de historial.',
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
    permsNote: 'Solo se solicitan los permisos necesarios (sin permiso de Administrador).',
  },
  discordPage: {
    heading: 'Redirigiendo a Sewy Community…',
    subtitle: 'Si la redirección automática no comienza en unos segundos, usa el botón de abajo.',
    fallbackBtn: 'Únete a la comunidad',
    note: 'Invitación oficial permanente para soporte, novedades, reportes y sugerencias.',
  },
  notFound: {
    code: '404',
    title: 'Esta pista no está en la cola',
    subtitle: 'La dirección que buscas no existe o fue movida.',
    backHome: 'Volver al inicio',
  },
  footer: {
    tagline: 'Bot de Discord para música, voz y traducción en tiempo real. Inspirado en Lia.',
    betaNotice:
      'Sewy se encuentra en fase Beta. La compatibilidad en vivo con el cifrado de voz de Discord sigue en validación.',
    productCol: 'Sewy',
    resourcesCol: 'Recursos',
    legalCol: 'Legal (borradores)',
    draftTag: 'Borrador',
    copyright: '© Sewy · Sin trackers ni analíticas.',
    privacy: 'Política de Privacidad',
    terms: 'Términos del Servicio',
    changelog: 'Actualizaciones',
    quickstart: 'Inicio rápido',
    faq: 'Preguntas frecuentes',
    dashboard: 'Dashboard',
    commands: 'Comandos',
    invite: 'Invitar a Discord',
    community: 'Únete a la comunidad',
  },
};

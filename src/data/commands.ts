export type CommandCategory =
  | 'music'
  | 'voice'
  | 'translation'
  | 'automation'
  | 'admin'
  | 'utility';

export type CommandStatus = 'beta' | 'dave_pending';

export interface CommandParam {
  name: string;
  type: string;
  required: boolean;
  description: { es: string; en: string };
}

export interface BotCommand {
  name: string;
  category: CommandCategory;
  status: CommandStatus;
  description: { es: string; en: string };
  params: CommandParam[];
  example: string;
  permissions: { es: string; en: string };
  limitations?: { es: string; en: string };
}

export interface VoicePhrase {
  phrase: string;
  intent: string;
  action: { es: string; en: string };
}

export const VOICE_PHRASES: VoicePhrase[] = [
  {
    phrase: '"reproduce Shape of You"',
    intent: 'play_song',
    action: { es: 'Busca y reproduce la canción indicada', en: 'Searches and plays the requested song' },
  },
  {
    phrase: '"pausa"',
    intent: 'pause',
    action: { es: 'Pausa la reproducción actual', en: 'Pauses current playback' },
  },
  {
    phrase: '"continua"',
    intent: 'resume',
    action: { es: 'Reanuda la reproducción en pausa', en: 'Resumes paused playback' },
  },
  {
    phrase: '"salta"',
    intent: 'skip',
    action: { es: 'Salta a la siguiente canción de la cola', en: 'Skips to the next queued track' },
  },
  {
    phrase: '"deten la musica"',
    intent: 'stop',
    action: { es: 'Detiene la reproducción y desconecta', en: 'Stops playback and disconnects' },
  },
  {
    phrase: '"volumen 70"',
    intent: 'volume',
    action: { es: 'Ajusta el volumen al 70%', en: 'Sets volume to 70%' },
  },
  {
    phrase: '"muestra la cola"',
    intent: 'queue',
    action: { es: 'Muestra las canciones pendientes en cola', en: 'Shows tracks waiting in queue' },
  },
  {
    phrase: '"deten escucha"',
    intent: 'stop_listen',
    action: { es: 'Desactiva el modo de comandos de voz', en: 'Disables voice command listening mode' },
  },
];

const EVERYONE = { es: 'Cualquier miembro', en: 'Everyone' };
const MANAGE_MESSAGES = { es: 'Gestionar mensajes', en: 'Manage Messages' };
const MANAGE_GUILD = { es: 'Gestionar servidor', en: 'Manage Server' };
const MANAGE_ROLES = { es: 'Gestionar roles', en: 'Manage Roles' };
const TICKET_PERM_NOTE = {
  es: 'Sin verificación explícita en código; restringe el acceso desde Integraciones de Discord',
  en: 'No explicit permission check in code; restrict access via Discord Integrations',
};
const DAVE_OUTBOUND = {
  es: 'Requiere validación en vivo de envío de audio con Discord DAVE (E2EE).',
  en: 'Requires live outbound audio validation with Discord DAVE (E2EE).',
};
const DAVE_INBOUND = {
  es: 'Requiere validación en vivo de recepción y descifrado de voz DAVE (E2EE).',
  en: 'Requires live inbound DAVE (E2EE) voice capture and decryption validation.',
};

/**
 * Verified catalog of all 49 public slash commands from AssuredPigeon/musicbot (Gate 0A Beta).
 * Owner-only / developer commands (/apagar, /encender, /reiniciar, /cookies, !sync, !guild_sync)
 * are intentionally excluded.
 */
export const BOT_COMMANDS: BotCommand[] = [
  // ── MUSIC (5) ───────────────────────────────────────────────────────────────
  {
    name: '/play',
    category: 'music',
    status: 'dave_pending',
    description: {
      es: 'Reproduce una canción por nombre, enlace de YouTube o referencia de Spotify.',
      en: 'Plays a song by name, YouTube URL, or Spotify track lookup.',
    },
    params: [
      {
        name: 'query',
        type: 'string',
        required: true,
        description: { es: 'Nombre de la canción o URL', en: 'Song name or URL' },
      },
    ],
    example: '/play query:Lofi Twilight Mix',
    permissions: EVERYONE,
    limitations: {
      es: 'Debes estar en un canal de voz. La extracción de YouTube requiere cookies válidas y envío de audio DAVE en vivo.',
      en: 'Requires being in a voice channel. YouTube extraction needs valid cookies and live DAVE outbound audio.',
    },
  },
  {
    name: '/skip',
    category: 'music',
    status: 'dave_pending',
    description: {
      es: 'Salta a la siguiente canción en la cola del servidor.',
      en: 'Skips to the next track in the server queue.',
    },
    params: [],
    example: '/skip',
    permissions: EVERYONE,
    limitations: DAVE_OUTBOUND,
  },
  {
    name: '/stop',
    category: 'music',
    status: 'dave_pending',
    description: {
      es: 'Detiene la reproducción musical y desconecta al bot del canal de voz.',
      en: 'Stops music playback and disconnects the bot from the voice channel.',
    },
    params: [],
    example: '/stop',
    permissions: EVERYONE,
    limitations: {
      es: 'Preserva sesiones de traducción activas cuando corresponde según las reglas de arbitraje.',
      en: 'Preserves active translation sessions according to playback arbitration rules.',
    },
  },
  {
    name: '/join',
    category: 'music',
    status: 'dave_pending',
    description: {
      es: 'Hace que Sewy se una al canal de voz en el que te encuentras.',
      en: 'Connects Sewy to your current voice channel.',
    },
    params: [],
    example: '/join',
    permissions: EVERYONE,
    limitations: DAVE_OUTBOUND,
  },
  {
    name: '/recommend',
    category: 'music',
    status: 'beta',
    description: {
      es: 'Genera recomendaciones musicales basadas en tu historial de escucha.',
      en: 'Suggests songs based on your listening history.',
    },
    params: [],
    example: '/recommend',
    permissions: EVERYONE,
    limitations: {
      es: 'Requiere historial previo en la base de datos SQLite del servidor.',
      en: 'Requires prior listening history stored in the bot SQLite database.',
    },
  },

  // ── VOICE (2) ───────────────────────────────────────────────────────────────
  {
    name: '/listen',
    category: 'voice',
    status: 'dave_pending',
    description: {
      es: 'Activa la escucha autorizada de comandos de voz para tu usuario.',
      en: 'Enables authorized hands-free voice command capture for your user.',
    },
    params: [],
    example: '/listen',
    permissions: EVERYONE,
    limitations: {
      es: 'Solo captura audio de quienes activaron el modo. Requiere validación en vivo de recepción DAVE (E2EE).',
      en: 'Only captures users who opted into listening mode. Requires live DAVE (E2EE) receive validation.',
    },
  },
  {
    name: '/stop_listen',
    category: 'voice',
    status: 'beta',
    description: {
      es: 'Desactiva el modo de escucha de comandos de voz para tu usuario.',
      en: 'Stops voice command listening mode for your user.',
    },
    params: [],
    example: '/stop_listen',
    permissions: EVERYONE,
    limitations: {
      es: 'Al salir el último usuario autorizado, el sink deja de acumular audio.',
      en: 'When the last authorized user leaves, the audio sink stops buffering.',
    },
  },

  // ── TRANSLATION (11) ────────────────────────────────────────────────────────
  {
    name: '/translate join',
    category: 'translation',
    status: 'dave_pending',
    description: {
      es: 'Inicia una sesión de traducción de voz en tiempo real en tu canal.',
      en: 'Starts a real-time voice translation session in your voice channel.',
    },
    params: [],
    example: '/translate join',
    permissions: EVERYONE,
    limitations: DAVE_INBOUND,
  },
  {
    name: '/translate leave',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Te retira de la sesión de traducción (si no quedan usuarios, finaliza la sesión).',
      en: 'Leaves the translation session (destroys the session when the last user leaves).',
    },
    params: [],
    example: '/translate leave',
    permissions: EVERYONE,
  },
  {
    name: '/translate lang',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Configura tu idioma destino preferido para escuchar traducciones.',
      en: 'Sets your preferred target listening language for translations.',
    },
    params: [
      {
        name: 'language',
        type: 'string',
        required: true,
        description: { es: 'Código ISO (es, en, fr, de, it, pt, ja, ko, zh, ru…)', en: 'Language code (es, en, fr, de, it, pt, ja, ko, zh, ru…)' },
      },
    ],
    example: '/translate lang language:en',
    permissions: EVERYONE,
  },
  {
    name: '/translate voice',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Selecciona la voz neural de edge-tts usada al sintetizar tus traducciones.',
      en: 'Selects the edge-tts neural voice used for your synthesized translations.',
    },
    params: [
      {
        name: 'voice',
        type: 'string',
        required: true,
        description: { es: 'Nombre ShortName de edge-tts', en: 'edge-tts ShortName' },
      },
    ],
    example: '/translate voice voice:es-MX-JorgeNeural',
    permissions: EVERYONE,
    limitations: {
      es: 'La reproducción en vivo en Discord depende de DAVE (E2EE).',
      en: 'Live playback inside Discord depends on DAVE (E2EE).',
    },
  },
  {
    name: '/translate voices',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Lista hasta 15 voces neurales disponibles en edge-tts para un idioma.',
      en: 'Lists up to 15 available edge-tts neural voices for a language code.',
    },
    params: [
      {
        name: 'language',
        type: 'string',
        required: true,
        description: { es: 'Código de idioma (ej: es, en, fr)', en: 'Language code (e.g. es, en, fr)' },
      },
    ],
    example: '/translate voices language:es',
    permissions: EVERYONE,
  },
  {
    name: '/translate status',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Muestra la sesión de traducción activa y el idioma destino de cada participante.',
      en: 'Shows the active translation session and each participant’s target language.',
    },
    params: [],
    example: '/translate status',
    permissions: EVERYONE,
  },
  {
    name: '/translate history',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Muestra tus últimas traducciones guardadas (solo si activaste el opt-in).',
      en: 'Displays your recent stored translations (only when explicitly opted in).',
    },
    params: [],
    example: '/translate history',
    permissions: EVERYONE,
    limitations: {
      es: 'Bloqueado por defecto hasta activar /translate history_optin enabled:True. Respuesta efímera.',
      en: 'Disabled by default until /translate history_optin enabled:True is run. Ephemeral response.',
    },
  },
  {
    name: '/translate history_optin',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Activa o desactiva el guardado explícito del historial de traducciones.',
      en: 'Enables or disables explicit translation history storage.',
    },
    params: [
      {
        name: 'enabled',
        type: 'boolean',
        required: true,
        description: {
          es: 'True permite guardar; False desactiva y elimina tu historial previo de forma atómica',
          en: 'True allows storage; False disables and atomically purges your prior history',
        },
      },
    ],
    example: '/translate history_optin enabled:False',
    permissions: EVERYONE,
  },
  {
    name: '/translate glossary_add',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Añade una regla personal de corrección para tu idioma destino.',
      en: 'Adds a personal term correction rule for your target language.',
    },
    params: [
      {
        name: 'original',
        type: 'string',
        required: true,
        description: { es: 'Palabra o frase original', en: 'Original word or phrase' },
      },
      {
        name: 'corrected',
        type: 'string',
        required: true,
        description: { es: 'Traducción preferida', en: 'Preferred translation' },
      },
    ],
    example: '/translate glossary_add original:AFK corrected:ausente',
    permissions: EVERYONE,
  },
  {
    name: '/translate glossary_remove',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Elimina una entrada de tu glosario personal.',
      en: 'Removes an entry from your personal translation glossary.',
    },
    params: [
      {
        name: 'original',
        type: 'string',
        required: true,
        description: { es: 'Palabra o frase a eliminar', en: 'Word or phrase to remove' },
      },
    ],
    example: '/translate glossary_remove original:AFK',
    permissions: EVERYONE,
  },
  {
    name: '/translate glossary_list',
    category: 'translation',
    status: 'beta',
    description: {
      es: 'Lista hasta 15 correcciones guardadas en tu glosario personal.',
      en: 'Lists up to 15 rules saved in your personal glossary.',
    },
    params: [],
    example: '/translate glossary_list',
    permissions: EVERYONE,
  },

  // ── AUTOMATION & MESSAGES (15) ──────────────────────────────────────────────
  {
    name: '/say',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Envía un mensaje de texto como Sewy en el canal actual.',
      en: 'Sends a text message as Sewy in the current channel.',
    },
    params: [
      {
        name: 'mensaje',
        type: 'string',
        required: true,
        description: { es: 'Texto que enviará el bot', en: 'Message text to send' },
      },
    ],
    example: '/say mensaje:¡Bienvenidos al evento!',
    permissions: MANAGE_MESSAGES,
  },
  {
    name: '/sayto',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Envía un mensaje de texto como Sewy a un canal específico.',
      en: 'Sends a text message as Sewy to a specific text channel.',
    },
    params: [
      {
        name: 'canal',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal destino', en: 'Target text channel' },
      },
      {
        name: 'mensaje',
        type: 'string',
        required: true,
        description: { es: 'Texto que enviará el bot', en: 'Message text to send' },
      },
    ],
    example: '/sayto canal:#general mensaje:Nos vemos a las 8 PM',
    permissions: MANAGE_MESSAGES,
  },
  {
    name: '/announce',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Publica un anuncio en formato embed en el canal actual.',
      en: 'Posts an embedded announcement in the current channel.',
    },
    params: [
      {
        name: 'mensaje',
        type: 'string',
        required: true,
        description: { es: 'Contenido del anuncio', en: 'Announcement body' },
      },
      {
        name: 'titulo',
        type: 'string',
        required: false,
        description: { es: 'Título del embed (por defecto "📢 Anuncio")', en: 'Embed title' },
      },
      {
        name: 'color',
        type: 'string',
        required: false,
        description: { es: 'Color hexadecimal (ej: #FF5C9C)', en: 'Hex color (e.g. #FF5C9C)' },
      },
    ],
    example: '/announce titulo:Noche de música mensaje:Empezamos en 10 min color:#FF5C9C',
    permissions: MANAGE_MESSAGES,
  },
  {
    name: '/announceto',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Publica un anuncio en formato embed en un canal específico.',
      en: 'Posts an embedded announcement in a specified text channel.',
    },
    params: [
      {
        name: 'canal',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal destino', en: 'Target channel' },
      },
      {
        name: 'mensaje',
        type: 'string',
        required: true,
        description: { es: 'Contenido del anuncio', en: 'Announcement body' },
      },
      {
        name: 'titulo',
        type: 'string',
        required: false,
        description: { es: 'Título del embed', en: 'Embed title' },
      },
      {
        name: 'color',
        type: 'string',
        required: false,
        description: { es: 'Color hexadecimal opcional', en: 'Optional hex color' },
      },
    ],
    example: '/announceto canal:#anuncios titulo:Aviso mensaje:Actualización lista',
    permissions: MANAGE_MESSAGES,
  },
  {
    name: '/automsg_list',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Lista todos los mensajes automáticos programados en el servidor.',
      en: 'Lists all scheduled auto-messages configured in the server.',
    },
    params: [],
    example: '/automsg_list',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/automsg_add',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Programa un mensaje automático repetitivo en un canal.',
      en: 'Schedules a recurring plain-text auto-message in a channel.',
    },
    params: [
      {
        name: 'channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal destino', en: 'Target channel' },
      },
      {
        name: 'interval',
        type: 'integer',
        required: true,
        description: { es: 'Intervalo en minutos (mín. 1)', en: 'Interval in minutes (min 1)' },
      },
      {
        name: 'message',
        type: 'string',
        required: true,
        description: { es: 'Texto (máx. 2000 caracteres)', en: 'Message text (max 2000 chars)' },
      },
    ],
    example: '/automsg_add channel:#general interval:60 message:Recuerda leer las reglas',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/automsg_addembed',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Programa un mensaje automático en formato embed.',
      en: 'Schedules a recurring embedded auto-message.',
    },
    params: [
      {
        name: 'channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal destino', en: 'Target channel' },
      },
      {
        name: 'interval',
        type: 'integer',
        required: true,
        description: { es: 'Intervalo en minutos (mín. 1)', en: 'Interval in minutes (min 1)' },
      },
      {
        name: 'title',
        type: 'string',
        required: true,
        description: { es: 'Título del embed', en: 'Embed title' },
      },
      {
        name: 'message',
        type: 'string',
        required: true,
        description: { es: 'Contenido (máx. 4000 caracteres)', en: 'Embed body (max 4000 chars)' },
      },
      {
        name: 'footer',
        type: 'string',
        required: false,
        description: { es: 'Pie de página opcional', en: 'Optional footer text' },
      },
    ],
    example: '/automsg_addembed channel:#info interval:120 title:Tips message:Usa /help',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/automsg_random',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Programa un grupo de mensajes automáticos aleatorios separados por |||.',
      en: 'Schedules a pool of random auto-messages separated by |||.',
    },
    params: [
      {
        name: 'channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal destino', en: 'Target channel' },
      },
      {
        name: 'interval',
        type: 'integer',
        required: true,
        description: { es: 'Intervalo en minutos (mín. 1)', en: 'Interval in minutes (min 1)' },
      },
      {
        name: 'messages',
        type: 'string',
        required: true,
        description: { es: 'Mínimo 2 mensajes separados por |||', en: 'At least 2 messages separated by |||' },
      },
    ],
    example: '/automsg_random channel:#chat interval:90 messages:¡Hola!|||¿Qué escuchan hoy?',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/automsg_remove',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Elimina un mensaje automático por su ID.',
      en: 'Removes a scheduled auto-message by ID.',
    },
    params: [
      {
        name: 'message_id',
        type: 'integer',
        required: true,
        description: { es: 'ID obtenido con /automsg_list', en: 'ID from /automsg_list' },
      },
    ],
    example: '/automsg_remove message_id:3',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_list',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Lista los triggers de palabras clave configurados en el servidor.',
      en: 'Lists keyword triggers configured for the server.',
    },
    params: [],
    example: '/trigger_list',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_add',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Crea un trigger que responde al detectar palabras clave (modo contains).',
      en: 'Creates a keyword trigger (contains match mode).',
    },
    params: [
      {
        name: 'keywords',
        type: 'string',
        required: true,
        description: { es: 'Palabras clave', en: 'Keywords to match' },
      },
      {
        name: 'response',
        type: 'string',
        required: true,
        description: { es: 'Respuesta del bot', en: 'Bot response' },
      },
      {
        name: 'cooldown',
        type: 'integer',
        required: false,
        description: { es: 'Espera en segundos (defecto: 60)', en: 'Cooldown in seconds (default: 60)' },
      },
    ],
    example: '/trigger_add keywords:reglas response:Consulta #reglas cooldown:60',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_addembed',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Crea un trigger de palabras clave con respuesta en formato embed.',
      en: 'Creates a keyword trigger that replies with an embed.',
    },
    params: [
      {
        name: 'keywords',
        type: 'string',
        required: true,
        description: { es: 'Palabras clave', en: 'Keywords to match' },
      },
      {
        name: 'title',
        type: 'string',
        required: true,
        description: { es: 'Título del embed', en: 'Embed title' },
      },
      {
        name: 'message',
        type: 'string',
        required: true,
        description: { es: 'Contenido del embed', en: 'Embed body' },
      },
      {
        name: 'footer',
        type: 'string',
        required: false,
        description: { es: 'Pie de página opcional', en: 'Optional footer text' },
      },
    ],
    example: '/trigger_addembed keywords:horario title:Eventos message:Viernes 20:00',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_addmode',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Crea un trigger con modo de coincidencia exact, contains, starts, ends o regex.',
      en: 'Creates a trigger with exact, contains, starts, ends, or regex matching.',
    },
    params: [
      {
        name: 'match_mode',
        type: 'string',
        required: true,
        description: { es: 'exact | contains | starts | ends | regex', en: 'exact | contains | starts | ends | regex' },
      },
      {
        name: 'keywords',
        type: 'string',
        required: true,
        description: { es: 'Patrón o palabras clave', en: 'Pattern or keywords' },
      },
      {
        name: 'response',
        type: 'string',
        required: true,
        description: { es: 'Respuesta del bot', en: 'Bot response' },
      },
    ],
    example: '/trigger_addmode match_mode:exact keywords:hola response:¡Hey!',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_random',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Crea un trigger con múltiples respuestas aleatorias separadas por |||.',
      en: 'Creates a trigger replying randomly from options separated by |||.',
    },
    params: [
      {
        name: 'keywords',
        type: 'string',
        required: true,
        description: { es: 'Palabras clave', en: 'Keywords to match' },
      },
      {
        name: 'responses',
        type: 'string',
        required: true,
        description: { es: 'Mínimo 2 respuestas separadas por |||', en: 'At least 2 replies separated by |||' },
      },
    ],
    example: '/trigger_random keywords:cafe response:¡Con leche!|||¡Solo y cargado!',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/trigger_remove',
    category: 'automation',
    status: 'beta',
    description: {
      es: 'Elimina un trigger de palabras clave por su ID.',
      en: 'Removes a keyword trigger by ID.',
    },
    params: [
      {
        name: 'trigger_id',
        type: 'integer',
        required: true,
        description: { es: 'ID obtenido con /trigger_list', en: 'ID from /trigger_list' },
      },
    ],
    example: '/trigger_remove trigger_id:2',
    permissions: MANAGE_GUILD,
  },

  // ── ADMINISTRATION (14) ─────────────────────────────────────────────────────
  {
    name: '/welcome status',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Muestra la configuración actual de mensajes de bienvenida del servidor.',
      en: 'Displays the current welcome message settings for the server.',
    },
    params: [],
    example: '/welcome status',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/welcome channel',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Define el canal donde se enviarán los mensajes de bienvenida.',
      en: 'Sets the text channel where welcome messages are posted.',
    },
    params: [
      {
        name: 'channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal de bienvenidas', en: 'Welcome channel' },
      },
    ],
    example: '/welcome channel channel:#bienvenidas',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/welcome toggle',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Activa o desactiva los mensajes de bienvenida en el servidor.',
      en: 'Toggles welcome messages on or off.',
    },
    params: [],
    example: '/welcome toggle',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/welcome message',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Configura la plantilla del mensaje de bienvenida.',
      en: 'Sets the welcome message template.',
    },
    params: [
      {
        name: 'message',
        type: 'string',
        required: true,
        description: {
          es: 'Variables: {user_name}, {user_mention}, {server_name}, {member_count}',
          en: 'Placeholders: {user_name}, {user_mention}, {server_name}, {member_count}',
        },
      },
    ],
    example: '/welcome message message:¡Bienvenido {user_mention} a {server_name}!',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/welcome test',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Envía un mensaje de bienvenida de prueba con la configuración actual.',
      en: 'Sends a test welcome message using the current settings.',
    },
    params: [],
    example: '/welcome test',
    permissions: MANAGE_GUILD,
  },
  {
    name: '/autorole list',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Muestra los roles configurados para asignación automática.',
      en: 'Lists roles configured for automatic assignment.',
    },
    params: [],
    example: '/autorole list',
    permissions: MANAGE_ROLES,
  },
  {
    name: '/autorole add',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Añade un rol a la lista de asignación automática para nuevos miembros.',
      en: 'Adds a role to automatic assignment for new members.',
    },
    params: [
      {
        name: 'role',
        type: 'Role',
        required: true,
        description: { es: 'Rol a asignar automáticamente', en: 'Role to assign automatically' },
      },
    ],
    example: '/autorole add role:@Miembro',
    permissions: MANAGE_ROLES,
  },
  {
    name: '/autorole remove',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Quita un rol de la lista de asignación automática.',
      en: 'Removes a role from automatic assignment.',
    },
    params: [
      {
        name: 'role',
        type: 'Role',
        required: true,
        description: { es: 'Rol a eliminar', en: 'Role to remove' },
      },
    ],
    example: '/autorole remove role:@Miembro',
    permissions: MANAGE_ROLES,
  },
  {
    name: '/autorole toggle',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Activa o desactiva temporalmente un rol automático.',
      en: 'Toggles an existing auto-role on or off.',
    },
    params: [
      {
        name: 'role',
        type: 'Role',
        required: true,
        description: { es: 'Rol configurado', en: 'Configured role' },
      },
    ],
    example: '/autorole toggle role:@Miembro',
    permissions: MANAGE_ROLES,
  },
  {
    name: '/setup_ticket',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Crea un panel interactivo con botón para abrir tickets de soporte.',
      en: 'Creates an interactive button panel for opening support tickets.',
    },
    params: [
      {
        name: 'channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal del panel', en: 'Panel channel' },
      },
      {
        name: 'support_role',
        type: 'Role',
        required: true,
        description: { es: 'Rol del equipo de soporte', en: 'Support team role' },
      },
      {
        name: 'category',
        type: 'CategoryChannel',
        required: false,
        description: { es: 'Categoría donde se crearán los tickets', en: 'Category for new ticket channels' },
      },
      {
        name: 'timeout_seconds',
        type: 'integer',
        required: false,
        description: { es: 'Segundos para cancelar (defecto: 60)', en: 'Cancel window in seconds (default: 60)' },
      },
    ],
    example: '/setup_ticket channel:#soporte support_role:@Staff',
    permissions: TICKET_PERM_NOTE,
  },
  {
    name: '/ticket stats',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Muestra estadísticas de tickets (total, abiertos, cerrados y archivados).',
      en: 'Shows ticket statistics (total, open, closed, archived).',
    },
    params: [],
    example: '/ticket stats',
    permissions: TICKET_PERM_NOTE,
  },
  {
    name: '/ticket list',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Lista los tickets abiertos actualmente en el servidor.',
      en: 'Lists currently open tickets in the server.',
    },
    params: [],
    example: '/ticket list',
    permissions: TICKET_PERM_NOTE,
  },
  {
    name: '/ticket history',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Muestra el historial de tickets de un usuario específico.',
      en: 'Displays the ticket history for a specific user.',
    },
    params: [
      {
        name: 'user',
        type: 'User',
        required: true,
        description: { es: 'Usuario a consultar', en: 'User to inspect' },
      },
    ],
    example: '/ticket history user:@Usuario',
    permissions: TICKET_PERM_NOTE,
  },
  {
    name: '/ticket config',
    category: 'admin',
    status: 'beta',
    description: {
      es: 'Indica el canal para notificaciones de nuevos tickets.',
      en: 'Sets the log channel for new ticket notifications.',
    },
    params: [
      {
        name: 'log_channel',
        type: 'TextChannel',
        required: true,
        description: { es: 'Canal de logs de tickets', en: 'Ticket log channel' },
      },
    ],
    example: '/ticket config log_channel:#ticket-logs',
    permissions: TICKET_PERM_NOTE,
    limitations: {
      es: 'En la Beta actual solo confirma el canal en respuesta efímera; la persistencia se revisará en una próxima actualización.',
      en: 'In the current Beta this only confirms the channel ephemerally; persistence is pending review in a future update.',
    },
  },

  // ── UTILITIES (2) ───────────────────────────────────────────────────────────
  {
    name: '/help',
    category: 'utility',
    status: 'beta',
    description: {
      es: 'Muestra el menú interactivo de ayuda con los comandos disponibles.',
      en: 'Shows the interactive help embed listing available commands.',
    },
    params: [],
    example: '/help',
    permissions: EVERYONE,
  },
  {
    name: '/ping',
    category: 'utility',
    status: 'beta',
    description: {
      es: 'Comprueba la latencia y respuesta del bot en Discord.',
      en: 'Checks the bot responsiveness and Discord WebSocket latency.',
    },
    params: [],
    example: '/ping',
    permissions: EVERYONE,
  },
];

export const CATEGORY_ORDER: readonly CommandCategory[] = [
  'music',
  'voice',
  'translation',
  'automation',
  'admin',
  'utility',
];

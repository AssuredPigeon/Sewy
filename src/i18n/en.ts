import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  meta: {
    homeTitle: 'Sewy — Your music, your voice, your rhythm | Discord Bot (Beta)',
    homeDesc:
      'Sewy is a Beta Discord bot for music playback, Whisper voice commands, transcription, and real-time translation. Inspired by Lia.',
    commandsTitle: 'Commands — Sewy (Beta)',
    commandsDesc:
      'Verified catalog of all 49 public Sewy Discord commands, organized by category with parameters, permissions, and usage examples.',
    changelogTitle: 'Changelog — Sewy (Beta)',
    changelogDesc:
      'Public release history for Sewy, including the Gate 0A architectural milestone (0.2.0-beta.1) and live DAVE validation status.',
    dashboardTitle: 'Dashboard — Coming Soon | Sewy',
    dashboardDesc:
      'Preview placeholder for the future Sewy web dashboard. Currently planned only — no login or live backend connected.',
    privacyTitle: 'Draft Privacy Policy — Sewy',
    privacyDesc:
      'Owner-review draft describing Sewy data handling (Discord IDs, temporary audio processing, and opt-in translation history).',
    termsTitle: 'Draft Terms of Service — Sewy',
    termsDesc:
      'Owner-review draft outlining the intended Terms of Service for Sewy during its Beta phase.',
    inviteTitle: 'Invite Sewy to Discord',
    inviteDesc: 'Add Sewy to your Discord server using the official authorization link.',
    notFoundTitle: '404 — Track Not Found | Sewy',
    notFoundDesc: 'The requested page does not exist on the official Sewy website.',
  },
  nav: {
    home: 'Home',
    features: 'Features',
    commands: 'Commands',
    updates: 'Updates',
    dashboard: 'Dashboard',
    invite: 'Add to Discord',
    switchLabel: 'ES',
    skipToContent: 'Skip to main content',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    badge: 'Beta · v0.2.0-beta.1',
    slogan: 'Your music, your voice, your rhythm.',
    description:
      'Sewy is a Discord bot built for music playback, Whisper voice commands, transcription, and real-time translation — engineered with async reliability, privacy defaults, and a character of its own.',
    ctaPrimary: 'Add to Discord',
    ctaSecondary: 'Explore commands',
    bannerAlt: 'Illustration of Sewy, the grey-and-white tabby DJ cat with headphones and a mixer set against a twilight skyline.',
    avatarAlt: 'Official Sewy avatar, a tabby DJ cat with golden eyes and violet headphones.',
    honestyNote:
      'Beta development release: live Discord DAVE (E2EE) voice validation is currently in progress.',
  },
  player: {
    eyebrow: 'Interactive deck',
    title: 'Try Sewy’s console',
    subtitle:
      'A simulated visual demo inspired by Lia’s mixer. Switch tracks, drag the progress bar, tweak volume, and preview how spoken intents control playback.',
    demoBadge: 'Simulated visual demo — no real audio or bot connection',
    nowPlaying: 'Now playing (simulated)',
    pausedLabel: 'Paused',
    playingLabel: 'Active',
    queueTitle: 'Demo queue',
    volumeLabel: 'Simulated volume',
    progressLabel: 'Simulated track progress',
    prevLabel: 'Previous track',
    playLabel: 'Play simulation',
    pauseLabel: 'Pause simulation',
    nextLabel: 'Next track',
    voicePreviewTitle: 'Voice command example',
    voicePreviewSubtitle: 'How IntentProcessor maps spoken phrases into playback actions:',
    voiceCueLabel: 'Detected intent',
    tracks: [
      {
        id: 'twilight',
        title: 'Twilight Over the City',
        artist: 'Sewy Demo Deck',
        durationSec: 214,
        mood: 'Twilight Lo-Fi',
        voicePhrase: '"reproduce Twilight Over the City"',
        intent: 'play_song',
      },
      {
        id: 'neon',
        title: 'Neon at 48 kHz',
        artist: 'Lia Synth Club',
        durationSec: 186,
        mood: 'Chillwave',
        voicePhrase: '"volumen 75"',
        intent: 'volume',
      },
      {
        id: 'rooftop',
        title: 'Midnight Rooftop',
        artist: 'Sewy Demo Deck',
        durationSec: 238,
        mood: 'Night Drive',
        voicePhrase: '"salta"',
        intent: 'skip',
      },
      {
        id: 'vinyl',
        title: 'Starlight Vinyl',
        artist: 'Lia Synth Club',
        durationSec: 199,
        mood: 'Ambient Beat',
        voicePhrase: '"muestra la cola"',
        intent: 'queue',
      },
    ],
  },
  features: {
    eyebrow: 'Real capabilities',
    title: 'Engineered with honesty, zero inflated claims',
    subtitle:
      'Every feature transparently indicates whether it is verified in the Beta codebase and CI or still awaiting live Discord DAVE voice validation.',
    statusBeta: 'Implemented (Beta)',
    statusDave: 'DAVE validation pending',
    items: [
      {
        id: 'music',
        icon: 'music',
        title: 'Music playback',
        description:
          'Song search and URL playback with YouTube support, Spotify metadata lookup, LRU caching, and in-use file protection.',
        status: 'dave_pending',
      },
      {
        id: 'queue',
        icon: 'list',
        title: 'Queue management',
        description:
          'Per-guild isolated queues, listening-history recommendations, and playback arbitration giving music priority over TTS.',
        status: 'beta',
      },
      {
        id: 'controls',
        icon: 'sliders',
        title: 'Controls & automation',
        description:
          'Slash commands for playback, announcements, scheduled messages, keyword triggers, welcomes, autoroles, and tickets.',
        status: 'beta',
      },
      {
        id: 'voice',
        icon: 'mic',
        title: 'Voice commands',
        description:
          'Control playback hands-free after /listen. Audio capture is strictly limited to users who explicitly opt into listening mode.',
        status: 'dave_pending',
      },
      {
        id: 'stt',
        icon: 'audio',
        title: 'Whisper transcription',
        description:
          'Single lazy Whisper instance (free local CPU default) behind a serialized 1-worker queue with overload hysteresis.',
        status: 'beta',
      },
      {
        id: 'translation',
        icon: 'languages',
        title: 'Real-time translation',
        description:
          'STT → translation (deep-translator) → TTS pipeline with personal glossary overrides and opt-in history storage.',
        status: 'dave_pending',
      },
      {
        id: 'tts',
        icon: 'volume',
        title: 'Text-to-speech (edge-tts)',
        description:
          'Neural speech synthesis per language using unique temporary MP3 files removed in finally blocks even on cancellation.',
        status: 'dave_pending',
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacy & consent',
        description:
          'Opt-in translation history (/translate history_optin), atomic SQLite purge, bounded buffers, and redacted logs.',
        status: 'beta',
      },
    ],
  },
  about: {
    eyebrow: 'About Sewy',
    title: 'Inspired by Lia, crafted for late-night sessions',
    lead: 'Behind Sewy is a very real inspiration: Lia, the creator’s grey-and-white tabby cat with golden eyes who sparked the mascot’s visual identity.',
    body: 'The deep twilight palette, violet headphones, and DJ mixer come from original illustrations created exclusively for the project. This website only uses authorized artwork — never real photos of Lia.',
    facts: [
      { label: 'Identity', value: 'Discord bot in Beta' },
      { label: 'Inspiration', value: 'Lia (grey-and-white tabby cat)' },
      { label: 'Core stack', value: 'Python · discord.py · Whisper · SQLite' },
      { label: 'Current CI', value: '61 tests passing (Python 3.10 & 3.11)' },
    ],
    avatarCaption: 'Official Sewy illustration (inspired by Lia)',
    showcaseCaption: 'Animated "Twilight" banner (native 680×240, silent)',
    pauseAnim: 'Pause animation',
    playAnim: 'Resume animation',
    reducedMotionNote: 'Static artwork is shown because reduced motion is enabled on your device.',
  },
  quickstart: {
    eyebrow: 'Quick start',
    title: 'Up and running in three steps',
    steps: [
      {
        num: '01',
        title: 'Add Sewy to your server',
        description:
          'Authorize the bot via /invite. It does not request Administrator permission — only the specific permission set required.',
        ctaLabel: 'Invite to Discord',
        ctaHref: '/en/invite',
      },
      {
        num: '02',
        title: 'Join a voice channel',
        description:
          'Hop into a voice channel in your server to prepare music playback, voice commands, or real-time translation sessions.',
      },
      {
        num: '03',
        title: 'Browse available commands',
        description:
          'Explore the verified command catalog with parameters, permissions, and honest Beta / DAVE validation badges.',
        ctaLabel: 'View 49 commands',
        ctaHref: '/en/commands',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Clear details before you invite',
    items: [
      {
        q: 'Why is Sewy labeled Beta?',
        a: 'Concurrency hardening, the serialized Whisper queue, atomic privacy migrations, and all 61 automated CI tests are complete (Gate 0A). Live voice validation with Discord’s DAVE (E2EE) encryption is still in progress, so it is not presented as production-stable yet.',
      },
      {
        q: 'What is DAVE and which features depend on it?',
        a: 'DAVE (Discord Audio & Video End-to-End Encryption) is required on Discord voice calls since March 2026. Until live outbound and inbound voice tests complete, commands involving live Discord audio carry a "DAVE validation pending" badge.',
      },
      {
        q: 'Does Sewy request Administrator permission?',
        a: 'No. The official invite URL requests permissions=3230720 with bot and applications.commands scopes — without Administrator.',
      },
      {
        q: 'Is my voice audio stored?',
        a: 'Not by default. Sinks only capture PCM audio from users who explicitly activated /listen or /translate join, temporary audio files are deleted in finally blocks, and translation history is disabled by default (save_history = 0) unless you opt in with /translate history_optin.',
      },
      {
        q: 'Does the interactive player on the homepage stream real music?',
        a: 'No. It is a client-side simulated visual demo — no audio files, no copyrighted songs, no external APIs, and no bot connection.',
      },
      {
        q: 'Where can I inspect the source code and tests?',
        a: 'The public Gate 0A Beta source code, 61-test regression suite, and GitHub Actions workflow live in AssuredPigeon/musicbot.',
      },
    ],
  },
  commandsPage: {
    eyebrow: 'Verified catalog · Gate 0A Beta',
    title: 'Sewy public commands',
    subtitle:
      'Generated directly from Sewy’s actual codebase (musicbot Gate 0A Beta). Owner-only maintenance and debugging commands are intentionally excluded.',
    searchPlaceholder: 'Search by command, description, or parameter…',
    allCategories: 'All',
    allStatuses: 'All statuses',
    statusBeta: 'Beta',
    statusDave: 'DAVE pending',
    copyBtn: 'Copy',
    copiedMsg: 'Copied',
    noResults: 'No commands match the current filters.',
    paramsLabel: 'Parameters',
    exampleLabel: 'Example',
    permissionsLabel: 'Permissions',
    limitationsLabel: 'Notes / limitations',
    requiredBadge: 'required',
    optionalBadge: 'optional',
    noParams: 'No parameters',
    showingCount: 'Showing {shown} of {total} commands',
    excludedNote:
      'For security and clarity, internal owner-only maintenance and debugging commands are excluded from this public catalog.',
    voicePhrasesTitle: 'Recognized spoken phrases (after /listen)',
    voicePhrasesSubtitle:
      'IntentProcessor matches Whisper transcripts using regex rules with negation guards and word boundaries.',
    categories: {
      music: {
        label: 'Music',
        description: 'Playback, queues, and recommendations.',
      },
      voice: {
        label: 'Voice',
        description: 'Hands-free voice control powered by Whisper.',
      },
      translation: {
        label: 'Translation',
        description: 'Real-time voice translation, TTS voices, privacy opt-in, and glossaries.',
      },
      automation: {
        label: 'Messages & Automation',
        description: 'Messages, announcements, scheduled auto-messages, and keyword triggers.',
      },
      admin: {
        label: 'Administration',
        description: 'Welcome messages, autoroles, and ticket panels.',
      },
      utility: {
        label: 'Utilities',
        description: 'Help menu and latency check.',
      },
    },
  },
  changelogPage: {
    eyebrow: 'Public history',
    title: 'Sewy updates',
    subtitle:
      'Technical record of public bot milestones. Live Discord DAVE voice testing continues on separate development branches.',
    viewRepo: 'View bot repository',
  },
  dashboardPage: {
    eyebrow: 'Coming soon',
    title: 'Sewy web dashboard',
    subtitle:
      'This route reserves space for a future configuration panel. Right now it has no OAuth2 login, backend API, or live bot connection.',
    statusBadge: 'Planned · Not yet active',
    plannedTitle: 'Capabilities under future consideration',
    plannedItems: [
      'Visual queue and session controls per authorized server.',
      'Language, TTS voice, and history consent preferences.',
      'Personal translation glossary management.',
      'Welcome message, auto-message, and keyword trigger editors.',
    ],
    backHome: 'Back to home',
    exploreCommands: 'Explore commands',
  },
  invitePage: {
    heading: 'Redirecting to Discord…',
    subtitle: 'If the redirect does not start automatically in a few seconds, use the button below.',
    fallbackBtn: 'Invite Sewy to my server',
    permsNote: 'Application ID: 1586113752711962767 · permissions=3230720 (no Administrator permission).',
  },
  notFound: {
    code: '404',
    title: 'That track is not in the queue',
    subtitle: 'The page you are looking for does not exist or has moved. Jump back home in Spanish or English.',
    backEs: 'Ir al inicio (ES)',
    backEn: 'Go home (EN)',
  },
  footer: {
    tagline: 'Discord bot for music, voice control, and real-time translation. Inspired by Lia.',
    betaNotice:
      'Sewy is currently in Beta. Live Discord DAVE (E2EE) voice compatibility is still under validation.',
    productCol: 'Sewy',
    resourcesCol: 'Resources',
    legalCol: 'Legal (drafts)',
    draftTag: 'Draft',
    copyright: '© Sewy · A project by AssuredPigeon. No trackers or analytics.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    changelog: 'Updates',
    dashboard: 'Dashboard',
    commands: 'Commands',
    invite: 'Invite to Discord',
    botRepo: 'Bot source (musicbot)',
    webRepo: 'Web source (Sewy)',
  },
};

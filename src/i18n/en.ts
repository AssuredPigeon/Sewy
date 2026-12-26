import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  meta: {
    homeTitle: 'Sewy — Your music, your voice, your rhythm | Discord Bot (Beta)',
    homeDesc:
      'Sewy is a Beta Discord bot for music playback, voice commands, transcription, and real-time translation. Inspired by Lia.',
    commandsTitle: 'Commands — Sewy (Beta)',
    commandsDesc:
      'Complete catalog of all 49 public Sewy Discord commands, organized by category with parameters, permissions, and usage examples.',
    changelogTitle: 'Updates — Sewy (Beta)',
    changelogDesc:
      'New features, improvements, fixes, and current status of Sewy’s voice capabilities.',
    dashboardTitle: 'Dashboard — Coming Soon | Sewy',
    dashboardDesc:
      'Preview placeholder for the future Sewy web dashboard. Currently planned only — no login or live connection yet.',
    privacyTitle: 'Draft Privacy Policy — Sewy',
    privacyDesc:
      'Owner-review draft describing how Sewy handles user and server data.',
    termsTitle: 'Draft Terms of Service — Sewy',
    termsDesc:
      'Owner-review draft outlining the intended Terms of Service for Sewy during its Beta phase.',
    inviteTitle: 'Invite Sewy to Discord',
    inviteDesc: 'Add Sewy to your Discord server using the official authorization link.',
    discordTitle: 'Join the official Sewy community',
    discordDesc:
      'Redirect to the official Sewy Discord server for support, updates, bug reports, and feature suggestions.',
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
      'Sewy is a Discord bot built for music playback, voice commands, transcription, and real-time translation — designed for your server with privacy defaults and a character of its own.',
    ctaPrimary: 'Add to Discord',
    ctaSecondary: 'Explore commands',
    ctaCommunity: 'Join the community',
    bannerAlt:
      'Illustration of Sewy, the grey-and-white tabby DJ cat with headphones and a mixer set against a twilight skyline.',
    avatarAlt: 'Official Sewy avatar, a tabby DJ cat with golden eyes and violet headphones.',
    honestyNote:
      'Beta release: live compatibility with Discord’s encrypted voice calls is still being validated.',
  },
  player: {
    eyebrow: 'Interactive deck',
    title: 'Try Sewy’s console',
    subtitle:
      'A simulated visual demo inspired by Lia’s mixer. Switch tracks, drag the progress bar, tweak volume, and preview how spoken phrases control playback.',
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
    voicePreviewSubtitle: 'How Sewy turns spoken phrases into playback actions:',
    voiceCueLabel: 'Detected action',
    tracks: [
      {
        id: 'twilight',
        title: 'Twilight Over the City',
        artist: 'Sewy Demo Deck',
        durationSec: 214,
        mood: 'Twilight Lo-Fi',
        voicePhrase: '"reproduce Twilight Over the City"',
        intent: 'Play',
      },
      {
        id: 'neon',
        title: 'Midnight Neon',
        artist: 'Lia Synth Club',
        durationSec: 186,
        mood: 'Chillwave',
        voicePhrase: '"volumen 75"',
        intent: 'Volume',
      },
      {
        id: 'rooftop',
        title: 'Midnight Rooftop',
        artist: 'Sewy Demo Deck',
        durationSec: 238,
        mood: 'Night Drive',
        voicePhrase: '"salta"',
        intent: 'Skip',
      },
      {
        id: 'vinyl',
        title: 'Starlight Vinyl',
        artist: 'Lia Synth Club',
        durationSec: 199,
        mood: 'Ambient Beat',
        voicePhrase: '"muestra la cola"',
        intent: 'Show queue',
      },
    ],
  },
  features: {
    eyebrow: 'Real capabilities',
    title: 'Everything Sewy offers, explained clearly',
    subtitle:
      'Every feature transparently shows whether it is ready in the Beta or still awaiting live validation with Discord’s encrypted voice calls.',
    statusBeta: 'Available (Beta)',
    statusDave: 'Voice validation pending',
    items: [
      {
        id: 'music',
        icon: 'music',
        title: 'Music playback',
        description:
          'Search by song name or link with YouTube support and Spotify metadata lookup for seamless listening.',
        status: 'dave_pending',
      },
      {
        id: 'queue',
        icon: 'list',
        title: 'Queue management',
        description:
          'Separate queues for every server, listening-history recommendations, and music priority over spoken alerts.',
        status: 'beta',
      },
      {
        id: 'controls',
        icon: 'sliders',
        title: 'Controls & automation',
        description:
          'Commands for playback, announcements, scheduled messages, keyword triggers, welcomes, autoroles, and tickets.',
        status: 'beta',
      },
      {
        id: 'voice',
        icon: 'mic',
        title: 'Voice commands',
        description:
          'Control playback hands-free after /listen. Sewy only listens to members who explicitly turn the mode on.',
        status: 'dave_pending',
      },
      {
        id: 'stt',
        icon: 'audio',
        title: 'Voice transcription',
        description:
          'Turns spoken phrases into text for commands and translation, handling simultaneous requests in order.',
        status: 'beta',
      },
      {
        id: 'translation',
        icon: 'languages',
        title: 'Real-time translation',
        description:
          'Speak in your language and share translations in voice and text, with a personal glossary and history off by default.',
        status: 'dave_pending',
      },
      {
        id: 'tts',
        icon: 'volume',
        title: 'Text-to-speech',
        description:
          'Natural voices across languages for spoken translations, removing temporary audio files when finished.',
        status: 'dave_pending',
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacy & consent',
        description:
          'Optional translation history with /translate history_optin, automatic removal when disabled, and no transcript text in logs.',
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
      { label: 'Focus', value: 'Music, voice & real-time translation' },
      { label: 'Languages', value: 'Spanish and English' },
    ],
    avatarCaption: 'Official Sewy illustration (inspired by Lia)',
    showcaseCaption: 'Animated "Twilight" banner (silent)',
    pauseAnim: 'Pause animation',
    playAnim: 'Resume animation',
    reducedMotionNote:
      'Static artwork is shown because reduced motion is enabled on your device.',
  },
  quickstart: {
    eyebrow: 'Quick start',
    title: 'Up and running in three steps',
    steps: [
      {
        num: '01',
        title: 'Add Sewy to your server',
        description:
          'Authorize the bot via /invite. It does not request Administrator permission — only the permissions it needs.',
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
          'Explore the full catalog with parameters, permissions, and the current status of each command.',
        ctaLabel: 'View 49 commands',
        ctaHref: '/en/commands',
      },
    ],
  },
  community: {
    eyebrow: 'Community & support',
    title: 'The official Sewy server',
    subtitle:
      'A direct place to get help, follow release announcements, report bugs, and share feature suggestions for the bot.',
    cta: 'Join the community',
    note: 'Official Discord server · Permanent invite to Sewy Community.',
    items: [
      {
        icon: 'support',
        title: 'Direct support',
        description:
          'Get help setting up Sewy, adjusting permissions, or using commands on your server.',
      },
      {
        icon: 'updates',
        title: 'Updates & news',
        description:
          'Follow Beta progress and announcements whenever new versions are ready.',
      },
      {
        icon: 'bugs',
        title: 'Bug reports',
        description:
          'Share any issue you run into so we can investigate and fix it faster.',
      },
      {
        icon: 'ideas',
        title: 'Suggestions',
        description:
          'Propose features, improvements, or commands you would love to see next.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Clear details before you invite',
    items: [
      {
        q: 'Why is Sewy labeled Beta?',
        a: 'Core features are ready in Beta 0.2.0, while live testing with Discord’s encrypted voice calls continues before presenting it as a stable release.',
      },
      {
        q: 'Why do some commands say "Voice validation pending"?',
        a: 'Discord requires end-to-end encryption for voice calls. Until live audio sending and receiving tests finish in Discord servers, we label those features transparently.',
      },
      {
        q: 'Does Sewy request Administrator permission?',
        a: 'No. The official invite only asks for the permissions needed to work on your server — without Administrator.',
      },
      {
        q: 'Is my voice audio stored?',
        a: 'Not by default. Sewy only listens to members who explicitly enable /listen or /translate join, deletes temporary audio files when done, and keeps translation history disabled unless you opt in with /translate history_optin.',
      },
      {
        q: 'Does the interactive player on the homepage stream real music?',
        a: 'No. It is a client-side simulated visual demo — no audio files, no copyrighted songs, and no connection to the bot.',
      },
      {
        q: 'How can I follow Sewy’s updates and changes?',
        a: 'Every notable update, improvement, and validation milestone is posted in the Updates section of this website and inside our official server (/en/discord).',
      },
      {
        q: 'Where can I get support or report a bug?',
        a: 'Join the official Sewy community via /en/discord for setup help, bug reports, and feature suggestions.',
      },
    ],
  },
  commandsPage: {
    eyebrow: 'Public catalog · Beta 0.2.0',
    title: 'Sewy public commands',
    subtitle:
      'Browse every public command available for your server. Internal owner-only commands are excluded.',
    searchPlaceholder: 'Search by command, description, or parameter…',
    allCategories: 'All',
    allStatuses: 'All statuses',
    statusBeta: 'Beta',
    statusDave: 'Voice validation pending',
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
      'For safety and clarity, internal owner-only maintenance commands are excluded from this public catalog.',
    voicePhrasesTitle: 'Recognized spoken phrases (after /listen)',
    voicePhrasesSubtitle:
      'Examples of phrases Sewy recognizes when voice command mode is active:',
    categories: {
      music: {
        label: 'Music',
        description: 'Playback, queues, and recommendations.',
      },
      voice: {
        label: 'Voice',
        description: 'Hands-free voice control.',
      },
      translation: {
        label: 'Translation',
        description: 'Real-time voice translation, voices, privacy opt-in, and glossaries.',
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
        description: 'Help menu and status check.',
      },
    },
  },
  changelogPage: {
    eyebrow: 'Public history',
    title: 'Sewy updates',
    subtitle:
      'New features, improvements, fixes, and visible progress across public Sewy releases.',
  },
  dashboardPage: {
    eyebrow: 'Coming soon',
    title: 'Sewy web dashboard',
    subtitle:
      'This section reserves space for a future configuration panel. Right now it has no login or active bot connection.',
    statusBadge: 'Planned · Not yet active',
    plannedTitle: 'Capabilities under future consideration',
    plannedItems: [
      'Visual queue and session controls per authorized server.',
      'Language, voice, and history consent preferences.',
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
    permsNote: 'Only the required permissions are requested (no Administrator permission).',
  },
  discordPage: {
    heading: 'Redirecting to Sewy Community…',
    subtitle: 'If the redirect does not start automatically in a few seconds, use the button below.',
    fallbackBtn: 'Join the community',
    note: 'Official permanent invite for support, updates, bug reports, and suggestions.',
  },
  notFound: {
    code: '404',
    title: 'That track is not in the queue',
    subtitle: 'The page you are looking for does not exist or has moved.',
    backHome: 'Back to home',
  },
  footer: {
    tagline: 'Discord bot for music, voice control, and real-time translation. Inspired by Lia.',
    betaNotice:
      'Sewy is currently in Beta. Live compatibility with Discord’s encrypted voice calls is still under validation.',
    productCol: 'Sewy',
    resourcesCol: 'Resources',
    legalCol: 'Legal (drafts)',
    draftTag: 'Draft',
    copyright: '© Sewy · No trackers or analytics.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    changelog: 'Updates',
    quickstart: 'Quick start',
    faq: 'FAQ',
    dashboard: 'Dashboard',
    commands: 'Commands',
    invite: 'Invite to Discord',
    community: 'Join the community',
  },
};

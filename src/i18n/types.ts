export type Locale = 'es' | 'en';

export interface SiteDictionary {
  meta: {
    homeTitle: string;
    homeDesc: string;
    commandsTitle: string;
    commandsDesc: string;
    changelogTitle: string;
    changelogDesc: string;
    dashboardTitle: string;
    dashboardDesc: string;
    privacyTitle: string;
    privacyDesc: string;
    termsTitle: string;
    termsDesc: string;
    inviteTitle: string;
    inviteDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  nav: {
    home: string;
    features: string;
    commands: string;
    updates: string;
    dashboard: string;
    invite: string;
    switchLabel: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    slogan: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    bannerAlt: string;
    avatarAlt: string;
    honestyNote: string;
  };
  player: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBadge: string;
    nowPlaying: string;
    pausedLabel: string;
    playingLabel: string;
    queueTitle: string;
    volumeLabel: string;
    progressLabel: string;
    prevLabel: string;
    playLabel: string;
    pauseLabel: string;
    nextLabel: string;
    voicePreviewTitle: string;
    voicePreviewSubtitle: string;
    voiceCueLabel: string;
    tracks: Array<{
      id: string;
      title: string;
      artist: string;
      durationSec: number;
      mood: string;
      voicePhrase: string;
      intent: string;
    }>;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusBeta: string;
    statusDave: string;
    items: Array<{
      id: string;
      icon: 'music' | 'list' | 'sliders' | 'mic' | 'audio' | 'languages' | 'volume' | 'shield';
      title: string;
      description: string;
      status: 'beta' | 'dave_pending';
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    facts: Array<{ label: string; value: string }>;
    avatarCaption: string;
    showcaseCaption: string;
    pauseAnim: string;
    playAnim: string;
    reducedMotionNote: string;
  };
  quickstart: {
    eyebrow: string;
    title: string;
    steps: Array<{ num: string; title: string; description: string; ctaLabel?: string; ctaHref?: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  commandsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allStatuses: string;
    statusBeta: string;
    statusDave: string;
    copyBtn: string;
    copiedMsg: string;
    noResults: string;
    paramsLabel: string;
    exampleLabel: string;
    permissionsLabel: string;
    limitationsLabel: string;
    requiredBadge: string;
    optionalBadge: string;
    noParams: string;
    showingCount: string;
    excludedNote: string;
    voicePhrasesTitle: string;
    voicePhrasesSubtitle: string;
    categories: Record<
      'music' | 'voice' | 'translation' | 'automation' | 'admin' | 'utility',
      { label: string; description: string }
    >;
  };
  changelogPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewRepo: string;
  };
  dashboardPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusBadge: string;
    plannedTitle: string;
    plannedItems: string[];
    backHome: string;
    exploreCommands: string;
  };
  invitePage: {
    heading: string;
    subtitle: string;
    fallbackBtn: string;
    permsNote: string;
  };
  notFound: {
    code: string;
    title: string;
    subtitle: string;
    backEs: string;
    backEn: string;
  };
  footer: {
    tagline: string;
    betaNotice: string;
    productCol: string;
    resourcesCol: string;
    legalCol: string;
    draftTag: string;
    copyright: string;
    privacy: string;
    terms: string;
    changelog: string;
    dashboard: string;
    commands: string;
    invite: string;
    botRepo: string;
    webRepo: string;
  };
}

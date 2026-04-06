export const fonts = {
    display: 'Outfit_700Bold',
    heading: 'Outfit_600SemiBold',
    body: 'DMSans_400Regular',
    bodyMed: 'DMSans_500Medium',
    bodySemi: 'DMSans_600SemiBold',
    mono: 'JetBrainsMono_600SemiBold',
    monoMed: 'JetBrainsMono_500Medium',
} as const;

export const typography = {
    hero: { fontFamily: fonts.display, fontSize: 36, letterSpacing: -1 },
    h1: { fontFamily: fonts.display, fontSize: 26, letterSpacing: -0.5 },
    h2: { fontFamily: fonts.heading, fontSize: 18, letterSpacing: -0.3 },
    symbol: { fontFamily: fonts.heading, fontSize: 15 },
    body: { fontFamily: fonts.body, fontSize: 14 },
    caption: { fontFamily: fonts.bodyMed, fontSize: 12 },
    price: { fontFamily: fonts.mono, fontSize: 15 },
    priceLg: { fontFamily: fonts.display, fontSize: 40, letterSpacing: -1.5 },
    changeBadge: { fontFamily: fonts.monoMed, fontSize: 12 },
    tabLabel: { fontFamily: fonts.bodyMed, fontSize: 10 },
} as const;

export const spacing = {
    xs: 4, sm: 8, md: 12, base: 16,
    lg: 20, xl: 24, xxl: 32, xxxl: 40,
} as const;

export const radius = {
    sm: 8, md: 12, lg: 16, xl: 20, full: 9999,
} as const;

export const SCREEN_PADDING = 20;

// Tab bar icons — @expo/vector-icons Ionicons
export const TAB_ICONS = {
    Home: { active: 'home', inactive: 'home-outline' },
    Watchlist: { active: 'list', inactive: 'list-outline' },
    Alerts: { active: 'notifications', inactive: 'notifications-outline' },
    Settings: { active: 'settings', inactive: 'settings-outline' },
} as const;
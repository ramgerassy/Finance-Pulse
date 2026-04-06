// theme.ts
// Install fonts:
//   npx expo install @expo-google-fonts/outfit
//   npx expo install @expo-google-fonts/dm-sans
//   npx expo install @expo-google-fonts/jetbrains-mono

const themes = {
    dark: {
        bg: {
            primary: '#0A0E17',
            secondary: '#111827',
            card: '#1A2235',
            cardHover: '#1F2A40',
            elevated: '#243049',
        },
        accent: {
            primary: '#6C5CE7',
            primarySoft: 'rgba(108,92,231,0.15)',
            secondary: '#00D2FF',
            secondarySoft: 'rgba(0,210,255,0.12)',
        },
        semantic: {
            gain: '#00E396',
            gainSoft: 'rgba(0,227,150,0.12)',
            loss: '#FF6B6B',
            lossSoft: 'rgba(255,107,107,0.12)',
            warning: '#FFBE0B',
            warningSoft: 'rgba(255,190,11,0.12)',
        },
        text: {
            primary: '#F1F5F9',
            secondary: '#94A3B8',
            tertiary: '#5A6A85',
            disabled: '#3D4B63',
        },
        border: {
            subtle: 'rgba(148,163,184,0.08)',
            medium: 'rgba(148,163,184,0.15)',
            strong: 'rgba(148,163,184,0.25)',
        },
        shadow: {
            card: {
                shadowColor: '#000', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0, shadowRadius: 0, elevation: 0
            },
        },
        tabBar: 'rgba(17,24,39,0.95)',
        statusBarStyle: 'light' as const,
    },

    light: {
        bg: {
            primary: '#F8F9FC',
            secondary: '#FFFFFF',
            card: '#FFFFFF',
            cardHover: '#F1F4F9',
            elevated: '#E8ECF4',
        },
        accent: {
            primary: '#6C5CE7',
            primarySoft: 'rgba(108,92,231,0.08)',
            secondary: '#0095CC',
            secondarySoft: 'rgba(0,149,204,0.08)',
        },
        semantic: {
            gain: '#0DBE7C',
            gainSoft: 'rgba(13,190,124,0.08)',
            loss: '#E8484A',
            lossSoft: 'rgba(232,72,74,0.08)',
            warning: '#E5A400',
            warningSoft: 'rgba(229,164,0,0.08)',
        },
        text: {
            primary: '#0F172A',
            secondary: '#64748B',
            tertiary: '#94A3B8',
            disabled: '#CBD5E1',
        },
        border: {
            subtle: 'rgba(15,23,42,0.06)',
            medium: 'rgba(15,23,42,0.10)',
            strong: 'rgba(15,23,42,0.18)',
        },
        shadow: {
            card: {
                shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.04, shadowRadius: 4, elevation: 2
            },
        },
        tabBar: 'rgba(255,255,255,0.95)',
        statusBarStyle: 'dark' as const,
    },
};

export type Theme = typeof themes.dark | typeof themes.light;
export default themes;
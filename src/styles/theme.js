const fontFamily = 'System';

const sharedTokens = {
    fontFamily,
    radii: {
        sm: 10,
        md: 14,
        lg: 18,
        xl: 24,
        pill: 999,
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 20,
        xxl: 24,
    },
};

export const lightTheme = {
    mode: 'light',
    ...sharedTokens,
    colors: {
        backdrop: '#F0F0F2',
        bg: '#FFFFFF',
        surface: '#F4F4F5',
        surfaceElevated: '#FFFFFF',
        heroBg: '#F8F8FC',
        heroBorder: '#E9E9F4',
        surfaceSubtle: '#ECECEE',
        surfaceHover: '#E4E4E7',
        border: '#E8E8EC',
        borderStrong: '#DCDCE0',
        divider: '#EFEFF1',
        handleBg: '#D8D8DE',
        switchTrackOff: '#D4D4D8',
        text: '#0D0D0D',
        textSecondary: '#6E6E73',
        textMuted: '#9A9AA0',
        primary: '#0D0D0D',
        primaryText: '#FFFFFF',
        accent: '#5B5BD6',
        accentSecondary: '#7A72E0',
        accentDisabled: 'rgba(91, 91, 214, 0.42)',
        accentText: '#FFFFFF',
        accentSoft: '#EFEFFD',
        accentBorder: '#D5D4FA',
        positive: '#238262',
        positiveBg: '#EAF6F1',
        warning: '#B86A1E',
        warningBg: '#FDF3E6',
        danger: '#C23B3B',
        dangerBg: '#FCEEEE',
        overlay: 'rgba(13, 13, 13, 0.42)',
        tabBarBg: '#FFFFFF',
    },
};

export const darkTheme = {
    mode: 'dark',
    ...sharedTokens,
    colors: {
        backdrop: '#050506',
        bg: '#0D0D0D',
        surface: '#1C1C1E',
        surfaceElevated: '#171719',
        heroBg: '#15151C',
        heroBorder: '#262634',
        surfaceSubtle: '#262629',
        surfaceHover: '#2E2E32',
        border: '#26262A',
        borderStrong: '#38383D',
        divider: '#222225',
        handleBg: '#3A3A3F',
        switchTrackOff: '#3A3A3C',
        text: '#F5F5F7',
        textSecondary: '#98989F',
        textMuted: '#636369',
        primary: '#F5F5F7',
        primaryText: '#0D0D0D',
        accent: '#7373E8',
        accentSecondary: '#918AF0',
        accentDisabled: 'rgba(115, 115, 232, 0.36)',
        accentText: '#FFFFFF',
        accentSoft: '#1D1D3B',
        accentBorder: '#35356B',
        positive: '#4EB88E',
        positiveBg: '#162B23',
        warning: '#E09A48',
        warningBg: '#2C2214',
        danger: '#E36B6B',
        dangerBg: '#2E1818',
        overlay: 'rgba(0, 0, 0, 0.65)',
        tabBarBg: '#0D0D0D',
    },
};

export const getThemeByMode = (mode) => {
    return mode === 'dark' ? darkTheme : lightTheme;
};

export const theme = lightTheme;

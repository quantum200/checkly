import styled from 'styled-components/native';

export const ScreenContainer = styled.View`
    position: relative;
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
    padding: 16px 22px 28px 22px;
    overflow: hidden;
`;

export const TopBar = styled.View`
    z-index: 2;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    min-height: 36px;
`;

export const TopLeftGroup = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const LangTogglePill = styled.View`
    flex-direction: row;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 3px;
`;

export const LangOptionBtn = styled.Pressable`
    padding: 5px 10px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.surfaceElevated : 'transparent'};
`;

export const LangOptionText = styled.Text`
    font-size: 11px;
    font-weight: 700;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DemoChip = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 7px 14px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.accentBorder};
`;

export const DemoChipText = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CenterContent = styled.View`
    z-index: 2;
    flex: 1;
    justify-content: center;
    padding-bottom: 42px;
`;

export const BrandBlock = styled.View`
    align-items: center;
    margin-bottom: 28px;
    gap: 10px;
`;

export const BrandName = styled.Text`
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.8px;
    color: ${(props) => props.theme.colors.text};
    margin-top: 4px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AuthCard = styled.View`
    gap: 11px;
`;

export const ModeSwitchWrap = styled.View`
    margin-bottom: 6px;
`;

export const FieldInput = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.lg}px;
    padding: 14px 16px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const PasswordWrap = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.lg}px;
    padding-right: 10px;
`;

export const PasswordInput = styled.TextInput`
    flex: 1;
    padding: 14px 10px 14px 16px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EyeButton = styled.Pressable`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    align-items: center;
    justify-content: center;
`;

export const FeedbackBox = styled.View`
    padding: 11px 14px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) =>
        props.$type === 'notice'
            ? props.theme.colors.accentSoft
            : props.theme.colors.dangerBg};
`;

export const FeedbackText = styled.Text`
    font-size: 13px;
    color: ${(props) =>
        props.$type === 'notice'
            ? props.theme.colors.accent
            : props.theme.colors.danger};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SubmitButton = styled.View`
    background-color: ${(props) =>
        props.$disabled ? props.theme.colors.accentDisabled : props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 15px;
    align-items: center;
    justify-content: center;
    margin-top: 6px;
`;

export const SubmitButtonText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

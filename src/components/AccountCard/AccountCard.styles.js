import styled from 'styled-components/native';

export const Card = styled.View`
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 16px;
    gap: 12px;
    overflow: visible;
`;

export const AccountHeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

export const AccountHeaderTrigger = styled.Pressable`
    flex: 1;
    flex-direction: row;
    align-items: center;
    gap: 12px;
`;

export const AvatarCircle = styled.View`
    width: 42px;
    height: 42px;
    border-radius: 21px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.accentBorder};
    align-items: center;
    justify-content: center;
`;

export const AvatarInitials = styled.Text`
    font-size: 14px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AccountInfo = styled.View`
    flex: 1;
`;

export const TitleRow = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 6px;
`;

export const AccountTitle = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    flex-shrink: 1;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DemoPill = styled.View`
    padding: 2px 7px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
`;

export const DemoPillText = styled.Text`
    font-size: 10px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AccountSubtitle = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeaderActions = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const EditToggleBtn = styled.Pressable`
    width: 32px;
    height: 32px;
    border-radius: 16px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;

export const LogoutButton = styled.Pressable`
    padding: 8px 13px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.dangerBg};
`;

export const LogoutButtonText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.danger};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FormSection = styled.View`
    padding-top: 12px;
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
    gap: 10px;
    overflow: visible;
`;

export const TwoCol = styled.View`
    flex-direction: row;
    gap: 8px;
`;

export const Col = styled.View`
    flex: 1;
    gap: 5px;
`;

export const FieldBlock = styled.View`
    gap: 5px;
`;

export const FieldLabel = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SectionMiniLabel = styled.Text`
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: ${(props) => props.theme.colors.textMuted};
    margin-top: 4px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const Input = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 11px 13px;
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const PasswordWrap = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding-right: 6px;
    opacity: ${(props) => (props.$disabled ? 0.58 : 1)};
`;

export const PasswordInput = styled.TextInput`
    flex: 1;
    padding: 11px 13px;
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EyeBtn = styled.Pressable`
    padding: 8px;
    align-items: center;
    justify-content: center;
`;

export const HintText = styled.Text`
    font-size: 11px;
    color: ${(props) => props.theme.colors.textMuted};
    line-height: 16px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FeedbackBox = styled.View`
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) =>
        props.$type === 'error'
            ? props.theme.colors.dangerBg
            : props.theme.colors.accentSoft};
`;

export const FeedbackText = styled.Text`
    font-size: 12px;
    font-weight: 500;
    line-height: 17px;
    color: ${(props) =>
        props.$type === 'error' ? props.theme.colors.danger : props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SaveActionWrap = styled.View`
    position: relative;
    overflow: visible;
    margin-top: 2px;
`;

export const SaveBtn = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background-color: ${(props) =>
        props.$disabled ? props.theme.colors.accentDisabled : props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 12px;
`;

export const SaveBtnText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

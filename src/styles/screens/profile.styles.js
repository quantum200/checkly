import styled from 'styled-components/native';

export const Screen = styled.View`
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
`;

export const ContentPad = styled.View`
    padding: 14px 18px 48px 18px;
    gap: 14px;
`;

export const ScreenTitle = styled.Text`
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const Card = styled.View`
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 16px;
    gap: 10px;
    overflow: visible;
`;

export const CardTitle = styled.Text`
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CardSubtitle = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    line-height: 17px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AccountInfo = styled.View`
    flex: 1;
`;

export const ThemeSwitchRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    overflow: visible;
`;

export const FieldLabel = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 4px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const Input = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const LivePreviewBox = styled.View`
    position: relative;
    overflow: hidden;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    margin-top: 2px;
`;

export const LivePreviewLabel = styled.Text`
    z-index: 1;
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const LivePreviewValue = styled.Text`
    z-index: 1;
    font-size: 13px;
    font-weight: 700;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ChipsRow = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
`;

export const Chip = styled.Pressable`
    padding: 8px 13px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.accentBorder : 'transparent'};
`;

export const ChipText = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SaveActionWrap = styled.View`
    position: relative;
    overflow: visible;
    margin-top: 4px;
`;

export const PrimaryButton = styled.View`
    flex-direction: row;
    gap: 6px;
    background-color: ${(props) => props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 13px;
    align-items: center;
    justify-content: center;
`;

export const PrimaryButtonText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SecondaryButton = styled.Pressable`
    background-color: ${(props) => props.theme.colors.accentSoft};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.accentBorder};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 12px;
    align-items: center;
    justify-content: center;
    margin-top: 4px;
`;

export const SecondaryButtonText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AccordionHeader = styled.Pressable`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

export const AccordionLeft = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex: 1;
`;

export const CountPill = styled.View`
    padding: 2px 8px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.surface};
`;

export const CountPillText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AliasRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.surface};
    gap: 8px;
`;

export const AliasText = styled.Text`
    flex: 1;
    font-size: 13px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AliasRemoveBtn = styled.Pressable`
    padding: 4px;
`;

export const TwoCol = styled.View`
    flex-direction: row;
    gap: 8px;
`;

export const Col = styled.View`
    flex: 1;
`;

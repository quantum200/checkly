import styled from 'styled-components/native';

export const PresetsRow = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
`;

export const PresetChip = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 7px 11px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.positiveBg : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.positive : 'transparent'};
`;

export const PresetChipText = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.positive : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FormGroup = styled.View`
    margin-bottom: 12px;
`;

export const FieldLabel = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-bottom: 6px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const TextField = styled.TextInput`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 12px 14px;
    font-size: 15px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const TwoColRow = styled.View`
    flex-direction: row;
    gap: 10px;
`;

export const ColHalf = styled.View`
    flex: 1;
`;

export const ChipsRow = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
`;

export const ChipButton = styled.Pressable`
    padding: 8px 12px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.accentBorder : 'transparent'};
`;

export const ChipLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ToggleCard = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.lg}px;
    padding: 12px 14px;
    margin-bottom: 12px;
`;

export const ToggleTextCol = styled.View`
    flex: 1;
    gap: 2px;
`;

export const ToggleTitle = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ToggleSubtitle = styled.Text`
    font-size: 11px;
    color: ${(props) => props.theme.colors.textSecondary};
    line-height: 15px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ErrorBox = styled.View`
    padding: 10px 12px;
    border-radius: ${(props) => props.theme.radii.md}px;
    background-color: ${(props) => props.theme.colors.dangerBg};
    margin-bottom: 12px;
`;

export const ErrorText = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.danger};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ActionRow = styled.View`
    flex-direction: row;
    gap: 8px;
    margin-top: 8px;
`;

export const DeleteBtn = styled.Pressable`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 14px 16px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$confirm ? props.theme.colors.danger : props.theme.colors.dangerBg};
`;

export const DeleteBtnText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => (props.$confirm ? '#FFFFFF' : props.theme.colors.danger)};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const PrimaryBtn = styled.Pressable`
    flex: 1;
    background-color: ${(props) =>
        props.$disabled ? props.theme.colors.accentDisabled : props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 14px;
    align-items: center;
    justify-content: center;
`;

export const PrimaryBtnText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

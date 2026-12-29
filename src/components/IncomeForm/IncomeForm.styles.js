import styled from 'styled-components/native';

export {
    FormGroup,
    FieldLabel,
    TextField,
    TwoColRow,
    ColHalf,
    ChipsRow,
    ChipButton,
    ChipLabel,
    ErrorBox,
    ErrorText,
    DeleteBtn,
    DeleteBtnText,
    PrimaryActionBtn as PrimaryBtn,
    PrimaryActionText as PrimaryBtnText,
} from '../../styles/sheet.styles';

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

export const ActionRow = styled.View`
    flex-direction: row;
    gap: 8px;
    margin-top: 8px;
`;

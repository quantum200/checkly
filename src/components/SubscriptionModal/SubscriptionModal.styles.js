import styled from 'styled-components/native';

export {
    ModalBackdrop,
    BackdropDismiss,
    SheetHandle,
    SheetHeader as HeaderRow,
    SheetTitle as Title,
    CloseButton as CloseBtn,
    SpacedFieldLabel as Label,
    TextField as Input,
    TwoColRow as Row,
    ColHalf as Col,
    ChipsRow,
    ChipButton as Chip,
    ChipLabel as ChipText,
    DeleteBtn,
    DeleteBtnText,
    PrimaryActionBtn as SaveBtn,
    PrimaryActionText as SaveBtnText,
} from '../../styles/sheet.styles';

export const FooterRow = styled.View`
    flex-direction: row;
    gap: 10px;
    margin-top: 20px;
`;

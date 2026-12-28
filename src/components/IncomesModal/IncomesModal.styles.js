import styled from 'styled-components/native';

export const ModalBackdrop = styled.View`
    flex: 1;
    justify-content: flex-end;
    align-items: center;
`;

export const BackdropDismiss = styled.Pressable`
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
`;

export const SheetHandle = styled.View`
    width: 40px;
    height: 4px;
    border-radius: 2px;
    background-color: ${(props) => props.theme.colors.handleBg};
`;

export const SheetHeader = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    gap: 8px;
`;

export const HeaderLeft = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex: 1;
`;

export const BackBtn = styled.Pressable`
    width: 30px;
    height: 30px;
    border-radius: 15px;
    background-color: ${(props) => props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;

export const SheetTitle = styled.Text`
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CloseButton = styled.Pressable`
    width: 32px;
    height: 32px;
    border-radius: 16px;
    background-color: ${(props) => props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;

export const BreakdownCard = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.lg}px;
    padding: 14px 15px;
    gap: 8px;
    margin-bottom: 14px;
`;

export const BreakdownRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const BreakdownLabelRow = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 6px;
`;

export const BreakdownLabel = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BreakdownValue = styled.Text`
    font-size: 13px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) =>
        props.$tone === 'positive'
            ? props.theme.colors.positive
            : props.$tone === 'muted'
              ? props.theme.colors.textSecondary
              : props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EditBudgetPill = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
`;

export const EditBudgetPillText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BreakdownDivider = styled.View`
    height: 1px;
    background-color: ${(props) => props.theme.colors.divider};
    margin-top: 2px;
    margin-bottom: 2px;
`;

export const BreakdownTotalLabel = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BreakdownTotalValue = styled.Text`
    font-size: 15px;
    font-weight: 700;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AddIncomeBtn = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background-color: ${(props) => props.theme.colors.accent};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding: 12px 16px;
    margin-bottom: 16px;
`;

export const AddIncomeBtnText = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SectionLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-bottom: 6px;
    margin-top: 4px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ListStack = styled.View`
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
    margin-bottom: 12px;
`;

export const IncomeRow = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 11px;
    padding-top: 11px;
    padding-bottom: 11px;
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    opacity: ${(props) => (props.$inactive ? 0.55 : 1)};
`;

export const IncomeIconWrap = styled.View`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: ${(props) =>
        props.$inactive ? props.theme.colors.surface : props.theme.colors.positiveBg};
    align-items: center;
    justify-content: center;
`;

export const IncomeInfo = styled.View`
    flex: 1;
`;

export const IncomeTitle = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const IncomeMeta = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const IncomeAmountCol = styled.View`
    align-items: flex-end;
`;

export const IncomeAmount = styled.Text`
    font-size: 14px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) =>
        props.$inactive ? props.theme.colors.textMuted : props.theme.colors.positive};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const IncomeConverted = styled.Text`
    font-size: 11px;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textMuted};
    margin-top: 1px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptyHint = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.lg}px;
    padding: 18px 16px;
    align-items: center;
`;

export const EmptyHintText = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 19px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

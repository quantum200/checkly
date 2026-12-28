import styled from 'styled-components/native';

export const Screen = styled.View`
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
`;

export const ContentPad = styled.View`
    padding: 14px 18px 44px 18px;
    gap: 16px;
`;

export const HeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

export const HeaderLeft = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 10px;
    flex: 1;
`;

export const BackCircle = styled.View`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: ${(props) => props.theme.colors.surface};
    align-items: center;
    justify-content: center;
`;

export const ScreenTitle = styled.Text`
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AddPill = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 8px 14px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accent};
`;

export const AddPillText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accentText};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeroCard = styled.View`
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 16px;
    gap: 12px;
`;

export const HeroTopRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const HeroLabel = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MonthPill = styled.View`
    padding: 4px 10px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.surface};
`;

export const MonthPillText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeroAmountRow = styled.View`
    flex-direction: row;
    align-items: baseline;
    gap: 5px;
`;

export const HeroAmount = styled.Text`
    font-size: 36px;
    font-weight: 600;
    letter-spacing: -1.2px;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const HeroCurrency = styled.Text`
    font-size: 21px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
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

export const BreakdownList = styled.View`
    gap: 7px;
    padding-top: 4px;
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
`;

export const BreakdownRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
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

export const SectionBlock = styled.View`
    gap: 8px;
`;

export const SectionHeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const SectionHeading = styled.Text`
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SectionSubLabel = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ListStack = styled.View`
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
    overflow: visible;
`;

export const IncomeRow = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 11px;
    padding-top: 12px;
    padding-bottom: 12px;
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    opacity: ${(props) => (props.$inactive ? 0.55 : 1)};
`;

export const IncomeIconWrap = styled.View`
    width: 36px;
    height: 36px;
    border-radius: 18px;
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

export const EmptyCard = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 20px 16px;
    align-items: center;
    gap: 12px;
`;

export const EmptyText = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 19px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptyActionPill = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 9px 15px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.accentBorder};
`;

export const EmptyActionText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SettingsCard = styled.View`
    background-color: ${(props) => props.theme.colors.surfaceElevated};
    border-width: 1px;
    border-color: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 16px;
    gap: 10px;
    overflow: visible;
`;

export const CardSubtitle = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    line-height: 17px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FieldLabel = styled.Text`
    font-size: 12px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const FieldHint = styled.Text`
    font-size: 11px;
    color: ${(props) => props.theme.colors.textMuted};
    margin-top: -4px;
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

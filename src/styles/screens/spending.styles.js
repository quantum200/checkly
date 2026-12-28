import styled from 'styled-components/native';

export const Screen = styled.View`
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
`;

export const ContentPad = styled.View`
    padding: 14px 18px 32px 18px;
    gap: 14px;
`;

export const HeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const HeaderRight = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const ScreenTitle = styled.Text`
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AddIconBtn = styled.View`
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: ${(props) => props.theme.colors.accent};
    align-items: center;
    justify-content: center;
`;

export const SearchWrap = styled.View`
    flex-direction: row;
    align-items: center;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.pill}px;
    padding-left: 14px;
    padding-right: 10px;
    gap: 8px;
`;

export const SearchInput = styled.TextInput`
    flex: 1;
    padding-top: 10px;
    padding-bottom: 10px;
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ClearSearchBtn = styled.Pressable`
    width: 24px;
    height: 24px;
    border-radius: 12px;
    align-items: center;
    justify-content: center;
`;

export const FilterStrip = styled.ScrollView`
    flex-grow: 0;
`;

export const FilterChip = styled.View`
    padding: 7px 12px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) =>
        props.$active ? props.theme.colors.accentSoft : props.theme.colors.surface};
    border-width: 1px;
    border-color: ${(props) =>
        props.$active ? props.theme.colors.accentBorder : 'transparent'};
    margin-right: 6px;
`;

export const FilterChipText = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) =>
        props.$active ? props.theme.colors.accent : props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SummaryStrip = styled.View`
    position: relative;
    overflow: hidden;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.md}px;
    padding: 11px 14px;
`;

export const SummaryLabel = styled.Text`
    z-index: 1;
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SummaryAmount = styled.Text`
    z-index: 1;
    font-size: 15px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DaySection = styled.View`
    margin-bottom: 4px;
`;

export const DayHeader = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding-top: 8px;
    padding-bottom: 6px;
`;

export const DayTitle = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DayTotal = styled.Text`
    font-size: 12px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textMuted};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ListStack = styled.View`
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
`;

export const BreakdownCard = styled.View`
    padding: 13px 14px;
    border-radius: ${(props) => props.theme.radii.lg}px;
    background-color: ${(props) => props.theme.colors.surface};
    gap: 10px;
`;

export const BreakdownHeader = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const BreakdownTitle = styled.Text`
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const BreakdownTotal = styled.Text`
    font-size: 13px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const StackedBar = styled.View`
    flex-direction: row;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    gap: 2px;
    background-color: ${(props) => props.theme.colors.surfaceSubtle};
`;

export const StackedSegment = styled.View`
    height: 100%;
    flex: ${(props) => Math.max(1, props.$weight)};
    background-color: ${(props) => props.$color};
`;

export const LegendRow = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 10px;
`;

export const LegendItem = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 5px;
`;

export const LegendDot = styled.View`
    width: 7px;
    height: 7px;
    border-radius: 4px;
    background-color: ${(props) => props.$color};
`;

export const LegendText = styled.Text`
    font-size: 11px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptyBox = styled.View`
    padding: 40px 16px;
    align-items: center;
`;

export const EmptyText = styled.Text`
    font-size: 14px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

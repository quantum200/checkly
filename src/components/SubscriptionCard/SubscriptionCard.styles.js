import styled from 'styled-components/native';

export const Card = styled.Pressable`
    padding-top: 14px;
    padding-bottom: 14px;
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    flex-direction: row;
    align-items: center;
    gap: 12px;
    opacity: ${(props) => (props.$inactive ? 0.58 : 1)};
    overflow: visible;
`;

export const InfoCol = styled.View`
    flex: 1;
`;

export const NameText = styled.Text`
    font-size: 15px;
    font-weight: 500;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetaRow = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    flex-wrap: wrap;
`;

export const UrgentTag = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 2px 7px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.warningBg};
`;

export const UrgentTagText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.warning};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetaText = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const RightCol = styled.View`
    align-items: flex-end;
    gap: 2px;
`;

export const PriceText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const CycleText = styled.Text`
    font-size: 11px;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.textMuted};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

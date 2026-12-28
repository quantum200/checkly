import styled from 'styled-components/native';

export const RowContainer = styled.View`
    flex-direction: row;
    align-items: center;
    padding-top: 13px;
    padding-bottom: 13px;
    border-bottom-width: 1px;
    border-bottom-color: ${(props) => props.theme.colors.divider};
    gap: 12px;
`;

export const MainInfo = styled.View`
    flex: 1;
`;

export const MerchantTitle = styled.Text`
    font-size: 15px;
    font-weight: 500;
    letter-spacing: -0.2px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const MetaText = styled.Text`
    font-size: 12px;
    color: ${(props) => props.theme.colors.textSecondary};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const AmountCol = styled.View`
    align-items: flex-end;
`;

export const AmountText = styled.Text`
    font-size: 15px;
    font-weight: 600;
    font-variant: tabular-nums;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ItemsBadge = styled.Text`
    font-size: 11px;
    color: ${(props) => props.theme.colors.textMuted};
    margin-top: 2px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

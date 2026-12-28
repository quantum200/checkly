import styled from 'styled-components/native';

export const Screen = styled.View`
    flex: 1;
    background-color: ${(props) => props.theme.colors.bg};
`;

export const ContentPad = styled.View`
    padding: 14px 18px 26px 18px;
    gap: 16px;
`;

export const HeaderRow = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

export const BrandLeft = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
`;

export const HeaderRight = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 6px;
`;

export const ScreenTitle = styled.Text`
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.5px;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const DemoTag = styled.Pressable`
    flex-direction: row;
    align-items: center;
    gap: 4px;
    padding: 4px 9px;
    border-radius: ${(props) => props.theme.radii.pill}px;
    background-color: ${(props) => props.theme.colors.accentSoft};
`;

export const DemoTagText = styled.Text`
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SectionHeader = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: 2px;
`;

export const SectionTitle = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const SectionLink = styled.Pressable`
    padding: 4px 2px;
`;

export const SectionLinkText = styled.Text`
    font-size: 13px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.accent};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const ListStack = styled.View`
    border-top-width: 1px;
    border-top-color: ${(props) => props.theme.colors.divider};
`;

export const EmptyCard = styled.View`
    background-color: ${(props) => props.theme.colors.surface};
    border-radius: ${(props) => props.theme.radii.xl}px;
    padding: 26px 18px;
    align-items: center;
    gap: 6px;
`;

export const EmptyTitle = styled.Text`
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.text};
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

export const EmptySubtitle = styled.Text`
    font-size: 13px;
    color: ${(props) => props.theme.colors.textSecondary};
    text-align: center;
    line-height: 18px;
    ${(props) => (props.theme.fontFamily ? `font-family: ${props.theme.fontFamily};` : '')}
`;

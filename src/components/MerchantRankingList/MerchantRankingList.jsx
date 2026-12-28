import { useState, useEffect } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { formatMoney } from '../../utils/currency';
import { formatShortDate, formatTime } from '../../utils/dateUtils';
import { formatVisitCount } from '../../utils/i18n';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { SettledSandStrip } from '../SettledSandStrip/SettledSandStrip';
import {
    RankingList,
    MerchantCard,
    TopLine,
    LeftGroup,
    RankTag,
    RankNumber,
    NameBlock,
    MerchantNameText,
    VisitMeta,
    RightWrap,
    TotalBlock,
    TotalText,
    DiffText,
    ShareRow,
    ShareTrack,
    SharePercent,
    ExpandedVisits,
    VisitRow,
    VisitDate,
    VisitAmount,
    EmptyBox,
    EmptyText,
} from './MerchantRankingList.styles';

const MerchantRankingItem = ({
    merchant,
    index,
    isExpanded,
    baseCurrency,
    selectedMonth,
    onToggle,
    onSelectReceipt,
}) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const isTop = index === 0;
    const useNativeDriver = Platform.OS !== 'web';

    const [chevronAnim] = useState(() => new Animated.Value(isExpanded ? 1 : 0));
    const [visitsAnim] = useState(() => new Animated.Value(isExpanded ? 1 : 0));
    const [barAnim] = useState(() => new Animated.Value(0));

    useEffect(() => {
        const anim = Animated.timing(chevronAnim, {
            toValue: isExpanded ? 1 : 0,
            duration: 200,
            easing: Easing.out(Easing.cubic),
            useNativeDriver,
        });
        anim.start();
        return () => anim.stop();
    }, [isExpanded, chevronAnim, useNativeDriver]);

    useEffect(() => {
        if (!isExpanded) {
            return undefined;
        }
        visitsAnim.setValue(0);
        const anim = Animated.timing(visitsAnim, {
            toValue: 1,
            duration: 210,
            easing: Easing.out(Easing.cubic),
            useNativeDriver,
        });
        anim.start();
        return () => anim.stop();
    }, [isExpanded, visitsAnim, useNativeDriver]);

    useEffect(() => {
        barAnim.setValue(0);
        const anim = Animated.timing(barAnim, {
            toValue: Math.max(4, merchant.sharePercent),
            duration: 400,
            delay: Math.min(index, 6) * 35,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        });
        anim.start();
        return () => anim.stop();
    }, [merchant.sharePercent, selectedMonth, index, barAnim]);

    const chevronRotate = chevronAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    const visitsTranslateY = visitsAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-6, 0],
    });

    const barWidth = barAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
        extrapolate: 'clamp',
    });

    return (
        <MerchantCard $isTop={isTop} onPress={() => onToggle(merchant.merchantKey)}>
            {isTop && <SettledSandStrip fillPercent={merchant.sharePercent} />}

            <TopLine>
                <LeftGroup>
                    <RankTag $isTop={isTop}>
                        <RankNumber $isTop={isTop}>{`#${index + 1}`}</RankNumber>
                    </RankTag>
                    <BrandIcon
                        name={merchant.merchantName}
                        merchantKey={merchant.merchantKey}
                        category={merchant.category}
                        size={34}
                    />
                    <NameBlock>
                        <MerchantNameText numberOfLines={1}>
                            {merchant.merchantName}
                        </MerchantNameText>
                        <VisitMeta>
                            {`${formatVisitCount(merchant.visits, lang)} · ${t('common.avgShort')} ${formatMoney(merchant.averageCheck, baseCurrency)}`}
                        </VisitMeta>
                    </NameBlock>
                </LeftGroup>

                <RightWrap>
                    <TotalBlock>
                        <TotalText>{formatMoney(merchant.total, baseCurrency)}</TotalText>
                        {merchant.diffPercent !== null && (
                            <DiffText $isUp={merchant.diffPercent > 0}>
                                {t('common.vsPrevMonth', {
                                    diff: `${merchant.diffPercent >= 0 ? '+' : ''}${merchant.diffPercent}`,
                                })}
                            </DiffText>
                        )}
                    </TotalBlock>
                    <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
                        <Feather name="chevron-down" size={16} color={theme.colors.textMuted} />
                    </Animated.View>
                </RightWrap>
            </TopLine>

            <ShareRow>
                <ShareTrack $isTop={isTop}>
                    <Animated.View
                        style={{
                            height: '100%',
                            borderRadius: 3,
                            width: barWidth,
                            backgroundColor: isTop
                                ? theme.colors.accent
                                : theme.colors.accentSecondary,
                        }}
                    />
                </ShareTrack>
                <SharePercent $isTop={isTop}>{`${merchant.sharePercent}%`}</SharePercent>
            </ShareRow>

            {isExpanded && (
                <Animated.View
                    style={{
                        opacity: visitsAnim,
                        transform: [{ translateY: visitsTranslateY }],
                    }}
                >
                    <ExpandedVisits $isTop={isTop}>
                        {merchant.receipts.map((receipt) => (
                            <VisitRow
                                key={receipt.id}
                                onPress={() => onSelectReceipt && onSelectReceipt(receipt)}
                            >
                                <VisitDate>
                                    {`${formatShortDate(receipt.spent_at, lang)}, ${formatTime(receipt.spent_at)}`}
                                </VisitDate>
                                <VisitAmount>
                                    {formatMoney(receipt.amount, receipt.currency)}
                                </VisitAmount>
                            </VisitRow>
                        ))}
                    </ExpandedVisits>
                </Animated.View>
            )}
        </MerchantCard>
    );
};

export const MerchantRankingList = ({
    rankings,
    baseCurrency,
    selectedMonth,
    onSelectReceipt,
}) => {
    const { t } = useTranslation();
    const [expandedKey, setExpandedKey] = useState(null);

    if (!rankings.length) {
        return (
            <EmptyBox>
                <EmptyText>{t('spending.emptyRanking')}</EmptyText>
            </EmptyBox>
        );
    }

    const handleToggle = (merchantKey) => {
        triggerSelectionHaptic();
        setExpandedKey((prev) => (prev === merchantKey ? null : merchantKey));
    };

    return (
        <RankingList>
            {rankings.map((merchant, index) => (
                <MerchantRankingItem
                    key={merchant.merchantKey}
                    merchant={merchant}
                    index={index}
                    isExpanded={expandedKey === merchant.merchantKey}
                    baseCurrency={baseCurrency}
                    selectedMonth={selectedMonth}
                    onToggle={handleToggle}
                    onSelectReceipt={onSelectReceipt}
                />
            ))}
        </RankingList>
    );
};

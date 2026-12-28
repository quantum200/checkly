import { useState, useEffect } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { convertCurrency, formatMoney } from '../../utils/currency';
import { getDaysUntilBillingDay, formatDaysUntilLabel } from '../../utils/dateUtils';
import { useTranslation } from '../../hooks/useTranslation';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { CustomSwitch } from '../CustomSwitch/CustomSwitch';
import {
    Card,
    InfoCol,
    NameText,
    MetaRow,
    UrgentTag,
    UrgentTagText,
    MetaText,
    RightCol,
    PriceText,
    CycleText,
} from './SubscriptionCard.styles';

const UrgentPulseDot = ({ color }) => {
    const [pulse] = useState(() => new Animated.Value(0.35));
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(pulse, {
                    toValue: 1,
                    duration: 950,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver,
                }),
                Animated.timing(pulse, {
                    toValue: 0.35,
                    duration: 950,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver,
                }),
            ]),
        );
        loop.start();
        return () => loop.stop();
    }, [pulse, useNativeDriver]);

    return (
        <Animated.View
            style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: color,
                opacity: pulse,
            }}
        />
    );
};

export const SubscriptionCard = ({
    subscription,
    baseCurrency = 'UAH',
    onPress,
    onToggleActive,
}) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const letter = (subscription.name || '?').trim().charAt(0).toUpperCase();
    const daysLeft = getDaysUntilBillingDay(subscription.billing_day);
    const inactive = !subscription.is_active;
    const isUrgent = !inactive && daysLeft <= 3;

    const monthlyNative =
        subscription.billing_cycle === 'yearly'
            ? Number(subscription.amount) / 12
            : Number(subscription.amount);
    const isForeign = subscription.currency !== baseCurrency;
    const convertedMonthly = convertCurrency(
        monthlyNative,
        subscription.currency,
        baseCurrency,
    );

    const subPriceLabel = isForeign
        ? `≈ ${formatMoney(convertedMonthly, baseCurrency)}${t('common.perMonthShort')}`
        : subscription.billing_cycle === 'yearly'
          ? t('common.perYear')
          : t('common.perMonth');

    const dayLabel = t('common.dayOfMonth', { day: subscription.billing_day });

    return (
        <Card $inactive={inactive} onPress={() => onPress && onPress(subscription)}>
            <BrandIcon
                name={subscription.name}
                size={38}
                useBrandTint
                inactive={inactive}
                fallbackLetter={letter}
            />

            <InfoCol>
                <NameText numberOfLines={1}>{subscription.name}</NameText>
                <MetaRow>
                    {inactive ? (
                        <MetaText>{t('subscriptions.pausedMeta')}</MetaText>
                    ) : isUrgent ? (
                        <>
                            <UrgentTag>
                                <UrgentPulseDot color={theme.colors.warning} />
                                <UrgentTagText>
                                    {formatDaysUntilLabel(daysLeft, lang)}
                                </UrgentTagText>
                            </UrgentTag>
                            <MetaText>{dayLabel}</MetaText>
                        </>
                    ) : (
                        <MetaText>
                            {`${formatDaysUntilLabel(daysLeft, lang)} · ${dayLabel}`}
                        </MetaText>
                    )}
                </MetaRow>
            </InfoCol>

            <RightCol>
                <PriceText>
                    {formatMoney(subscription.amount, subscription.currency, {
                        showDecimals: !Number.isInteger(Number(subscription.amount)),
                    })}
                </PriceText>
                <CycleText>{subPriceLabel}</CycleText>
            </RightCol>

            <CustomSwitch
                value={subscription.is_active}
                enableSandBurst
                onValueChange={(nextValue) =>
                    onToggleActive && onToggleActive(subscription.id, nextValue)
                }
                accessibilityLabel={t('subscriptions.toggleA11y', { name: subscription.name })}
            />
        </Card>
    );
};

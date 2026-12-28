import { useTheme } from 'styled-components/native';
import { getCategoryMeta } from '../../utils/categories';
import { formatMoney } from '../../utils/currency';
import { formatShortDate, formatTime } from '../../utils/dateUtils';
import { formatItemsCount } from '../../utils/i18n';
import { useTranslation } from '../../hooks/useTranslation';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { PopPressable } from '../PopPressable/PopPressable';
import {
    RowContainer,
    MainInfo,
    MerchantTitle,
    MetaText,
    AmountCol,
    AmountText,
    ItemsBadge,
} from './ReceiptItem.styles';

export const ReceiptItem = ({ receipt, onPress, hideDate = false }) => {
    const theme = useTheme();
    const { lang } = useTranslation();
    const category = getCategoryMeta(receipt.category, theme.mode, lang);
    const dateLabel = formatShortDate(receipt.spent_at, lang);
    const timeLabel = formatTime(receipt.spent_at);
    const itemsCount = Array.isArray(receipt.items) ? receipt.items.length : 0;

    const subtitle = hideDate
        ? `${category.shortLabel}${timeLabel ? ` · ${timeLabel}` : ''}`
        : `${category.shortLabel} · ${dateLabel}${timeLabel ? `, ${timeLabel}` : ''}`;

    return (
        <PopPressable scaleTo={1.02} haptic onPress={() => onPress && onPress(receipt)}>
            <RowContainer>
                <BrandIcon
                    name={receipt.merchant_name}
                    merchantKey={receipt.merchant_key}
                    category={receipt.category}
                    size={38}
                />
                <MainInfo>
                    <MerchantTitle numberOfLines={1}>{receipt.merchant_name}</MerchantTitle>
                    <MetaText numberOfLines={1}>{subtitle}</MetaText>
                </MainInfo>
                <AmountCol>
                    <AmountText>-{formatMoney(receipt.amount, receipt.currency)}</AmountText>
                    {itemsCount > 0 && (
                        <ItemsBadge>{formatItemsCount(itemsCount, lang)}</ItemsBadge>
                    )}
                </AmountCol>
            </RowContainer>
        </PopPressable>
    );
};

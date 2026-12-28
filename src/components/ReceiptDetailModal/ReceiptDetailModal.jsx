import { useState, useMemo } from 'react';
import { Animated, View, Modal, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect } from 'react-native-svg';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { getLocalizedCategories, getCategoryMeta } from '../../utils/categories';
import { getBrandBannerStyle } from '../../utils/brandIcons';
import { formatMoney } from '../../utils/currency';
import {
    formatDateForDisplayInput,
    parseDisplayDateInput,
    formatTime,
} from '../../utils/dateUtils';
import { useSheetSwipeDismiss } from '../../hooks/useSheetSwipeDismiss';
import { useTranslation } from '../../hooks/useTranslation';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import {
    ModalBackdrop,
    BackdropDismiss,
    BrandHeaderBanner,
    BannerBgWrap,
    BannerContent,
    SheetHandle,
    BannerTopRow,
    BannerLabel,
    CloseBtn,
    BannerMainRow,
    BannerInfo,
    BannerMerchant,
    BannerMeta,
    BannerAmount,
    BodyPad,
    TwoCol,
    Col,
    Label,
    Input,
    ChipsWrap,
    Chip,
    ChipText,
    ItemsCard,
    ItemRow,
    ItemText,
    ItemAmount,
    FooterActions,
    DeleteBtn,
    DeleteBtnText,
    SaveBtn,
    SaveBtnText,
} from './ReceiptDetailModal.styles';

const ReceiptDetailForm = ({ receipt, onClose, onUpdate, onDelete }) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const {
        handlePanHandlers,
        headerPanHandlers,
        sheetAnimatedStyle,
        backdropOpacity,
    } = useSheetSwipeDismiss(onClose);
    const [merchantName, setMerchantName] = useState(receipt.merchant_name || '');
    const [amount, setAmount] = useState(String(receipt.amount || ''));
    const [category, setCategory] = useState(receipt.category || 'other');
    const [note, setNote] = useState(receipt.note || '');
    const [dateStr, setDateStr] = useState(formatDateForDisplayInput(receipt.spent_at));
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [busy, setBusy] = useState(false);
    const [bannerSize, setBannerSize] = useState({ width: 400, height: 124 });

    const categories = useMemo(() => getLocalizedCategories(lang), [lang]);

    const handleBannerLayout = (event) => {
        const { width, height } = event.nativeEvent.layout;
        if (
            width > 0 &&
            height > 0 &&
            (Math.abs(width - bannerSize.width) > 1 ||
                Math.abs(height - bannerSize.height) > 1)
        ) {
            setBannerSize({ width: Math.ceil(width), height: Math.ceil(height) });
        }
    };

    const activeName = merchantName.trim() || receipt.merchant_name;
    const banner = getBrandBannerStyle(activeName, receipt.merchant_key, category);
    const categoryMeta = getCategoryMeta(category, theme.mode, lang);
    const timeLabel = formatTime(receipt.spent_at);

    const badgeBg = banner.isLight
        ? 'rgba(26, 22, 16, 0.11)'
        : 'rgba(255, 255, 255, 0.2)';

    const handleSave = async () => {
        const numeric = Number(String(amount).replace(',', '.'));
        if (!merchantName.trim() || !Number.isFinite(numeric) || numeric <= 0 || busy) {
            return;
        }
        setBusy(true);
        try {
            const spentAt = parseDisplayDateInput(dateStr, receipt.spent_at);
            await onUpdate(receipt.id, {
                merchant_name: merchantName.trim(),
                amount: numeric,
                category,
                note: note.trim(),
                spent_at: spentAt,
            });
            onClose();
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async () => {
        if (busy) {
            return;
        }
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }
        setBusy(true);
        try {
            await onDelete(receipt.id);
            onClose();
        } finally {
            setBusy(false);
        }
    };

    const items = Array.isArray(receipt.items) ? receipt.items : [];
    const previewNumeric = Number(String(amount).replace(',', '.')) || receipt.amount;

    return (
        <ModalBackdrop>
            <Animated.View
                pointerEvents="none"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: theme.colors.overlay,
                    opacity: backdropOpacity,
                }}
            />
            <BackdropDismiss onPress={onClose} />

            <Animated.View
                style={[
                    {
                        width: '100%',
                        maxWidth: 440,
                        maxHeight: '90%',
                        backgroundColor: theme.colors.bg,
                        borderTopLeftRadius: 28,
                        borderTopRightRadius: 28,
                        overflow: 'hidden',
                    },
                    sheetAnimatedStyle,
                ]}
            >
                <BrandHeaderBanner onLayout={handleBannerLayout}>
                    <BannerBgWrap pointerEvents="none">
                        <Svg
                            width={bannerSize.width}
                            height={bannerSize.height}
                            viewBox={`0 0 ${bannerSize.width} ${bannerSize.height}`}
                        >
                            <Defs>
                                <LinearGradient
                                    id="receiptBrandGrad"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                >
                                    <Stop offset="0%" stopColor={banner.gradient[0]} />
                                    <Stop offset="52%" stopColor={banner.gradient[1]} />
                                    <Stop offset="100%" stopColor={banner.gradient[2]} />
                                </LinearGradient>
                                <RadialGradient
                                    id="receiptSoftGlow"
                                    cx="86%"
                                    cy="8%"
                                    rx="55%"
                                    ry="95%"
                                >
                                    <Stop
                                        offset="0%"
                                        stopColor="#FFFFFF"
                                        stopOpacity={banner.isLight ? '0.42' : '0.26'}
                                    />
                                    <Stop
                                        offset="50%"
                                        stopColor="#FFFFFF"
                                        stopOpacity={banner.isLight ? '0.14' : '0.08'}
                                    />
                                    <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                                </RadialGradient>
                            </Defs>
                            <Rect
                                x="0"
                                y="0"
                                width={bannerSize.width}
                                height={bannerSize.height}
                                fill="url(#receiptBrandGrad)"
                            />
                            <Rect
                                x="0"
                                y="0"
                                width={bannerSize.width}
                                height={bannerSize.height}
                                fill="url(#receiptSoftGlow)"
                            />
                        </Svg>
                    </BannerBgWrap>

                    <View
                        collapsable={false}
                        {...handlePanHandlers}
                        style={{
                            width: '100%',
                            alignItems: 'center',
                            paddingTop: 10,
                            paddingBottom: 12,
                        }}
                    >
                        <SheetHandle $isLight={banner.isLight} />
                    </View>

                    <View collapsable={false} {...headerPanHandlers}>
                        <BannerContent>
                            <BannerTopRow>
                                <BannerLabel $isLight={banner.isLight}>
                                    {t('receiptDetail.title')}
                                </BannerLabel>
                                <CloseBtn
                                    $isLight={banner.isLight}
                                    onPress={onClose}
                                    accessibilityLabel={t('common.close')}
                                >
                                    <Feather name="x" size={16} color={banner.ink} />
                                </CloseBtn>
                            </BannerTopRow>

                            <BannerMainRow>
                                <BrandIcon
                                    name={activeName}
                                    merchantKey={receipt.merchant_key}
                                    category={category}
                                    size={44}
                                    customBgColor={badgeBg}
                                    customIconColor={banner.ink}
                                />
                                <BannerInfo>
                                    <BannerMerchant $ink={banner.ink} numberOfLines={1}>
                                        {activeName}
                                    </BannerMerchant>
                                    <BannerMeta $isLight={banner.isLight} numberOfLines={1}>
                                        {`${categoryMeta.shortLabel}${timeLabel ? ` · ${timeLabel}` : ''}`}
                                    </BannerMeta>
                                </BannerInfo>
                                <BannerAmount $ink={banner.ink}>
                                    -{formatMoney(previewNumeric, receipt.currency)}
                                </BannerAmount>
                            </BannerMainRow>
                        </BannerContent>
                    </View>
                </BrandHeaderBanner>

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <BodyPad>
                    <Label>{t('receiptDetail.merchantLabel')}</Label>
                    <Input
                        value={merchantName}
                        onChangeText={(val) => {
                            setMerchantName(val);
                            setConfirmDelete(false);
                        }}
                    />

                    <TwoCol>
                        <Col>
                            <Label>
                                {t('receiptDetail.amountLabel', { currency: receipt.currency })}
                            </Label>
                            <Input
                                value={amount}
                                onChangeText={(val) => {
                                    setAmount(val);
                                    setConfirmDelete(false);
                                }}
                                keyboardType="decimal-pad"
                            />
                        </Col>
                        <Col>
                            <Label>{t('receiptDetail.dateLabel')}</Label>
                            <Input
                                value={dateStr}
                                onChangeText={(val) => {
                                    setDateStr(val);
                                    setConfirmDelete(false);
                                }}
                                placeholder="27.12.2026"
                                placeholderTextColor={theme.colors.textMuted}
                            />
                        </Col>
                    </TwoCol>

                    <Label>{t('receiptDetail.categoryLabel')}</Label>
                    <ChipsWrap>
                        {categories.map((cat) => (
                            <Chip
                                key={cat.id}
                                $active={category === cat.id}
                                onPress={() => {
                                    setCategory(cat.id);
                                    setConfirmDelete(false);
                                }}
                            >
                                <ChipText $active={category === cat.id}>
                                    {cat.shortLabel}
                                </ChipText>
                            </Chip>
                        ))}
                    </ChipsWrap>

                    <Label>{t('receiptDetail.noteLabel')}</Label>
                    <Input
                        value={note}
                        onChangeText={(val) => {
                            setNote(val);
                            setConfirmDelete(false);
                        }}
                        placeholder={t('receiptDetail.notePlaceholder')}
                        placeholderTextColor={theme.colors.textMuted}
                    />

                    {items.length > 0 && (
                        <>
                            <Label>
                                {t('receiptDetail.itemsLabel', { count: items.length })}
                            </Label>
                            <ItemsCard>
                                {items.map((item, idx) => (
                                    <ItemRow key={`${item.name}-${idx}`}>
                                        <ItemText>
                                            {item.qty > 1
                                                ? `${item.name} × ${item.qty}`
                                                : item.name}
                                        </ItemText>
                                        <ItemAmount>
                                            {formatMoney(item.price, receipt.currency)}
                                        </ItemAmount>
                                    </ItemRow>
                                ))}
                            </ItemsCard>
                        </>
                    )}

                    <FooterActions>
                        <DeleteBtn
                            $confirm={confirmDelete}
                            onPress={handleDelete}
                            disabled={busy}
                        >
                            <Feather
                                name="trash-2"
                                size={15}
                                color={confirmDelete ? '#FFFFFF' : theme.colors.danger}
                            />
                            <DeleteBtnText $confirm={confirmDelete}>
                                {confirmDelete
                                    ? t('common.confirmDelete')
                                    : t('common.delete')}
                            </DeleteBtnText>
                        </DeleteBtn>
                        <SaveBtn onPress={handleSave} disabled={busy}>
                            <SaveBtnText>
                                {busy ? t('common.saving') : t('common.save')}
                            </SaveBtnText>
                        </SaveBtn>
                    </FooterActions>
                </BodyPad>
            </ScrollView>
            </Animated.View>
        </ModalBackdrop>
    );
};

export const ReceiptDetailModal = ({
    receipt,
    visible,
    onClose,
    onUpdate,
    onDelete,
}) => {
    if (!visible || !receipt) {
        return null;
    }

    return (
        <Modal visible animationType="slide" transparent onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ReceiptDetailForm
                    key={receipt.id}
                    receipt={receipt}
                    onClose={onClose}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            </KeyboardAvoidingView>
        </Modal>
    );
};

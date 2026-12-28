import { useState, useMemo, useRef, useEffect } from 'react';
import {
    Animated,
    View,
    Modal,
    ScrollView,
    ActivityIndicator,
    Platform,
    KeyboardAvoidingView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { getLocalizedCategories } from '../../utils/categories';
import { CURRENCIES, formatMoney } from '../../utils/currency';
import {
    formatDateForDisplayInput,
    parseDisplayDateInput,
} from '../../utils/dateUtils';
import { normalizeMerchant, getMerchantInsight } from '../../utils/merchantUtils';
import { parseQuickExpense } from '../../utils/quickInputParser';
import { parseReceiptScreenshot } from '../../services/receiptParserService';
import { useSheetSwipeDismiss } from '../../hooks/useSheetSwipeDismiss';
import { useTranslation } from '../../hooks/useTranslation';
import { SegmentedPillSwitch } from '../SegmentedPillSwitch/SegmentedPillSwitch';
import { IncomeForm } from '../IncomeForm/IncomeForm';
import {
    ModalBackdrop,
    BackdropDismiss,
    SheetHandle,
    SheetHeader,
    SheetTitle,
    CloseButton,
    ModeSwitchWrap,
    QuickLineWrap,
    QuickLineInput,
    QuickLineSendBtn,
    UploadZone,
    UploadIconCircle,
    UploadTitle,
    UploadSubtitle,
    SecondaryActionRow,
    SecondaryBtn,
    SecondaryBtnText,
    LoadingBox,
    LoadingText,
    QueueBadge,
    InsightBanner,
    InsightTitle,
    InsightBody,
    DuplicateBanner,
    DuplicateText,
    ErrorBox,
    ErrorText,
    FormGroup,
    FieldLabel,
    TextField,
    TwoColRow,
    ColHalf,
    ChipsRow,
    ChipButton,
    ChipLabel,
    ItemsBox,
    ItemLine,
    ItemName,
    ItemPrice,
    PrimaryActionBtn,
    PrimaryActionText,
} from './ReceiptScannerModal.styles';

const buildDraftFromParsed = (parsed, aliases, defaultCurrency) => {
    const rawName = parsed.rawMerchantName || parsed.merchantName || '';
    const normalized = normalizeMerchant(parsed.merchantName || rawName, aliases);

    return {
        merchantName: normalized.merchantName,
        rawMerchantName: rawName || normalized.merchantName,
        amount: parsed.amount ? String(parsed.amount) : '',
        currency: parsed.currency || defaultCurrency || 'UAH',
        category: normalized.suggestedCategory || parsed.category || 'other',
        dateStr: formatDateForDisplayInput(parsed.spentAt || new Date()),
        spentAt: parsed.spentAt || new Date().toISOString(),
        items: Array.isArray(parsed.items) ? parsed.items : [],
        note: parsed.note || '',
        source: parsed.source || 'screenshot',
    };
};

const ReceiptScannerContent = ({
    onClose,
    onSaveReceipt,
    onSaveIncome,
    receipts,
    aliases,
    baseCurrency = 'UAH',
}) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const {
        handlePanHandlers,
        headerPanHandlers,
        sheetAnimatedStyle,
        backdropOpacity,
    } = useSheetSwipeDismiss(onClose);
    const [entryType, setEntryType] = useState('expense');
    const [step, setStep] = useState('pick');
    const [queue, setQueue] = useState([]);
    const [queueIndex, setQueueIndex] = useState(0);
    const [progressText, setProgressText] = useState('');
    const [quickText, setQuickText] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const categories = useMemo(() => getLocalizedCategories(lang), [lang]);

    const entryModeOptions = useMemo(
        () => [
            { value: 'expense', label: t('scanner.tabExpense') },
            { value: 'income', label: t('scanner.tabIncome') },
        ],
        [t],
    );

    const [draft, setDraft] = useState({
        merchantName: '',
        rawMerchantName: '',
        amount: '',
        currency: baseCurrency,
        category: 'groceries',
        dateStr: formatDateForDisplayInput(new Date()),
        spentAt: new Date().toISOString(),
        items: [],
        note: '',
        source: 'screenshot',
    });

    const abortRef = useRef(null);

    useEffect(() => {
        return () => {
            if (abortRef.current) {
                abortRef.current.abort();
                abortRef.current = null;
            }
        };
    }, []);

    const normalizedPreview = useMemo(() => {
        return normalizeMerchant(draft.merchantName, aliases);
    }, [draft.merchantName, aliases]);

    const insight = useMemo(() => {
        const numericAmount = Number(String(draft.amount).replace(',', '.')) || 0;
        const draftDate = new Date(parseDisplayDateInput(draft.dateStr, draft.spentAt));
        return getMerchantInsight({
            merchantKey: normalizedPreview.merchantKey,
            merchantName: draft.merchantName.trim() || normalizedPreview.merchantName,
            draftAmount: numericAmount,
            draftCurrency: draft.currency,
            draftDate,
            receipts,
            baseCurrency,
        });
    }, [
        normalizedPreview,
        draft.merchantName,
        draft.amount,
        draft.currency,
        draft.dateStr,
        draft.spentAt,
        receipts,
        baseCurrency,
    ]);

    const processAssets = async (assets) => {
        if (!assets || assets.length === 0) {
            return;
        }
        setError('');
        setStep('parsing');

        const controller = new AbortController();
        abortRef.current = controller;

        const parsedDrafts = [];
        let failedCount = 0;

        for (let index = 0; index < assets.length; index += 1) {
            if (controller.signal.aborted) {
                return;
            }
            setProgressText(
                assets.length > 1
                    ? t('scanner.parsingMulti', {
                          current: index + 1,
                          total: assets.length,
                      })
                    : t('scanner.parsingSingle'),
            );

            try {
                const parsed = await parseReceiptScreenshot(assets[index], {
                    defaultCurrency: baseCurrency,
                    lang,
                    signal: controller.signal,
                });
                parsedDrafts.push(buildDraftFromParsed(parsed, aliases, baseCurrency));
            } catch (err) {
                if (controller.signal.aborted) {
                    return;
                }
                failedCount += 1;
                if (assets.length === 1) {
                    setError(err?.message || t('scanner.failedSingle'));
                }
            }
        }

        abortRef.current = null;

        if (parsedDrafts.length === 0) {
            setDraft({
                merchantName: '',
                rawMerchantName: '',
                amount: '',
                currency: baseCurrency,
                category: 'groceries',
                dateStr: formatDateForDisplayInput(new Date()),
                spentAt: new Date().toISOString(),
                items: [],
                note: '',
                source: 'manual',
            });
            setStep('review');
            return;
        }

        if (failedCount > 0) {
            setError(
                t('scanner.failedMulti', { failed: failedCount, total: assets.length }),
            );
        }

        setQueue(parsedDrafts);
        setQueueIndex(0);
        setDraft(parsedDrafts[0]);
        setStep('review');
    };

    const handlePickFromGallery = async () => {
        setError('');
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsMultipleSelection: true,
                selectionLimit: 5,
                quality: 0.85,
            });
            if (!result.canceled && result.assets?.length) {
                await processAssets(result.assets);
            }
        } catch {
            setError(t('scanner.galleryError'));
        }
    };

    const handleTakePhoto = async () => {
        setError('');
        try {
            const permission = await ImagePicker.requestCameraPermissionsAsync();
            if (!permission.granted) {
                setError(t('scanner.cameraPermissionError'));
                return;
            }
            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                quality: 0.85,
            });
            if (!result.canceled && result.assets?.length) {
                await processAssets(result.assets);
            }
        } catch {
            setError(t('scanner.cameraUnavailable'));
        }
    };

    const handleManualOpen = () => {
        setError('');
        setQueue([]);
        setQueueIndex(0);
        setDraft({
            merchantName: '',
            rawMerchantName: '',
            amount: '',
            currency: baseCurrency,
            category: 'groceries',
            dateStr: formatDateForDisplayInput(new Date()),
            spentAt: new Date().toISOString(),
            items: [],
            note: '',
            source: 'manual',
        });
        setStep('review');
    };

    const parsedQuick = useMemo(() => {
        return parseQuickExpense(quickText, aliases, baseCurrency, lang);
    }, [quickText, aliases, baseCurrency, lang]);

    const handleQuickSubmit = async () => {
        if (!parsedQuick || saving) {
            return;
        }
        setSaving(true);
        setError('');
        try {
            await onSaveReceipt(parsedQuick);
            setQuickText('');
            setSaving(false);
            onClose();
        } catch (err) {
            setSaving(false);
            setError(err?.message || t('scanner.quickSaveError'));
        }
    };

    const handleSaveIncomeEntry = async (payload) => {
        if (!onSaveIncome) {
            return;
        }
        await onSaveIncome(payload);
        onClose();
    };

    const parsedAmount = Number(String(draft.amount).replace(',', '.'));
    const canSave = Boolean(
        draft.merchantName.trim() && Number.isFinite(parsedAmount) && parsedAmount > 0,
    );

    const handleSave = async () => {
        if (!canSave || saving) {
            return;
        }
        setSaving(true);
        setError('');

        try {
            const finalDate = parseDisplayDateInput(draft.dateStr, draft.spentAt);

            await onSaveReceipt({
                merchant_name: draft.merchantName.trim(),
                merchant_key: normalizedPreview.merchantKey,
                raw_merchant_name: draft.rawMerchantName || draft.merchantName.trim(),
                amount: parsedAmount,
                currency: draft.currency,
                category: draft.category,
                spent_at: finalDate,
                items: draft.items,
                note: draft.note,
                source: draft.source,
            });

            const nextIndex = queueIndex + 1;
            if (nextIndex < queue.length) {
                setQueueIndex(nextIndex);
                setDraft(queue[nextIndex]);
                setSaving(false);
                return;
            }

            setSaving(false);
            onClose();
        } catch (err) {
            setSaving(false);
            setError(err?.message || t('scanner.saveError'));
        }
    };

    const diffPart =
        insight && insight.diffPercent !== null
            ? t('scanner.insightDiffPart', {
                  diff: `${insight.diffPercent >= 0 ? '+' : ''}${insight.diffPercent}`,
              })
            : '';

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
                        maxHeight: '92%',
                        backgroundColor: theme.colors.bg,
                        borderTopLeftRadius: 28,
                        borderTopRightRadius: 28,
                        paddingLeft: 20,
                        paddingRight: 20,
                        paddingBottom: 28,
                    },
                    sheetAnimatedStyle,
                ]}
            >
                <View
                    collapsable={false}
                    {...handlePanHandlers}
                    style={{
                        width: '100%',
                        alignItems: 'center',
                        paddingTop: 10,
                        paddingBottom: 14,
                    }}
                >
                    <SheetHandle />
                </View>

                <View collapsable={false} {...headerPanHandlers}>
                    <SheetHeader>
                        <SheetTitle>
                            {entryType === 'income'
                                ? t('scanner.titleIncome')
                                : step === 'review'
                                  ? t('scanner.titleReview')
                                  : t('scanner.titlePick')}
                        </SheetTitle>
                        <CloseButton onPress={onClose} accessibilityLabel={t('common.close')}>
                            <Feather name="x" size={18} color={theme.colors.text} />
                        </CloseButton>
                    </SheetHeader>
                </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {step === 'pick' && Boolean(onSaveIncome) && (
                    <ModeSwitchWrap>
                        <SegmentedPillSwitch
                            options={entryModeOptions}
                            value={entryType}
                            onChange={setEntryType}
                            fullWidth
                            variant="surface"
                            burstStyle="ripple"
                        />
                    </ModeSwitchWrap>
                )}

                {Boolean(error) && entryType === 'expense' && (
                    <ErrorBox>
                        <ErrorText>{error}</ErrorText>
                    </ErrorBox>
                )}

                {step === 'pick' && entryType === 'income' && (
                    <IncomeForm
                        defaultCurrency={baseCurrency}
                        onSave={handleSaveIncomeEntry}
                    />
                )}

                {step === 'pick' && entryType === 'expense' && (
                    <>
                        <QuickLineWrap>
                            <QuickLineInput
                                value={quickText}
                                onChangeText={setQuickText}
                                placeholder={t('scanner.quickInputPlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                                returnKeyType="done"
                                onSubmitEditing={handleQuickSubmit}
                            />
                            <QuickLineSendBtn
                                $active={Boolean(parsedQuick) && !saving}
                                disabled={!parsedQuick || saving}
                                onPress={handleQuickSubmit}
                                accessibilityLabel={t('scanner.quickSendA11y')}
                            >
                                <Feather
                                    name="arrow-up"
                                    size={16}
                                    color={
                                        parsedQuick && !saving
                                            ? theme.colors.accentText
                                            : theme.colors.textMuted
                                    }
                                />
                            </QuickLineSendBtn>
                        </QuickLineWrap>

                        <UploadZone onPress={handlePickFromGallery}>
                            <UploadIconCircle>
                                <Feather name="image" size={22} color={theme.colors.accent} />
                            </UploadIconCircle>
                            <UploadTitle>{t('scanner.uploadTitle')}</UploadTitle>
                            <UploadSubtitle>{t('scanner.uploadSubtitle')}</UploadSubtitle>
                        </UploadZone>

                        <SecondaryActionRow>
                            {Platform.OS !== 'web' && (
                                <SecondaryBtn onPress={handleTakePhoto}>
                                    <Feather name="camera" size={15} color={theme.colors.text} />
                                    <SecondaryBtnText>{t('scanner.camera')}</SecondaryBtnText>
                                </SecondaryBtn>
                            )}
                            <SecondaryBtn onPress={handleManualOpen}>
                                <Feather name="edit-3" size={15} color={theme.colors.text} />
                                <SecondaryBtnText>{t('scanner.manual')}</SecondaryBtnText>
                            </SecondaryBtn>
                        </SecondaryActionRow>
                    </>
                )}

                {step === 'parsing' && (
                    <LoadingBox>
                        <ActivityIndicator size="large" color={theme.colors.accent} />
                        <LoadingText>{progressText}</LoadingText>
                    </LoadingBox>
                )}

                {step === 'review' && (
                    <>
                        {queue.length > 1 && (
                            <QueueBadge>
                                {t('scanner.queueBadge', {
                                    current: queueIndex + 1,
                                    total: queue.length,
                                })}
                            </QueueBadge>
                        )}

                        {insight && (
                            <InsightBanner $isNew={insight.isNewThisMonth}>
                                <InsightTitle $isNew={insight.isNewThisMonth}>
                                    {insight.isNewThisMonth
                                        ? t('scanner.insightNewTitle', {
                                              name: insight.merchantName,
                                          })
                                        : t('scanner.insightRepeatTitle', {
                                              name: insight.merchantName,
                                              visit: insight.nextVisitNumber,
                                          })}
                                </InsightTitle>
                                <InsightBody>
                                    {insight.isNewThisMonth
                                        ? t('scanner.insightNewBody')
                                        : t('scanner.insightRepeatBody', {
                                              prior: formatMoney(
                                                  insight.thisMonthPriorTotal,
                                                  baseCurrency,
                                              ),
                                              projected: formatMoney(
                                                  insight.projectedMonthTotal,
                                                  baseCurrency,
                                              ),
                                              diffPart,
                                          })}
                                </InsightBody>
                            </InsightBanner>
                        )}

                        {insight?.possibleDuplicate && (
                            <DuplicateBanner>
                                <Feather
                                    name="alert-triangle"
                                    size={16}
                                    color={theme.colors.warning}
                                />
                                <DuplicateText>{t('scanner.duplicateWarning')}</DuplicateText>
                            </DuplicateBanner>
                        )}

                        <FormGroup>
                            <FieldLabel>{t('scanner.merchantLabel')}</FieldLabel>
                            <TextField
                                value={draft.merchantName}
                                onChangeText={(value) =>
                                    setDraft((prev) => ({ ...prev, merchantName: value }))
                                }
                                placeholder={t('scanner.merchantPlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                            />
                        </FormGroup>

                        <TwoColRow>
                            <ColHalf>
                                <FormGroup>
                                    <FieldLabel>{t('scanner.amountLabel')}</FieldLabel>
                                    <TextField
                                        value={draft.amount}
                                        onChangeText={(value) =>
                                            setDraft((prev) => ({ ...prev, amount: value }))
                                        }
                                        keyboardType="decimal-pad"
                                        placeholder="0"
                                        placeholderTextColor={theme.colors.textMuted}
                                    />
                                </FormGroup>
                            </ColHalf>
                            <ColHalf>
                                <FormGroup>
                                    <FieldLabel>{t('scanner.dateLabel')}</FieldLabel>
                                    <TextField
                                        value={draft.dateStr}
                                        onChangeText={(value) =>
                                            setDraft((prev) => ({ ...prev, dateStr: value }))
                                        }
                                        placeholder="27.12.2026"
                                        placeholderTextColor={theme.colors.textMuted}
                                    />
                                </FormGroup>
                            </ColHalf>
                        </TwoColRow>

                        <FormGroup>
                            <FieldLabel>{t('scanner.currencyLabel')}</FieldLabel>
                            <ChipsRow>
                                {CURRENCIES.map((item) => (
                                    <ChipButton
                                        key={item.code}
                                        $active={draft.currency === item.code}
                                        onPress={() =>
                                            setDraft((prev) => ({
                                                ...prev,
                                                currency: item.code,
                                            }))
                                        }
                                    >
                                        <ChipLabel $active={draft.currency === item.code}>
                                            {`${item.code} ${item.symbol}`}
                                        </ChipLabel>
                                    </ChipButton>
                                ))}
                            </ChipsRow>
                        </FormGroup>

                        <FormGroup>
                            <FieldLabel>{t('scanner.categoryLabel')}</FieldLabel>
                            <ChipsRow>
                                {categories.map((category) => (
                                    <ChipButton
                                        key={category.id}
                                        $active={draft.category === category.id}
                                        onPress={() =>
                                            setDraft((prev) => ({
                                                ...prev,
                                                category: category.id,
                                            }))
                                        }
                                    >
                                        <ChipLabel $active={draft.category === category.id}>
                                            {category.shortLabel}
                                        </ChipLabel>
                                    </ChipButton>
                                ))}
                            </ChipsRow>
                        </FormGroup>

                        {draft.items.length > 0 && (
                            <FormGroup>
                                <FieldLabel>
                                    {t('scanner.itemsLabel', { count: draft.items.length })}
                                </FieldLabel>
                                <ItemsBox>
                                    {draft.items.slice(0, 6).map((item, idx) => (
                                        <ItemLine key={`${item.name}-${idx}`}>
                                            <ItemName numberOfLines={1}>
                                                {item.qty > 1
                                                    ? `${item.name} × ${item.qty}`
                                                    : item.name}
                                            </ItemName>
                                            <ItemPrice>
                                                {formatMoney(item.price, draft.currency)}
                                            </ItemPrice>
                                        </ItemLine>
                                    ))}
                                </ItemsBox>
                            </FormGroup>
                        )}

                        <FormGroup>
                            <FieldLabel>{t('scanner.noteLabel')}</FieldLabel>
                            <TextField
                                value={draft.note}
                                onChangeText={(value) =>
                                    setDraft((prev) => ({ ...prev, note: value }))
                                }
                                placeholder={t('scanner.notePlaceholder')}
                                placeholderTextColor={theme.colors.textMuted}
                            />
                        </FormGroup>

                        <PrimaryActionBtn
                            onPress={handleSave}
                            disabled={!canSave || saving}
                            $disabled={!canSave || saving}
                        >
                            <PrimaryActionText $disabled={!canSave || saving}>
                                {saving
                                    ? t('common.saving')
                                    : queueIndex + 1 < queue.length
                                      ? t('scanner.saveAndNext')
                                      : t('scanner.saveReceipt')}
                            </PrimaryActionText>
                        </PrimaryActionBtn>
                    </>
                )}
            </ScrollView>
            </Animated.View>
        </ModalBackdrop>
    );
};

export const ReceiptScannerModal = ({
    visible,
    onClose,
    onSaveReceipt,
    onSaveIncome,
    receipts,
    aliases,
    baseCurrency = 'UAH',
}) => {
    if (!visible) {
        return null;
    }

    return (
        <Modal visible animationType="slide" transparent onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ReceiptScannerContent
                    onClose={onClose}
                    onSaveReceipt={onSaveReceipt}
                    onSaveIncome={onSaveIncome}
                    receipts={receipts}
                    aliases={aliases}
                    baseCurrency={baseCurrency}
                />
            </KeyboardAvoidingView>
        </Modal>
    );
};

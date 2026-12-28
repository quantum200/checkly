import { Platform } from 'react-native';
import Constants from 'expo-constants';
import * as ImageManipulator from 'expo-image-manipulator';
import { translate } from '../utils/i18n';

const MAX_IMAGE_WIDTH = 1280;
const JPEG_QUALITY = 0.72;

const getExpoDevHostIp = () => {
    const hostUri =
        Constants.expoConfig?.hostUri ||
        Constants.manifest2?.extra?.expoGo?.debuggerHost ||
        Constants.manifest?.debuggerHost ||
        '';
    const host = String(hostUri).split(':')[0].trim();
    if (!host || host === 'localhost' || host === '127.0.0.1' || host.endsWith('.exp.direct')) {
        return '';
    }
    return host;
};

const resolveApiBaseUrl = () => {
    const configured = (process.env.EXPO_PUBLIC_API_BASE_URL || '').trim().replace(/\/+$/, '');
    if (Platform.OS === 'web') {
        if (
            typeof window !== 'undefined' &&
            window.location?.hostname !== 'localhost' &&
            window.location?.hostname !== '127.0.0.1'
        ) {
            return '';
        }
        return configured || '';
    }

    const isLocalConfigured =
        !configured || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configured);

    if (isLocalConfigured) {
        const lanHost = getExpoDevHostIp();
        if (lanHost) {
            const portMatch = configured.match(/:(\d+)$/);
            const port = portMatch ? portMatch[1] : '3001';
            return `http://${lanHost}:${port}`;
        }
    }

    return configured;
};

const compressImageOnWeb = (uri, lang = 'uk') => {
    return new Promise((resolve, reject) => {
        const image = new window.Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => {
            const scale = Math.min(1, MAX_IMAGE_WIDTH / image.width);
            const width = Math.max(1, Math.round(image.width * scale));
            const height = Math.max(1, Math.round(image.height * scale));
            const canvas = window.document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error(translate(lang, 'parserErrors.prepareImage')));
                return;
            }
            ctx.drawImage(image, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
            const base64 = dataUrl.split(',')[1] || '';
            resolve({ base64, mimeType: 'image/jpeg' });
        };
        image.onerror = () => reject(new Error(translate(lang, 'parserErrors.readImage')));
        image.src = uri;
    });
};

const prepareImagePayload = async (asset, lang = 'uk') => {
    if (Platform.OS === 'web') {
        if (asset.uri) {
            try {
                return await compressImageOnWeb(asset.uri, lang);
            } catch {
                if (asset.base64) {
                    return {
                        base64: asset.base64,
                        mimeType: asset.mimeType || 'image/jpeg',
                    };
                }
            }
        }
        throw new Error(translate(lang, 'parserErrors.processScreenshot'));
    }

    const actions = [];
    if (asset.width && asset.width > MAX_IMAGE_WIDTH) {
        actions.push({ resize: { width: MAX_IMAGE_WIDTH } });
    }

    const manipulated = await ImageManipulator.manipulateAsync(asset.uri, actions, {
        compress: JPEG_QUALITY,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
    });

    if (!manipulated.base64) {
        throw new Error(translate(lang, 'parserErrors.prepareUpload'));
    }

    return {
        base64: manipulated.base64,
        mimeType: 'image/jpeg',
    };
};

export const parseReceiptScreenshot = async (
    asset,
    { defaultCurrency = 'UAH', lang = 'uk', signal } = {},
) => {
    const { base64, mimeType } = await prepareImagePayload(asset, lang);
    const baseUrl = resolveApiBaseUrl();
    const endpoint = `${baseUrl}/api/parse-receipt`;

    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            imageBase64: base64,
            mimeType,
            defaultCurrency,
            lang,
        }),
        signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || translate(lang, 'parserErrors.parseFailed'));
    }

    return data.receipt;
};

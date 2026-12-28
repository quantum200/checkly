import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { translate } from '../utils/i18n';

export const useTranslation = () => {
    const lang = useSelector((state) => state.language.code);

    const t = useCallback(
        (key, params) => translate(lang, key, params),
        [lang],
    );

    return { lang, t };
};

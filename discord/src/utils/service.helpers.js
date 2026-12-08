import { AUTOCOMPLETE_ENDPOINTS } from '../constants/autocomplete.js';
import { KATHER_STATUS } from '../constants/https.js';
import { NotFoundError } from './errors/Errors.js';
import { fetchFunc } from './fetchFunc.js';

export const fetchAndValidate = async (url, signal, userFriendlyMessage) => {
    const res = await fetchFunc(url, signal);

    const hasData = res.data?.length ?? res.data;
    if (res.status !== KATHER_STATUS.SUCCESS || !hasData) {
        throw new NotFoundError(null, userFriendlyMessage);
    }

    return res;
};

const formatAutocompleteData = (items, query) => {
    if (!Array.isArray(items)) return [];
    
    const lowerQuery = query.toLowerCase();

    return items
        .filter(item => {
            if (!lowerQuery) return true;
            
            const searchFields = [
                item.name,
                item.name_ar,
                item.name_en,
                item.content,
                item.verse,
                ...(item.aliases || [])
            ].filter(Boolean).map(name => name.toLowerCase());

            return searchFields.some(name => name.includes(lowerQuery));
        })
        .map(item => ({
            name: item.name || item.name_ar || item.name_en || item.content || item.verse,
            value: `${item.id}`
        }));
};

export const getAutocomplete = async (optionName, optionValue, signal) => {
    const url = AUTOCOMPLETE_ENDPOINTS[optionName](optionValue);

    if (!url) {
        return [];
    }

    try {
        const res = await fetchAndValidate(url, signal);
        return formatAutocompleteData(res.data, optionValue);
    } catch {
        return [];
    }
};

export const resolveId = async (val, base, userFriendlyMessage) => {
    const resolvedVal = Number.parseInt(val, 10);

    if (!isNaN(resolvedVal)) {
        return resolvedVal;
    }

    const res = await fetchAndValidate(
        `${base}?q=${encodeURIComponent(val)}`,
        null,
        userFriendlyMessage,
    );

    const id = res.data?.[0]?.id;

    if (!id) {
        throw new NotFoundError(null, userFriendlyMessage);
    }

    return id;
};
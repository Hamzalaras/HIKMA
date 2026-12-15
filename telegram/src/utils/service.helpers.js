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
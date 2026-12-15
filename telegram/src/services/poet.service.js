import { ERROR_MESSAGES } from '../constants/errors.js';
import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getPoet = async (poetId, gender, era, country) => {

    let url;
    if (poetId) {
        const resolvedPoetId = await resolveId(
            poetId,
            KATHER_ENDPOINTS.POETS.BASE,
            `${ERROR_MESSAGES.NOT_FOUND.USER}: ${poetId}`,
        );
        url = KATHER_ENDPOINTS.POETS.BY_ID(resolvedPoetId);
    } else {
        url = `${KATHER_ENDPOINTS.POETS.RANDOM}${buildQuery({ gender, era, country })}`;
    }

    const res = await fetchAndValidate(url);
    return res.data;
};
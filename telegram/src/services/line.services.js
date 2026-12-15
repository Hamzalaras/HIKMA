import { ERROR_MESSAGES } from '../constants/errors.js';
import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getSingleLine = async (poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId) => {

    let url;
    if (lineId) {
        const resolvedLineId = await resolveId(
            lineId,
            KATHER_ENDPOINTS.LINES.BASE,
            `${ERROR_MESSAGES.NOT_FOUND.USER}: ${lineId}`,
        );
        url = KATHER_ENDPOINTS.LINES.BY_ID(resolvedLineId);
    } else {
        if (poetId) {
            poetId = await resolveId(
                poetId,
                KATHER_ENDPOINTS.POETS.BASE,
            ).catch(error => null);
        } else if (poemId) {
            poemId = await resolveId(
                poemId,
                KATHER_ENDPOINTS.POEMS.BASE,
            ).catch(error => null);
        }
        url = `${KATHER_ENDPOINTS.LINES.RANDOM}${buildQuery({
            poetId, gender, era, country, poemId, topic, poemType, sea, quafia,
        })}`;
    }

    const res = await fetchAndValidate(url);
    return res.data;
};
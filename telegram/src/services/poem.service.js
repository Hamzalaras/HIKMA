import { ERROR_MESSAGES } from '../constants/errors.js';
import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getPoem = async (poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {

    let url;
    if (poemId) {
        const resolvedPoemId = await resolveId(
            poemId,
            KATHER_ENDPOINTS.POEMS.BASE,
            `${ERROR_MESSAGES.NOT_FOUND.USER}: ${poemId}`,
        );
        url = KATHER_ENDPOINTS.POEMS.BY_ID(resolvedPoemId);
    } else {
        if (poetId) {
            poetId = await resolveId(
                poetId,
                KATHER_ENDPOINTS.POETS.BASE,
            ).catch(error => null);
        }
        url = `${KATHER_ENDPOINTS.POEMS.RANDOM}${buildQuery({ poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation })}`;
    }

    const res = await fetchAndValidate(url);
    return res.data;
};
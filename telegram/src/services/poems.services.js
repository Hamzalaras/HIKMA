import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getPoems = async (page = 1, limit = 50, poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {
    const offset = (page - 1) * limit;
    if (poetId) {
        poetId = await resolveId(
            poetId,
            KATHER_ENDPOINTS.POETS.BASE,
        ).catch(error => null);
    }

    const url = `${KATHER_ENDPOINTS.POEMS.BASE}${buildQuery({ poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation, limit, offset })}`;

    const res = await fetchAndValidate(url);
    return res;
};
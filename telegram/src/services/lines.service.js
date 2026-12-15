import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getLines = async (page = 1, limit = 50, poetId, gender, era, country, poemId, topic, poemType, sea, quafia) => {
    const offset = (page - 1) * limit;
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
    const url = `${KATHER_ENDPOINTS.LINES.BASE}${buildQuery({ poetId, gender, era, country, poemId, topic, poemType, sea, quafia, limit, offset })}`;

    const res = await fetchAndValidate(url);
    return res;
};
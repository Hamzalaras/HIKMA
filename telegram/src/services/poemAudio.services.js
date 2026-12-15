import { ERROR_MESSAGES } from '../constants/errors.js';
import { KATHER_ENDPOINTS } from '../constants/https.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { NotFoundError } from '../utils/errors/Errors.js';
import { fetchAndValidate, resolveId } from '../utils/service.helpers.js';

export const getPoemAudio = async (poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {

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

    const poemRes = await fetchAndValidate(url);
    const poemData = poemRes.data;
    if (!poemData.poem.has_audio) {
        throw new NotFoundError(
            null,
            `القصيدة: ${poemData.poem.name} (${poemData.poem.id}#) لا تحتوي على إلقاء صوتي بعد 😕`
        );
    }
    url = KATHER_ENDPOINTS.POEMS.AUDIO(poemRes.data.poem.id);
    const poemAudioRes = await fetchAndValidate(url);
    return { poemAudioData: poemAudioRes.data, poemData };
};
import { SEARCH_COMMAND_URLS } from '../constants/commands/poetry.commands.js';
import { buildQuery } from '../utils/builders/meta.builders.js';
import { fetchAndValidate } from '../utils/service.helpers.js';


export const search = async (page, limit, gender, era, country, topic, poemType, sea, quafia, searchIn, query) => {
    const offset = (page - 1) * limit;

    const url = `${SEARCH_COMMAND_URLS[searchIn]}${buildQuery({ gender, era, country, topic, poemType, sea, quafia, q: query, offset })}`;

    const res = fetchAndValidate(url);
    return res;
};
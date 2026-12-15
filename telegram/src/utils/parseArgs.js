import {
    POET_COMMAND,
    POEM_COMMAND,
    POEMS_COMMAND,
    LINE_COMMAND,
    LINES_COMMAND,
    POEM_AUDIO_COMMAND,
    POEM_EXPLANATION_COMMAND,
} from '../constants/commands/poetry.commands.js';

const OPTION_KEY_MAP = {
    POET_ID: 'poetId',
    LINE_ID: 'lineId',
    POEM_ID: 'poemId',
    GENDER: 'gender',
    ERA: 'era',
    COUNTRY: 'country',
    TOPIC: 'topic',
    POEM_TYPE: 'poemType',
    SEA: 'sea',
    QUAFIA: 'quafia',
    EXPLANATION: 'hasExplanation',
    AUDIO: 'hasAudio',
};

const COMMANDS = [
    POET_COMMAND,
    POEM_COMMAND,
    POEMS_COMMAND,
    LINE_COMMAND,
    LINES_COMMAND,
    POEM_AUDIO_COMMAND,
    POEM_EXPLANATION_COMMAND,
];

const COMMAND_ALIASES = {
    [POET_COMMAND.NAME]: 'poetId',
    [POEM_COMMAND.NAME]: 'poemId',
    [LINE_COMMAND.NAME]: 'lineId',
};

const stripEmoji = (text) => text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').trim();


const NAME_TO_KEY = { ...COMMAND_ALIASES };
const CHOICES_BY_KEY = {};

for (const command of COMMANDS) {
    for (const [optionKey, option] of Object.entries(command.OPTIONS)) {
        const filterKey = OPTION_KEY_MAP[optionKey];
        if (!filterKey) continue;
        NAME_TO_KEY[option.NAME] = filterKey;
        if (option.CHOICES) CHOICES_BY_KEY[filterKey] = option.CHOICES;
    }
};

const resolveKey = (name) => {
    const trimmed = name.trim();
    if (NAME_TO_KEY[trimmed]) return NAME_TO_KEY[trimmed];

    let bestMatch = null;
    for (const knownName of Object.keys(NAME_TO_KEY)) {
        const known = knownName.trim();
        if (trimmed.length >= 2 && (trimmed.includes(known) || known.startsWith(trimmed))) {
            if (!bestMatch || known.length > bestMatch.length) bestMatch = known;
        }
    }
    return bestMatch ? NAME_TO_KEY[bestMatch] : null;
};

const YES_VALUES = ['نعم', 'true', '1', 'موجود'];
const NO_VALUES = ['لا', 'false', '0'];

const normalizeValue = (key, rawVal) => {
    const val = rawVal.trim();

    if (key === 'hasAudio' || key === 'hasExplanation') {
        if (YES_VALUES.includes(val)) return 'true';
        if (NO_VALUES.includes(val)) return 'false';
    }

    const choices = CHOICES_BY_KEY[key];
    if (choices) {
        for (const choice of choices) {
            const choiceName = stripEmoji(choice.name);
            if (val === choiceName || (val.length >= 3 && (val.includes(choiceName) || choiceName.includes(val)))) {
                return choice.value;
            }
        }
    }
    return val;
};

export const parseCommandArgs = (ctx, defaultKey = null) => {
    const rawText = (ctx.match || '').trim();
    if (!rawText) return {};

    if (!rawText.includes(':')) {
        return defaultKey ? { [defaultKey]: rawText } : {};
    }

    const filters = {};
    const regex = /([^\s:]+)\s*:\s*([^:]+?)(?=\s+[^\s:]+\s*:|$)/g;
    let match;

    while ((match = regex.exec(rawText)) !== null) {
        const mappedKey = resolveKey(match[1]);
        if (mappedKey) {
            filters[mappedKey] = normalizeValue(mappedKey, match[2]);
        }
    }

    return filters;
};
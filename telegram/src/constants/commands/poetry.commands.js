import { LINES_BASE, POEMS_BASE, POETS_BASE } from '../https.js';

export const BASIC_OPTIONS = {
    GENDER: {
        NAME: 'الجنس',
        DESCRIPTION: 'جنس الشاعر؛ ذكر أو أنثى ♂️♀️',
        CHOICES: [
            {
                name: 'ذكر ♂️',
                value: 'male',
            },
            {
                name: 'أنثى ♀️',
                value: 'female',
            },
        ],
    },
    ERA: {
        NAME: 'عصر',
        DESCRIPTION: 'اسم أو معرف العصر الذي عاش فيه الشاعر ⏳',
        AUTOCOMPLETE: true,
    },
    COUNTRY: {
        NAME: 'بلد',
        DESCRIPTION: 'اسم أو معرف البلد الذي ولد فيه الشاعر 🌍',
        AUTOCOMPLETE: true,
    },
};

export const POET_OPTIONS = {
    POET_ID: {
        NAME: 'معرف-الشاعر',
        DESCRIPTION: 'اسم أو معرف الشاعر 🪪',
        AUTOCOMPLETE: true,
    },
};

export const POET_COMMAND = {
    TG_NAME: 'poet',
    NAME: 'شاعر',
    DESCRIPTION: 'الحصول على معلومات شاعر 🪶',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
    },
};

export const POEM_OPTIONS = {
    POEM_ID: {
        NAME: 'معرف-القصيدة',
        DESCRIPTION: 'اسم أو معرف القصيدة 🔖',
        AUTOCOMPLETE:  true,
    },
    TOPIC: {
        NAME: 'الموضوع',
        DESCRIPTION: 'الموضوع أو الغرض الذي تتناوله القصيدة 🎭',
        AUTOCOMPLETE: true,
    },
    POEM_TYPE: {
        NAME: 'نوع-القصيدة',
        DESCRIPTION: 'النوع الشعري الذي تنتمي إليه القصيدة 📝',
        CHOICES: [
            {
                name: 'عمودية 🏛️',
                value: '1',
            },
            {
                name: 'نثرية 🍃',
                value: '2',
            },
            {
                name: 'تفعيلة 🎵',
                value: '3',
            },
            {
                name: 'مترجمة 🌐',
                value: '4',
            },
        ],
    },
    SEA: {
        NAME: 'البحر',
        DESCRIPTION: 'البحر العروضي الذي نظمت عليه القصيدة 🌊',
        AUTOCOMPLETE: true,
    },
    QUAFIA: {
        NAME: 'القافية',
        DESCRIPTION: 'القافية أو الروي الذي تنتهي به القصيدة 🎶',
        AUTOCOMPLETE: true,
    },
    EXPLANATION: {
        NAME: 'الشرح',
        DESCRIPTION: 'تصفية القصائد بناءً على توفر الشرح 📖',
        CHOICES: [
            {
                name: 'لديها شرح ✅',
                value: 'true',
            },
            {
                name: 'ليس لديها شرح ❌',
                value: 'false',
            },
        ],
    },
    AUDIO: {
        NAME: 'الإلقاء-الصوتي',
        DESCRIPTION: 'تصفية القصائد بناءً على توفر الإلقاء الصوتي 🎧',
        CHOICES: [
            {
                name: 'لديها إلقاء صوتي 🔊',
                value: 'true',
            },
            {
                name: 'ليس لديها صوتي 🔇',
                value: 'false',
            },
        ],
    },
};

export const POEM_COMMAND = {
    TG_NAME: 'poem',
    NAME: 'قصيدة',
    DESCRIPTION: 'الحصول على قصيدة شعرية 📜',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...POEM_OPTIONS,
    },
};

export const POEMS_COMMAND = {
    TG_NAME: 'poems',
    NAME: 'قصائد',
    DESCRIPTION: 'الحصول على مجموعة قصائد 📚',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...(({ POEM_ID, ...rest }) => rest)(POEM_OPTIONS),
    },
};

export const LINE_OPTIONS = {
    LINE_ID: {
        NAME: 'معرف-البيت',
        DESCRIPTION: 'اسم أو معرف البيت الشعري 🏷️',
        AUTOCOMPLETE: true,
    },
};

export const LINE_COMMAND = {
    TG_NAME: 'line',
    NAME: 'بيت',
    DESCRIPTION: 'الحصول على بيت شعري ✒️',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...POEM_OPTIONS,
        ...LINE_OPTIONS,
    },
};

export const LINES_COMMAND = {
    TG_NAME: 'lines',
    NAME: 'أبيات',
    DESCRIPTION: 'الحصول على مجموعة أبيات شعرية 📑',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...POEM_OPTIONS,
    },
};

export const POEM_AUDIO_COMMAND = {
    TG_NAME: 'audio',
    NAME: 'قصيدة-صوتية',
    DESCRIPTION: 'الحصول على قصيدة مصحوبة بملف صوتي 🎧',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...(({ AUDIO, ...rest }) => rest)(POEM_OPTIONS),
    },
};

export const POEM_EXPLANATION_COMMAND = {
    TG_NAME: 'explanation',
    NAME: 'شرح-قصيدة',
    DESCRIPTION: 'الحصول على شرح لقصيدة شعرية 📖',
    OPTIONS: {
        ...POET_OPTIONS,
        ...BASIC_OPTIONS,
        ...(({ EXPLANATION, ...rest }) => rest)(POEM_OPTIONS),
    },
};

export const SEARCH_COMMAND = {
    TG_NAME: 'search',
    NAME: 'بحث',
    DESCRIPTION: 'البحث عن شاعر أو قصائد أو أبيات شعرية 🔍',
    OPTIONS: {
        SEARCH_IN: {
            NAME: 'ابحث-في',
            DESCRIPTION: 'اختر القسم الذي تريد البحث فيه 📂',
            REQUIRED: true,
            CHOICES: [
                {
                    name: 'الشعراء 🪶',
                    value: 'poets',
                },
                {
                    name: 'القصائد 📚',
                    value: 'poems',
                },
                {
                    name: 'الأبيات 📑',
                    value: 'lines',
                },
            ],
        },
        QUERY: {
            NAME: 'كلمة-البحث',
            DESCRIPTION: 'النص أو الكلمة التي تريد البحث عنها ⌨️',
            REQUIRED: true,
        },
        ...BASIC_OPTIONS,
        ...(({ POEM_ID, EXPLANATION, AUDIO,  ...rest }) => rest)(POEM_OPTIONS),
    },
};

export const SEARCH_COMMAND_MAX_QUERY_LENGTH = {
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[0].value]: 120,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[1].value]: 500,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[2].value]: 700,
};

export const SEARCH_COMMAND_URLS = {
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[0].value]: POETS_BASE,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[1].value]: POEMS_BASE,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[2].value]: LINES_BASE,
};
 export const SEARCH_COMMAND_LIMITS = {
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[0].value]: 50,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[1].value]: 20,
    [SEARCH_COMMAND.OPTIONS.SEARCH_IN.CHOICES[2].value]: 50,
 };
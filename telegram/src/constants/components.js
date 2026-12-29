
export const POET_COMPONENTS_IDS = {
    POET_POEMS: {
        ID: 'poet_poems',
        LABEL: '📖 القصائد'
    },
    POET_LINES: {
        ID: 'poet_lines',
        LABEL: '📜 الأبيات',
    },
    POET_RANDOM: {
        ID: 'poet_random',
        LABEL: '🎲 شاعر آخر',
    },
};

export const POEM_COMPONENTS_IDS = {
    POEM_POET: {
        ID: 'poem_poet',
        LABEL: '🎭 الشاعر',
    }, 
    POEM_LINES: {
        ID: 'poem_lines',
        LABEL: '📜 الأبيات',
    },
    POEM_AUDIO: {
        ID: 'poem_audio',
        LABEL: '🎧 استماع',
    },
    POEM_EXPLANATION: {
        ID: 'poem_explanation',
        LABEL: '💡 الشرح',
    },
    POEM_RANDOM: {
        ID: 'poem_random',
        LABEL: '🎲 قصيدة أخرى',
    },
};

export const LINE_COMPONENTS_IDS = {
    LINE_POET: {
        ID: 'line_poet',
        LABEL: '🎭 الشاعر',
    },
    LINE_POEM: {
        ID: 'line_poem',
        LABEL: '📖 القصيدة',
    },
    LINE_RANDOM: {
        ID: 'random_line',
        LABEL: '🎲 بيت آخر',
    },
};

export const PAGE_COMPONENTS_IDS = {
    PAGE_PREV: {
        ID: 'page_prev',
        LABEL: 'السابق ➡️',
    },
    PAGE_NEXT: {
        ID: 'page_next',
        LABEL: 'التالي ⬅️',
    }
};

export const POEMS_COMPONENTS_IDS = {
    ID: 'poems_selector',
    PLACEHOLDER: '🖋️ انتقِ قصيدة من هذه الصفحة لمطالعة أبياتها...',
};

export const POEM_AUDIO_COMPONENTS_IDS = {
    POEM_AUDIO_POET: {
        ID: 'poem_audio_poet',
        LABEL: '🎭 الشاعر',
    },
    POEM_AUDIO_POEM: {
        ID: 'poem_audio_poem',
        LABEL: '📖 القصيدة',
    },
    POEM_AUDIO_LINES: {
        ID: 'poem_audio_lines',
        LABEL: '📜 الأبيات',
    },
    POEM_AUDIO_EXPLANATION: {
        ID: 'poem_audio_explanation',
        LABEL: '💡 الشرح',
    },
    POEM_AUDIO_RANDOM: {
        ID: 'poem_audio_random',
        LABEL: '🎲 إلقاء آخر',
    },
};

export const POEM_EXPLANATION_SELECTOR_IDS = {
    ID: 'poem_explanation_selector',
    PLACEHOLDER: '💡 اختر قسم الشرح الذي تود مطالعته...',
    OPTIONS: {
        GENERAL_IDEA: {
            VALUE: 'general_idea',
            LABEL: '💡 الفكرة العامة',
            DESCRIPTION: 'عرض الفكرة العامة للقصيدة',
            EMOJI: '💡',
        },
        THEMES: {
            VALUE: 'themes',
            LABEL: '📌 الموضوعات',
            DESCRIPTION: 'عرض الموضوعات الرئيسية للقصيدة',
            EMOJI: '📌',
        },
        STYLES: {
            VALUE: 'styles',
            LABEL: '🎨 الصور والأساليب',
            DESCRIPTION: 'عرض الصور البلاغية والأساليب الفنية',
            EMOJI: '🎨',
        },
        SUMMARY: {
            VALUE: 'summary',
            LABEL: '📝 الخلاصة',
            DESCRIPTION: 'عرض خلاصة نقاط الشرح',
            EMOJI: '📝',
        },
    },
};

export const POEM_EXPLANATION_COMPONENTS_IDS = {
    POEM_EXPLANATION_POET: {
        ID: 'poem_explanation_poet',
        LABEL: '🎭 الشاعر',
    },
    POEM_EXPLANATION_POEM: {
        ID: 'poem_explanation_poem',
        LABEL: '📖 القصيدة',
    },
    POEM_EXPLANATION_LINES: {
        ID: 'poem_explanation_lines',
        LABEL: '📜 الأبيات',
    },
    POEM_EXPLANATION_AUDIO: {
        ID: 'poem_explanation_audio',
        LABEL: '🎧 استماع',
    },
    POEM_EXPLANATION_RANDOM: {
        ID: 'poem_explanation_random',
        LABEL: '🎲 شرح آخر',
    },
};

export const HELP_SELECTOR_IDS = {
    ID: 'help_command_selector',
    PLACEHOLDER: '📚 اختر قسمًا أو أمرًا لاستعراض شرحه بالتفصيل...',
    OPTIONS: {
        OVERVIEW: {
            VALUE: 'overview',
            LABEL: '📜 نظرة عامة وطريقة البحث',
            DESCRIPTION: 'كيف تستخدم الفلاتر، وأزرار التنقل',
            EMOJI: '📜',
        },
        SEARCH: {
            VALUE: 'search',
            LABEL: '🔍 أمر /بحث',
            DESCRIPTION: 'البحث بالكلمات المفتاحية داخل الشعراء أو القصائد أو الأبيات',
            EMOJI: '🔍',
        },
        POET: {
            VALUE: 'poet',
            LABEL: '🎭 أمر /شاعر',
            DESCRIPTION: 'البحث عن شاعر وعرض بطاقته التعريفية',
            EMOJI: '🎭',
        },
        POEM: {
            VALUE: 'poem',
            LABEL: '📖 أمر /قصيدة',
            DESCRIPTION: 'عرض قصيدة كاملة مع تفاصيلها وروابطها',
            EMOJI: '📖',
        },
        POEMS: {
            VALUE: 'poems',
            LABEL: '📚 أمر /قصائد',
            DESCRIPTION: 'تصفح قائمة قصائد واختيار إحداها للمطالعة',
            EMOJI: '📚',
        },
        LINES: {
            VALUE: 'lines',
            LABEL: '📜 أمر /أبيات',
            DESCRIPTION: 'تصفح مجموعة أبيات مقسمة على صفحات',
            EMOJI: '📜',
        },
        LINE: {
            VALUE: 'line',
            LABEL: '🖋️ أمر /بيت',
            DESCRIPTION: 'استخراج بيت شعري واحد بتنسيق مستقل',
            EMOJI: '🖋️',
        },
        AUDIO: {
            VALUE: 'audio',
            LABEL: '🎧 أمر /قصيدة-صوتية',
            DESCRIPTION: 'الاستماع إلى الإلقاء الصوتي للقصائد',
            EMOJI: '🎧',
        },
        EXPLANATION: {
            VALUE: 'explanation',
            LABEL: '💡 أمر /شرح-قصيدة',
            DESCRIPTION: 'استعراض شرح القصيدة وأفكارها وأساليبها',
            EMOJI: '💡',
        },
    },
};
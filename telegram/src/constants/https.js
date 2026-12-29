// export const KATHER_BASE_URL = 'https://kather.onrender.com';
export const KATHER_BASE_URL = 'http://localhost:3001';
export const POETS_BASE = `${KATHER_BASE_URL}/poets`;
export const POEMS_BASE = `${KATHER_BASE_URL}/poems`;
export const LINES_BASE = `${KATHER_BASE_URL}/verses`;
export const CATALOG_BASE = `${KATHER_BASE_URL}/catalog`;

export const KATHER_ENDPOINTS = {
    POETS: {
        BASE: POETS_BASE,
        RANDOM: `${POETS_BASE}/random`,
        BY_ID: (id) => `${POETS_BASE}/${id}`,
        STATS: (id) => `${POETS_BASE}/${id}/stats`,
        POEMS: (id) => `${POETS_BASE}/${id}/poems`,
        LINES: (id) => `${POETS_BASE}/${id}/lines`,
    },
    POEMS: {
        BASE: POEMS_BASE,
        RANDOM: `${POEMS_BASE}/random`,
        BY_ID: (id) => `${POEMS_BASE}/${id}`,
        CONTEXT: (id) => `${POEMS_BASE}/${id}/context`,
        LINES: (id) => `${POEMS_BASE}/${id}/lines`,
        EXPLANATION: (id) => `${POEMS_BASE}/${id}/explanation`,
        AUDIO: (id) => `${POEMS_BASE}/${id}/audio`,
    },
    LINES: {
        BASE: LINES_BASE,
        RANDOM: `${LINES_BASE}/random`,
        BY_ID: (id) => `${LINES_BASE}/${id}`,
    },
    CATALOG: {
        BASE: CATALOG_BASE,
        ERAS: `${CATALOG_BASE}/eras`,
        COUNTRIES: `${CATALOG_BASE}/countries`,
        QAWAFI: `${CATALOG_BASE}/quawafi`,
        SEAS: `${CATALOG_BASE}/seas`,
        TOPICS: `${CATALOG_BASE}/topics`,
        POEMS_TYPES: `${CATALOG_BASE}/poemsTypes`,
    },
};

export const KATHER_STATUS = {
    SUCCESS: 'success',
};
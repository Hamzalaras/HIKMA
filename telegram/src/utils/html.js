import { UTIL_STRINGS } from '../constants/embeds.js';

export const escapeHtml = (text = '') =>
    String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

export const formatGender = (gender) => {
    if (!gender) return UTIL_STRINGS.UNKNOWN;
    return gender === 'male' ? 'ذكر' : 'أنثى';
};

export const formatDuration = (seconds) => {
    if (typeof seconds !== 'number' || Number.isNaN(seconds)) return UTIL_STRINGS.UNKNOWN;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(Math.floor(seconds % 60)).padStart(2, '0');
    return `${mins}:${secs}`;
};
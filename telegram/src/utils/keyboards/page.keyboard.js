import { PAGE_COMPONENTS_IDS } from '../../constants/components.js';

export const appendPageButtons = (keyboard, prefix, sessionId, currentPage, totalPages) => {
    if (totalPages <= 1) return keyboard;

    if (currentPage > 1) {
        keyboard.text(PAGE_COMPONENTS_IDS.PAGE_PREV.LABEL, `${prefix}:pg:${sessionId}:${currentPage - 1}`);
    }
    if (currentPage < totalPages) {
        keyboard.text(PAGE_COMPONENTS_IDS.PAGE_NEXT.LABEL, `${prefix}:pg:${sessionId}:${currentPage + 1}`);
    }

    return keyboard.row();
};
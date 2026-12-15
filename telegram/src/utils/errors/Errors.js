import { ERROR_MESSAGES } from '../../constants/errors.js';

export class KatherBotError extends Error {
    constructor(message, userFriendlyMessage, meta) {
        super(message || ERROR_MESSAGES.STANDARD.DEV);
        this.name = this.constructor.name;
        this.meta = meta;
        this.userFriendlyMessage = userFriendlyMessage || ERROR_MESSAGES.STANDARD.USER;
        Error.captureStackTrace?.(this, this.constructor);
    }
}

export class ApiFetchError extends KatherBotError {
    constructor(
        message = ERROR_MESSAGES.API_FETCH.DEV,
        userFriendlyMessage = ERROR_MESSAGES.API_FETCH.USER,
        meta,
    ) {
        super(message, userFriendlyMessage, meta);
    }
}

export class NotFoundError extends KatherBotError {
    constructor(
        message = ERROR_MESSAGES.NOT_FOUND.DEV,
        userFriendlyMessage = ERROR_MESSAGES.NOT_FOUND.USER,
    ) {
        super(message, userFriendlyMessage);
    }
}
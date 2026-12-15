import { ApiFetchError } from './errors/Errors.js';

export const fetchFunc = async (url, signal) => {
    const response = await fetch(url, { signal });

    const contentType = response?.headers?.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
        throw new ApiFetchError(
            null,
            null,
            { url, status: response.status }
        );
    };
    const data = await response.json();
    return data;
};
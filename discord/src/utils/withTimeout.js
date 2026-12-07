

export const withTimeout = async (fn, timeout, passedSignals) => {
    const controller = new AbortController ();

    const resolvedSignal = passedSignals ? 
                                AbortSignal.any([ controller.signal, ...passedSignals ]) :
                                controller.signal;

    const timeoutId = setTimeout(() => controller.abort(), timeout);
    try {
        return await fn(resolvedSignal);
    } finally {
        clearTimeout(timeoutId);
    }
};
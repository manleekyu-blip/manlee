export const triggerHaptic = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
        // Lightweight vibration for mobile interaction
        navigator.vibrate(10);
    }
};

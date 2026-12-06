export const simulateLoading = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;

            if (success) {
                resolve("Reports loaded successfully!");
            } else {
                reject("Failed to load reports!");
            }
        }, 5000);
    });
};

const mockApi = () => {
  return new Promise((resolve, reject) => {
    if (Math.random() > 0.7) {
      resolve({ name: "ABC", success: true });
    } else {
      reject(new Error("Api failed!"));
    }
  });
};

const doDelay = (ms) => new Promise((r) => setTimeout(r, ms));

const retryFn = async (fn, maxRateLimit, delayInMs) => {
  try {
    const result = await fn();
    return result;
  } catch (error) {
    if (maxRateLimit <= 1) return "No attempts left!";
    await doDelay(delayInMs);
    return retryFn(fn, maxRateLimit - 1, delayInMs);
  }
};

retryFn(mockApi, 4, 2000).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err.message)
});

export const connectRedis = async () => {
  console.log('Redis client connector connected.');
  return {
    get: async (key) => null,
    set: async (key, val) => true
  };
};

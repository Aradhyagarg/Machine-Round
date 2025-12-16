import mockHotelsData from "../data/mockData";

export const fetchHotels = () => {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 1000) + 2000;

    setTimeout(() => {
      try {
        resolve(mockHotelsData);
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
};

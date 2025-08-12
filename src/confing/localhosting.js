export const removeFromlocal = (key, value) => {
  localStorage.removeItem({ key: value });
};
export const addToLocal = (key, value) => {
  localStorage.setItem(key, value);
};

export const getItemsFromLocalStorage = (key) => {
  return localStorage.getItem(key);
};

export const removeAllitemsFromLocalStorage = () => {
  localStorage.clear();
};

//return JSON.stringify(localStorage);
//JSON.parse(...).

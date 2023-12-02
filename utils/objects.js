export const isObjectEmpty = (object) => !Object.keys(object).length;

export const isObjectsEqual = (object1, object2) => JSON.stringify(object1) === JSON.stringify(object2);

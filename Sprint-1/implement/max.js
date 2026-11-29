function findMax(elements) {
  if (!Array.isArray(list)) {
    return -Infinity; // checks if the input is an array
  }

  const numList = elements.filter(Number.isFinite); // retain only valid and finite numbers

  return Math.max(...numList); //should return the largest number or -Infinity if empty
}

module.exports = findMax;

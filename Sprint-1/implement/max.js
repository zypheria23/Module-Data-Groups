function findMax(elements) {
  if (!Array.isArray(list)) {
    return -Infinity; // checks if the input is an array
  }

  let largest = -Infinity; // -Infinity will allow initializing a variable with the lowest possible number value in JS, including negative and decimal numbers

  for (let i = 0; i < elements.length; i++) {
    if (Number.isFinite(elements[i])); // retain only valid and finite numbers
    {
      return (largest = Math.max(largest, elements[i])); //should return the largest number from the elements array
    }
  }

  return largest;
}

module.exports = findMax;

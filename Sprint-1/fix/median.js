// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // checks if the input is an array is not empty first
  if (!Array.isArray(list)) {
    return null;
  }

  // checks if all array elements are valid numbers or strings
  // const isNumeric = list.every(Number.isFinite);
  // const isString = list.every((item) => typeof item === "string");
  if (
    !list.every((item) => Number.isFinite(item) || typeof item === "string")
  ) {
    return undefined;
  }

  const newList = list.slice();
  const middleIndex = Math.floor(newList.length / 2);

  // for purely numeric arrays
  if (newList.every(Number.isFinite)) {
    newList.sort((a, b) => a - b); // sort the array first in ascending order (from small to highest)

    if (newList.length % 2 === 0) {
      return (newList[middleIndex - 1] + newList[middleIndex]) / 2;
    }

    return newList[middleIndex];
  }

  // For string or mixed arrays
  newList.sort();
  return newList[middleIndex];
}

module.exports = calculateMedian;

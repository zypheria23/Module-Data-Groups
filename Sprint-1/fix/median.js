// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // checks if the array is empty first
  if (!Array.isArray(list) || list.length === 0) {
    return undefined;
  }

  // checks data type of array elements
  const isNumeric = list.every(Number.isFinite);
  const isString = list.every((item) => typeof item === "string");

  const newList = list.slice();

  // for numeric arrays
  if (isNumeric) {
    newList.sort((a, b) => a - b); // sort the array first in ascending order (from small to highest)

    const middleIndex = Math.floor(newList.length / 2);

    if (newList.length % 2 === 0) {
      const leftMiddle = newList[middleIndex - 1];
      const rightMiddle = newList[middleIndex];
      return (leftMiddle + rightMiddle) / 2;
    } else {
      return newList[middleIndex];
    }
  }

  // For non-numeric or string arrays
  else if (isString) {
    newList.sort();

    return newList[middleIndex];
  }

  // For invalid or mixed data types
  else {
    return undefined;
  }
}

module.exports = calculateMedian;

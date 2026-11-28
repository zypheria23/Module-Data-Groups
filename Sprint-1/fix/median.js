// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (list.length === 0) {
    // checks if the array is empty first
    return undefined;
  }

  const newList = list.slice().sort((a, b) => a - b); // sort the array first in ascending order (from small to highest)

  // for numeric arrays

  const middleIndex = Math.floor(newList.length / 2);
  if (newList.length % 2 === 0) {
    const leftMiddle = newList[middleIndex - 1];
    const rightMiddle = newList[middleIndex];
    return (leftMiddle + rightMiddle) / 2;
  } else {
    return newList[middleIndex];
  }

  // non-numeric arrays
}

module.exports = calculateMedian;

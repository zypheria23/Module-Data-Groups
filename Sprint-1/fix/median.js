// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory
//    A: npm test results showed that the current code to calculate the median of the 'list' array only passed 6 out of the 24 test scenarios constructed in the file median.test.js.
//    There is a need to revise the code to ensure that the function correctly calculates the median by passing all 24 test scenarios.

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // checks if the input is a valid array and is not empty
  if (!Array.isArray(list)) {
    return null;
  }

  // retain only array elements that are numbers
  const isNumeric = list.filter((item) => typeof item === "number");
  if (isNumeric.length === 0) {
    return null;
  }

  // declare a new variable that will sort the array in ascending order (from small to highest)
  const sortedNums = [...isNumeric].sort((a, b) => a - b);

  // declare a new variable that will compute for the midway item or value of the array
  const middleIndex = Math.floor(sortedNums.length / 2);

  // for odd numbered arrays, simply compute for the middleIndex to get the median
  if (sortedNums.length % 2 !== 0) {
    return sortedNums[middleIndex];
  }

  // for even numbered arrays, obtain the average of the 2 middle numbers to get the median
  else {
    return (sortedNums[middleIndex - 1] + sortedNums[middleIndex]) / 2;
  }
}

module.exports = calculateMedian;

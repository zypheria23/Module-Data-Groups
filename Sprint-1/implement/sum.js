function sum(elements) {
  return elements
    .filter((n) => typeof n === "number") // creates a new array containing only the numeric values of the array
    .reduce((acc, n) => acc + n, 0); // acc+n adds the current element to the running total, reduce function reduces the array into a single result
}

module.exports = sum;

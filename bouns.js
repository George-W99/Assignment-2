const arr = [2, 3, 4, 7, 11];
let k = 5;

const findKthPositive = (arr, k) => {
  const missingNums = [];
  let arrIndex = 0;
  for (let i = 1; i < 10000; i++) {
    if ((arrIndex < arr.length) && (i === arr[arrIndex])) {
      arrIndex++;
    } else {
      missingNums.push(i);
      if (missingNums.length === k) {
        break;
      }
    }
  }

  return missingNums[missingNums.length - 1];
};

console.log(findKthPositive(arr, k));

function analyzeArray(myArr) {
  let sortedArr = sortArray(myArr); 
  let myAvg = getArrayAverage(sortedArr); 
  let myMin = getArrayMin(sortedArr);
  let myMax = getArrayMax(sortedArr); 
  let myLength = sortedArr.length; 
  return {
    average: myAvg, 
    min: myMin, 
    max: myMax, 
    length: myLength
  }; 
}

function sortArray(myArr) {
  let numArr = myArr.filter(item => Number.isFinite(item));
  numArr.sort((a, b) => a - b);
  return numArr; 
}

function getArrayAverage(myArr) {
  if (myArr.length === 0) {
    return; 
  }
  else {
    let sum = 0;
    myArr.forEach((num) => sum += num);
    return sum / myArr.length;
  }
}

function getArrayMin(myArr) {
  if (myArr.length === 0) {
    return;
  }
  else {
    return myArr.at(0);
  }
}

function getArrayMax(myArr) {
  if (myArr.length === 0) {
    return;
  }
  else {
    return myArr.at(-1);
  }
}

export { analyzeArray }; 
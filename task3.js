// 1

function avrArray(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum / array.length;
}


// 2

function reverseArray(nums) {
    const strNums = nums + '';
    const array = [];
    for (let i = strNums.length - 1; i >= 0; i--) {
        array.push(parseInt(strNums[i]));
    }
    return array;
}


// 3

function uniqueMembers(a, b) {
    const array = [];
    for (let i = 0; i < a.length; i++) {
        if (!b.includes(a[i])) {
            array.push(a[i]);
        }
    }
    return array;
}


// 4

function secondMax(array) {
    maxNumber = array[0];
    secondMaxNumber = array[0];
    for (let i = 0; i < array.length; i++) {
        if (array[i] > maxNumber) {
            secondMaxNumber = maxNumber;
            maxNumber = array[i];
        } else if (array[i] > secondMaxNumber && array[i] != maxNumber) {
            secondMaxNumber = array[i];
        }
    }
    return secondMaxNumber;

}


// 5

function onlyPalindrome(array) {
    const newArray = [];
    for (let i = 0; i < array.length; i++) {
        if (array[i] === array[i].split('').reverse().join('')) {
            newArray.push(array[i]);
        }
    }
    return newArray;
}


// 6

function trend(array) {
    let maxCount = 0;
    let trendy = array[0];
    for (let i = 0; i < array.length; i++) {
        let cuurentCount = 1;
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] === array[j]) {
                cuurentCount++;
            }
        }
        if (cuurentCount > maxCount) {
            maxCount = cuurentCount;
            trendy = array[i];
        }
        
    }
    return trendy;
}






/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    let sixInstances = /(IV|IX|XL|XC|CD|CM)/g
    const negativeNumberIndices = [...s.matchAll(sixInstances)].map(arr => arr.index)
    let romanToInteger = {
        'I': 1, 
        'V': 5, 
        'X': 10, 
        'L': 50,
        'C': 100, 
        'D': 500, 
        'M': 1000
    }
    
    let result = [...s].map(char => romanToInteger[char])
    for(let index of negativeNumberIndices) {
        result[index] = -1*result[index] + result[index + 1]
        result[index + 1] = 0
    }
    return result.reduce((acc, curr) => acc + curr, 0)

};
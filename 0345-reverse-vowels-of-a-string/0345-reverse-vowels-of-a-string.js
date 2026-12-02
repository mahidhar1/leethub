/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) {
    let vowelRegex = /[aeiou]/i
    let vowelIndices = []
    let arr = [...s]
    for(let i=0; i < arr.length; i++) {
        if(vowelRegex.test(arr[i])){
            vowelIndices.push(i)
        }
    }
    let n = vowelIndices.length
    for(let i=0; i < n/2; i++){
        let left = vowelIndices[i]
        let right = vowelIndices[n-1-i]
        let temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp
    }
    return arr.join("")
   
    
};
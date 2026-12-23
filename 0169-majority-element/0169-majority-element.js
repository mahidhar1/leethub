/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let count = 0
    let result = 0
    for(let num of nums) {
        if(count === 0) {
            result = num
        }

        if(result === num) {
            count++
        } else {
            count --
        }
    }
    return result
    
};
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let numSet = new Set(nums)
    let longest = 0
    for(let num of numSet) {
        if( !numSet.has(num - 1)) {
            length = 1
            while( numSet.has(num + length)){
                length++
            }
            longest = Math.max(length, longest)
        }
    }
    return longest
    
};
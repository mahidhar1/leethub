/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let res = {}
    for(let i = 0; i < jewels.length; i++) {
        res[jewels[i]] = 0
    }
    for(let i = 0; i < stones.length; i++) {
        let curr = stones[i]
        if(curr in res) {
            res[curr]++
        }
    }
    return Object.values(res).reduce((acc, curr) => acc + curr, 0)
    
};
/**
 * @param {number} a
 * @param {number[]} b
 * @return {number}
 */
const mod = 1337
function fastExpo(base, expo) {
    let n = expo
    base %= mod
    let ans = 1
    while(n > 0) {
        if(n % 2 !== 0) {
            ans = (ans * base) % mod
        }
        base = (base * base) % mod
        n = Math.floor(n / 2)
    }
    return ans
}

var superPow = function(a, b) {
    let result = 1
    for(let i=0; i < b.length; i++) {
        result = fastExpo(result, 10) * fastExpo(a, b[i]) % mod
    }
    return result

    
};
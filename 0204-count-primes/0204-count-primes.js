/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function(n) {
    if (!Number.isInteger(n)) {
        throw new TypeError('The limit must be an integer');
    }
    if (n <= 2) {
        return 0;
    }

    let multiples = new Array(n).fill(true);
    multiples[0] = false;
    multiples[1] = false;
    for(let i=2; i < n/2; i++) {
        if(multiples[i]) {
            for(j=2*i; j <= n; j+=i){
                multiples[j] = false
            }
        }
    }
    let count = 0
    for(let i=0; i < multiples.length; i++) {
        if(multiples[i]) count++
    }
    return count;
};
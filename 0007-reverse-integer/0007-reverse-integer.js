/**
 * @param {number} x
 * @return {number}
 */
var reverse = function(x) {
    let n = Math.abs(x)
    let result = 0
    const MAX_INT32 = Math.pow(2, 31) - 1;  // 
    const MIN_INT32 = -1*Math.pow(2, 31)
    while(n > 0) {
       
        if(result >= Math.floor(MIN_INT32/10) && result <= Math.floor(MAX_INT32/10)) {
            result = 10*result + (n % 10)
            n = Math.floor(n /10)
        } else {
            return 0
        }
        
    }

    

    return x > 0 ? result: -1*result
    
};
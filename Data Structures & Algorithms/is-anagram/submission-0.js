class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const val1= s.split('').sort().join('')
        const val2 = t.split('').sort().join('')
        if(val1===val2){
            return true
        }
        else return false
    }
}

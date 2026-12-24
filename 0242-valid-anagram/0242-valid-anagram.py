class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        return Counter(s) == Counter(t)
        # return sorted(s) == sorted(t)
        # temp = {}
        # for (a, b) in zip(s, t): 
        #     temp[a] = temp.get(a,0) + 1
        #     temp[b] = temp.get(b, 0) - 1
        # return all(i == 0 for i in temp.values())
        
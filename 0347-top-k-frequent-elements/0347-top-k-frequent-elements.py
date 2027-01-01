class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        count = {}
        for num in nums: 
            count[num] = 1 + count.get(num, 0)
        freq = [[] for i in range(len(nums) + 1)]
        for n, c in count.items(): 
            freq[c].append(n)
        res = []
        for i in range(len(freq) - 1, 0, -1):
            if len(freq[i]) > 0:
                for el in freq[i]:
                    res.append(el)
                    if len(res) == k:
                        return res

        
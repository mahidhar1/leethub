class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_p, best = float('inf'), 0
        for price in prices: 
            min_p = min(price, min_p)
            best = max(price - min_p, best)
        return best
        
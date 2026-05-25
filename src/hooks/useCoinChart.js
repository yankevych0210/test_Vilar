import { useQuery } from '@tanstack/react-query';

export const useCoinChart = (coinId) => {
    return useQuery({
        queryKey: ['coinChart', coinId],
        queryFn: async () => {
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            
            return data.prices.map(([timestamp, price]) => {
                const date = new Date(timestamp);
                return {
                    timestamp,
                    date: date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                    price: price
                };
            });
        },
        refetchInterval: 15000,
        retry: 1,
    });
};

import { useQuery, keepPreviousData } from '@tanstack/react-query';

export const useCoins = (page = 1, perPage = 50) => {
    return useQuery({
        queryKey: ['coins', page, perPage],
        queryFn: async () => {
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=${perPage}&page=${page}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        },
        placeholderData: keepPreviousData,
        retry: 1,
    });
};

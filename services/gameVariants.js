export const gameVarinats = [
    {
        path: "nasdaq-price",
        name: "NASDAQ",
        key: "nasdaqStocks",
        variants: ["easy", "difficult"],
        good_name: "NASDAQ Price Guessing Game",
        subtitle: "Guess which NASDAQ stock is worth more!",
    },
    {
        path: "indian-stocks",
        name: "NSE",
        key: "indianStocks",
        variants: ["nifty50", "indian-brands"],
        good_name: "Indian Stock Price Guessing Game",
        subtitle: "Guess which Indian stock is worth more!",
    },
    // {
    //     path: "employees",
    //     name: "Employees",
    //     key: "employees",
    //     variants: ["easy", "difficult"],

    // },
];

export const variantLabels = {
    easy: "Easy",
    difficult: "Difficult",
    nifty50: "Nifty 50",
    "indian-brands": "Everyday brands",
};

export const MODE_COOKIE = "battlecompare-mode";

export function rememberedMode(value) {
    for (const game of gameVarinats) {
        const variant = game.variants.find((v) => value === `${game.path}/${v}`);
        if (variant) return { gamePath: game.path, variant };
    }
    return { gamePath: "nasdaq-price", variant: "easy" };
}
import { gameVarinats } from "../services/gameVariants";
export const getPageTitle = (pathname) => {
    const startWithGame = pathname.startsWith("/game/");
    const startWithLeaderboard = pathname.startsWith("/leaderboard/");
    if (startWithGame) {
        const pathParams = pathname.split('/');
        // console.log(pathParams);
        const game = gameVarinats.find(g => g.path === pathParams[2]);
        return game ? `${game.name} - ${pathParams[3]}` : "Game";
    } else if (startWithLeaderboard) {
        return "Leaderboard";
    } else {
        switch (pathname) {
            case "/":
                return "Battle-Compare";
            case "/duel":
                return "Stock Duel";
            case "/login":
                return "Login";
            case "/signup":
                return "Sign Up";
            case "/signout":
                return "Sign Out";
            case "/profile":
                return "Profile";
            case "/settings":
                return "Settings";
            case "/privacy":
                return "Privacy Policy";
            case "/terms":
                return "Terms & Conditions";
            case "/blog":
                return "Blog";
            case "/word-game/guess-what":
                return "Word Game";
            default:
                return "404 Not Found";
        }
    }
    
}
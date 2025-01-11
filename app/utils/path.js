
export const getPageTitle = (pathname) => {
    const startWithGame = pathname.startsWith("/game/");
    const startWithLeaderboard = pathname.startsWith("/leaderboard/");
    if (startWithGame) {
        return "Game";
    } else if (startWithLeaderboard) {
        return "Leaderboard";
    } else {
        switch (pathname) {
            case "/":
                return "BattleCompare";
            case "/login":
                return "Login";
            case "/signout":
                return "Sign Out";
            case "/profile":
                return "Profile";
            case "/settings":
                return "Settings";
            default:
                return "404 Not Found";
        }
    }
    
}
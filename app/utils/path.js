
export const getPageTitle = (pathname) => {
    const startWithGame = pathname.startsWith("/game/");
    const startWithLeaderboard = pathname.startsWith("/leaderboard/");
    if (startWithGame) {
        const pathParams = pathname.split('/');
        return "NASDAQ" + (pathParams[3] ? ` - ${pathParams[3]}` : '').toUpperCase();
    } else if (startWithLeaderboard) {
        return "Leaderboard";
    } else {
        switch (pathname) {
            case "/":
                return "BattleCompare";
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
            default:
                return "404 Not Found";
        }
    }
    
}
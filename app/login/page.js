import Login from "../ui/Login";
export async function generateMetadata({ params }) { 
    return {
        title: "Login | BattleCompare",
        robots: "noindex, nofollow",
    };
}
export default async function Page() { 
    return <Login />;
}
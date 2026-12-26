import Login from "../ui/Login";
export async function generateMetadata({ params }) { 
    return {
        title: "Login | ShareOff",
        robots: "noindex, nofollow",
    };
}
export default async function Page() { 
    return <Login />;
}
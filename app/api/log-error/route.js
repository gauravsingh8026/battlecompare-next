export async function POST(req) { 
    try {
        const { message } = req.body;
        console.error("Client error:", message);
        return Response.json({ message: "Error logged" });
    } catch (error) {
        console.error("Error logging client error:", error);
        return Response.json({ error: "Failed to log client error" }, { status: 500 });
    }
}
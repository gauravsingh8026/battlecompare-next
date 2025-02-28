import { getshuffledNifty50 } from "@/app/utils/utility";

export async function GET() { 
    const nifty50 = getshuffledNifty50();
    return Response.json(nifty50);
}
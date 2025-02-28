import { getshuffledBrands } from "@/app/utils/utility";

export async function GET() { 
    const brands = getshuffledBrands();
    return Response.json(brands);
}
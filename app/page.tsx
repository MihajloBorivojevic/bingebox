import HomeClient from "@/components/HomeClient";
import { getCatalog } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const catalog = await getCatalog();
  return <HomeClient {...catalog} />;
}

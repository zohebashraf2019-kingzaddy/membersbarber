import { Button } from "@/components/Button";
import { PageHead } from "@/components/PageHead";

export const metadata = { title: "Page not found | Members Only Hair Studio" };

export default function NotFound() {
  return <PageHead lines={["Wrong", "chair."]}><p className="text-xl leading-relaxed">This page doesn&rsquo;t exist or has moved.</p><div className="mt-8 flex flex-wrap gap-3"><Button href="/">Go to the Homepage</Button><Button href="/artists" variant="line">Meet the Artists</Button></div></PageHead>;
}

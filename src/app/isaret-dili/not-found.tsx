import Link from "next/link";
import { ServiceGrid } from "@/components/isaret/blocks";

export default function NotFound() {
  return (
    <section className="ids-section">
      <div className="ids-wrap">
        <h1>Aradığınız sayfa bulunamadı</h1>
        <p className="ids-sub">
          <Link href="/">Ana sayfaya</Link> dönebilir ya da aşağıdaki hizmetlerden birini seçebilirsiniz.
        </p>
        <ServiceGrid compact />
      </div>
    </section>
  );
}

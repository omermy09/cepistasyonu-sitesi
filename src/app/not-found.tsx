import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <main id="icerik" className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Logo size="lg" showName={false} />
      <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.02em]">Sayfa bulunamadı</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir. Vitrinden devam
        edebilirsiniz.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-brand">
          Ana Sayfa
        </Link>
        <Link href="/telefonlar" className="btn-ghost">
          Telefonlar
        </Link>
      </div>
    </main>
  );
}

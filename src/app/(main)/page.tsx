import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { clinicFacts } from "@/lib/clinicFacts";

// The practice is permanently closed. src/proxy.ts sends every other page here.
// The full former site is in git history on `main` before this change.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function ClosedPage() {
  const { email } = clinicFacts.contact;
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-16 text-center" style={{ background: "#101a25", color: "hsl(210, 40%, 89%)" }}>
      <div className="w-full max-w-lg">
        <Image src="/logo-main.png" alt="Colorado Springs Health Collective" width={140} height={140} priority className="mx-auto mb-8 h-auto" />
        <h1 className="mb-5 text-3xl font-semibold text-white">Colorado Springs Health Collective has closed</h1>
        <p className="mb-5 text-lg leading-relaxed">
          We are no longer seeing patients. Thank you for trusting us with your care.
        </p>
        <p className="text-lg leading-relaxed">
          For medical records or billing questions, email{" "}
          <a href={`mailto:${email}`} className="break-words underline" style={{ color: "hsl(177, 70%, 65%)" }}>{email}</a>.
        </p>
        <p className="mt-10 text-sm">In an emergency, call 911.</p>
        <p className="mt-6 flex justify-center gap-6 text-sm">
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>
          <Link href="/hipaa-notice" className="underline">HIPAA Notice</Link>
        </p>
      </div>
    </div>
  );
}

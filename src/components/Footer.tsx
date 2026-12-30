import Link from "next/link";
import { Mail } from "lucide-react";
import { EN_UI, LANGUAGE_NAMES, LOCALES, type UiStrings } from "@/lib/i18n";

export function Footer({ viewer }: { viewer?: UiStrings }) {
  return (
    <footer className="container mx-auto p-4 text-center text-sm text-muted-foreground pb-6">
      <div className="mt-2 mb-4 flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <span>Have suggestions? Contact: </span>
          <a href="mailto:mail@quanlai.li" className="text-primary hover:underline">mail@quanlai.li</a>
        </div>
        <span className="text-muted-foreground">|</span>
        <Link href="/articles" className="text-primary hover:underline">Articles</Link>
        <span className="text-muted-foreground">|</span>
        <Link href="/about" className="text-primary hover:underline">About</Link>
        <span className="text-muted-foreground">|</span>
        <Link href="/contact" className="text-primary hover:underline">Contact</Link>
        <span className="text-muted-foreground">|</span>
        <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
      </div>

      <nav aria-label="Languages" className="mb-4 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" hrefLang="en" className="text-primary hover:underline">{LANGUAGE_NAMES.en}</Link>
        {LOCALES.map((l) => (
          <a key={l} href={`/${l}`} hrefLang={l} className="text-primary hover:underline">
            {LANGUAGE_NAMES[l]}
          </a>
        ))}
      </nav>

      <div className="mb-6">
        {viewer && (
          <a href="#timeline-upload" className="mb-6 inline-block text-primary underline">
            {viewer.uploadAria}
          </a>
        )}
        <div className="text-center mb-3 font-medium">Other projects:</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto text-left">
          <div className="border rounded-lg p-4 bg-card hover:shadow-md transition-shadow">
            <a
              href="https://chatslide.ai"
              target="_blank"
              rel="noopener"
              className="text-primary hover:underline font-medium"
            >
              ChatSlide
            </a>
            <p className="text-xs mt-1">{(viewer ?? EN_UI).makeSlides}</p>
          </div>
          <div className="border rounded-lg p-4 bg-card hover:shadow-md transition-shadow">
            <a
              href="https://quanl.ai"
              target="_blank"
              rel="noopener"
              className="text-primary hover:underline font-medium"
            >
              Quanlai Li
            </a>
            <p className="text-xs mt-1">AI entrepreneur and GEO expert</p>
          </div>
        </div>
      </div>

      <div className="font-medium">
        Built with ❤️ from San Francisco
      </div>
    </footer>
  );
}

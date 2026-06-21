
import Link from "next/link";
import gsap from "gsap";

const footerLinks = [
  { name: "الرئيسية", href: "/" },
  { name: "منتجاتنا", href: "#products" },
  { name: "اتصل بنا", href: "https://www.instagram.com/ghareeb.brand1/" , target:"_blank" },
];

export default function Footer() {


  return (
    <footer
      className="border-t border-border/40 bg-gradient-to-b from-background via-background/95 to-muted/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
    >
      <div
        className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-col items-center justify-between gap-4 text-sm"
      >
        <Link
          href="/"
          className="text-xl font-black tracking-tight hover:opacity-80 transition-opacity"
        >
          <span className="bg-gradient-to-l from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
            غريب
          </span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              target={ link?.target}
              href={link.href}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:underline underline-offset-2"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <p className="text-muted-foreground/70 text-xs whitespace-nowrap">
          &copy; {new Date().getFullYear()} غريب. جميع الحقوق محفوظة.
        </p>
        <Link href="https://www.instagram.com/mohammedayoub.27/" className="text-[5px] text-gray-500">
          
        <p className="text-[11px]">
          تم التطوير بواسطة @mohammedayoub.27 
        </p>
        </Link>
      </div>
    </footer>
  );
}

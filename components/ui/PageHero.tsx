import Link from "next/link";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  return (
    <section
      className={`relative border-b border-[#1e3a63] px-4 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44 lg:px-12 ${
        backgroundImage ? "bg-cover bg-center" : "blueprint-grid"
      }`}
      style={
        backgroundImage
          ? { backgroundImage: `linear-gradient(rgba(7,20,38,0.85), rgba(7,20,38,0.9)), url(${backgroundImage})` }
          : undefined
      }
    >
      <div className="container-custom">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-400">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2 text-[#7db4ff]">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-gray-400">{subtitle}</p>}
      </div>
    </section>
  );
}

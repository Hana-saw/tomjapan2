interface SectionTitleProps {
  en: string;
  ja: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionTitle({ en, ja, center = false, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      <p
        className={`text-xs tracking-[0.35em] uppercase mb-3 font-sans ${
          light ? "text-forest-300" : "text-forest-500"
        }`}
      >
        {en}
      </p>
      <h2
        className={`text-4xl md:text-5xl leading-tight font-jp ${
          light ? "text-cream" : "text-forest-900"
        }`}
        style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 300 }}
      >
        {ja}
      </h2>
      <div className={`mt-4 ${center ? "mx-auto" : ""} organic-divider`} />
    </div>
  );
}

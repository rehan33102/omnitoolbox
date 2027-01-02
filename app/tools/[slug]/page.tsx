import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TOOLS, getToolBySlug } from "@/lib/tools-registry";
import { buildMetadata, softwareAppJsonLd, breadcrumbJsonLd, faqJsonLd, serverSiteUrl } from "@/lib/seo";
import { TOOL_SEO_CONTENT } from "@/lib/tool-seo-content";
import ToolSeoSection from "@/components/seo/ToolSeoSection";
import JsonLd from "@/components/seo/JsonLd";
import TrackUsage from "@/components/analytics/TrackUsage";
import Badge from "@/components/ui/Badge";
import { getListings } from "@/lib/get-directory";

/**
 * Every tool gets its own clean slug URL: /tools/<slug>
 * (e.g. /tools/background-studio). Tool cards link here.
 * Old hub pages (/media-tools, /pdf-tools, /social-tools, /calculators)
 * keep working as category overviews.
 *
 * dynamicParams = false: only registry slugs are valid — unknown slugs get a
 * proper router-level 404 instead of a soft-404 (200 with not-found UI),
 * which notFound() was producing on this route in production.
 */
export const dynamicParams = false;

const TOOL_COMPONENTS: Record<string, React.ComponentType<any>> = {
  "ai-prompt-studio": dynamic(() => import("@/components/prompt-studio/PromptBuilder")),
  "image-converter": dynamic(() => import("@/components/media/ImageConverter")),
  "image-compressor": dynamic(() => import("@/components/media/ImageCompressor")),
  "svg-cleaner": dynamic(() => import("@/components/media/SvgCleaner")),
  "background-studio": dynamic(() => import("@/components/media/BackgroundStudio")),
  "watermark-remover": dynamic(() => import("@/components/media/WatermarkRemover")),
  "fancy-text": dynamic(() => import("@/components/social/FancyTextStylator")),
  "bio-generator": dynamic(() => import("@/components/social/BioGenerator")),
  "hashtag-finder": dynamic(() => import("@/components/social/HashtagFinder")),
  "ai-directory": dynamic(() => import("@/components/directory/DirectoryExplorer")),
  "ai-voiceover": dynamic(() => import("@/components/voice/VoiceCloner")),
  "pdf-merge": dynamic(() => import("@/components/pdf/PdfMerger")),
  "pdf-split": dynamic(() => import("@/components/pdf/PdfSplitter")),
  "images-to-pdf": dynamic(() => import("@/components/pdf/ImagesToPdf")),
  "qr-generator": dynamic(() => import("@/components/web/QrGenerator")),
  "password-generator": dynamic(() => import("@/components/web/PasswordGenerator")),
  "currency-converter": dynamic(() => import("@/components/calc/CurrencyConverter")),
  "unit-converter": dynamic(() => import("@/components/calc/UnitConverter")),
  "bmi-calorie-calculator": dynamic(() => import("@/components/calc/BmiCalculator")),
  "age-calculator": dynamic(() => import("@/components/calc/AgeCalculator")),
  "ebook-maker": dynamic(() => import("@/components/ebook/EbookMaker")),
  "json-formatter": dynamic(() => import("@/components/web/JsonFormatter")),
  "csv-to-json": dynamic(() => import("@/components/web/CsvToJson")),
  "video-shorts-studio": dynamic(() => import("@/components/media/VideoShortsStudio")),
  "text-diff-checker": dynamic(() => import("@/components/web/TextDiffChecker")),
  "word-counter": dynamic(() => import("@/components/web/WordCounter")),
  "regex-tester": dynamic(() => import("@/components/web/RegexTester")),
  "unix-timestamp-converter": dynamic(() => import("@/components/web/TimestampConverter")),
  "youtube-money-calculator": dynamic(() => import("@/components/calc/YoutubeMoneyCalculator")),
};

export async function generateStaticParams() {
  return TOOLS.filter((t) => t.enabled).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};
  // Canonical consolidation: the AI Voice Studio card links to /ai-voiceover
  // (its registry href), not /tools/ai-voiceover — so that URL is canonical.
  const canonicalPath = tool.slug === "ai-voiceover" ? "/ai-voiceover" : `/tools/${tool.slug}`;
  const seo = TOOL_SEO_CONTENT[tool.slug];
  return await buildMetadata({
    title: seo?.seoTitle ?? `${tool.title} — ${tool.tagline}`,
    description: seo?.seoDescription ?? tool.description,
    path: canonicalPath,
    keywords: tool.keywords.slice(0, 12),
    image: tool.image,
  });
}

export default async function ToolPage({ params }: { params: { slug: string } }) {
  const tool = getToolBySlug(params.slug);
  if (!tool || !tool.enabled) notFound();

  const seoContent = TOOL_SEO_CONTENT[tool.slug];
  const ToolComponent = TOOL_COMPONENTS[tool.slug];
  if (!ToolComponent) notFound();

  // Same canonical rule as generateMetadata above.
  const canonicalPath = tool.slug === "ai-voiceover" ? "/ai-voiceover" : `/tools/${tool.slug}`;

  // AI directory needs its listings passed in
  const extraProps: Record<string, unknown> =
    tool.slug === "ai-directory" ? { tools: await getListings() } : {};

  return (
    <div className="container py-10">
      <JsonLd
        data={[
          softwareAppJsonLd({
            name: `OmniToolBox ${tool.title}`,
            description: tool.description,
            url: serverSiteUrl(canonicalPath),
            category: tool.category,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/#tools" },
            { name: tool.title, path: canonicalPath },
          ]),
          ...(seoContent ? [faqJsonLd(seoContent.faqs)] : []),
        ]}
      />
      <TrackUsage slug={tool.slug} />

      <Link
        href="/#tools"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> All tools
      </Link>

      <div className="max-w-3xl mb-8">
        <div className="flex gap-2 mb-4">
          <Badge variant={tool.category as any}>{tool.category}</Badge>
          {tool.badge && <Badge variant="new">{tool.badge}</Badge>}
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {tool.title}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-3">{tool.tagline}</p>
        {/* Visible description: the page previously showed only title + tagline,
            leaving thin indexable text. The registry description is real,
            honest copy about what the tool does. */}
        <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-[15px] leading-relaxed">
          {tool.description}
        </p>
      </div>

      <ToolComponent {...extraProps} />

      {seoContent && <ToolSeoSection content={seoContent} toolTitle={tool.title} />}

      {/* Internal linking: related tools in the same category (then others)
          so every tool page links deeper into the site for crawlers/users. */}
      <section className="mt-16">
        <h2 className="font-display text-xl font-bold mb-5">Related tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...TOOLS.filter((t) => t.enabled && t.slug !== tool.slug && t.category === tool.category),
            ...TOOLS.filter((t) => t.enabled && t.slug !== tool.slug && t.category !== tool.category)]
            .slice(0, 4)
            .map((t) => (
              <Link key={t.slug} href={t.href} className="rounded-2xl border border-black/10 dark:border-white/10 p-4 hover:border-black/25 dark:hover:border-white/25 transition">
                <span className="font-semibold block">{t.title}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.tagline}</span>
              </Link>
            ))}
        </div>
      </section>

    </div>
  );
}

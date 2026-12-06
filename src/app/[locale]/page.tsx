import { getPublishedBlogCards, type BlogLocale } from "@/lib/blog";
import About from "@/components/About";
import BlogSection from "@/components/BlogSection";
import BusinessCTA from "@/components/BusinessCTA";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Technos from "@/components/Technos";
import Reconversion from "@/components/Reconversion";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const blogPosts = await getPublishedBlogCards(locale as BlogLocale, 6);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Hero />
      <Technos />
      <Projects />
      <About />
      <BlogSection cmsPosts={blogPosts} />
      <BusinessCTA />
      <Reconversion />
      <Contact />
    </main>
  );
}

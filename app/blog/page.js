import BrandsHeroAreaAboutHeroArea from "./sections/BrandsHeroAreaAboutHeroArea";
import BlogsSection from "./sections/BlogsSection";

export const metadata = {
  title: "Blog Pages",
  description: "Blog Pages - Sarovar Hotels",
};

export default function BlogPage() {
  return (
    <>
      <BrandsHeroAreaAboutHeroArea />
      <BlogsSection />
    </>
  );
}

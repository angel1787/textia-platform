import type { Metadata } from "next";
import { getPublishedPosts, getFeaturedPosts } from "@/lib/blog";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog — Guías y Tutoriales sobre Herramientas IA",
  description: "Aprende a usar herramientas de inteligencia artificial con nuestras guías, tutoriales y artículos especializados en español.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const [posts, featured] = await Promise.all([getPublishedPosts(), getFeaturedPosts()]);
  return <BlogClient posts={posts} featured={featured} />;
}

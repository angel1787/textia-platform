// lib/categories.ts
import { db } from "@/lib/db";
import { logActivity } from "@/lib/logs";

export async function getAllCategories() {
  return db.category.findMany({ orderBy: { order: "asc" } });
}

export async function getVisibleCategories() {
  return db.category.findMany({ where: { visible: true }, orderBy: { order: "asc" } });
}

export async function getCategoryBySlug(slug: string) {
  return db.category.findUnique({ where: { slug } });
}

interface CategoryInput {
  slug: string;
  label: string;
  description: string;
  icon?: string;
  color?: string;
  gradient?: string;
  order?: number;
  visible?: boolean;
}

export async function createCategory(data: CategoryInput, actorEmail = "admin") {
  const category = await db.category.create({ data });
  await logActivity({ actorEmail, action: "category.created", entity: "Category", entityId: category.id });
  return category;
}

export async function updateCategory(id: string, data: Partial<CategoryInput>, actorEmail = "admin") {
  const category = await db.category.update({ where: { id }, data });
  await logActivity({ actorEmail, action: "category.updated", entity: "Category", entityId: id });
  return category;
}

export async function deleteCategory(id: string, actorEmail = "admin") {
  await db.category.delete({ where: { id } });
  await logActivity({ actorEmail, action: "category.deleted", entity: "Category", entityId: id });
  return true;
}

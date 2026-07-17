import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: import.meta.env.PROJECT_ID,
  dataset: import.meta.env.DATASET,
  apiVersion: import.meta.env.API_VERSION,
  useCdn: true,
});

export async function getProducts() {
  return await client.fetch(  `
    *[_type == "product"]{
      _id,
      name,
      price,
      oldPrice,
      description,
      sizes,
      "colors": colors[]->{colorName, hex},
      inStock,
      "slug": slug.current,
      "image": images[0].asset->url,
      "images": images[].asset->url,
      category->{
        _id,
        title,
        "slug": slug.current
      }
    }
  `);
}

export async function getProductsByCategory(categorySlug: string) {
  return await client.fetch(`
    *[_type == "product" && category->slug.current == $categorySlug]{
      _id,
      name,
      price,
      oldPrice,
      description,
      sizes,
      "colors": colors[]->{colorName, hex},
      inStock,
      "slug": slug.current,
      "image": images[0].asset->url,
      "images": images[].asset->url,
      category->{
        _id,
        title,
        "slug": slug.current
      }
    }
  `, { categorySlug });
}
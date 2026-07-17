import { defineType, defineField } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Категория",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Название категории",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});
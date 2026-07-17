import {defineType, defineField} from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    // Название
    defineField({
      name: 'name',
      title: 'Название',
      type: 'string',
      validation: (Rule) => Rule.required().min(2).max(100),
    }),
    // Ссылка
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    // Описание
    defineField({
      name: 'description',
      title: 'Описание',
      type: 'text',
    }),
    // Цена
    defineField({
      name: 'price',
      title: 'Цена',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    // Старая цена
    defineField({
      name: 'oldPrice',
      title: 'Старая цена',
      type: 'number',
    }),
    
    // Размеры
    defineField({
      name: 'sizes',
      title: 'Размеры',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: ['S', 'M', 'L', 'XL'],
      },
    }),
    // Цвета
    defineField({
      name: 'colors',
      title: 'Цвета',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'productColor'}]}],
      validation: (Rule) => Rule.min(1),
    }),
    // Категории
    defineField({
      name: 'category',
      title: 'Категория',
      type: 'reference',
      to: [{type: 'category'}], // ссылка на схему категорий
      validation: (Rule) => Rule.required(),
    }),
    // Картинки
    defineField({
      name: 'images',
      title: 'Изображения',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    // Наличие
    defineField({
      name: 'inStock',
      title: 'В наличии',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})

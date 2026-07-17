import {defineType, defineField} from 'sanity'

export const productColorType = defineType({
  name: 'productColor',
  title: 'Цвет',
  type: 'document',
  fields: [
    defineField({
      name: 'colorName',
      title: 'Название цвета',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'hex',
      title: 'HEX код',
      type: 'string',
      validation: (Rule) => Rule.required().regex(/^#[0-9A-Fa-f]{6}$/, { name: 'hex' }),
    }),
  ],
  preview: {
    select: {
      title: 'colorName',
      subtitle: 'hex',
    },
    prepare({title, subtitle}) {
      return {
        title,
        subtitle,
        media: null,
      }
    },
  },
})

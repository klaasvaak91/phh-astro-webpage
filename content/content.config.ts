
import { glob } from "astro/loaders"; // import the glob loader
import { defineCollection } from "astro:content"; // import utilities from `astro:content` 
import { z } from "astro/zod"; // import zod
// define a `loader` and `schema` for each collection

// const team = defineCollection({
//     loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/team" }),
//     schema: z.object({
//       voornaam: z.string(),
//       achternaam: z.string().optional(),
//       arbeidsvorm: z.string(),
//       niveau: z.string().optional(),
//       opleiding: z.string().optional(),
//       instituut: z.string().optional(),
//       certificaten: z.array(z.string()).optional(),
//       image: z.object({
//         url: z.string(),
//         alt: z.string(),
//       }),
//       tags: z.array(z.string()),
//       date: z.string().datetime(),
//       draft: z.boolean().optional(),
//     })
// });

const team = defineCollection({
    loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/team" }),
    schema: ({ image }) => z.object({
      voornaam: z.string(),
      achternaam: z.string().optional(),
      arbeidsvorm: z.string(),
      niveau: z.string().optional(),
      opleiding: z.string().optional(),
      instituut: z.string().optional(),
      certificaten: z.array(z.string()).optional(),
      imgUrl: image(),
      imgAlt: z.string(),
      // image: z.object({
      //   url: z.string(),
      //   alt: z.string(),
      // }),
      tags: z.array(z.string()),
      date: z.string().datetime(),
      draft: z.boolean().optional(),
    })
});


const nieuwsblog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/nieuwsblog" }),
  schema: ({ image }) => z.object({
      title: z.string(),
      author: z.string().optional(),
       imgUrl: image(),
      imgAlt: z.string(),
      tags: z.array(z.string()),
      date: z.string().datetime(),
      draft: z.boolean().optional(),
    }),
});










// Export a single `collections` object to register your collection(s)
export const collections = { team, nieuwsblog };


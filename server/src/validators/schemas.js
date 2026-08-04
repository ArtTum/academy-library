import { z } from "zod";

const objectId = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Սխալ նույնացուցիչ։");
const nullableObjectId = z.preprocess(
  (value) => (value === "" ? null : value),
  objectId.nullable().optional(),
);
const shortText = (label, max = 200) =>
  z.string().trim().min(1, `${label} պարտադիր է։`).max(max);
const optionalText = (max = 2000) =>
  z.string().trim().max(max).optional().default("");
const optionalLink = z
  .string()
  .trim()
  .max(2000)
  .refine(
    (value) =>
      !value ||
      value.startsWith("/") ||
      /^https?:\/\/[^\s]+$/i.test(value),
    "Հղումը վավեր չէ։",
  )
  .optional()
  .default("");

const project = z.object({
  title: shortText("Նախագծի անունը", 160),
  link: optionalLink,
});

const bookBody = z.object({
  title: shortText("Վերնագիրը", 180),
  shortDescription: shortText("Կարճ նկարագրությունը", 240),
  description: shortText("Նկարագրությունը", 10000),
  language: objectId,
  teacher: nullableObjectId,
  author: shortText("Հեղինակը", 120),
  level: z.enum(["Սկսնակ", "Միջին", "Առաջադեմ"]).optional(),
  image: optionalLink,
  downloadLink: optionalLink,
  chapters: z.array(z.string().trim().min(1).max(180)).max(100).optional(),
  featured: z.boolean().optional(),
});

const teacherBody = z.object({
  name: shortText("Անունը", 120),
  role: optionalText(120),
  workplace: optionalText(180),
  experience: optionalText(120),
  image: optionalLink,
  languages: z.array(z.string().trim().min(1).max(80)).max(30).optional(),
  bio: shortText("Կենսագրությունը", 1000),
  about: optionalText(5000),
  projects: z.array(project).max(30).optional(),
  featured: z.boolean().optional(),
});

const languageBody = z.object({
  name: shortText("Անվանումը", 80),
  description: shortText("Նկարագրությունը", 2000),
  origin: optionalText(240),
  usage: optionalText(500),
  level: optionalText(120),
  logo: optionalText(4),
  color: z
    .string()
    .regex(/^#[0-9a-f]{6}$/i, "Գույնը պետք է լինի HEX ձևաչափով։")
    .optional(),
});

const resourceBody = z.object({
  title: shortText("Վերնագիրը", 180),
  description: optionalText(2000),
  link: z.string().trim().url("Հղումը վավեր չէ։"),
  type: z.enum(["video", "article", "documentation"]),
  language: nullableObjectId,
});

function bodySchema(body) {
  return z.object({ body });
}

function updateSchema(body) {
  return z.object({
    body: body
      .partial()
      .refine((value) => Object.keys(value).length > 0, "Փոփոխություն չկա։"),
    params: z.object({ id: objectId }),
  });
}

export const idSchema = z.object({
  params: z.object({ id: objectId }),
});

export const loginSchema = bodySchema(
  z.object({
    email: z.string().trim().email("Էլ․ հասցեն վավեր չէ։").max(180),
    password: z.string().min(8, "Գաղտնաբառը պետք է ունենա առնվազն 8 նիշ։").max(200),
  }),
);

export const bookCreateSchema = bodySchema(bookBody);
export const bookUpdateSchema = updateSchema(bookBody);
export const teacherCreateSchema = bodySchema(teacherBody);
export const teacherUpdateSchema = updateSchema(teacherBody);
export const languageCreateSchema = bodySchema(languageBody);
export const languageUpdateSchema = updateSchema(languageBody);
export const resourceCreateSchema = bodySchema(resourceBody);
export const resourceUpdateSchema = updateSchema(resourceBody);

export const ratingSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({
    value: z.coerce.number().int().min(1).max(5),
  }),
});

export const commentCreateSchema = bodySchema(
  z
    .object({
      bookId: objectId.optional(),
      resourceId: objectId.optional(),
      author: z.string().trim().max(80).optional().default("Անանուն ընթերցող"),
      text: shortText("Մեկնաբանությունը", 1000),
    })
    .refine(
      (value) => Boolean(value.bookId) !== Boolean(value.resourceId),
      "Նշեք միայն գիրք կամ միայն ռեսուրս։",
    ),
);

export const commentUpdateSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({
    text: shortText("Մեկնաբանությունը", 1000),
  }),
});

export const searchSchema = z.object({
  query: z.object({
    q: z.string().trim().min(1, "Մուտքագրեք որոնման բառը։").max(100),
  }),
});

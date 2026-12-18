import { z } from 'zod';

const postContentSchema = z
    .string({ error: 'O conteúdo é obrigatório' })
    .trim()
    .min(1, 'O post não pode estar vazio')
    .max(280, 'Máximo de 280 caracteres');

export const createPostSchema = z.object({
    body: z.object({
        content: postContentSchema,
    }),
});

export const updatePostSchema = z.object({
    body: z.object({
        content: postContentSchema.optional(),
    }),
});

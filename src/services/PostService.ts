import { prisma } from '@lib/prisma';
import type { Post } from '@prisma/client';

type UpdatePostData = Partial<Pick<Post, 'content'>>;

class PostService {
    async create(authorId: string, content: string): Promise<Post> {
        return prisma.post.create({
            data: {
                authorId,
                content,
            },
        });
    }

    async findAll(): Promise<Post[]> {
        return prisma.post.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async findById(id: string): Promise<Post | null> {
        return prisma.post.findUnique({
            where: {
                id,
            },
        });
    }

    async update(id: string, data: UpdatePostData): Promise<Post> {
        return prisma.post.update({
            where: {
                id,
            },
            data,
        });
    }

    async delete(id: string): Promise<Post> {
        return prisma.post.delete({
            where: {
                id,
            },
        });
    }
}

export { PostService };

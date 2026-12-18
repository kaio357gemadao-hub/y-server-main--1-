import { PostService } from '@services/PostService';
import type { Request, Response } from 'express';

class PostsController {
    private postService = new PostService();

    public create = async (
        request: Request,
        response: Response,
    ): Promise<Response> => {
        const userId = request.user?.id;

        if (!userId) {
            return response.status(401).json({
                error: true,
                message: 'Não autorizado.',
            });
        }

        const post = await this.postService.create(
            userId,
            request.body.content,
        );

        return response.status(201).json({
            error: false,
            message: 'Post criado com sucesso!',
            data: {
                post,
            },
        });
    };

    public index = async (
        _request: Request,
        response: Response,
    ): Promise<Response> => {
        const posts = await this.postService.findAll();

        return response.status(200).json({
            error: false,
            message: 'Posts recuperados com sucesso!',
            data: {
                posts,
            },
        });
    };

    public show = async (
        request: Request,
        response: Response,
    ): Promise<Response> => {
        const id = request.params.id as string;
        const post = await this.postService.findById(id);

        if (!post) {
            return response.status(404).json({
                error: true,
                message: 'Post não encontrado.',
            });
        }

        return response.status(200).json({
            error: false,
            message: 'Post recuperado com sucesso!',
            data: {
                post,
            },
        });
    };

    public update = async (
        request: Request,
        response: Response,
    ): Promise<Response> => {
        const id = request.params.id as string;
        const post = await this.postService.findById(id);

        if (!post) {
            return response.status(404).json({
                error: true,
                message: 'Post não encontrado.',
            });
        }

        if (post.authorId !== request.user?.id) {
            return response.status(403).json({
                error: true,
                message: 'Você não tem permissão para editar este post.',
            });
        }

        const updatedPost = await this.postService.update(post.id, {
            content: request.body.content,
        });

        return response.status(200).json({
            error: false,
            message: 'Post atualizado com sucesso!',
            data: {
                post: updatedPost,
            },
        });
    };

    public delete = async (
        request: Request,
        response: Response,
    ): Promise<Response> => {
        const id = request.params.id as string;
        const post = await this.postService.findById(id);

        if (!post) {
            return response.status(404).json({
                error: true,
                message: 'Post não encontrado.',
            });
        }

        if (post.authorId !== request.user?.id) {
            return response.status(403).json({
                error: true,
                message: 'Você não tem permissão para excluir este post.',
            });
        }

        await this.postService.delete(post.id);

        return response.status(200).json({
            error: false,
            message: 'Post deletado com sucesso!',
        });
    };
}

export default PostsController;

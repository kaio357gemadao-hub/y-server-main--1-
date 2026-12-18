import PingController from '@controllers/PingController';
import PostsController from '@controllers/PostsController';
import UsersController from '@controllers/UsersController';
import { Router } from 'express';
import { AuthMiddleware } from './middlewares/AuthMiddleware';
import { ValidateMiddleware } from './middlewares/ValidateMiddleware';
import { createPostSchema, updatePostSchema } from './schemas/post.schema';
import {
    createUserSchema,
    loginSchema,
    updateUserSchema,
} from './schemas/user.schema';

const routes = Router();

const pingController = new PingController();
const usersController = new UsersController();
const postsController = new PostsController();

routes.get('/ping', pingController.index);

routes.post(
    '/signup',
    ValidateMiddleware.validate(createUserSchema),
    usersController.create,
);
routes.post(
    '/login',
    ValidateMiddleware.validate(loginSchema),
    usersController.login,
);
routes.get('/me', AuthMiddleware.check, usersController.me);
routes.patch(
    '/me',
    AuthMiddleware.check,
    ValidateMiddleware.validate(updateUserSchema),
    usersController.update,
);
routes.delete('/me', AuthMiddleware.check, usersController.delete);

// Posts

routes.post(
    '/posts',
    AuthMiddleware.check,
    ValidateMiddleware.validate(createPostSchema),
    postsController.create,
);

routes.get('/posts', postsController.index);

routes.get('/posts/:id', postsController.show);

routes.patch(
    '/posts/:id',
    AuthMiddleware.check,
    ValidateMiddleware.validate(updatePostSchema),
    postsController.update,
);

routes.delete('/posts/:id', AuthMiddleware.check, postsController.delete);

export default routes;

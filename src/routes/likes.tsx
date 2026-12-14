import { createFileRoute } from '@tanstack/react-router';
import LikesPage from '#/features/likes/LikesPage';

export const Route = createFileRoute('/likes')({ component: LikesPage });

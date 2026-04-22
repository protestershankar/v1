/**
 * SERVICES BARREL EXPORT
 * ──────────────────────────────────────────────────────────────────
 * Import any service from '@/services' instead of deep paths.
 *
 * Usage:
 *   import { authService, gamesService, blogsService } from '@/services';
 *   import { CORE, CMS } from '@/services';
 */

export { authService } from './features/authService';
export { gamesService } from './features/gamesService';
export { blogsService } from './features/blogsService';
export { esportsService } from './features/esportsService';
export { profileService } from './features/profileService';
export { CORE, CMS } from './api/endpoints';
export { coreClient } from './api/core';
export { cmsClient } from './api/cms';

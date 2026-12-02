import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';
// import { dev } from '$app/env';
// import { inject } from '@vercel/analytics';

injectSpeedInsights();
// inject({ mode: dev ? 'development' : 'production' });

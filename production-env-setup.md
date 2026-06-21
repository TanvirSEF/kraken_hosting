# Production Environment Setup for Tina CMS

## Required Environment Variables

Add these to your production environment (Vercel, Netlify, etc.):

```bash
# Tina CMS Production Configuration
NEXT_PUBLIC_TINA_CLIENT_ID=b441d2a6-e716-4d87-b4af-83d28e18cd81
TINA_TOKEN=your_production_tina_token_here

# Git branch for content (adjust based on your deployment)
GITHUB_BRANCH=main
# or for Vercel:
# VERCEL_GIT_COMMIT_REF=main
```

## Important Notes:

1. **TINA_TOKEN**: Get this from your Tina.io dashboard - it's different from your local token
2. **Branch**: Make sure this matches your production branch (main, master, etc.)
3. **Build Process**: Use `npm run build` for production (not `build:local`)
4. **API Route**: The GraphQL API is now available at `/api/tina/gql`

## Deployment Steps:

1. Set the environment variables above in your hosting provider
2. Deploy using the standard build command: `npm run build`
3. The Tina CMS admin will be available at `/admin` in production
4. Changes made through the admin will now sync to your Git repository

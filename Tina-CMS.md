# Tina CMS Integration Documentation

This document provides a comprehensive guide on how Tina CMS is integrated into this WebblyHost project and how you can implement the same setup in other repositories.

## Overview

Tina CMS is integrated locally in this project to manage website content through a user-friendly admin interface. The CMS is accessible at `/admin` route and provides content management capabilities for the multilingual website.

## Installation & Setup

### 1. Package Installation

Install the required Tina CMS packages:

```bash
npm install tinacms@^3.3.1
npm install -D @tinacms/cli@^2.1.1
```

Or using pnpm (as used in this project):

```bash
pnpm add tinacms@^3.3.1
pnpm add -D @tinacms/cli@^2.1.1
```

### 2. Package.json Scripts

Update your `package.json` scripts to include Tina CMS commands:

```json
{
  "scripts": {
    "dev": "tinacms dev -c \"next dev\"",
    "build": "tinacms build && next build",
    "start": "tinacms build && next start"
  }
}
```

### 3. Tina CMS Configuration

Create a `tina/config.ts` file in your project root:

```typescript
import { defineConfig } from 'tinacms';

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  'main';

export default defineConfig({
  branch,

  // Get this from tina.io (optional for local dev)
  clientId: (() => {
    const id = process.env.NEXT_PUBLIC_TINA_CLIENT_ID || 'YOUR_CLIENT_ID_HERE';
    if (!id) console.warn('WARNING: NEXT_PUBLIC_TINA_CLIENT_ID is missing');
    else console.log('NEXT_PUBLIC_TINA_CLIENT_ID is present');
    return id || null;
  })(),
  
  // Get this from tina.io (optional for local dev)
  token: (() => {
    const t = process.env.TINA_TOKEN || 'YOUR_TINA_TOKEN_HERE';
    if (!t) console.warn('WARNING: TINA_TOKEN is missing');
    else console.log('TINA_TOKEN is present');
    return t || null;
  })(),

  build: {
    outputFolder: 'tina-admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: '',
      publicFolder: 'public',
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      // Your collections here - see example below
    ],
  },
});
```

### 4. Environment Variables

Create a `.env.local` file and add your Tina CMS credentials:

```env
# Tina CMS Configuration
NEXT_PUBLIC_TINA_CLIENT_ID=b441d2a6-e716-4d87-b4af-83d28e18cd81
TINA_TOKEN=5d207e6e89764b918a000713dcb553f9744eb809

# Optional: Git branch for content
GITHUB_BRANCH=main
# or for Vercel:
# VERCEL_GIT_COMMIT_REF=main
```

**Where to get these credentials:**
1. Go to [Tina.io](https://tina.io)
2. Create an account and set up a new project
3. Navigate to your project settings
4. Copy the Client ID and Token
5. Add them to your environment variables

### 5. Next.js Configuration

Update your `next.config.ts` to include the admin route rewrite:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ... your existing config
  async rewrites() {
    return [
      {
        source: '/admin',
        destination: '/tina-admin/index.html',
      },
      {
        source: '/tina/admin/:path*',
        destination: '/tina-admin/:path*',
      },
    ];
  },
};

export default nextConfig;
```

### 6. Git Ignore Configuration

Create or update `.gitignore.tina` to exclude Tina CMS generated files:

```
# TinaCMS
tina/__generated__
.tina/__generated__
public/admin

# Ignore TinaCMS local data
.tina/local_content_store
```

And reference it in your main `.gitignore`:

```
# Include Tina-specific gitignore
.ref: .gitignore.tina
```

## Content Structure

### Collections Configuration

The project uses JSON-based content management with multilingual support. Here's an example collection structure:

```typescript
{
  name: 'homepage',
  label: 'Homepage Content',
  path: 'translations/home',
  format: 'json',
  match: {
    include: '{en,sv}', // Supports multiple languages
  },
  ui: {
    filename: {
      readonly: true,
    },
  },
  fields: [
    {
      type: 'object',
      name: 'metadata',
      label: 'Page Metadata',
      fields: [
        { type: 'string', name: 'title', label: 'Page Title' },
        { type: 'string', name: 'description', label: 'Meta Description' },
      ],
    },
    // Add more field groups as needed
  ],
}
```

### Content Files Organization

Content is organized in the `translations/` directory:

```
translations/
├── home/
│   ├── en.json
│   └── sv.json
├── about/
│   ├── en.json
│   └── sv.json
└── ... (other content sections)
```

## Authentication & Access Control

### Admin Route Protection

The project implements authentication through middleware (`proxy.ts`):

```typescript
// TinaCMS routes - require SUPER_ADMIN
if (isTinaCMSRoute) {
  if (!adminSession) {
    return NextResponse.redirect(new URL('/spike/login', request.url));
  }

  try {
    const { payload } = await jwtVerify(adminSession, ADMIN_JWT_SECRET);
    if (payload.role !== 'SUPER_ADMIN') {
      return NextResponse.redirect(new URL('/spike/login', request.url));
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL('/spike/login', request.url));
  }
}
```

### Required Environment Variables for Auth

```env
# JWT Secrets for authentication
JWT_SECRET=your_jwt_secret_here
ADMIN_JWT_SECRET=your_admin_jwt_secret_here
```

## Development Workflow

### 1. Starting Development

```bash
pnpm dev
```

This will:
1. Start the Tina CMS development server
2. Launch the Next.js development server
3. Make the admin interface available at `http://localhost:3000/admin`

### 2. Building for Production

```bash
pnpm build
```

This will:
1. Build the Tina CMS admin interface
2. Build the Next.js application
3. Output the admin interface to `public/tina-admin/`

### 3. Content Management

1. Navigate to `/admin` in your browser
2. Authenticate with your admin credentials
3. Edit content through the Tina CMS interface
4. Changes are saved directly to your JSON content files

## Implementation in Other Projects

To implement this Tina CMS setup in a new project:

### Step-by-Step Guide

1. **Install Dependencies**
   ```bash
   npm install tinacms @tinacms/cli
   ```

2. **Update Package Scripts**
   ```json
   {
     "scripts": {
       "dev": "tinacms dev -c \"next dev\"",
       "build": "tinacms build && next build"
     }
   }
   ```

3. **Create Tina Config**
   - Create `tina/config.ts`
   - Set up your collections and fields
   - Configure authentication

4. **Set Up Environment Variables**
   - Add Tina CMS credentials
   - Configure JWT secrets for authentication

5. **Update Next.js Config**
   - Add admin route rewrites
   - Configure build settings

6. **Create Content Structure**
   - Set up your content directories
   - Create initial JSON files
   - Define your schema in Tina config

7. **Implement Authentication**
   - Set up middleware for route protection
   - Create login/logout functionality
   - Configure role-based access

### Customization Tips

1. **Content Models**: Define your content structure in `tina/config.ts`
2. **Media Management**: Configure media folders in the config
3. **Multilingual Support**: Use the `match` property for language-specific files
4. **Custom Fields**: Create custom field types for complex data structures
5. **Workflow**: Set up content approval workflows if needed

## Troubleshooting

### Common Issues

1. **Build Errors**: Ensure all Tina dependencies are compatible with your Next.js version
2. **Authentication Issues**: Check JWT secrets and token configuration
3. **Content Not Loading**: Verify file paths and collection configurations
4. **Media Upload Issues**: Check media folder permissions and configuration

### Debug Mode

Enable debug logging by setting:
```env
DEBUG=tina:*
```

## Resources

- [Tina CMS Documentation](https://tina.io/docs/)
- [Tina CMS GitHub](https://github.com/tinacms/tinacms)
- [Next.js Documentation](https://nextjs.org/docs)

## Summary

This integration provides:
- ✅ Local Tina CMS setup with `/admin` route
- ✅ Multilingual content management
- ✅ JSON-based content storage
- ✅ Authentication and access control
- ✅ Media management
- ✅ Production-ready build process
- ✅ Easy replication in other projects

The setup is designed to be developer-friendly while providing a powerful content management interface for non-technical users.

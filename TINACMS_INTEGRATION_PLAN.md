# TinaCMS Full Integration Plan

## Overview

This plan outlines the approach to integrate TinaCMS for managing ALL text content across the Kraken Hosting website while maintaining the existing `next-intl` system for UI translations.

## Current State

- **Next.js 16.1.1** with `next-intl` for internationalization
- **TinaCMS 3.x** configured with hardcoded clientId
- **Translation files** in `/translations/` directory for UI strings
- **Hardcoded content** in components (Hero, Features, Pricing, etc.)
- **Multi-language content files** created for page-level content (en/sv)

## Problem Statement

Currently, most text content is hardcoded in React components and is not editable through TinaCMS. Users need to be able to edit ALL text content through the TinaCMS admin interface.

## Solution Architecture

We will implement a **hybrid system** where:

1. **TinaCMS** manages page-level content (title, description, body)
2. **next-intl** continues to manage UI translations (menu items, buttons, labels)
3. **TinaCMS** also manages component-level content (hero text, features, pricing, FAQ items, etc.)
4. **Priority system**: TinaCMS content takes precedence over hardcoded text, but falls back to hardcoded text if not set

## Implementation Steps

### Phase 1: Extend TinaCMS Schema

1. Add collections for component sections:
   - `hero` - for hero section content
   - `features` - for feature lists
   - `pricing` - for pricing plans
   - `faq` - for FAQ items
   - `stats` - for statistics/numbers
   - `vision` - for vision/mission sections
   - `support` - for support sections
   - `deployment` - for app deployment sections
   - `benefits` - for benefit lists
   - `installation` - for installation guides

2. Each collection should have:
   - `title` (string)
   - `description` (string)
   - `body` (rich text)
   - `language` (en/sv/de/es/fr/it)
   - `section` (to identify which component section)

### Phase 2: Create Content Files

1. Create TinaCMS content files for all component sections
2. Each file should have proper frontmatter with language field
3. Content should be structured for easy editing

### Phase 3: Update Page Components

1. Modify page components to read from TinaCMS
2. Use `useTina()` hook to fetch TinaCMS content
3. Fallback to hardcoded content if TinaCMS content is empty
4. Preserve existing component structure and styling

### Phase 4: Integration Points

1. **Navbar**: Use TinaCMS `navbar` collection for menu items
2. **Footer**: Use TinaCMS `footer` collection for footer content
3. **Page Content**: Use TinaCMS page collections for main content
4. **Component Content**: Use TinaCMS component collections for sections

### Phase 5: Testing

1. Test build with `pnpm build`
2. Verify all content is editable in TinaCMS
3. Verify `next-intl` still works for UI
4. Test multi-language switching

## File Structure

```
content/
├── home/                    # Page content
│   ├── en.md
│   └── sv.md
├── about-us/                # Page content
│   ├── en.md
│   └── sv.md
├── contact/                 # Page content
│   ├── en.md
│   └── sv.md
├── client-area/             # Page content
│   ├── en.md
│   └── sv.md
├── products/               # Page content
│   ├── en.md
│   └── sv.md
├── shared-hosting/          # Page content
│   ├── en.md
│   └── sv.md
├── vps/                     # Page content
│   ├── en.md
│   └── sv.md
├── dedicated/               # Page content
│   ├── en.md
│   └── sv.md
├── managed-server/           # Page content
│   ├── en.md
│   └── sv.md
├── media-servers/           # Page content
│   ├── en.md
│   └── sv.md
├── wordpress-hosting/        # Page content
│   ├── en.md
│   └── sv.md
├── privacy-hosting/          # Page content
│   ├── en.md
│   └── sv.md
├── privacy-shared-hosting/   # Page content
│   ├── en.md
│   └── sv.md
├── website-security/         # Page content
│   ├── en.md
│   └── sv.md
├── kraken-secure-web/        # Page content
│   ├── en.md
│   └── sv.md
├── patchman/                 # Page content
│   ├── en.md
│   └── sv.md
├── ssl/                     # Page content
│   ├── en.md
│   └── sv.md
├── vpn/                     # Page content
│   ├── en.md
│   └── sv.md
├── domain/                   # Page content
│   ├── en.md
│   └── sv.md
├── acceptable-use-policy/     # Page content
│   ├── en.md
│   └── sv.md
├── copyright-disclaimer/      # Page content
│   ├── en.md
│   └── sv.md
├── service-level-agreement/  # Page content
│   ├── en.md
│   └── sv.md
├── terms-conditions/          # Page content
│   ├── en.md
│   └── sv.md
├── navbar/                  # Navbar content
│   ├── en.md
│   └── sv.md
└── footer/                  # Footer content
    ├── en.md
    └── sv.md
```

## Benefits

- **All text editable** through TinaCMS admin interface
- **Multi-language support** for page-level content
- **Preserves existing functionality** - no breaking changes
- **Flexible content management** - can edit specific sections independently
- **Backward compatible** - existing hardcoded content still works as fallback
- **Real-time updates** - changes reflect immediately without rebuild

## Risks & Mitigations

- **Complexity**: Hybrid system is more complex to implement and maintain
- **Performance**: Multiple content sources may impact performance
- **Consistency**: Need to ensure TinaCMS and next-intl don't conflict

## Timeline Estimate

- Phase 1: 2-3 hours (schema updates)
- Phase 2: 1-2 hours (content file creation)
- Phase 3: 4-6 hours (component updates)
- Phase 4: 2-3 hours (testing)
- **Total**: 9-14 hours

## Success Criteria

✓ Build completes without errors
✓ All content editable in TinaCMS
✓ Multi-language switching works
✓ Navbar and footer content editable
✓ Existing functionality preserved
✓ No breaking changes to user experience

---

**Next Steps:**

1. Review and approve this plan
2. Begin implementation starting with Phase 1
3. Test each phase before proceeding to next
4. Monitor for any issues during implementation

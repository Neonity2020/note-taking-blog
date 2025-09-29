import { getURL } from '@/lib/utils/url';

export const siteConfig = {
    title: 'neomatrix',
    description:
        'A Blog about Note-Taking and AI.',
    baseUrl: getURL(),
    creator: 'Neonity',
    publisher: 'Neonity',
    keywords: [
        'neomatrix',
        'neomatrix club',
        'seo',
        'json-ld',
        'mdx',
        'mdx-content',
        'nextjs',
        'tailwindcss',
        'fumadocs',
        'designrift',
        'note-taking',
        'ai',
    ],
    alternateNames: [
        'neomatrix',
        'neomatrix club',
        'note-taking',
        'ai',
    ],
    author: {
        name: 'Neonity',
        url: 'https://www.neonity.club',
        logo: 'https://www.neonity.club/favicon/favicon.ico',
        twitterHandle: '@syedsaif_666'
    },
    
    getImageConfig: (title: string) => ({
        url: `${getURL()}/og?title=${encodeURIComponent(title)}`,
        width: 1200,
        height: 630,
        alt: title,
        description: title
    }),
    social: {
        sameAs: ['https://www.neonity.club']

    },
    sitemap: {
        staticRoutes: ['', '/contact', '/about', '/blog', '/products']
    }
};

# Public search output
- Run prerender.ts after the Vite production build and read only approved static public content through src/lib/public-pages.ts; never query private enquiry, payment, seller or account records during generation.
- Cap generated routes well below publishing limits and give every static document its own title, description and canonical URL so crawler content agrees with the public page.

# My Online Store
![App Preview](https://imgix.cosmicjs.com/7619f760-f5f2-11f1-acac-0bfc8c8d27cd-autopilot-photo-1544816155-12df9643f363-1797055713739.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront for **My Online Store**, built with Next.js 16, React 19, TypeScript, Tailwind CSS, and [Cosmic](https://www.cosmicjs.com). Browse curated categories, filter products, inspect product variants and sale pricing, check live inventory status, and read verified customer reviews.

## Features

- **Dynamic Homepage**: Hero banner, featured products showcase, category cards, and customer review highlights.
- **Product Catalog with Category Filtering**: Filter products seamlessly by category on `/products` with clear visual indicators.
- **Detailed Product Pages**: Multi-image interactive gallery, SKU, regular and sale pricing with automatic discount calculation, color-coded inventory status badges, product variants, and customer reviews with average star ratings.
- **Category Collection Pages**: Browse all categories at `/categories` or explore products tailored to a single category at `/categories/[slug]`.
- **Customer Reviews Hub**: Dedicated `/reviews` page showcasing verified customer ratings and links to reviewed products.
- **Live Draft Preview Ready**: Server-side data fetching integrated with Cosmic draft preview support.
- **Responsive & Accessible**: Mobile-first layouts, high-DPI imgix image optimization, and strict TypeScript safety throughout.

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1ce4ab138c9b2bb343aa55&clone_repository=6b1ce79b138c9b2bb343ac00)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An online store website for "My Online Store" using the existing Categories, Products, and Reviews content types. Keep the first version simple and complete. Required files: app/layout.tsx, app/page.tsx (homepage with featured products and category links), app/products/page.tsx (catalog with category filtering), app/products/[slug]/page.tsx (product detail with images, price and sale price, inventory status, variants, and customer reviews with ratings), and app/categories/[slug]/page.tsx. Create every component that is imported anywhere, including Header and Footer. Do not include a cart drawer, CartProvider, or any component that is not created. Verify that every import resolves to an existing file before finishing.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) (App Router & Server Components)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic SDK (`@cosmicjs/sdk`)](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 20+)
- A [Cosmic](https://www.cosmicjs.com) bucket containing `categories`, `products`, and `reviews` object types

### Installation

1. Clone this repository and install dependencies:
   ```bash
   bun install
   ```

2. Configure your environment variables:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-bucket-read-key
   COSMIC_WRITE_KEY=your-bucket-write-key
   ```

3. Start the development server:
   ```bash
   bun run dev
   ```

4. Open `http://localhost:3000` in your browser.

## Cosmic SDK Examples

### Fetching Products with Connected Categories

```typescript
import { getCosmic } from '@/lib/cosmic-preview'

export async function getProducts() {
  const { cosmic, previewToken } = await getCosmic()
  const query = cosmic.objects
    .find({ type: 'products' })
    .props(['id', 'title', 'slug', 'metadata', 'created_at', 'modified_at'])
    .depth(1)

  const response = previewToken ? await query.status('any') : await query
  return response.objects
}
```

### Fetching Reviews for a Product

```typescript
import { getCosmic } from '@/lib/cosmic-preview'

export async function getReviewsByProductId(productId: string) {
  const { cosmic, previewToken } = await getCosmic()
  const query = cosmic.objects
    .find({ type: 'reviews', 'metadata.product': productId })
    .props(['id', 'title', 'slug', 'metadata', 'created_at'])
    .depth(1)

  const response = previewToken ? await query.status('any') : await query
  return response.objects
}
```

## Cosmic CMS Integration

This storefront connects to three Object Types in your Cosmic Bucket:

1. **Categories (`categories`)**: `name`, `description`, `image`
2. **Products (`products`)**: `sku`, `price`, `sale_price`, `description`, `images`, `inventory_status`, `variants`, `category`, `featured`
3. **Reviews (`reviews`)**: `product`, `reviewer_name`, `rating`, `comment`, `verified_purchase`

All queries run securely on the server using Next.js Server Components and support draft previews automatically.

## Deployment Options

### Deploy on Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in **Project Settings → Environment Variables**.
4. Click **Deploy**.

### Deploy on Netlify

1. Connect your repository to [Netlify](https://www.netlify.com).
2. Set the build command to `bun run build` and publish directory to `.next`.
3. Add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your Netlify site environment variables.
<!-- README_END -->
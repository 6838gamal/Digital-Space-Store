import type { Product, Post, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Nebula UI Kit',
    category: 'Templates',
    price: 79,
    description: 'A comprehensive UI kit for modern web applications.',
    longDescription: 'Nebula UI Kit is a feature-rich, professionally designed library of components and templates for Figma and React. Accelerate your development process with responsive, accessible, and easily customizable elements that fit any project.',
    image: PlaceHolderImages.find(p => p.id === 'product-template-1')!,
    rating: 5,
    reviews: 120,
  },
  {
    id: 'prod-002',
    name: 'The Art of Digital Design',
    category: 'Books',
    price: 29.99,
    description: 'Master the principles of design in the digital age.',
    longDescription: 'This book covers everything from color theory and typography to user experience and interaction design. "The Art of Digital Design" is your guide to creating beautiful and effective digital products. Written for both beginners and seasoned professionals.',
    image: PlaceHolderImages.find(p => p.id === 'product-book-1')!,
    rating: 4.8,
    reviews: 45,
  },
  {
    id: 'prod-003',
    name: 'Advanced React Patterns',
    category: 'Courses',
    price: 149,
    description: 'Deep dive into advanced concepts and patterns in React.',
    longDescription: 'Take your React skills to the next level. This course explores performance optimization, state management strategies, server components, and advanced hooks. Includes hands-on projects and code reviews.',
    image: PlaceHolderImages.find(p => p.id === 'product-course-1')!,
    rating: 4.9,
    reviews: 210,
  },
  {
    id: 'prod-004',
    name: 'Cosmos Landing Page',
    category: 'Templates',
    price: 49,
    description: 'A stunning landing page template for SaaS products.',
    longDescription: 'Launch your next project in style with the Cosmos Landing Page template. Featuring a clean design, smooth animations, and easy customization, it’s built to convert. Includes versions for Framer and Webflow.',
    image: PlaceHolderImages.find(p => p.id === 'product-template-2')!,
    rating: 4.7,
    reviews: 88,
  },
  {
    id: 'prod-005',
    name: 'AI-Powered Applications',
    category: 'Books',
    price: 34.99,
    description: 'A practical guide to building with generative AI.',
    longDescription: 'Learn how to integrate large language models and other AI technologies into your applications. This book provides practical examples, architectural patterns, and a look into the future of AI development.',
    image: PlaceHolderImages.find(p => p.id === 'product-book-2')!,
    rating: 4.9,
    reviews: 67,
  },
  {
    id: 'prod-006',
    name: 'Data Visualization with D3.js',
    category: 'Courses',
    price: 119,
    description: 'Create beautiful, interactive data visualizations for the web.',
    longDescription: 'This video course teaches you the fundamentals of D3.js, the leading library for data visualization. You will build several projects, from simple bar charts to complex interactive maps, and learn how to tell stories with data.',
    image: PlaceHolderImages.find(p => p.id === 'product-course-2')!,
    rating: 4.8,
    reviews: 150,
  },
];

export const posts: Post[] = [
  {
    slug: 'the-rise-of-ai-in-digital-design',
    title: 'The Rise of AI in Digital Design',
    excerpt: 'Explore how artificial intelligence is transforming the design landscape, from automated layouts to generative art.',
    date: '2024-05-15',
    author: 'Jane Doe',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-1')!,
    content: `
      <p>The integration of Artificial Intelligence into the world of digital design is no longer a futuristic concept but a present-day reality. AI tools are revolutionizing how designers work, enabling them to create more complex, personalized, and efficient designs than ever before.</p>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Generative Art and Imagery</h2>
      <p>One of the most exciting advancements is in generative art. Tools like Midjourney and DALL-E can create stunning, original images from simple text prompts. This allows designers to rapidly prototype visual concepts and explore creative directions that would have been time-consuming to produce manually.</p>
      <img src="https://picsum.photos/seed/genart/800/400" alt="Generative Art Example" class="my-6 rounded-lg shadow-md" data-ai-hint="generative art"/>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Automated Layouts and UI Optimization</h2>
      <p>AI is also making strides in UI/UX design. Algorithms can now analyze user data to suggest optimal layouts, button placements, and color schemes to improve engagement and conversion rates. This data-driven approach complements a designer's intuition, leading to more effective and user-friendly interfaces.</p>
      <p>As these technologies continue to evolve, the role of the designer will shift from a pure creator to a curator and director of AI-driven tools. The future of design is a collaborative one, where human creativity is augmented by the power of artificial intelligence.</p>
    `,
  },
  {
    slug: 'mastering-responsive-typography',
    title: 'Mastering Responsive Typography',
    excerpt: 'Techniques for ensuring your text is readable and beautiful on any device, from mobile phones to 4K displays.',
    date: '2024-04-22',
    author: 'John Smith',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-2')!,
    content: `
      <p>In a world of countless screen sizes, responsive typography is essential. It's not just about font size; it's about line length, line height, and creating a comfortable reading experience for everyone.</p>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Using CSS Clamp for Fluid Sizing</h2>
      <p>The CSS \`clamp()\` function is a game-changer for responsive text. It allows you to set a minimum font size, a preferred (fluid) size, and a maximum font size in a single declaration. This reduces the need for complex media queries.</p>
      <pre class="bg-card p-4 rounded-lg my-6 overflow-x-auto"><code class="font-code text-sm">h1 {
  font-size: clamp(2rem, 1rem + 5vw, 4rem);
}</code></pre>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Vertical Rhythm</h2>
      <p>Maintaining a consistent vertical rhythm by aligning text to a baseline grid improves readability and gives your design a more professional, polished look. Using relative units like \`rem\` and \`em\` for margins and padding can help maintain this rhythm across different screen sizes.</p>
    `,
  },
  {
    slug: 'building-performant-web-animations',
    title: 'Building Performant Web Animations',
    excerpt: 'A guide to creating smooth, 60fps animations using modern CSS and JavaScript techniques without sacrificing performance.',
    date: '2024-03-10',
    author: 'Alice Johnson',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-3')!,
    content: `
      <p>Web animations can make a site feel alive and engaging, but if not implemented correctly, they can lead to janky performance and a poor user experience. This guide covers the best practices for creating smooth, 60fps animations.</p>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Hardware Acceleration is Key</h2>
      <p>To achieve smooth animations, you need to leverage the browser's rendering pipeline and ensure your animations are hardware-accelerated. This means sticking to animating properties that the browser can offload to the GPU, primarily <code>transform</code> and <code>opacity</code>.</p>
      <p>Animating properties like <code>width</code>, <code>height</code>, or <code>margin</code> will cause the browser to perform expensive layout recalculations on every frame, leading to stuttering. Instead of animating <code>left</code>, use <code>transform: translateX()</code>.</p>
      <h2 class="font-headline text-2xl font-bold mt-8 mb-4">Using Will-Change</h2>
      <p>The <code>will-change</code> CSS property can be used to hint to the browser about which properties you plan to animate. This allows the browser to perform optimizations in advance, such as moving the element to its own compositor layer.</p>
      <pre class="bg-card p-4 rounded-lg my-6 overflow-x-auto"><code class="font-code text-sm">.animated-element {
  will-change: transform, opacity;
}</code></pre>
      <p>However, use it sparingly. Applying <code>will-change</code> to too many elements can consume significant memory and may actually degrade performance. Apply it just before an animation starts and remove it after it finishes.</p>
    `,
  },
  {
    slug: 'intro-to-server-components',
    title: 'A Developer\'s Intro to Server Components',
    excerpt: 'Understand the power of React Server Components and how they can drastically improve the performance of your Next.js app.',
    date: '2024-02-18',
    author: 'Chris Lee',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-4')!,
    content: '<p>Content for this blog post is coming soon.</p>',
  },
];

export const orders: Order[] = [
  {
    id: 'ORD-001',
    date: '2024-05-20',
    status: 'Delivered',
    total: 79.00,
    items: [
      { name: 'Nebula UI Kit', quantity: 1 },
    ],
  },
  {
    id: 'ORD-002',
    date: '2024-05-18',
    status: 'Delivered',
    total: 178.99,
    items: [
      { name: 'Advanced React Patterns', quantity: 1 },
      { name: 'AI-Powered Applications', quantity: 1 },
    ],
  },
  {
    id: 'ORD-003',
    date: '2024-04-12',
    status: 'Delivered',
    total: 29.99,
    items: [
      { name: 'The Art of Digital Design', quantity: 1 },
    ],
  },
    {
    id: 'ORD-004',
    date: '2024-06-01',
    status: 'Processing',
    total: 49.00,
    items: [
      { name: 'Cosmos Landing Page', quantity: 1 },
    ],
  },
];

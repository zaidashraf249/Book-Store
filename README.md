# World of Books Explorer

A comprehensive Product Data Explorer for the World of Books website that allows users to navigate through categories, explore products, and view detailed book information with real-time data.

## Features

### 🏠 Landing Page
- Clean, modern design with elegant typography
- Category overview with book counts
- Feature highlights and navigation

### 📚 Category System
- Hierarchical navigation (Categories → Subcategories → Products)
- Responsive category grids with hover effects
- Breadcrumb navigation for easy orientation

### 🔍 Product Grid
- Paginated product listings with 12 items per page
- Product cards with ratings, pricing, and condition badges
- Skeleton loading states for smooth user experience
- Sorting options (relevance, price, rating, newest)

### 📖 Product Details
- Comprehensive product information including:
  - High-quality book images
  - Detailed descriptions and specifications
  - Customer reviews and ratings
  - ISBN, publisher, publication date
  - Tags and categorization
- Tabbed interface for organized information display
- Purchase options and availability status

### 📄 Additional Pages
- About page explaining the platform and technology
- Contact page with form and FAQ section
- Responsive design for all screen sizes

## Technology Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS v4** for styling
- **Radix UI** components for accessibility
- **Lucide React** for icons
- **SWR** for data fetching (ready for implementation)

### Backend (Ready for Integration)
- **Crawlee** for web scraping
- **Playwright** for browser automation
- Real-time data synchronization
- RESTful API architecture

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If using GitHub integration
   git clone <your-repo-url>
   cd world-of-books-explorer
   
   # Or download and extract the ZIP file
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
├── app/                          # Next.js App Router pages
│   ├── categories/              # Category and subcategory pages
│   ├── products/                # Product detail pages
│   ├── about/                   # About page
│   ├── contact/                 # Contact page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/                   # Reusable React components
│   ├── ui/                      # Base UI components
│   ├── navigation.tsx           # Main navigation
│   ├── category-grid.tsx        # Category display
│   ├── product-grid.tsx         # Product listings
│   ├── product-details.tsx      # Product detail view
│   └── breadcrumb.tsx           # Navigation breadcrumbs
├── lib/                         # Utility functions
└── public/                      # Static assets
\`\`\`

## Key Features Implementation

### Real-time Data Integration
The application is structured to easily integrate with real-time data sources:
- Mock data generators simulate API responses
- SWR hooks ready for API endpoint integration
- Loading states and error handling implemented

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Flexible grid layouts that adapt to screen sizes
- Touch-friendly navigation and interactions

### Accessibility
- WCAG compliant color contrast ratios
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly content

### Performance Optimizations
- Next.js App Router for optimal loading
- Image optimization with Next.js Image component
- Skeleton loading states for perceived performance
- Efficient component structure and lazy loading ready

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with automatic builds and previews

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Data Integration

To connect with real World of Books data:

1. **Set up scraping backend**
   - Implement Crawlee scripts for data extraction
   - Set up database to store scraped data
   - Create API endpoints for frontend consumption

2. **Update frontend data fetching**
   - Replace mock data with API calls
   - Implement SWR for caching and revalidation
   - Add error handling and retry logic

3. **Environment variables**
   \`\`\`bash
   NEXT_PUBLIC_API_URL=your-api-endpoint
   DATABASE_URL=your-database-connection
   \`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is built for educational and demonstration purposes. Please ensure compliance with World of Books' terms of service when implementing data scraping.

## Support

For questions or support, please use the contact form in the application or reach out through the provided channels.

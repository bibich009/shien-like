# SHEIN Clone - Fashion E-commerce with AI Try-On

A full-featured e-commerce platform inspired by SHEIN, built with Next.js 14, featuring an innovative **AI Virtual Try-On** powered by Nanobanana API.

## 🌟 Features

### Core E-commerce Features
- **Product Catalog** - Browse thousands of fashion items with advanced filtering
- **Product Details** - High-quality images, detailed descriptions, size charts
- **Shopping Cart** - Add, update, and manage cart items
- **Wishlist** - Save favorite items for later
- **Checkout** - Secure multi-step checkout process
- **Order Management** - Track orders and view order history
- **User Account** - Profile management and order tracking
- **Search & Filters** - Advanced product search and filtering by category, price, size, color
- **Responsive Design** - Mobile-first design that works on all devices

### 🎯 Special Feature: AI Virtual Try-On
The standout feature of this platform is the **AI-powered virtual try-on** using the Nanobanana API:

- **Upload Your Photo** - Users can upload their photo directly on the product page
- **Virtual Try-On** - AI generates a realistic image of how the clothing item would look on them
- **Download Results** - Users can download their try-on images
- **Smart Categorization** - Automatically detects clothing type (tops, bottoms, dresses) for accurate fitting
- **Real-time Processing** - Fast AI processing with progress feedback

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **AI Try-On**: Nanobanana API
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Payments**: Stripe (optional)

## 📦 Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Nanobanana API key ([Get one here](https://nanobanana.io))

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd shein-clone
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up Environment Variables
Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/shein_clone"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here-generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# AI Try-On API (Nanobanana)
NANOBANANA_API_KEY="your-nanobanana-api-key"
NANOBANANA_API_URL="https://api.nanobanana.io/v1"

# Stripe (optional - for payment processing)
STRIPE_SECRET_KEY="your-stripe-secret-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"

# File Upload
NEXT_PUBLIC_MAX_FILE_SIZE=10485760
```

### Step 4: Set Up Database
```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed database with sample data
npx prisma db seed
```

### Step 5: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## 📱 Project Structure

```
shein-clone/
├── app/                      # Next.js 14 App Router
│   ├── api/                 # API routes
│   │   └── try-on/         # AI Try-On endpoint
│   ├── account/            # User account pages
│   ├── cart/               # Shopping cart
│   ├── checkout/           # Checkout process
│   ├── product/[id]/       # Product detail pages
│   ├── shop/               # Product catalog
│   ├── wishlist/           # Wishlist page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/              # React components
│   ├── home/               # Homepage components
│   ├── layout/             # Layout components (Header, Footer)
│   ├── products/           # Product components
│   │   └── AITryOn.tsx    # ⭐ AI Try-On feature
│   └── shop/               # Shop/catalog components
├── lib/                     # Utility functions
│   ├── api.ts              # API client
│   ├── db.ts               # Database client
│   ├── nanobanana.ts       # 🤖 Nanobanana API integration
│   ├── store.ts            # Zustand state management
│   └── utils.ts            # Helper functions
├── prisma/                  # Database schema
│   └── schema.prisma       # Prisma schema
├── types/                   # TypeScript types
│   └── index.ts
└── public/                  # Static assets
```

## 🎨 Key Components

### AI Try-On Component (`components/products/AITryOn.tsx`)
The core feature that enables virtual try-on:
- Image upload with validation (max 10MB)
- Real-time processing feedback
- Result display with download option
- Integrated into product detail pages

### Nanobanana API Integration (`lib/nanobanana.ts`)
Handles all AI try-on API calls:
- Image conversion to base64
- Category detection (tops, bottoms, dresses)
- Error handling and retries
- Result processing

## 🚀 Usage

### Using the AI Try-On Feature

1. **Browse Products** - Navigate to any product page
2. **Click "Try It On"** - Find the AI Try-On button on the product page
3. **Upload Your Photo** - Upload a clear, well-lit photo of yourself
   - Best results with full-body photos for dresses
   - Upper body photos work well for tops and jackets
4. **Generate** - Click "Generate Try-On" and wait 30-60 seconds
5. **View & Download** - See the result and download if you like it!

### Adding Products to Cart

1. Select size and color on the product page
2. Choose quantity
3. Click "Add to Cart"
4. View cart and proceed to checkout

## 🔧 API Routes

### POST `/api/try-on`
Process AI try-on requests

**Request:**
```
FormData:
- userImage: File
- productImage: string (URL)
- category: string (optional)
```

**Response:**
```json
{
  "success": true,
  "resultImage": "data:image/png;base64,...",
  "jobId": "uuid"
}
```

## 🗄️ Database Schema

Key models:
- **User** - Customer accounts
- **Product** - Product catalog
- **CartItem** - Shopping cart items
- **Order** - Customer orders
- **Review** - Product reviews
- **Wishlist** - Saved items
- **TryOn** - AI try-on history
- **Address** - Shipping addresses

## 🎯 Environment Setup for Nanobanana API

1. Sign up at [Nanobanana.io](https://nanobanana.io)
2. Get your API key from the dashboard
3. Add the API key to your `.env` file
4. The API automatically detects clothing categories
5. Supports: tops, bottoms, dresses, and full-body outfits

## 🌐 Deployment

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables on Vercel
Add all environment variables from `.env.example` in your Vercel project settings.

## 📝 Development

### Run Database Studio
```bash
npx prisma studio
```

### Build for Production
```bash
npm run build
npm start
```

### Lint Code
```bash
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- UI inspired by SHEIN
- AI Try-On powered by [Nanobanana](https://nanobanana.io)
- Icons by [Lucide](https://lucide.dev)
- Images from [Unsplash](https://unsplash.com)

## 🐛 Known Issues & Roadmap

### Current Limitations
- Mock product data (needs real database seeding)
- Authentication is placeholder (needs full NextAuth implementation)
- Payment integration is simulated (needs Stripe integration)

### Roadmap
- [ ] Add real product database
- [ ] Implement full authentication system
- [ ] Integrate Stripe payments
- [ ] Add product reviews and ratings functionality
- [ ] Implement admin dashboard
- [ ] Add email notifications
- [ ] Implement real-time inventory management
- [ ] Add more AI features (style recommendations, outfit matching)

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## ⚡ Performance Tips

- Images are optimized with Next.js Image component
- AI Try-On results are cached
- Database queries are optimized with Prisma
- Static pages are pre-rendered
- API routes use edge functions for speed

---

**Built with ❤️ using Next.js and AI**

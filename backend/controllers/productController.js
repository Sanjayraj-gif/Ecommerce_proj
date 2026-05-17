import asyncHandler from 'express-async-handler';
import Product from '../models/productModel.js';

const MOCK_PRODUCTS = [
  // Electronics
  {
    _id: '1',
    name: 'Airpods Pro Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
    description: 'Bluetooth technology lets you connect it with compatible devices wirelessly. High-quality audio meets active noise cancellation.',
    brand: 'Apple',
    category: 'Electronics',
    price: 249.99,
    countInStock: 10,
    rating: 4.8,
    numReviews: 120,
  },
  {
    _id: '2',
    name: 'iPhone 14 Pro 256GB',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=2070&auto=format&fit=crop',
    description: 'Introducing the iPhone 14 Pro. The revolutionary 48MP camera, Always-On display, and Dynamic Island make this the most powerful iPhone.',
    brand: 'Apple',
    category: 'Electronics',
    price: 999.99,
    countInStock: 7,
    rating: 4.8,
    numReviews: 35,
  },
  {
    _id: '3',
    name: 'Sony 4K OLED Smart TV 55"',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2070&auto=format&fit=crop',
    description: 'Immerse yourself in stunning 4K OLED visuals with Sony\'s Cognitive Processor XR for picture quality that thinks like humans.',
    brand: 'Sony',
    category: 'Electronics',
    price: 1299.99,
    countInStock: 5,
    rating: 4.7,
    numReviews: 22,
  },
  {
    _id: '4',
    name: 'MacBook Pro 16-inch M2 Max',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop',
    description: 'Supercharged by M2 Max, MacBook Pro takes its power and efficiency further than ever. Delivering exceptional performance whether it’s plugged in or not.',
    brand: 'Apple',
    category: 'Electronics',
    price: 3499.00,
    countInStock: 3,
    rating: 4.9,
    numReviews: 89,
  },
  {
    _id: '5',
    name: 'Sony Alpha a7 IV Mirrorless Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2070&auto=format&fit=crop',
    description: 'A true hybrid, the Alpha 7 IV has the resolution and AF performance that appeals to photographers alongside robust 4K video recording.',
    brand: 'Sony',
    category: 'Electronics',
    price: 2498.00,
    countInStock: 8,
    rating: 4.9,
    numReviews: 64,
  },

  // Fashion
  {
    _id: '6',
    name: 'Nike Air Max 270 React',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
    description: 'Engineered for all-day comfort with React foam midsole and the tallest Air unit in Nike history for unrivaled cushioning.',
    brand: 'Nike',
    category: 'Men',
    price: 159.99,
    countInStock: 15,
    rating: 4.4,
    numReviews: 67,
  },
  {
    _id: '7',
    name: 'Premium Leather Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2069&auto=format&fit=crop',
    description: 'Handcrafted Swiss movement timepiece with sapphire crystal glass, genuine Italian leather strap, and 50m water resistance.',
    brand: 'Zenith',
    category: 'Men',
    price: 349.99,
    countInStock: 8,
    rating: 4.7,
    numReviews: 29,
  },
  {
    _id: '8',
    name: 'Classic Denim Jacket',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=2070&auto=format&fit=crop',
    description: 'Timeless vintage wash denim jacket, an essential wardrobe staple for any season.',
    brand: 'Levi',
    category: 'Women',
    price: 89.50,
    countInStock: 20,
    rating: 4.6,
    numReviews: 73,
  },
  {
    _id: '9',
    name: 'Minimalist White Sneakers',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop',
    description: 'Clean, sleek, and exceptionally versatile. These premium leather white sneakers are designed for every occasion.',
    brand: 'Common Projects',
    category: 'Women',
    price: 425.00,
    countInStock: 12,
    rating: 4.5,
    numReviews: 41,
  },
  {
    _id: '10',
    name: 'Polarized Aviator Sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop',
    description: 'Classic aviator silhouette featuring polarized lenses that block glare and offer 100% UV protection.',
    brand: 'Ray-Ban',
    category: 'Accessories',
    price: 165.00,
    countInStock: 30,
    rating: 4.8,
    numReviews: 215,
  },

  // Home
  {
    _id: '11',
    name: 'Ergonomic Office Chair',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=2073&auto=format&fit=crop',
    description: 'Premium lumbar support chair with adjustable armrests, breathable mesh back, and 4D customizable settings for all-day comfort.',
    brand: 'Herman Miller',
    category: 'Home',
    price: 499.99,
    countInStock: 6,
    rating: 4.8,
    numReviews: 41,
  },
  {
    _id: '12',
    name: 'Minimalist Ceramic Vase',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=2070&auto=format&fit=crop',
    description: 'Add a touch of elegance to your home with this beautiful handcrafted ceramic vase, perfect for any living space.',
    brand: 'Artisan',
    category: 'Home',
    price: 45.00,
    countInStock: 25,
    rating: 4.6,
    numReviews: 18,
  },
  {
    _id: '13',
    name: 'Smart Coffee Maker',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=2057&auto=format&fit=crop',
    description: 'Wi-Fi enabled smart coffee maker. Schedule your brew from your phone and wake up to the perfect cup of coffee every morning.',
    brand: 'Breville',
    category: 'Home',
    price: 299.99,
    countInStock: 14,
    rating: 4.7,
    numReviews: 56,
  },
  {
    _id: '14',
    name: 'Linen Duvet Cover Set',
    image: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?q=80&w=2070&auto=format&fit=crop',
    description: '100% French flax linen duvet cover set. Garment washed for ultimate softness, keeping you cool in summer and warm in winter.',
    brand: 'Brooklinen',
    category: 'Home',
    price: 220.00,
    countInStock: 18,
    rating: 4.9,
    numReviews: 142,
  },
  {
    _id: '15',
    name: 'Aromatherapy Essential Oil Diffuser',
    image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=1974&auto=format&fit=crop',
    description: 'Ultrasonic essential oil diffuser with ambient LED lighting and auto shut-off, bringing tranquility to your living space.',
    brand: 'Vitruvi',
    category: 'Home',
    price: 119.00,
    countInStock: 22,
    rating: 4.5,
    numReviews: 87,
  },

  // Sports
  {
    _id: '16',
    name: 'Professional Yoga Mat',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=2080&auto=format&fit=crop',
    description: 'Non-slip, eco-friendly premium yoga mat for the ultimate comfort and stability during your practice.',
    brand: 'ZenFlow',
    category: 'Sports',
    price: 65.00,
    countInStock: 30,
    rating: 4.9,
    numReviews: 54,
  },
  {
    _id: '17',
    name: 'Adjustable Dumbbell Set',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=2071&auto=format&fit=crop',
    description: 'Space-saving adjustable dumbbells replacing 15 sets of weights. Perfect for home workouts.',
    brand: 'FitMaster',
    category: 'Sports',
    price: 399.99,
    countInStock: 4,
    rating: 4.7,
    numReviews: 88,
  },
  {
    _id: '18',
    name: 'Carbon Fiber Road Bike',
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=2022&auto=format&fit=crop',
    description: 'Ultra-lightweight carbon fiber frame road bicycle with Shimano Ultegra groupset, designed for competitive racing and speed.',
    brand: 'Trek',
    category: 'Sports',
    price: 2899.00,
    countInStock: 2,
    rating: 4.9,
    numReviews: 12,
  },
  {
    _id: '19',
    name: 'Smart Fitness Mirror',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
    description: 'Interactive home gym disguised as an elegant full-length mirror. Stream thousands of live and on-demand fitness classes.',
    brand: 'Mirror',
    category: 'Sports',
    price: 1495.00,
    countInStock: 5,
    rating: 4.6,
    numReviews: 34,
  },
  {
    _id: '20',
    name: 'Massage Gun Deep Tissue',
    image: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?q=80&w=1974&auto=format&fit=crop',
    description: 'Quiet, powerful percussion massage gun to relieve muscle tension, improve mobility, and accelerate recovery.',
    brand: 'Therabody',
    category: 'Sports',
    price: 299.00,
    countInStock: 16,
    rating: 4.8,
    numReviews: 245,
  },

  // Beauty
  {
    _id: '21',
    name: 'Luxury Skincare Set',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop',
    description: 'Complete daily skincare routine featuring organic ingredients for a glowing, youthful complexion.',
    brand: 'Aura',
    category: 'Beauty',
    price: 120.00,
    countInStock: 12,
    rating: 4.8,
    numReviews: 42,
  },
  {
    _id: '22',
    name: 'Matte Liquid Lipstick',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=2015&auto=format&fit=crop',
    description: 'Long-lasting, transfer-proof matte liquid lipstick available in vibrant shades.',
    brand: 'Lumina',
    category: 'Beauty',
    price: 22.99,
    countInStock: 50,
    rating: 4.5,
    numReviews: 156,
  },
  {
    _id: '23',
    name: 'Premium Makeup Brush Set',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop',
    description: '14-piece professional makeup brush set featuring ultra-soft synthetic bristles and an elegant carrying case.',
    brand: 'Sephora',
    category: 'Beauty',
    price: 85.00,
    countInStock: 25,
    rating: 4.7,
    numReviews: 112,
  },
  {
    _id: '24',
    name: 'Hydrating Facial Serum',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=2053&auto=format&fit=crop',
    description: 'Intensively hydrating hyaluronic acid serum that plumps skin, smooths fine lines, and restores radiance.',
    brand: 'Glossier',
    category: 'Beauty',
    price: 48.00,
    countInStock: 40,
    rating: 4.9,
    numReviews: 320,
  },
  {
    _id: '25',
    name: 'Eau de Parfum - Signature',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop',
    description: 'An alluring signature fragrance combining notes of bergamot, jasmine, and warm vanilla for a captivating scent.',
    brand: 'Chanel',
    category: 'Beauty',
    price: 135.00,
    countInStock: 10,
    rating: 4.8,
    numReviews: 89,
  },
  {
    _id: '26',
    name: 'Designer Sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop',
    description: 'Luxury polarized sunglasses with 100% UV protection and an elegant gold frame.',
    brand: 'Ray-Ban',
    category: 'Accessories',
    price: 185.00,
    countInStock: 20,
    rating: 4.7,
    numReviews: 124,
  },
  {
    _id: '27',
    name: 'Smart Watch Series 8',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=2000&auto=format&fit=crop',
    description: 'Advanced health monitoring, fitness tracking, and cellular connectivity on your wrist.',
    brand: 'Apple',
    category: 'Electronics',
    price: 399.00,
    countInStock: 15,
    rating: 4.9,
    numReviews: 312,
  },
  {
    _id: '28',
    name: 'Leather Crossbody Bag',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop',
    description: 'Genuine Italian leather crossbody bag with multiple compartments and adjustable strap.',
    brand: 'Gucci',
    category: 'Accessories',
    price: 850.00,
    countInStock: 5,
    rating: 4.6,
    numReviews: 45,
  }
];

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  console.log('USE_MOCK_DATA:', process.env.USE_MOCK_DATA);
  if (process.env.USE_MOCK_DATA === 'true') {
    let filteredProducts = MOCK_PRODUCTS;
    const keyword = req.query.keyword;
    
    if (keyword) {
      filteredProducts = MOCK_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(keyword.toLowerCase()) || 
        p.category.toLowerCase().includes(keyword.toLowerCase())
      );
    }
    
    return res.json({ products: filteredProducts, page: 1, pages: 1 });
  }

  const pageSize = 8;
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword
    ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const count = await Product.countDocuments({ ...keyword });
  const products = await Product.find({ ...keyword })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({ products, page, pages: Math.ceil(count / pageSize) });
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  if (process.env.USE_MOCK_DATA === 'true') {
    const product = MOCK_PRODUCTS.find((p) => p._id === req.params.id);
    if (product) {
      return res.json(product);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  }
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.remove();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    name: 'Sample name',
    price: 0,
    user: req.user._id,
    image: '/images/sample.jpg',
    brand: 'Sample brand',
    category: 'Sample category',
    countInStock: 0,
    numReviews: 0,
    description: 'Sample description',
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    price,
    description,
    image,
    brand,
    category,
    countInStock,
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name;
    product.price = price;
    product.description = description;
    product.image = image;
    product.brand = brand;
    product.category = category;
    product.countInStock = countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('Product already reviewed');
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);

    product.numReviews = product.reviews.length;

    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Review added' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Get top rated products
// @route   GET /api/products/top
// @access  Public
const getTopProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(3);

  res.json(products);
});

export {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
  getTopProducts,
};

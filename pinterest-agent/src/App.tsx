import { useState, useEffect } from 'react'
import './App.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Sparkles, Copy, Download, History, Settings, TrendingUp } from 'lucide-react'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'

interface Post {
  id: string
  title: string
  description: string
  hashtags: string[]
  category: string
  date: string
}

const categories = [
  'Fashion & Beauty',
  'Home & Garden',
  'Health & Wellness',
  'Technology',
  'Food & Recipes',
  'Travel',
  'Fitness',
  'DIY & Crafts',
  'Parenting',
  'Finance'
]

const generatePost = (category: string, keywords: string): Post => {
  const templates = {
    'Fashion & Beauty': {
      titles: [
        '10 Must-Have Fashion Essentials for This Season',
        'Transform Your Look with These Beauty Products',
        'Trending Style Guide: What to Wear Now',
        'Affordable Fashion Finds You Need to See',
        'Beauty Routine Essentials for Glowing Skin'
      ],
      descriptions: [
        'Discover the latest fashion trends that will elevate your wardrobe. These carefully curated pieces combine style and affordability, perfect for any occasion. Click to explore our top picks and transform your look today!',
        'Upgrade your beauty routine with these game-changing products. From skincare to makeup, find everything you need to look and feel your best. Shop now and save with our exclusive deals!',
        'Get ready to turn heads with these stunning fashion pieces. Whether you\'re dressing up or keeping it casual, these versatile items are must-haves for your closet. Limited time offers available!'
      ],
      hashtags: ['fashion', 'style', 'beauty', 'ootd', 'fashionista', 'shopping', 'deals', 'affiliate', 'musthave', 'trending']
    },
    'Home & Garden': {
      titles: [
        'Transform Your Space with These Home Decor Ideas',
        'Garden Essentials for a Beautiful Outdoor Space',
        'Smart Home Organization Solutions',
        'Cozy Home Accessories You\'ll Love',
        'DIY Home Improvement Made Easy'
      ],
      descriptions: [
        'Create the home of your dreams with these amazing decor pieces. From modern minimalist to cozy farmhouse, find the perfect items to match your style. Shop our curated collection now!',
        'Make your garden the envy of the neighborhood with these essential tools and accessories. Everything you need for a thriving outdoor space at unbeatable prices. Start shopping today!',
        'Organize your home like a pro with these clever storage solutions. Maximize space and minimize clutter with our top-rated products. Transform your living space now!'
      ],
      hashtags: ['homedecor', 'interiordesign', 'garden', 'homeimprovement', 'organization', 'diy', 'shopping', 'affiliate', 'homestyle', 'decor']
    },
    'Health & Wellness': {
      titles: [
        'Essential Wellness Products for a Healthier You',
        'Top-Rated Health Supplements and Vitamins',
        'Self-Care Must-Haves for Your Daily Routine',
        'Natural Wellness Solutions That Actually Work',
        'Boost Your Health with These Amazing Products'
      ],
      descriptions: [
        'Invest in your health with these top-rated wellness products. From supplements to fitness gear, find everything you need to feel your best. Shop now and start your wellness journey!',
        'Discover natural solutions for better health and vitality. These carefully selected products support your wellness goals and fit seamlessly into your lifestyle. Exclusive deals available!',
        'Take control of your health with these essential wellness items. Backed by reviews and proven results, these products deliver real benefits. Start shopping today!'
      ],
      hashtags: ['wellness', 'health', 'selfcare', 'fitness', 'healthy', 'lifestyle', 'supplements', 'affiliate', 'wellbeing', 'natural']
    },
    'Technology': {
      titles: [
        'Latest Tech Gadgets You Need to See',
        'Smart Home Devices That Make Life Easier',
        'Top Tech Accessories for Your Devices',
        'Innovative Gadgets for Tech Lovers',
        'Must-Have Electronics at Great Prices'
      ],
      descriptions: [
        'Stay ahead of the curve with these cutting-edge tech products. From smart home devices to productivity tools, find the latest innovations at amazing prices. Shop now!',
        'Upgrade your tech game with these must-have gadgets and accessories. Perfect for work, play, and everything in between. Limited time deals available!',
        'Discover the technology that will transform your daily routine. These top-rated products combine functionality with style. Don\'t miss out on these exclusive offers!'
      ],
      hashtags: ['technology', 'gadgets', 'tech', 'electronics', 'innovation', 'smarthome', 'techlife', 'affiliate', 'deals', 'musthave']
    },
    'Food & Recipes': {
      titles: [
        'Kitchen Essentials for Home Chefs',
        'Must-Have Cooking Tools and Gadgets',
        'Gourmet Ingredients for Amazing Meals',
        'Baking Supplies Every Baker Needs',
        'Meal Prep Made Easy with These Tools'
      ],
      descriptions: [
        'Elevate your cooking with these essential kitchen tools and ingredients. From beginner to expert, find everything you need to create delicious meals. Shop our collection now!',
        'Make cooking easier and more enjoyable with these top-rated kitchen gadgets. Save time and create restaurant-quality dishes at home. Exclusive deals available!',
        'Stock your kitchen with these must-have items for culinary success. Quality tools and ingredients that make every meal special. Start shopping today!'
      ],
      hashtags: ['cooking', 'kitchen', 'recipes', 'foodie', 'baking', 'chef', 'kitchentools', 'affiliate', 'homecooking', 'culinary']
    },
    'Travel': {
      titles: [
        'Travel Essentials for Your Next Adventure',
        'Must-Have Luggage and Travel Accessories',
        'Smart Travel Gear for Modern Explorers',
        'Packing Essentials for Every Trip',
        'Travel Comfort Items You Need'
      ],
      descriptions: [
        'Make your next trip unforgettable with these travel essentials. From luggage to accessories, find everything you need for comfortable and stylish travel. Shop now!',
        'Travel smarter with these innovative products designed for modern adventurers. Durable, practical, and stylish items at great prices. Start exploring today!',
        'Pack like a pro with these must-have travel accessories. Whether you\'re going near or far, these items will make your journey more enjoyable. Limited offers available!'
      ],
      hashtags: ['travel', 'wanderlust', 'adventure', 'luggage', 'travelgear', 'explore', 'vacation', 'affiliate', 'traveltips', 'journey']
    },
    'Fitness': {
      titles: [
        'Fitness Equipment for Your Home Gym',
        'Workout Essentials to Reach Your Goals',
        'Top-Rated Fitness Gear and Accessories',
        'Get Fit with These Amazing Products',
        'Home Workout Must-Haves'
      ],
      descriptions: [
        'Build your dream home gym with these essential fitness products. From weights to yoga mats, find everything you need to stay active and healthy. Shop now!',
        'Achieve your fitness goals with these top-rated workout essentials. Quality equipment that delivers results at prices you\'ll love. Start your fitness journey today!',
        'Transform your fitness routine with these must-have products. Whether you\'re a beginner or pro, find the perfect gear for your workouts. Exclusive deals available!'
      ],
      hashtags: ['fitness', 'workout', 'gym', 'exercise', 'health', 'fitlife', 'training', 'affiliate', 'homegym', 'fitnessgear']
    },
    'DIY & Crafts': {
      titles: [
        'Crafting Supplies for Creative Projects',
        'DIY Tools Every Maker Needs',
        'Art Supplies for Your Next Masterpiece',
        'Crafting Essentials at Great Prices',
        'Creative Tools for DIY Enthusiasts'
      ],
      descriptions: [
        'Unleash your creativity with these essential crafting supplies. From beginner projects to advanced creations, find everything you need. Shop our collection now!',
        'Make your DIY dreams come true with these quality tools and materials. Perfect for any project, big or small. Exclusive deals available today!',
        'Stock up on crafting essentials and bring your ideas to life. High-quality supplies at affordable prices for all your creative needs. Start creating now!'
      ],
      hashtags: ['diy', 'crafts', 'handmade', 'creative', 'crafting', 'maker', 'art', 'affiliate', 'craftsupplies', 'diyprojects']
    },
    'Parenting': {
      titles: [
        'Parenting Essentials for Modern Families',
        'Must-Have Baby and Kids Products',
        'Smart Solutions for Busy Parents',
        'Top-Rated Parenting Products',
        'Make Parenting Easier with These Items'
      ],
      descriptions: [
        'Simplify parenting with these essential products for babies and kids. From safety to fun, find everything you need for your growing family. Shop now!',
        'Discover products that make parenting easier and more enjoyable. Quality items trusted by parents everywhere at prices you\'ll love. Start shopping today!',
        'Give your kids the best with these top-rated parenting products. Safe, practical, and designed with families in mind. Exclusive deals available!'
      ],
      hashtags: ['parenting', 'kids', 'baby', 'family', 'mom', 'dad', 'parenthood', 'affiliate', 'babyproducts', 'parentlife']
    },
    'Finance': {
      titles: [
        'Financial Tools for Smart Money Management',
        'Investment Resources You Need to Know',
        'Money-Saving Products and Services',
        'Financial Planning Made Simple',
        'Build Wealth with These Resources'
      ],
      descriptions: [
        'Take control of your finances with these essential tools and resources. From budgeting to investing, find everything you need for financial success. Learn more now!',
        'Achieve your financial goals with these trusted products and services. Smart solutions for saving, investing, and building wealth. Start your journey today!',
        'Make smarter money decisions with these top-rated financial resources. Whether you\'re saving or investing, find the right tools for your goals. Explore now!'
      ],
      hashtags: ['finance', 'money', 'investing', 'savings', 'wealth', 'financial', 'budget', 'affiliate', 'moneymanagement', 'financialfreedom']
    }
  }

  const template = templates[category as keyof typeof templates] || templates['Fashion & Beauty']
  const title = template.titles[Math.floor(Math.random() * template.titles.length)]
  const description = template.descriptions[Math.floor(Math.random() * template.descriptions.length)]
  
  let hashtags = [...template.hashtags]
  if (keywords) {
    const keywordList = keywords.split(',').map(k => k.trim().toLowerCase().replace(/\s+/g, ''))
    hashtags = [...new Set([...keywordList, ...hashtags])].slice(0, 15)
  }

  return {
    id: Date.now().toString(),
    title,
    description,
    hashtags: hashtags.slice(0, 15),
    category,
    date: new Date().toLocaleDateString()
  }
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  const [keywords, setKeywords] = useState('')
  const [currentPost, setCurrentPost] = useState<Post | null>(null)
  const [postHistory, setPostHistory] = useState<Post[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('pinterest-posts')
    if (saved) {
      setPostHistory(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (postHistory.length > 0) {
      localStorage.setItem('pinterest-posts', JSON.stringify(postHistory))
    }
  }, [postHistory])

  const handleGenerate = () => {
    const post = generatePost(selectedCategory, keywords)
    setCurrentPost(post)
    setPostHistory(prev => [post, ...prev].slice(0, 50))
    toast.success('New post generated!')
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const downloadPost = (post: Post) => {
    const content = `${post.title}\n\n${post.description}\n\n${post.hashtags.map(h => '#' + h).join(' ')}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pinterest-post-${post.id}.txt`
    a.click()
    toast.success('Post downloaded!')
  }

  const formatPostText = (post: Post) => {
    return `${post.title}\n\n${post.description}\n\n${post.hashtags.map(h => '#' + h).join(' ')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Toaster />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-10 h-10 text-pink-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Pinterest Affiliate Post Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Generate engaging Pinterest posts for your affiliate marketing campaigns
          </p>
        </div>

        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="generate" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Generate
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Post Settings
                </CardTitle>
                <CardDescription>
                  Configure your Pinterest post parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger id="category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">Keywords (comma-separated, optional)</Label>
                  <Input
                    id="keywords"
                    placeholder="e.g., summer, sale, trending"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                  />
                </div>

                <Button 
                  onClick={handleGenerate} 
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                  size="lg"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Post
                </Button>
              </CardContent>
            </Card>

            {currentPost && (
              <Card className="shadow-lg border-2 border-pink-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{currentPost.title}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{currentPost.date}</span>
                        <Badge variant="secondary">{currentPost.category}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-semibold mb-2 block">Description</Label>
                    <p className="text-gray-700 leading-relaxed">{currentPost.description}</p>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-semibold mb-2 block">Hashtags</Label>
                    <div className="flex flex-wrap gap-2">
                      {currentPost.hashtags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-sm">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-semibold mb-2 block">Full Post Text</Label>
                    <Textarea
                      value={formatPostText(currentPost)}
                      readOnly
                      className="min-h-32 font-mono text-sm"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => copyToClipboard(formatPostText(currentPost))}
                      variant="outline"
                      className="flex-1"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Post
                    </Button>
                    <Button
                      onClick={() => downloadPost(currentPost)}
                      variant="outline"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {postHistory.length === 0 ? (
              <Card className="shadow-lg">
                <CardContent className="py-12 text-center">
                  <History className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500 text-lg">No posts generated yet</p>
                  <p className="text-gray-400 text-sm mt-2">
                    Generate your first post to see it here
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Post History</h2>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {postHistory.length} posts
                  </Badge>
                </div>
                {postHistory.map((post) => (
                  <Card key={post.id} className="shadow-md hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl">{post.title}</CardTitle>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                            <Badge variant="secondary">{post.category}</Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-gray-700 text-sm line-clamp-2">{post.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {post.hashtags.slice(0, 8).map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                        {post.hashtags.length > 8 && (
                          <Badge variant="outline" className="text-xs">
                            +{post.hashtags.length - 8} more
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button
                          onClick={() => copyToClipboard(formatPostText(post))}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </Button>
                        <Button
                          onClick={() => downloadPost(post)}
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <Card className="mt-8 shadow-lg bg-gradient-to-r from-pink-100 to-purple-100">
          <CardContent className="py-6">
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">Daily Post Reminder</h3>
              <p className="text-sm text-gray-600">
                Generate fresh content daily to keep your Pinterest audience engaged and boost your affiliate sales!
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-3">
                <Calendar className="w-4 h-4" />
                <span>Posts are saved locally in your browser</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App

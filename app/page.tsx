"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Star, 
  Sparkles, 
  Award,
  Users,
  Heart,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Quote,
  TrendingUp,
  ChevronDown
} from 'lucide-react';
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

const homeProducts = [
  {
    id: 'chilli',
    name: 'Chilli Powder',
    image: '/chili.PNG',
    description: 'Bold, fiery, and full of flavor — stone-ground from sun-dried red chillies.',
    fromPrice: 111,
  },
  {
    id: 'kashmiri-chilli',
    name: 'Kashmiri Chilli Powder',
    image: '/kashmiri.PNG',
    description: 'Deep red color with a mild, smoky heat — perfect for vibrant color without overwhelming spice.',
    fromPrice: 205,
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    image: '/coriander.PNG',
    description: 'Warm, citrusy, and earthy — a kitchen staple ground fresh for maximum aroma.',
    fromPrice: 150,
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    image: '/turmeric.JPG',
    description: 'Rich golden turmeric with earthy depth, milled the traditional way.',
    fromPrice: 87,
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    image: '/garam-masala.PNG',
    description: 'A fragrant blend of roasted whole spices, ground fresh in small batches.',
    fromPrice: 175,
  },
  {
    id: 'puttu-powder',
    name: 'Steamed Puttu Powder',
    image: '/puttu-powder.jpg',
    description: 'Puttu powder for soft, fluffy steamed puttu — made at our family mill in Angamaly, Kerala.',
    fromPrice: 102,
  },
  {
    id: 'spice-box',
    name: 'Spice Box Combo',
    image: '/spice-box_1.jpg',
    description: 'Chilli Powder, Kashmiri Chilli, Coriander, Turmeric and Garam Masala — 250g each, all included.',
    fromPrice: 2000,
  },
];

// Navbar
function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2C1810]/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo.png" 
              alt="Vareeth & Co. Logo" 
              className="h-14 w-14 object-contain"
            />
            <span className="text-xl font-bold text-white">Vareeth & Co.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors">Home</button>
            <Link href="/about" className="text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors">About</Link>
            <button onClick={() => scrollToSection('testimonials')} className="text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors">Contact</button>
          </div>
          
         <Link href="/shop">
  <Button className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#2C1810] font-semibold">
    Shop Now
  </Button>
</Link>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2C1810] via-[#4A3428] to-[#2C1810]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#D4AF37] blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#8B6F47] blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-sm font-medium">Premium Spice Collection</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance">
              Legacy In 
              <span className="block text-[#D4AF37]">Every Spoon</span>
            </h1>

            <p className="text-xl text-[#F5F1E8]/80 mb-8 max-w-2xl mx-auto lg:mx-0 text-pretty">
              Authentic spices, freshly manufactured and packed after every order, with{' '}
              <span className="text-[#D4AF37] font-semibold">
                the manufacturing date matching your order date
              </span>{' '}
              for guaranteed freshness. Sealed in a premium, protective stand-up zip-lock pouch to preserve freshness, aroma, and flavour.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/shop">
  <Button 
    size="lg" 
    className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#2C1810] font-semibold text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
  >
    Shop Collection
    <ArrowRight className="ml-2 w-5 h-5" />
  </Button>
</Link>
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 font-semibold text-lg px-8 py-6 h-auto"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/hero.PNG"
                alt="Premium Spices"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/60 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-xl"
            >
              <img src="/images/logo.png" alt="Vareeth & Co." className="w-8 h-8 object-contain" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Products Section
function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-[#2C1810]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#D4AF37]/20 rounded-full px-4 py-2 mb-4"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-medium">Our Collection</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            Our Spices
          </h2>
          <p className="text-xl text-[#F5F1E8]/70 max-w-2xl mx-auto">
            Stone-ground, small-batch spices from our family mill in Angamaly, Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {homeProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[#4A3428] border-[#8B6F47]/20 h-full overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
                  <p className="text-[#A89080] text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#D4AF37] font-bold text-lg">From ₹{product.fromPrice}</span>
                    <Link href={`/shop?add=${product.id}`}>
                      <Button className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#2C1810] font-semibold">
                        Buy Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Proof Section
function ProofSection() {
  const stats = [
    { icon: <Users className="w-6 h-6" />, value: "100%", label: "Pure and Natural" },
    { icon: <Award className="w-6 h-6" />, value: "100+", label: "Premium Spices" },
    { icon: <Star className="w-6 h-6" />, value: "4.9", label: "Average Rating" },
    { icon: <Heart className="w-6 h-6" />, value: "98%", label: "Satisfaction Rate" }
  ];

  return (
    <section id="about" className="py-20 bg-[#F5F1E8]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-[#8B6F47]/10 rounded-full flex items-center justify-center text-[#8B6F47]">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-[#2C1810] mb-2">{stat.value}</div>
              <div className="text-[#A89080]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch('/api/get-reviews')
      .then((res) => res.json())
      .then((data) => setReviews(data.reviews || []));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !reviewText) return;
    setSubmitting(true);

    await fetch('/api/submit-review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer_name: name, rating, review_text: reviewText }),
    });

    setSubmitting(false);
    setSubmitted(true);
    setName('');
    setReviewText('');
    setRating(5);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#2C1810] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#D4AF37]/20 rounded-full px-4 py-2 mb-4"
          >
            <Quote className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-medium">Reviews</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-xl text-[#F5F1E8]/70 max-w-2xl mx-auto">
            Real reviews from real customers
          </p>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-[#4A3428] border-[#8B6F47]/20 h-full">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-[#F5F1E8] mb-6 italic">&quot;{review.review_text}&quot;</p>
                  <div className="font-semibold text-white">{review.customer_name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-[#F5F1E8]/60 mb-12">Be the first to leave a review!</p>
        )}

        <div className="max-w-md mx-auto text-center">
          {!showForm && (
            <Button onClick={() => setShowForm(true)} className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#2C1810] font-semibold">
              Write a Review
            </Button>
          )}

          {showForm && !submitted && (
            <form onSubmit={handleSubmit} className="text-left space-y-4 mt-6">
              <Input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-white text-[#2C1810]"
              />
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="focus:outline-none"
                  >
                    <Star className={`w-7 h-7 ${n <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#8B6F47]'}`} />
                  </button>
                ))}
              </div>
              <Textarea
                placeholder="Tell us about your experience..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                required
                className="bg-white text-[#2C1810] min-h-[100px]"
              />
              <Button type="submit" disabled={submitting} className="w-full bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#2C1810] font-semibold">
                {submitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </form>
          )}

          {submitted && (
            <p className="text-[#D4AF37] mt-6">Thank you! Your review will appear once approved.</p>
          )}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What makes your spices premium quality?",
      answer: "Our spices are sourced directly from the finest farms worldwide, ensuring maximum freshness and flavor. Each batch is carefully tested and packaged to preserve its natural oils and aromas."
    },
    {
      question: "How long do the spices stay fresh?",
      answer: "When stored properly in a cool, dry place, our spices maintain their peak flavor for 12-18 months. We recommend using them within this timeframe for the best culinary experience."
    },
    {
      question: "Can I customize my subscription?",
      answer: "Absolutely! You can customize your subscription at any time, choosing specific spices, adjusting delivery frequency, or pausing your subscription when needed."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location, but we ensure your spices arrive fresh and in perfect condition."
    },
    {
      question: "What if I'm not satisfied with my purchase?",
      answer: "We offer a 100% satisfaction guarantee. If you're not completely happy with your purchase, contact us within 30 days for a full refund or replacement."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#F5F1E8]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#8B6F47]/10 rounded-full px-4 py-2 mb-4"
          >
            <TrendingUp className="w-4 h-4 text-[#8B6F47]" />
            <span className="text-[#8B6F47] font-medium">FAQ</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C1810] mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-[#A89080]">
            Everything you need to know about our premium spices
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="border-2 border-[#A89080]/20 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-[#8B6F47]/5 transition-colors"
                >
                  <span className="font-semibold text-lg text-[#2C1810]">{faq.question}</span>
                  <ChevronDown 
                    className={cn(
                      "w-5 h-5 text-[#8B6F47] transition-transform",
                      openIndex === index && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-[#A89080]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch('https://formspree.io/f/xaqkppqa', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setIsSubmitted(true);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-[#2C1810] mb-6">Get in Touch</h2>
            <p className="text-[#A89080] mb-8">
              Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#8B6F47]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#8B6F47]" />
                </div>
                <div>
                  <div className="font-semibold text-[#2C1810] mb-1">Email</div>
                  <div className="text-[#A89080]">vareethco@gmail.com</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#8B6F47]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#8B6F47]" />
                </div>
                <div>
                  <div className="font-semibold text-[#2C1810] mb-1">Phone</div>
                  <div className="text-[#A89080]">+91 94003 09291</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#8B6F47]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#8B6F47]" />
                </div>
                <div>
                  <div className="font-semibold text-[#2C1810] mb-1">Address</div>
                  <div className="text-[#A89080]">Avees flour mill, Opp. St. Joseph High School, Angamaly</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-[#A89080]/20">
              <CardContent className="p-8">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-[#2C1810] mb-2">Message Sent!</h3>
                    <p className="text-[#A89080]">Thank you for reaching out. We&apos;ll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C1810] mb-2">
                        Name
                      </label>
                      <Input
                        name="name"
                        required
                        className="border-[#A89080]/30 focus:border-[#8B6F47]"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2C1810] mb-2">
                        Email
                      </label>
                      <Input
                        type="email"
                        name="email"
                        required
                        className="border-[#A89080]/30 focus:border-[#8B6F47]"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2C1810] mb-2">
                        Message
                      </label>
                      <Textarea
                        name="message"
                        required
                        className="border-[#A89080]/30 focus:border-[#8B6F47] min-h-[120px]"
                        placeholder="Tell us how we can help..."
                      />
                    </div>

                    {error && (
                      <p className="text-red-600 text-sm">Something went wrong sending your message. Please try again or email us directly.</p>
                    )}

                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#8B6F47] hover:bg-[#8B6F47]/90 text-white font-semibold disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer Section
function FooterSection() {
  return (
    <footer className="bg-[#2C1810] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo.png" alt="Vareeth & Co." className="w-8 h-8 object-contain" />
              <span className="text-2xl font-bold">Vareeth & Co.</span>
            </div>
            <p className="text-[#F5F1E8]/70">
              Premium artisanal spices for the discerning home chef.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Products</h3>
            <ul className="space-y-2 text-[#F5F1E8]/70">
              <li><Link href="/shop" className="hover:text-[#D4AF37] transition-colors">Spice Collections</Link></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Gift Sets</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Subscriptions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Company</h3>
            <ul className="space-y-2 text-[#F5F1E8]/70">
              <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">Our Story</Link></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-[#D4AF37]">Support</h3>
            <ul className="space-y-2 text-[#F5F1E8]/70">
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact</a></li>
              <li><a href="#faq" className="hover:text-[#D4AF37] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Shipping</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#8B6F47]/20 pt-8 text-center text-[#F5F1E8]/70">
          <p>&copy; 2024 Vareeth & Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Main Component
export default function SpicePowderWebsite() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <ProofSection />
      <ReviewsSection />
      <FAQSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}

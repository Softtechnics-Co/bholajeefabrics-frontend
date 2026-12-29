'use client'

import { useState } from 'react'
import Breadcrumb from '@/components/Breadcrumb'
import SearchBar from '@/components/SearchBar'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    category: 'Products & Fabrics',
    items: [
      {
        question: 'What does BholaJee Fabrics sell?',
        answer:
          "BholaJee Fabrics specialises in men's shalwar kameez and fine suiting. Our collection includes premium suiting fabrics, designer collars and details, casual & everyday wear, festive & wedding collections, and accessories & finishing touches."
      },
      {
        question: 'Will the product look exactly like the pictures on the website?',
        answer:
          "We try our best to show true colours and texture in every photo. Slight variations can occur depending on your screen settings and lighting, so a shade may look a little different in person."
      },
      {
        question: 'How do I choose the right size or fabric quantity?',
        answer:
          'Each product page lists the available sizes and options. If you are unsure about size or how much fabric you need, message us on WhatsApp before ordering and we will guide you.'
      },
      {
        question: 'Do you offer tailoring?',
        answer:
          'Please contact us on WhatsApp to ask about tailoring and stitching for a specific fabric or product. Availability and timing are confirmed directly by our team.'
      },
      {
        question: 'How should I care for my fabric or shalwar kameez?',
        answer:
          'Follow the care instructions given on the product or label. Washing, wearing or damaging a product makes it ineligible for exchange, so please inspect it carefully when it is delivered.'
      }
    ]
  },
  {
    category: 'Order Placing',
    items: [
      {
        question: 'How do I place an order?',
        answer:
          'Add items to your cart, click "Proceed to Checkout", fill in your name, phone number and delivery address, and confirm the order. Note your Order ID — you will need it to track your parcel.'
      },
      {
        question: 'Can I cancel my order?',
        answer:
          'You can cancel your order within 24 hours of placing it. Please contact us on WhatsApp with your Order ID as soon as possible.'
      },
      {
        question: 'Can I change or add items to an existing order?',
        answer:
          'Once an order has been placed we cannot add items or combine orders. If you need changes, please cancel within 24 hours and place a new order with the items you want.'
      },
      {
        question: 'Can I pre-order an item?',
        answer:
          'You can only order items that show as available on our website. Pre-orders are not currently supported.'
      },
      {
        question: 'Do you offer discount coupons?',
        answer:
          'Yes, we occasionally run offers. If you have a coupon code, enter it on the checkout page and the discount will be applied to your order. Listed prices are final and not negotiable.'
      }
    ]
  },
  {
    category: 'Delivery',
    items: [
      {
        question: 'Where do you deliver?',
        answer:
          'We currently deliver within Sindh only, including Karachi and major cities across the province.'
      },
      {
        question: 'What is the delivery time?',
        answer:
          'Karachi: 1–2 business days. Other cities in Sindh: 3–5 business days.'
      },
      {
        question: 'What are the delivery charges?',
        answer:
          'A flat delivery fee of Rs. 300 is applied to all orders.'
      },
      {
        question: 'How do I check my delivery status?',
        answer:
          'Use the "Track Order" page on our website and enter the Order ID / Tracking Number you received when placing your order.'
      },
      {
        question: 'What if I am unavailable at the time of delivery?',
        answer:
          'Our courier will contact you on the phone number given in your order. Please make sure your mobile number and full address are correct so the parcel reaches you without delay.'
      }
    ]
  },
  {
    category: 'Payment (Cash on Delivery)',
    items: [
      {
        question: 'What payment methods are available?',
        answer:
          'We currently accept Cash on Delivery (COD) only. You pay the amount in cash when your order is delivered.'
      },
      {
        question: 'Are there any extra charges for COD?',
        answer:
          'No. The only additional charge is the flat Rs. 300 delivery fee.'
      },
      {
        question: 'Are prices negotiable?',
        answer:
          'All prices on the website — whether discounted or not — are final and non-negotiable.'
      }
    ]
  },
  {
    category: 'Exchange Policy',
    items: [
      {
        question: 'Can I return or get a refund for my order?',
        answer:
          'We offer exchange only — there are no returns or refunds.'
      },
      {
        question: 'When is an exchange accepted?',
        answer:
          'An exchange is accepted when the wrong size or an incorrect product was delivered.'
      },
      {
        question: 'When is an exchange not accepted?',
        answer:
          'Exchange is not possible if the product has been used, worn or washed, the tag or label has been removed, the product is damaged through mishandling, or the request is made more than 5–6 days after delivery.'
      },
      {
        question: 'How do I request an exchange?',
        answer:
          'Contact us on WhatsApp within 5–6 days of delivery, return the product in its original packaging, and share your Order ID / Tracking Number. Our team will confirm and process your exchange.'
      }
    ]
  },
  {
    category: 'Contact & Support',
    items: [
      {
        question: 'How can I contact customer support?',
        answer:
          'WhatsApp or call us on  0302 8575398, or use the Contact page. You can also email bholajeefabrics1@gmail.com. We reply within 24 hours.'
      }
    ]
  }
]

export default function FAQPage() {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  const toggleItem = (id: string) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const filteredFaqs = faqs
    .map(category => ({
      ...category,
      items: category.items.filter(
        item =>
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(category => category.items.length > 0)

  return (
    <>
      {/* Header */}
      <section
        className="py-12 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'FAQ' }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-dawraz-black mt-4 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our products and services
          </p>
        </div>
      </section>

      {/* Content */}
      <section
        className="py-12 md:py-16 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-12">
            <SearchBar onSearch={setSearchQuery} placeholder="Search FAQs..." />
          </div>

          {/* FAQs */}
          {filteredFaqs.length > 0 ? (
            <div className="space-y-8">
              {filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="text-2xl font-bold text-dawraz-black mb-4 pb-2 border-b-2 border-dawraz-gold">
                    {category.category}
                  </h2>

                  <div className="space-y-2">
                    {category.items.map((item, itemIndex) => {
                      const itemId = `${categoryIndex}-${itemIndex}`
                      const isExpanded = expandedItems.includes(itemId)

                      return (
                        <div
                          key={itemId}
                          className="border border-gray-200 rounded-lg overflow-hidden hover:border-dawraz-gold transition-colors bg-white"
                        >
                          <button
                            onClick={() => toggleItem(itemId)}
                            className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
                          >
                            <h3 className="font-semibold text-dawraz-charcoal">
                              {item.question}
                            </h3>
                            <ChevronDown
                              size={20}
                              className={`text-dawraz-gold flex-shrink-0 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                              <p className="text-gray-600 leading-relaxed">
                                {item.answer}
                              </p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500 mb-4">
                No FAQs found matching your search
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-dawraz-gold hover:text-dawraz-gold-dark font-semibold"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 bg-white/90 border border-dawraz-gold/20 p-8 rounded-lg text-center shadow-md">
            <h3 className="text-2xl font-bold text-dawraz-black mb-2">
              Didn't find your answer?
            </h3>
            <p className="text-gray-600 mb-4">
              Our customer service team is here to help
            </p>
            <a
              href="/contact"
              className="inline-block bg-dawraz-gold hover:bg-dawraz-gold-dark text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
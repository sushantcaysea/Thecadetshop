import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQPage = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all unused items in original condition. Military uniforms must be unworn and unaltered. Return shipping is free for defective items."
    },
    {
      question: "How do I know what size to order?",
      answer: "Please refer to our detailed sizing guide which includes measurements for chest, waist, and sleeve length. We recommend measuring yourself or having someone help you for the most accurate fit."
    },
    {
      question: "Do you offer alterations?",
      answer: "We offer basic alterations for uniforms purchased from us. Additional charges may apply. Contact our customer service team for more information about alteration services."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, eSewa, Khalti digital wallets, and Cash on Delivery (COD) for orders within our delivery area."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 5-7 business days, Express shipping takes 2-3 business days, and Overnight shipping delivers the next business day. Free shipping is available on orders over $100."
    },
    {
      question: "Are your uniforms regulation compliant?",
      answer: "Yes, all our military and police uniforms meet official regulation standards. We work directly with approved manufacturers to ensure compliance with current specifications."
    },
    {
      question: "Can I track my order?",
      answer: "Yes, once your order ships, you'll receive a tracking number via email. You can also check your order status by logging into your account and viewing your order history."
    },
    {
      question: "Do you offer bulk discounts?",
      answer: "Yes, we offer volume discounts for orders of 10 or more items. Contact our sales team for a custom quote on bulk orders for your organization."
    },
    {
      question: "What if an item is out of stock?",
      answer: "If an item is temporarily out of stock, you can sign up for restock notifications. We'll email you as soon as the item becomes available again."
    },
    {
      question: "How do I care for my uniform?",
      answer: "Care instructions vary by item. Most uniforms should be dry cleaned or machine washed in cold water. Check the product page and care label for specific instructions."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <HelpCircle className="w-12 h-12 text-military-forest mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-600">
          Find answers to common questions about our products and services
        </p>
      </div>

      <div className="bg-white rounded-lg shadow">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b last:border-b-0">
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              {openItems.includes(index) ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {openItems.includes(index) && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-military-forest text-white rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold mb-2">Still have questions?</h2>
        <p className="mb-4">Our customer service team is here to help you.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="tel:1-800-CADET-SUPPLY" className="btn-secondary">
            Call 1-800-CADET-SUPPLY
          </a>
          <a href="mailto:info@cadetsupplydepot.com" className="btn-secondary">
            Email Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
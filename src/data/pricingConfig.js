/**
 * Centralized Single Source of Truth Pricing & Configuration Rules
 * Rates are structured in INR (₹) with USD equivalent formatting options.
 */

export const PRICING_CONFIG = {
  currency: '₹',
  currencyCode: 'INR',
  estimateMarginPct: 0.15, // +/- 15% range for estimated investment

  projectTypes: [
    {
      id: 'landing_page',
      name: 'Landing Page',
      badge: 'High Conversion',
      description: 'Single high-converting landing page optimized for lead generation & SaaS launch.',
      basePrice: 18000,
      includedPages: 1,
      extraPagePrice: 2500
    },
    {
      id: 'business_website',
      name: 'Business Website',
      badge: 'Most Popular',
      description: 'Multi-page corporate website with services, blog, team, and lead capture system.',
      basePrice: 35000,
      includedPages: 5,
      extraPagePrice: 3000
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Store',
      badge: 'Online Sales',
      description: 'Full e-commerce platform with product catalog, cart, checkout, and inventory.',
      basePrice: 65000,
      includedPages: 8,
      extraPagePrice: 3500
    },
    {
      id: 'web_application',
      name: 'Web Application',
      badge: 'Custom SaaS',
      description: 'Interactive web app with database, API backend, user dashboards, and roles.',
      basePrice: 95000,
      includedPages: 10,
      extraPagePrice: 4500
    },
    {
      id: 'saas_platform',
      name: 'SaaS Platform',
      badge: 'Enterprise',
      description: 'Complete B2B SaaS platform with subscription billing, multi-tenancy, and AI workflows.',
      basePrice: 145000,
      includedPages: 12,
      extraPagePrice: 5000
    },
    {
      id: 'custom_project',
      name: 'Custom Tailored Project',
      badge: 'Bespoke',
      description: 'Bespoke architecture tailored to unique enterprise software & automation requirements.',
      basePrice: 50000,
      includedPages: 5,
      extraPagePrice: 4000
    }
  ],

  designTiers: [
    {
      id: 'template_custom',
      name: 'Modern Template Customization',
      description: 'Clean modern layout adapted to your brand guidelines.',
      price: 0
    },
    {
      id: 'custom_uiux',
      name: 'Bespoke Premium UI/UX',
      description: 'Figma prototype, custom component library, and tailored visual design system.',
      price: 18000
    },
    {
      id: 'advanced_animations',
      name: 'Advanced Micro-Interactions & Motion',
      description: 'GSAP, Framer Motion, 3D scroll effects, and visual canvas animations.',
      price: 14000
    }
  ],

  featuresList: [
    {
      id: 'auth_users',
      name: 'User Authentication & Accounts',
      category: 'Security & Access',
      description: 'OAuth (Google/GitHub/Email), magic links, password resets, and session management.',
      price: 8500
    },
    {
      id: 'admin_dashboard',
      name: 'Admin Dashboard & Analytics',
      category: 'Management',
      description: 'Management portal to monitor metrics, users, transactions, and content.',
      price: 14000
    },
    {
      id: 'cms_integration',
      name: 'Headless CMS Integration',
      category: 'Content',
      description: 'Sanity / Strapi / Payload CMS for non-technical team content management.',
      price: 12000
    },
    {
      id: 'payments_subscriptions',
      name: 'Payments & Subscription Billing',
      category: 'Monetization',
      description: 'Stripe / Razorpay checkout, recurring invoices, customer portal, & webhooks.',
      price: 12500
    },
    {
      id: 'search_filtering',
      name: 'Advanced Search & Multi-Filters',
      category: 'Data',
      description: 'Faceted search, instant fuzzy matching, tag filtering, and sorting.',
      price: 7500
    },
    {
      id: 'booking_scheduling',
      name: 'Appointment & Booking Engine',
      category: 'Operations',
      description: 'Interactive calendar, slot picker, Google Calendar sync, and auto-reminders.',
      price: 11000
    },
    {
      id: 'membership_portal',
      name: 'Gated Membership & Content',
      category: 'Security & Access',
      description: 'Role-based permissions, locked courses/content, and tier subscriptions.',
      price: 13500
    },
    {
      id: 'reviews_ratings',
      name: 'Reviews & Social Proof System',
      category: 'Engagement',
      description: 'User ratings, verified purchase badges, moderation queue, and rich snippets.',
      price: 6000
    },
    {
      id: 'notifications_email_sms',
      name: 'Automated Email & Push Notifications',
      category: 'Communication',
      description: 'Transactional emails (Resend/SendGrid) and real-time push alerts.',
      price: 8000
    },
    {
      id: 'multilingual',
      name: 'Multi-language (i18n) Support',
      category: 'Localization',
      description: 'Language toggle, localized route translation, and RTL/LTR layout support.',
      price: 9500
    },
    {
      id: 'file_uploads_storage',
      name: 'Secure File Uploads & Cloud Storage',
      category: 'Infrastructure',
      description: 'AWS S3 / Cloudinary image optimization, drag-and-drop, and CDN delivery.',
      price: 7000
    }
  ],

  integrationsList: [
    {
      id: 'stripe_gateway',
      name: 'Stripe / Razorpay Payment Gateway',
      category: 'Payments',
      description: 'Secure credit card, UPI, net banking, and webhook verification.',
      price: 6500
    },
    {
      id: 'crm_hubspot',
      name: 'HubSpot / Salesforce CRM Sync',
      category: 'CRM',
      description: 'Bi-directional lead sync, deal creation, and contact property mapping.',
      price: 9000
    },
    {
      id: 'email_service',
      name: 'Klaviyo / Mailchimp / Resend',
      category: 'Marketing',
      description: 'Automated mailing list sync, double opt-in, and campaign triggers.',
      price: 5500
    },
    {
      id: 'whatsapp_api',
      name: 'WhatsApp Business Cloud API',
      category: 'Messaging',
      description: 'Automated WhatsApp notification templates and chat triggers.',
      price: 8500
    },
    {
      id: 'google_workspace',
      name: 'Google Services (Maps, Sheets, Drive)',
      category: 'Tools',
      description: 'Places address autocomplete, live Sheets sync, and Drive file storage.',
      price: 6000
    },
    {
      id: 'social_login',
      name: 'Social Authentication & Feeds',
      category: 'Social',
      description: 'Google, Apple, Facebook login and live social media feed widgets.',
      price: 5000
    },
    {
      id: 'custom_api_endpoint',
      name: 'Custom REST / GraphQL API Integration',
      category: 'Engineering',
      description: 'Bespoke API connection to legacy internal databases or third-party webhooks.',
      price: 11000
    }
  ],

  automationsList: [
    {
      id: 'lead_qualification_auto',
      name: 'Automated Lead Qualification & Routing',
      complexity: 'Medium',
      description: 'Score incoming form submissions and route priority leads directly to sales reps.',
      price: 8500
    },
    {
      id: 'email_drip_auto',
      name: 'Triggered Email Follow-Up Sequences',
      complexity: 'Low',
      description: 'Multi-step onboarding emails sent automatically based on user behavioral events.',
      price: 6000
    },
    {
      id: 'crm_deal_auto',
      name: 'CRM Deal Pipeline & Task Creation',
      complexity: 'Medium',
      description: 'Automatically update deal stages, assign follow-up tasks, and alert team members.',
      price: 9500
    },
    {
      id: 'whatsapp_notification_auto',
      name: 'Instant WhatsApp Order & Lead Alerts',
      complexity: 'Medium',
      description: 'Send automated WhatsApp order confirmations, booking codes, and reminders.',
      price: 9000
    },
    {
      id: 'data_sync_auto',
      name: 'Database & Sheet Cross-Sync',
      complexity: 'High',
      description: 'Real-time two-way synchronization between PostgreSQL, Notion, and Google Sheets.',
      price: 12000
    },
    {
      id: 'scheduled_tasks_auto',
      name: 'Cron Jobs & Scheduled Report Generation',
      complexity: 'High',
      description: 'Automated daily/weekly background tasks, data pruning, and PDF report delivery.',
      price: 10500
    }
  ],

  aiFeaturesList: [
    {
      id: 'ai_chatbot',
      name: 'Custom AI Chatbot (Trained on Your Data)',
      complexity: 'High',
      description: 'Vector database RAG chatbot trained on your company knowledge base & docs.',
      price: 18500
    },
    {
      id: 'ai_support_agent',
      name: 'Autonomous AI Customer Support Agent',
      complexity: 'Enterprise',
      description: '24/7 AI agent that reads tickets, checks order databases, and resolves inquiries.',
      price: 24000
    },
    {
      id: 'ai_content_generator',
      name: 'AI Copywriter & Content Generator',
      complexity: 'Medium',
      description: 'In-app AI generator for marketing copy, blog drafts, product tags, & social posts.',
      price: 14000
    },
    {
      id: 'ai_doc_processor',
      name: 'AI Document & Invoice OCR Processor',
      complexity: 'High',
      description: 'Upload PDFs/Receipts for instant structured JSON extraction via GPT-4o Vision.',
      price: 21000
    },
    {
      id: 'ai_smart_search',
      name: 'Semantic Vector AI Search',
      complexity: 'Medium',
      description: 'Natural language search engine returning relevant results even with typos or synonyms.',
      price: 16500
    },
    {
      id: 'ai_custom_workflow',
      name: 'Custom Multi-Agent AI Workflow Engine',
      complexity: 'Enterprise',
      description: 'Multi-agent orchestration (Claude 3.5 + OpenAI) for complex multi-step reasoning.',
      price: 32000
    }
  ]
};

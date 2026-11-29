import { Accessibility, Clock, Inbox, LayoutTemplate, MessageSquare, MousePointerClick, Newspaper, PlugZap, Smartphone, Wrench } from 'lucide-react'
import type { CapabilityContent } from '@/lib/capability/types'
import { ARTICLES, RELATED } from '@/lib/capability/related'

import { UX_AUDIT_PRICE, formatPrice } from '@/lib/servicePricing'

const enquiry = '/contact?service=web-digital&topic=web-digital'

export const webDigital: CapabilityContent = {
  key: 'webDigital',
  path: '/services/web-digital',
  title: 'Website design and development',
  intro: 'Create a clearer, more credible online experience that reflects the quality of your business and supports your commercial objectives.',
  cta: 'Discuss your website',
  enquiryHref: enquiry,
  topic: 'web-digital',
  sections: [
    {
      id: 'problems',
      type: 'cards',
      heading: 'When a website holds a business back',
      intro: 'Websites designed and built by the same person, with UX, conversion and branding considered as part of the work.',
      items: [
        { Icon: Clock, name: 'It no longer reflects the business', body: 'The website was built years ago and has not kept up with what you do now or the quality of your work.' },
        { Icon: MessageSquare, name: 'Services are not explained clearly', body: 'People land on it and are not sure what you do or why they should choose you.' },
        { Icon: Smartphone, name: 'The experience is poor', body: 'It is awkward to use, especially on a phone, and it is not obvious how to get in touch.' },
        { Icon: Wrench, name: 'The technology limits improvements', body: 'Simple changes are difficult, and the platform stands in the way of what you want to do next.' },
      ],
    },
    {
      id: 'work',
      type: 'work',
      heading: 'Selected website work',
      intro: 'Commissioned client projects.',
      link: { href: '/case-studies', label: 'All case studies' },
      also: {
        before: 'There is also a new identity and mobile-first website for',
        link: { href: '/case-studies/planning-enforcement-advisory', label: 'The Planning Enforcement Advisory' },
      },
    },
    {
      id: 'capabilities',
      type: 'list',
      heading: 'What I can help with',
      intro: 'From the first questions about your visitors through to a working website.',
      items: [
        { Icon: LayoutTemplate, name: 'Website design and development', body: 'New websites and redesigns, designed and built without a hand-off between a designer and a developer.' },
        { Icon: MousePointerClick, name: 'User experience and conversion', body: 'Make it easier for visitors to understand what you offer, trust it and take the next step.' },
        { Icon: Accessibility, name: 'Performance and accessibility', body: 'Pages that load quickly and can be used with a keyboard, on a phone and with assistive technology.' },
        { Icon: Newspaper, name: 'Content management systems', body: 'Give your own team a practical way to keep the content up to date.' },
        { Icon: PlugZap, name: 'Website integrations', body: 'Connect the website to the software behind your business, where that software allows it.' },
        { Icon: Inbox, name: 'Customer enquiry functionality', body: 'Enquiry forms that ask for the right information and send it where it is needed.' },
      ],
    },
    {
      id: 'approach',
      type: 'principles',
      heading: 'A research-led approach',
      intro: 'Design decisions are easier to judge when there is a reason behind them.',
      items: [
        { name: 'Understand the business', body: 'What you offer, who you want to reach and what the website needs to achieve.' },
        { name: 'Look at what visitors need', body: 'The questions they arrive with, and what they need to see before they trust you enough to enquire.' },
        { name: 'Decide the content and structure', body: 'Messaging and page structure are worked out so the design has something clear to present.' },
        { name: 'Design, build and check', body: 'The same person designs and builds, then checks the result on real screen sizes.' },
      ],
    },
    {
      id: 'platforms',
      type: 'technology',
      heading: 'Platforms and technology',
      intro: 'The right platform depends on your content, your team and what the website has to connect to.',
      groups: [
        { name: 'Custom front ends', body: 'Used where design, speed or connections to other systems call for more control.', items: ['React', 'Next.js'] },
        { name: 'Content management', body: 'So that your own team can edit pages and publish updates.', items: ['WordPress', 'Sanity'] },
        { name: 'Hosted site builders', body: 'A simpler route that can be the sensible choice. I implemented The Garden Tablecloth Co. redesign directly in their existing Wix site.', items: ['Wix'] },
      ],
      note: 'You will not necessarily need to move platform. It depends on what your current one can support.',
    },
    {
      id: 'pricing',
      type: 'pricing',
      heading: 'Website projects around £2,500',
      paragraphs: [
        'Some below and some above, depending on the scope. The price is agreed before work begins.',
        `If you want an opinion on your current website first, the UX & Conversion Audit is ${formatPrice(UX_AUDIT_PRICE)}: a recorded walkthrough of how clearly it communicates, builds trust and helps visitors get in touch, with practical recommendations.`,
      ],
      lead: 'The price depends on things such as:',
      items: ['The number and variety of pages', 'How much content and messaging work is needed', 'Content management and editing requirements', 'Connections to other software', 'Moving content from your current website'],
      link: { href: '/website-audit', label: 'Explore the UX & Conversion Audit' },
    },
  ],
  faqs: [
    { q: 'Do you redesign existing websites?', a: 'Yes. A redesign starts with what the current website does well, where it falls short and what your business needs from it now.' },
    {
      q: 'Can you work with our current website platform?',
      a: 'It depends on the platform and what you want to change. If I have not used it before, I will say so and read its documentation before I quote.',
    },
    {
      q: 'How do you approach website design?',
      a: 'I start with your business and the people visiting the site, then work out the content and structure before settling the visual design. I design and build it myself.',
    },
    {
      q: 'Can a website connect with our existing business software?',
      a: 'Often, where that software provides a suitable way to connect. It depends on its APIs, permissions, licensing and technical limits.',
      link: { href: '/services/software-integrations', label: 'Software integrations' },
    },
    {
      q: 'What affects the cost of a website project?',
      a: 'The number and variety of pages, the content work needed, how you want to edit it, connections to other software and moving existing content. Projects are often around £2,500, some below and some above.',
      link: { href: '/services/technology-implementation', label: 'How implementation is priced' },
    },
    {
      q: 'What happens after the website is launched?',
      a: 'Raise this while we scope the project. Hosting, who will edit the content and any further help should be clear before work begins.',
    },
  ],
  articles: [ARTICLES.fiveThings, ARTICLES.trust, ARTICLES.mobile],
  related: [RELATED.integrations, RELATED.software],
  closing: {
    heading: 'Have a website in mind?',
    body: 'Tell me what you want it to do for your business, and I will help you work out where to start.',
  },
  meta: {
    title: 'Website Design & Development | William Langdown',
    description: 'Websites designed and built by one person, with UX, conversion and branding included. Based in Somerset, working across the UK.',
    schemaName: 'Website design and development',
  },
}

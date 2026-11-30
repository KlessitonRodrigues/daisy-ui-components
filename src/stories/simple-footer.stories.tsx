import { Meta } from '@storybook/nextjs-vite';
import { SimpleFooter } from '../components/showcase/showcase.simple.footer';

type Story = Meta<typeof SimpleFooter>;

export default {
  component: SimpleFooter,
  title: 'Showcase/SimpleFooter',
} satisfies Story;

export const Default = {
  args: {
    id: 'footer',
    companyName: 'My Company',
    companyLogoUrl: 'https://via.placeholder.com/30',
    companyWebsite: 'https://example.com',
    companyEmail: 'contact@example.com',
    companyPhone: '+1 234 567 890',
    companyAddress: '123 Street, City, Country',
    socialInstagram: 'https://instagram.com/example',
    socialLinkedIn: 'https://linkedin.com/in/example',
    socialTwitter: 'https://twitter.com/example',
    socialWhatsapp: 'https://wa.me/1234567890',
    termsUrl: '/terms',
    privacyUrl: '/privacy',
    year: 2026,
  },
} satisfies Story;

import { NavLinkItem } from './types';
import { CATEGORIES } from './data/articles';

export const NAV_LINKS: NavLinkItem[] = [
  { name: 'Home', path: '/' },
  {
    name: 'Guides',
    path: '/parenting', // Main link goes to the first child
    children: [
      { name: 'Parenting', path: '/parenting' },
      { name: 'Health & Wellness', path: '/health' },
      { name: 'Career & Balance', path: '/career' },
      { name: 'Activities with Kids', path: '/activities' },
      { name: 'Family Life', path: '/family-life' },
    ],
  },
  {
    name: 'Articles',
    path: '/articles',
    children: CATEGORIES.map(category => ({
      name: category.name,
      path: `/articles/${category.slug}`,
    })),
  },
  {
    name: 'Community',
    path: '/stories', // Main link goes to the first child
    children: [
      { name: 'Dad Stories', path: '/stories' },
      { name: 'Podcast', path: '/podcast' },
    ],
  },
  {
    name: 'Interactive',
    path: '/tips', // Main link goes to the first child
    children: [
      { name: 'Dad Tips Generator', path: '/tips' },
      { name: 'Dad Jokes Generator', path: '/dad-jokes' },
      { name: 'Parenting Quizzes', path: '/quizzes' },
    ],
  },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Reading List', path: '/saved' },
  { name: 'About', path: '/about' },
];
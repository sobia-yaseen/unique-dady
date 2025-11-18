import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { HomeIcon, ChevronRightIcon } from './Icon';
import { NavLinkItem } from '../types';

import { NAV_LINKS } from '../constants';
import { CATEGORIES, ARTICLES } from '../data/articles';
import { STORIES } from '../data/stories';
import { QUIZZES } from '../data/quizzes';

interface BreadcrumbLink {
  name: string;
  path: string;
}

const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const params = useParams<{
    categorySlug?: string;
    articleSlug?: string;
    storySlug?: string;
    quizSlug?: string;
  }>();

  const pathnames = location.pathname.split('/').filter(Boolean);

  if (pathnames.length === 0) {
    return null; // No breadcrumb on the homepage
  }

  const crumbs: BreadcrumbLink[] = [{ name: 'Home', path: '/' }];

  // Helper to find a link and its parent in the nested NAV_LINKS structure
  const findNavLink = (path: string): { link: NavLinkItem; parent?: NavLinkItem } | null => {
    for (const parentLink of NAV_LINKS) {
      if (parentLink.path === path) return { link: parentLink };
      if (parentLink.children) {
        for (const childLink of parentLink.children) {
          if (childLink.path === path) return { link: childLink, parent: parentLink };
        }
      }
    }
    return null;
  };

  if (params.articleSlug) {
    const article = ARTICLES.find(a => a.slug === params.articleSlug);
    if (article) {
      const category = CATEGORIES.find(c => c.slug === article.categorySlug);
      crumbs.push({ name: 'Articles', path: '/articles' });
      if (category) {
        crumbs.push({ name: category.name, path: `/articles/${category.slug}` });
      }
      crumbs.push({ name: article.title, path: `/article/${article.slug}` });
    }
  } else if (params.categorySlug) {
    const category = CATEGORIES.find(c => c.slug === params.categorySlug);
    crumbs.push({ name: 'Articles', path: '/articles' });
    if (category) {
      crumbs.push({ name: category.name, path: `/articles/${category.slug}` });
    }
  } else if (params.storySlug) {
    const story = STORIES.find(s => s.slug === params.storySlug);
    crumbs.push({ name: 'Community', path: '/stories' });
    crumbs.push({ name: 'Dad Stories', path: '/stories' });
    if (story) {
      crumbs.push({ name: story.title, path: `/story/${story.slug}` });
    }
  } else if (params.quizSlug) {
    const quiz = QUIZZES.find(q => q.slug === params.quizSlug);
    crumbs.push({ name: 'Interactive', path: '/tips' });
    crumbs.push({ name: 'Parenting Quizzes', path: '/quizzes' });
    if (quiz) {
      crumbs.push({ name: quiz.title, path: `/quiz/${quiz.slug}` });
    }
  } else {
    const navItem = findNavLink(location.pathname);
    if (navItem) {
      if (navItem.parent) {
        crumbs.push({ name: navItem.parent.name, path: navItem.parent.path });
      }
      crumbs.push({ name: navItem.link.name, path: navItem.link.path });
    } else {
        // Fallback for pages not in the main nav structure like /contact
        const name = pathnames[pathnames.length - 1].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        crumbs.push({ name, path: location.pathname });
    }
  }

  return (
    <nav className="mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-brand-secondary dark:text-slate-400 flex-wrap">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center">
              {index === 0 ? (
                <Link to={crumb.path} className="text-gray-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-cyan-400">
                  <HomeIcon className="h-4 w-4" />
                  <span className="sr-only">Home</span>
                </Link>
              ) : (
                <Link
                  to={crumb.path}
                  className={`${isLast ? 'text-brand-dark dark:text-white font-semibold pointer-events-none' : 'hover:text-brand-primary dark:hover:text-cyan-400'}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {crumb.name}
                </Link>
              )}
              {!isLast && (
                <ChevronRightIcon className="h-4 w-4 text-gray-400 dark:text-slate-500 ml-2 shrink-0" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
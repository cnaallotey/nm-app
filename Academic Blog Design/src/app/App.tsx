'use client';

import { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ArticleCard } from './components/ArticleCard';
import { CVSidebar } from './components/CVSidebar';
import { FieldFilter } from './components/FieldFilter';
import { SearchBar } from './components/SearchBar';
import { StatsPanel } from './components/StatsPanel';
import { ScrollToTop } from './components/ScrollToTop';
import { Article, FALLBACK_ARTICLES } from '@/lib/webflow';

interface AppProps {
  initialArticles?: Article[];
}

export default function App({ initialArticles = FALLBACK_ARTICLES }: AppProps) {
  const [selectedField, setSelectedField] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const articles = initialArticles;

  const cvData = {
    name: 'Rebecca Akatue Ph.D',
    headline: 'Cyber Security and Privacy Threat Professional',
    credentials: 'Doctor of Philosophy - PhD',
    institution: 'Kofi Annan International Peacekeeping Training School',
    affiliation: 'Public Practice',
    location: 'Accra, Greater Accra Region, Ghana',
    avatarUrl: '/profile.png',
    researchInterests: [
      'Cyber Security & Privacy Threat Analysis',
      'Global Security & Global Health Security',
      'Policy Analysis & Investigation',
      'Public Health Practice',
    ],
    experience: [
      {
        role: 'Public Health Practitioner',
        organization: 'Public Practice',
        period: 'Sep 2008 – Present',
        location: 'Ghana',
      },
      {
        role: 'Global Security / Global Health Security Practitioner',
        organization: 'Ghana',
        period: 'Sep 2010 – Sep 2011',
        skills: 'Investigation, Policy Analysis, Global Threat Monitoring',
      },
    ],
    education: [
      {
        degree: 'Doctor of Philosophy - PhD',
        school: 'Kofi Annan International Peacekeeping Training School',
        period: 'Feb 2017 – Jun 2023',
      },
    ],
    recentPublications: articles.slice(0, 5).map((a) => ({
      year: a.date ? a.date.split(' ').pop() || '2026' : '2026',
      title: a.title,
      journal: a.journalName || 'Research Archive',
    })),
    email: 'gbekay@yahoo.com',
    linkedin: 'https://linkedin.com/in/rebecca-akatue-ph-d-316ab915',
  };

  const allFields = [...new Set(articles.map((a) => a.field).filter(Boolean))];

  const totalCitations = articles.reduce((sum, article) => sum + (article.citations || 0), 0);
  const archiveStats = [
    { label: 'Publications', value: articles.length },
    { label: 'Citations', value: totalCitations },
    { label: 'Research Fields', value: allFields.length },
    { label: 'Years Active', value: '18+' },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesField = selectedField === 'All' || article.field === selectedField;
    const matchesSearch =
      !searchQuery ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesField && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header />
      {/* <Navigation /> */}

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16">
        <SearchBar onSearch={setSearchQuery} />
      </div>

      <FieldFilter
        fields={allFields}
        selectedField={selectedField}
        onFieldSelect={setSelectedField}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          {/* Sidebar Column - appears first on mobile */}
          <aside className="lg:order-2">
            <CVSidebar {...cvData} />
          </aside>

          {/* Main Content Column */}
          <main className="lg:order-1">
            {/* Article Count */}
            <div
              className="text-center mb-8 pb-6 border-b border-border"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="text-[11px] uppercase tracking-[0.15em] opacity-40">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'Article' : 'Articles'} Found
              </span>
            </div>

            {filteredArticles.length > 0 ? (
              filteredArticles.map((article, index) => (
                <div
                  key={article.id || index}
                  style={{
                    animationDelay: `${0.6 + index * 0.15}s`,
                  }}
                >
                  <ArticleCard {...article} />
                </div>
              ))
            ) : (
              <div className="text-center py-16">
                <div
                  className="text-[2rem] mb-4 opacity-20"
                  style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}
                >
                  No Articles Found
                </div>
                <p
                  className="text-[15px] opacity-50 max-w-md mx-auto"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  No articles match your current search or filter criteria. Try adjusting your search terms or selecting a different research field.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-primary mt-16 py-8">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <div
            className="text-[11px] uppercase tracking-[0.15em] opacity-40"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            © 2026 Rebecca Akatue Ph.D · All Rights Reserved
          </div>
        </div>
      </footer>
    </div>
  );
}
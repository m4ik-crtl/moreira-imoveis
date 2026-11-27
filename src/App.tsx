import React, { useEffect, useMemo, useState } from 'react';
import {
  PROPERTIES,
  Property,
  PropertyCategory,
  PropertyPurpose,
} from './data/properties';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  PropertyCatalog,
  PurposeTab,
  SortOption,
} from './components/PropertyCatalog';
import { RegionsSection } from './components/RegionsSection';
import { FinancingSimulator } from './components/FinancingSimulator';
import { ServicesAndSellBanner } from './components/ServicesAndSellBanner';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PropertyModal } from './components/PropertyModal';
import { AnnounceModal } from './components/AnnounceModal';
import { PrivacyModal } from './components/PrivacyModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';

const FAVORITES_STORAGE_KEY = 'moreira_imoveis_favorites_v1';

export const App: React.FC = () => {
  const [purposeTab, setPurposeTab] = useState<PurposeTab>('Todos');
  const [category, setCategory] = useState<'Todos' | PropertyCategory>('Todos');
  const [regionFilter, setRegionFilter] = useState<
    'all' | 'represa' | 'centro' | 'residencial' | 'rural'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [announceOpen, setAnnounceOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  // Support shareable deep links like #imovel=MV:356
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#imovel=')) {
        const code = decodeURIComponent(hash.replace('#imovel=', '')).trim().toLowerCase();
        const found = PROPERTIES.find((p) => p.code.toLowerCase() === code);
        if (found) setSelectedProperty(found);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('imoveis');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (filters: {
    purpose: 'Todos' | PropertyPurpose;
    category: 'Todos' | PropertyCategory;
    query: string;
  }) => {
    setPurposeTab(filters.purpose);
    setCategory(filters.category);
    setRegionFilter('all');
    setSearchQuery(filters.query);
    scrollToCatalog();
  };

  const handleHeroQuickFilter = (preset: 'represa' | 'casas' | 'alugar' | 'rurais') => {
    setSearchQuery('');
    if (preset === 'represa') {
      setPurposeTab('Comprar');
      setCategory('Rancho');
      setRegionFilter('represa');
    } else if (preset === 'casas') {
      setPurposeTab('Comprar');
      setCategory('Casa');
      setRegionFilter('all');
    } else if (preset === 'alugar') {
      setPurposeTab('Alugar');
      setCategory('Todos');
      setRegionFilter('all');
    } else if (preset === 'rurais') {
      setPurposeTab('Comprar');
      setCategory('Todos');
      setRegionFilter('rural');
    }
    scrollToCatalog();
  };

  const handleSelectRegion = (regionId: 'represa' | 'centro' | 'residencial' | 'rural') => {
    setPurposeTab('Todos');
    setCategory('Todos');
    setSearchQuery('');
    setRegionFilter(regionId);
    scrollToCatalog();
  };

  const handleResetFilters = () => {
    setPurposeTab('Todos');
    setCategory('Todos');
    setRegionFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const filteredProperties = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = PROPERTIES.filter((property) => {
      if (purposeTab === 'Favoritos') {
        if (!favorites.includes(property.id)) return false;
      } else if (purposeTab !== 'Todos' && property.purpose !== purposeTab) {
        return false;
      }

      if (category !== 'Todos' && property.category !== category) {
        return false;
      }

      if (regionFilter !== 'all' && property.regionTag !== regionFilter) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = [
          property.code,
          property.title,
          property.neighborhood,
          property.category,
          property.purpose,
          property.shortDescription,
          property.fullDescription,
          ...property.highlights,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'featured') {
        return Number(b.featured) - Number(a.featured);
      }
      if (sortBy === 'price-asc') {
        const pa = a.price ?? Number.MAX_SAFE_INTEGER;
        const pb = b.price ?? Number.MAX_SAFE_INTEGER;
        return pa - pb;
      }
      if (sortBy === 'price-desc') {
        const pa = a.price ?? -1;
        const pb = b.price ?? -1;
        return pb - pa;
      }
      if (sortBy === 'area-desc') {
        return b.areaSqm - a.areaSqm;
      }
      return 0;
    });
  }, [purposeTab, category, regionFilter, searchQuery, sortBy, favorites]);

  const handleClosePropertyModal = () => {
    setSelectedProperty(null);
    if (window.location.hash.startsWith('#imovel=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#171716]">
      <Header
        favoritesCount={favorites.length}
        onOpenFavorites={() => {
          setPurposeTab('Favoritos');
          setCategory('Todos');
          setRegionFilter('all');
          setSearchQuery('');
          scrollToCatalog();
        }}
        onOpenAnnounce={() => setAnnounceOpen(true)}
      />

      <main className="flex-1">
        <Hero onSearch={handleHeroSearch} onQuickFilter={handleHeroQuickFilter} />

        <PropertyCatalog
          properties={filteredProperties}
          totalCount={PROPERTIES.length}
          purposeTab={purposeTab}
          onPurposeTabChange={setPurposeTab}
          category={category}
          onCategoryChange={setCategory}
          regionFilter={regionFilter}
          onRegionFilterChange={setRegionFilter}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onResetFilters={handleResetFilters}
        />

        <RegionsSection onSelectRegion={handleSelectRegion} />

        <FinancingSimulator />

        <ServicesAndSellBanner
          onOpenAnnounce={() => setAnnounceOpen(true)}
          onJumpToCatalog={(purpose) => {
            setPurposeTab(purpose);
            setCategory('Todos');
            setRegionFilter('all');
            setSearchQuery('');
            scrollToCatalog();
          }}
        />

        <AboutSection />

        <ReviewsSection />

        <ContactSection />
      </main>

      <Footer
        onSelectPurpose={(purpose) => {
          setPurposeTab(purpose);
          setCategory('Todos');
          setRegionFilter('all');
          scrollToCatalog();
        }}
        onSelectCategory={(cat) => {
          setPurposeTab('Todos');
          setCategory(cat);
          setRegionFilter('all');
          scrollToCatalog();
        }}
        onOpenAnnounce={() => setAnnounceOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <WhatsAppFloat />

      <PropertyModal
        property={selectedProperty}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={handleClosePropertyModal}
      />

      <AnnounceModal open={announceOpen} onClose={() => setAnnounceOpen(false)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
};

export default App;

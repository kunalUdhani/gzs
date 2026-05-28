import { useEffect, useState, memo, lazy, Suspense } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

// Global Components
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import PageLoader from '@components/PageLoader';

// Context & Data
import { GameThemeProvider } from '@context/GameThemeContext';
import { GAMES } from '@data/gameData';

// Section Components (Initial Load)
import { HeroSection, StorylineSection } from "./sections";

// Lazy Loaded Sections (Below the fold)
const MediaGallerySection = lazy(() => import("./sections/MediaGallerySection"));
const GameplaySection = lazy(() => import("./sections/GameplaySection"));
const QuickControlSection = lazy(() => import("./sections/QuickControlSection"));
const ModesSection = lazy(() => import("./sections/ModesSection"));
const SystemRequirementSection = lazy(() => import("./sections/SystemRequirementSection"));
const ReviewsSection = lazy(() => import("./sections/ReviewsSection"));
const GetGameSection = lazy(() => import("./sections/GetGameSection"));
const StoreExtrasSection = lazy(() => import("./sections/StoreExtrasSection"));
const MoreLikeThisSection = lazy(() => import("./sections/MoreLikeThisSection"));
const CommunitySection = lazy(() => import("./sections/CommunitySection"));
const CriticRatingSection = lazy(() => import("./sections/CriticRatingSection"));
const JoinCommunitySection = lazy(() => import("./sections/JoinCommunitySection"));

const DEFAULT_GAME_THEME = {
  primary: "#e53935",
  primaryDark: "#c62828",
  primaryLight: "#ef5350",
  bgPage: "#fff5f5",
  bgSection: "#ffebee",
  border: "#ffcdd2",
  textHeading: "#c62828"
};

const NAV_DIVIDER_STYLE = {
  height: "3px",
  backgroundColor: "var(--gp-primary)",
  position: "relative",
  zIndex: 100
};

const GamePostPage = ({ previewData }) => {
  const { slug } = useParams();
  const [data, setData] = useState(previewData || null);
  const [loading, setLoading] = useState(!previewData);
  const [userReviews, setUserReviews] = useState([]);

  useEffect(() => {
    if (data && data.user_reviews) {
      setUserReviews(data.user_reviews);
    }
  }, [data]);

  useEffect(() => {
    if (previewData) {
      setData(previewData);
      setLoading(false);
      return;
    }

    const abortController = new AbortController();

    // If slug is a number, fetch from API. Otherwise try to use mock data
    const id = parseInt(slug || "1", 10);
    if (!isNaN(id)) {
      fetch(`/api/gameposts/${id}`, { signal: abortController.signal })
        .then(res => res.json())
        .then(apiData => {
          if (apiData && apiData.hero) {
            setData(apiData);
          } else {
            setData(GAMES[slug] ?? GAMES.valorant);
          }
          setLoading(false);
        })
        .catch((err) => {
          if (err.name === 'AbortError') return;
          setData(GAMES[slug] ?? GAMES.valorant);
          setLoading(false);
        });
    } else {
      setData(GAMES[slug] ?? GAMES.valorant);
      setLoading(false);
    }

    return () => abortController.abort();
  }, [slug, previewData]);

  if (loading) return <PageLoader />;
  if (!data) return <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center p-20 font-body text-[var(--theme-text)]">Game not found</div>;

  // For API data, construct a default theme if not present
  const theme = data.theme || DEFAULT_GAME_THEME;

  return (
    <GameThemeProvider theme={theme}>
      <Helmet>
        <title>{`${data.hero?.title || 'Game'} | GzoneSphere Gaming Catalogue`}</title>
        <meta name="description" content={data.storyline?.summary || `Experience ${data.hero?.title} on GzoneSphere. Explore gameplay, system requirements, and community reviews.`} />
        <meta property="og:title" content={`${data.hero?.title} on GzoneSphere`} />
        <meta property="og:description" content={data.storyline?.summary || "Game details, system requirements, and more."} />
        <meta property="og:image" content={data.hero?.bgImage || ""} />
        <link rel="canonical" href={`https://gzonesphere.com/games/${slug}`} />
      </Helmet>
      <div className="gp-page-bg text-[var(--gp-text-body)]">
        {/* Background Decorative Elements */}
        <div className="gp-light-pattern fixed inset-0 pointer-events-none" />
        <div className="gp-bg-blob gp-bg-blob-1" />
        <div className="gp-bg-blob gp-bg-blob-2" />
        <div className="gp-bg-blob gp-bg-blob-3" />

        <Navbar />
        <div style={NAV_DIVIDER_STYLE} />

        <div className="relative z-10">
          <HeroSection hero={data.hero} info={data.game_info} />
          <StorylineSection storyline={data.storyline} info={data.game_info} />

          <Suspense fallback={<div className="h-40 flex items-center justify-center opacity-50 font-bold uppercase tracking-widest text-xs">Loading Experience...</div>}>
            <MediaGallerySection carousel={data.carousel} />
            <GameplaySection gameplay={data.gameplay} title={data.hero?.game_title} />
            <QuickControlSection
              controls={
                data.quick_control_overview?.qco_title
                  ? (typeof data.quick_control_overview.qco_title === 'string'
                    ? JSON.parse(data.quick_control_overview.qco_title)
                    : data.quick_control_overview.qco_title)
                  : [data.quick_control_overview]
              }
              modes={data.modes}
            />
            <SystemRequirementSection sys={data.system_requirement} />

            <div id="reviews-section">
              <ReviewsSection expert={data.expert_reviews} user={userReviews} />
            </div>
            <GetGameSection getGame={data.get_game} awards={data.awards_and_achievements} title={data.hero?.game_title} />
            <StoreExtrasSection dlcs={data.dlcs} awards={data.awards_and_achievements} />
            <MoreLikeThisSection />
            <CommunitySection onAddReview={(newReview) => setUserReviews(prev => [newReview, ...prev])} gameTitle={data.hero?.game_title} />
            <CriticRatingSection score={88} gameTitle={data.hero?.game_title} gameSlug={slug} />
            <JoinCommunitySection community={data.join_our_community} />
          </Suspense>
        </div>

        <Footer isTransparent={true} />
      </div>
    </GameThemeProvider>
  );
};

export default GamePostPage;

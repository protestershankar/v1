import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageLoader from '@/shared/components/PageLoader';
import { GameThemeProvider } from '@/features/games/providers/GameThemeProvider';
import { GAMES } from '@/shared/data/gameData';
import { Helmet } from 'react-helmet-async';

import {
  HeroSection,
  StorylineSection,
  GameplaySection,
  QuickControlSection,
  SystemRequirementSection,
  ModesSection,
  ReviewsSection,
  CommunitySection,
  CriticRatingSection,
  JoinCommunitySection,
  MediaGallerySection,
  GetGameSection,
  StoreExtrasSection,
  MoreLikeThisSection,
} from "./sections";

import { useGame } from '@/services/mutators/useGames';

export default function GamePostPage({ previewData }) {
  const { slug } = useParams();
  const { data: gameData, isLoading } = useGame(slug);
  
  // Combine potential data sources: API data, preview data, or hardcoded dummy data
  const rawData = previewData || gameData || GAMES[slug] || GAMES.valorant;
  const loading = !previewData && isLoading;

  if (loading) return <PageLoader />;
  if (!rawData) return <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center p-20 font-body text-[var(--theme-text)]">Game not found</div>;

  // ── DATA NORMALIZATION ──────────────────────────────────────────
  // If the data is from the simple DB schema (like from a search/list), 
  // we transform it to the complex "Game Profile" schema used by sections.
  const data = (rawData && !rawData.hero) ? {
    ...rawData,
    hero: {
        game_title: rawData.title,
        game_desc_short: rawData.description,
        background_img: rawData.banner_url || images.valorant
    },
    game_info: {
        developer: rawData.developer || rawData.author || "Epic Games",
        publisher: rawData.publisher || "GzoneSphere",
        release_date: rawData.release_date || rawData.date || "2024",
        genres: rawData.genres || rawData.genre || "Action",
        platforms: rawData.platforms || rawData.platform || "PC",
    },
    storyline: { summary: rawData.description, paragraphs: rawData.description },
    carousel: [rawData.banner_url || images.valorant],
    gameplay: [],
    system_requirement: {},
    expert_reviews: [],
    user_reviews: [],
    modes: []
  } : rawData;

  // Construct a default theme if not present
  const theme = data.theme || {
    primary: "#e11d48", 
    primaryDark: "#be123c",
    primaryLight: "#fb7185",
    bgPage: "#050505",
    bgSection: "#0c0c0c",
    border: "rgba(255,255,255,0.05)",
    textHeading: "#ffffff"
  };

  return (
    <GameThemeProvider theme={theme}>
      <Helmet>
        <title>{`${data.hero?.game_title || data.title || 'Game'} | GzoneSphere`}</title>
        <meta name="description" content={data.storyline?.summary || data.description || "Game details."} />
        <meta property="og:title" content={`${data.hero?.game_title || data.title} on GzoneSphere`} />
        <meta property="og:image" content={data.hero?.background_img || data.banner_url || ""} />
        <link rel="canonical" href={`https://gzonesphere.com/games/${slug}`} />
      </Helmet>
      <div className="gp-page-bg text-[var(--gp-text-body)]">
        {/* Background Decorative Elements */}
        <div className="gp-light-pattern fixed inset-0 pointer-events-none" />
        <div className="gp-bg-blob gp-bg-blob-1" />
        <div className="gp-bg-blob gp-bg-blob-2" />
        <div className="gp-bg-blob gp-bg-blob-3" />

        <div style={{ height: "3px", backgroundColor: "var(--gp-primary)", position: "relative", zIndex: 100 }} />

        <div className="relative z-10">
          <HeroSection hero={data.hero} />
          <StorylineSection storyline={data.storyline} info={data.game_info} />
          <MediaGallerySection carousel={data.carousel} />
          <GameplaySection gameplay={data.gameplay} />
          <QuickControlSection controls={data.quick_control_overview?.qco_title ? JSON.parse(data.quick_control_overview.qco_title) : [data.quick_control_overview]} />
          <ModesSection modes={data.modes} />
          <SystemRequirementSection sys={data.system_requirement} />

          {/* Pass down data to these sections even if they initially might not use it */}
          <ReviewsSection expert={data.expert_reviews} user={data.user_reviews} />
          <GetGameSection getGame={data.get_game} />
          <StoreExtrasSection dlcs={data.dlcs} awards={data.awards_and_achievements} />
          <MoreLikeThisSection />
          <CommunitySection />
          <CriticRatingSection />
          <JoinCommunitySection community={data.join_our_community} />
        </div>

      </div>
    </GameThemeProvider>
  );
}

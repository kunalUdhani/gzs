import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from '@components/ErrorBoundary';
import PageLoader from '@components/PageLoader';
import { ThemeProvider } from '@context/ThemeContext';
import { ToastProvider } from '@components/Toast';
import { HelmetProvider } from 'react-helmet-async';

// ── Public Pages ──────────────────────────────────────────────
import Home from '@pages/Home';
import GamePostCollection from '@pages/gamepost/GamePostCollection';
import GamePostPage from '@pages/gamepost/GamePostPage';
import EsportsHome from '@pages/esports/EsportsHome';
import AllTournaments from '@pages/esports/AllTournaments';
import TournamentDetails from '@pages/esports/TournamentDetails';
import TournamentRegistration from '@pages/esports/TournamentRegistration';
import Blog from '@pages/blog/Blog';
import BlogPost from '@pages/blog/BlogPost';
import WriteBlog from '@pages/blog/WriteBlog';
import Career from '@pages/career/Career';
import AboutHub from '@pages/about/AboutHub';
import About from '@pages/about/About';
import AboutStory from '@pages/about/AboutStory';
import Discovery from '@pages/Discovery';
import Contact from '@pages/contact/Contact';
import NotFound from '@pages/NotFound';
import Login from '@auth/Login';
import Signup from '@auth/Signup';
import VerifyEmail from '@auth/VerifyEmail';
import ProfileSetup from '@auth/ProfileSetup';
import MasterIdentitySetup from '@auth/MasterIdentitySetup';
import OrganizationIdentitySetup from '@auth/OrganizationIdentitySetup';

// ── Profile / SubProfiles (Identity & Facades) ──────────────────
import IdentitySocialView from '@pages/profile/IdentitySocialView';
import ProfileHowItWorks from '@pages/profile/ProfileHowItWorks';
import FacadeSwitcher from '@pages/profile/FacadeSwitcher';
import ProfileOverview from '@pages/profile/ProfileOverview';
import ProfileSkillVerify from '@pages/profile/ProfileSkillVerify';
import ProfileSkillAdd from '@pages/profile/ProfileSkillAdd';
import ProfileSkillDashboard from '@pages/profile/ProfileSkillDashboard';
import MasterIdentityHub from '@pages/profile/MasterIdentityHub';
import EsportsFacade from '@pages/profile/EsportsFacade';
import ArtistFacade from '@pages/profile/ArtistFacade';
import StrategyFacade from '@pages/profile/StrategyFacade';
import CreatorFacade from '@pages/profile/CreatorFacade';
import DeveloperFacade from '@pages/profile/DeveloperFacade';
import AudioFacade from '@pages/profile/AudioFacade';
import NarrativeFacade from '@pages/profile/NarrativeFacade';
import CompanyProfileSetup from '@pages/profile/CompanyProfileSetup';
import IdentityCMS from '@pages/profile/IdentityCMS';

// ── Community ───────────────────────────────────────────────────
import CommunityLayout from '@pages/community/CommunityLayout';
import CommunityGlobalNews from '@pages/community/CommunityGlobalNews';
import CommunitySocialLobby from '@pages/community/CommunitySocialLobby';
import CommunityNetwork from '@pages/community/CommunityNetwork';
import CommunityBranch from '@pages/community/CommunityBranch';
import CommunityRoom from '@pages/community/CommunityRoom';
import CommunityGroupsList from '@pages/community/CommunityGroupsList';
import CommunityGroupView from '@pages/community/CommunityGroupView';
import CommunityLFGList from '@pages/community/CommunityLFGList';
import CommunityShowcaseList from '@pages/community/CommunityShowcaseList';
import CommunityEventsList from '@pages/community/CommunityEventsList';
import CreatorStudio from '@studio/CreatorStudio';
import CreatorReels from '@pages/community/CreatorReels';
import CompanyCommunityDashboard from '@pages/community/CompanyCommunityDashboard';
import CommunityProCheckout from '@pages/community/CommunityProCheckout';
import CompanyBriefBuilder from '@pages/community/CompanyBriefBuilder';
import CompanyTalentDiscovery from '@pages/community/CompanyTalentDiscovery';
import CompanyCommissions from '@pages/community/CompanyCommissions';
import CompanyPlaytests from '@pages/community/CompanyPlaytests';
import CompanyArbitration from '@pages/community/CompanyArbitration';
import CommunityActivityGuide from '@pages/community/CommunityActivityGuide';
import { CommunityPermissionsProvider } from '@context/CommunityPermissionsContext';

// ── Admin (CMS & Super Admin) ───────────────────────────────────
import ContentAdminLayout from './admin/super_admin/ContentAdminLayout';
import CADashboard from './admin/super_admin/pages/Dashboard';
import CAGamePosts from './admin/sub_admins/games/GamePostsList';
import CAEsports from './admin/sub_admins/esports/Esports';
import CABrackets from './admin/sub_admins/esports/EsportsBrackets';
import CAResults from './admin/sub_admins/esports/EsportsResults';
import CASponsors from './admin/sub_admins/esports/EsportsSponsors';
import CANews from './admin/sub_admins/blogs/News';
import CACommunity from './admin/sub_admins/community/Community';
import CAProfiles from './admin/sub_admins/profiles/ProfilesAdmin';
import CAReviews from './admin/sub_admins/community/Reviews';
import CASettings from './admin/super_admin/pages/Settings';

import AdminLayout from './admin/super_admin/components/AdminLayout';
import BasicInfo from './admin/sub_admins/games/BasicInfo';
import StoryContent from './admin/sub_admins/games/StoryContent';
import Media from './admin/sub_admins/games/Media';
import QuickOverview from './admin/sub_admins/games/QuickOverview';
import SystemRequirements from './admin/sub_admins/games/SystemRequirements';
import StoreExtras from './admin/sub_admins/games/StoreExtras';
import ReviewsCommunity from './admin/sub_admins/games/ReviewsCommunity';
import MoreGames from './admin/sub_admins/games/MoreGames';
import SocialCommunity from './admin/sub_admins/games/SocialCommunity';
import PreviewGamePost from './admin/sub_admins/games/PreviewGamePost';

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <ToastProvider>
        <ThemeProvider>
          <ErrorBoundary>
            <Routes>
              {/* ── Public Paths ────────────────────────────────────── */}
              <Route path="/" element={<Home />} />
              <Route path="/games/:slug" element={<GamePostPage />} />
              <Route path="/games" element={<GamePostCollection />} />
              <Route path="/game-collection" element={<Navigate to="/games" replace />} />
              
              <Route path="/esports" element={<EsportsHome />} />
              <Route path="/esports/tournaments" element={<AllTournaments />} />
              <Route path="/esports/tournament/:id" element={<TournamentDetails />} />
              <Route path="/esports/tournament/:id/register" element={<TournamentRegistration />} />
              
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/write-blog" element={<WriteBlog />} />
              
              <Route path="/career" element={<Career />} />
              
              {/* About Sections */}
              <Route path="/about" element={<AboutHub />} />
              <Route path="/about/details" element={<About />} />
              <Route path="/about/origin" element={<AboutStory />} />
              <Route path="/about-story" element={<Navigate to="/about/origin" replace />} />
              <Route path="/about/story" element={<Navigate to="/about/origin" replace />} />

              <Route path="/discovery" element={<Discovery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              
              {/* ── Profile & Onboarding ────────────────────────────── */}
              <Route path="/profile-setup" element={<ProfileSetup />} />
              <Route path="/profile/master-setup" element={<MasterIdentitySetup />} />
              <Route path="/profile/org-setup" element={<OrganizationIdentitySetup />} />
              <Route path="/profile/company-setup" element={<CompanyProfileSetup />} />
              <Route path="/profile/cms" element={<IdentityCMS />} />
              <Route path="/profile" element={<IdentitySocialView />} />
              <Route path="/profile/how-it-works" element={<ProfileHowItWorks />} />
              <Route path="/profile/choose-subprofile" element={<FacadeSwitcher />} />
              <Route path="/profile/overview" element={<ProfileOverview />} />
              <Route path="/profile/master" element={<MasterIdentityHub />} />
              <Route path="/profile/dashboard/:profileId" element={<ProfileSkillDashboard />} />
              <Route path="/profile/skill-add" element={<ProfileSkillAdd />} />
              <Route path="/profile/skill-verify" element={<ProfileSkillVerify />} />

              {/* Facades */}
              <Route path="/profile/esports" element={<EsportsFacade />} />
              <Route path="/profile/art-visual" element={<ArtistFacade />} />
              <Route path="/profile/business-strategy" element={<StrategyFacade />} />
              <Route path="/profile/content-media" element={<CreatorFacade />} />
              <Route path="/profile/game-creation" element={<DeveloperFacade />} />
              <Route path="/profile/music-audio" element={<AudioFacade />} />
              <Route path="/profile/writing-narrative" element={<NarrativeFacade />} />

              {/* ── Community ────────────────────────────────────────── */}
              <Route path="/community" element={<CommunityLayout />}>
                <Route index element={<CommunityGlobalNews />} />
                <Route path="lobby" element={<CommunitySocialLobby />} />
                <Route path="network" element={<CommunityNetwork />} />
                <Route path="creator-studio" element={<CreatorStudio />} />
                <Route path="creators" element={<CreatorReels />} />
                <Route path="company-dashboard" element={<CompanyCommunityDashboard />} />
                <Route path="brief-builder" element={<CompanyBriefBuilder />} />
                <Route path="talent-discovery" element={<CompanyTalentDiscovery />} />
                <Route path="commissions" element={<CompanyCommissions />} />
                <Route path="playtests" element={<CompanyPlaytests />} />
                <Route path="arbitration" element={<CompanyArbitration />} />
                <Route path="pro" element={<CommunityProCheckout />} />
                <Route path="activity-guide" element={<CommunityActivityGuide />} />
                
                <Route path=":branchId">
                  <Route index element={<CommunityBranch />} />
                  <Route path="room/:roomId" element={<CommunityRoom />} />
                  <Route path="groups" element={<CommunityBranch />} />
                  <Route path="groups/:groupId" element={<CommunityGroupView />} />
                  <Route path="lfg" element={<CommunityBranch />} />
                  <Route path="showcase" element={<CommunityBranch />} />
                  <Route path="events" element={<CommunityBranch />} />
                </Route>
              </Route>

              {/* Community Fallbacks */}
              <Route path="/community:branchId" element={<Navigate to="/community" replace />} />
              <Route path="/communityroom/:roomId" element={
                <CommunityPermissionsProvider>
                  <CommunityRoom />
                </CommunityPermissionsProvider>
              } />

              {/* ── Content Admin (CMS) ─────────────────────────────── */}
              <Route path="/content-admin" element={<ContentAdminLayout />}>
                <Route index element={<CADashboard />} />
                <Route path="game-posts" element={<CAGamePosts />} />
                <Route path="esports" element={<CAEsports />} />
                <Route path="esports/brackets" element={<CABrackets />} />
                <Route path="esports/results" element={<CAResults />} />
                <Route path="esports/sponsors" element={<CASponsors />} />
                <Route path="news" element={<CANews />} />
                <Route path="blogs" element={<CANews />} />
                <Route path="community" element={<CACommunity />} />
                <Route path="profiles" element={<CAProfiles />} />
                <Route path="profiles/proofs" element={<CAProfiles defaultTab="proofs" />} />
                <Route path="profiles/activity" element={<CAProfiles defaultTab="activity" />} />
                <Route path="reviews" element={<CAReviews />} />
                <Route path="settings" element={<CASettings />} />
              </Route>

              {/* ── Sub-Admin (Games/Events) ────────────────────────── */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<BasicInfo />} />
                <Route path="story" element={<StoryContent />} />
                <Route path="media" element={<Media />} />
                <Route path="quick" element={<QuickOverview />} />
                <Route path="system" element={<SystemRequirements />} />
                <Route path="store" element={<StoreExtras />} />
                <Route path="reviews" element={<ReviewsCommunity />} />
                <Route path="more" element={<MoreGames />} />
                <Route path="social" element={<SocialCommunity />} />
                <Route path="preview" element={<PreviewGamePost />} />
              </Route>

              {/* ── 404 ── */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </ThemeProvider>
      </ToastProvider>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
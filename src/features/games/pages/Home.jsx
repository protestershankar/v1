import { Helmet } from 'react-helmet-async';
import { usePageTheme } from '@/app/providers/ThemeProvider';
import HeroSection from '@/features/home/components/HeroSection';
import ProblemSection from '@/features/home/components/ProblemSection';
import SolutionSection from '@/features/home/components/SolutionSection';
import AudienceSection from '@/features/home/components/AudienceSection';
import PlatformSections from '@/features/home/components/PlatformSections';
import ProfileSystemSection from '@/features/home/components/ProfileSystemSection';
import LiveActivitySection from '@/features/home/components/LiveActivitySection';
import DifferentiatorSection from '@/features/home/components/DifferentiatorSection';
import ContentPreviewSection from '@/features/home/components/ContentPreviewSection';
import FinalCTASection from '@/features/home/components/FinalCTASection';

export default function Home() {
  usePageTheme('home');
  return (
    <div className="min-h-screen bg-white font-body overflow-x-hidden">
      <Helmet>
        <title>GzoneSphere | The Future of Gaming, Unified</title>
        <meta name="description" content="GzoneSphere is where gamers, creators, and companies meet — to compete, build, and grow together." />
        <meta property="og:title" content="GzoneSphere | The Future of Gaming, Unified" />
        <meta property="og:description" content="One Master Identity. Seven domain sub-profiles. The gaming platform gaming has always deserved." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://gzonesphere.com/" />
      </Helmet>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AudienceSection />
      <PlatformSections />
      <ProfileSystemSection />
      <LiveActivitySection />
      <DifferentiatorSection />
      <ContentPreviewSection />
      <FinalCTASection />
    </div>
  );
}

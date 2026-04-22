import { Route, Navigate } from 'react-router-dom';
import PublicLayout from '@app/layouts/PublicLayout';

import Home from '@/features/games/pages/Home';
import GamePostPage from '@/features/games/pages/GamePostPage';
import GamePostCollection from '@/features/games/pages/GamePostCollection';

// Blogs
import Blog from '@/features/blogs/pages/Blog';
import BlogPost from '@/features/blogs/pages/BlogPost';

// Profile (Public)
import PublicMasterProfile from '@/features/profile/pages/Public/PublicMasterProfile';
import PublicSubProfile from '@/features/profile/pages/Public/PublicSubProfile';

import Career from '@/features/career/pages/Career';
import AboutHub from '@/features/about/pages/AboutHub';
import About from '@/features/about/pages/About';
import AboutStory from '@/features/about/pages/AboutStory';
import Contact from '@/features/contact/pages/Contact';
import Discovery from '@/features/games/pages/Discovery';

const PublicRoutes = () => (
    <>
        <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            
            {/* Games */}
            <Route path="/games" element={<GamePostCollection />} />
            <Route path="/games/:slug" element={<GamePostPage />} />
            <Route path="/discovery" element={<Discovery />} />
            <Route path="/game-collection" element={<Navigate to="/games" replace />} />

            {/* Blogs */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            
            {/* Profiles (Public) */}
            <Route path="/u/:username" element={<PublicMasterProfile />} />
            <Route path="/u/:username/:type" element={<PublicSubProfile />} />

            {/* About & Contact */}
            <Route path="/about" element={<AboutHub />} />
            <Route path="/about/details" element={<About />} />
            <Route path="/about/origin" element={<AboutStory />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />
        </Route>
    </>
);

export default PublicRoutes;

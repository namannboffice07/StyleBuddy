import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StyleProvider } from './context/StyleContext';
import Layout from './components/Layout';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DiscoverStylePage from './pages/DiscoverStylePage';
import SkinTonePage from './pages/SkinTonePage';
import BodyShapePage from './pages/BodyShapePage';
import OutfitsPage from './pages/OutfitsPage';
import HairstylesPage from './pages/HairstylesPage';
import CameraPage from './pages/CameraPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StyleProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/discover" element={<DiscoverStylePage />} />
              <Route path="/skin-tone" element={<SkinTonePage />} />
              <Route path="/body-shape" element={<BodyShapePage />} />
              <Route path="/outfits" element={<OutfitsPage />} />
              <Route path="/hairstyles" element={<HairstylesPage />} />
              <Route path="/camera" element={<CameraPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </StyleProvider>
    </MotionConfig>
  );
}

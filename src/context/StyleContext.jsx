import React, { createContext, useContext, useState, useEffect } from 'react';

const StyleContext = createContext();

const DEFAULT_PROFILE = {
  name: 'Alex Rivera',
  styleVibe: 'Streetwear',
  skinTone: 'Medium',
  undertone: 'Warm',
  bodyShape: 'Hourglass',
  faceShape: 'Oval',
  genderPref: 'All',
  preferredColors: ['#A78BFA', '#C4F53B', '#FF789A', '#171717'],
};

const DEFAULT_WISHLIST = [
  {
    id: 'outfit-1',
    title: 'Electric Lilac Street Set',
    category: 'Streetwear',
    occasion: 'Casual',
    topwear: 'Oversized Lilac Graphic Hoodie',
    bottomwear: 'Wide-Leg Charcoal Cargo Pants',
    footwear: 'Chunky Cream Sneakers',
    accessories: 'Silver Chain & Mini Crossbody',
    colors: ['#A78BFA', '#C4F53B', '#171717'],
    tip: 'Balance the oversized hoodie with structured cargo pockets.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    tag: 'Trending',
  },
];

const DEFAULT_SAVED_HAIRSTYLES = [
  {
    id: 'hair-1',
    name: 'Textured Wolf Cut',
    face: 'Oval',
    length: 'Medium',
    texture: 'Wavy',
    vibe: 'Streetwear',
    tip: 'Use sea-salt spray on damp roots for effortless volume.',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80',
  },
];

export function StyleProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('style_buddy_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('style_buddy_wishlist');
    return saved ? JSON.parse(saved) : DEFAULT_WISHLIST;
  });

  const [savedHairstyles, setSavedHairstyles] = useState(() => {
    const saved = localStorage.getItem('style_buddy_hairstyles');
    return saved ? JSON.parse(saved) : DEFAULT_SAVED_HAIRSTYLES;
  });

  useEffect(() => {
    localStorage.setItem('style_buddy_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('style_buddy_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('style_buddy_hairstyles', JSON.stringify(savedHairstyles));
  }, [savedHairstyles]);

  const updateProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const toggleWishlist = (item) => {
    setWishlist((prev) =>
      prev.some((i) => i.id === item.id) ? prev.filter((i) => i.id !== item.id) : [item, ...prev]
    );
  };

  const toggleHairstyle = (item) => {
    setSavedHairstyles((prev) =>
      prev.some((i) => i.id === item.id) ? prev.filter((i) => i.id !== item.id) : [item, ...prev]
    );
  };

  const isSaved = (id) => wishlist.some((i) => i.id === id);
  const isHairstyleSaved = (id) => savedHairstyles.some((i) => i.id === id);

  return (
    <StyleContext.Provider
      value={{
        profile,
        updateProfile,
        wishlist,
        toggleWishlist,
        isSaved,
        savedHairstyles,
        toggleHairstyle,
        isHairstyleSaved,
      }}
    >
      {children}
    </StyleContext.Provider>
  );
}

export function useStyle() {
  return useContext(StyleContext);
}

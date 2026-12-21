import React, { useState } from 'react';
import { HAIRSTYLES_DATA } from '../data/mockData';
import PageHeader from '../components/PageHeader';
import HairstyleCard from '../components/HairstyleCard';

const FACES = ['All', 'Oval', 'Round', 'Square', 'Heart', 'Diamond', 'Oblong'];
const LENGTHS = ['All', 'Short', 'Medium', 'Long'];
const TEXTURES = ['All', 'Straight', 'Wavy', 'Curly'];

export default function HairstylesPage() {
  const [faceFilter, setFaceFilter] = useState('All');
  const [lengthFilter, setLengthFilter] = useState('All');
  const [textureFilter, setTextureFilter] = useState('All');

  const list = HAIRSTYLES_DATA.filter((h) => {
    if (faceFilter !== 'All' && h.face !== faceFilter) return false;
    if (lengthFilter !== 'All' && h.length !== lengthFilter) return false;
    if (textureFilter !== 'All' && h.texture !== textureFilter) return false;
    return true;
  });

  const bgs = ['bg-[#A78BFA]', 'bg-[#C4F53B]', 'bg-[#FF789A]', 'bg-white'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <PageHeader
        badge="Crown & Cut"
        badgeBg="bg-[#FF789A]"
        title="HAIRSTYLE RECOMMENDATIONS"
        subtitle="Filter by face shape, hair length, and texture to discover flattering cuts and styling tips."
      />

      {/* Filters */}
      <div className="brutal-card bg-white p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold mb-1">Face Shape</label>
          <select
            value={faceFilter}
            onChange={(e) => setFaceFilter(e.target.value)}
            className="brutal-input py-2 text-xs font-bold"
          >
            {FACES.map((f) => (
              <option key={f} value={f}>{f === 'All' ? 'All Face Shapes' : `${f} Face`}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Hair Length</label>
          <select
            value={lengthFilter}
            onChange={(e) => setLengthFilter(e.target.value)}
            className="brutal-input py-2 text-xs font-bold"
          >
            {LENGTHS.map((l) => (
              <option key={l} value={l}>{l === 'All' ? 'All Lengths' : l}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Hair Texture</label>
          <select
            value={textureFilter}
            onChange={(e) => setTextureFilter(e.target.value)}
            className="brutal-input py-2 text-xs font-bold"
          >
            {TEXTURES.map((t) => (
              <option key={t} value={t}>{t === 'All' ? 'All Textures' : t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((hair, idx) => (
          <HairstyleCard key={hair.id} hair={hair} bg={bgs[idx % bgs.length]} />
        ))}
      </div>
    </div>
  );
}

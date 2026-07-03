import React from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LetterSection from './components/LetterSection';
import ThingsYouLove from './components/ThingsYouLove';
import CarlosSainzZone from './components/CarlosSainzZone';
import IceCreamShop from './components/IceCreamShop';
import MiniGames from './components/MiniGames';
import MemoryWall from './components/MemoryWall';
import Promises from './components/Promises';
import CouponBook from './components/CouponBook';
import FinalQuestion from './components/FinalQuestion';
import MusicPlayer from './components/MusicPlayer';
import FloatingHearts from './components/FloatingHearts';
import './index.css';

function App() {
  return (
    <>
      <FloatingHearts />
      <MusicPlayer />
      
      {/* 1. Welcome Screen */}
      <WelcomeScreen />
      
      {/* 2. Letter Section */}
      <LetterSection />
      
      {/* 3. Things You Love */}
      <ThingsYouLove />
      
      {/* 4. Carlos Sainz Fan Zone */}
      <CarlosSainzZone />
      
      {/* 5. Ice Cream Shop */}
      <IceCreamShop />
      
      {/* 6 & 7. Chocolate Rain & Catch Game */}
      <MiniGames />
      
      {/* 8. Memory Wall */}
      <MemoryWall />
      
      {/* 9. Friendship Promises */}
      <Promises />
      
      {/* 10. Funny Coupon Book */}
      <CouponBook />
      
      {/* 11, 12, 13. Final Section - The Question & Outcomes */}
      <FinalQuestion />
    </>
  );
}

export default App;

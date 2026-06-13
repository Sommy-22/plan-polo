import React, { useState, useEffect } from 'react';
import './App.css';
import jessicaImg from './JESSY,JPG.jpg'; 

import { FaInstagram, FaXTwitter, FaTiktok, FaWhatsapp, FaArrowLeft } from 'react-icons/fa6';

// Base layout polo imports
import armyGreenPolo from './ARMY GREEN POLO.jpg';
import blackPolo from './BLACK POLO.jpg';
import brownPolo from './BROWN POLO.jpg';
import extraGreyPolo from './EXTRA GREY POLO.jpg';
import greyPolo from './GREY POLO.jpg';
import maroonPolo from './MAROON POLO.jpg';
import navyBluePolo from './NAVY BLUE POLO.jpg';
import pinkPolo from './PINK POLO.jpg';
import purplePolo from './PURPLE POLO.jpg';
import skyBluePolo from './SKY BLUE POLO.jpg';
import skyGreenPolo from './SKY GREEN POLO.jpg';
import whitePolo from './WHTE POLO.jpg';

// =========================================================
// PERFECTLY MATCHED BLACK SHOWCASE ROOM IMPORTS
// =========================================================
import black1 from './black1.jpg';
import black2 from './black2.jpg';
import black3 from './black3.jpg';
import black4 from './black4.jpg';
import black5 from './black5.jpg';
import black6 from './black6.jpg';
import black7 from './black7.jpg';
import black8 from './black8.jpg';
import black9 from './black9.jpg';
import black10 from './black10.jpg';
import black11 from './black11.jpg';
import black12 from './black12.jpg';
import black13 from './black13.jpg';
import black14 from './black14.jpg';
import black15 from './black15.jpg';
import black22 from './black22.jpeg';

// Video MP4 file imports (Black Room)
import black16 from './black16.mp4';
import black25 from './black25.mp4';
import black17 from './black17.mp4';
import black23 from './black23.mp4';
import black21 from './black21.mp4';
import black24 from './black24.mp4';
import black18 from './black18.mp4';
import black20 from './black20.mp4'; 

// =========================================================
// PERFECTLY MATCHED WHITE SHOWCASE ROOM IMPORTS
// =========================================================
import white1 from './white1.jpg';
import white2 from './white2.jpg';
import white3 from './white3.jpg';
import white4 from './white4.jpg';
import white5 from './white5.jpg';
import white6 from './white6.jpg';
import white7 from './white7.jpg';
import white8 from './white8.jpg';
import white9 from './white9.jpg';
import white10 from './white10.jpg';
import white13 from './white13.jpg';
import white14 from './white14.jpg';
import white15 from './white15.jpg';
import white17 from './white17.jpg';
import white18 from './white18.jpg';
import white19 from './white19.jpg';
import white20 from './white20.jpg';
import white21 from './white21.jpg';
import white22 from './white22.jpg';
import white23 from './white23.jpg';
import white24 from './white24.jpg';
import white26 from './white26.jpg';
import white27 from './white27.jpg';
import white33 from './white33.jpeg'; 

// Video MP4 file imports (White Room)
import white12 from './white12.mp4';
import white16 from './white16.mp4';
import white25 from './white25.mp4';
import white29 from './white29.mp4';
import white30 from './white30.mp4';
import white31 from './white31.mp4';
import white32 from './white32.mp4';
import white34 from './white34.mp4';


// =========================================================
// PINK SHOWCASE ROOM IMPORTS
// =========================================================
import pink1 from './pink1.jpg';
import pink2 from './pink2.jpg';
import pink3 from './pink3.jpg';
import pink4 from './pink4.jpg';
import pink5 from './pink5.jpg';
import pink6 from './pink6.jpg';
import pink7 from './pink7.jpg';
import pink8 from './pink8.jpg';
import pink9 from './pink9.jpg';
import pink10 from './pink10.jpg';
import pink11 from './pink11.jpg';
import pink12 from './pink12.jpg';
import pink13 from './pink13.jpg';
import pink14 from './pink14.jpg';
import pink15 from './pink15.jpg';

// Video MP4 file imports (16-18 as videos)
import pink16 from './pink16.mp4';
import pink17 from './pink17.mp4';
import pink18 from './pink18.mp4';

// =========================================================
// SKY BLUE SHOWCASE ROOM IMPORTS
// =========================================================
import blue1 from './blue1.jpg';
import blue2 from './blue2.jpg';
import blue3 from './blue3.jpg';
import blue4 from './blue4.jpg';
import blue5 from './blue5.jpg';
import blue6 from './blue6.jpg';
import blue7 from './blue7.jpg';
import blue8 from './blue8.jpg';
import blue9 from './blue9.jpg';
import blue10 from './blue10.jpg';

// Video MP4 file imports (blue11 to blue18 are videos)
import blue11 from './blue11.mp4';
import blue12 from './blue12.mp4';
import blue13 from './blue13.mp4';
import blue14 from './blue14.mp4';
import blue15 from './blue15.mp4';
import blue16 from './blue16.mp4';
import blue17 from './blue17.mp4';
import blue18 from './blue18.mp4';


// =========================================================
// MAROON SHOWCASE ROOM IMPORTS
// =========================================================
import maroon1 from './maroon1.jpg';
import maroon2 from './maroon2.jpg';
import maroon3 from './maroon3.jpg';
import maroon4 from './maroon4.jpg';
import maroon5 from './maroon5.jpg';
import maroon6 from './maroon6.jpg';
import maroon7 from './maroon7.jpg';
import maroon8 from './maroon8.jpg';
import maroon9 from './maroon9.jpg';
import maroon10 from './maroon10.jpg';
import maroon11 from './maroon11.jpg';
import maroon12 from './maroon12.jpg';
import maroon13 from './maroon13.jpg';
import maroon14 from './maroon14.jpg';
import maroon15 from './maroon15.jpg';

// Video MP4 file imports (16-19 are videos)
import maroon16 from './maroon16.mp4';
import maroon17 from './maroon17.mp4';
import maroon18 from './maroon18.mp4';
import maroon19 from './maroon19.mp4';

// =========================================================
// BROWN SHOWCASE ROOM IMPORTS
// =========================================================
import brown1 from './brown1.jpg';
import brown2 from './brown2.jpg';
import brown3 from './brown3.jpg';
import brown4 from './brown4.jpg';
import brown5 from './brown5.jpg';
import brown6 from './brown6.jpg';
import brown7 from './brown7.jpg';
import brown8 from './brown8.jpg';
import brown9 from './brown9.jpg';
import brown10 from './brown10.jpg';
import brown11 from './brown11.jpg';
import brown12 from './brown12.jpg';
import brown13 from './brown13.jpg';
import brown14 from './brown14.jpg';
import brown15 from './brown15.jpg';

// Video MP4 file imports (16-19 are videos)
import brown16 from './brown16.mp4';
import brown17 from './brown17.mp4';
import brown18 from './brown18.mp4';
import brown19 from './brown19.mp4';

// Final asset file
import brown20 from './brown20.jpg';

// =========================================================
// ROYAL PURPLE SHOWCASE ROOM IMPORTS
// =========================================================
import purple1 from './purple1.jpg';
import purple2 from './purple2.jpg';
import purple3 from './purple3.jpg';
import purple4 from './purple4.jpg';
import purple5 from './purple5.jpg';
import purple7 from './purple7.jpg';
import purple8 from './purple8.jpg';
import purple9 from './purple9.jpg';
import purple10 from './purple10.jpg';
import purple11 from './purple11.jpg';
import purple12 from './purple12.jpg';
import purple13 from './purple13.jpg';
import purple14 from './purple14.jpg';
import purple15 from './purple15.jpg';
import purple16 from './purple16.jpg';

// Video MP4 file imports (6, and 17-21 are videos)
import purple6 from './purple6.mp4';
import purple17 from './purple17.mp4';
import purple18 from './purple18.mp4';
import purple19 from './purple19.mp4';
import purple20 from './purple20.mp4';
import purple21 from './purple21.mp4';


// =========================================================
// SKY GREEN SHOWCASE ROOM IMPORTS
// =========================================================
import skygreen1 from './skygreen1.jpg';
import skygreen2 from './skygreen2.jpg';
import skygreen3 from './skygreen3.jpg';
import skygreen4 from './skygreen4.jpg';
import skygreen5 from './skygreen5.jpg';
import skygreen6 from './skygreen6.jpg';
import skygreen7 from './skygreen7.jpg';
import skygreen8 from './skygreen8.jpg';
import skygreen9 from './skygreen9.jpg';
import skygreen10 from './skygreen10.jpg';
import skygreen11 from './skygreen11.jpg';
import skygreen12 from './skygreen12.jpg';
import skygreen13 from './skygreen13.jpg';
import skygreen14 from './skygreen14.jpg';
import skygreen15 from './skygreen15.jpg';
import skygreen16 from './skygreen16.jpg';

// Video MP4 file imports (Only 17 and 18 are videos)
import skygreen17 from './skygreen17.mp4';
import skygreen18 from './skygreen18.mp4';


// =========================================================
// NAVY BLUE SHOWCASE ROOM IMPORTS
// =========================================================
import navy1 from './navy1.jpg';
import navy2 from './navy2.jpg';
import navy3 from './navy3.jpg';
import navy4 from './navy4.jpg';
import navy5 from './navy5.jpg';
import navy6 from './navy6.jpg';
import navy7 from './navy7.jpg';
import navy8 from './navy8.jpg';
import navy9 from './navy9.jpg';
import navy10 from './navy10.jpg';
import navy11 from './navy11.jpg';
import navy12 from './navy12.jpg';

// Video MP4 file imports (13-16 are videos)
import navy13 from './navy13.mp4';
import navy14 from './navy14.mp4';
import navy15 from './navy15.mp4';
import navy16 from './navy16.mp4';


// =========================================================
// ARMY GREEN SHOWCASE ROOM IMPORTS
// =========================================================
import army1 from './army1.jpg';
import army2 from './army2.jpg';
import army3 from './army3.jpg';
import army4 from './army4.jpg';
import army5 from './army5.jpg';
import army6 from './army6.jpg';
import army7 from './army7.jpg';
import army8 from './army8.jpg';
import army9 from './army9.jpg';
import army10 from './army10.jpg';
import army11 from './army11.jpg';
import army12 from './army12.jpg';
import army13 from './army13.jpg';
import army14 from './army14.jpg';

// Video MP4 file imports (17-19)
import army17 from './army17.mp4';
import army18 from './army18.mp4';
import army19 from './army19.mp4';


// =========================================================
// EXTRA GREY SHOWCASE ROOM IMPORTS
// =========================================================
import extragrey1 from './extragrey1.jpg';
import extragrey2 from './extragrey2.jpg';
import extragrey3 from './extragrey3.jpg';
import extragrey4 from './extragrey4.jpg';
import extragrey5 from './extragrey5.jpg';
import extragrey6 from './extragrey6.jpg';
import extragrey7 from './extragrey7.jpg';
import extragrey8 from './extragrey8.webp';
import extragrey9 from './extragrey9.jpg';
import extragrey10 from './extragrey10.jpg';
import extragrey11 from './extragrey11.webp';
import extragrey12 from './extragrey12.jpg';

// Video imports (13-16)
import extragrey13 from './extragrey13.mp4';
import extragrey14 from './extragrey14.mp4';
import extragrey15 from './extragrey15.mp4';
import extragrey16 from './extragrey16.mp4';


// =========================================================
// SLATE GREY SHOWCASE ROOM IMPORTS
// =========================================================
import grey1 from './grey1.jpg';
import grey2 from './grey2.jpg';
import grey3 from './grey3.jpg';
import grey4 from './grey4.jpg';
import grey5 from './grey5.jpg';
import grey6 from './grey6.jpg';
import grey7 from './grey7.jpg';
import grey8 from './grey8.jpg';
import grey9 from './grey9.jpg';
import grey10 from './grey10.jpg';
import grey11 from './grey11.jpg';
import grey12 from './grey12.jpg';
import grey13 from './grey13.jpg';
import grey14 from './grey14.jpeg';
import grey15 from './grey15.jpeg';
import grey16 from './grey16.jpeg';
import grey17 from './grey17.jpeg';

// Video imports (18-20)
import grey18 from './grey18.mp4';
import grey19 from './grey19.mp4';
import grey20 from './grey20.mp4';

const placeholderLookbook = [jessicaImg, jessicaImg, jessicaImg]; 

// Array tracking assets for Black Room
const blackAssets = [
  { id: 17, url: black17, type: 'video' },
  { id: 1, url: black1, type: 'image' },
  { id: 2, url: black2, type: 'image' },
  { id: 16, url: black16, type: 'video' },  
  { id: 3, url: black3, type: 'image' },
  { id: 4, url: black4, type: 'image' },
  { id: 21, url: black21, type: 'video' },
  { id: 22, url: black22, type: 'image' },
  { id: 5, url: black5, type: 'image' },
  { id: 23, url: black23, type: 'video' }, 
  { id: 6, url: black6, type: 'image' },
  { id: 7, url: black7, type: 'image' },
  { id: 8, url: black8, type: 'image' },
  { id: 9, url: black9, type: 'image' },
  { id: 10, url: black10, type: 'image' },
  { id: 24, url: black24, type: 'video' },
  { id: 25, url: black25, type: 'video' },
  { id: 11, url: black11, type: 'image' },
  { id: 12, url: black12, type: 'image' },
  { id: 13, url: black13, type: 'image' },
  { id: 14, url: black14, type: 'image' },
  { id: 18, url: black18, type: 'video' },
  { id: 15, url: black15, type: 'image' }
];

// Array tracking assets for White Room
const whiteAssets = [
  { id: 1, url: white1, type: 'image' },
  { id: 2, url: white2, type: 'image' },
  { id: 12, url: white12, type: 'video' },
  { id: 3, url: white3, type: 'image' },
  { id: 4, url: white4, type: 'image' },
  { id: 16, url: white16, type: 'video' },
  { id: 5, url: white5, type: 'image' },
  { id: 6, url: white6, type: 'image' },
  { id: 29, url: white29, type: 'video' },
  { id: 7, url: white7, type: 'image' },
  { id: 8, url: white8, type: 'image' },
  { id: 30, url: white30, type: 'video' },
  { id: 9, url: white9, type: 'image' },
  { id: 10, url: white10, type: 'image' },
  { id: 31, url: white31, type: 'video' },
  { id: 13, url: white13, type: 'image' },
  { id: 14, url: white14, type: 'image' },
  { id: 32, url: white32, type: 'video' },
  { id: 15, url: white15, type: 'image' },
  { id: 17, url: white17, type: 'image' },
  { id: 25, url: white25, type: 'video' },
  { id: 18, url: white18, type: 'image' },
  { id: 19, url: white19, type: 'image' },
  { id: 20, url: white20, type: 'image' },
  { id: 21, url: white21, type: 'image' },
  { id: 22, url: white22, type: 'image' },
  { id: 23, url: white23, type: 'image' },
  { id: 24, url: white24, type: 'image' },
  { id: 34, url: white34, type: 'video' },
  { id: 26, url: white26, type: 'image' },
  { id: 27, url: white27, type: 'image' },
  { id: 33, url: white33, type: 'image' }
];

const pinkAssets = [
  { id: 1, url: pink1, type: 'image' },
  { id: 2, url: pink2, type: 'image' },
  { id: 16, url: pink16, type: 'video' }, 
  { id: 3, url: pink3, type: 'image' },
  { id: 4, url: pink4, type: 'image' },
  { id: 5, url: pink5, type: 'image' },
  { id: 17, url: pink17, type: 'video' }, 
  { id: 6, url: pink6, type: 'image' },
  { id: 7, url: pink7, type: 'image' },
  { id: 8, url: pink8, type: 'image' },
  { id: 9, url: pink9, type: 'image' },
  { id: 10, url: pink10, type: 'image' },
  { id: 18, url: pink18, type: 'video' }, 
  { id: 11, url: pink11, type: 'image' },
  { id: 12, url: pink12, type: 'image' },
  { id: 13, url: pink13, type: 'image' },
  { id: 14, url: pink14, type: 'image' },
  { id: 15, url: pink15, type: 'image' }
];

const skyBlueAssets = [
  { id: 1, url: blue1, type: 'image' },
  { id: 11, url: blue11, type: 'video' }, 
  { id: 2, url: blue2, type: 'image' },
  { id: 3, url: blue3, type: 'image' },
  { id: 12, url: blue12, type: 'video' },
  { id: 4, url: blue4, type: 'image' },
  { id: 13, url: blue13, type: 'video' },
  { id: 5, url: blue5, type: 'image' },
  { id: 14, url: blue14, type: 'video' }, 
  { id: 6, url: blue6, type: 'image' },
  { id: 7, url: blue7, type: 'image' },
  { id: 15, url: blue15, type: 'video' },
  { id: 8, url: blue8, type: 'image' },
  { id: 16, url: blue16, type: 'video' },
  { id: 9, url: blue9, type: 'image' },
  { id: 17, url: blue17, type: 'video' },
  { id: 10, url: blue10, type: 'image' },
  { id: 18, url: blue18, type: 'video' }  
];

const maroonAssets = [
  { id: 1, url: maroon1, type: 'image' },
  { id: 2, url: maroon2, type: 'image' },
  { id: 16, url: maroon16, type: 'video' }, 
  { id: 3, url: maroon3, type: 'image' },
  { id: 4, url: maroon4, type: 'image' },
  { id: 5, url: maroon5, type: 'image' },
  { id: 17, url: maroon17, type: 'video' }, 
  { id: 6, url: maroon6, type: 'image' },
  { id: 7, url: maroon7, type: 'image' },
  { id: 8, url: maroon8, type: 'image' },
  { id: 18, url: maroon18, type: 'video' }, 
  { id: 9, url: maroon9, type: 'image' },
  { id: 10, url: maroon10, type: 'image' },
  { id: 11, url: maroon11, type: 'image' },
  { id: 12, url: maroon12, type: 'image' },
  { id: 19, url: maroon19, type: 'video' }, 
  { id: 13, url: maroon13, type: 'image' },
  { id: 14, url: maroon14, type: 'image' },
  { id: 15, url: maroon15, type: 'image' }
];

const brownAssets = [
  { id: 1, url: brown1, type: 'image' },
  { id: 2, url: brown2, type: 'image' },
  { id: 16, url: brown16, type: 'video' }, 
  { id: 3, url: brown3, type: 'image' },
  { id: 4, url: brown4, type: 'image' },
  { id: 5, url: brown5, type: 'image' },
  { id: 17, url: brown17, type: 'video' }, 
  { id: 6, url: brown6, type: 'image' },
  { id: 7, url: brown7, type: 'image' },
  { id: 8, url: brown8, type: 'image' },
  { id: 18, url: brown18, type: 'video' }, 
  { id: 9, url: brown9, type: 'image' },
  { id: 10, url: brown10, type: 'image' },
  { id: 11, url: brown11, type: 'image' },
  { id: 12, url: brown12, type: 'image' },
  { id: 19, url: brown19, type: 'video' }, 
  { id: 13, url: brown13, type: 'image' },
  { id: 14, url: brown14, type: 'image' },
  { id: 15, url: brown15, type: 'image' },
  { id: 20, url: brown20, type: 'image' }
];

const purpleAssets = [
  { id: 1, url: purple1, type: 'image' },
  { id: 2, url: purple2, type: 'image' },
  { id: 6, url: purple6, type: 'video' }, 
  { id: 3, url: purple3, type: 'image' },
  { id: 4, url: purple4, type: 'image' },
  { id: 5, url: purple5, type: 'image' },
  { id: 17, url: purple17, type: 'video' }, 
  { id: 7, url: purple7, type: 'image' },
  { id: 8, url: purple8, type: 'image' },
  { id: 18, url: purple18, type: 'video' },
  { id: 9, url: purple9, type: 'image' },
  { id: 10, url: purple10, type: 'image' },
  { id: 19, url: purple19, type: 'video' },
  { id: 11, url: purple11, type: 'image' },
  { id: 12, url: purple12, type: 'image' },
  { id: 20, url: purple20, type: 'video' },
  { id: 13, url: purple13, type: 'image' },
  { id: 14, url: purple14, type: 'image' },
  { id: 15, url: purple15, type: 'image' },
  { id: 21, url: purple21, type: 'video' }, 
  { id: 16, url: purple16, type: 'image' }
];

const skygreenAssets = [
  { id: 1, url: skygreen1, type: 'image' },
  { id: 2, url: skygreen2, type: 'image' },
  { id: 3, url: skygreen3, type: 'image' },
  { id: 17, url: skygreen17, type: 'video' }, 
  { id: 4, url: skygreen4, type: 'image' },
  { id: 5, url: skygreen5, type: 'image' },
  { id: 6, url: skygreen6, type: 'image' },
  { id: 7, url: skygreen7, type: 'image' },
  { id: 8, url: skygreen8, type: 'image' },
  { id: 9, url: skygreen9, type: 'image' },
  { id: 10, url: skygreen10, type: 'image' },
  { id: 11, url: skygreen11, type: 'image' },
  { id: 12, url: skygreen12, type: 'image' },
  { id: 18, url: skygreen18, type: 'video' }, 
  { id: 13, url: skygreen13, type: 'image' },
  { id: 14, url: skygreen14, type: 'image' },
  { id: 15, url: skygreen15, type: 'image' },
  { id: 16, url: skygreen16, type: 'image' }
];

const navyAssets = [
  { id: 1, url: navy1, type: 'image' },
  { id: 2, url: navy2, type: 'image' },
  { id: 13, url: navy13, type: 'video' }, 
  { id: 3, url: navy3, type: 'image' },
  { id: 4, url: navy4, type: 'image' },
  { id: 5, url: navy5, type: 'image' },
  { id: 14, url: navy14, type: 'video' }, 
  { id: 6, url: navy6, type: 'image' },
  { id: 7, url: navy7, type: 'image' },
  { id: 8, url: navy8, type: 'image' },
  { id: 15, url: navy15, type: 'video' }, 
  { id: 9, url: navy9, type: 'image' },
  { id: 10, url: navy10, type: 'image' },
  { id: 11, url: navy11, type: 'image' },
  { id: 16, url: navy16, type: 'video' }, 
  { id: 12, url: navy12, type: 'image' }
];

const armyGreenAssets = [
  { id: 1, url: army1, type: 'image' },
  { id: 2, url: army2, type: 'image' },
  { id: 3, url: army3, type: 'image' },
  { id: 4, url: army4, type: 'image' },
  { id: 5, url: army5, type: 'image' },
  { id: 6, url: army6, type: 'image' },
  { id: 7, url: army7, type: 'image' },
  { id: 8, url: army8, type: 'image' },
  { id: 9, url: army9, type: 'image' },
  { id: 10, url: army10, type: 'image' },
  { id: 11, url: army11, type: 'image' },
  { id: 12, url: army12, type: 'image' },
  { id: 13, url: army13, type: 'image' },
  { id: 14, url: army14, type: 'image' },
  { id: 17, url: army17, type: 'video' },
  { id: 18, url: army18, type: 'video' },
  { id: 19, url: army19, type: 'video' }
];

const extraGreyAssets = [
  { id: 1, url: extragrey1, type: 'image' },
  { id: 2, url: extragrey2, type: 'image' },
  { id: 3, url: extragrey3, type: 'image' },
  { id: 4, url: extragrey4, type: 'image' },
  { id: 5, url: extragrey5, type: 'image' },
  { id: 6, url: extragrey6, type: 'image' },
  { id: 7, url: extragrey7, type: 'image' },
  { id: 8, url: extragrey8, type: 'image' },
  { id: 9, url: extragrey9, type: 'image' },
  { id: 10, url: extragrey10, type: 'image' },
  { id: 11, url: extragrey11, type: 'image' },
  { id: 12, url: extragrey12, type: 'image' },
  { id: 13, url: extragrey13, type: 'video' },
  { id: 14, url: extragrey14, type: 'video' },
  { id: 15, url: extragrey15, type: 'video' },
  { id: 16, url: extragrey16, type: 'video' }
];

const greyAssets = [
  { id: 1, url: grey1, type: 'image' },
  { id: 2, url: grey2, type: 'image' },
  { id: 3, url: grey3, type: 'image' },
  { id: 4, url: grey4, type: 'image' },
  { id: 5, url: grey5, type: 'image' },
  { id: 6, url: grey6, type: 'image' },
  { id: 7, url: grey7, type: 'image' },
  { id: 8, url: grey8, type: 'image' },
  { id: 9, url: grey9, type: 'image' },
  { id: 10, url: grey10, type: 'image' },
  { id: 11, url: grey11, type: 'image' },
  { id: 12, url: grey12, type: 'image' },
  { id: 13, url: grey13, type: 'image' },
  { id: 14, url: grey14, type: 'image' },
  { id: 15, url: grey15, type: 'image' },
  { id: 16, url: grey16, type: 'image' },
  { id: 17, url: grey17, type: 'image' },
  { id: 18, url: grey18, type: 'video' },
  { id: 19, url: grey19, type: 'video' },
  { id: 20, url: grey20, type: 'video' }
];

function App() {
  const fullText = "Hi, I'm Jessica";
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [currentView, setCurrentView] = useState('home'); 
  const [activeMediaPop, setActiveMediaPop] = useState(null);

  useEffect(() => {
    let timer;
    if (!isDeleting && displayedText !== fullText) {
      timer = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, 150);
    } 
    else if (!isDeleting && displayedText === fullText) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 3000);
    } 
    else if (isDeleting && displayedText !== "") {
      timer = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
      }, 75);
    } 
    else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
    }
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting]);

  // Comprehensive master config array managing navigation states and hex values
  const allGatewayColors = [
    { name: "Army Green", hex: "#4B5320", view: "armygreen-room" },
    { name: "Classic Black", hex: "#000000", view: "black-room" },
    { name: "Rich Brown", hex: "#5C4033", view: "brown-room" },
    { name: "Extra Grey", hex: "#808080", view: "extragrey-room" },
    { name: "Slate Grey", hex: "#708090", view: "grey-room" },
    { name: "Premium Maroon", hex: "#800000", view: "maroon-room" },
    { name: "Navy Blue", hex: "#000080", view: "navy-room" },
    { name: "Pastel Pink", hex: "#FFC0CB", view: "pink-room" },
    { name: "Royal Purple", hex: "#6A0DAD", view: "purple-room" },
    { name: "Sky Blue", hex: "#87CEEB", view: "skyblue-room" },
    { name: "Sky Green", hex: "#76FF7A", view: "skygreen-room" },
    { name: "Pure White", hex: "#FFFFFF", view: "white-theme-room" }
  ];

  const products = [
    { id: 1, name: "Army Green Polo", img: armyGreenPolo, sizes: ["S", "M", "L", "XL"], lookbook: placeholderLookbook, isSpecialArmyGreen: true },
    { id: 2, name: "Classic Black Polo", img: blackPolo, sizes: ["M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialBlack: true },
    { id: 3, name: "Rich Brown Polo", img: brownPolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialBrown: true },
    { id: 4, name: "Extra Grey Polo", img: extraGreyPolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialExtraGrey: true },
    { id: 5, name: "Slate Grey Polo", img: greyPolo, sizes: ["S", "M", "L", "XL"], lookbook: placeholderLookbook, isSpecialGrey: true },
    { id: 6, name: "Premium Maroon Polo", img: maroonPolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook },
    { id: 7, name: "Navy Blue Polo", img: navyBluePolo, sizes: ["S", "M", "L", "XL"], lookbook: placeholderLookbook, isSpecialNavy: true },
    { id: 8, name: "Pastel Pink Polo", img: pinkPolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook },
    { id: 9, name: "Royal Purple Polo", img: purplePolo, sizes: ["M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialPurple: true },
    { id: 10, name: "Sky Blue Polo", img: skyBluePolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook },
    { id: 11, name: "Sky Green Polo", img: skyGreenPolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialSkyGreen: true },
    { id: 12, name: "Pure White Polo", img: whitePolo, sizes: ["S", "M", "L", "XL", "XXL"], lookbook: placeholderLookbook, isSpecialWhite: true }
  ];

  const handleProductClick = (product) => {
    if (product.isSpecialBlack || product.id === 2) { setCurrentView('black-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialWhite || product.id === 12) { setCurrentView('white-theme-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.id === 8) { setCurrentView('pink-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.id === 10) { setCurrentView('skyblue-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.id === 6) { setCurrentView('maroon-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialBrown || product.id === 3) { setCurrentView('brown-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.id === 9) { setCurrentView('purple-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialSkyGreen || product.id === 11) { setCurrentView('skygreen-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialNavy || product.id === 7) { setCurrentView('navy-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialArmyGreen || product.id === 1) { setCurrentView('armygreen-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialExtraGrey || product.id === 4) { setCurrentView('extragrey-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else if (product.isSpecialGrey) { setCurrentView('grey-room'); window.scrollTo({ top: 0, behavior: 'smooth' }); } 
    else { setSelectedProduct(product); }
  };

  // Helper inside component to print the exact dynamic color ring variations
  const ColorGateway = ({ excludeView }) => {
    const filteredColors = allGatewayColors.filter(color => color.view !== excludeView);
    return (
      <div className="color-gateway-container">
        <span className="gateway-label">EXPLORE OTHER COLORS</span>
        <div className="color-circles-grid">
          {filteredColors.map((color, idx) => (
            <button
              key={idx}
              className="gateway-circle-btn"
              style={{ backgroundColor: color.hex }}
              title={color.name}
              onClick={() => {
                setCurrentView(color.view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      
      {/* HEADER SECTION */}
      <header className="premium-showcase-hero">
        <div className="hero-left-block">
          <div className="text-container-box">
            <h1 className="moving-text">
              {displayedText}
              <span className="cursor">|</span>
            </h1>
          </div>
        </div>
        
        <div className="hero-center-block">
          <div className="image-wrapper">
            <img src={jessicaImg} alt="Jessica" className="profile-img" />
          </div>
        </div>

        <div className="hero-right-block">
          <div className="contact-tray-wrapper">
            <span className="contact-tray-label">CONTACT ME</span>
            <div className="social-links-container">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-link instagram-native"><span className="react-icon-glyph"><FaInstagram /></span></a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="social-icon-link twitter-native"><span className="react-icon-glyph"><FaXTwitter /></span></a>
              <a href="https://www.tiktok.com/@jesy__ka?_r=1&_t=ZS-96yCcf3OWeL" target="_blank" rel="noreferrer" className="social-icon-link tiktok-native"><span className="react-icon-glyph"><FaTiktok /></span></a>
              <a href="https://wa.me/2349012628089?text=Hello%20Jessica,%20I'm%20interested%20in%20ordering%20a%20polo%20shirt!" target="_blank" rel="noreferrer" className="social-icon-link whatsapp-native"><span className="react-icon-glyph"><FaWhatsapp /></span></a>
            </div>
          </div>
        </div>
      </header>

      {/* CORE VIEW MANAGER GATE */}
      {currentView === 'home' && (
        <section className="showcase-section">
          <div className="showcase-header">
            <span className="subtitle">INTRODUCING</span>
            <h2 className="main-title">MEN & WOMEN <span>CLOTHING</span></h2>
            <p className="main-subtitle-tag">BASIC FITS TEES</p>
            
            {/* Show all 12 colors on core front page catalog list */}
            <ColorGateway excludeView="" />
            
            <div className="header-line"></div>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card" onClick={() => handleProductClick(product)}>
                <div className="product-image-wrapper">
                  <span className="info-signal-dot"></span>
                  <img src={product.img} alt={product.name} className="product-img" />
                  <div className="view-style-overlay">Enter Immersive Room</div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="sizes-container">
                    <span className="sizes-label">SIZES:</span>
                    <div className="sizes-list">
                      {product.sizes.map((size, idx) => (
                        <span key={idx} className="size-tag">{size}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE BLACK POLO BRAND SHOWROOM PAGE */}
      {currentView === 'black-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={blackPolo} alt="Classic Black Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>CLASSIC BLACK POLO</h2>
              <p>Explore structural aesthetics, style variations, and dynamic look presentations across our creative catalog sequence.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          {/* Color ring options inside the room */}
          <ColorGateway excludeView="black-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {blackAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Black polo style alternative look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE WHITE POLO BRAND SHOWROOM PAGE */}
      {currentView === 'white-theme-room' && (
        <section className="immersive-brand-room white-theme-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={whitePolo} alt="Pure White Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>PURE WHITE POLO</h2>
              <p>A pristine look into our clean lines, dynamic structural alignment, and bright design choices.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="white-theme-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {whiteAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`White polo style alternative look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE PINK POLO BRAND SHOWROOM PAGE */}
      {currentView === 'pink-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={pinkPolo} alt="Pastel Pink Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>PASTEL PINK POLO</h2>
              <p>Explore modern aesthetic expressions, warm visual presentations, and premium layout choices across our collection.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="pink-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {pinkAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Pink polo style alternative look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE SKY BLUE POLO BRAND SHOWROOM PAGE */}
      {currentView === 'skyblue-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={skyBluePolo} alt="Sky Blue Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>SKY BLUE POLO</h2>
              <p>Experience bright aesthetic styling, active structural motion layers, and fluid framing choices engineered for this collection.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="skyblue-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {skyBlueAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Sky blue polo presentation variation look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE MAROON POLO BRAND SHOWROOM PAGE */}
      {currentView === 'maroon-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={maroonPolo} alt="Premium Maroon Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>PREMIUM MAROON POLO</h2>
              <p>Explore deep tones, sophisticated structural styling, and dynamic catalog sequences crafted for this collection.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="maroon-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {maroonAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Maroon polo alternative aesthetic view ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE EARTHEN BROWN POLO BRAND SHOWROOM PAGE */}
      {currentView === 'brown-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={brownPolo} alt="Earthen Brown Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>EARTHEN BROWN POLO</h2>
              <p>Explore minimalist aesthetic treatments, rich warm tones, and modern structured media layouts across our collection.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="brown-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {brownAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Brown polo lookbook alternative presentation frame ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE ROYAL PURPLE POLO BRAND SHOWROOM PAGE */}
      {currentView === 'purple-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={purplePolo} alt="Royal Purple Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>ROYAL PURPLE POLO</h2>
              <p>Vibrant energy profiles, sophisticated structural tailoring, and dynamic layout tracking options built for this style collection.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="purple-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {purpleAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Royal purple polo lookbook presentation frame ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE SKY GREEN POLO BRAND SHOWROOM PAGE */}
      {currentView === 'skygreen-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={skyGreenPolo} alt="Sky Green Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>SKY GREEN POLO</h2>
              <p>Refreshingly bright palette aesthetics, crisp structural designs, and selective motion layers engineered for this visual presentation.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="skygreen-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {skygreenAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Sky green polo visual presentation framing layer ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE NAVY BLUE POLO BRAND SHOWROOM PAGE */}
      {currentView === 'navy-room' && (
        <section className="immersive-brand-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={navyBluePolo} alt="Navy Blue Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>NAVY BLUE POLO</h2>
              <p>Deep oceanic tones, sleek professional sizing contours, and dynamic layered look configurations tailored for this launch lookbook.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="navy-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound</p>
          </div>

          <div className="showroom-masonry-grid">
            {navyAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Navy blue polo lookbook asset layout matrix ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE ARMY GREEN POLO BRAND SHOWROOM PAGE */}
      {currentView === 'armygreen-room' && (
        <section className="immersive-brand-room army-green-theme-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={armyGreenPolo} alt="Rugged Army Green Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>MILITARY ARMY GREEN POLO</h2>
              <p>Explore a rugged yet refined landscape featuring structured utility tones.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="armygreen-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound.</p>
          </div>

          <div className="showroom-masonry-grid">
            {armyGreenAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Army green polo style alternative look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE EXTRA GREY POLO BRAND SHOWROOM PAGE */}
      {currentView === 'extragrey-room' && (
        <section className="immersive-brand-room extra-grey-theme-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={extraGreyPolo} alt="Extra Grey Polo Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>EXTRA GREY POLO</h2>
              <p>Discover premium styling and modern sophistication through our immersive visual gallery.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                  <span className="size-tag">XXL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="extragrey-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound.</p>
          </div>

          <div className="showroom-masonry-grid">
            {extraGreyAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Extra Grey Polo style ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IMMERSIVE GREY POLO BRAND SHOWROOM PAGE */}
      {currentView === 'grey-room' && (
        <section className="immersive-brand-room grey-theme-room">
          <button className="back-to-catalog-btn" onClick={() => setCurrentView('home')}>
            <FaArrowLeft /> Back to Catalog
          </button>

          <div className="showroom-head-banner">
            <div className="banner-visual-box">
              <img src={greyPolo} alt="Premium Grey Polo Head Header" />
            </div>
            <div className="banner-content-box">
              <span className="room-badge">EXCLUSIVE SHOWROOM</span>
              <h2>PREMIUM GREY POLO</h2>
              <p>Discover a timeless and sophisticated collection featuring premium grey tones with modern elegance.</p>
              <div className="banner-sizes">
                <span>AVAILABLE SIZES:</span>
                <div className="banner-tags">
                  <span className="size-tag">S</span>
                  <span className="size-tag">M</span>
                  <span className="size-tag">L</span>
                  <span className="size-tag">XL</span>
                </div>
              </div>
            </div>
          </div>

          <ColorGateway excludeView="grey-room" />

          <div className="masonry-attraction-header">
            <h3>VISUAL INSPIRATION SEQUENCE</h3>
            <p>Click on any frame to preview asset interactions closely with clear sound.</p>
          </div>

          <div className="showroom-masonry-grid">
            {greyAssets.map((asset) => (
              <div key={asset.id} className="masonry-item" onClick={() => setActiveMediaPop(asset)}>
                {asset.type === 'video' ? (
                  <div className="video-card-container">
                    <video src={asset.url} autoPlay loop muted playsInline />
                    <span className="video-status-tag">Video clip</span>
                  </div>
                ) : (
                  <img src={asset.url} alt={`Grey Polo style look ${asset.id}`} />
                )}
                <div className="masonry-item-hover">
                  <span>View Frame</span>
                </div>
              </div>
            ))}
          </div>
        </section>
)}
    </div>
  ); // This closes the main return statement of your component
} // This closes the function App() {} block

export default App;
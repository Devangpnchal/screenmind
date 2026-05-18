import { useState, useEffect } from "react";
import { Home, Search, LayoutGrid, Bell, ArrowLeft, Zap, Clock, Archive, X, Check, ChevronRight } from "lucide-react";

// ─── Detect real mobile device ────────────────────────────────────────────────
const isMobile = () => typeof window !== 'undefined' && window.innerWidth <= 480;

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg: '#080808', surf: '#111111', card: '#181818',
  accent: '#9F8FEF', accentBg: 'rgba(159,143,239,0.1)',
  teal: '#52D9B5', orange: '#F08A4B', blue: '#6B9FEF',
  text: '#FFFFFF', textSec: 'rgba(255,255,255,0.5)',
  textMut: 'rgba(255,255,255,0.22)',
  border: 'rgba(255,255,255,0.07)', border2: 'rgba(255,255,255,0.11)',
};

// ─── SVG Thumbnails ───────────────────────────────────────────────────────────
const Thumbnails = {
  1: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t1bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1C0F00"/><stop offset="100%" stopColor="#2E1A00"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t1bg)"/>
      <circle cx="130" cy="20" r="28" fill="rgba(255,160,30,0.07)"/>
      <circle cx="20" cy="75" r="20" fill="rgba(255,130,0,0.06)"/>
      <ellipse cx="80" cy="82" rx="44" ry="7" fill="rgba(0,0,0,0.45)"/>
      <ellipse cx="80" cy="76" rx="42" ry="9" fill="#2A1800"/>
      <ellipse cx="80" cy="76" rx="38" ry="7" fill="#1E1000"/>
      <rect x="44" y="60" width="72" height="14" rx="4" fill="#8B5E1A"/>
      <rect x="46" y="60" width="68" height="5" rx="2" fill="#A0722A" opacity="0.5"/>
      <rect x="44" y="44" width="72" height="18" rx="3" fill="#F5EDD8"/>
      <rect x="46" y="45" width="40" height="6" rx="2" fill="rgba(255,255,255,0.3)"/>
      <rect x="44" y="32" width="72" height="14" rx="4" fill="#FF8C00"/>
      <rect x="44" y="32" width="72" height="7" rx="4" fill="#FFA020"/>
      <rect x="50" y="33" width="22" height="3" rx="1.5" fill="rgba(255,220,100,0.35)"/>
      <ellipse cx="96" cy="32" rx="7" ry="4" fill="#2E7D32" transform="rotate(-30 96 32)"/>
      <path d="M102,28 Q108,24 112,28 Q108,34 102,28Z" fill="#FFAB00"/>
      <rect x="6" y="6" width="54" height="14" rx="4" fill="#25D366" opacity="0.92"/>
      <text x="10" y="16" fontFamily="Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#FFF">💬 WhatsApp</text>
      <rect x="0" y="80" width="160" height="16" fill="rgba(0,0,0,0.62)"/>
      <text x="8" y="91" fontFamily="Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#FFCC66">NO-BAKE MANGO CHEESECAKE</text>
    </svg>
  ),
  2: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t2bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#030818"/><stop offset="100%" stopColor="#0A1240"/>
        </linearGradient>
        <linearGradient id="t2title" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9F8FEF"/><stop offset="100%" stopColor="#5B8DEF"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t2bg)"/>
      {[20,40,60,80,100,120,140].map(x => [15,30,45,60,75].map(y => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="0.8" fill="rgba(159,143,239,0.18)"/>
      )))}
      <circle cx="140" cy="22" r="14" fill="none" stroke="rgba(159,143,239,0.18)" strokeWidth="1.5"/>
      <circle cx="140" cy="22" r="8" fill="rgba(159,143,239,0.08)"/>
      <text x="8" y="32" fontFamily="Arial Black,Arial,sans-serif" fontSize="22" fontWeight="900" fill="url(#t2title)" letterSpacing="-1">UI/UX</text>
      <text x="8" y="46" fontFamily="Arial,sans-serif" fontSize="9.5" fontWeight="800" fill="rgba(255,255,255,0.6)" letterSpacing="2.5">DESIGN INTERNSHIP</text>
      <rect x="8" y="50" width="90" height="1" fill="rgba(159,143,239,0.25)"/>
      <rect x="8" y="55" width="36" height="12" rx="3" fill="rgba(159,143,239,0.18)" stroke="rgba(159,143,239,0.35)" strokeWidth="0.5"/>
      <text x="26" y="63.5" fontFamily="Arial,sans-serif" fontSize="7" fill="#9F8FEF" textAnchor="middle" fontWeight="700">REMOTE</text>
      <rect x="49" y="55" width="48" height="12" rx="3" fill="rgba(91,141,239,0.18)" stroke="rgba(91,141,239,0.35)" strokeWidth="0.5"/>
      <text x="73" y="63.5" fontFamily="Arial,sans-serif" fontSize="7" fill="#6B9FEF" textAnchor="middle" fontWeight="700">₹15K / MONTH</text>
      <text x="8" y="78" fontFamily="Arial,sans-serif" fontSize="7.5" fill="rgba(255,255,255,0.35)">Pixelcraft Studio</text>
      <rect x="0" y="82" width="160" height="14" fill="rgba(239,68,68,0.2)"/>
      <text x="80" y="91.5" fontFamily="Arial,sans-serif" fontSize="7.5" fill="#F87171" textAnchor="middle" fontWeight="700">⚠ APPLY BY DECEMBER 18, 2024</text>
      <rect x="104" y="6" width="50" height="14" rx="4" fill="#C13584" opacity="0.9"/>
      <text x="129" y="16" fontFamily="Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#FFF" textAnchor="middle">📸 Instagram</text>
    </svg>
  ),
  3: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t3bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06040F"/><stop offset="100%" stopColor="#0C0820"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t3bg)"/>
      <rect x="0" y="0" width="160" height="20" fill="rgba(159,143,239,0.14)"/>
      <text x="8" y="13.5" fontFamily="Arial Black,Arial,sans-serif" fontSize="9.5" fontWeight="900" fill="#9F8FEF" letterSpacing="0.5">DSA MASTERY ROADMAP</text>
      <rect x="122" y="5" width="32" height="11" rx="3" fill="rgba(82,217,181,0.2)" stroke="rgba(82,217,181,0.35)" strokeWidth="0.5"/>
      <text x="138" y="12.5" fontFamily="Arial,sans-serif" fontSize="7" fill="#52D9B5" textAnchor="middle" fontWeight="700">6 WEEKS</text>
      {[
        {cx:20, cy:40, lbl:'Arrays', clr:'#6B9FEF'},
        {cx:60, cy:40, lbl:'Strings', clr:'#9F8FEF'},
        {cx:100, cy:40, lbl:'Linked\nList', clr:'#52D9B5'},
        {cx:140, cy:40, lbl:'Stacks', clr:'#F08A4B'},
      ].map((n, i) => (
        <g key={i}>
          {i > 0 && <>
            <line x1={n.cx-27} y1={n.cy} x2={n.cx-13} y2={n.cy} stroke={n.clr} strokeWidth="1" strokeDasharray="2,2" opacity="0.5"/>
            <polygon points={`${n.cx-14},${n.cy-3} ${n.cx-14},${n.cy+3} ${n.cx-9},${n.cy}`} fill={n.clr} opacity="0.5"/>
          </>}
          <circle cx={n.cx} cy={n.cy} r="12" fill={`${n.clr}1A`} stroke={n.clr} strokeWidth="1.5"/>
          <text x={n.cx} y={n.lbl.includes('\n') ? n.cy-1 : n.cy+3.5} fontFamily="Arial,sans-serif" fontSize="5.5" fill={n.clr} textAnchor="middle" fontWeight="700">{n.lbl.split('\n')[0]}</text>
          {n.lbl.includes('\n') && <text x={n.cx} y={n.cy+6} fontFamily="Arial,sans-serif" fontSize="5.5" fill={n.clr} textAnchor="middle" fontWeight="700">{n.lbl.split('\n')[1]}</text>}
        </g>
      ))}
      <line x1="80" y1="52" x2="80" y2="58" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="2,2"/>
      {[
        {cx:30, cy:72, lbl:'Trees', clr:'#F472B6'},
        {cx:80, cy:72, lbl:'Graphs', clr:'#FBBF24'},
        {cx:130, cy:72, lbl:'DP', clr:'#F87171'},
      ].map((n, i) => (
        <g key={i}>
          {i > 0 && <>
            <line x1={n.cx-37} y1={n.cy} x2={n.cx-13} y2={n.cy} stroke={n.clr} strokeWidth="1" strokeDasharray="2,2" opacity="0.5"/>
            <polygon points={`${n.cx-14},${n.cy-3} ${n.cx-14},${n.cy+3} ${n.cx-9},${n.cy}`} fill={n.clr} opacity="0.5"/>
          </>}
          <circle cx={n.cx} cy={n.cy} r="12" fill={`${n.clr}1A`} stroke={n.clr} strokeWidth="1.5"/>
          <text x={n.cx} y={n.cy+3.5} fontFamily="Arial,sans-serif" fontSize="6" fill={n.clr} textAnchor="middle" fontWeight="700">{n.lbl}</text>
        </g>
      ))}
      <line x1="20" y1="52" x2="30" y2="60" stroke="rgba(244,114,182,0.25)" strokeWidth="1" strokeDasharray="2,2"/>
      <line x1="100" y1="52" x2="80" y2="60" stroke="rgba(251,191,36,0.25)" strokeWidth="1" strokeDasharray="2,2"/>
      <line x1="140" y1="52" x2="130" y2="60" stroke="rgba(248,113,113,0.25)" strokeWidth="1" strokeDasharray="2,2"/>
      <rect x="6" y="24" width="44" height="12" rx="3" fill="rgba(240,138,75,0.88)"/>
      <text x="10" y="32.5" fontFamily="Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#FFF">🌐 Browser</text>
      <rect x="0" y="84" width="160" height="12" fill="rgba(0,0,0,0.4)"/>
      <text x="8" y="92" fontFamily="Arial,sans-serif" fontSize="6.5" fill="rgba(255,255,255,0.3)">leetcode.com/studyplan · 100 problems target</text>
    </svg>
  ),
  4: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t4bg" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#080000"/><stop offset="100%" stopColor="#1A0505"/>
        </linearGradient>
        <linearGradient id="t4surge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EF4444"/><stop offset="100%" stopColor="#F97316"/>
        </linearGradient>
        <linearGradient id="t4prize" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FBBF24"/><stop offset="100%" stopColor="#FCD34D"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t4bg)"/>
      <line x1="0" y1="80" x2="25" y2="80" stroke="rgba(239,68,68,0.18)" strokeWidth="1"/>
      <line x1="25" y1="80" x2="25" y2="60" stroke="rgba(239,68,68,0.18)" strokeWidth="1"/>
      <circle cx="25" cy="60" r="2.5" fill="rgba(239,68,68,0.35)"/>
      <text x="8" y="44" fontFamily="Arial Black,Arial,sans-serif" fontSize="30" fontWeight="900" fill="rgba(255,255,255,0.94)" letterSpacing="-1">TECH</text>
      <text x="8" y="66" fontFamily="Arial Black,Arial,sans-serif" fontSize="28" fontWeight="900" fill="url(#t4surge)" letterSpacing="-0.5">SURGE</text>
      <text x="10" y="77" fontFamily="Arial,sans-serif" fontSize="8" fontWeight="500" fill="rgba(255,255,255,0.28)" letterSpacing="4">2024</text>
      <rect x="102" y="26" width="52" height="26" rx="6" fill="rgba(251,191,36,0.12)" stroke="rgba(251,191,36,0.4)" strokeWidth="1"/>
      <text x="128" y="37" fontFamily="Arial,sans-serif" fontSize="6.5" fill="#FBBF24" textAnchor="middle" fontWeight="700">PRIZE POOL</text>
      <text x="128" y="49" fontFamily="Arial Black,Arial,sans-serif" fontSize="13" fill="url(#t4prize)" textAnchor="middle" fontWeight="900">₹50K</text>
      <rect x="102" y="57" width="52" height="13" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
      <text x="128" y="66.5" fontFamily="Arial,sans-serif" fontSize="7.5" fill="rgba(255,255,255,0.5)" textAnchor="middle" fontWeight="700">IIT DELHI</text>
      <rect x="6" y="6" width="56" height="14" rx="4" fill="#25D366" opacity="0.9"/>
      <text x="10" y="15.5" fontFamily="Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#FFF">💬 WhatsApp</text>
      <rect x="0" y="83" width="160" height="13" fill="rgba(239,68,68,0.22)"/>
      <text x="80" y="92" fontFamily="Arial,sans-serif" fontSize="7.5" fill="#FCA5A5" textAnchor="middle" fontWeight="700">REGISTER BY DEC 15 · techsurge.iitd.ac.in</text>
    </svg>
  ),
  5: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t5bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E0518"/><stop offset="100%" stopColor="#1C0828"/>
        </linearGradient>
        <linearGradient id="t5num" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F472B6"/><stop offset="100%" stopColor="#9333EA"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t5bg)"/>
      <text x="4" y="78" fontFamily="Arial Black,Arial,sans-serif" fontSize="72" fontWeight="900" fill="rgba(244,114,182,0.07)" letterSpacing="-5">30</text>
      <text x="5" y="68" fontFamily="Arial Black,Arial,sans-serif" fontSize="52" fontWeight="900" fill="url(#t5num)" letterSpacing="-2" opacity="0.92">30</text>
      <text x="68" y="36" fontFamily="Arial Black,Arial,sans-serif" fontSize="11" fontWeight="900" fill="rgba(255,255,255,0.9)" letterSpacing="0.5">DAY</text>
      <text x="64" y="50" fontFamily="Arial,sans-serif" fontSize="9" fontWeight="700" fill="rgba(255,255,255,0.5)" letterSpacing="1">CHALLENGE</text>
      {[
        {lbl:'WK 1', w:26, clr:'#52D9B5'},
        {lbl:'WK 2', w:34, clr:'#6B9FEF'},
        {lbl:'WK 3', w:44, clr:'#F08A4B'},
        {lbl:'WK 4', w:56, clr:'#F472B6'},
      ].map((b, i) => (
        <g key={i}>
          <text x="64" y={63 + i*9} fontFamily="Arial,sans-serif" fontSize="6" fill="rgba(255,255,255,0.35)" fontWeight="600">{b.lbl}</text>
          <rect x="84" y={57.5 + i*9} width={b.w} height="5.5" rx="2.8" fill={`${b.clr}28`}/>
          <rect x="84" y={57.5 + i*9} width={b.w} height="5.5" rx="2.8" fill={b.clr} opacity="0.72"/>
        </g>
      ))}
      <rect x="62" y="6" width="92" height="13" rx="4" fill="rgba(244,114,182,0.15)" stroke="rgba(244,114,182,0.3)" strokeWidth="0.5"/>
      <text x="108" y="14.5" fontFamily="Arial,sans-serif" fontSize="7" fill="#F472B6" textAnchor="middle" fontWeight="700">NO EQUIPMENT NEEDED</text>
      <rect x="6" y="6" width="50" height="14" rx="4" fill="#C13584" opacity="0.88"/>
      <text x="10" y="15.5" fontFamily="Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#FFF">📸 Instagram</text>
    </svg>
  ),
  6: (
    <svg viewBox="0 0 160 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="t6bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C0600"/><stop offset="100%" stopColor="#1C1000"/>
        </linearGradient>
        <linearGradient id="t6line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F08A4B"/><stop offset="80%" stopColor="#F08A4B"/><stop offset="100%" stopColor="#52D9B5"/>
        </linearGradient>
        <linearGradient id="t6area" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F08A4B" stopOpacity="0.22"/><stop offset="100%" stopColor="#F08A4B" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <rect width="160" height="96" fill="url(#t6bg)"/>
      <text x="8" y="13" fontFamily="Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="rgba(255,255,255,0.82)">OnePlus 12R — Price History</text>
      {[27,43,59].map(y => <line key={y} x1="18" y1={y} x2="152" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>)}
      <path d="M18,28 L38,31 L58,29 L78,32 L98,35 L118,33 L134,38 L148,65 L152,68 L152,80 L18,80 Z" fill="url(#t6area)"/>
      <path d="M18,28 L38,31 L58,29 L78,32 L98,35 L118,33 L134,38 L148,65 L152,68" fill="none" stroke="url(#t6line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="152" cy="68" r="6" fill="rgba(82,217,181,0.18)"/>
      <circle cx="152" cy="68" r="3.5" fill="#52D9B5"/>
      <rect x="88" y="70" width="60" height="12" rx="3" fill="rgba(82,217,181,0.14)" stroke="rgba(82,217,181,0.32)" strokeWidth="0.7"/>
      <text x="118" y="78.5" fontFamily="Arial,sans-serif" fontSize="6.5" fill="#52D9B5" textAnchor="middle" fontWeight="800">ALL TIME LOW</text>
      <rect x="6" y="70" width="78" height="16" rx="5" fill="rgba(240,138,75,0.16)" stroke="rgba(240,138,75,0.35)" strokeWidth="0.8"/>
      <text x="45" y="81" fontFamily="Arial Black,Arial,sans-serif" fontSize="11" fill="#F08A4B" textAnchor="middle" fontWeight="900">₹29,999</text>
      <rect x="6" y="18" width="44" height="12" rx="3" fill="rgba(240,138,75,0.88)"/>
      <text x="10" y="26.5" fontFamily="Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#FFF">🌐 Browser</text>
    </svg>
  ),
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const onboardData = [
  { emoji: '🖼️', title: 'Your gallery has a memory now', desc: 'Every image you save — screenshots, WhatsApp forwards, Instagram saves, browser downloads — ScreenMind reads it and remembers why it matters.', color: '#9F8FEF' },
  { emoji: '🤖', title: 'AI reads every image you save', desc: 'Text, objects, prices, dates, recipes, event posters — our AI extracts what matters and organises it automatically, no tagging needed.', color: '#52D9B5' },
  { emoji: '🔔', title: 'Reminds you at the right moment', desc: '"That recipe saved 2 weeks ago", "Event starts tomorrow", "Deadline from that job poster" — we surface it when it counts.', color: '#F08A4B' },
];

const images = [
  { id: 1, source: 'WhatsApp', sourceIcon: '💬', category: 'Recipes', catColor: '#52D9B5', title: 'Mango Cheesecake Recipe', snippet: 'Forwarded by Priya · 4 ingredients · No-bake', time: '1h ago', reminder: false, imageType: 'WhatsApp Forward', extractedText: 'NO-BAKE MANGO CHEESECAKE\n\nIngredients:\n• 200g digestive biscuits\n• 250g cream cheese\n• 1 cup mango pulp\n• 200ml whipped cream\n\nMethod:\n1. Crush biscuits, press into tin\n2. Mix cream cheese + mango pulp\n3. Fold in whipped cream\n4. Chill for 4 hours\n\nServes 8', aiSummary: 'No-bake mango cheesecake recipe forwarded on WhatsApp. 4 ingredients, serves 8. Saved on a Sunday — weekend project?', dates: [], objects: ['Food', 'Recipe', 'Dessert'] },
  { id: 2, source: 'Instagram', sourceIcon: '📸', category: 'Jobs', catColor: '#6B9FEF', title: 'UI/UX Internship Poster', snippet: 'Pixelcraft Studio · ₹15k stipend · Apply by Dec 18', time: '3h ago', reminder: true, imageType: 'Instagram Save', extractedText: 'UI/UX Design Internship\n\nCompany: Pixelcraft Studio\nDuration: 3 months\nStipend: ₹15,000/month\nMode: Remote\nDeadline: December 18, 2024\n\nRequirements:\n• Figma proficiency\n• Portfolio mandatory', aiSummary: 'Internship poster saved from Instagram. Deadline Dec 18 — 6 days away. Portfolio and Figma required.', dates: ['December 18, 2024'], objects: ['Poster', 'Job', 'Internship'] },
  { id: 3, source: 'Browser', sourceIcon: '🌐', category: 'Study', catColor: '#9F8FEF', title: 'DSA Roadmap Infographic', snippet: 'Arrays → Trees → Graphs · 6-week plan', time: '1d ago', reminder: true, imageType: 'Browser Download', extractedText: 'DSA MASTERY ROADMAP\n\nWeek 1-2: Arrays & Strings\nWeek 3: Linked Lists & Stacks\nWeek 4: Trees & BST\nWeek 5: Graphs & BFS/DFS\nWeek 6: DP & Recursion\n\nDaily: 2 LeetCode problems\nTarget: 100 problems in 6 weeks', aiSummary: '6-week DSA roadmap downloaded from browser. Daily practice targets detected. Set weekly reminders to stay on track.', dates: [], objects: ['Infographic', 'Roadmap', 'Study Plan'] },
  { id: 4, source: 'WhatsApp', sourceIcon: '💬', category: 'Events', catColor: '#F87171', title: 'TechSurge 2024 — IIT Delhi', snippet: 'Dec 19–20 · Hackathon ₹50k · Register by Dec 15', time: '2d ago', reminder: true, imageType: 'WhatsApp Forward', extractedText: 'TECHSURGE 2024\nAnnual Tech Fest — IIT Delhi\n\nDates: December 19–20, 2024\nVenue: Main Auditorium\n\nEvents:\n• Hackathon (₹50k prize pool)\n• Robo Wars · Paper Presentation\n\nRegistration: techsurge.iitd.ac.in\nLast date: December 15, 2024\nFree entry + accommodation', aiSummary: 'Event poster forwarded on WhatsApp. Registration deadline Dec 15 — TODAY! Hackathon prize ₹50k.', dates: ['December 15, 2024', 'December 19–20'], objects: ['Event Poster', 'Fest', 'Hackathon'] },
  { id: 5, source: 'Instagram', sourceIcon: '📸', category: 'Health', catColor: '#F472B6', title: '30-Day Home Workout Challenge', snippet: 'Saved from @fitlife · No equipment · Full body', time: '4d ago', reminder: false, imageType: 'Instagram Save', extractedText: '30-DAY HOME WORKOUT CHALLENGE\n\nWeek 1: Foundation (20 min/day)\nWeek 2: Build (30 min/day)\nWeek 3: Intensity (40 min/day)\nWeek 4: Peak (45 min/day)\n\nNo equipment needed\nMon: Upper body · Wed: Core · Fri: Lower body', aiSummary: 'Workout plan saved 4 days ago from Instagram. You saved it on Monday — week 1 should already be in progress!', dates: [], objects: ['Fitness Plan', 'Workout', 'Schedule'] },
  { id: 6, source: 'Browser', sourceIcon: '🌐', category: 'Shopping', catColor: '#F08A4B', title: 'OnePlus 12R Price History', snippet: 'All-time low ₹29,999 · Flipkart · Expires Dec 14', time: '5d ago', reminder: false, imageType: 'Browser Download', extractedText: 'OnePlus 12R Price History Chart\n\nCurrent: ₹29,999 (All-time low!)\nMRP: ₹39,999 · Discount: 25%\n\nAvailable on: Flipkart Big Billion Days\nOffer valid till: December 14, 2024\n\nSpecs: 6.78" AMOLED · 5000mAh\n80W Charging · Rating: 4.4/5', aiSummary: 'Price chart saved from browser. All-time low — expires Dec 14, tomorrow. This is the right time to buy.', dates: ['December 14, 2024'], objects: ['Product', 'Price Chart', 'Smartphone'] },
];

const librarySources = [
  { label: 'Screenshots', icon: '📱', color: '#6B9FEF', count: 24, desc: 'Phone & app screenshots' },
  { label: 'WhatsApp', icon: '💬', color: '#25D366', count: 18, desc: 'Forwards & saved media' },
  { label: 'Instagram', icon: '📸', color: '#E1306C', count: 12, desc: 'Saved posts & reels' },
  { label: 'Downloads', icon: '⬇️', color: '#F08A4B', count: 9, desc: 'Browser & app downloads' },
  { label: 'Camera', icon: '📷', color: '#FBBF24', count: 7, desc: 'Whiteboard & doc photos' },
];

const libraryCats = [
  { label: 'Recipes', icon: '🍳', color: '#52D9B5', count: 7 },
  { label: 'Events', icon: '🎉', color: '#F87171', count: 5 },
  { label: 'Jobs', icon: '💼', color: '#6B9FEF', count: 8 },
  { label: 'Study', icon: '📚', color: '#9F8FEF', count: 11 },
  { label: 'Health', icon: '💪', color: '#F472B6', count: 6 },
  { label: 'Shopping', icon: '🛍️', color: '#F08A4B', count: 9 },
  { label: 'Finance', icon: '💰', color: '#FBBF24', count: 4 },
  { label: 'Travel', icon: '✈️', color: '#52D9B5', count: 5 },
];

const lockNotifs = [
  { id: 'n1', urgent: true, emoji: '🎉', time: 'now', title: 'TechSurge registration closes TODAY!', body: 'WhatsApp forward saved 2 days ago — Dec 15 is last date for IIT Delhi hackathon (₹50k prize).', category: 'Events', catColor: '#F87171', actions: ['View Image', 'Dismiss'] },
  { id: 'n2', urgent: true, emoji: '📱', time: '9:12 AM', title: 'OnePlus deal expires tomorrow', body: 'Price chart downloaded from browser — all-time low ₹29,999 on Flipkart ends Dec 14.', category: 'Shopping', catColor: '#F08A4B', actions: ['View Image', 'Dismiss'] },
  { id: 'n3', urgent: false, emoji: '🎨', time: '8:30 AM', title: 'Internship deadline in 6 days', body: 'UI/UX poster saved from Instagram. Apply by Dec 18 — Figma portfolio required.', category: 'Jobs', catColor: '#6B9FEF', actions: ['Open Poster', 'Snooze'] },
  { id: 'n4', urgent: false, emoji: '💪', time: 'Yesterday', title: 'You saved a workout plan 4 days ago', body: 'That 30-day challenge from Instagram — have you started yet? Week 1 is only 20 min/day.', category: 'Health', catColor: '#F472B6', actions: ['See Plan', 'Dismiss'] },
  { id: 'n5', urgent: false, emoji: '🖼️', time: 'Yesterday', title: '6 new images analysed from gallery', body: 'WhatsApp forwards, an Instagram save, and 1 browser download — all categorised and ready.', category: null, catColor: '#9F8FEF', actions: ['View All', 'Dismiss'] },
];

// ─── Shared UI ─────────────────────────────────────────────────────────────────
function SourceBadge({ source, icon }) {
  const palette = { WhatsApp: '#25D366', Instagram: '#E1306C', Browser: '#F08A4B', Screenshot: '#6B9FEF' };
  const color = palette[source] || '#9F8FEF';
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 7px', borderRadius: '5px', background: `${color}18`, border: `1px solid ${color}28` }}>
      <span style={{ fontSize: '9px' }}>{icon}</span>
      <span style={{ fontSize: '10px', color, fontWeight: 600 }}>{source}</span>
    </div>
  );
}

function Pill({ label, active, color, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', border: `1px solid ${active ? color : C.border2}`, background: active ? `${color}20` : 'transparent', color: active ? color : C.textSec, fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0, transition: 'all 0.18s' }}>{label}</button>
  );
}

function ImageCard({ img, onTap }) {
  return (
    <div onClick={() => onTap(img)} style={{ borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', border: `1px solid ${C.border}`, background: C.card }}>
      <div style={{ height: '96px', position: 'relative', overflow: 'hidden' }}>
        {Thumbnails[img.id]}
        {img.reminder && (
          <div style={{ position: 'absolute', top: '7px', right: '8px', width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 7px #EF4444, 0 0 14px rgba(239,68,68,0.4)', zIndex: 10 }} />
        )}
      </div>
      <div style={{ padding: '9px 11px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: img.catColor, flexShrink: 0 }} />
          <span style={{ fontSize: '10px', color: img.catColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{img.category}</span>
        </div>
        <p style={{ margin: '0 0 3px', fontSize: '12px', fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{img.title}</p>
        <p style={{ margin: '0 0 4px', fontSize: '11px', color: C.textSec, lineHeight: 1.4 }}>{img.snippet}</p>
        <p style={{ margin: 0, fontSize: '10px', color: C.textMut }}>{img.time}</p>
      </div>
    </div>
  );
}

function BottomNav({ active, onHome, onSearch, onLibrary }) {
  const items = [
    { id: 'home', icon: Home, label: 'Feed', fn: onHome },
    { id: 'search', icon: Search, label: 'Search', fn: onSearch },
    { id: 'categories', icon: LayoutGrid, label: 'Library', fn: onLibrary },
    { id: 'alerts', icon: Bell, label: 'Alerts', fn: () => {} },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: `${C.surf}EE`, backdropFilter: 'blur(12px)', borderTop: `1px solid ${C.border}`, display: 'flex', paddingBottom: 'env(safe-area-inset-bottom, 18px)' }}>
      {items.map(({ id, icon: Icon, label, fn }) => (
        <button key={id} onClick={fn} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer' }}>
          <Icon size={20} color={active === id ? C.accent : C.textMut} />
          <span style={{ fontSize: '10px', color: active === id ? C.accent : C.textMut, fontWeight: active === id ? 600 : 400 }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────
function SplashScreen({ onTap }) {
  return (
    <div onClick={onTap} style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', cursor: 'pointer' }}>
      <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: `radial-gradient(circle, ${C.accent}0C 0%, transparent 70%)` }} />
      {[{e:'💬',x:'16%',y:'26%',r:'12deg'},{e:'📸',x:'70%',y:'21%',r:'-8deg'},{e:'🌐',x:'12%',y:'63%',r:'7deg'},{e:'📱',x:'74%',y:'65%',r:'-11deg'}].map((b,i) => (
        <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, fontSize: '22px', opacity: 0.22, transform: `rotate(${b.r})`, pointerEvents: 'none' }}>{b.e}</div>
      ))}
      <div style={{ width: '78px', height: '78px', borderRadius: '24px', background: 'linear-gradient(135deg, #1A1060 0%, #2D1B8F 100%)', border: `1px solid ${C.accent}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', boxShadow: `0 0 40px ${C.accent}30, 0 8px 30px rgba(0,0,0,0.5)` }}>🖼️</div>
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <div style={{ fontSize: '28px', fontWeight: 700, color: C.text, letterSpacing: '-0.8px' }}>ScreenMind</div>
        <div style={{ fontSize: '13px', color: C.textSec, marginTop: '5px', lineHeight: 1.5, maxWidth: '260px' }}>AI memory for every image in your gallery</div>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '14px', flexWrap: 'wrap', padding: '0 20px' }}>
          {[['💬','WhatsApp','#25D366'],['📸','Instagram','#E1306C'],['🌐','Browser','#F08A4B'],['📱','Screenshots','#6B9FEF']].map(([ic,lbl,clr]) => (
            <div key={lbl} style={{ padding: '4px 10px', borderRadius: '8px', background: `${clr}15`, border: `1px solid ${clr}25`, fontSize: '11px', color: clr, fontWeight: 500 }}>{ic} {lbl}</div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '48px', fontSize: '12px', color: C.textMut }}>Tap to continue →</div>
    </div>
  );
}

function OnboardingScreen({ step, onNext, onSkip }) {
  const d = onboardData[step];
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', padding: '60px 28px 42px' }}>
      {step < 2 && <button onClick={onSkip} style={{ position: 'absolute', top: '52px', right: '24px', fontSize: '13px', color: C.textSec, background: 'none', border: 'none', cursor: 'pointer' }}>Skip</button>}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '150px', height: '150px', borderRadius: '44px', background: `${d.color}12`, border: `1px solid ${d.color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '68px', boxShadow: `0 0 60px ${d.color}18` }}>{d.emoji}</div>
      </div>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontSize: '25px', fontWeight: 700, color: C.text, lineHeight: 1.2, margin: '0 0 12px', letterSpacing: '-0.5px' }}>{d.title}</h1>
        <p style={{ fontSize: '15px', color: C.textSec, lineHeight: 1.65, margin: 0 }}>{d.desc}</p>
      </div>
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '22px' }}>
        {[0,1,2].map(i => <div key={i} style={{ height: '4px', width: i === step ? '24px' : '6px', borderRadius: '2px', background: i === step ? d.color : C.border2, transition: 'all 0.28s' }} />)}
      </div>
      <button onClick={onNext} style={{ width: '100%', padding: '16px', borderRadius: '16px', background: d.color, border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: 600, color: '#000', letterSpacing: '-0.2px' }}>
        {step < 2 ? 'Continue' : 'Start for free →'}
      </button>
    </div>
  );
}

function HomeScreen({ onImageTap, onSearch, onLibrary }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'WhatsApp', 'Instagram', 'Browser', 'Events'];
  const filtered = filter === 'All' ? images
    : filter === 'Events' ? images.filter(i => i.category === 'Events')
    : images.filter(i => i.source === filter);

  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '50px 20px 10px', flexShrink: 0 }}>
        <div style={{ fontSize: '12px', color: C.textSec, marginBottom: '2px' }}>Good morning 👋</div>
        <div style={{ fontSize: '22px', fontWeight: 700, color: C.text, letterSpacing: '-0.5px' }}>Image Memory Feed</div>
        <div style={{ display: 'flex', gap: '7px', marginTop: '10px' }}>
          {[['💬','WhatsApp','#25D366'],['📸','Instagram','#E1306C'],['🌐','Browser','#F08A4B']].map(([ic,lbl,clr]) => (
            <div key={lbl} style={{ padding: '3px 9px', borderRadius: '7px', background: `${clr}14`, border: `1px solid ${clr}24`, fontSize: '11px', color: clr, fontWeight: 500 }}>{ic} {lbl}</div>
          ))}
        </div>
      </div>
      <div style={{ padding: '10px 20px 10px', flexShrink: 0 }}>
        <button onClick={onSearch} style={{ width: '100%', padding: '11px 16px', borderRadius: '12px', background: C.surf, border: `1px solid ${C.border2}`, display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <Search size={16} color={C.textMut} />
          <span style={{ fontSize: '14px', color: C.textMut }}>Search all your images...</span>
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ padding: '0 20px 14px' }}>
          <div style={{ fontSize: '11px', color: C.textMut, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '10px' }}>AI Reminders</div>
          <div onClick={() => onImageTap(images[3])} style={{ background: 'linear-gradient(135deg, #200A0A 0%, #2E1010 100%)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '14px', padding: '12px 14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <span style={{ fontSize: '18px' }}>🎉</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: C.text, lineHeight: 1.3 }}>TechSurge registration closes TODAY</div>
              <div style={{ fontSize: '11px', color: '#F87171', marginTop: '3px' }}>Events · 💬 WhatsApp Forward · Dec 15</div>
            </div>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 8px #EF4444', flexShrink: 0 }} />
          </div>
          <div onClick={() => onImageTap(images[1])} style={{ background: 'linear-gradient(135deg, #0A0814 0%, #120D20 100%)', border: `1px solid ${C.accent}1A`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <span style={{ fontSize: '18px' }}>🎨</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: C.text, lineHeight: 1.3 }}>Internship poster — deadline in 6 days</div>
              <div style={{ fontSize: '11px', color: '#6B9FEF', marginTop: '3px' }}>Jobs · 📸 Instagram Save · Dec 18</div>
            </div>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FBBF24', boxShadow: '0 0 7px #FBBF2450', flexShrink: 0 }} />
          </div>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingLeft: '20px', paddingRight: '20px' }}>
            {filters.map(f => <Pill key={f} label={f} active={filter === f} color={C.accent} onClick={() => setFilter(f)} />)}
          </div>
        </div>
        <div style={{ padding: '4px 20px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {filtered.map(i => <ImageCard key={i.id} img={i} onTap={onImageTap} />)}
          </div>
        </div>
      </div>
      <BottomNav active="home" onHome={() => {}} onSearch={onSearch} onLibrary={onLibrary} />
    </div>
  );
}

function DetailScreen({ img, onBack, reminderSet, onSetReminder }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '50px 20px 12px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: C.surf, border: `1px solid ${C.border2}`, borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <ArrowLeft size={18} color={C.text} />
        </button>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: C.text, lineHeight: 1.2 }}>{img.title}</div>
          <div style={{ marginTop: '4px', display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
            <SourceBadge source={img.source} icon={img.sourceIcon} />
            <span style={{ fontSize: '11px', color: img.catColor }}>{img.category}</span>
            <span style={{ fontSize: '11px', color: C.textMut }}>· {img.time}</span>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        <div style={{ borderRadius: '16px', overflow: 'hidden', height: '200px', marginBottom: '12px', border: `1px solid ${C.border}`, position: 'relative' }}>
          {Thumbnails[img.id]}
          <div style={{ position: 'absolute', bottom: '10px', right: '12px', background: 'rgba(0,0,0,0.6)', borderRadius: '6px', padding: '3px 8px', fontSize: '10px', color: 'rgba(255,255,255,0.75)' }}>{img.imageType}</div>
        </div>
        <div style={{ marginBottom: '11px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {img.objects?.map(o => <div key={o} style={{ padding: '4px 10px', borderRadius: '7px', background: C.surf, border: `1px solid ${C.border2}`, fontSize: '11px', color: C.textSec }}>{o}</div>)}
        </div>
        <div style={{ background: C.accentBg, border: `1px solid ${C.accent}2A`, borderRadius: '14px', padding: '12px 14px', marginBottom: '11px', display: 'flex', gap: '10px' }}>
          <Zap size={15} color={C.accent} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: C.accent, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '5px' }}>AI Summary</div>
            <div style={{ fontSize: '13px', color: C.text, lineHeight: 1.55 }}>{img.aiSummary}</div>
          </div>
        </div>
        <div style={{ background: C.card, borderRadius: '14px', padding: '12px 14px', marginBottom: '11px', border: `1px solid ${C.border}` }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>Text Extracted from Image</div>
          <pre style={{ margin: 0, fontSize: '12px', color: C.textSec, lineHeight: 1.65, fontFamily: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{img.extractedText}</pre>
        </div>
        {img.dates?.length > 0 && (
          <div style={{ marginBottom: '14px' }}>
            <div style={{ fontSize: '10px', fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>Detected Dates</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {img.dates.map(d => <div key={d} style={{ padding: '6px 12px', borderRadius: '8px', background: C.surf, border: `1px solid ${C.border2}`, fontSize: '12px', color: C.textSec, display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={12} color={C.accent} />{d}</div>)}
            </div>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', paddingBottom: '40px' }}>
          <button onClick={onSetReminder} style={{ gridColumn: '1 / -1', padding: '14px', borderRadius: '13px', cursor: 'pointer', background: reminderSet ? `${C.teal}1A` : C.accent, border: reminderSet ? `1px solid ${C.teal}44` : 'none', fontSize: '14px', fontWeight: 600, color: reminderSet ? C.teal : '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {reminderSet ? <><Check size={16} /> Reminder Set!</> : <>⏰ Set Reminder</>}
          </button>
          <button style={{ padding: '12px', borderRadius: '12px', background: C.surf, border: `1px solid ${C.border2}`, cursor: 'pointer', fontSize: '13px', color: C.textSec, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Archive size={14} color={C.textMut} /> Archive</button>
          <button style={{ padding: '12px', borderRadius: '12px', background: C.surf, border: `1px solid ${C.border2}`, cursor: 'pointer', fontSize: '13px', color: C.textSec, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Search size={14} color={C.textMut} /> Find Similar</button>
        </div>
      </div>
    </div>
  );
}

function SearchScreen({ query, setQuery, onBack, onImageTap }) {
  const suggestions = ['recipes from WhatsApp','internship posters','event registrations','workout plans','price charts','study infographics'];
  const results = query.length >= 2
    ? images.filter(i => [i.title,i.category,i.snippet,i.source,i.extractedText].some(t => t.toLowerCase().includes(query.toLowerCase())))
    : [];
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '50px 20px 14px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: '4px' }}><ArrowLeft size={22} color={C.text} /></button>
          <div style={{ flex: 1, background: C.surf, border: `1px solid ${C.border2}`, borderRadius: '12px', display: 'flex', alignItems: 'center', padding: '0 14px', gap: '8px' }}>
            <Search size={15} color={C.textMut} />
            <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder='Try "recipe" or "event poster"...' style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: '14px', color: C.text, padding: '12px 0', fontFamily: 'inherit' }} />
            {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><X size={14} color={C.textMut} /></button>}
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        {query.length < 2 ? (
          <>
            <div style={{ fontSize: '11px', color: C.textMut, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '12px' }}>Try asking</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => setQuery(s.split(' ')[0])} style={{ padding: '13px 16px', borderRadius: '13px', background: C.surf, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left' }}>
                  <Zap size={14} color={C.accent} />
                  <span style={{ fontSize: '14px', color: C.textSec }}>"{s}"</span>
                  <ChevronRight size={14} color={C.textMut} style={{ marginLeft: 'auto' }} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '11px', color: C.textMut, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '12px' }}>{results.length} result{results.length !== 1 ? 's' : ''} for "{query}"</div>
            {results.length === 0
              ? <div style={{ textAlign: 'center', padding: '48px 0', color: C.textMut, fontSize: '14px', lineHeight: 1.6 }}>Nothing found.<br /><span style={{ fontSize: '12px' }}>Try different keywords.</span></div>
              : <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', paddingBottom: '40px' }}>{results.map(i => <ImageCard key={i.id} img={i} onTap={onImageTap} />)}</div>
            }
          </>
        )}
      </div>
    </div>
  );
}

function LibraryScreen({ onBack, onHome, onSearch }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '50px 20px 16px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}><ArrowLeft size={22} color={C.text} /></button>
        <div style={{ fontSize: '20px', fontWeight: 700, color: C.text, letterSpacing: '-0.4px' }}>Library</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 100px' }}>
        <div style={{ fontSize: '11px', color: C.textMut, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '12px' }}>By Source</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          {librarySources.map(s => (
            <div key={s.label} style={{ background: C.card, borderRadius: '14px', padding: '13px 15px', border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: '13px', cursor: 'pointer' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', flexShrink: 0, background: `${s.color}14`, border: `1px solid ${s.color}24`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: C.text }}>{s.label}</div>
                <div style={{ fontSize: '12px', color: C.textSec, marginTop: '2px' }}>{s.desc}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '16px', fontWeight: 700, color: s.color }}>{s.count}</div>
                <div style={{ fontSize: '10px', color: C.textMut }}>images</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: '11px', color: C.textMut, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '12px' }}>By Category</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '9px' }}>
          {libraryCats.map(c => (
            <div key={c.label} style={{ background: C.card, borderRadius: '14px', padding: '14px', border: `1px solid ${C.border}`, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-14px', right: '-14px', width: '60px', height: '60px', borderRadius: '50%', background: `${c.color}0E`, pointerEvents: 'none' }} />
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>{c.icon}</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: C.text, marginBottom: '3px' }}>{c.label}</div>
              <div style={{ fontSize: '11px', color: c.color }}>{c.count} images</div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="categories" onHome={onHome} onSearch={onSearch} onLibrary={() => {}} />
    </div>
  );
}

function LockScreen({ onUnlock }) {
  const [expanded, setExpanded] = useState(null);
  const [dismissed, setDismissed] = useState([]);
  const [unlocking, setUnlocking] = useState(false);
  const visible = lockNotifs.filter(n => !dismissed.includes(n.id));
  const dismiss = (id, e) => { e.stopPropagation(); setDismissed(d => [...d, id]); if (expanded === id) setExpanded(null); };
  const handleUnlock = () => { setUnlocking(true); setTimeout(() => { setUnlocking(false); onUnlock(); }, 500); };

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(170deg, #07091A 0%, #0C0A1E 45%, #060C10 100%)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {[...Array(20)].map((_,i) => <div key={i} style={{ position: 'absolute', width: i%4===0?'2px':'1px', height: i%4===0?'2px':'1px', borderRadius:'50%', background:'rgba(255,255,255,0.5)', top:`${6+(i*19)%55}%`, left:`${4+(i*27)%90}%`, opacity:0.18+(i%4)*0.14 }} />)}
      <div style={{ position:'absolute', top:'6%', left:'15%', width:'230px', height:'230px', borderRadius:'50%', background:'radial-gradient(circle, rgba(80,50,200,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ padding: '54px 0 0', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: '80px', fontWeight: 200, color: '#FFF', letterSpacing: '-4px', lineHeight: 1, textShadow: '0 0 40px rgba(160,140,255,0.22)' }}>9:41</div>
        <div style={{ fontSize: '15px', color: 'rgba(255,255,255,0.48)', marginTop: '8px' }}>Sunday, December 12</div>
        {visible.some(n => n.urgent) && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '14px', padding: '6px 14px', background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '20px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 6px #EF4444' }} />
            <span style={{ fontSize: '12px', color: '#FCA5A5', fontWeight: 500 }}>{visible.filter(n=>n.urgent).length} urgent · tap to act</span>
          </div>
        )}
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 14px 0', maskImage: 'linear-gradient(to bottom, transparent 0px, black 10px, black calc(100% - 56px), transparent 100%)' }}>
        {visible.length === 0 && <div style={{ textAlign: 'center', padding: '40px 0', color: 'rgba(255,255,255,0.18)', fontSize: '14px' }}>No notifications</div>}
        {visible.map((n, idx) => {
          const isExp = expanded === n.id;
          return (
            <div key={n.id} onClick={() => setExpanded(isExp ? null : n.id)} style={{ marginBottom: '10px', borderRadius: '20px', overflow: 'hidden', background: n.urgent ? 'linear-gradient(135deg, rgba(239,68,68,0.11) 0%, rgba(10,6,20,0.85) 100%)' : 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)', border: n.urgent ? '1px solid rgba(239,68,68,0.28)' : '1px solid rgba(255,255,255,0.09)', cursor: 'pointer', transform: `scale(${1-idx*0.004})`, transition: 'all 0.2s' }}>
              <div style={{ padding: '10px 12px 0', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{ width: '21px', height: '21px', borderRadius: '6px', background: 'linear-gradient(135deg, #1A1060 0%, #2D1B8F 100%)', border: '1px solid rgba(159,143,239,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0 }}>🖼️</div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.42)' }}>ScreenMind</span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'rgba(255,255,255,0.26)' }}>{n.time}</span>
                <button onClick={(e) => dismiss(n.id, e)} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', cursor: 'pointer', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><X size={10} color="rgba(255,255,255,0.32)" /></button>
              </div>
              <div style={{ padding: '7px 12px 11px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '22px', flexShrink: 0, marginTop: '2px' }}>{n.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFF', lineHeight: 1.3, marginBottom: '3px' }}>{n.title}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)', lineHeight: 1.45, overflow: 'hidden', maxHeight: isExp ? '80px' : '18px', transition: 'max-height 0.24s ease' }}>{n.body}</div>
                  {n.category && <div style={{ marginTop: '5px', display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '6px', background: `${n.catColor}18`, border: `1px solid ${n.catColor}26` }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: n.catColor }} /><span style={{ fontSize: '10px', color: n.catColor, fontWeight: 600 }}>{n.category}</span></div>}
                </div>
              </div>
              {isExp && (
                <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  {n.actions.map((a, i) => <button key={a} onClick={(e) => { e.stopPropagation(); i===0 ? handleUnlock() : dismiss(n.id,e); }} style={{ flex: 1, padding: '12px 8px', background: 'none', border: 'none', borderLeft: i>0 ? '1px solid rgba(255,255,255,0.07)' : 'none', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit', fontWeight: i===0?600:400, color: i===0?'#9F8FEF':'rgba(255,255,255,0.32)' }}>{a}</button>)}
                </div>
              )}
            </div>
          );
        })}
        {visible.length > 1 && <div style={{ textAlign: 'right', padding: '0 4px 8px' }}><button onClick={() => setDismissed(lockNotifs.map(n=>n.id))} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', color: 'rgba(255,255,255,0.22)', fontFamily: 'inherit' }}>Clear all</button></div>}
      </div>
      <div style={{ padding: '10px 0 26px', textAlign: 'center', flexShrink: 0 }}>
        <button onClick={handleUnlock} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '40px', padding: '10px 30px', cursor: 'pointer', color: 'rgba(255,255,255,0.42)', fontSize: '13px', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: '8px', opacity: unlocking?0.4:1, transition: 'opacity 0.3s' }}>
          <span style={{ fontSize: '15px' }}>🔒</span>
          {unlocking ? 'Opening…' : 'Tap to unlock'}
        </button>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('lock');
  const [onboardStep, setOnboardStep] = useState(0);
  const [selectedImg, setSelectedImg] = useState(null);
  const [reminderSet, setReminderSet] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobile, setMobile] = useState(isMobile());

  useEffect(() => {
    const handler = () => setMobile(isMobile());
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const goHome = () => setScreen('home');
  const openImg = (i) => { setSelectedImg(i); setReminderSet(false); setScreen('detail'); };

  const appContent = (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: C.bg, overflow: 'hidden' }}>
      {/* Status bar — only show fake one on desktop frame */}
      {!mobile && (
        <>
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '110px', height: '32px', background: '#080808', zIndex: 100, borderRadius: '0 0 18px 18px' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '44px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 22px 8px', zIndex: 50, pointerEvents: 'none' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: C.text }}>9:41</span>
            <span style={{ fontSize: '11px', color: C.textSec }}>●●● 5G ▐▌</span>
          </div>
        </>
      )}
      {screen === 'lock'    && <LockScreen onUnlock={goHome} />}
      {screen === 'splash'  && <SplashScreen onTap={() => setScreen('onboard')} />}
      {screen === 'onboard' && <OnboardingScreen step={onboardStep} onNext={() => onboardStep < 2 ? setOnboardStep(s=>s+1) : goHome()} onSkip={goHome} />}
      {screen === 'home'    && <HomeScreen onImageTap={openImg} onSearch={() => setScreen('search')} onLibrary={() => setScreen('library')} />}
      {screen === 'detail'  && selectedImg && <DetailScreen img={selectedImg} onBack={goHome} reminderSet={reminderSet} onSetReminder={() => setReminderSet(true)} />}
      {screen === 'search'  && <SearchScreen query={searchQuery} setQuery={setSearchQuery} onBack={goHome} onImageTap={openImg} />}
      {screen === 'library' && <LibraryScreen onBack={goHome} onHome={goHome} onSearch={() => setScreen('search')} />}
    </div>
  );

  // ── Mobile: full screen ──
  if (mobile) {
    return (
      <div style={{ width: '100vw', height: '100dvh', background: C.bg, overflow: 'hidden', position: 'fixed', inset: 0 }}>
        {appContent}
      </div>
    );
  }

  // ── Desktop: phone frame ──
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#060606', padding: '32px 20px', fontFamily: 'inherit' }}>
      <div style={{ marginBottom: '16px', fontSize: '11px', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        ScreenMind · Interactive Prototype
      </div>
      <div style={{ width: '375px', height: '790px', background: C.bg, borderRadius: '50px', overflow: 'hidden', position: 'relative', boxShadow: '0 0 0 10px #1A1A1A, 0 0 0 11px #252525, 0 32px 80px rgba(0,0,0,0.7)', flexShrink: 0 }}>
        {appContent}
      </div>
      {/* Screen jump buttons */}
      <div style={{ marginTop: '18px', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['Lock','Splash','Onboarding','Home','Search','Library'].map(s => (
          <button key={s} onClick={() => {
            if (s === 'Onboarding') { setOnboardStep(0); setScreen('onboard'); }
            else setScreen(s.toLowerCase());
          }} style={{ padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontFamily: 'inherit' }}>{s}</button>
        ))}
      </div>
      <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(255,255,255,0.18)', textAlign: 'center' }}>
        On mobile it goes full screen · Tap any card to open detail view
      </div>
    </div>
  );
}

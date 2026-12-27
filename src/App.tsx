import { useEffect as useNotFoundEffect } from 'react';
import { stripEmoji, CodingLabIcon, RoboticsLabIcon, AIStudioIcon, SparkleStarIcon, RocketLaunchIcon, StoryBookIcon, GlobeNetworkIcon, BackpackLoginIcon, StreakFlameIcon, DropMascotMiniIcon } from './components/PlayfulIcons';
import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './index.css'
import Mascot from './components/Mascot'
import { GamificationProvider, useGamification } from './context/GamificationContext'
import { ThemeProvider } from './context/ThemeContext'
import Celebration from './components/Celebration'
import InstallBanner from './components/InstallBanner'
import BadgeNotification from './components/BadgeNotification'
import SEOManager from './components/SEOManager'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import HomeIcon from 'lucide-react/dist/esm/icons/home.mjs'
import Code from 'lucide-react/dist/esm/icons/code.mjs'
import Cpu from 'lucide-react/dist/esm/icons/cpu.mjs'
import Brain from 'lucide-react/dist/esm/icons/brain.mjs'
import Music from 'lucide-react/dist/esm/icons/music.mjs'
import Volume2 from 'lucide-react/dist/esm/icons/volume-2.mjs'
import VolumeX from 'lucide-react/dist/esm/icons/volume-x.mjs'
import Sparkles from 'lucide-react/dist/esm/icons/sparkles.mjs'
import BookOpen from 'lucide-react/dist/esm/icons/book-open.mjs'
import Clock from 'lucide-react/dist/esm/icons/clock.mjs'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import User from 'lucide-react/dist/esm/icons/user.mjs'
import { blogArticles, getLocalized } from './data/blogArticles'
import { sounds } from './utils/sounds'
import STEMExtensionsModal, { ToolBrandLogo, EXTENSION_TOOLS } from './components/STEMExtensionsModal'

const ProgramDetails = React.lazy(() => import('./components/ProgramDetails'))
const EnrollmentModal = React.lazy(() => import('./components/EnrollmentModal'))
const BadgeTray = React.lazy(() => import('./components/BadgeTray'))
const KidsIDE = React.lazy(() => import('./components/KidsIDE'))
const MissionMap = React.lazy(() => import('./components/MissionMap'))
const Blog = React.lazy(() => import('./components/Blog'))
const ArticleReader = React.lazy(() => import('./components/ArticleReader'))
const ClassLogin = React.lazy(() => import('./components/ClassLogin'))
const TeacherDashboard = React.lazy(() => import('./components/TeacherDashboard'))
const ProfileView = React.lazy(() => import('./components/ProfileView'))
const AuthorProfile = React.lazy(() => import('./components/AuthorProfile'))
const StemKits = React.lazy(() => import('./components/StemKits'))


function Home() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLabsOpen, setIsLabsOpen] = useState(false)
  const { studentName, logoutStudent, streak } = useGamification()

  // Deep-link triggers: Auto-open modal on ?join=true or ?enroll=true
  React.useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('join') === 'true' || params.get('enroll') === 'true') {
      setIsModalOpen(true)
    }
  }, [location.search])

  // Deep-link hash anchors: Smooth scroll to #hubs, #badges, #extensions, #parent-hub
  React.useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      setTimeout(() => {
        const elem = document.getElementById(targetId)
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [location.hash])

  // Audio control state
  const [muted, setMuted] = useState(sounds.getMuted())
  const [musicOn, setMusicOn] = useState(sounds.getMusicOn())

  const handleToggleMute = () => {
    const isMuted = sounds.toggleMute()
    setMuted(isMuted)
    sounds.playClick()
  }

  const handleToggleMusic = () => {
    const isMusicOn = sounds.toggleMusic()
    setMusicOn(isMusicOn)
    sounds.playClick()
  }

  return (
    <div className="kids-app">
      {isModalOpen && <EnrollmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}

      {/* Navigation / Header */}
      <nav className="kids-nav-bar" style={{
        padding: '0.8rem 3.5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1rem',
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid var(--nav-border)'
      }}>
        {/* Left: Brand + Compact Audio Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexShrink: 0 }}>
          <Link to="/" className="kids-nav-logo-text" style={{
            fontFamily: "'Baloo 2', cursive",
            fontWeight: 800,
            fontSize: '1.35rem',
            color: 'var(--nav-text)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            whiteSpace: 'nowrap',
            lineHeight: 1
          }}>
            <img className="kids-nav-logo-img" src="/mascot.svg" alt="Kone Kids Logo" width="24" height="24" style={{ height: '24px', width: 'auto', flexShrink: 0 }} />
            <span>Kone Kids</span>
          </Link>

          <div
            className="nav-audio-controls"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2px',
              padding: '2px',
              borderRadius: '999px',
              border: '1px solid var(--nav-border)',
              background: 'rgba(148, 163, 184, 0.08)'
            }}
          >
            <button
              onClick={handleToggleMusic}
              title={musicOn ? 'Mute Music' : 'Play Background Music'}
              aria-label={musicOn ? 'Mute Music' : 'Play Background Music'}
              style={{
                background: musicOn ? 'rgba(168, 85, 247, 0.16)' : 'transparent',
                border: 'none',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: musicOn ? '#a855f7' : '#94a3b8',
                transition: 'all 0.2s',
                outline: 'none'
              }}
            >
              <Music size={15} />
            </button>
            <button
              onClick={handleToggleMute}
              title={muted ? 'Unmute Sound FX' : 'Mute Sound FX'}
              aria-label={muted ? 'Unmute Sound FX' : 'Mute Sound FX'}
              style={{
                background: !muted ? 'rgba(14, 165, 233, 0.16)' : 'transparent',
                border: 'none',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: !muted ? '#0284c7' : '#94a3b8',
                transition: 'all 0.2s',
                outline: 'none'
              }}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>

        {/* Right: Consolidated Navigation + Account Actions */}
        <div className="nav-links-container" style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
          {/* Labs Dropdown (Coding, Robotics, AI) */}
          <div
            className="nav-link-desktop nav-labs-dropdown"
            style={{ position: 'relative' }}
            onMouseEnter={() => setIsLabsOpen(true)}
            onMouseLeave={() => setIsLabsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLabsOpen((prev) => !prev)}
              aria-expanded={isLabsOpen}
              className="hover-orange"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: 'var(--nav-link)',
                background: 'transparent',
                border: 'none',
                padding: '0.3rem 0.25rem',
                fontWeight: 800,
                fontSize: '0.94rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'color 0.2s'
              }}
            >
              <span>{t('nav.labs', 'Labs')}</span>
              <svg
                viewBox="0 0 20 20"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: isLabsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              >
                <polyline points="6 8 10 12 14 8" />
              </svg>
            </button>

            {isLabsOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  paddingTop: '0.5rem',
                  zIndex: 200
                }}
              >
                <div
                  style={{
                    background: 'var(--nav-bg)',
                    border: '1.5px solid var(--nav-border)',
                    borderRadius: '14px',
                    padding: '0.4rem',
                    minWidth: '195px',
                    boxShadow: '0 12px 28px rgba(15, 23, 42, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <Link
                    to="/coding"
                    onClick={() => setIsLabsOpen(false)}
                    className="nav-dropdown-item"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      color: 'var(--nav-link)',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <CodingLabIcon size={19} className="playful-svg-icon" />
                    <span>{t('nav.coding', 'Coding')}</span>
                  </Link>
                  <Link
                    to="/robotics"
                    onClick={() => setIsLabsOpen(false)}
                    className="nav-dropdown-item"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      color: 'var(--nav-link)',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <RoboticsLabIcon size={19} className="playful-svg-icon" />
                    <span>{t('nav.robotics', 'Robotics')}</span>
                  </Link>
                  <Link
                    to="/ai"
                    onClick={() => setIsLabsOpen(false)}
                    className="nav-dropdown-item"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      color: 'var(--nav-link)',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <AIStudioIcon size={19} className="playful-svg-icon" />
                    <span>{t('nav.aiLab', 'AI')}</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link to="/coding?view=syllabus" style={{
            fontFamily: "'Baloo 2', cursive",
            color: 'var(--nav-link)',
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '0.94rem',
            whiteSpace: 'nowrap',
            transition: 'color 0.2s'
          }} className="hover-orange nav-link-desktop">
            {t('nav.courses', 'Kids Courses')}
          </Link>

          <Link to="/blog" style={{
            fontFamily: "'Baloo 2', cursive",
            color: 'var(--nav-link)',
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '0.94rem',
            whiteSpace: 'nowrap',
            transition: 'color 0.2s'
          }} className="hover-teal nav-link-desktop">
            {t('nav.parentHub', 'Parent Hub')}
          </Link>

          <Link to="/kits" style={{
            fontFamily: "'Baloo 2', cursive",
            color: 'var(--nav-link)',
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '0.94rem',
            whiteSpace: 'nowrap',
            transition: 'color 0.2s'
          }} className="hover-orange nav-link-desktop">
            {t('nav.stemKits', 'STEM Kits')}
          </Link>

          {studentName ? (
            <div className="nav-link-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
              <span style={{
                fontFamily: "'Baloo 2', cursive",
                fontWeight: 800,
                color: 'var(--kids-blue)',
                background: 'rgba(14, 165, 233, 0.1)',
                padding: '0.35rem 0.85rem',
                borderRadius: '12px',
                fontSize: '0.9rem',
                whiteSpace: 'nowrap'
              }}>
                <span style={{display:"inline-flex",alignItems:"center",gap:"0.35rem"}}><BackpackLoginIcon size={16}/>{studentName.split(' ')[0]}</span>
              </span>
              {streak > 0 && (
                <span style={{
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 800,
                  color: '#f97316',
                  background: 'rgba(249, 115, 22, 0.1)',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem',
                  whiteSpace: 'nowrap'
                }} title={`${streak} Day Coding Streak!`}>
                  <StreakFlameIcon size={15}/> {streak}
                </span>
              )}
              <button
                onClick={logoutStudent}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ef4444',
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  marginLeft: '0.25rem',
                  whiteSpace: 'nowrap'
                }}
              >
                {t('nav.logout', 'Logout')}
              </button>
            </div>
          ) : (
            <div className="nav-link-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
              <Link to="/class-login" style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#c2410c',
                background: 'rgba(234, 88, 12, 0.08)',
                border: '1.5px solid rgba(234, 88, 12, 0.25)',
                padding: '0.38rem 0.85rem',
                borderRadius: '999px',
                textDecoration: 'none',
                fontWeight: 800,
                fontSize: '0.88rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }} className="hover-orange">
                {t('nav.classLogin', 'Class Login')}
              </Link>

              <button
                className="kids-button"
                onClick={() => setIsModalOpen(true)}
                style={{ padding: '0.45rem 1.1rem', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
              >
                {t('nav.joinHub', 'Join Hub')}
              </button>
            </div>
          )}
        </div>
      </nav>

      <main id="main-content">
        {/* Hero Section */}
        <header className="section-padding">
          <div className="container hero-grid">
            {/* Mascot Showcase Section */}
            <div className="mascot-wrapper">
              <div className="mascot-hero-container">
                {/* Speech Bubble */}
                <div className="mascot-speech-bubble">
                  <span style={{display:"inline-flex",alignItems:"center",gap:"0.35rem",flexWrap:"wrap",justifyContent:"center"}}>{stripEmoji(t('home.mascotBubble', "Hi! I'm Drop! What will you build today?"))} <DropMascotMiniIcon size={18} className="playful-svg-icon"/></span>
                </div>

                <Mascot />

                {/* Quick-Launch STEM Chips */}
                <div className="mascot-hero-chips">
                  <Link 
                    to="/coding" 
                    className="mascot-chip" 
                    style={{ '--chip-color': 'var(--kids-orange)' } as any}
                  >
                    <span style={{display:"inline-flex",alignItems:"center",gap:"0.4rem"}}><SparkleStarIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('home.chipScratch', 'Scratch 3.0 Games'))}</span></span>
                  </Link>
                  <Link 
                    to="/robotics" 
                    className="mascot-chip" 
                    style={{ '--chip-color': 'var(--kids-blue)' } as any}
                  >
                    <span style={{display:"inline-flex",alignItems:"center",gap:"0.4rem"}}><RoboticsLabIcon size={18} className="playful-svg-icon"/><span>{stripEmoji(t('home.chipHardware', 'micro:bit & Circuits'))}</span></span>
                  </Link>
                  <Link 
                    to="/ai" 
                    className="mascot-chip" 
                    style={{ '--chip-color': 'var(--kids-purple)' } as any}
                  >
                    <span style={{display:"inline-flex",alignItems:"center",gap:"0.4rem"}}><AIStudioIcon size={18} className="playful-svg-icon"/><span>{stripEmoji(t('home.chipAI', 'Smart AI Models'))}</span></span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Tagline & Program List */}
            <div className="hero-content">
              <h1 style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: 'clamp(2.2rem, 6vw, 3.2rem)',
                fontWeight: 800,
                color: 'var(--nav-text)',
                margin: '0 0 0.75rem 0',
                lineHeight: 1.2
              }}>
                {t('home.title', 'Welcome to Kone Kids!')}
              </h1>
              <p style={{
                fontSize: 'clamp(0.95rem, 3vw, 1.15rem)',
                color: 'var(--kids-text-muted)',
                margin: '0 0 1.75rem 0',
                lineHeight: 1.6
              }}>
                {t('home.subtitle', 'Embark on gamified coding adventures, earn coins, and build real smart hardware nodes.')}
              </p>
              
              <div style={{ marginBottom: '2.5rem' }}>
                <span className="hero-tagline">
                  <span style={{display:"inline-flex",alignItems:"center",gap:"0.35rem",verticalAlign:"middle"}}><span>{stripEmoji(t('home.tagline', 'Do it Right'))}</span><SparkleStarIcon size={24} className="playful-svg-icon"/></span>
                </span>
              </div>
              
              <div id="hubs" className="app-tiles-grid">
                <Link to="/coding" className="app-tile" style={{ '--tile-color': 'var(--kids-orange)' } as any}>
                  <div className="app-tile-icon" style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--kids-orange)' }}>
                    <Code size={32} />
                  </div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <h2 className="app-tile-title">{t('home.codingTitle', 'Coding 4 Kids')}</h2>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--kids-text-muted)' }}>{t('home.codingDesc', 'Build games and apps!')}</p>
                  </div>
                </Link>

                <Link to="/robotics" className="app-tile" style={{ '--tile-color': 'var(--kids-blue)' } as any}>
                  <div className="app-tile-icon" style={{ background: 'rgba(14, 165, 233, 0.1)', color: 'var(--kids-blue)' }}>
                    <Cpu size={32} />
                  </div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <h2 className="app-tile-title">{t('home.roboticsTitle', 'Robotics 4 Kids')}</h2>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--kids-text-muted)' }}>{t('home.roboticsDesc', 'Bring machines to life!')}</p>
                  </div>
                </Link>

                <Link to="/ai" className="app-tile" style={{ '--tile-color': 'var(--kids-purple)' } as any}>
                  <div className="app-tile-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', color: 'var(--kids-purple)' }}>
                    <Brain size={32} />
                  </div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <h2 className="app-tile-title">{t('home.aiTitle', 'AI 4 Kids')}</h2>
                    <p style={{ margin: '0.15rem 0 0', fontSize: '0.8rem', color: 'var(--kids-text-muted)' }}>{t('home.aiDesc', 'Train your own AI!')}</p>
                  </div>
                </Link>
              </div>

              <div className="academy-cta-wrapper" style={{ marginTop: '2.5rem' }}>
                <div className="academy-cta-card">
                  <div className="cta-icon-float" style={{display:"inline-flex",alignItems:"center",justifyContent:"center"}}><RocketLaunchIcon size={44} className="playful-svg-icon"/></div>
                  <h2 className="cta-title">{t('home.ctaTitle', 'Ready to start?')}</h2>
                  <p className="cta-text">{t('home.ctaDesc', 'Join 1,000+ kids learning to build the future!')}</p>
                  <button 
                    className="kids-button pulse-neon"
                    onClick={() => setIsModalOpen(true)}
                    style={{ width: '100%', marginTop: '1rem' }}
                  >
                    {t('home.ctaButton', 'Join the Academy')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        {/* Achievement Gallery */}
        <div id="badges">
          <BadgeTray />
        </div>

        {/* Global STEM Extensions & Tools Section */}
        <section id="extensions" style={{
          padding: '4rem 5% 5rem',
          background: 'var(--kids-surface)',
          borderTop: '1px solid var(--kids-section-border)',
          borderBottom: '1px solid var(--kids-section-border)'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(168, 85, 247, 0.12)',
                color: '#6b21a8',
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '1rem'
              }}>
                <Sparkles size={14} /> {t('extensions.tag', 'Global Coding Extensions')}
              </div>
              <h2 style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                fontWeight: 800,
                margin: '0 0 0.75rem 0',
                color: 'var(--nav-text)'
              }}>
                <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.55rem",flexWrap:"wrap"}}><RocketLaunchIcon size={28} className="playful-svg-icon"/><span>{stripEmoji(t('extensions.title', 'STEM Extensions & External Labs'))}</span></span>
              </h2>
              <p style={{
                fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
                color: 'var(--kids-text-muted)',
                maxWidth: '650px',
                margin: '0 auto',
                lineHeight: 1.5
              }}>
                {t('extensions.subtitle', 'Launch world-class platforms directly—Scratch 3.0, Code.org, BBC micro:bit MakeCode, Tinkercad, and Replit.')}
              </p>
            </div>

            {/* Tools Cards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}>
              {EXTENSION_TOOLS.map(tTool => (
                <div
                  key={tTool.id}
                  style={{
                    background: 'var(--blog-card-bg)',
                    border: '1px solid var(--blog-card-border)',
                    borderRadius: '20px',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  className="blog-card-hover"
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                      <ToolBrandLogo toolId={tTool.id} size={36} />
                      <span style={{
                        background: `${tTool.color}18`,
                        color: tTool.textColor || tTool.color,
                        border: `1px solid ${tTool.color}45`,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.65rem',
                        borderRadius: '12px'
                      }}>
                        {tTool.badge}
                      </span>
                    </div>

                    <h3 style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: 'var(--nav-text)',
                      margin: '0 0 0.4rem 0'
                    }}>
                      {tTool.name}
                    </h3>

                    <p style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      color: 'var(--kids-text-muted)',
                      lineHeight: '1.45',
                      fontWeight: 500
                    }}>
                      {t(`extensions.tools.${tTool.id}.desc`, tTool.description)}
                    </p>
                  </div>

                  <a
                    href={tTool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: '1.25rem',
                      background: `linear-gradient(135deg, ${tTool.color} 0%, ${tTool.color}dd 100%)`,
                      color: 'white',
                      textDecoration: 'none',
                      padding: '0.6rem 1rem',
                      borderRadius: '12px',
                      fontSize: '0.88rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      boxShadow: `0 4px 12px ${tTool.color}30`,
                      fontFamily: "'Baloo 2', cursive"
                    }}
                  >
                    {t(`extensions.tools.${tTool.id}.btn`, tTool.buttonText)} ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Featured Blog/Insights Section for Parents & Teachers */}
      <section id="parent-hub" style={{
        padding: '5rem 5% 6rem',
        background: 'var(--kids-section-bg)',
        borderTop: '1px solid var(--kids-section-border)',
        borderBottom: '1px solid var(--kids-section-border)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '3.5rem'
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(13, 148, 136, 0.1)',
              color: '#0d9488',
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem'
            }}>
              <Sparkles size={14} /> {t('home.insightsTag', 'Parents & Teachers Hub')}
            </div>
            <h2 style={{
              fontFamily: "'Baloo 2', cursive",
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 800,
              margin: '0 0 1rem 0',
              color: 'var(--nav-text)'
            }}>
              {t('home.insightsTitle', 'Featured Insights & STEM Wisdom')}
            </h2>
            <p style={{
              fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)',
              color: 'var(--kids-text-muted)',
              maxWidth: '650px',
              margin: '0 auto',
              lineHeight: 1.5
            }}>
              {t('home.insightsDesc', 'Explore practical, research-backed advice on screen time, computational literacy, robotics engineering, and raising the next generation of builders in Ghana.')}
            </p>
          </div>

          {/* Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3.5rem'
          }}>
            {blogArticles.slice(0, 3).map((art) => (
              <article
                key={art.id}
                style={{
                  background: 'var(--blog-card-bg)',
                  borderRadius: '24px',
                  border: '1px solid var(--blog-card-border)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease'
                }}
                className="blog-card-hover"
              >
                {/* Card Header Cover */}
                <div style={{
                  background: art.coverGradient,
                  height: '140px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}>
                  <span style={{
                    background: 'rgba(15, 23, 42, 0.9)',
                    color: '#ffffff',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                    alignSelf: 'flex-start',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
                  }}>
                    {getLocalized(art, 'category', i18n.language)}
                  </span>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#1e293b'
                  }}>
                    <BookOpen size={16} style={{ color: art.accentColor }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{t('home.insightsLabel', 'Kone Kids Insights')}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between'
                }}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <h3 style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      margin: '0 0 0.5rem 0',
                      lineHeight: 1.3,
                      color: 'var(--blog-card-title)'
                    }}>
                      {getLocalized(art, 'title', i18n.language)}
                    </h3>
                    <p style={{
                      fontSize: '0.9rem',
                      color: 'var(--blog-card-text)',
                      margin: 0,
                      lineHeight: 1.5,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {getLocalized(art, 'summary', i18n.language)}
                    </p>
                  </div>

                  {/* Metadata & Button Row */}
                  <div style={{
                    borderTop: '1px solid var(--blog-card-meta-border)',
                    paddingTop: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} style={{ color: '#94a3b8' }} />
                      <span style={{ fontSize: '0.75rem', color: 'var(--kids-text-muted)', fontWeight: 600 }}>{art.readTime}</span>
                    </div>

                    <Link to={`/blog/${art.slug}`} style={{
                      background: 'rgba(15, 118, 110, 0.12)',
                      color: '#0f766e',
                      padding: '0.4rem 0.85rem',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      transition: 'all 0.2s'
                    }} className="btn-read-hover">
                      {t('home.readArticle', 'Read')} <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA Footer */}
          <div style={{ textAlign: 'center' }}>
            <Link
              to="/blog"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
                color: 'white',
                border: 'none',
                padding: '0.85rem 2rem',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 800,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(13, 148, 136, 0.25)',
                textDecoration: 'none',
                fontFamily: "'Baloo 2', cursive",
                transition: 'all 0.2s'
              }}
              className="btn-cta-hover"
            >
              <span style={{display:"inline-flex",alignItems:"center",gap:"0.5rem"}}><StoryBookIcon size={20} className="playful-svg-icon"/><span>{stripEmoji(t('home.visitParentHub', 'Visit Parent & Teacher Hub'))}</span></span>
            </Link>
          </div>
        </div>
      </section>
      </main>
      
      {/* Footer */}
      <footer style={{ 
        padding: 'clamp(2.5rem, 5vw, 4rem) 5% 6.5rem', 
        background: 'var(--footer-bg)', 
        borderTop: '1px solid var(--footer-border)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem'
        }}>
          {/* Main Multi-Column Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem 1.5rem',
            alignItems: 'start'
          }}>
            {/* Column 1: Brand & Mascot */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <img src="/mascot.svg" alt="Kone Kids Mascot" style={{ width: '38px', height: '38px', filter: 'drop-shadow(0 4px 8px rgba(14, 165, 233, 0.3))' }} />
                <span style={{ 
                  fontFamily: "'Baloo 2', cursive", 
                  fontSize: '1.4rem', 
                  fontWeight: 800, 
                  background: 'linear-gradient(135deg, var(--kids-blue) 0%, var(--kids-purple) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Kone Kids
                </span>
              </div>
              <p style={{ 
                margin: 0, 
                fontSize: '0.88rem', 
                color: 'var(--kids-text-muted)', 
                lineHeight: '1.5',
                fontWeight: 500
              }}>
                {t('footer.brandTagline', 'Empowering the next generation of tech leaders in Ghana & beyond through gamified Coding, Robotics, and AI.')}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                <span style={{ 
                  background: 'rgba(14, 165, 233, 0.12)', 
                  color: '#0369a1', 
                  padding: '0.25rem 0.65rem', 
                  borderRadius: '20px', 
                  fontSize: '0.75rem', 
                  fontWeight: 800 
                }}>
                  {t('footer.badge', '🇬🇭 Made for Future Leaders')}
                </span>
              </div>
            </div>

            {/* Column 2: Programs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h4 style={{ 
                margin: 0, 
                fontFamily: "'Baloo 2', cursive", 
                fontSize: '1.05rem', 
                color: '#c2410c', 
                fontWeight: 800 
              }}>
                <span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><span>{stripEmoji(t('footer.exploreHubs', 'Explore Hubs'))}</span><RocketLaunchIcon size={18} className="playful-svg-icon"/></span>
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600 }}>
                <Link to="/coding" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}><span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><CodingLabIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('footer.coding4Kids', 'Coding 4 Kids'))}</span></span></Link>
                <Link to="/robotics" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}><span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><RoboticsLabIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('footer.robotics4Kids', 'Robotics 4 Kids'))}</span></span></Link>
                <Link to="/ai" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}><span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><AIStudioIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('footer.ai4Kids', 'AI 4 Kids'))}</span></span></Link>
                <Link to="/class-login" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}><span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><BackpackLoginIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('footer.classroomLogin', 'Classroom Login'))}</span></span></Link>
                <Link to="/blog" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}><span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><StoryBookIcon size={17} className="playful-svg-icon"/><span>{stripEmoji(t('footer.stemInsights', 'STEM Insights'))}</span></span></Link>
              </div>
            </div>

            {/* Column 3: Academic Network */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h4 style={{ 
                margin: 0, 
                fontFamily: "'Baloo 2', cursive", 
                fontSize: '1.05rem', 
                color: '#0369a1', 
                fontWeight: 800 
              }}>
                <span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><span>{stripEmoji(t('footer.networkTitle', 'Kone Network'))}</span><GlobeNetworkIcon size={18} className="playful-svg-icon"/></span>
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600 }}>
                <a href="https://academy.codkon.com" target="_blank" rel="noreferrer" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>{t('footer.koneAcademyHub', 'Kone Academy Hub')}</a>
                <a href="https://code.codkon.com" target="_blank" rel="noreferrer" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>Kone Code</a>
                <a href="https://lab.codkon.com" target="_blank" rel="noreferrer" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>Kone Lab</a>
                <a href="https://consult.codkon.com" target="_blank" rel="noreferrer" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>Kone Consult</a>
                <a href="https://shop.codkon.com" target="_blank" rel="noreferrer" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>Kone Shop</a>
              </div>
            </div>

            {/* Column 4: Playful Social Buttons & Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h4 style={{ 
                margin: 0, 
                fontFamily: "'Baloo 2', cursive", 
                fontSize: '1.05rem', 
                color: '#6b21a8', 
                fontWeight: 800 
              }}>
                <span style={{display:"inline-flex",alignItems:"center",gap:"0.45rem"}}><span>{stripEmoji(t('footer.communityTitle', 'Join Our Community'))}</span><SparkleStarIcon size={18} className="playful-svg-icon"/></span>
              </h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--kids-text-muted)', fontWeight: 500 }}>
                {t('footer.communitySubtitle', 'Follow our STEM journeys, student showcases & updates:')}
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <a 
                  href="https://whatsapp.com/channel/0029VbDFpzmGU3BQETGRlZ1X" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ 
                    background: 'rgba(37, 211, 102, 0.14)', 
                    border: '1px solid rgba(21, 128, 61, 0.35)', 
                    color: '#15803d', 
                    padding: '0.4rem 0.85rem', 
                    borderRadius: '20px', 
                    fontSize: '0.82rem', 
                    fontWeight: 800, 
                    textDecoration: 'none', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.35rem'
                  }}
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Channel
                </a>
                <a 
                  href="https://www.tiktok.com/@kone.kids?_r=1&_t=ZS-98EwXcAnK4r" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ 
                    background: 'rgba(255, 0, 80, 0.1)', 
                    border: '1px solid rgba(190, 18, 60, 0.35)', 
                    color: '#be123c', 
                    padding: '0.4rem 0.85rem', 
                    borderRadius: '20px', 
                    fontSize: '0.82rem', 
                    fontWeight: 800, 
                    textDecoration: 'none', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.35rem'
                  }}
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.74-3.94-1.78-.22-.22-.41-.47-.58-.73v7.02c0 3.94-3.19 7.14-7.13 7.14C6.83 21.66 3.63 18.46 3.63 14.52c0-3.94 3.2-7.14 7.14-7.14.33 0 .66.02.99.07v4.11c-.33-.09-.68-.13-1.02-.12-1.63.02-3.03 1.25-3.17 2.87-.19 2.22 1.74 3.99 3.97 3.8 1.43-.12 2.54-1.25 2.54-2.69V0h.44z"/>
                  </svg>
                  TikTok
                </a>
                <a 
                  href="https://www.linkedin.com/showcase/konekids/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ 
                    background: 'rgba(10, 102, 194, 0.1)', 
                    border: '1px solid rgba(7, 89, 133, 0.35)', 
                    color: '#075985', 
                    padding: '0.4rem 0.85rem', 
                    borderRadius: '20px', 
                    fontSize: '0.82rem', 
                    fontWeight: 800, 
                    textDecoration: 'none', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.35rem'
                  }}
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--kids-text-muted)', display: 'block', fontWeight: 600 }}>{t('footer.directLine', 'Direct Line / WhatsApp:')}</span>
                <span style={{ fontSize: '1rem', color: '#c2410c', fontWeight: 800 }}>+233 55 199 3820</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Strip */}
          <div style={{
            borderTop: '1px solid var(--kids-section-border)',
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'var(--kids-text-muted)'
          }}>
            <span>{t('footer.copyright', '© 2026 Kone Kids. All rights reserved.')}</span>
            <div style={{ display: 'flex', gap: '1rem', fontWeight: 600, alignItems: 'center', flexWrap: 'wrap' }}>
              <a href="https://academy.codkon.com" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>{t('footer.homeLink', 'Kone Academy Home')}</a>
              <span>•</span>
              <Link to="/kits" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>{t('footer.kitsLink', 'STEM Kits Store')}</Link>
              <span>•</span>
              <Link to="/blog" style={{ color: 'var(--kids-text-muted)', textDecoration: 'none' }}>{t('footer.insightsLink', 'Insights & Articles')}</Link>
            </div>

            {/* Global Language Selector (Footer Standard) */}
            <div style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--kids-surface, #ffffff)',
              border: '1px solid var(--kids-border, #e2e8f0)',
              borderRadius: '10px',
              padding: '0.25rem 0.6rem',
              gap: '0.35rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
            }}>
              <GlobeNetworkIcon size={16}/>
              <select
                value={i18n.language.slice(0, 2)}
                onChange={(e) => {
                  i18n.changeLanguage(e.target.value);
                  sounds.playClick();
                }}
                aria-label="Select website language"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--kids-text-muted, #475569)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: "'Nunito', sans-serif",
                  outline: 'none',
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  paddingRight: '0.85rem'
                }}
              >
                <option value="en" style={{ background: 'var(--kids-surface)', color: 'var(--kids-text)' }}>English (EN)</option>
                <option value="fr" style={{ background: 'var(--kids-surface)', color: 'var(--kids-text)' }}>Français (FR)</option>
              </select>
              <span style={{
                position: 'absolute',
                right: '0.45rem',
                pointerEvents: 'none',
                fontSize: '0.55rem',
                color: 'var(--kids-text-muted, #64748b)',
                display: 'flex',
                alignItems: 'center'
              }}>▼</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function AppContent() {
  const { t } = useTranslation();
  const { markVisited, markBadgeViewed, latestBadge } = useGamification();
  const [activeBadge, setActiveBadge] = React.useState<any>(null);
  const location = useLocation();
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);
  const isStandaloneStudio = location.pathname === '/studio' || location.pathname === '/editor' || location.pathname === '/playground';
  const isMissionPage = location.pathname.includes('/mission/') || isStandaloneStudio;
  const isPortalPage = location.pathname === '/class-login' || location.pathname === '/teacher-dashboard' || location.pathname.startsWith('/kits') || location.pathname.startsWith('/stem-kits');
  const showMobileBottomNav = isMobile && !isMissionPage && !isPortalPage;

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Resume Web Audio context on user interaction
  React.useEffect(() => {
    const resumeAudio = () => {
      sounds.resumeAudio();
    };
    window.addEventListener('click', resumeAudio);
    return () => window.removeEventListener('click', resumeAudio);
  }, []);

  React.useEffect(() => {
    if (latestBadge) {
      setActiveBadge(latestBadge);
    }
  }, [latestBadge]);
  
  // Track visits to pages
  React.useEffect(() => {
    markVisited(window.location.pathname);
  }, [window.location.pathname, markVisited]);


  return (
    <>
      <SEOManager />
      <Celebration />
      <BadgeNotification 
        badge={activeBadge} 
        onClose={() => {
          if (activeBadge) markBadgeViewed(activeBadge.id);
          setActiveBadge(null);
        }} 
      />
      
      <div style={{ paddingBottom: showMobileBottomNav ? '100px' : '0' }}>
        <React.Suspense fallback={
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            width: '100vw',
            background: 'var(--kids-bg)',
            gap: '8px'
          }}>
            <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#f97316', animation:'dotPulse 1.2s ease-in-out infinite', display:'block' }}></span>
            <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#0ea5e9', animation:'dotPulse 1.2s ease-in-out infinite 0.2s', display:'block' }}></span>
            <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#a855f7', animation:'dotPulse 1.2s ease-in-out infinite 0.4s', display:'block' }}></span>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/class-login" element={<ClassLogin />} />
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<ArticleReader />} />
            <Route path="/author/philip-kone" element={<AuthorProfile />} />
            <Route path="/author/philip-hotor" element={<AuthorProfile />} />
            <Route path="/author" element={<AuthorProfile />} />
            <Route path="/kits" element={<StemKits />} />
            <Route path="/kits/:kitSlug" element={<StemKits />} />
            <Route path="/stem-kits" element={<StemKits />} />
            <Route path="/stem-kits/:kitSlug" element={<StemKits />} />
            <Route path="/coding" element={<MissionMap hub="coding" />} />
            <Route path="/courses" element={<MissionMap hub="coding" defaultView="syllabus" />} />
            <Route path="/coding/courses" element={<MissionMap hub="coding" defaultView="syllabus" />} />
            <Route path="/robotics" element={<MissionMap hub="robotics" />} />
            <Route path="/robotics/courses" element={<MissionMap hub="robotics" defaultView="syllabus" />} />
            <Route path="/ai" element={<MissionMap hub="ai" />} />
            <Route path="/ai/courses" element={<MissionMap hub="ai" defaultView="syllabus" />} />
            <Route path="/profile" element={<ProfileView />} />
            <Route path="/studio" element={<KidsIDE standalone={true} />} />
            <Route path="/editor" element={<KidsIDE standalone={true} />} />
            <Route path="/playground" element={<KidsIDE standalone={true} />} />
            <Route path="/ide" element={<KidsIDE standalone={true} />} />
            {/* ... other routes ... */}
            <Route 
              path="/coding/mission/:missionId" 
              element={
                <ProgramDetails 
                  title="Coding" 
                  image="/programs/coding.webp" 
                  description="Master the mission!" 
                  accentColor="var(--kids-orange)"
                />
              } 
            />
            <Route 
              path="/robotics/mission/:missionId" 
              element={
                <ProgramDetails 
                  title="Robotics" 
                  image="/programs/robotics.webp" 
                  description="Build and program your robot!" 
                  accentColor="var(--kids-blue)"
                />
              } 
            />
            <Route 
              path="/ai/mission/:missionId" 
              element={
                <ProgramDetails 
                  title="AI" 
                  image="/programs/ai.webp" 
                  description="Train your first AI model!" 
                  accentColor="#a855f7"
                />
              } 
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </React.Suspense>
      </div>

      {showMobileBottomNav && (
        <div className="mobile-bottom-nav">
          <Link to="/" className={`nav-item ${location.pathname === '/' ? 'nav-item-active' : ''}`}>
            <HomeIcon size={24} className="nav-icon" />
            <span>{t('nav.home', 'Home')}</span>
          </Link>
          <Link to="/coding" className={`nav-item ${location.pathname === '/coding' ? 'nav-item-active' : ''}`}>
            <Code size={24} className="nav-icon" />
            <span>{t('nav.coding', 'Coding')}</span>
          </Link>
          <Link to="/robotics" className={`nav-item ${location.pathname === '/robotics' ? 'nav-item-active' : ''}`}>
            <Cpu size={24} className="nav-icon" />
            <span>{t('nav.robotics', 'Robotics')}</span>
          </Link>
          <Link to="/ai" className={`nav-item ${location.pathname === '/ai' ? 'nav-item-active' : ''}`}>
            <Brain size={24} className="nav-icon" />
            <span>{t('nav.aiLab', 'AI Lab')}</span>
          </Link>
          <Link to="/profile" className={`nav-item ${location.pathname === '/profile' ? 'nav-item-active' : ''}`}>
            <User size={24} className="nav-icon" />
            <span>{t('nav.profile', 'Profile')}</span>
          </Link>
        </div>
      )}

      <InstallBanner />
    </>
  )
}

function NotFound() {
  useNotFoundEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', color: 'var(--kids-text)' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>404 — Page Not Found</h1>
      <p style={{ color: 'var(--kids-text-muted)', marginBottom: '1.5rem' }}>Oops! We could not find the page you were looking for.</p>
      <Link to="/" style={{ background: 'var(--kids-blue)', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '14px', fontWeight: 800, textDecoration: 'none' }}>
        Back to Kone Kids Home
      </Link>
    </div>
  );
}
function App() {
  return (
    <ThemeProvider>
      <GamificationProvider>
        <AppContent />
      </GamificationProvider>
    </ThemeProvider>
  )
}


export default App

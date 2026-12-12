import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import schedly from '../assets/schedly.png'
import jprep  from '../assets/jprep.png'
import resumeReviewerLanding from '../assets/resume-reviewer-landing.png'
import resumeReviewerReview from '../assets/resume-reviewer-review.png'
import resumeReviewerUpload from '../assets/resume-reviewer-upload.png'
import forkymarket from '../assets/forkymarket.jpeg'
import splicetify1 from '../assets/splicetify1.png'
import splicetify2 from '../assets/splicetify2.png'
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react'
const Projects = () => {
  const [splicetifyImage, setSplicetifyImage] = useState(0)
  const [resumeReviewerImage, setResumeReviewerImage] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const resumeReviewerImages = [
    { src: resumeReviewerLanding, alt: 'Resume Reviewer landing page', project: 'Resume Reviewer' },
    { src: resumeReviewerReview, alt: 'Resume Reviewer resume feedback page', project: 'Resume Reviewer' },
    { src: resumeReviewerUpload, alt: 'Resume Reviewer résumé upload and role details page', project: 'Resume Reviewer' },
  ]
  const splicetifyImages = [
    { src: splicetify1, alt: 'Splicetify music guessing game home screen', project: 'Splicetify' },
    { src: splicetify2, alt: 'Splicetify room and playlist interface', project: 'Splicetify' },
  ]
  const [viewerItems, setViewerItems] = useState([])
  const [viewerIndex, setViewerIndex] = useState(0)

  const openViewer = (items, index = 0) => {
    setViewerItems(items)
    setViewerIndex(index)
    setViewerOpen(true)
  }

  const showNextViewerItem = () => {
    setViewerIndex((current) => (current + 1) % viewerItems.length)
  }

  const showPreviousViewerItem = () => {
    setViewerIndex((current) => (current + viewerItems.length - 1) % viewerItems.length)
  }

  const showNextSplicetifyImage = () => {
    setSplicetifyImage((current) => (current + 1) % splicetifyImages.length)
  }

  const showPreviousSplicetifyImage = () => {
    setSplicetifyImage((current) => (current + splicetifyImages.length - 1) % splicetifyImages.length)
  }

  const showNextResumeReviewerImage = () => {
    setResumeReviewerImage((current) => (current + 1) % resumeReviewerImages.length)
  }

  useEffect(() => {
    if (!viewerOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setViewerOpen(false)
      if (event.key === 'ArrowLeft') showPreviousViewerItem()
      if (event.key === 'ArrowRight') showNextViewerItem()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [viewerOpen])

  return (
    <div className='max-w-[90%] mx-auto grid grid-cols-1 gap-1 sm:gap-2 md:gap-3 md:grid-cols-2 lg:grid-cols-3 mt-10 '>
        <motion.div initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ease: "easeOut", duration: 0.5 }} className='bg-[hsl(0,0%,6%)] px-2 py-4 rounded-lg '>
          <div className='flex justify-between mb-5 border-b border-zinc-800 mx-5'>
            <h1 className='italic text-xl md:text-2xl pr-2 font-semibold '>Splicetify</h1>
            <a
              href='https://github.com/osso2k/splicetify'
              target='_blank'
              rel='noreferrer noopener'
              className='cursor-pointer hover:opacity-55 text-md px-4 py-1 h-fit mb-2 bg-zinc-800 border border-black bg-opacity-35 text-zinc-600 rounded'
            >
              source
            </a>
          </div>
          <div className='group relative overflow-hidden rounded-lg border border-zinc-800 bg-black'>
            <button
              type='button'
              onClick={() => openViewer(splicetifyImages, splicetifyImage)}
              aria-label='Open Splicetify screenshot viewer'
              className='block w-full cursor-zoom-in'
            >
              <img
                src={splicetifyImages[splicetifyImage].src}
                alt={splicetifyImages[splicetifyImage].alt}
                className='aspect-video w-full object-contain'
              />
            </button>
            <button
              type='button'
              onClick={showNextSplicetifyImage}
              onKeyDown={(event) => {
                if (event.key === 'ArrowLeft') showPreviousSplicetifyImage()
                if (event.key === 'ArrowRight') showNextSplicetifyImage()
              }}
              aria-label='Show next Splicetify screenshot'
              className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/70 p-3 text-white opacity-0 shadow-lg transition hover:bg-black focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'
            >
              <span aria-hidden='true' className='block text-xl leading-none'>→</span>
            </button>
            <div className='absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-2 py-1 text-xs text-zinc-200'>
              {splicetifyImage + 1} / {splicetifyImages.length}
            </div>
          </div>
          <h2 className='text-md text-gray-300 mt-2'>Multiplayer Spotify playlist guessing game</h2>
          <p className='font-medium text-sm my-2 text-gray-400'>Splicetify lets friends sign in, connect Spotify, and create or join a room with a short code. Players choose playlists, then guess whose playlist each track came from as the host runs the rounds and everyone follows a live leaderboard. Built as a React and TypeScript frontend with a FastAPI backend, Google sign-in, Spotify integration, and SQLite storage.</p>
          <div className='flex gap-1 flex-wrap'>
            <p className='text-blue-300 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>React</p>
            <p className='text-blue-400 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>TypeScript</p>
            <p className='text-yellow-300 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>Python</p>
            <p className='text-blue-300 bg-blue-500 bg-opacity-25 px-2 py-1 text-sm rounded'>FastAPI</p>
            <p className='text-zinc-300 bg-gray-500 bg-opacity-25 px-2 py-1 text-sm rounded'>SQLite</p>
            <p className='text-green-300 bg-green-600 bg-opacity-25 px-2 py-1 text-sm rounded'>Spotify API</p>
            <p className='text-pink-300 bg-pink-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Appwrite</p>
          </div>
        </motion.div>
        <motion.div initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ease: "easeOut", duration: 0.5 }} className='bg-[hsl(0,0%,6%)] px-2 py-4 rounded-lg '>
          <div className='flex justify-between mb-5 border-b border-zinc-800 mx-5'>
          <h1 className='italic text-xl md:text-2xl pr-2 font-semibold '>Forkymarket </h1> <span className='cursor-pointer hover:opacity-55 text-md  px-4 py-1 h-fit mb-2 bg-zinc-800 border border-black bg-opacity-35 text-zinc-600 rounded' onClick={()=>{window.open("https://github.com/osso2k/JobPrep", "_blank")}}> source</span>
          </div>
          <button type='button' onClick={() => openViewer([{ src: forkymarket, alt: 'Forkymarket crypto dashboard', project: 'Forkymarket' }])} aria-label='Open Forkymarket screenshot' className='block w-full cursor-zoom-in rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'>
            <img src={forkymarket} alt='Forkymarket crypto dashboard' className='rounded-lg w-fit object-fill border border-black' />
          </button>
          <h2 className='text-md text-gray-300 mt-2'>Crypto Analysis AI Agent</h2>
          <p className='font-medium text-sm my-2 text-gray-400'>Forkymarket is a real-time crypto dashboard built with React, TypeScript, Express, and PostgreSQL. It streams Binance prices, highlights market movers, and lets users search coins and ask AI for price predictions or market insights. The app also includes crypto news, account authentication, and a custom WebGL interface.</p>
          <div className='flex gap-1 flex-wrap'>
            <p className='text-cyan-400 bg-cyan-600 bg-opacity-25 px-2 py-1 text-sm rounded'>React</p>
            <p className='text-blue-400 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>TypeScript</p>
            <p className='text-green-700 bg-green-800 bg-opacity-25 px-2 py-1 text-sm rounded'>Node</p>
            <p className='text-blue-300 bg-blue-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Express</p>
            <p className='text-zinc-300 bg-gray-500 bg-opacity-25 px-2 py-1 text-sm rounded'>PostgreSQL</p>
            <p className='text-yellow-400 bg-yellow-500 bg-opacity-25 px-2 py-1 text-sm rounded'>OpenRouter</p>
          </div>
        </motion.div>
        <motion.div initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ease: "easeOut", duration: 0.5 }} className='bg-[hsl(0,0%,6%)] px-2 py-4 rounded-lg '>
          <div className='flex justify-between mb-5 border-b border-zinc-800 mx-5'>
          <h1 className='italic text-xl md:text-2xl pr-2 font-semibold '>Resume Reviewer </h1> <span className='cursor-pointer hover:opacity-55 text-md  px-4 py-1 h-fit mb-2 bg-zinc-800 border border-black bg-opacity-35 text-zinc-600 rounded' onClick={()=>{window.open("https://github.com/osso2k/Resume-Analyzer", "_blank")}}> source</span>
          </div>
          <div className='group relative overflow-hidden rounded-lg border border-zinc-800 bg-black'>
            <button
              type='button'
              onClick={() => openViewer(resumeReviewerImages, resumeReviewerImage)}
              aria-label='Open Resume Reviewer screenshot viewer'
              className='block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
            >
              <img
                src={resumeReviewerImages[resumeReviewerImage].src}
                alt={resumeReviewerImages[resumeReviewerImage].alt}
                className='aspect-video w-full object-contain'
              />
            </button>
            <button
              type='button'
              onClick={showNextResumeReviewerImage}
              aria-label='Show next Resume Reviewer screenshot'
              className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/70 p-3 text-white opacity-0 shadow-lg transition hover:bg-black focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'
            >
              <span aria-hidden='true' className='block text-xl leading-none'>→</span>
            </button>
            <div className='absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-2 py-1 text-xs text-zinc-200'>
              {resumeReviewerImage + 1} / {resumeReviewerImages.length}
            </div>
          </div>
          <h2 className='text-md text-gray-300 mt-2'>Role-specific résumé review</h2>
          <p className='font-medium text-sm my-2 text-gray-400'>Resume Reviewer helps people improve their résumés before applying. Start from a dedicated landing page, upload a résumé, then review clear feedback in a focused interface designed to make suggestions easy to scan and act on. The responsive design keeps the experience clean and welcoming across screen sizes.</p>
          <div className='flex gap-1 flex-wrap'>
            <p className='text-cyan-400 bg-cyan-600 bg-opacity-25 px-2 py-1 text-sm rounded'>React</p>
            <p className='text-blue-400 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>TypeScript</p>
            <p className='text-blue-300 bg-blue-500 bg-opacity-25 px-2 py-1 text-sm rounded'>React Router</p>
            <p className='text-purple-300 bg-purple-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Vite</p>
            <p className='text-cyan-300 bg-cyan-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Tailwind CSS 4</p>
            <p className='text-red-300 bg-red-500 bg-opacity-25 px-2 py-1 text-sm rounded'>PDF.js</p>
            <p className='text-green-300 bg-green-500 bg-opacity-25 px-2 py-1 text-sm rounded'>React Dropzone</p>
          </div>
        </motion.div>
        <motion.div initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ease: "easeOut", duration: 0.5 }} className='bg-[hsl(0,0%,6%)] px-2 py-4 rounded-lg '>
          <div className='flex justify-between mb-5 border-b border-zinc-800 mx-5'>
          <h1 className='italic text-xl md:text-2xl pr-2 font-semibold '>Schedly </h1> <span className='cursor-pointer hover:opacity-55 text-md  px-4 py-1 h-fit mb-2 bg-zinc-800 border border-black bg-opacity-35 text-zinc-600 rounded' onClick={()=>{window.open("https://github.com/osso2k/Schedly", "_blank")}}> source</span>
          </div>
          <button type='button' onClick={() => openViewer([{ src: schedly, alt: 'Schedly weekly planner', project: 'Schedly' }])} aria-label='Open Schedly screenshot' className='block w-full cursor-zoom-in rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'>
            <img src={schedly} alt='Schedly weekly planner' className='rounded-lg w-fit object-contain border border-black' />
          </button>
          <h2 className='text-md text-gray-300 mt-2'>Time management tool</h2>
          <p className='font-medium text-sm my-2 text-gray-400'>Schedly is a weekly planner for organizing daily tasks and staying focused. Users can create an account, manage their schedule, and return to saved plans anytime. Built with React and an Express backend, it stores user data in PostgreSQL and provides a simple space to plan each week.</p>
          <div className='flex gap-1 flex-wrap'>
            <p className='text-cyan-400 bg-cyan-600 bg-opacity-25 px-2 py-1 text-sm rounded'>React</p>
            <p className='text-blue-400 bg-blue-600 bg-opacity-25 px-2 py-1 text-sm rounded'>TypeScript</p>
            <p className='text-green-700 bg-green-800 bg-opacity-25 px-2 py-1 text-sm rounded'>Node</p>
            <p className='text-blue-300 bg-blue-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Express</p>
            <p className='text-zinc-300 bg-gray-500 bg-opacity-25 px-2 py-1 text-sm rounded'>PostgreSQL</p>
          </div>
        </motion.div>
        <motion.div initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ ease: "easeOut", duration: 0.5 }} className='bg-[hsl(0,0%,6%)] px-2 py-4 rounded-lg '>
          <div className='flex justify-between mb-5 border-b border-zinc-800 mx-5'>
          <h1 className='italic text-xl md:text-2xl pr-2 font-semibold '>JPrep </h1> <span className='cursor-pointer hover:opacity-55 text-md  px-4 py-1 h-fit mb-2 bg-zinc-800 border border-black bg-opacity-35 text-zinc-600 rounded' onClick={()=>{window.open("https://github.com/osso2k/JobPrep", "_blank")}}> source</span>
          </div>
          <button type='button' onClick={() => openViewer([{ src: jprep, alt: 'JPrep interview preparation platform', project: 'JPrep' }])} aria-label='Open JPrep screenshot' className='block w-full cursor-zoom-in rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'>
            <img src={jprep} alt='JPrep interview preparation platform' className='rounded-lg w-fit object-contain border border-black' />
          </button>
          <h2 className='text-md text-gray-300 mt-2'>Interview preparation platform</h2>
          <p className='font-medium text-sm my-2 text-gray-400'>JPrep is a community platform where job seekers share real interview questions and support each other through the hiring process. Users can browse questions by role and connect with others preparing for interviews. Built with React, Express, and MongoDB, it turns shared experience into practical preparation.</p>
          <div className='flex gap-1 flex-wrap'>
            <p className='text-cyan-400 bg-cyan-600 bg-opacity-25 px-2 py-1 text-sm rounded'>React</p>
            <p className='text-yellow-300 bg-yellow-300 bg-opacity-25 px-2 py-1 text-sm rounded'>JavaScript</p>
            <p className='text-green-700 bg-green-800 bg-opacity-25 px-2 py-1 text-sm rounded'>Node</p>
            <p className='text-blue-300 bg-blue-500 bg-opacity-25 px-2 py-1 text-sm rounded'>Express</p>
            <p className='text-green-400 bg-green-500 bg-opacity-25 px-2 py-1 text-sm rounded'>MongoDB</p>
          </div>
        </motion.div>
        {viewerOpen && createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewerOpen(false)}
              className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm'
              role='presentation'
            >
              <motion.div
                initial={{ y: 16, scale: 0.97, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 12, scale: 0.98, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                onClick={(event) => event.stopPropagation()}
                role='dialog'
                aria-modal='true'
                aria-label='Project screenshot viewer'
                className='w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-700 bg-[hsl(0,0%,7%)] shadow-2xl'
              >
                <div className='flex items-center justify-between border-b border-zinc-800 px-4 py-3'>
                  <div>
                    <h2 className='font-semibold text-white'>{viewerItems[viewerIndex]?.project}</h2>
                    <p className='text-xs text-zinc-400'>Project screenshot</p>
                  </div>
                  <button
                    type='button'
                    onClick={() => setViewerOpen(false)}
                    aria-label='Close screenshot viewer'
                    className='rounded-full border border-zinc-700 px-3 py-1 text-zinc-300 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                  >
                    ✕
                  </button>
                </div>
                <div className='relative flex min-h-48 items-center justify-center bg-black p-3 sm:p-5'>
                  <img
                    src={viewerItems[viewerIndex]?.src}
                    alt={viewerItems[viewerIndex]?.alt}
                    className='max-h-[65vh] w-full rounded-lg object-contain'
                  />
                </div>
                <div className='flex items-center justify-between gap-4 px-4 py-3'>
                  {viewerItems.length > 1 ? (
                    <>
                      <button
                        type='button'
                        onClick={showPreviousViewerItem}
                        aria-label='Show previous screenshot'
                        className='rounded-full border border-zinc-700 px-3 py-2 text-zinc-200 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                      >
                        ← <span className='hidden sm:inline'>Previous</span>
                      </button>
                      <span className='text-sm text-zinc-400'>{viewerIndex + 1} / {viewerItems.length}</span>
                      <button
                        type='button'
                        onClick={showNextViewerItem}
                        aria-label='Show next screenshot'
                        className='rounded-full border border-zinc-700 px-3 py-2 text-zinc-200 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                      >
                        <span className='hidden sm:inline'>Next</span> →
                      </button>
                    </>
                  ) : (
                    <span className='ml-auto text-sm text-zinc-400'>1 / 1</span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}

export default Projects

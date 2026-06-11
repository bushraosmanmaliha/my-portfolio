import './App.css'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a192f', color: '#8892b0', fontFamily: 'Segoe UI' }}>

      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%' }}>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ color: '#64ffda', fontSize: '16px', marginBottom: '16px' }}>
          Hi, my name is
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} style={{ color: '#ccd6f6', fontSize: isMobile ? '42px' : '72px', fontWeight: 'bold', lineHeight: 1.1, margin: '0 0 8px 0' }}>
          Bushra Osman Maliha.
        </motion.h1>

        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} style={{ color: '#8892b0', fontSize: isMobile ? '28px' : '52px', fontWeight: 'bold', lineHeight: 1.1, margin: '0 0 24px 0' }}>
          I build things with code.
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} style={{ maxWidth: '540px', fontSize: isMobile ? '16px' : '18px', lineHeight: 1.8, marginBottom: '40px' }}>
          A full-time Computer Science and Engineering student based in Dhaka, Bangladesh with a knack for combining creativity with technology — from platform games to robotics.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 }} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>

          <a href="mailto:bushraosman1216@gmail.com" style={{ border: '1px solid #64ffda', color: '#64ffda', padding: '16px 28px', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px' }}
            onMouseEnter={e => e.target.style.backgroundColor = 'rgba(100,255,218,0.1)'}
            onMouseLeave={e => e.target.style.backgroundColor = 'transparent'}>
            Get In Touch
          </a>

          <a href="https://github.com/bushraosmanmaliha" target="_blank" rel="noreferrer" style={{ border: '1px solid #8892b0', color: '#8892b0', padding: '16px 28px', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px' }}
            onMouseEnter={e => { e.target.style.borderColor = '#64ffda'; e.target.style.color = '#64ffda' }}
            onMouseLeave={e => { e.target.style.borderColor = '#8892b0'; e.target.style.color = '#8892b0' }}>
            GitHub
          </a>

        </motion.div>

      </section>

      {/* ABOUT SECTION */}
      <section style={{ padding: isMobile ? '60px 6%' : '100px 10%', maxWidth: '900px' }}>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} style={{ color: '#ccd6f6', fontSize: '32px', fontWeight: 'bold', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#64ffda', fontSize: '20px' }}>01.</span> About Me
          <div style={{ height: '1px', backgroundColor: '#233554', flex: 1 }}></div>
        </motion.h2>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }}>

          <p style={{ fontSize: isMobile ? '16px' : '18px', lineHeight: 1.8, marginBottom: '16px' }}>
            I am a Computer Science and Engineering student at Dhaka, Bangladesh with a passion for building things that sit at the intersection of creativity and technology.
          </p>

          <p style={{ fontSize: isMobile ? '16px' : '18px', lineHeight: 1.8, marginBottom: '16px' }}>
            Whether it is developing a platform game in Unreal Engine, building an Arduino-based robot car with an HC-05 Bluetooth module, or crafting stories through code — I love projects that challenge me to think both technically and creatively.
          </p>

          <p style={{ fontSize: isMobile ? '16px' : '18px', lineHeight: 1.8, marginBottom: '32px' }}>
            Here are the technologies I have been working with:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', maxWidth: '320px' }}>
            {['Java', 'Python', 'Unreal Engine', 'Arduino', 'React', 'Git'].map((skill) => (
              <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <span style={{ color: '#64ffda' }}>▹</span> {skill}
              </div>
            ))}
          </div>

        </motion.div>

      </section>

      {/* PROJECTS SECTION */}
      <section style={{ padding: isMobile ? '60px 6%' : '100px 10%' }}>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} style={{ color: '#ccd6f6', fontSize: '32px', fontWeight: 'bold', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#64ffda', fontSize: '20px' }}>02.</span> Projects
          <div style={{ height: '1px', backgroundColor: '#233554', flex: 1 }}></div>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>

          {[
            {
              title: 'Platform Game',
              description: 'A platform game built in Unreal Engine, combining creative level design with technical game mechanics.',
              tech: ['Unreal Engine', 'C++', 'Game Design']
            },
            {
              title: 'Arduino Robot Car',
              description: 'A Bluetooth-controlled robot car built with Arduino and an HC-05 module, controllable from a smartphone.',
              tech: ['Arduino', 'HC-05', 'Bluetooth', 'C']
            },
            {
              title: 'Knot Theory in Synthetic Polymers',
              description: 'An academic study exploring the application of Knot Theory in synthetic polymers as a mathematical approach to climate mitigation, written during high school.',
              tech: ['Knot Theory', 'Polymer Science', 'Research', 'Climate']
            }
          ].map((project, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
              style={{ backgroundColor: '#112240', borderRadius: '8px', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '240px', cursor: 'default', transition: 'transform 0.3s ease' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>

              <div>
                <p style={{ color: '#64ffda', fontSize: '13px', marginBottom: '16px', letterSpacing: '1px' }}>PROJECT</p>
                <h3 style={{ color: '#ccd6f6', fontSize: '22px', fontWeight: 'bold', marginBottom: '12px' }}>{project.title}</h3>
                <p style={{ fontSize: '15px', lineHeight: 1.7 }}>{project.description}</p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                {project.tech.map((t) => (
                  <span key={t} style={{ color: '#64ffda', fontSize: '12px', letterSpacing: '1px' }}>{t}</span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section style={{ padding: isMobile ? '60px 6%' : '100px 10%', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>

        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} style={{ color: '#64ffda', fontSize: '14px', letterSpacing: '2px', marginBottom: '16px' }}>
          03. What's Next?
        </motion.p>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }} style={{ color: '#ccd6f6', fontSize: isMobile ? '36px' : '52px', fontWeight: 'bold', marginBottom: '24px' }}>
          Get In Touch
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: true }} style={{ fontSize: isMobile ? '16px' : '18px', lineHeight: 1.8, marginBottom: '40px' }}>
          I am currently open to new opportunities and collaborations. Whether you have a question, a project idea, or just want to say hello — my inbox is always open!
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} viewport={{ once: true }} style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>

          <a href="mailto:bushraosman1216@gmail.com"
            style={{ border: '1px solid #64ffda', color: '#64ffda', padding: '16px 32px', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px', transition: 'all 0.3s ease' }}
            onMouseEnter={e => e.target.style.backgroundColor = 'rgba(100,255,218,0.1)'}
            onMouseLeave={e => e.target.style.backgroundColor = 'transparent'}>
            Say Hello
          </a>

          <a href="https://github.com/bushraosmanmaliha" target="_blank" rel="noreferrer"
            style={{ border: '1px solid #8892b0', color: '#8892b0', padding: '16px 32px', borderRadius: '4px', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px', transition: 'all 0.3s ease' }}
            onMouseEnter={e => { e.target.style.borderColor = '#64ffda'; e.target.style.color = '#64ffda' }}
            onMouseLeave={e => { e.target.style.borderColor = '#8892b0'; e.target.style.color = '#8892b0' }}>
            GitHub
          </a>

        </motion.div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.8 }} viewport={{ once: true }} style={{ marginTop: '80px', fontSize: '13px', letterSpacing: '1px' }}>
          Designed & Built by Bushra Osman Maliha
        </motion.p>

      </section>

    </div>
  )
}

export default App
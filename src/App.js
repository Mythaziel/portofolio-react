import React from 'react';
import './App.css';

function App() {
  return (
    <>
      {/* Efek cahaya ambient di latar belakang */}
      <div className="background-glow"></div>

      <div className="portfolio-container">
        
        {/* Hero Section */}
        <header className="hero-section">
          <div className="profile-badge">Informatics Student</div>
          <h1>Mochammad Miftahhudin Aziz</h1>
          <h2>NIM: 2403040088 | Web & Game Developer | Data Enthusiast</h2>
        </header>

        {/* About Section */}
        <section className="section-container">
          <h2 className="section-title">Tentang Saya</h2>
          <p className="about-text">
            Halo! Saya adalah mahasiswa semester 4 program studi Informatika di Universitas Muhammadiyah Purwokerto. 
            Saya memiliki ketertarikan yang mendalam terhadap eksplorasi teknologi modern, mulai dari merancang antarmuka 
            website yang interaktif, merakit logika permainan dalam lingkungan 3D, hingga menganalisis pola data menggunakan 
            *Machine Learning*. 
          </p>
        </section>

        {/* Skills Section */}
        <section className="section-container">
          <h2 className="section-title">Keahlian Teknikal</h2>
          <div className="grid-container">
            <div className="glass-card">
              <h3>Web Development</h3>
              <p>Membangun antarmuka *front-end* yang dinamis, responsif, dan mengutamakan pengalaman pengguna.</p>
              <div className="tags-container">
                <span className="tag">React.js</span>
                <span className="tag">JavaScript</span>
                <span className="tag">HTML/CSS</span>
              </div>
            </div>
            
            <div className="glass-card">
              <h3>Game Development</h3>
              <p>Merancang mekanik permainan, algoritma, serta pemrosesan citra digital dalam *engine* gim.</p>
              <div className="tags-container">
                <span className="tag">Unity</span>
                <span className="tag">C# Scripting</span>
                <span className="tag">Game Design</span>
              </div>
            </div>
            
            <div className="glass-card">
              <h3>Data & Machine Learning</h3>
              <p>Melatih model, menganalisis matriks evaluasi, dan memproses data untuk menemukan *insight* berharga.</p>
              <div className="tags-container">
                <span className="tag">Python</span>
                <span className="tag">Scikit-learn</span>
                <span className="tag">Jupyter Notebooks</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Projects Section */}
        <section className="section-container">
          <h2 className="section-title">Proyek & Pengalaman</h2>
          <div className="grid-container">
            <div className="glass-card">
              <h3>Riset Akademik (PKM-RSH)</h3>
              <p>
                Menyusun kerangka penelitian komprehensif berjudul <strong>"Analisis Perilaku Impulsive Betting dan Debt Trap Pada Gen-Z Terhadap Kurangnya Literasi Keuangan"</strong>.
              </p>
              <div className="tags-container">
                <span className="tag">Research</span>
                <span className="tag">Financial Literacy</span>
              </div>
            </div>
            
            <div className="glass-card">
              <h3>Digital Marketing & Sales</h3>
              <p>
                Mengarahkan strategi operasional penjualan, *branding* visual, dan promosi media sosial untuk entitas bisnis Teknik Jaya Elektronik di Majenang.
              </p>
              <div className="tags-container">
                <span className="tag">Digital Marketing</span>
                <span className="tag">Content Creation</span>
              </div>
            </div>
            
            <div className="glass-card">
              <h3>Program Eksplorasi Tech</h3>
              <p>
                Berpartisipasi dalam berbagai rekrutmen intensif dan program pengembangan kepemimpinan, termasuk persiapan kandidat AWS AI Academy.
              </p>
              <div className="tags-container">
                <span className="tag">AI Applications</span>
                <span className="tag">Leadership</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer>
          <p>© 2026 Mochammad Miftahhudin Aziz. Di-deploy menggunakan Vercel.</p>
          {/* Note: Jika ingin menambahkan foto profil atau gambar aset proyek, pastikan untuk 
              menyimpannya di dalam folder bernama 'images' di dalam direktori 'src'. */}
        </footer>

      </div>
    </>
  );
}

export default App;
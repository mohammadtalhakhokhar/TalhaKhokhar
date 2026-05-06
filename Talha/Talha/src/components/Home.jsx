function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2 style={{ color: 'yellow', fontFamily: 'monospace' }}>Welcome! to our Home page</h2>
      <div style={{ border: '2px solid cyan', width: '300px', height: '450px', margin: '20px auto' }}>
        <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300" alt="food" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      </div>
    </div>
  )
}

export default Home

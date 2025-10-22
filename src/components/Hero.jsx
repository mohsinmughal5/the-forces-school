function Hero({ title, subtitle, showButton = true }) {
  return (
    <section
      className="bg-primary text-white py-5"
      style={{ width: '100%', margin: 0, padding: 0, overflowX: 'hidden' }}
    >
      <div className="container-fluid text-center py-5 p-0 m-0">
        <h1 className="display-4 fw-bold mb-4">{title}</h1>
        <p className="lead mb-4">{subtitle}</p>
        {showButton && (
          <button className="btn btn-light btn-lg px-4">
            Learn More
          </button>
        )}
      </div>
    </section>
  )
}

export default Hero

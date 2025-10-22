import Hero from '../components/Hero'

function Home() {
  return (
    <div>
      <Hero 
        title="Welcome to The Forces School"
        subtitle="Shaping Future Leaders Through Excellence in Education"
      />
      
      {/* About Preview Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold text-primary mb-4">About Our School</h2>
              <p className="lead">
                The Forces School is dedicated to providing exceptional education that 
                nurtures young minds and prepares students for success in all aspects of life.
              </p>
              <p>
                With a rich heritage and modern approach to learning, we create an environment 
                where every student can thrive and achieve their full potential.
              </p>
              <a href="/about" className="btn btn-primary mt-3">Learn More About Us</a>
            </div>
            <div className="col-md-6">
              <div className="bg-light rounded p-5 text-center">
                <h3 className="text-muted">School Image</h3>
                <p className="text-muted">[Image of school building]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold text-primary mb-5">Why Choose The Forces School?</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="fs-1 mb-3">📚</div>
                  <h5 className="card-title">Quality Education</h5>
                  <p className="card-text">Excellence in academic and co-curricular activities with modern teaching methods.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="fs-1 mb-3">👨‍🏫</div>
                  <h5 className="card-title">Expert Faculty</h5>
                  <p className="card-text">Experienced and dedicated teaching staff committed to student success.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="fs-1 mb-3">🏫</div>
                  <h5 className="card-title">Modern Facilities</h5>
                  <p className="card-text">State-of-the-art infrastructure, labs, and resources for holistic development.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
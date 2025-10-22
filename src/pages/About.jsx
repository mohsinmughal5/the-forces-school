import Hero from '../components/Hero'

function About() {
  return (
    <div>
      <Hero 
        title="About Our School"
        subtitle="Learn about our history, mission, and values"
        showButton={false}
      />
      
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h3 className="fw-bold text-primary mb-4">Our History</h3>
              <p className="mb-4">
                Founded in 1995, The Forces School has been at the forefront of quality education 
                for nearly three decades. We started with a vision to create a learning environment 
                that combines academic excellence with character building.
              </p>
              
              <h3 className="fw-bold text-primary mb-4">Our Mission</h3>
              <p className="mb-4">
                To provide a comprehensive and innovative educational experience that empowers 
                students to become confident, responsible, and successful global citizens.
              </p>
              
              <h3 className="fw-bold text-primary mb-4">Our Values</h3>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <strong>Excellence:</strong> Striving for the highest standards in everything we do.
                </div>
                <div className="col-md-6 mb-3">
                  <strong>Integrity:</strong> Upholding honesty and ethical behavior.
                </div>
                <div className="col-md-6 mb-3">
                  <strong>Innovation:</strong> Embracing new ideas and technologies.
                </div>
                <div className="col-md-6 mb-3">
                  <strong>Community:</strong> Building strong relationships and serving others.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
import Hero from '../components/Hero'

function Academics() {
  return (
    <div>
      <Hero 
        title="Academic Programs"
        subtitle="Explore our comprehensive educational offerings"
        showButton={false}
      />
      
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold text-primary mb-5">Our Programs</h2>
          
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h4 className="card-title text-primary">Primary School</h4>
                  <h6 className="card-subtitle mb-2 text-muted">Grades 1-5</h6>
                  <p className="card-text">
                    Foundational learning with focus on literacy, numeracy, and social skills. 
                    Interactive and engaging curriculum designed for young learners.
                  </p>
                  <ul>
                    <li>Age-appropriate learning activities</li>
                    <li>Focus on creativity and curiosity</li>
                    <li>Safe and nurturing environment</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h4 className="card-title text-primary">Middle School</h4>
                  <h6 className="card-subtitle mb-2 text-muted">Grades 6-8</h6>
                  <p className="card-text">
                    Comprehensive curriculum building strong academic foundations 
                    while encouraging exploration and self-discovery.
                  </p>
                  <ul>
                    <li>Subject specialization begins</li>
                    <li>Project-based learning</li>
                    <li>Leadership development</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h4 className="card-title text-primary">High School</h4>
                  <h6 className="card-subtitle mb-2 text-muted">Grades 9-12</h6>
                  <p className="card-text">
                    College-preparatory program with advanced courses and 
                    comprehensive career guidance for future success.
                  </p>
                  <ul>
                    <li>Advanced Placement courses</li>
                    <li>College counseling</li>
                    <li>Career guidance programs</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h4 className="card-title text-primary">Extracurricular</h4>
                  <h6 className="card-subtitle mb-2 text-muted">All Grades</h6>
                  <p className="card-text">
                    Comprehensive sports, arts, and clubs program to develop 
                    well-rounded individuals with diverse interests and talents.
                  </p>
                  <ul>
                    <li>Sports and athletics</li>
                    <li>Music and arts programs</li>
                    <li>STEM clubs and competitions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Academics
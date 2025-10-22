import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-3">
            <h5 className="fw-bold">🎓 The Forces School</h5>
            <p className="mb-2">Shaping Future Leaders Through Excellence in Education</p>
            <p className="text-muted">📍 School Address, City, Country</p>
          </div>
          <div className="col-md-3 mb-3">
            <h6>Quick Links</h6>
            <div className="d-flex flex-column">
              <Link to="/" className="text-white-50 text-decoration-none mb-1">Home</Link>
              <Link to="/about" className="text-white-50 text-decoration-none mb-1">About</Link>
              <Link to="/academics" className="text-white-50 text-decoration-none mb-1">Academics</Link>
              <Link to="/contact-us" className="text-white-50 text-decoration-none mb-1">Contact Us</Link>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <h6>Contact Info</h6>
            <p className="text-white-50 mb-1">📞 +1 234 567 890</p>
            <p className="text-white-50 mb-1">✉️ info@theforcesschool.edu</p>
          </div>
        </div>
        <hr className="my-3" />
        <div className="text-center">
          <p className="mb-0 text-muted">
            &copy; 2024 The Forces School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
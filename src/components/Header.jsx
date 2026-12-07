import headerImage from '../assets/awards-header.avif'

function Header() {
  return (
    <header
      className="header-photo bg-brand text-white d-flex flex-column justify-content-end px-3 px-md-5 pb-4"
      style={{ backgroundImage: `url(${headerImage})` }}
    >
      <h1 className="display-1 fw-bold text-uppercase">Our Awards</h1>
      <p className="text-lime text-uppercase fw-medium col-lg-6 mb-0">
        Six-time best global large agency, delivering award-winning strategy,
        creativity, and performance worldwide.
      </p>
    </header>
  )
}

export default Header

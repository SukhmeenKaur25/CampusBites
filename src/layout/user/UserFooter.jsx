function UserFooter(){
    return(
        <>
            <>
  {/* FOOTER */}
  <footer>
    <div className="container">
      <div className="row g-5">
        <div className="col-lg-4">
          <div className="fnm">
            Campus<span>Bites</span>
          </div>
          <p className="fdesc">
            Campus Bites is an online canteen ordering system that allows students
  to browse food items and place orders easily.
          </p>
          
        </div>
        <div className="col-sm-6 col-lg-2">
          <div className="ftit">Quick Links</div>
          <ul className="flinks ps-0">
            <li>
              <a href="#hero">
                <i className="fas fa-chevron-right" />
                Home
              </a>
            </li>
            <li>
              <a href="#about">
                <i className="fas fa-chevron-right" />
                About Us
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Our Menu
              </a>
            </li>
            <li>
              <a href="#reservation">
                <i className="fas fa-chevron-right" />
                Reservation
              </a>
            </li>
            <li>
              <a href="#blog">
                <i className="fas fa-chevron-right" />
                Blog
              </a>
            </li>
            <li>
              <a href="#contact-section">
                <i className="fas fa-chevron-right" />
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="col-sm-6 col-lg-2">
          <div className="ftit">Our Menu</div>
          <ul className="flinks ps-0">
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Burgers
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Pizza
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Fried Chicken
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Wraps &amp; Rolls
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Pasta
              </a>
            </li>
            <li>
              <a href="#menu">
                <i className="fas fa-chevron-right" />
                Desserts
              </a>
            </li>
          </ul>
        </div>
        <div className="col-lg-4">
          <div className="ftit">Get In Touch</div>
          <div className="fci">
            <div className="fciico">
              <i className="fas fa-map-marker-alt" />
            </div>
            <div className="fciinfo">
              <strong>Address</strong>DAV Institute of Engineering and Technology , Jalandhar
            </div>
          </div>
          <div className="fci">
            <div className="fciico">
              <i className="fas fa-phone-alt" />
            </div>
            <div className="fciinfo">
              <strong>Phone</strong>+91 9417650581
            </div>
          </div>
          <div className="fci">
            <div className="fciico">
              <i className="fas fa-envelope" />
            </div>
            <div className="fciinfo">
              <strong>Email</strong>campusBites@gmail.com
            </div>
          </div>
          <div className="fci">
            <div className="fciico">
              <i className="fas fa-clock" />
            </div>
            <div className="fciinfo">
              <strong>Hours</strong>Mon - Fri: 09 AM - 3 PM
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="fbot">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <p>
            © 2026 <span>Campus Bites</span>. All Rights Reserved
            . Made with{" "}
            <span>
              <i className="fas fa-heart" />
            </span>{" "}
            <br />
          </p>
        </div>
      </div>
    </div>
  </footer>
  {/* Floating cart */}
  {/* <div class="cartfl"><i class="fas fa-shopping-cart"></i><span>My Cart</span><div class="ccount" id="cartCount">0</div></div> */}
  {/* Back to top */}
  <button id="btt" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>
    <i className="fas fa-chevron-up"></i>
  </button>
</>

        </>
    )
}

export default UserFooter
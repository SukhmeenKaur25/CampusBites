function About(){
    return(
        <>
         {/* ABOUT */}
  <section id="about">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-5" data-aos="fade-right">
          <div className="astack">
          
            <div className="amain">
              <img src="img/about1.jpg" alt="Restaurant" />
            </div>
            <div className="asm">
              <img src="img/about2.jpg" alt="" />
            </div>
          </div>
        </div>
        <div className="col-lg-7" data-aos="fade-left">
          <span className="slbl">Our Story</span>
          <h2 className="stitle text-start">
            Welcome to Campus Bites 
            <br />
            <span>Your College Canteen</span>
          </h2>
          <div className="sline lft" />
          <p className="sdesc mb-4">




Campus Bites is a college canteen ordering system designed to make food ordering easier for students. Students can explore food categories, view available items, add food to their cart and place orders online.
          </p>
          <div className="mb-4">
            <div className="fti">
              <div className="ftico r">
                <i className="fas fa-leaf" />
              </div>
              <div>
                <h6>100% Fresh Ingredients</h6>
                <p>
                  "Cooked Fresh Daily" — Every meal is prepped fresh in our kitchen each morning, never sitting around from the day before.
                </p>
              </div>
            </div>
            <div className="fti">
              <div className="ftico y">
                <i className="fas fa-award" />
              </div>
              <div>
                <h6>Student-Favorite Menu</h6>
                <p>
                  From quick snacks to full meals, our menu is built around what students actually love to eat.
                </p>
              </div>
            </div>
            <div className="fti">
              <div className="ftico g">
                <i className="fas fa-shipping-fast" />
              </div>
              <div>
                <h6>Simple Order Management</h6>
                <p>
                  Students can place orders online and receive an order token after successful payment.
                </p>
              </div>
            </div>
          </div>
          <a href="#menu" className="btn-red">
            <i className="fas fa-book-open" />
            Explore Menu
          </a>
        </div>
      </div>
    </div>
  </section>
        </>
    )
}

export default About
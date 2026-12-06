import About from "./About"
import Contact from "./Contact";
import OpeningHours from "./OpeningHours";
import ViewCategory from "./ViewCategory";
function Home(){
    return(
            <>
  {/* ============================================================
   HERO
   ============================================================ */}
  <section id="hero">
    <div className="hs hs1" />
    <div className="hs hs2" />
    <div className="hbgtxt">FOOD</div>
    <div className="container">
      <div className="row align-items-center g-5" style={{ minHeight: "88vh" }}>
        <div className="col-lg-6">
          {/* <div className="hbadge">
            <div className="hbi">
              <i className="fas fa-star" />
            </div>
            <span>#1 Rated Canteen on Campus</span>
          </div> */}
          <h1 className="htitle">
            Fresh   <span className="hl">Campus Food,</span>
            <br />
            Delivered Fast
          </h1>
          <p className="hdesc">
            Order your favorite canteen meals in just a few taps.
          </p>
          <div className="d-flex flex-wrap gap-3 mb-2">
            <a href="#menu" className="btn-red">
              <i className="fas fa-utensils" />
              Explore Menu
            </a>
            {/* FIX 2: Magnific popup video trigger */}
            {/* <a
              href="https://www.youtube.com/watch?v=RXv_uIN6e-Y"
              className="magnific_popup btn-play popup-youtube"
            >
              <div className="pico">
                <i className="fas fa-play" />
              </div>
              <span>Watch Our Story</span>
            </a> */}
          </div>
          <div className="hstats d-flex gap-3 flex-wrap mt-4">
            <div className="hstat">
              <span className="snum">
                850<em>+</em>
              </span>
              <small>Happy Customers</small>
            </div>
            <div className="sdiv" />
            <div className="hstat">
              <span className="snum">
                120<em>+</em>
              </span>
              <small>Menu Items</small>
            </div>
            <div className="sdiv" />
            <div className="hstat">
              <span className="snum">
                20<em>min</em>
              </span>
              <small>Avg Delivery</small>
            </div>
            <div className="sdiv" />
            {/* <div className="hstat">
              <span className="snum">
                4.9<em></em>
              </span>
              <small>Student Rating</small>
            </div> */}
          </div>
        </div>
        <div className="col-lg-6">
          <div style={{ position: "relative", textAlign: "center" }}>
            <div className="hcircle">
              <img src="img/banner-img.jpg" alt="Burger" />
            </div>
            <div className="fcard fc1">
              <div className="fcoi r">
                <i className="fas fa-fire" />
              </div>
              <div>
                <span className="fcnum">Campus Bites</span>
                <span className="fcsm">Your Campus Canteen</span>
              </div>
            </div>
            <div className="fcard fc2">
              <div className="fcoi y">
                <i className="fas fa-star" />
              </div>
              <div>
                <span className="fcnum">Food Menu</span>
                <span className="fcsm">Explore Available Items</span>
              </div>
            </div>
            <div className="fcard fc3">
              <div className="fcoi g">
                <i className="fas fa-clock" />
              </div>
              <div>
                <span className="fcnum">Easy Ordering</span>
                <span className="fcsm">Order in a Few Clicks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* MARQUEE */}
  {/* <div className="mqsec">
    <div className="mqtrack">
      <div className="mqitem">
        <i className="fas fa-circle" />
        Crispy Fried Chicken
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Gourmet Burgers
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Artisan Pizzas
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Fresh Wraps &amp; Rolls
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Loaded Fries
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Ice Cream Shakes
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Grilled Sandwiches
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Crispy Fried Chicken
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Gourmet Burgers
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Artisan Pizzas
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Fresh Wraps &amp; Rolls
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Loaded Fries
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Ice Cream Shakes
      </div>
      <div className="mqitem">
        <i className="fas fa-circle" />
        Grilled Sandwiches
      </div>
    </div>
  </div> */}
  {/* CATEGORY */}
  {/* <section id="category">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">What We Offer</span>
        <h2 className="stitle">
          Browse by <span>Category</span>
        </h2>
        <div className="sline" />
        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>
          From sizzling burgers to exotic world cuisines - find your favourite
          in our menu
        </p>
      </div>
      <div className="row g-3 justify-content-center">
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={0}
        >
          <div className="catcard active" data-filter="all">
            <img className="catimg" src="img/category/1.jpg" alt="" />
            <div className="catnm">All Items</div>
            <div className="catct">99 items</div>
          </div>
        </div>
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={70}
        >
          <div className="catcard" data-filter="burgers">
            <img className="catimg" src="img/category/2.jpg" alt="" />
            <div className="catnm">Burgers</div>
            <div className="catct">24 items</div>
          </div>
        </div>
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={140}
        >
          <div className="catcard" data-filter="pizza">
            <img className="catimg" src="img/category/3.jpg" alt="" />
            <div className="catnm">Pizza</div>
            <div className="catct">18 items</div>
          </div>
        </div>
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={210}
        >
          <div className="catcard" data-filter="chicken">
            <img className="catimg" src="img/category/4.jpg" alt="" />
            <div className="catnm">Fried Chicken</div>
            <div className="catct">15 items</div>
          </div>
        </div>
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={280}
        >
          <div className="catcard" data-filter="wraps">
            <img className="catimg" src="img/category/5.jpg" alt="" />
            <div className="catnm">Wraps</div>
            <div className="catct">12 items</div>
          </div>
        </div>
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-2"
          data-aos="zoom-in"
          data-aos-delay={350}
        >
          <div className="catcard" data-filter="desserts">
            <img className="catimg" src="img/category/6.jpg" alt="" />
            <div className="catnm">Desserts</div>
            <div className="catct">20 items</div>
          </div>
        </div>
      </div>
    </div>
  </section> */}
<ViewCategory/>

  {/* ABOUT */}
  {/* <section id="about">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-5" data-aos="fade-right">
          <div className="astack">
            <div className="aexp">
              <span className="anum">12+</span>
              <small>
                Years of
                <br />
                Excellence
              </small>
            </div>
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
            We Invite You to Visit
            <br />
            Our <span>Food Restaurant</span>
          </h2>
          <div className="sline lft" />
          <p className="sdesc mb-4">
            Founded in 2012, Sarab began as a small corner joint with a big
            dream - to serve food that brings people together. Today we're proud
            to serve thousands of happy customers every week with the same
            passion that started it all.
          </p>
          <div className="mb-4">
            <div className="fti">
              <div className="ftico r">
                <i className="fas fa-leaf" />
              </div>
              <div>
                <h6>100% Fresh Ingredients</h6>
                <p>
                  We source locally and sustainably. Every ingredient is
                  hand-picked daily for maximum freshness.
                </p>
              </div>
            </div>
            <div className="fti">
              <div className="ftico y">
                <i className="fas fa-award" />
              </div>
              <div>
                <h6>Award-Winning Recipes</h6>
                <p>
                  Our signature recipes have won national culinary awards 5
                  years in a row.
                </p>
              </div>
            </div>
            <div className="fti">
              <div className="ftico g">
                <i className="fas fa-shipping-fast" />
              </div>
              <div>
                <h6>Lightning-Fast Delivery</h6>
                <p>
                  Order online and get hot, fresh food at your door in under 25
                  minutes, guaranteed.
                </p>
              </div>
            </div>
          </div>
          <a href="#menu" className="btn-red">
            <i className="fas fa-book-open" />
            View Full Menu
          </a>
        </div>
      </div>
    </div>
  </section> */}
  <About/>

  {/* ============================================================
   MENU � FIX 3 (filter works) + FIX 4 (plus opens popup)
   ============================================================ */}
  <section id="menu">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">What's Cooking</span>
        <h2 className="stitle">
          Our Delicious <span>Menu</span>
        </h2>
        <div className="sline" />
      </div>
      {/* FIX 3 � filter buttons */}
      <div className="text-center mb-4" data-aos="fade-up">
        <button className="filtbtn active" data-f="all">
          All
        </button>
        <button className="filtbtn" data-f="burgers">
          Burgers
        </button>
        <button className="filtbtn" data-f="pizza">
          Pizza
        </button>
        <button className="filtbtn" data-f="chicken">
          Chicken
        </button>
        <button className="filtbtn" data-f="wraps">
          Wraps
        </button>
        <button className="filtbtn" data-f="desserts">
          Desserts
        </button>
        <button className="filtbtn" data-f="pasta">
          Pasta
        </button>
      </div>
      <div className="row g-4" id="mgrid">
        {/* CARD 1: Burgers */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="burgers"
          data-aos="fade-up"
        >
          <div
            className="mcard"
            data-img="img/menu/1.jpg"
            data-title="Classic Smash Burger"
            data-cat="Burgers"
            data-price="$14.99"
            data-old="$18.99"
            data-rating="4.9"
            data-reviews={128}
            data-cal={620}
            data-time={12}
            data-desc="Double smashed patty, cheddar cheese, caramelized onions, house pickles and our legendary special sauce. Made fresh to order on a toasted brioche bun."
            data-tags="Spicy,Bestseller,Beef"
          >
            <div className="mimg">
              <img src="img/menu/1.jpg" alt="Smash Burger" />
              <div className="mbdg hot">
                <i className="fas fa-star" /> Hot
              </div>
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Burgers</div>
              <div className="mtit">Classic Smash Burger</div>
              <div className="mdesc">
                Double smashed patty, cheddar, caramelized onions, pickles &amp;
                special sauce
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">
                    $14.99 <small>$18.99</small>
                  </div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (128)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* CARD 2: Pizza */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="pizza"
          data-aos="fade-up"
          data-aos-delay={80}
        >
          <div
            className="mcard"
            data-img="img/menu/2.jpg"
            data-title="Margherita Royale"
            data-cat="Pizza"
            data-price="$19.99"
            data-old="$24.99"
            data-rating="4.8"
            data-reviews={95}
            data-cal={480}
            data-time={18}
            data-desc="San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil leaves, drizzled with Italian truffle oil on a hand-stretched sourdough base."
            data-tags="Vegetarian,New,Italian"
          >
            <div className="mimg">
              <img src="img/menu/2.jpg" alt="Pizza" />
              <div className="mbdg new">
                <i className="fas fa-star" /> New
              </div>
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Pizza</div>
              <div className="mtit">Margherita Royale</div>
              <div className="mdesc">
                San Marzano tomatoes, buffalo mozzarella, basil &amp; truffle
                oil on sourdough
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">
                    $19.99 <small>$24.99</small>
                  </div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (95)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* CARD 3: Chicken */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="chicken"
          data-aos="fade-up"
          data-aos-delay={160}
        >
          <div
            className="mcard"
            data-img="img/menu/3.jpg"
            data-title="Nashville Hot Chicken"
            data-cat="Chicken"
            data-price="$12.99"
            data-old="$16.99"
            data-rating={5.0}
            data-reviews={210}
            data-cal={710}
            data-time={15}
            data-desc="Extra-crispy fried chicken tossed in our signature fiery Nashville spice blend, served with honey drizzle and house pickles on a toasted brioche bun."
            data-tags="Spicy,Bestseller,Crispy"
          >
            <div className="mimg">
              <img src="img/menu/3.jpg" alt="Chicken" />
              <div className="mbdg">
                <i className="fas fa-star" /> Best Seller
              </div>
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Chicken</div>
              <div className="mtit">Nashville Hot Chicken</div>
              <div className="mdesc">
                Crispy fried chicken in fiery Nashville spice blend with honey
                drizzle
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">
                    $12.99 <small>$16.99</small>
                  </div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (210)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* CARD 4: Wraps */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="wraps"
          data-aos="fade-up"
        >
          <div
            className="mcard"
            data-img="img/menu/4.jpg"
            data-title="Loaded Fajita Wrap"
            data-cat="Wraps"
            data-price="$10.99"
            data-old=""
            data-rating="4.5"
            data-reviews={74}
            data-cal={520}
            data-time={10}
            data-desc="Grilled chicken strips, saut�ed bell peppers and onions, sour cream, fresh guacamole and salsa wrapped in a warm flour tortilla with melted cheddar."
            data-tags="Grilled,Fresh,Mexican"
          >
            <div className="mimg">
              <img src="img/menu/4.jpg" alt="Wrap" />
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Wraps</div>
              <div className="mtit">Loaded Fajita Wrap</div>
              <div className="mdesc">
                Grilled chicken, peppers, sour cream &amp; guacamole in a warm
                tortilla
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">$10.99</div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (74)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* CARD 5: Desserts */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="desserts"
          data-aos="fade-up"
          data-aos-delay={80}
        >
          <div
            className="mcard"
            data-img="img/menu/5.jpg"
            data-title="Nutella Lava Cake"
            data-cat="Desserts"
            data-price="$8.99"
            data-old="$11.99"
            data-rating="4.9"
            data-reviews={56}
            data-cal={390}
            data-time={8}
            data-desc="Warm molten chocolate cake with a gooey Nutella center, served alongside Madagascar vanilla bean ice cream with salted caramel drizzle and fresh berries."
            data-tags="Sweet,New,Chocolate"
          >
            <div className="mimg">
              <img src="img/menu/5.jpg" alt="Lava Cake" />
              <div className="mbdg new">
                <i className="fas fa-star" /> New
              </div>
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Desserts</div>
              <div className="mtit">Nutella Lava Cake</div>
              <div className="mdesc">
                Molten chocolate cake with Nutella center, vanilla ice cream
                &amp; caramel
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">
                    $8.99 <small>$11.99</small>
                  </div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (56)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* CARD 6: Pasta */}
        <div
          className="col-sm-6 col-lg-4 mwrap"
          data-c="pasta"
          data-aos="fade-up"
          data-aos-delay={160}
        >
          <div
            className="mcard"
            data-img="img/menu/6.jpg"
            data-title="Truffle Mushroom Pasta"
            data-cat="Pasta"
            data-price="$16.99"
            data-old=""
            data-rating="4.9"
            data-reviews={88}
            data-cal={560}
            data-time={20}
            data-desc="Al dente tagliatelle tossed with mixed wild mushrooms, freshly shaved black truffle, aged parmesan, fresh thyme and a touch of cream in garlic butter."
            data-tags="Vegetarian,Chef's Pick,Italian"
          >
            <div className="mimg">
              <img src="img/menu/6.jpg" alt="Pasta" />
              <div className="mbdg hot">Chef's Pick</div>
              <div className="mhrt">
                <i className="far fa-heart" />
              </div>
            </div>
            <div className="mbody">
              <div className="mcat">Pasta</div>
              <div className="mtit">Truffle Mushroom Pasta</div>
              <div className="mdesc">
                Al dente tagliatelle, wild mushrooms, black truffle, parmesan
                &amp; thyme
              </div>
              <div className="mfoot">
                <div>
                  <div className="mprice">$16.99</div>
                  <div className="mstars">
                    <i className="fas fa-star" />{" "}
                    <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                      (88)
                    </span>
                  </div>
                </div>
                <button className="madd" title="View Details">
                  <i className="fas fa-plus" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* end #mgrid */}
      <div className="text-center mt-5">
        <a href="#" className="btn-red">
          <i className="fas fa-th-large" />
          View Full Menu
        </a>
      </div>
    </div>
  </section>
  {/* ============================================================
   FIX 4 � MENU DETAIL POPUP MODAL
   ============================================================ */}
  <div id="menuPop">
    <div className="mpbox">
      <button className="mpclose" id="mpClose">
        <i className="fas fa-times" />
      </button>
      <div className="mpimg">
        <img id="mpImg" src="" alt="" />
      </div>
      <div className="mpbody">
        <div id="mpCat" />
        <div id="mpTitle" />
        <div id="mpStars" />
        <div id="mpDesc" />
        <div id="mpPrice" />
        <div className="mpmeta" id="mpMeta" />
        <div className="mpqty">
          <button className="mpqbtn" id="mpMinus">
            -
          </button>
          <span className="mpqnum" id="mpQnum">
            1
          </span>
          <button className="mpqbtn" id="mpPlus">
            +
          </button>
          <span style={{ fontSize: ".82rem", color: "#aaa", marginLeft: 9 }}>
            portion
          </span>
        </div>
        <div className="mptags" id="mpTags" />
        <button className="mpaddcart" id="mpAddCart">
          <i className="fas fa-shopping-cart" />
          Add to Cart
        </button>
      </div>
    </div>
  </div>
  {/* ============================================================
   GALLERY � FIX 7 (click opens detail popup)
   ============================================================ */}

  {/* FIX 7 � GALLERY POPUP */}
  {/* ============================================================
   HISTORY � FIX 8 (alternating left/right text)
   ============================================================ */}
  {/* <section id="history">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">Our Journey</span>
        <h2 className="stitle">
          A History of <span>Restaurant</span>
        </h2>
        <div className="sline" />
        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>
          From humble beginnings to the city's most beloved restaurant - every
          chapter written with passion.
        </p>
      </div>
      <div className="timeline" data-aos="fade-up">

        <div className="tli">
          <div className="tl-left">
            <div className="tlyear">2012</div>
            <h5>Evolution of Restaurants</h5>
            <p>
              Sarab opens its first 20-seat diner on Flavor Street. Within 3
              months, lines stretch around the block every evening as word of
              our food spreads.
            </p>
          </div>
          <div className="tl-center">
            <div className="tldot" />
          </div>
          <div className="tl-right">
            <div className="tlyear">2012</div>
            <h5>Evolution of Restaurants</h5>
            <p>
              Sarab opens its first 20-seat diner on Flavor Street. Within 3
              months, lines stretch around the block every evening as word of
              our food spreads.
            </p>
          </div>
        </div>

        <div className="tli">
          <div className="tl-left">
            <div className="tlyear">2015</div>
            <h5>Fine Dining &amp; The Concept</h5>
            <p>
              Expanding the vision - we introduced our signature tasting menu
              and hired our first Michelin-trained chef, elevating our craft to
              remarkable new heights.
            </p>
          </div>
          <div className="tl-center">
            <div className="tldot" />
          </div>
          <div className="tl-right">
            <div className="tlyear">2015</div>
            <h5>Fine Dining &amp; The Concept</h5>
            <p>
              Expanding the vision - we introduced our signature tasting menu
              and hired our first Michelin-trained chef, elevating our craft to
              remarkable new heights.
            </p>
          </div>
        </div>

        <div className="tli">
          <div className="tl-left">
            <div className="tlyear">2019</div>
            <h5>Modern Fast Food Origins</h5>
            <p>
              Launched our signature fast-food line, merging gourmet quality
              with speed and convenience. Within 6 months we won 3 prestigious
              culinary awards nationally.
            </p>
          </div>
          <div className="tl-center">
            <div className="tldot" />
          </div>
          <div className="tl-right">
            <div className="tlyear">2019</div>
            <h5>Modern Fast Food Origins</h5>
            <p>
              Launched our signature fast-food line, merging gourmet quality
              with speed and convenience. Within 6 months we won 3 prestigious
              culinary awards nationally.
            </p>
          </div>
        </div>

        <div className="tli">
          <div className="tl-left">
            <div className="tlyear">2026</div>
            <h5>National Expansion</h5>
            <p>
              Now operating in 8 cities across the US with an online delivery
              platform handling 10,000+ orders weekly - and growing every single
              day.
            </p>
          </div>
          <div className="tl-center">
            <div className="tldot" />
          </div>
          <div className="tl-right">
            <div className="tlyear">2026</div>
            <h5>National Expansion</h5>
            <p>
              Now operating in 8 cities across the US with an online delivery
              platform handling 10,000+ orders weekly - and growing every single
              day.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section> */}
  {/* CHEFS */}
  {/* <section id="chefs">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">The Culinary Team</span>
        <h2 className="stitle">
          Meet Our Expert <span>Chefs</span>
        </h2>
        <div className="sline" />
      </div>
      <div className="row g-4">
        <div
          className="col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={0}
        >
          <div className="chcard">
            <div className="chimg">
              <img src="img/chefs/1.jpg" alt="" />
              <div className="chsoc">
                <a href="#">
                  <i className="fab fa-instagram" />
                </a>
                <a href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#">
                  <i className="fab fa-twitter" />
                </a>
              </div>
            </div>
            <div className="chbody">
              <div className="chnm">Alice Mortal</div>
              <div className="chrole">Head Chef</div>
              <div className="chexp">12 years experience</div>
            </div>
          </div>
        </div>
        <div
          className="col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={80}
        >
          <div className="chcard">
            <div className="chimg">
              <img src="img/chefs/2.jpg" alt="" />
              <div className="chsoc">
                <a href="#">
                  <i className="fab fa-instagram" />
                </a>
                <a href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#">
                  <i className="fab fa-twitter" />
                </a>
              </div>
            </div>
            <div className="chbody">
              <div className="chnm">Michael Corn</div>
              <div className="chrole">Grill Master</div>
              <div className="chexp">8 years experience</div>
            </div>
          </div>
        </div>
        <div
          className="col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={160}
        >
          <div className="chcard">
            <div className="chimg">
              <img src="img/chefs/3.jpg" alt="" />
              <div className="chsoc">
                <a href="#">
                  <i className="fab fa-instagram" />
                </a>
                <a href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#">
                  <i className="fab fa-twitter" />
                </a>
              </div>
            </div>
            <div className="chbody">
              <div className="chnm">Faz Chowdel</div>
              <div className="chrole">Pastry Chef</div>
              <div className="chexp">10 years experience</div>
            </div>
          </div>
        </div>
        <div
          className="col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={240}
        >
          <div className="chcard">
            <div className="chimg">
              <img src="img/chefs/4.jpg" alt="" />
              <div className="chsoc">
                <a href="#">
                  <i className="fab fa-instagram" />
                </a>
                <a href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#">
                  <i className="fab fa-twitter" />
                </a>
              </div>
            </div>
            <div className="chbody">
              <div className="chnm">William Latnum</div>
              <div className="chrole">Pizza Artisan</div>
              <div className="chexp">9 years experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}

  {/* HOURS */}
  {/* <section id="hours">
    <div className="hrsbg" />
    <div className="container" style={{ position: "relative", zIndex: 2 }}>
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl" style={{ color: "#a5d6bc" }}>
          Opening Hours
        </span>
        <h2 className="stitle" style={{ color: "#fff" }}>
          We're Open <span style={{ color: "var(--secondary)" }}>For You</span>
        </h2>
        <div className="sline" />
      </div>
      <div className="row g-4 align-items-start">
        <div className="col-lg-5" data-aos="fade-right">
          <div className="hrscard">
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-calendar-day me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Monday - Tuesday
              </span>
              <div className="d-flex align-items-center gap-2">
                <div className="hdot off" />
                <span className="hrstime" style={{ color: "#ff6b6b" }}>
                  Closed
                </span>
              </div>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-calendar-day me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Wednesday - Thursday
              </span>
              <div className="d-flex align-items-center gap-2">
                <div className="hdot on" />
                <span className="hrstime">09:00 AM - 10:00 PM</span>
              </div>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-calendar-day me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Friday
              </span>
              <div className="d-flex align-items-center gap-2">
                <div className="hdot on" />
                <span className="hrstime">09:00 AM - 11:00 PM</span>
              </div>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-calendar-day me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Saturday
              </span>
              <div className="d-flex align-items-center gap-2">
                <div className="hdot on" />
                <span className="hrstime">10:00 AM - 11:30 PM</span>
              </div>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-calendar-day me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Sunday
              </span>
              <div className="d-flex align-items-center gap-2">
                <div className="hdot on" />
                <span className="hrstime">11:00 AM - 09:00 PM</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3" data-aos="zoom-in">
          <div className="hrscta">
            <i
              className="fas fa-truck-fast fa-2x mb-3"
              style={{ color: "rgba(255,255,255,.8)" }}
            />
            <h4>Order Online</h4>
            <p>Get hot food delivered in 25 minutes</p>
            <a href="#menu" className="btnw">
              Order Now ?
            </a>
          </div>
        </div>
        <div className="col-lg-4" data-aos="fade-left">
          <div className="hrscard">
            <h5
              style={{
                color: "#fff",
                marginBottom: 18,
                fontFamily: '"Poppins",sans-serif',
                fontSize: ".95rem",
                fontWeight: 700
              }}
            >
              <i
                className="fas fa-map-marker-alt me-2"
                style={{ color: "var(--secondary)" }}
              />
              Find Us
            </h5>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-location-dot me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Address
              </span>
              <span className="hrstime" style={{ fontSize: ".8rem" }}>
                42 Flavor Street, NY
              </span>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-phone me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Phone
              </span>
              <span className="hrstime" style={{ fontSize: ".8rem" }}>
                +1 (800) 123-4567
              </span>
            </div>
            <div className="hrsrow">
              <span className="hrsday">
                <i
                  className="fas fa-envelope me-2"
                  style={{ color: "var(--secondary)" }}
                />
                Email
              </span>
              <span className="hrstime" style={{ fontSize: ".8rem" }}>
                hello@sarabfood.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}
  <OpeningHours/>

 
  {/* RESERVATION FORM */}
  {/* <section id="reservation">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">Book a Table</span>
        <h2 className="stitle">
          Make a <span>Reservation</span>
        </h2>
        <div className="sline" />
        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>
          Reserve your table for a memorable dining experience. We recommend
          booking 24 hours in advance for weekend evenings.
        </p>
      </div>
      <div className="row g-4 align-items-start">
        <div className="col-lg-4" data-aos="fade-right">
          <div
            style={{ background: "var(--dark)", borderRadius: 18, padding: 36 }}
          >
            <h4 style={{ color: "#fff", fontSize: "1.3rem", marginBottom: 8 }}>
              Contact Info
            </h4>
            <p
              style={{
                color: "rgba(255,255,255,.55)",
                fontSize: ".85rem",
                marginBottom: 26
              }}
            >
              We're happy to help you plan the perfect dining experience.
            </p>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 11,
                    background: "rgba(232,40,26,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    fontSize: "1.1rem",
                    flexShrink: 0
                  }}
                >
                  <i className="fas fa-clock" />
                </div>
                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#ccc",
                      fontSize: ".78rem",
                      textTransform: "uppercase",
                      letterSpacing: ".8px"
                    }}
                  >
                    Opening Hours
                  </strong>
                  <span style={{ color: "#fff", fontSize: ".87rem" }}>
                    Wed - Sun, 9 AM - 11 PM
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 11,
                    background: "rgba(232,40,26,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    fontSize: "1.1rem",
                    flexShrink: 0
                  }}
                >
                  <i className="fas fa-phone-alt" />
                </div>
                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#ccc",
                      fontSize: ".78rem",
                      textTransform: "uppercase",
                      letterSpacing: ".8px"
                    }}
                  >
                    Call for Booking
                  </strong>
                  <span style={{ color: "#fff", fontSize: ".87rem" }}>
                    +1 (800) 123-4567
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 11,
                    background: "rgba(232,40,26,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    fontSize: "1.1rem",
                    flexShrink: 0
                  }}
                >
                  <i className="fas fa-users" />
                </div>
                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#ccc",
                      fontSize: ".78rem",
                      textTransform: "uppercase",
                      letterSpacing: ".8px"
                    }}
                  >
                    Group Dining
                  </strong>
                  <span style={{ color: "#fff", fontSize: ".87rem" }}>
                    Special menus for 10+ guests
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 11,
                    background: "rgba(232,40,26,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    fontSize: "1.1rem",
                    flexShrink: 0
                  }}
                >
                  <i className="fas fa-map-marker-alt" />
                </div>
                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#ccc",
                      fontSize: ".78rem",
                      textTransform: "uppercase",
                      letterSpacing: ".8px"
                    }}
                  >
                    Location
                  </strong>
                  <span style={{ color: "#fff", fontSize: ".87rem" }}>
                    42 Flavor Street, NY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-8" data-aos="fade-left">
          <div className="fcard">
            <div className="row g-3">
              <div className="col-sm-6">
                <label className="flbl">Full Name *</label>
                <input type="text" className="fctrl" placeholder="John Doe" />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Phone Number *</label>
                <input
                  type="tel"
                  className="fctrl"
                  placeholder="+1 (800) 000-0000"
                />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Email Address *</label>
                <input
                  type="email"
                  className="fctrl"
                  placeholder="you@email.com"
                />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Number of Guests *</label>
                <select className="fctrl">
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 - 4 People</option>
                  <option>5 - 6 People</option>
                  <option>7 -10 People</option>
                  <option>10+ People</option>
                </select>
              </div>
              <div className="col-sm-6">
                <label className="flbl">Date *</label>
                <input type="date" className="fctrl" />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Time *</label>
                <select className="fctrl">
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>12:00 PM</option>
                  <option>01:00 PM</option>
                  <option>02:00 PM</option>
                  <option>06:00 PM</option>
                  <option>07:00 PM</option>
                  <option>08:00 PM</option>
                  <option>09:00 PM</option>
                  <option>10:00 PM</option>
                </select>
              </div>
              <div className="col-12">
                <label className="flbl">Special Requests</label>
                <textarea
                  className="fctrl"
                  rows={3}
                  placeholder="Allergies, dietary needs, special occasions..."
                  defaultValue={""}
                />
              </div>
              <div className="col-12">
                <button
                  className="btn-red w-100 justify-content-center"
                  id="resBtn"
                >
                  <i className="fas fa-calendar-check" />
                  Confirm Reservation
                </button>
              </div>
            </div>
            <div className="sucmsg" id="resOk">
              <i className="fas fa-check-circle" />
              <p>Table reserved! We'll confirm via email shortly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}
  {/* BLOG */}
  {/* NEWSLETTER */}

  {/* ============================================================
   FIX 6 � CONTACT FORM
   ============================================================ */}
  {/* <section id="contact-section">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="slbl">Get In Touch</span>
        <h2 className="stitle">
          Contact <span>Us</span>
        </h2>
        <div className="sline" />
        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>
          Have a question, feedback, or want to plan a special event? We'd love
          to hear from you.
        </p>
      </div>
      <div className="row g-4">
        <div className="col-lg-4" data-aos="fade-right">
          <div className="ctdark">
            <h4>Let's Talk</h4>
            <p className="ctsub">
              We typically respond within 2 hours during business hours.
            </p>
            <div className="ctitem">
              <div className="cticon">
                <i className="fas fa-map-marker-alt" />
              </div>
              <div className="ctinfo">
                <strong>Address</strong>
                <span>
                  42 Flavor Street, Manhattan,
                  <br />
                  New York, NY 10001
                </span>
              </div>
            </div>
            <div className="ctitem">
              <div className="cticon">
                <i className="fas fa-phone-alt" />
              </div>
              <div className="ctinfo">
                <strong>Phone</strong>
                <span>+1 (800) 123-4567</span>
              </div>
            </div>
            <div className="ctitem">
              <div className="cticon">
                <i className="fas fa-envelope" />
              </div>
              <div className="ctinfo">
                <strong>Email</strong>
                <span>hello@sarabfood.com</span>
              </div>
            </div>
            <div className="ctitem">
              <div className="cticon">
                <i className="fas fa-clock" />
              </div>
              <div className="ctinfo">
                <strong>Working Hours</strong>
                <span>Wed - Sun: 9 AM - 11 PM</span>
              </div>
            </div>
            <div className="ctsocrow">
              <a href="#">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#">
                <i className="fab fa-instagram" />
              </a>
              <a href="#">
                <i className="fab fa-twitter" />
              </a>
              <a href="#">
                <i className="fab fa-youtube" />
              </a>
            </div>
          </div>
        </div>
        <div className="col-lg-8" data-aos="fade-left">
          <div className="fcard">
            <div className="row g-3">
              <div className="col-sm-6">
                <label className="flbl">Your Name *</label>
                <input type="text" className="fctrl" placeholder="John Doe" />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Email Address *</label>
                <input
                  type="email"
                  className="fctrl"
                  placeholder="you@email.com"
                />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Phone Number</label>
                <input
                  type="tel"
                  className="fctrl"
                  placeholder="+1 (800) 000-0000"
                />
              </div>
              <div className="col-sm-6">
                <label className="flbl">Subject *</label>
                <select className="fctrl">
                  <option>General Inquiry</option>
                  <option>Catering &amp; Events</option>
                  <option>Feedback</option>
                  <option>Partnership</option>
                  <option>Media &amp; Press</option>
                </select>
              </div>
              <div className="col-12">
                <label className="flbl">Message *</label>
                <textarea
                  className="fctrl"
                  rows={5}
                  placeholder="Write your message here..."
                  defaultValue={""}
                />
              </div>
              <div className="col-12">
                <button className="btn-red" id="ctcBtn">
                  <i className="fas fa-paper-plane" />
                  Send Message
                </button>
              </div>
            </div>
            <div className="sucmsg" id="ctcOk">
              <i className="fas fa-check-circle" />
              <p>Message sent! We'll reply within 2 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}
  <Contact/>


        </>
    )
}

export default Home;
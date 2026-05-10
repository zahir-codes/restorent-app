import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import './App.css';
import { FaUserAlt } from "react-icons/fa";
import { BsCartFill } from "react-icons/bs";
import { FaSearch } from "react-icons/fa"
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { IoLogoFacebook } from "react-icons/io5";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { Link } from 'react-router-dom';


function App() {

  return (
    <>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-11 col-lg-11 col-sm-11 mt-2 mx-auto">
          <div className="row">
            <div className="col-sm-4 pt-2 logo" id='navbarNav'>Feane</div>
            <div className="col-sm-4">
              {/* start menu */}
                <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    {/* <a class="navbar-brand" href="#">HOME</a> */}
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active text-warning" aria-current="page" to="#">HOME</a>
        </li>
        <li className="nav-item ps-2">
          <a className="nav-link active" aria-current="page" to="#">MENU</a>
        </li>
        <li className="nav-item ps-2">
          <a className="nav-link active" to="#">ABOUT</a>
        </li>
        <li className="nav-item ps-2">
          <a className="nav-link active" to="#">BOOK TABLE</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
              {/* close menu */}
            </div>
            <div className="col-sm-4 ps-5 fs-5 pt-2" id='navbarNav'> 
              <span className='ps-3'><FaUserAlt/></span>
              <span className='ps-4'><BsCartFill/></span>
              <span className='ps-4'><FaSearch/></span>
              <button className='btn btn-warning rounded-5 fw-bold mt-1 ms-5'>Order Online</button>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-12 col-sm-12 text-light mx-auto my-5 front">
          <div className='heading'>
            <h1>Fast Food Restaurant</h1>
            <p>Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad <br />
              mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore <br />
              sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.
            </p>
            <button className='btn btn-warning rounded-5 fw-bold text-center px-5 mt-3'>Order Online</button>
          </div>
          </div>
      </div>
      <div className="row justify-content-center">
        <div className=" col-11 col-md-11 col-lgg-11 col-sm-11 mx-auto text-light mb-5 pt-4" style={{marginTop:"100px"}}>
          <div className="row">
            <div className="col-sm-6 food">
              <div className="row">
                <div className="col-sm-4">
                  <img src="/a2.jpg" className='rounded-circle ms-2' height={180} width={180} style={{border:"5px solid #ffbe33", objectFit:"cover"}} alt="" />
                </div>
                <div className="col-sm-8">
                  <span className=' pt-4 d-block discount'>Tasty Thursdays <br />
                      <b className='fs-3'>20% Off</b></span>
                   <button className='btn btn-warning rounded-5 fw-bold text-center fs-5 px-4 mt-3'>Order Online <BsCartFill/></button>     
                </div>
              </div>
            </div>
            <div className="col-sm-6 food">
              <div className="row justify-content-center">
                <div className="col-md-4 col-sm-4">
                  <img src="/a3.jpg" className='rounded-circle' height={180} width={180} style={{border:"5px solid #ffbe33", objectFit:"cover"}} alt="" />
                </div>
                <div className="col-sm-8">
                  <span className=' pt-4 d-block discount'>Pizza Days <br />
                      <b className='fs-3'>15% Off</b></span>
                   <button className='btn btn-warning rounded-5 fw-bold text-center fs-5 px-4 mt-3'>Order Online <BsCartFill/></button>     
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-sm-5 mx-auto">
          <h1 className='text-center'>Our Menu</h1>
          {/* nav bar start */}
          <nav class="navbar navbar-expand-lg">
  <div class="container-fluid">
    {/* <a class="navbar-brand" href="#">HOME</a> */}
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-5">
        <li class="nav-item">
          <a class="nav-link active text-warning" aria-current="page" href="#">
            <button className='btn rounded-5 text-light px-4' style={{background:"#222831"}}>All</button>
          </a>
        </li>
        <li class="nav-item ps-3">
          <a class="nav-link active" aria-current="page" href="#">Burger</a>
        </li>
        <li class="nav-item ps-3">
          <a class="nav-link active" href="#">Pizza</a>
        </li>
        <li class="nav-item ps-3">
          <a class="nav-link active" href="#">Pasta</a>
        </li>
        <li class="nav-item ps-3">
          <a class="nav-link active" href="#">Fries</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
          {/* nav bar end */}
        </div>
      </div>
      {/* card start */}
      <div className="row">
        <div className="col-sm-11 mx-auto my-5">
          <div className="row">
            <div className="col-sm-4 col-md-6 col-lg-4 mt-4">
              <div class="card">
  <img src="/a4.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Pizza</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$20</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a5.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Burger</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$15</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a6.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Pizza</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$20</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a7.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Pasta</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$25</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a8.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious French Fries</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$30</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a9.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Pizza</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$20</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a10.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Burger</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$15</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a11.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Burger</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$15</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>
<div className="col-sm-4 col-md-6 col-lg-4 mt-4">
  <div class="card">
  <img src="/a12.png" class="card-img-top" alt="..."/>
              <div class="card-body">
    <h5 class="card-title">Delicious Pizza</h5>
    <p class="card-text">Veniam debitis quaerat officiis quasi <br />
    cupiditate quo, quisquam velit, magnam <br />
    voluptatem repellendus sed eaque
    </p>
    <div>
      <span>$20</span> 
    <span className='btn bg-warning rounded-circle' style={{marginLeft:"260px"}}><BsCartFill/></span>
  </div>
    </div>
    </div>    
</div>     
</div>
</div>
      </div>
      {/* card end */}
      <div className="row">
        <div className="col-sm-2 mx-auto">
          <button className='btn btn-warning rounded-5 fw-bold text-center px-3 fs-5 mt-2'>View More</button>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12 mx-auto mt-5" style={{background:"#222831"}}>
          <div className="row">
            <div className="col-sm-10 mx-auto">
              <div className="row">
                <div className="col-sm-6">
                  <img src="/a13.png" className='img-fluid' alt="" />
                </div>
                <div className="col-sm-6">
                  <h1 className='text-light heading2' >We Are Feane</h1>
                  <p className='text-light' style={{paddingLeft:"30px"}}>
                    There are many variations of passages of Lorem Ipsum available, but the <br />
                    majority have suffered alteration in some form, by injected humour, or <br />
                    randomised words which don't look even slightly believable. If you are <br />
                    going to use a passage of Lorem Ipsum, you need to be sure there isn't <br />
                    anything embarrassing hidden in the middle of text. All
                  </p>
                  <button className='btn btn-warning rounded-5 fw-bold mb-4 text-center px-5 fs-5 mt-2' style={{marginLeft:"30px"}}>
                    View More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-sm-11 mx-auto  my-5">
          <div className="row justify-content-center">
            <div className="col-sm-6 mt-5">
              <h1 style={{fontFamily: "'Pacifico', cursive"}}>Book A Table</h1>
              <input type="text" placeholder='Your Name' className='form-control fs-5 shadow-none' />
              <input type="number" placeholder='Phone Number' className='form-control mt-3 fs-5 shadow-none' />
              <input type="email" placeholder='Your Email' className='form-control mt-3 fs-5 shadow-none' />
              <input type="text" placeholder='How many persons' className='form-control mt-3 fs-5 shadow-none' />
              <input type="date" placeholder='dd-mm-yy' className='form-control mt-3 fs-5 shadow-none'/> <br />
              <button className='btn btn-warning rounded-5 fw-bold text-center text-light px-5 mt-2 mb-4'>Book Now</button>
            </div>
            <div className=" col-sm-6 mt-5">
              <img src="/map.jpg" className='img-fluid' />
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-11 mx-auto">
          <h1 className='text-center'>What Says Our Customers</h1>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-6 mt-4 text-light p-4 rounded" style={{background:"#222831"}}>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae eum culpa praesentium! Saepe vitae reprehenderit consectetur, necessitatibus quasi aut alias quo.</p>
              <span className='fs-5 fw-bold'>Mike Hamell</span><br />
              <span>Magna Aliqua</span> <br />
              <img src="/a14.jpg" height={100} width={100} className='rounded-circle mt-3' alt="" />
            </div>
            <div className="col-12 col-sm-6 text-light  mt-4 gx-2 p-4 rounded" style={{background:"#222831"}}>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae eum culpa praesentium! Saepe vitae reprehenderit consectetur, necessitatibus quasi aut alias quo.</p>
              <span className='fs-5 fw-bold'>Moana Michell</span><br />
              <span>Magna Aliqua</span> <br />
              <img src="/a15.jpg" height={100} width={100} className='rounded-circle mt-3' alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12 mt-5" style={{background:"#222831"}}>
          <div className="row">
            <div className="col-sm-10 mx-auto my-5">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-3 pt-5 text-light fw-bold">
                  <h3 style={{fontFamily:"'Pacifico', cursive"}}>Contact Us</h3>
                  <a href="#" className='text-light' style={{textDecoration:"none"}}><CiLocationOn/> Location</a><br />
                  <a href="#" className='text-light' style={{textDecoration:"none"}}><FaPhoneAlt/> Call +01 5634567839</a><br />
                  <a href="#" className='text-light' style={{textDecoration:"none"}}><MdOutlineMail/> demo@gmail.com</a><br />
                </div>
                <div className="col-sm-6 pt-5 text-light text-center fw-bold">
                  <h3 className='text-center' style={{fontFamily:"'Pacifico', cursive"}}>Feane</h3>
                  <p>
                    Necessary, making this the first true generator <br />
                    on the Internet. It uses a dictionary of over 200 <br />
                    Latin words, combined with
                  </p>
                  <a href="https:www.facebook.com" className='text-light  fs-5' style={{textDecoration:"none"}}><IoLogoFacebook/></a>
                  <a href="https:www.twitter.com" className='text-light ps-3 fs-5' style={{textDecoration:"none"}}><FaTwitter/></a>
                  <a href="https:www.linkdin.com" className='text-light ps-3 fs-5' style={{textDecoration:"none"}}><FaLinkedinIn/></a>
                  <a href="https:www.instagram.com" className='text-light ps-3 fs-5' style={{textDecoration:"none"}}><FaInstagramSquare/></a>
                  <a href="#" className='text-light ps-3 fs-5' style={{textDecoration:"none"}}><FaGithub/></a><br />
                </div>
                <div className="col-sm-3 pt-5 text-light fw-bold">
                  <h3 style={{fontFamily:"'Pacifico', cursive"}}>Opening Hours</h3>
                  <span>Everyday</span><br />
                  <span>10.00 Am -10.00 Pm</span>
                </div>
                <div className="col-sm-6 pt-5 mx-auto text-light text-center fw-bold">
                  <p style={{fontFamily:"'Pacifico', cursive"}}>© 2025 All Rights Reserved By Free Html Templates</p>
                  <p>© Distributed By ThemeWagon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row"></div>
    </div>
    </>
  )
}

export default App

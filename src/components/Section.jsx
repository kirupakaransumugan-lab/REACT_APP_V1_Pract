/* eslint-disable no-unused-vars */
import aboutUsImage from '../assets/about-us-image.jpg';
import videoThumb from '../assets/video-thumb.jpg';
import happyClient from '../assets/happyclient-01.jpg';
import bannerLeft from '../assets/banner-left.png';
import bannerRight from '../assets/banner-right.png';
import contactLeft from '../assets/contact-left.jpg';
import ctaBg from '../assets/cta-bg.jpg';
import faqsImage from '../assets/faqs-image.jpg';
import hero from '../assets/hero.png';
import infosBg from '../assets/infos-bg.jpg';
import leftInfos from '../assets/left-infos.jpg';
import projects01 from '../assets/projects-01.jpg';
import projects02 from '../assets/projects-02.jpg';
import projects03 from '../assets/projects-03.jpg';
import projects04 from '../assets/projects-04.jpg';
import services01 from '../assets/services-01.jpg';
import services02 from '../assets/services-02.jpg';
import services03 from '../assets/services-03.jpg';
import services04 from '../assets/services-04.jpg';
import servicesLeft from '../assets/services-left.jpg';
import videoBg from '../assets/video-bg.jpg';
/* eslint-enable no-unused-vars */

function Section(){
    return(
        <>
        {/* Section Area Start */}
  <div className="page-heading">
    <div style={{ position: 'absolute', left: 0, top: -1, zIndex: -1 }}>
      <img src={bannerLeft} alt="Banner decoration" style={{ width: '194px', height: '655px' }} />
    </div>
    <div className="container">
      <div className="row">
        <div className="col-lg-7 align-self-center">
          <div className="caption  header-text">
            <h6>SEO DIGITAL AGENCY</h6>
            <div className="line-dec"></div>
            <h4>Discover More <em>About Us</em></h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore.</p>
            <div className="main-button"><a href="#">Discover More</a></div>
            <span>or</span>
            <div className="second-button"><a href="#">Check our FAQs</a></div>
          </div>
        </div>
        <div className="col-lg-5 align-self-center">
          <img src={aboutUsImage} alt="About us" />
        </div>
      </div>
    </div>
  </div>

  <div className="video-info section" style={{ backgroundImage: `url(${videoBg})` }}>
    <div className="container">
      <div className="row">
        <div className="col-lg-6">
          <div className="video-thumb">
            <img src={videoThumb} alt="Video thumbnail" />
            <a href="http://youtube.com" target="_blank"><i className="fa fa-play"></i></a>
          </div>
        </div>
        <div className="col-lg-6 align-self-center">
          <div className="section-heading">
            <h2>Detailed Information On What We Do &amp; Who We Are</h2>
            <div className="line-dec"></div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor.</p>
          </div>
          <div className="skills">
            <div className="skill-slide marketing">
              <div className="fill"></div>
              <h6>SEO Marketing</h6>
              <span>90%</span>
            </div>
            <div className="skill-slide digital">
              <div className="fill"></div>
              <h6>Digital Marketing</h6>
              <span>80%</span>
            </div>
            <div className="skill-slide media">
              <div className="fill"></div>
              <h6>Social Media Management</h6>
              <span>95%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="happy-clients section">
    <div style={{ position: 'absolute', left: 0, top: -60, zIndex: -1 }}>
      <img src={contactLeft} alt="Decoration left" style={{ width: '103px', height: '464px' }} />
    </div>
    <div style={{ position: 'absolute', right: 0, bottom: -90, zIndex: -1, transform: 'scaleX(-1)' }}>
      <img src={contactLeft} alt="Decoration right" style={{ width: '103px', height: '464px' }} />
    </div>
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="section-heading">
            <h2>Our 4 Steps <em>To Success</em> &amp; <span>Happy Clients</span></h2>
            <div className="line-dec"></div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers.</p>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="naccs">
            <div className="tabs">
              <div className="row">
                <div className="col-lg-12">
                  <div className="menu">
                    <div className="active"><span>Project Introduction</span></div>
                    <div><span>Work Development</span></div>
                    <div><span>Data Analysis</span></div>
                    <div className="last-item"><span>Project Finishing</span></div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <ul className="nacc">
                    <li className="active">
                      <div>
                        <div className="row">
                          <div className="col-lg-7">
                            <h4>Best CSS Templates for you</h4>
                            <div className="line-dec"></div>
                            <p>Tale is the best SEO agency website template using Bootstrap v5.2.2 CSS for your company. It is a free download provided by TemplateMo. There are 3 HTML pages, <a href="index.html">Home</a>, <a href="about.html">About</a>, and <a href="faqs.html">FAQ</a>.</p>
                            <div className="info">
                              <span>Website Design</span>
                              <span>User Interface</span>
                              <span>User Experience</span>
                              <span className="last-span">Digital Agency</span>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor dolor sit amet, consectetur adipicing elit, sed doers eiusmod.</p>
                          </div>
                          <div className="col-lg-5 align-self-center">
                            <img src={projects01} alt="Happy client project" />
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div>
                        <div className="row">
                          <div className="col-lg-7">
                            <h4>Detailed Information On What We Do</h4>
                            <div className="line-dec"></div>
                            <p>You are free to use this template for any purpose. You are not allowed to redistribute the downloadable ZIP file of Tale SEO Template on any other template website. Please contact us. Thank you.</p>
                            <div className="info">
                              <span>HTML CSS</span>
                              <span>Bootstrap 5</span>
                              <span>TemplateMo</span>
                              <span className="last-span">Development</span>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor dolor sit amet, consectetur adipicing elit, sed doers eiusmod.</p>
                          </div>
                          <div className="col-lg-5 align-self-center">
                            <img src={projects02} alt="Development work" />
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div>
                        <div className="row">
                          <div className="col-lg-7">
                            <h4>Responsive HTML CSS Templates</h4>
                            <div className="line-dec"></div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod kent tempor incididunt ut labore et dolore dolor.</p>
                            <div className="info">
                              <span>SEO Trend</span>
                              <span>Digital Agency</span>
                              <span>Best Template</span>
                              <span className="last-span">Development</span>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor dolor sit amet, consectetur adipicing elit, sed doers eiusmod.</p>
                          </div>
                          <div className="col-lg-5 align-self-center">
                            <img src={projects03} alt="Template design" />
                          </div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div>
                        <div className="row">
                          <div className="col-lg-7">
                            <h4>Detailed Information about SEO Techniques</h4>
                            <div className="line-dec"></div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod kent tempor incididunt ut labore et dolore dolor.</p>
                            <div className="info">
                              <span>Data Analysis</span>
                              <span>SEO Trend</span>
                              <span>Templates</span>
                              <span className="last-span">Research</span>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers eiusmod tempor incididunt ut labore et dolore dolor dolor sit amet, consectetur adipicing elit, sed doers eiusmod.</p>
                          </div>
                          <div className="col-lg-5 align-self-center">
                            <img src={projects04} alt="SEO research" />
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="cta section">
    <div className="container">
      <div className="row">
        <div className="col-lg-8">
          <h4>Are You Ready To Work &amp; Develop With Us ?<br />Don't Hesitate &amp; Contact Us !</h4>
        </div>
        <div className="col-lg-4">
          <div className="main-button">
            <a href="#">Contact Us Now!</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Section Area End */}
        </>
    )
}

export default Section
import React from 'react';
import ItemShowCase from "../components/ItemShowCase/ItemShowCase";
import main from '../assets/main1.jpg';
import pic1 from '../assets/pic1.jpg';
import freeDelivery from '../assets/cloth logo.jpg';
import instagram from '../assets/instagram.png';
import facebook from '../assets/facebook.png';
import whatsapp from '../assets/whatsapp.png';
import logo from '../assets/cloth logo.jpg';
import side from '../assets/3dmodel.jpg';
import side1 from '../assets/3dmodel1.jpg';

const HomePage = () => {
  const headerContainerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
    position: 'relative',
    paddingInline: '1rem',
    isolation: 'isolate',
    overflow: 'hidden',
    fontFamily: 'var(--font-poppins)',
  };

  const headerContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontSize: '1.5rem',
    fontWeight: 800,
    color: 'var(--color-white)',
    zIndex: 1,
    lineHeight: 1.4,
    letterSpacing: '0.01rem',
    textAlign: 'center',
    marginBottom: '3rem', 
  };

  const headerImageStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -1,
    filter: 'brightness(0.6)',
  };

  const headerBtnsStyle: React.CSSProperties = {
    marginTop: '1rem',
    borderRadius: '10px',
    backgroundColor: 'white',
    width: '234px',
    height: '66px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '3rem',
  };

  const shopOurProductStyle: React.CSSProperties = {
    fontWeight: 500,
    fontSize: 'var(--font-size-xl)',
    color: 'var(--color-white)',
  };

  const technologySectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    marginTop: '3rem',
  };

  const textContentStyle: React.CSSProperties = {
    maxWidth: '50%',
    paddingRight: '2rem',
  };

  const headingStyle: React.CSSProperties = {
    fontSize: '2rem',
    marginBottom: '1rem',
    textTransform: 'uppercase',
    color:'#16325B'
  };

  const paragraphStyle: React.CSSProperties = {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    lineHeight: '1.6',
  };

  const learnMoreButtonStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '0.5rem 1rem',
    backgroundColor: '#161D6F',
    color: '#ffffff',
    textDecoration: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    textAlign: 'center',
    fontWeight: 'bold',
  };

  const learnMoreButtonHoverColor = '#78B7D0';

  const getLearnMoreButtonStyle = (color: string): React.CSSProperties => ({
    ...learnMoreButtonStyle,
    backgroundColor: color,
  });

  const imageContentStyle1: React.CSSProperties = {
    maxWidth: '50%',
    paddingLeft: '2rem',
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: 'auto',
    borderRadius: '10px',
  };

  const productSectionStyle: React.CSSProperties = {
    padding: '4rem 2rem',
    textAlign: 'center',
    backgroundColor: '#fff',
    marginTop: '3rem',
    borderTop: '1px solid #eaeaea',
  };

  const productHeadingStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    marginBottom: '2rem',
    textTransform: 'uppercase',
    color: '#16325B',
    fontWeight: 700,
  };

  const productDescriptionStyle: React.CSSProperties = {
    fontSize: '1.2rem',
    color: '#555',
    marginBottom: '3rem',
    lineHeight: '1.6',
  };

  const productButtonStyle: React.CSSProperties = {
    padding: '0.75rem 2rem',
    backgroundColor: '#16325B',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
  };

  const productButtonHoverColor = '#78B7D0';


    // New Styles for the added section
    const sectionContainerStyle: React.CSSProperties = {
      textAlign: 'center',
      marginBottom: '3rem',
      fontSize: '2rem',
    textTransform: 'uppercase',
    color:'#16325B'
    };
  
    const sectionHeaderStyle: React.CSSProperties = {
      fontSize: '2rem',
    textTransform: 'uppercase',
    color:'#16325B',
      fontWeight: 'bold',
      marginBottom: '1rem',
    };
  
    const sectionDescriptionStyle: React.CSSProperties = {
      fontSize: '2rem',
      color: '#16325B',
      marginBottom: '2rem',
    };
  
    const circleContainerStyle: React.CSSProperties = {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '2rem',
      padding: '2rem 0',
    };
  
    const circleItemStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    };
  
    const circleImageStyle: React.CSSProperties = {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      marginBottom: '1rem',
    };
  
    const circleTextStyle: React.CSSProperties = {
      fontSize: '1rem',
      color: '#16325B',
      fontWeight: 'bold',
    };

    

  
// Define styles
const digitalFashionSectionStyle: React.CSSProperties = {
  marginTop:"5rem",
  display: 'flex',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#ffffff',
  gap: '60px', // Adjust the spacing between the image and text
};

const digitalFashionImageStyle: React.CSSProperties = {
  width: '300px', // Adjust width as needed
  height: 'auto',
  borderRadius: '8px', // Optional: Add border-radius for rounded corners
};

const digitalFashionContentStyle: React.CSSProperties = {
  flex: '1',
};

const digitalFashionHeaderStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  color:'#16325B',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  
};

const digitalFashionTextStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  lineHeight: '1.5',
  color: '#333',
  maxWidth: '800px',
};

const learnMoreLinkStyle: React.CSSProperties = {
  color: '#007bff',
  textDecoration: 'none',
  fontWeight: 'bold',
  display: 'block',
  marginTop: '10px',
};

const virtualFittingSectionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#f8f9fa',
  gap: '20px', // Adjust the spacing between content and image
};

const virtualFittingContentStyle: React.CSSProperties = {
  flex: '1',
};

const virtualFittingHeaderStyle: React.CSSProperties = {
  fontSize: '3.5rem',
  fontWeight: 'bold',
  color:'#16325B',
  marginBottom: '10px',
  textTransform: 'uppercase',
};

const virtualFittingTextStyle: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: '1.5',
  color: '#333',
  maxWidth: '800px',
};

const virtualFittingImageContainerStyle: React.CSSProperties = {
  flex: '1',
};

const virtualFittingImageStyle: React.CSSProperties = {
  width: '100%', // Adjust width as needed
  height: 'auto',
  borderRadius: '8px', // Optional: Add border-radius for rounded corners
};


  return (
    <div>
      <div id="home">
        <div style={headerContainerStyle}>
          <div style={headerContentStyle}>
            <h1 style={{ marginRight: 0, textTransform: 'uppercase' }}>
              A New Way to Experience Digital Fashion
            </h1>
            <h1 style={{ marginRight: 0, textTransform: 'uppercase' }}>
              Bringing the real world shopping experience online
            </h1>
            <p style={{
              marginTop: '5rem',
              fontSize: 'calc(var(--font-size-13xl) * 1.1)',
              fontWeight: 300,
              color: 'white',
              textAlign: 'center',
              marginRight: 0,
              letterSpacing: '0.03em',
              marginBottom: '2rem'
            }}>
              The leading virtual fitting and styling solution for businesses of all sizes
            </p>
            <div style={headerBtnsStyle}>
              <div style={shopOurProductStyle}>Shop Our Product</div>
            </div>
          </div>
          <div style={headerImageStyle}>
            <img className="main2-1-icon" alt="Main Background" src={main} style={headerImageStyle} />
          </div>
        </div>
      </div>

      <section style={technologySectionStyle}>
        <div style={textContentStyle}>
          <h2 style={headingStyle}>
            We enable consumers to visualize and interact with fashion, creating digital experiences of the future.
          </h2>
          <p style={paragraphStyle}>
            Our patented technology delivers high-definition 3D assets, covering apparel, footwear, accessories, and models that can be utilized across our suite of solutions.
          </p>
          <h3 style={headingStyle}>Mixed Reality</h3>
          <p style={paragraphStyle}>Drive engagement with unique interactivity</p>
          <p style={paragraphStyle}>
            Create dynamic fashion experiences in any setting of your choice. Allow consumers, sales partners, or internal teams to view and engage with pop-up fashion shows, launches, or events via their devices. Perfect for city backdrops, shopping malls, events, and campaigns.
          </p>
          <a 
            href="#learn-more" 
            style={learnMoreButtonStyle}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = learnMoreButtonHoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = learnMoreButtonStyle.backgroundColor || '#161D6F')}
          >
            LEARN MORE
          </a>
        </div>
        <div style={imageContentStyle1}>
          <img src={pic1} alt="Fashion Experience" style={imageStyle} />
        </div>
      </section>

      <section id="our-product" style={productSectionStyle}>
        <h2 style={productHeadingStyle}>Our Product</h2>
        <p style={productDescriptionStyle}>
          Explore our unique product range designed to enhance your digital fashion experience.
        </p>
        <ItemShowCase />
        <a 
          href="#shop-now" 
          style={productButtonStyle}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = productButtonHoverColor)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = productButtonStyle.backgroundColor || '#399918')}
        >
          Shop Now
        </a>
      </section>


       {/* Digital Fashion Section */}
       <section style={digitalFashionSectionStyle}>
        <img src={side} alt="Digital Fashion" style={digitalFashionImageStyle} />
        <div style={digitalFashionContentStyle}>
          <h2 style={digitalFashionHeaderStyle}>Digital Fashion</h2>
          <p style={digitalFashionTextStyle}>
            Enabling designers and brands to become metaverse-capable creators by combining our 3D expertise and blockchain skills. Partnering with brands to create innovative phygital experiences and bringing digital fashion to the market. Working with metaverses to make digital fashion accessible to their communities.
          </p>
          <a href="#" style={learnMoreLinkStyle}>Learn More</a>
        </div>
      </section>

      {/* Virtual Fitting Section */}
      <section style={virtualFittingSectionStyle}>
        <div style={virtualFittingContentStyle}>
          <h2 style={virtualFittingHeaderStyle}>Virtual Fitting</h2>
          <p style={virtualFittingTextStyle}>
            Try on items, get accurate size recommendations, and style outfits – our 3D fitting room plugs into your online store.
            Benefit from increased conversions, enhanced engagement, and significantly lower product returns.
          </p>
          <a href="#" style={learnMoreLinkStyle}>Learn More</a>
        </div>
        <div style={virtualFittingImageContainerStyle}>
          <img src={side1} alt="Virtual Fitting" style={virtualFittingImageStyle} />
        </div>
      </section>




      {/* New Section */}
      <section>
        <div style={sectionContainerStyle} id="about">
          <h6 style={sectionHeaderStyle}>WHY OUR PRODUCT</h6>
          <h2 style={sectionDescriptionStyle}>Selection are Different from Market</h2>
        </div>
        <div style={circleContainerStyle}>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 1" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>Free Shipping</div>
          </div>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 2" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>Free Shipping</div>
          </div>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 3" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>Free Shipping</div>
          </div>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 4" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>No extra cost</div>
          </div>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 5" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>No extra cost</div>
          </div>
          <div style={circleItemStyle}>
            <div>
              <img src={freeDelivery} alt="Image 6" style={circleImageStyle} />
            </div>
            <div style={circleTextStyle}>No extra cost</div>
          </div>
        </div>
      </section>


      {/* Footer Section */}
<footer id="contact" style={{ backgroundColor: '#ffff', padding: '40px 20px', color: '#ffffff', fontFamily: 'Arial, sans-serif' }}>
  



  <div style={{ marginTop: '40px', borderTop: '1px solid black', paddingTop: '20px', textAlign: 'center' }}>
    
    {/* Copyright Section */}
    <div style={{ fontSize: '14px',color:'black' }}>© 2024 Copyright GreenHaze, All Rights Reserved.</div>
  </div>
</footer>
    </div>
  );
}

export default HomePage;

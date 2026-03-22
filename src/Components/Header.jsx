import React from 'react'
import "./Header.css"

const Header = () => {
  return (
    <main className='header-main1'>
        <section className='header-section1'>
            <h1>The platform for human + AI <br /> collaboration</h1>
        </section>
        <section className='header-section2'>
            <div className='header-section-header1'>
                <p className='header-section-header1-a'>Marketing</p>
                <p className='header-section-header1-a'>Operations</p>
                <p className='header-section-header1-b'>IT</p>
                <p className='header-section-header1-c'>Leadership</p>
            </div>
            <div className='header-section-main1'>
                 <div className='header-section2-a'>
                <img src="https://assets.asana.biz/transform/a06e7cef-41f6-4474-b06e-ae0e43501edb/homepage_ai_update?io=transform:fill" alt="" />
            </div>
            <div className='header-section2-text'>
                <div className='header-section2-text1'>
                <h1 className='header-section2-text-a'>Maximize campaign ROI</h1>
                <p className='header-section2-text-b'></p>
                <div className='header-section2-text-c'>
                <div className='header-section2-text-c1'>
                    <img src="https://assets.asana.biz/transform/08201954-5379-4f38-af03-d82ba84d859a/SD040-web-nav-CheckNavIcon-en-US" alt="" />
                    <p>Streamline campaign management</p>
                </div>
                <div className='header-section2-text-c1'>
                    <img src="https://assets.asana.biz/transform/08201954-5379-4f38-af03-d82ba84d859a/SD040-web-nav-CheckNavIcon-en-US" alt="" />
                    <p>Enhance creative production</p>
                </div>
                <div className='header-section2-text-c1'>
                    <img src="https://assets.asana.biz/transform/08201954-5379-4f38-af03-d82ba84d859a/SD040-web-nav-CheckNavIcon-en-US" alt="" />
                    <p>Manage events and editorial calendars</p>
                </div>
                </div>
                <p className='header-section2-text-b'></p>
                <div className='header-section2-text-d'>
                    <button className='header-section2-text-btn'>Get started</button>
                </div>
                </div>
                </div> 
            </div>
        </section>
        {/* <Main /> */}
    </main>
  )
}

export default Header

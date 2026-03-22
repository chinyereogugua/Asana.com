import React from 'react'
import "./App.css"
import Header from "./Components/Header.jsx" 
import Header1 from './Components/Header1.jsx'
import Header3 from './Components/Header3.jsx'
import Header4 from './Components/Header4.jsx'
import Header5 from "./Components/Header5.jsx"
import Header7 from "./Components/Header7.jsx"
import Header8 from "./Components/Header8.jsx"
import Header9 from './Components/Header9.jsx'
import Header10 from "./Components/Header10.jsx"
import Header12 from "./Components/Header12.jsx"
const App = () => {
  return (
    <section className='main-container'>
      <article className='header-wrapper1'>
        <div className='left-header1'>
          <div className='left-header-a'>
            <img src="https://asana.com/assets/img/brand/asana-logo-favicon.ico" alt="" />
            <h4>asana</h4>
          </div>
          <div className='left-header-b'>
            <h4>Product</h4>
           <h4>Solutions</h4>
          <h4>Learning & support</h4>
          <h4>Pricing</h4>
          </div>
        </div>
        <div className='right-header1'>
          <img src="https://assets.asana.biz/transform/3ac30492-304b-4644-a39b-e89fad0df303/SD040-web-nav-GlobeIcon-en-US" alt="" />
           <h4>Contact sales</h4>
          <h4>Login in</h4>
         <button>Get started</button>
        </div>
      </article>
      <article className='hero-wrapper1'>
        <p className='empty-space1'></p>
        <h1 className='hero-wrapper-title1'>Surcharge your teams <br /> with AI that gets work done</h1>
        <p className='hero-wrapper-paragraph1'>Give your teams AI that understands their work, keeps projects moving, and <br /> gets better the more your teams use it.</p>
        <div className='hero-wrapper-btn1'>
          <button className='hero-wrapper-btn-a'>Gets started</button>
          <button className='hero-wrapper-btn-b' >Contact sales</button>
        </div>
      </article>
      <article className='main-wrapper1'>
        <img src="https://embed-ssl.wistia.com/deliveries/5db8175a0d68c14dcbed7b9fcc50dbac.jpg" alt="" />
      </article>
      <article className='footer-wrapper1'>
        <div className='footer-wrapper1-a'>
          <p>85% of Fortune 100 <br /> companies choose Asana¹</p>
        </div>
        <div className='footer-wrapper1-b'>
          <img src="https://assets.asana.biz/transform/94a2af9e-55e7-489b-bcd9-7f2836f5e45f/amazon?io=transform:fill,width:375&format=webp" alt="" />
          <img src="https://assets.asana.biz/transform/7aa89522-d837-49fc-ae5b-d8701de258fd/accenture?io=transform:fill" alt="" />
          <img src="https://assets.asana.biz/transform/64c6de51-290f-40fa-808a-241c6bae8528/JJ?io=transform:fill,width:375&format=webp" alt="" />
          <img src="https://assets.asana.biz/transform/29c5cd4b-7a60-4557-8004-f78cbb8c5ffc/dell?io=transform:fill,width:768&format=webp" alt="" />
          <img src="https://assets.asana.biz/transform/8d9b2024-7c0b-463b-88c0-ee3107d4f5fe/merck?io=transform:fill" alt="" />
        </div>
      </article>
      <Header />
      <Header1 />
      <Header3 />
      <Header4 />
      <Header5 />
      <Header7 />
      <Header8 />
      <Header9 />
      <Header10 />
      <Header12 />
    </section>
  )
}

export default App





// import React from 'react'
// import "./App.css"

// const App = () => {
//   return (
//    <main className='main-container'>
//     <section className='section-wrapper'>
//       <article className='article1'>
//     <article className='app-left-text'>
//       <div className='app-left-text1'>
//       <img src="https://asana.com/assets/img/brand/asana-logo-favicon.ico" alt="" />
//       <h4>asana</h4>
//       </div>
//       <div className='app-left-text2'>
//         <h4>Product</h4>
//          <h4>Solutions</h4>
//           <h4>Learning & support</h4>
//            <h4>Pricing</h4>
//       </div>
//     </article>
//     <article className='app-right-text'>
//        <img src="https://assets.asana.biz/transform/3ac30492-304b-4644-a39b-e89fad0df303/SD040-web-nav-GlobeIcon-en-US" alt="" />
//         <h4>Contact sales</h4>
//         <h4>Login in</h4>
//         <button className='h3-btn'>Get started</button>
//     </article>
//     </article>
//     <section className='section1'>
//       <article className='article-empty'> </article>
//     < article className='article2 '>
//     <h1>Supercharge your teams <br /> with AI that gets work done</h1>
//     </article>
//     <article className='article2-paragraph'>
//       <p>Give your teams AI that understands their work, keeps projects moving, and <br /> gets better the more your teams use it.</p>
//     </article>
//     <article className='article2-button'>
//       <button className='article2-btn1'>Get started</button>
//       <button className='article2-btn2'>Contact sales</button>
//     </article>
//     </section>
//     <section className='section2'>
//       <img src="https://embed-ssl.wistia.com/deliveries/5db8175a0d68c14dcbed7b9fcc50dbac.jpg" alt="" />
//     </section>
//     <section className='section3'>
     
//     </section>
//     </section>
//    </main>
//   )
// }

// export default App

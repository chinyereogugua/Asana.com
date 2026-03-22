import React from 'react'
import "./Header1.css"
import Header2 from "../Components/Header2.jsx"

const Header1 = () => {
  const Box = [
    {
      id:"f1",
      images:"https://assets.asana.biz/transform/1fdda26a-ab23-4138-bd1a-956fca2c91cc/Illustration-ReportingTiles?io=transform:fill,width:2560&format=webp",
      title:"Campaign management",
      description:"Plan, track and complete all your campaigns all in one place.",
      subtitle:"See campaign management",
      img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    },
    {
      id:"f2",
      images:"https://assets.asana.biz/transform/5da0ba11-381c-4ce8-a264-0124cedbb07b/Illustration-EmptyCanvas?io=transform:fill,width:2560&format=webp",
      title:"Creative production",
      description:"Accelerate creative work by  authomating workflows from start to finish.",
      subtitle:"See creative production",
      img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    },
    {
      id:"f3",
      images:"https://assets.asana.biz/transform/9f8d6271-7b63-461c-bdaa-f51650301c8f/Illustration-ProjectManagement?io=transform:fill",
      title:"Project intake",
      description:"Capture,pritorize,and assign requsets automatically so your teams have more time to work.",
      subtitle:"See project intake",
      img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    },
    {
      id:"f4",
      images:"https://assets.asana.biz/transform/e8d4bf6c-013f-4913-806d-c400279f18c0/Illustration-GetStartedRocket?io=transform:fill,width:2560&format=webp",
      title:"Product launches",
      description:"Coordinate teams,t tasks and timelines to keep every launche on schedule",
      subtitle:"See Project launches",
      img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
     },
    //  {
    //   id:"f5",
    //   images:"https://assets.asana.biz/transform/ca22aeb3-c084-45e6-8fb8-3fb0fe716e31/Illustration-Reporting?io=transform:fill,width:2560&format=webp",
    //   title:"Ogranizational planning",
    //   description:"address business needs quickly by analysing progress,bandwith, and blockers on one platform",
    //   subtitle:"See organizational planning",
    //   img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    //  },
    //  {
    //   id:"f6",
    //   images:"https://assets.asana.biz/transform/ca22aeb3-c084-45e6-8fb8-3fb0fe716e31/Illustration-Reporting?io=transform:fill",
    //   title:"Resource planning",
    //   description:"Visualize how teams are staffed and what resources are available across your business",
    //   subtitle:"See resource planning",
    //   img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    //  },
    //  {
    //   id:"f7",
    //   images:"https://assets.asana.biz/transform/5da0ba11-381c-4ce8-a264-0124cedbb07b/Illustration-EmptyCanvas?io=transform:fill",
    //   title:"Goal management",
    //   description:"Connect everyone's work to the organizational goal they support.",
    //   subtitle:"See goal management",
    //   img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    //  },
    //  {
    //   id:"f8",
    //   images:"https://assets.asana.biz/transform/e8d4bf6c-013f-4913-806d-c400279f18c0/Illustration-GetStartedRocket?io=transform:fill",
    //   title:"Employee onboarding",
    //   description:"Standardize onboarding to help new employees make an impact quickly.",
    //   subtitle:"See employee onboarding",
    //   img:"data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E",
    // },

    
  ] 
  return (
   <main className='header1-container'>
    <section className='header1-section1'>
      <h1>See how Asana keeps work <br /> moving across use cases</h1>
    </section>
    <section className='header1-section2'>
      <div className='header1-section2-img1'>
      <img src="data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-back-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-back-title-id%22%3EScroll%20carousel%20back%3C%2Ftitle%3E%3Cpath%20d%3D%22M14.0123%207.23745H3.8123L7.5123%203.53745C7.8123%203.23745%207.8123%202.78745%207.5123%202.48745C7.2123%202.18745%206.7623%202.18745%206.4623%202.48745L1.4623%207.48745C1.1623%207.78745%201.1623%208.23745%201.4623%208.53745L6.4623%2013.5375C6.6123%2013.6875%206.8123%2013.7375%207.0123%2013.7375C7.2123%2013.7375%207.4123%2013.6875%207.5623%2013.5375C7.86231%2013.2375%207.86231%2012.7875%207.5623%2012.4875L3.8623%208.78745H14.0123C14.4123%208.78745%2014.7623%208.43745%2014.7623%208.03745C14.7623%207.63745%2014.4123%207.23745%2014.0123%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E" alt="" />
      </div> 
      <div className='header1-section2-img2'>
       <img src="data:image/svg+xml,%3Csvg%20width%3D%2221%22%20height%3D%2221%22%20viewBox%3D%220%200%2016%2016%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20role%3D%22graphics-symbol%22%20aria-labelledby%3D%22scroll-carousel-forward-title-id%22%20aria-hidden%3D%22false%22%20class%3D%22css-pfo72i%20e1bpwjla1%22%3E%3Ctitle%20id%3D%22scroll-carousel-forward-title-id%22%3EScroll%20carousel%20forward%3C%2Ftitle%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M1.9877%207.23745H12.1877L8.4877%203.53745C8.1877%203.23745%208.1877%202.78745%208.4877%202.48745C8.7877%202.18745%209.2377%202.18745%209.5377%202.48745L14.5377%207.48745C14.8377%207.78745%2014.8377%208.23745%2014.5377%208.53745L9.5377%2013.5375C9.3877%2013.6875%209.1877%2013.7375%208.9877%2013.7375C8.7877%2013.7375%208.5877%2013.6875%208.4377%2013.5375C8.13769%2013.2375%208.13769%2012.7875%208.4377%2012.4875L12.1377%208.78745H1.9877C1.5877%208.78745%201.2377%208.43745%201.2377%208.03745C1.2377%207.63745%201.5877%207.23745%201.9877%207.23745Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E" alt="" />
       </div>
        </section>
       <section className='header1-section3'> 
        {Box?.map((item)=>(
          <Header2 key={item.id} data={item} />
        ))}
       </section>
       <section className='header1-section4'>
         
       </section>

   </main>
  )
}

export default Header1


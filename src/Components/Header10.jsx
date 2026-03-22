import React from 'react'
import "./Header10.css"
import Header11 from "../Components/Header11.jsx"

const Header10 = () => {
  const footerData = [
  {
    id:"f1",
    title: "New to Asana?",
    links: [
      "Product overview",
      "All features",
      "Latest feature release",
      "Pricing",
      "Starter plan",
      "Advanced plan",
      "Enterprise",
      "App integrations",
      "AI work management",
      "Project management",
      "Resource management"
    ]
  },
  {
    id:"f2",
    title: "Use cases",
    links: [
      "Campaign management",
      "Content calendar",
      "Creative production",
      "Goal management",
      "New hire onboarding",
      "Organizational planning",
      "Product launches",
      "Resource planning",
      "Strategic planning",
      "Project intake",
      "All use cases"
    ]
  },
  {
    id:"f3",
    title: "Solutions",
    links: [
      "Small business",
      "Marketing",
      "Operations",
      "IT",
      "Product",
      "Sales",
      "Healthcare",
      "Retail",
      "Government",
      "Education",
      "Manufacturing",
      "Nonprofits",
     "Startups",
     "All teams"
    ]
  },
  {
    id:"f4",
    title: "Resources",
    links: [
      "Help Center",
      "Get support",
      "Asana Academy",
      "Certifications",
      "Forum",
      "Resource center",
      "Events and webinars",
      "Project templates",
      "Customer Success",
      "Developers and API",
      "Partners",
      "Sitemap"
    ]
  },
  {
    id:"f5",
    title: "Company",
    links: [
      "About us",
      "Leadership",
      "Customers",
      "Careers",
      "Inside Asana",
      "Culture",
      "Press",
      "Investor relations",
      "Trust and security",
      "Privacy",
      "Supplier responsibility",
      "Sustainability and ESG"
    ]
  }
];
  return (
    <main className='header10-container'>
      <section className='header10-container1'></section>
      <section className='header10-container2'>
        <h1>The only platform <br /> that can support <br /> your company at <br /> any scale</h1>
      </section>
      <section className='header10-container3'>
        <p>Get started</p>
      </section>
      <section className='header10-container4'>
        <h5>1.</h5>
        <p> Accurate as of December 2023, includes free and paid users.</p>
      </section>
    <section className='header10-container5'>
  <div className="header11-wrapper">   {/* ✅ ADD THIS */}

    {footerData?.map((item) => (
      <Header11 key={item.id} data3={item} />
    ))}

  </div>
</section>
    </main>
  )
}

export default Header10






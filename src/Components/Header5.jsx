import React from 'react'
import "./Header5.css"
import Header6 from "../Components/Header6.jsx"

const Header5 = () => {
const BoxArray =[
    {
        id:"f1",
        images:"https://assets.asana.biz/m/717f7eae038a9050/original/Microsoft-Teams.svg",
    },
    {
        id:"f2",
        images:"https://assets.asana.biz/m/150594e58876e038/original/Google-Drive.svg",
    },
    {
        id:"f3",
        images:"https://assets.asana.biz/m/324ec5d49800849d/original/Salesforce.svg",
    },
    {
        id:"f4",
        images:"https://assets.asana.biz/m/4e953904d53c54e/original/Microsoft-Outlook.svg",
    },
    {
        id:"f5",
        images:"https://assets.asana.biz/m/1d7a9d3a9aa4ebd1/original/Nightfall.svg",
    },
    {
        id:"f6",
        images:"https://assets.asana.biz/m/4ad2f1746d10b000/original/Vimeo.svg",
    },
    {
        id:"f7",
        images:"https://assets.asana.biz/m/328185a11df7a023/original/Okta.svg",
    },
    {
        id:"f8",
        images:"https://assets.asana.biz/m/1eac689324ddc14c/original/Microsoft.svg",
    },
]
  return (
    <main className='header5-container'>
    <section className='header5-container1'>
        <article className='header5-container1-a'>
            <h4>Connect over <br /> 300+ integrations</h4>
        </article>
        <article className='header5-container1-b'>
            <p>Asana connects with the enterprise tools your  <br /> organization already uses, right out of the box.</p>
        </article>
        <article className='header5-container1-c'>
            <p>See all integration</p>
        </article>
    </section>
    <section className='header5-container2'>
        {BoxArray?.map((item)=>(
            <Header6 key={item.id} data1={item} />
        ))}
    </section>
    </main>
  )
}

export default Header5

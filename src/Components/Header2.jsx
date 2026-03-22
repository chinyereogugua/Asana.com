import React from 'react'
import "./Header2.css"

const Header2 = ({data}) => {
  return (
    <main className='header2-conatiner'>
    <article className='header2-article1'>
    <img src={data.images} alt="" />
    </article>
    <article className='header2-article2'>
        <h4>{data.title}</h4>
    </article>
    <article className='header2-article3'>
        <p>{data.description}</p>
    </article>
    <article className='header2-article4'></article>
    <article className='header2-article5'>
        <article className='header2-article5-1'>
            <p>{data.subtitle}</p>
        </article>
        <article className='header2-article5-2'>
            <img src={data.img} alt="" />
        </article>
    </article>
    </main>
  )
}

export default Header2

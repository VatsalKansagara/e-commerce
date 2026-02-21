import React from 'react'
import './NewsLatter.css'

export default function NewsLatter() {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Suscribe to our newsletter and stay updated</p>
      <div>
        <input type="email" placeholder='Youe Email id'/>
        <button>Subscribe</button>
      </div>
    </div>
  )
}

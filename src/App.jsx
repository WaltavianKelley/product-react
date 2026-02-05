import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ProductCard } from './components/ProductCard.jsx'

function App() {
  const products = [
    { name: 'Iphone 17',
      description:"Awsome product!"  
    },
    { name: 'Macbook Pro M5',
      description:"Great for developers!"  
    },

    { name: 'Ipad Mini',
      description:"The best sound quality!"  
    },

    { name: 'Apple Pencil Gen 3',
      description:"Perfect for drawing and note-taking!"  
    },
  ]

  return (
    <>
      <main className='container'>
        <h1>products</h1>

        <div className='row g-4'>
          {
          products.map((item, pos) => (
            <div className='col-12 col-lg-6' key={pos}>
              <ProductCard title={item.name} description={item.description} />
            </div>
))
}
        </div>
      </main>
    </>
  )
}

export default App

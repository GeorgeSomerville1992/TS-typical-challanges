
import './App.css'
import { useState } from 'react';
import Books from './Books';


function App() {
  const [booksQuery, setBooksQuery] = useState('');


  const handleBookSearch = (e: { target: { value: string } }) => {
    // fetch api 
    // focus on the debounce clear up state. Snd reac batching/pooling..
    // React's synthetic events are pooled and may be nullified
    // need to link it with react ===>
    // mulitple stacked timers 
    // we need to debounce the delay iteself...
    setBooksQuery(e.target.value)
  }
  console.log('booksQuery', booksQuery)
  return (
  <div>
            <h4> Search </h4>

          <input onChange={handleBookSearch} placeholder='search for books'/>
      <Books booksQuery={booksQuery} />
  </div>
  )
}

export default App

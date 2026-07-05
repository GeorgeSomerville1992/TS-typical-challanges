import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useBooks } from './hooks/useBooks'
import { useState } from 'react';
import { Sort } from './enums'
// import { type Book } from './types'
// now start the filtering process==>
// const Sort = {
//   AUTHOR: 'author_name',
//   PUBLISHED_YEAR: 'first_publish_year',
//   TITLE: 'title',
// } as const;

// type Sort = typeof Sort[keyof typeof Sort];

// Discriminated unions for component state/props (

function Books({booksQuery}: {booksQuery: string | undefined}) {
  console.log('booksQuery in test? =======>', booksQuery)
  const { isLoading, error, books } = useBooks(booksQuery);

  const [sort, setSort] = useState<Sort>();
  if (isLoading) {
    return 'Loading...'
  }

  if (error) {
    return 'Error'
  }
  // no mutations! books?.sort
  // spread into a knew array to avoid mutation when it omes to client ===>
  const booksDisplay = [...(books ?? [])].sort((a, b) => {
    if (!sort) return 0;
    // checking against types                                                                                        
    const aVal = a[sort];
    const bVal = b[sort];
    // chekc nased on the type
    if (typeof aVal === 'number' && typeof bVal === 'number') return aVal - bVal;
    // if string then do this? local compaire, as you cant to take away in a sort. 
    return String(aVal).localeCompare(String(bVal));
  });

  return (
    <>
      <section id="center">
        <h4> sort by...</h4>
        <button type="button" onClick={() => setSort(Sort.AUTHOR)}>
          Author
        </button>

        <button type="button" onClick={() => setSort(Sort.TITLE)}>
          Title
        </button>
        <button type="button" onClick={() => setSort(Sort.PUBLISHED_YEAR)}>
          First published year
        </button>

        {booksDisplay?.map((book) => {
          return (
            <div key={book.key}>
              <h4> title: {book.title}</h4>
              <h4> Name: {book.author_name}</h4>
              <h4> Author: {book.first_publish_year}</h4>
            </div>

          )
        })}
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
      </section>
    </>
  )
}

export default Books

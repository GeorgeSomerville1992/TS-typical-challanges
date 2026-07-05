import type { Book, Books } from "../types"
import { useState, useEffect } from 'react';

// const fetchUrl - add as const etc..
// https://openlibrary.org/search.json?q=crime+and+punishment&
// const fields = 'key,title,author_name,editions,editions.key,editions.title,editions.ebook_access,editions.language';
// const FETCH_URL = 'https://openlibrary.org/search.json?q=crime+and+punishment'
// make return type as part of prop
// pass query here
export const useBooks = (query: string | undefined): { books: Book[] | undefined; isLoading: boolean; error: unknown } => {

  const [books, setBooks] = useState<Books['docs']>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(undefined);

  useEffect(() => {
    console.log('9giring books useeffect', query);
    const fetchBooks = async () => {
      // add an abort controller here..
      try {
        setIsLoading(true);
        console.log('query in hook', query)
        const fetchURLwithQuery = `https://openlibrary.org/search.json?q=${query}`
        const data = await fetch(fetchURLwithQuery);
        const books: Books = await data.json();
        
        setBooks(books.docs);
      } catch(error: unknown) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    const timer = setTimeout(() => {
      if(query) {
        console.log('change in qquery, firing off bookts request ===>'); 
        fetchBooks();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [query])


  return {
    isLoading,
    books,
    error,
  }
}
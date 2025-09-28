import useSWR from "swr"

interface Book {
  id: string
  title: string
  author: string
  price: number
  rating: number
  imageUrl: string
  category: string
  subcategory: string
}

interface BooksResponse {
  books: Book[]
  totalPages: number
  currentPage: number
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useBooks(category?: string, subcategory?: string, page = 1) {
  const url =
    category && subcategory
      ? `/api/books?category=${category}&subcategory=${subcategory}&page=${page}`
      : `/api/books?page=${page}`

  const { data, error, isLoading } = useSWR<BooksResponse>(url, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000, // Cache for 1 minute
  })

  return {
    books: data?.books || [],
    totalPages: data?.totalPages || 0,
    currentPage: data?.currentPage || 1,
    isLoading,
    error,
  }
}

export function useBook(id: string) {
  const { data, error, isLoading } = useSWR(id ? `/api/books/${id}` : null, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000, // Cache for 5 minutes
  })

  return {
    book: data,
    isLoading,
    error,
  }
}

import { useState, useEffect } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) {
      setLoading(false)
      setData(null)
      setError(null)
      return
    }

    const abortController = new AbortController()

    setLoading(true)
    setData(null)
    setError(null)

    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal: abortController.signal })

        if (!response.ok) {
          throw new Error(`Erreur serveur : ${response.status} ${response.statusText}`)
        }

        const json = await response.json()
        setData(json)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    return () => {
      abortController.abort()
    }
  }, [url])

  return { data, loading, error }
}

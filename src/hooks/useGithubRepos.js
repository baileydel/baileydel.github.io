import { useEffect, useState } from 'react'

export default function useGithubRepos(user) {
  const [repos, setRepos] = useState({})

  useEffect(() => {
    const controller = new AbortController()

    const fetchRepos = async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
          signal: controller.signal,
        })
        if (!res.ok) return
        const data = await res.json()
        setRepos(Object.fromEntries(data.map((r) => [r.name, r])))
      } catch (err) {
        console.error('Failed to fetch repos:', err)
      }
    }
    fetchRepos()

    return () => controller.abort()
  }, [user])

  return repos
}

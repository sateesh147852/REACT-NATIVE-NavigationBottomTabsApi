import { useEffect, useState } from 'react';
import { User } from '../repository/HomeRepository.ts';
import { HomeRepositoryImpl } from '../repository/HomeRepositoryImpl.ts';

const HomeViewModel = () => {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)
  const [users, setUsers] = useState<User[]>([])

  const homeRepository = new HomeRepositoryImpl()

  useEffect(() => {
    const fetchUsers = async ()=> {
      setLoading(true)
      setError(null)
      try {
        const response = await homeRepository.getUserList()
        setError(null)
        setUsers(response)
      }catch (e: any) {
        const errorMessage = e?.message || String(e) || 'Failed to fetch users'
        setError(errorMessage)
        setUsers([])
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  return{
    loading,
    error,
    users
  }
}

export default HomeViewModel
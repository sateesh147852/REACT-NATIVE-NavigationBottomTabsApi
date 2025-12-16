import { HomeRepository, User } from './HomeRepository.ts';
import { GET_USERS } from '../utils/ApiConfig.ts';

export class HomeRepositoryImpl implements HomeRepository {
  async getUserList(): Promise<User[]> {
    try {
      const response = await fetch(GET_USERS)
      if(!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      } else {
        return await response.json();
      }
    }catch(error: any) {
      console.error('Repository error:', error)
      throw error
    }
  }

}
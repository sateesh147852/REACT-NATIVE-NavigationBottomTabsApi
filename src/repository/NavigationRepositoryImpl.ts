import { BottomTabs, NavigationRepository } from './NavigationRepository.ts';
import { Home } from '../screens/Home.tsx';
import { Chat } from '../screens/Chat.tsx';
import { Notification } from '../screens/Notification.tsx';
import { Profile } from '../screens/Profile.tsx';

export class NavigationRepositoryImpl implements NavigationRepository {

  getTabs(): Promise<BottomTabs[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          {
            title: 'Home',
            isSelected: false,
            component: Home,
          },
          {
            title: 'Chat',
            isSelected: false,
            component: Chat,
          },
          {
            title: 'Notification',
            isSelected: false,
            component: Notification,
          },
          {
            title: 'Profile',
            isSelected: false,
            component: Profile,
          }
        ])
      }, 3000)
    })
  }
}

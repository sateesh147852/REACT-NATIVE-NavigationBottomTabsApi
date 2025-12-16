import { useEffect, useState } from 'react';
import { NavigationRepositoryImpl } from '../repository/NavigationRepositoryImpl.ts';
import { BottomTabs } from '../repository/NavigationRepository.ts';

const NavigationViewModel = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState('');
  const [tabs, setTabs] = useState<BottomTabs[]>([]);

  const navigationRepository = new NavigationRepositoryImpl();

  const fetchTabs = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await navigationRepository.getTabs();
      setLoading(false);
      setError('');
      setTabs(data);
    } catch (error: any) {
      setError(error?.message ?? 'Something went wrong');
    }
  };

  useEffect(() => {
    fetchTabs();
  }, []);

  return {
    loading,
    error,
    tabs,
  };
};

export default NavigationViewModel;

import { useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const WalletWatcher = () => {
  const { isConnected } = useAccount(); 
  
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isConnected && role === 'investor') {
      logout();
      navigate('/dashboard');
    }
  }, [isConnected, role, logout, navigate]);

  return null;
};
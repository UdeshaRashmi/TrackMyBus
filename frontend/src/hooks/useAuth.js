import { useContext } from 'react';
import { AuthContext } from '../context/AuthContextAPI';

export const useAuth = () => useContext(AuthContext);
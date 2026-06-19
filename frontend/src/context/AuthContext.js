import { createContext, useContext, useState } from 'react';
import API from '../api/axios';
const AuthContext = createContext();
export function AuthProvider({ children }) {
const [user, setUser] = useState(
JSON.parse(localStorage.getItem('blogUser')) || null
);
const login = async (email, password) => {
const { data } = await API.post('/auth/login', { email, password });
localStorage.setItem('blogUser', JSON.stringify(data));
setUser(data);
return data;
};
const register = async (username, email, password) => {
const { data } = await API.post('/auth/register', { username, email, password });
localStorage.setItem('blogUser', JSON.stringify(data));
setUser(data);
return data;
};
const logout = () => {
localStorage.removeItem('blogUser');
setUser(null);
};
return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
{children}
</AuthContext.Provider>
);
}
export const useAuth = () => useContext(AuthContext);
import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ setIsOpen }) => {
    const { user } = useAuth();

    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center">
                <button
                    onClick={() => setIsOpen(true)}
                    className="p-2 mr-4 text-gray-600 lg:hidden hover:bg-gray-100 rounded-lg"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-xl font-semibold text-gray-800">Welcome back, {user?.name}</h1>
            </div>

            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="flex items-center space-x-3 ml-4 bg-gray-50 p-1.5 pr-4 rounded-full border">
                    <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name}</span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;

import React, { useEffect } from 'react';
import { User, Edit, LogOut, Shield, FileText, Smartphone, Verified, BadgeX } from 'lucide-react';
import { useUser } from '../context/UserContext';
import Link from 'next/link';
import packageJson from '@/package.json';

// interface ProfileMenuProps {
//     isOpen: boolean;
//     onClose: () => void;
//     isMobile: boolean;
// }


const menuItems = [
    { icon: User, text: 'View/Edit Profile', href: '/profile' },
    { icon: LogOut, text: 'Sign Out', href: '/signout' },
    { icon: Shield, text: 'Privacy Policy', href: '/privacy' },
    { icon: FileText, text: 'Terms & Conditions', href: '/terms' },
    { icon: Smartphone, text: `App Version ${packageJson.version}`, href: '#' },
];

export function ProfileMenu({ isOpen, onClose, isMobile, menuRef }) {
    const { user } = useUser();
    useEffect(() => {
        if (isMobile) {
            document.body.style.overflow = isOpen ? 'hidden' : '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen, isMobile]);
    const menuClasses = isMobile
        ? `fixed inset-0 bg-secondaryContent z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-y-0' : 'translate-y-full'
        }`
        : `absolute right-0 top-16 w-64 bg-secondaryContent rounded-lg shadow-lg transform transition-transform duration-300 ease-in-out ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
        }`;

    return (
        <div ref={menuRef} className={menuClasses} >
            {isMobile && (
                <div className="flex justify-end p-4">
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}
            <div className="p-4">
                <h2 className="text-2xl text-primaryText font-bold mb-0">Hello, {user.displayName}!</h2>
                <div className='text-sm text-primaryText mb-4 flex gap-2'>
                    
                <small className="text-sm text-primaryText block mb-4 flex gap-2">{user.email}</small> 
                <small> {user.emailVerified ? <Verified size={18} className='text-blue-500'/> : <BadgeX size={18} className='text-red-500'/>}</small>
                    </div>
                <div>
                    <ul className="space-y-2">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <Link
                                    href={ item.href}
                                    className="flex items-center p-2 rounded-lg theme-link-secondary hover:bg-primaryContent transition-colors duration-200"
                                    onClick={onClose}
                                >
                                    <item.icon className="w-5 h-5 mr-3" />
                                    <span>{item.text}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}


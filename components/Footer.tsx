
import React from 'react';

const MilkIcon = () => (
    <svg className="w-8 h-8 text-gray-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM12 5C13.1 5 14 5.9 14 7C14 8.1 13.1 9 12 9C10.9 9 10 8.1 10 7C10 5.9 10.9 5 12 5ZM19 19H5L8.5 14.5L11 17.5L14.5 12.5L19 19Z"/>
    </svg>
);

const ButterIcon = () => (
    <svg className="w-8 h-8 text-gray-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
         <path d="M20.5 9.5L18 7H6L3.5 9.5L6 12H18L20.5 9.5ZM6.5 13H17.5L15 16H9L6.5 13Z"/>
    </svg>
);


const Footer: React.FC = () => {
    return (
        <footer className="bg-milk-white py-6">
            <div className="container mx-auto flex items-center justify-center space-x-4">
                <MilkIcon />
                <p className="text-gray-500 font-display">A silly little site by whipping cream</p>
                <ButterIcon />
            </div>
        </footer>
    );
};

export default Footer;

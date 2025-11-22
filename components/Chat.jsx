"use client";
import { useState } from 'react';

export default function Chat() {
    const [isOpen, setIsOpen] = useState(true);

    const toggleMenu = () => {
        setIsOpen(prevState => !prevState);
    };

    return (
        <div className="floating-menu">
            <a href="tel:+1900636822" className="menu-item" style={{ display: isOpen ? 'flex' : 'none' }}>
                <i className="fas fa-phone" style={{ color: '#26e07f' }}></i>
            </a>
            <div className="menu-item" style={{ display: isOpen ? 'flex' : 'none' }}>
                <a href="https://m.me/interdata.com.vn" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-facebook-messenger" style={{ color: 'rgb(179, 20, 179)' }}></i>
                </a>
            </div>
            <div
                className="zalo-chat-widget "
                data-oaid="2009180325727970604"
                data-welcome-message="Xin chào! Rất vui khi được hỗ trợ bạn."
                data-autopopup="0"
                data-width="350"
                data-height="450"
                style={{
                    display: isOpen ? 'block' : 'none',
                    bottom: '120px',
                    right: '30px'
                }}
            ></div>
            <div className="toggle-button" onClick={toggleMenu}>
                <i id="toggle-icon" className={`fas ${isOpen ? 'fa-comment-dots' : 'fa-comment'}`}></i>
            </div>
        </div>
    );
}

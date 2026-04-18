import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ModeCommentOutlinedIcon from '@mui/icons-material/ModeCommentOutlined';
import LiveHelpOutlinedIcon from '@mui/icons-material/LiveHelpOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

interface HeaderProps {
    changeLanguage: () => void;
    currentLanguage: 'en' | 'ar';
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const MenuIcons = [
    { 
        icon: <HomeOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />, 
        title: 'Home',
        link: '#hero-sec',
    },
    { 
        icon: <PeopleAltOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />, 
        title: 'About Us',
        link: '#about-sec',
    },
    { 
        icon: <ModeCommentOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />, 
        title: 'Testimonial',
        link: '#review-sec',
    },
    { 
        icon: <LiveHelpOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />, 
        title: 'Faqs',
        link: '#faq-sec',
    },
    { 
        icon: <WorkOutlineOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />, 
        title: 'Work',
        link: '#work-sec',
    },
];

const Header = ({ changeLanguage, currentLanguage, theme, toggleTheme }: HeaderProps) => {
    const { t } = useTranslation();
    const [selectedLanguage, setSelectedLanguage] = useState(
        currentLanguage === 'en' ? 'English' : 'Arabic'
    );
    const [showMenu, setShowMenu] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        setSelectedLanguage(currentLanguage === 'en' ? 'English' : 'Arabic');
    }, [currentLanguage]);
    const handleLanguageChange = () => {
        setSelectedLanguage(currentLanguage === 'en' ? 'Arabic' : 'English');
        changeLanguage();
    };

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const handleResize = () => {
        if (window.innerWidth < 768) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
            setShowMenu(false); // Hide menu when resizing to desktop view
        }
    };

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    return (
        <header className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full md:w-auto flex items-center justify-center bg-background md:bg-transparent md:pb-5 z-50">
            <div className="bg-background w-full md:w-auto dark:bg-background-dark border-t-border border-t-[1px] md:border-[1px] border-border md:rounded-3xl flex items-center gap-5 md:shadow-lg py-1 px-4">
                <div className="flex items-center justify-between w-full md:justify-center gap-4">
                    {MenuIcons.map((item, index) => (
                        <a href={item.link} key={index} className="relative flex flex-col items-center group">
                            <button
                                type="button"
                                className="flex items-center justify-center w-10 h-12 hover:text-primary duration-75"
                            >
                                {item.icon}
                            </button>
                            <span className="absolute z-10 bottom-full mb-1 text-xs text-center bg-background dark:bg-background-dark rounded px-2 py-1 shadow-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                                {t(item.title)}
                            </span>
                        </a>
                    ))}
                    <button
                        type='button'
                        className="flex md:hidden items-center justify-center w-10 h-12 hover:text-primary duration-75"
                        onClick={toggleMenu}
                    >
                        <MenuOutlinedIcon className="!w-[24px] !h-[24px] duration-75" />
                    </button>
                </div>
                <div className="h-10 bg-primary dark:bg-white md:block hidden w-[1px]"></div>
                {(isMobile && showMenu || !isMobile) && (
                    <div className="flex items-stretch md:items-center w-full md:w-auto md:p-0 p-2.5 gap-4 absolute start-0 bottom-full bg-background dark:bg-background-dark md:bg-transparent md:relative">
                        <div className="relative flex flex-col items-center md:w-auto w-full bg-primary md:bg-transparent md:rounded-none rounded-3xl group">
                            <button
                                type="button"
                                className="flex items-center justify-center text-lg w-full md:w-10 h-12 text-white md:text-black md:dark:text-white md:group-hover:text-primary duration-75"
                                onClick={handleLanguageChange}
                            >
                                {selectedLanguage === 'English' ? 'EN' : 'AR'}
                            </button>
                            <span className="absolute z-10 bottom-full mb-1 text-xs text-center bg-background dark:bg-background-dark rounded px-2 py-1 shadow-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                                {t(selectedLanguage === 'English' ? 'Switch to Arabic' : 'Switch to English')}
                            </span>
                        </div>
                        <div className="relative flex flex-col items-center md:w-auto w-full bg-primary md:bg-transparent md:rounded-none rounded-3xl group">
                            <button
                                type="button"
                                className="flex items-center justify-center text-lg w-full md:w-10 h-12 duration-75 group"
                                onClick={toggleTheme}
                            >
                                {theme === 'light' ? (
                                    <LightModeOutlinedIcon className="!w-[24px] !h-[24px] text-white md:text-black md:dark:text-white md:group-hover:text-primary duration-75" />
                                ) : (
                                    <DarkModeOutlinedIcon className="!w-[24px] !h-[24px] text-white md:text-black md:dark:text-white md:group-hover:text-primary duration-75" />
                                )}
                            </button>
                            <span className="absolute z-10 bottom-full mb-1 text-xs text-center bg-background dark:bg-background-dark rounded px-2 py-1 shadow-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                                {t(theme === 'light' ? 'Dark Mode' : 'Light Mode')}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;

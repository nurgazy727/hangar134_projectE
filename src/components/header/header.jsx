import './header.css'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import call from '../../assets/phonecall.svg'
import telegram from '../../assets/telegram.svg'
import watsapp from '../../assets/watsapp.svg'
import vk from '../../assets/vk.svg'
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react'
import { MdCancel } from "react-icons/md";

function Header() {

    const [modal, setModal] = useState(false)

    return (
        <div className='header'>
            <NavLink to='/' className='link'><img className='mobileImg' src={logo} alt="" /></NavLink>
            <div className='linkbox'>
                <NavLink to='/' className='link'>Главная</NavLink>
                <NavLink className='link'>Услуги</NavLink>
                <NavLink className='link'>Объекты</NavLink>
                <NavLink className='link'>О нас</NavLink>
                <NavLink className='link'>Контакты</NavLink>
            </div>
            <div className='linkbox2'>
                <NavLink className='link'><img src={call} alt="" /></NavLink>
                <NavLink className='link'><img src={telegram} alt="" /></NavLink>
                <NavLink className='link'><img src={watsapp} alt="" /></NavLink>
                <NavLink className='link'><img src={vk} alt="" /></NavLink>
            </div>

            <div className='mobile'>
                <NavLink className='link'><img src={call} alt="" /></NavLink>
                <GiHamburgerMenu onClick={() => setModal(true)} size={37} color='#2F90FF' />
                {
                    modal && (
                        <div className='modal'>
                            <div>
                                <NavLink className='link color'>Главная</NavLink>
                                <NavLink className='link color'>Услуги</NavLink>
                                <NavLink className='link color'>Объекты</NavLink>
                                <NavLink className='link color'>О нас</NavLink>
                                <NavLink className='link color'>Контакты</NavLink>
                            </div>
                            <div>
                                <NavLink className='link'><img src={telegram} alt="" /></NavLink>
                                <NavLink className='link'><img src={watsapp} alt="" /></NavLink>
                                <NavLink className='link'><img src={vk} alt="" /></NavLink>
                            </div>
                            <MdCancel className='cancel' onClick={() => setModal(false)} size={35} />
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Header;
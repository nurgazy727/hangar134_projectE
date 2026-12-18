import './footer.css'
import logo from '../../assets/logo.svg'
import { NavLink } from 'react-router-dom'
import telegram from '../../assets/telegram.svg'
import vk from '../../assets/vk.svg'
import call2 from '../../assets/call2.svg'

function Footer() {
    return(
        <div className='footer'>
            <img src={logo} alt="" />
            <div className='footerflex'>
                <div className='dnone'>
                    <NavLink className='link dnone'><img src={telegram} alt="" /></NavLink>
                    <NavLink className='link dnone'><img src={vk} alt="" /></NavLink>
                </div>
                <NavLink className='link red'><img src={call2} alt="" /><p>8 (937) 544 54-44</p></NavLink>
                <button className='footerbtn'>Заказать звонок</button>
            </div>
        </div>
    )
}

export default Footer;
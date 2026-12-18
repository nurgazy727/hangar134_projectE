import './homepage.css'
import medal from '../../assets/medal.png'
import convayer from '../../assets/convayer.png'
import coin from '../../assets/rubl.png'
import hollowRuble from '../../assets/Ruble.png'
import hollowTimer from '../../assets/timer.png'
import hollowMedal from '../../assets/hollowmedal.png'
import o_img from '../../assets/o.svg'
import note from '../../assets/notebook.png'
import kit from '../../assets/autokit.svg'
import message from '../../assets/message.svg'
import rate from '../../assets/rate.svg'
import s6img from '../../assets/s6img.png'
import Header from '../../components/header/header'
function HomePage() {


    return (
        <div className='homepage'>
            <div className='home-main'>
                <div className='page'>
                    <Header />
                    <div className='title'>
                        <h1>ВОЛГОГРАДСКИЕ <br /> АНГАРЫ</h1>
                        <p>Строительство бескаркасных ангаров под ключ <br />
                            для сельского хозяйства, техники и производства</p>
                        <button className='hangarbtn'>ПОДОБРАТЬ АНГАР</button>
                    </div>
                    <div className='blocks'>
                        <div className='what'>
                            <img src={medal} alt="" />
                            <div>
                                <p>Опыт более 10 лет</p>
                            </div>
                        </div>
                        <div className='what'>
                            <img src={convayer} alt="" />
                            <div>
                                <p>Собственное оборудование</p>
                            </div>
                        </div>
                        <div className='what'>
                            <img src={coin} alt="" />
                            <div>
                                <p>Цены без посредников</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='section2 page'>
                <div className='title2'>
                    <h2>Компания «Волгоградские Ангары» — команда <br /> специалистов с опытом более 10 лет в строительстве <br /> бескаркасных ангаров.</h2>
                    <div className='flexmini'>
                        <div className='what2'><img src={hollowTimer} alt="" /><p>Работаем быстро</p></div>
                        <div className='what2'><img src={hollowMedal} alt="" /><p>Без посредников</p></div>
                        <div className='what2'><img src={hollowRuble} alt="" /><p>Выгодные цены</p></div>
                    </div>
                </div>

                <div className='info1'>
                    <div className='inf0'><h3>Более 10 лет опыта</h3> <p>Мы строим ангары более 10 лет, <br /> поэтому на вашем объекте <br /> работают не новички, а <br /> специалисты с реальной <br /> практикой и пониманием всех <br /> технологических нюансов.</p></div>
                    <div className='inf0'><h3>Производство по ГОСТ <br /> и СНиП</h3> <p>Каждый ангар проектируется и <br /> возводится строго по требованиям <br /> ГОСТ и СНиП, с соблюдением <br /> норм безопасности и технических <br /> регламентов.</p></div>
                    <div className='inf0'><h3>Просчет снеговых <br /> и ветровых нагрузок</h3> <p>Перед строительством мы <br /> выполняем точный расчет <br /> снеговых и ветровых нагрузок <br /> вашего региона, чтобы ангар <br /> служил десятилетиями.</p></div>
                    <div className='inf0'><h3>Прямые договоры <br /> с поставщиками</h3> <p>Мы работаем напрямую <br /> с поставщиками материалов <br /> без посредников, что позволяет <br /> удерживать стоимость <br /> строительства.</p></div>
                </div>
            </div>
            <div className='section3 page'>
                <div><h2>Строительство <br /> бескаркасных <br /> ангаров</h2></div>
                <div className='boxbutton'><p>Для хранения зерновых и <br /> масленичных культур</p> <button>ПОДРОБНЕЕ</button></div>
                <div className='boxbutton'><p>Для хранения овощной <br /> продукции</p> <button>ПОДРОБНЕЕ</button></div>
                <div className='boxbutton'><p>Для хранения <br /> строительных материалов</p> <button>ПОДРОБНЕЕ</button></div>
                <div className='boxbutton'><p>Для хранения техники</p> <button>ПОДРОБНЕЕ</button></div>
                <div className='boxbutton'><p>Для содержания КРС</p> <button>ПОДРОБНЕЕ</button></div>
            </div>

            <div className='section4 page'>
                <h2>Нагрузки и надежность <br /> конструкции</h2>
                <div className='block4'>
                    <div className='flex1'>
                        <div className='inf02'>
                            <div>
                                <img src={o_img} alt="" />
                                <h3>Расчет снеговых нагрузок</h3>
                            </div>
                            <p>
                                При проектировании ангара мы учитываем <br /> нормативную снеговую нагрузку вашего региона. <br /> Выполняем точные инженерные расчеты, чтобы <br /> конструкция выдерживала пиковые зимние осадки <br />
                                без деформаций и просадок. Это исключает риски <br /> аварийных ситуаций и продлевает срок службы <br /> объекта.
                            </p>
                        </div>

                        <div className='inf02'>
                            <div>
                                <img src={o_img} alt="" />
                                <h3>Расчет ветровых нагрузок</h3>
                            </div>
                            <p>
                                Мы анализируем ветровой район строительства <br />
                                и рассчитываем устойчивость конструкции к порывам <br />
                                и длительным нагрузкам. Геометрия ангара и толщина <br /> металла подбираются таким образом, чтобы <br /> обеспечить максимальную прочность и стабильность <br />
                                при эксплуатации.
                            </p>
                        </div>
                    </div>
                    <div className='flex2'>
                        <div className='inf02'>
                            <div>
                                <img src={o_img} alt="" />
                                <h3>Адаптация под регион <br /> строительства</h3>
                            </div>
                            <p>
                                Каждый объект проектируется индивидуально — <br />
                                с учетом климатических особенностей, типа грунта <br />
                                и условий эксплуатации. Это позволяет создать ангар, <br /> который будет эффективно работать как в южных, <br />
                                так и в северных регионах.
                            </p>
                        </div>

                        <div className='inf02'>
                            <div>
                                <img src={o_img} alt="" />
                                <h3>Долговечность конструкции</h3>
                            </div>
                            <p>
                                Использование качественного металла, соблюдение <br /> ГОСТ и СНиП, а также точные инженерные расчеты <br /> обеспечивают срок службы ангара на десятилетия. <br /> Конструкция сохраняет прочность, герметичность <br />
                                и эксплуатационные характеристики даже <br />
                                при интенсивном использовании.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='section5 '>
                    <h2>Как мы строим надежные <br /> бескаркасные ангары</h2>
                    <div className='blockflex'>
                        <div className='block6'>
                            <div className='none'>
                                <h2>1</h2>
                                <h3>
                                    Консультация
                                </h3>
                            </div>
                            <p>
                                Обсуждаем задачи, назначение ангара, <br />
                                объем хранения и регион строительства. <br />
                                Определяем оптимальные размеры,
                                тип <br /> основания и необходимость утепления или <br /> климатических систем.
                            </p>
                            <img className='rate' src={message} alt="" />
                        </div>
                        <div className='block6'>
                            <div className='none'>
                                <h2>2</h2>
                                <h3>
                                    Расчет и проектирование
                                </h3>
                            </div>
                            <p>
                                Выполняем инженерный расчет <br /> конструкции
                                с учетом снеговых и ветровых <br /> нагрузок вашего региона.
                                Подготавливаем <br /> проектную документацию и точную смету <br /> без скрытых расходов.
                            </p>
                        </div>
                        <div className='block6'>
                            <div className='none'>
                                <img src={note} alt="" />
                                <h3>
                                    Заключение договора
                                </h3>
                            </div>
                            <p>
                                Фиксируем стоимость, сроки и<br /> гарантийные обязательства.
                                Прописываем<br /> все этапы работ и ответственность сторон,<br />
                                чтобы вы были юридически защищены.
                            </p>
                        </div>
                        <div className='block6'>
                            <div className='none'>
                                <h2>4</h2>
                                <h3>
                                    Производство на объекте.
                                </h3>
                            </div>
                            <p>
                                Доставляем на площадку собственное<br /> мобильное оборудование
                                и изготавливаем<br /> арочные конструкции непосредственно на<br /> объекте.
                                Производственный процесс<br /> выполняется с соблюдением требований<br /> ГОСТ и СНиП.
                                Контроль качества<br /> осуществляется на каждом этапе<br /> изготовления.
                            </p>
                        </div>
                        <div className='block6'>
                            <div className='none'>
                                <img src={kit} alt="" />
                                <h3>
                                    Монтаж
                                </h3>
                            </div>
                            <p>
                                После изготовления выполняем<br /> профессиональный монтаж конструкций. <br />
                                Подготавливаем основание, соблюдаем<br /> все технические нормы и требования<br /> безопасности,
                                обеспечиваем точную<br /> установку и надежность конструкции.
                            </p>
                        </div>
                        <div className='block6'>
                            <div className='none'>
                                <h2>6</h2>
                                <h3>
                                    Сдача объекта
                                </h3>
                            </div>
                            <p>
                                Проверяем качество выполненных работ,<br /> передаем объект заказчику<br />
                                и предоставляем гарантийные<br /> обязательства. Ангар полностью готов<br />
                                к эксплуатации.
                            </p>
                            <img className='rate' src={rate} alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='section6 page'>
                <div className='box1'>
                    <h2>Ангар «под ключ» в 1 клик</h2>
                    <p>
                        Мы строим бескаркасные ангары «под ключ»: грамотный расчет конструкции<br />
                        с учетом снеговых и ветровых нагрузок, производство металлоконструкций, доставка,<br />
                        подготовка основания, монтаж, устройство полов, утепление ППУ и ввод объекта<br />
                        в эксплуатацию. <br />
                        <br />
                        Берем на себя все технические и организационные вопросы, чтобы вы получили<br /> надежный ангар, полностью готовый к эксплуатации.
                    </p>
                    <div className='ttf'>
                        <div className='tt'>любого размера</div>
                        <div className='tt'>для любых задач хранения</div>
                        <div className='tt'>для сезонной и круглогодичной эксплуатации</div>
                        <div className='tt'>для сельхозпродукции и техники</div>
                        <div className='tt'>для бизнеса и фермерских хозяйств</div>
                    </div>
                    <button className='hangarbtnn'>РАССЧИТАТЬ СТОИМОСТЬ АНГАРА</button>
                </div>
                <img className='box2' src={s6img} alt="" />
            </div>
        </div>
    )
}

export default HomePage;
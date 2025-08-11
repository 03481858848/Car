import React from 'react';
import Slider from 'react-slick';
import { Container } from 'reactstrap';
import { Link } from 'react-router-dom';
import '../../styles/hero-slider.css';

const HeroSlider = () => {
    const settings = {
        fade: true,
        speed: 2000,
        autoplaySpeed: 3000,
        infinite: true,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnHover:false,
    };

    return (
        <Slider {...settings} className='hero__slider'>
            {[...Array(3)].map((_, index) => (
                <div className={`slider__item slider__item-0${index + 1} mt0`} key={index}>
                    <Container>
                        <div className="slider__content">
                            <h6 className="text-light mb-3">
                            100% Trusted Car rental platform in the united states
                            </h6>
                            <h1 className='text-light mb-4'>FAST AND EASY WAY <br />

                            TO RENT A CAR</h1>
                            <p>Our Car Rental online booking system designed to 
meet the specific needs of car renta business <br />
owners .This easy to use car renta software will let 
you manage</p>
                            <Link to='/cars' className="btn reserve__btn mt-4">
                                Reserve Now
                            </Link>
                        </div>
                    </Container>
                </div>
            ))}
        </Slider>
    );
}

export default HeroSlider;

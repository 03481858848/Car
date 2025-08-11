import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import '../../styles/about-section.css';
import bmwImage from '../../assets/all-images/cars-img/bmw-offer.png'; 


const AboutSection = () => {
    return (
        <section>
            <Container>
                <Row>
                    <Col lg='6' md='6'>
                        <div className="about__section-content">
                            <h4 className='section__subtitle'>About Service</h4>
                            <h2 className='section__title'>Welcome to Our Car Rental Service</h2>
                            <h3><b>Car Hire</b></h3>
                            <p className='section__description'><b> We pride ourselves in always going <br/>
                            the extra mile for our customers.</b>
                            </p>
                            <h3><b>Car Sales</b></h3>
                            <p className='section__description'><b>  we sale the best luxury cars across the 
                            world at a competitive price. </b>
                           
                            </p>
                            <h3><b>Hire a driver</b></h3>
                            <p className='section__description'><b> you want to travel and fell 
confortable , our drivers are 
available. . </b>
                           
                            </p>
                            
                            
                        </div>
                    </Col>
                    <Col lg='6' md='6'>
                        <div className="about__img">
                            <img src={bmwImage} alt="About Us" className='w-100' />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default AboutSection;

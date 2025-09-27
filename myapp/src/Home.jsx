import { useState } from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import './Home.css';
import NavigationBar from './NavigationBar';
import { HeroSection } from './HeroSection';

function Home() {
  return (
    <>
       <NavigationBar></NavigationBar>
       <HeroSection></HeroSection>
       {/* <div className="home-page">
            <Container fluid className="welcome-container d-flex justify-content-center align-items-center">
                <h1>Welcome to MyHealthMatters</h1>
            </Container>
        </div> */}
    </>
  );
}

export default Home;

import { useState } from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import './Home.css';
import NavigationBar from './NavigationBar';
import { HeroSection } from './HeroSection';
import { Overview } from './Overview';


function Home() {
  return (
    <>
       <NavigationBar></NavigationBar>
       <HeroSection></HeroSection>
       <Overview></Overview>
    </>
  );
}

export default Home;

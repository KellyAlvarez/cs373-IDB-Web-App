import { useState } from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import './Home.css';
import GenericNavBar from './GenericNavBar';

function Home() {
  return (
    <>
       <GenericNavBar></GenericNavBar>
       <div className="home-page">
            <Container fluid className="welcome-container d-flex justify-content-center align-items-center">
                <h1>Welcome to MyHealthMatters</h1>
            </Container>
        </div>
    </>
  );
}

export default Home;

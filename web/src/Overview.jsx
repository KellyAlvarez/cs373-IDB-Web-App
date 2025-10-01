import { Container, Row, Col, Button, Badge, Carousel } from 'react-bootstrap';
import { Search, MapPin, Phone, ArrowRight } from "lucide-react";
import './Overview.css';
import { useNavigate } from "react-router-dom";

export function Overview() {

  const steps1 = [
    {
      icon: <Search className="h-4 w-4 text-white" />,
      title: "Click on Health Services",
      description: "Find health services on the navigation bar.",
      color: "bg-primary"
    },
    {
      icon: <MapPin className="h-4 w-4 text-white" />,
      title: "View Health Services",
      description: "Explore available community health programs and services tailored to different needs.",
      color: "bg-success"
    },
    {
      icon: <Phone className="h-4 w-4 text-white" />,
      title: "Sort By",
      description: "Filter by service type, eligibility, cost, or delivery mode (in-person, telehealth, mobile).",
      color: "bg-info"
    }
  ];

  const steps2 = [
    {
      icon: <Search className="h-4 w-4 text-white" />,
      title: "Click on Clinics",
      description: "Locate clinics on the navigation bar.",
      color: "bg-primary"
    },
    {
      icon: <MapPin className="h-4 w-4 text-white" />,
      title: "View Clinics",
      description: "Browse nearby clinics with their addresses, hours, and insurance information.",
      color: "bg-success"
    },
    {
      icon: <Phone className="h-4 w-4 text-white" />,
      title: "Sort By",
      description: "Sort or filter clinics by distance, delivery options, or insurances accepted.",
      color: "bg-info"
    }
  ];

  const steps3 = [
    {
      icon: <Search className="h-4 w-4 text-white" />,
      title: "Click on Pharmacies",
      description: "Locate pharmacies on the navigation bar.",
      color: "bg-primary"
    },
    {
      icon: <MapPin className="h-4 w-4 text-white" />,
      title: "View Pharmacies",
      description: "Browse nearby pharmacies with their addresses, hours, and insurance information.",
      color: "bg-success"
    },
    {
      icon: <Phone className="h-4 w-4 text-white" />,
      title: "Sort By",
      description: "Sort or filter pharmacies by distance, delivery options, or insurances accepted.",
      color: "bg-info"
    }
  ];

  const list_steps = [steps1,steps2,steps3]

  const titles = [ 
    "Health Services",
    "Clinics",
    "Pharmacies"
  ]

  const descriptions = [
    "Find nearby low-cost clinics offering primary care and specialist appointments.",
    "Discover community health programs and services tailored to your needs.",
    "Locate pharmacies that provide affordable prescriptions and convenient delivery options."
  ]

  const images =[
    "https://images.unsplash.com/photo-1623658045230-605cb00c80d6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  ]

  const route_link = [
    "/services",
    "/clinics",
    "/pharmacies"
  ]




  return (
    <Container id="overview" className="py-5 px-4">
        <Carousel>
            {list_steps.map((step, index) => (
                <Carousel.Item>
                    <ModelCard title={titles[index]} description={descriptions[index]} steps={step} img_src={images[index]} instanceBasePath={route_link[index]}></ModelCard>
                </Carousel.Item>
            ))}
        </Carousel>
    </Container>
  );
}


function ModelCard({title, description, steps, img_src, instanceBasePath}) {

    const navigate = useNavigate(); 

    function handleClick() {
        navigate(`${instanceBasePath}/`);
    };

    return (
        <section className="py-5 bg-light">
        <Container>
            <Row className="align-items-center g-5">
            {/* Text Content */}
            <Col lg={6}>
                <h2 className="mb-4">{title}</h2>
                <p className="lead mb-4">
                {description}
                </p>

                {/* Steps */}
                {steps.map((step, index) => (
                    <div key={index} className="d-flex align-items-start mb-5">
                        <div className={`${step.color} rounded-circle d-flex align-items-center justify-content-center flex-shrink-0`} style={{ width: '50px', height: '50px' }}>
                        {step.icon}
                        </div>
                        <div className="ms-3 text-start flex-grow-1">
                        <h5>{index + 1}. {step.title}</h5>
                        <p className="mb-0">{step.description}</p>
                        </div>
                    </div>
                ))}

                {/* Button */}
                <div className="mt-4">
                    <Button onClick={handleClick} size="lg">
                        Start Your Search <ArrowRight className="ms-2" />
                    </Button>
                </div>
            </Col>

            {/* Image */}
            <Col lg={6}>
                <img
                src={img_src}
                alt="Diverse healthcare community"
                className="img-fluid rounded shadow"
                />
            </Col>
            </Row>
        </Container>
    </section>
  );

}

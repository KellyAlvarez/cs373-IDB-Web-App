import { Container, Row, Col, Button, Badge, Carousel } from 'react-bootstrap';
import { Search, MapPin, Phone, ArrowRight } from "lucide-react";
import './Overview.css';

export function Overview() {
  const steps1 = [
    {
      icon: <Search className="h-4 w-4 text-white" />,
      title: "Click on Health Services on the dashboard",
      description: "On the dashboard",
      color: "bg-primary"
    },
    {
      icon: <MapPin className="h-4 w-4 text-white" />,
      title: "View Services",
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
      description: "on the dashboard.",
      color: "bg-primary"
    },
    {
      icon: <MapPin className="h-4 w-4 text-white" />,
      title: "View Clinics",
      description: "Browse the list of nearby low-cost clinics with key details (hours, location, faculty, and accepted insurances).",
      color: "bg-success"
    },
    {
      icon: <Phone className="h-4 w-4 text-white" />,
      title: "Sort By",
      description: "Filter or sort clinics by distance, hours, or specialties to find the best match.",
      color: "bg-info"
    }
  ];

  const steps3 = [
    {
      icon: <Search className="h-4 w-4 text-white" />,
      title: "Click on Pharmacies",
      description: "on the dashboard.",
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
    "Pharmacies",
    "Clinics"
  ]

  const descriptions = [
    "Find nearby low-cost clinics offering primary care and specialist appointments.",
    "Discover community health programs and services tailored to your needs.",
    "Locate pharmacies that provide affordable prescriptions and convenient delivery options."
  ]




  return (
    <Container id="overview" className="py-5 px-4">
        <Carousel>
            {list_steps.map((step, index) => (
                <Carousel.Item>
                    <ModelCard title={titles[index]} description={descriptions[index]} steps={step}></ModelCard>
                </Carousel.Item>
            ))}
        </Carousel>
    </Container>
  );
}


function ModelCard({title, description, steps}) {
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
                    <Button size="lg">
                        Start Your Search <ArrowRight className="ms-2" />
                    </Button>
                </div>
            </Col>

            {/* Image */}
            <Col lg={6}>
                <img
                src="https://images.unsplash.com/photo-1530043123514-c01b94ef483b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwaGVhbHRoY2FyZSUyMGNvbW11bml0eSUyMHN1cHBvcnR8ZW58MXx8fHwxNzU4OTgzMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Diverse healthcare community"
                className="img-fluid rounded shadow"
                />
            </Col>
            </Row>
        </Container>
    </section>
  );

}

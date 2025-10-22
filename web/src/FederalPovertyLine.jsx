import { Container, Row, Col, Button, Badge, Form } from 'react-bootstrap';
import { useState } from 'react'; 
import "./FederalPovertyLine.css"

function FederalPovertyLine() {

    const [showResult, setResult] = useState(false) 
    const [numFamilyMembers, setFamilyMembers] = useState(0)
    const [income, setIncome] = useState(0)
    const [value, setValue] = useState(false)



    const handleSubmit = (e) => {

        e.preventDefault();
        const incomes = [15650, 21150, 26650, 32150, 37650, 43150, 48650, 54150]

        var selectedIncome = 0 

        if(numFamilyMembers <= 7) {
            selectedIncome = incomes[numFamilyMembers]
        } else {
            selectedIncome = incomes[7] + (numFamilyMembers - 7) * 5,500 
        }

        if(income <= selectedIncome) {
            setValue(true) 
        } else {
            setValue(false) 
        }
        setResult(true)
    };

    return (
        <section id="fdl" className="federal-section">

            <h1 className="display-4 fw-bold mb-4">
                See if you are on the Federal Poverty Line!
            </h1>



        { !showResult && <div>
            <Form
      onSubmit={handleSubmit}
      className="p-4 rounded-4 shadow-lg bg-light mx-auto"
      style={{
        maxWidth: "450px",
        border: "2px solid #007bff",
        background: "linear-gradient(145deg, #f0f8ff, #e6f2ff)",
      }}
    >

      <h2
        className="text-center mb-4 fw-bold"
        style={{
          background: "linear-gradient(90deg, #007bff, #00c6ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontSize: "2.5rem",
          textShadow: "2px 2px 5px rgba(0,0,0,0.2)",
        }}
      >
        Family Info Form 
      </h2>

      <Form.Group className="mb-3" controlId="formBasicFamily">
        <Form.Label className="fw-semibold text-dark">
          Family Members
        </Form.Label>
        <Form.Control
          type="number"
          placeholder="Enter # of Family Members"
          value={numFamilyMembers}
          onChange={(e) => setFamilyMembers(e.target.value)}
          className="shadow-sm"
        />
        <Form.Text className="text-muted">
          Enter your # of Family Members
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-4" controlId="formBasicIncome">
        <Form.Label className="fw-semibold text-dark">Income</Form.Label>
        <Form.Control
          type="number"
          placeholder="Enter your Income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="shadow-sm"
        />
      </Form.Group>

      <Button
        variant="primary"
        type="submit"
        className="w-100 fw-bold"
        style={{
          fontSize: "1.2rem",
          padding: "10px",
          borderRadius: "50px",
          background: "linear-gradient(90deg, #007bff, #00c6ff)",
          border: "none",
          boxShadow: "0 5px 15px rgba(0,123,255,0.4)",
        }}
      >
        Submit 💥
      </Button>
    </Form>
    </div>
    }


     {showResult && <div
      className={`d-flex align-items-center justify-content-center fw-bold text-white`}
      style={{
        width: "300px",
        height: "150px",
        fontSize: "2rem",
        borderRadius: "20px",
        textAlign: "center",
        margin: "20px auto",
        background: value
          ? "linear-gradient(135deg, #28a745, #85e085)" // green YES
          : "linear-gradient(135deg, #dc3545, #ff7f7f)", // red NO
        boxShadow: value
          ? "0 0 20px 5px rgba(40,167,69,0.6), 0 0 40px 10px rgba(40,167,69,0.3)"
          : "0 0 20px 5px rgba(220,53,69,0.6), 0 0 40px 10px rgba(220,53,69,0.3)",
        transition: "all 0.5s ease-in-out",
      }}
    >
      {value ? "YES ✅" : "NO ❌"}
    </div>}


        </section>
    );
}

export default FederalPovertyLine;

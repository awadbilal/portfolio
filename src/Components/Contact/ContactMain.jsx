import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Socials from "./Socials";
import "./style.css";

function ContactMain() {
  const { t } = useTranslation();

  return (
    <Container className="contactPage">
      <Row className="mt-5 mb-4">
        <h1 data-aos="fade-right" data-aos-delay="50">
          {t("contact.header")}
        </h1>
      </Row>
      <Row>
        <h2 data-aos="fade-up" className="header">
          {t("contact.name")}
        </h2>
      </Row>
      {/* One centered column: the contact list sits under the name above */}
      <Row className="justify-content-center pb-4" data-aos="fade-up">
        <Col xs={12} md="auto">
          <Socials />
        </Col>
      </Row>
    </Container>
  );
}

export default ContactMain;

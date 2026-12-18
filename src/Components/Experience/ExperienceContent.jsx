import React from "react";
import { Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import ExperienceCard from "./ExperienceCard";
import Data from "./experienceList";

function ExperienceContent() {
  const { t } = useTranslation();

  return (
    <Container className="experiencePage">
      <Row className="mt-5 mb-4">
        <h1 data-aos="fade-right">{t("experience.header")}</h1>
      </Row>
      {Data.map((item) => (
        <ExperienceCard info={item} key={`${item.company}-${item.dates}`} />
      ))}
    </Container>
  );
}

export default ExperienceContent;

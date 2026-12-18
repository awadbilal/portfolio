import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { BsArrowReturnRight } from "react-icons/bs";
import { useTranslation } from "react-i18next";
import "./style.css";

// Long lists show this many bullet points before "Show all".
const VISIBLE_POINTS = 6;
// Lists up to this length are always shown in full (hiding 1 or 2 points is not worth a click).
const FOLD_AFTER = VISIBLE_POINTS + 2;

// "**text**" in the data becomes bold.
const withBold = (text) =>
  text
    .split("**")
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

function ExperienceCard({ info }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const canExpand = info.points.length > FOLD_AFTER;
  const points =
    canExpand && !expanded ? info.points.slice(0, VISIBLE_POINTS) : info.points;

  return (
    <Row className="row-eq-height experienceCard" data-aos="fade-up">
      <Col xs={12} sm={12} md={3} lg={2} className="mb-3 mb-md-0">
        <a
          href={info.link}
          target="_blank"
          rel="noreferrer"
          className={"logoTile" + (info.logoDark ? " dark" : "")}
        >
          <img src={info.logo} alt={`${info.company} logo`} loading="lazy" />
        </a>
      </Col>
      <Col xs={12} sm={12} md={9} lg={10}>
        <h3 className="role">{info.role}</h3>
        <h6 className="pt-1 pb-2">
          <span className="date">{info.dates}</span>
          <span className="company">
            {info.company}, {info.location}
          </span>
        </h6>
        {info.intro && <p className="mb-2">{info.intro}</p>}
        <ul className="points">
          {points.map((point, i) => (
            <li key={i}>
              <BsArrowReturnRight size="1rem" className="bullet" />
              <span>{withBold(point)}</span>
            </li>
          ))}
        </ul>
        {canExpand && (
          <button
            type="button"
            className="toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded
              ? t("experience.less")
              : t("experience.more", { count: info.points.length })}
          </button>
        )}
      </Col>
      <div className="cardEndLine mt-4 mb-4"></div>
    </Row>
  );
}

export default ExperienceCard;

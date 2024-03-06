import React from "react";
import { Row } from "react-bootstrap";
import CardLink from "./CardLink";
import { Pages } from "../data/enum";
import RedirectForm from "../../../shared/moleculs/RedirectForm/RedirectForm";
import Card from "./Card";
import CardTitle from "./CardTitle";
import { RedirectButton } from "../styled";

const GridRow = ({ row }) => (
  <div className="d-flex justify-content-center">
    <Row className="w-auto d-flex justify-content-start gap-2">
      {row.map(({ title, url, next }, index) =>
        [Pages.TESTING_SYSTEM, Pages.APPLICATIONS].includes(title) ? (
          <Card key={index}>
            <RedirectForm
              redirectURL={url}
              title={title}
              next={next}
              Button={<RedirectButton className="text-white">{title}</RedirectButton>}
            />
          </Card>
        ) : (
          <CardLink key={index} url={url}>
            <Card>
              <CardTitle title={title} />
            </Card>
          </CardLink>
        )
      )}
    </Row>
  </div>
);

export default GridRow;

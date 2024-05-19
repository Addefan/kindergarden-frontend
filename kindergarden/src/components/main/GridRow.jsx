import { Row } from "react-bootstrap";
import { Pages } from "@/components/main/data/enum.js";
import { RedirectButton } from "@/components/main/styled.js";
import RedirectForm from "@/components/shared/redirect_form/RedirectForm.jsx";
import CardTitle from "@/components/main/CardTitle.jsx";
import CardLink from "@/components/main/CardLink.jsx";
import Card from "@/components/main/Card.jsx";

const GridRow = ({ row }) => (
  <div className="d-flex justify-content-center">
    <Row className="w-auto d-flex justify-content-start gap-2">
      {row.map(({ title, url, next }, index) =>
        [Pages.TESTING_SYSTEM, Pages.APPLICATIONS].includes(title) ?
          <Card key={index}>
            <RedirectForm
              redirectURL={url}
              title={title}
              next={next}
              Button={<RedirectButton className="text-white fw-normal">{title}</RedirectButton>}
            />
          </Card> :
          <Card key={index}>
            <CardLink url={url}>
              <CardTitle title={title} />
            </CardLink>
          </Card>
      )}
    </Row>
  </div>
);
export default GridRow;
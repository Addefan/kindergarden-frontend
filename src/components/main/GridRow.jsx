import { Pages } from "@/components/main/data/enum.js";
import { RedirectButton } from "@/components/main/styled.js";
import RedirectForm from "@/components/shared/redirect_form/RedirectForm.jsx";
import CardLink from "@/components/main/CardLink.jsx";
import Card from "@/components/main/Card.jsx";

const GridRow = ({ row }) => (
  <div className="d-flex justify-content-center">
    <div className="w-auto d-flex justify-content-start gap-2">
      {row.map(({ title, url, next }, index) =>
        [Pages.TESTING_SYSTEM, Pages.APPLICATIONS].includes(title) ?
          <Card key={index}>
            <RedirectForm
              redirectURL={url}
              title={title}
              next={next}
              Button={<RedirectButton className="text-white fw-normal">{title}</RedirectButton>}
              className="w-100 h-100 d-flex align-content-center justify-content-center"
            />
          </Card> :
          <Card key={index}>
            <CardLink url={url} className="my-auto text-center h5">
              {title}
            </CardLink>
          </Card>
      )}
    </div>
  </div>
);
export default GridRow;
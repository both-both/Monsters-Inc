import { Link } from "react-router-dom";
import { ContentWrapper } from "../../components/layout/ContentWrapper/ContentWrapper";

export const NotFoundPage = () => {
  return (
    <ContentWrapper
      title="Siden findes ikke"
      description="Siden blev ikke fundet"
      heading="Siden findes ikke"
      noIndex
    >
      <Link to="/">Gå til forsiden</Link>
    </ContentWrapper>
  );
};

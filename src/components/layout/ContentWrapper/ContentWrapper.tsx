import { ContentWrapperStyled } from "./ContentWrapper.styled";
import type { ContentWrapperProps } from "./ContentWrapper.types";

const SITE_NAME = "Mit projekt";

export const ContentWrapper = ({
  title,
  description,
  heading,
  noIndex = false,
  children,
}: ContentWrapperProps) => {
  return (
    <>
      <title>{`${title} | ${SITE_NAME}`}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex" />}

      <ContentWrapperStyled>
        {heading && <h1>{heading}</h1>}
        {children}
      </ContentWrapperStyled>
    </>
  );
};

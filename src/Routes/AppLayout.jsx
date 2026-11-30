import { Outlet } from "react-router";
import styled from "styled-components";
import Sidebar from "../ui/Sidebar";
import Header from "../ui/Header";

/* import GlobalStyle from "../Styles/GlobalStyles";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

      <GlobalStyle />
      <StyledApp>
        <Row>
          <Row type="horizontal">
            <Heading as="h1">The wild oasis</Heading>
            <div>
              <Heading as="h2">Check In and Out</Heading>
              <Button onClick={() => alert("Checked In!")}>Check In</Button>
              <Button
                variation="secondary"
                size="small"
                onClick={() => alert("Checked Out!")}
              >
                Check Out
              </Button>
            </div>
          </Row>
          <Row>
            <Heading as="h3">Form</Heading>
            <form>
              <Input type="number" placeholder="Num of guests" />
              <Input type="number" placeholder="Num of cabins" />
            </form>
          </Row>
        </Row>
        <Outlet />
      </StyledApp>

      const StyledApp = styled.div`
      padding: 0.2rem;
      `;
      */

const StyledAppLayout = styled.div`
  display: grid;
  height: 100dvh;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: scroll;
`;

const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const AppLayout = () => {
  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />
      <Main>
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
};

export default AppLayout;

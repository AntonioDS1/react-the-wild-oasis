import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "../features/authentication/UserAvatar";

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);

  display: flex;
  gap: 2.4rem;
  align-items: center;
  justify-content: end;
`;

const Header = () => {
  return (
    <StyledHeader>
      <UserAvatar />
      <HeaderMenu />
    </StyledHeader>
  );
};

export default Header;

/*

  SUPABASE:

    Servizio che permette agli sviluppatori di costruire un database back-end con Postgres, con API.

    Niente sviluppo back-end, Supabase se ne occupa, ed è fatto per sviluppare velocemente un database per il front-end.

    Include autenticazione utente e file storage.

*/

import { Outlet, useNavigate } from "react-router";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import styled from "styled-components";
import { useEffect } from "react";
import { useLogout } from "../features/authentication/useLogout";
import { INACTIVITY_LIMIT } from "../utils/config";

const FullPage = styled.div`
  height: 100vh;
  height: 100dvh;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ProtectedRoute = () => {
  const { isGettingUser, error, isError, isAuthenticated } = useUser();
  const navigate = useNavigate();
  const { mutateLogout, isLoggingOut } = useLogout();

  useEffect(() => {
    if (!isAuthenticated && !isGettingUser) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, isGettingUser, navigate]);

  // Logout automatico dopo 15 minuti di inattività
  useEffect(() => {
    if (!isAuthenticated) return;

    let inactivityTimer;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);

      inactivityTimer = setTimeout(mutateLogout, INACTIVITY_LIMIT);
    };

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(inactivityTimer);

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [isAuthenticated, navigate, mutateLogout]);

  if (isGettingUser || isLoggingOut)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  if (isError) return <p>{error.message}</p>;

  if (!isAuthenticated) return null;

  return <Outlet />;
};

export default ProtectedRoute;

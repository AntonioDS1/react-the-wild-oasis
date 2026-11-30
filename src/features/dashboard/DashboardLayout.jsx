import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "../../ui/Spinner";
import { useRecentStays } from "./useRecentStays";
import Stats from "./Stats";
import { useCabins } from "../cabins/useCabins";
import DurationChart from "./DurationChart";
import TodayActivity from "../check-in-out/TodayActivity";
import SalesChart from "./SalesChart";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 43rem auto;
  gap: 2.4rem;
  row-gap: 4.8rem;
`;

const DashboardLayout = () => {
  const {
    data: RecentBookings,
    errorRecentBookings,
    isErrorRecentBookings,
    isPending: isLoadingRecentBookings,
    numDays,
  } = useRecentBookings();
  const {
    confirmedStays: RecentStays,
    errorRecentStays,
    isErrorRecentStays,
    isPending: isLoadingRecentStays,
  } = useRecentStays();

  const {
    isPending: isLoadingCabins,
    data: Cabins,
    isError: isErrorCabins,
    error: errorCabins,
  } = useCabins();

  if (isLoadingRecentBookings || isLoadingRecentStays || isLoadingCabins)
    return <Spinner />;

  if (isErrorRecentBookings || isErrorRecentStays || isErrorCabins)
    return (
      <p>
        {errorRecentBookings?.message ||
          errorRecentStays?.message ||
          errorCabins?.message}
      </p>
    );

  const numCabins = Cabins.length;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={RecentBookings}
        confirmedStays={RecentStays}
        numDays={numDays}
        numCabins={numCabins}
      />
      <TodayActivity />
      <DurationChart confirmedStays={RecentStays} />
      <SalesChart bookings={RecentBookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
};

export default DashboardLayout;

import styled from "styled-components";
import Tag from "../../ui/Tag";
import { Flag } from "../../ui/Flag";
import Button from "../../ui/Button";
import { NavLink } from "react-router";

const StyledTodayItem = styled.li`
  display: grid;
  grid-template-columns: 9rem 2rem 1fr 7rem 10rem;
  gap: 1.2rem;
  align-items: center;

  font-size: 1.4rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  &:first-child {
    border-top: 1px solid var(--color-grey-100);
  }
`;

const Guest = styled.div`
  font-weight: 500;
`;

const TodayItem = ({ activity }) => {
  const { id, status, Guests, num_of_nights } = activity;
  const { country_flag, nationality, full_name } = Guests;

  return (
    <StyledTodayItem>
      {status === "unconfirmed" ? (
        <Tag type="green">Arriving</Tag>
      ) : (
        <Tag type="blue">Departing</Tag>
      )}
      <Flag src={country_flag} alt={`Flag of ${nationality}`} />
      <Guest>{full_name}</Guest>
      <div>{num_of_nights}</div>

      {status === "unconfirmed" ? (
        <Button
          size="small"
          variation="primary"
          as={NavLink}
          to={`/checkin/${id}`}
        >
          CHECK IN
        </Button>
      ) : (
        <Button
          size="small"
          variation="primary"
          as={NavLink}
          to={`/bookings/${id}`}
        >
          CHECK OUT
        </Button>
      )}
    </StyledTodayItem>
  );
};

export default TodayItem;

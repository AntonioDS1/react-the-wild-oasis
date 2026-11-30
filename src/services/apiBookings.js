import { PAGE_SIZE } from "../utils/config";
import { getToday } from "../utils/helpers";
import supabase from "./supabase";

export async function getBookings({ filter, sortBy, page }) {
  let query = supabase.from("Bookings").select(
    `id, created_at, start_date, end_date, num_of_nights, num_of_guests, total_price, status,
      Guests (
        full_name,
        email
      ),
      Cabins (
        name, id
      )
    `,
    { count: "exact" },
  ); // Tabelle associate tramite foreign keys

  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);

  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }
  return { data, count };
}
export async function getBooking(id) {
  const { data, error } = await supabase
    .from("Bookings")
    .select("*, Cabins(*), Guests(*)")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  return data;
}

// Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
export async function getBookingsAfterDate(date) {
  let query = supabase
    .from("Bookings")
    .select("created_at, total_price, extra_prices");

  if (date !== "all") {
    query = query
      .gte("created_at", date)
      .lte("created_at", getToday({ end: true }));
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  return data;
}

// Returns all STAYS that are were created after the given date
export async function getStaysAfterDate(date) {
  let query = supabase
    .from("Bookings")
    // .select('*')
    .select("*, Guests(full_name)");

  if (date !== "all") {
    query = query.gte("start_date", date).lte("start_date", getToday());
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }
  return data;
}

// Activity means that there is a check in or a check out today
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("Bookings")
    .select("*, Guests(full_name, nationality, country_flag)")
    .or(
      `and(status.eq.unconfirmed,start_date.eq.${getToday()}),and(status.eq.checked-in,end_date.eq.${getToday()})`,
    )
    .order("created_at");

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  return data;
}

export async function updateBooking(id, obj) {
  const { data, error } = await supabase.rpc("update_booking", {
    p_booking_id: id,
    p_booking: obj,
  });

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  return data;
}

export async function deleteBooking(id) {
  const { data, error } = await supabase.rpc("delete_booking", {
    p_booking_id: id,
  });

  if (error) throw new Error(error.message);

  return data;
}

export const createBooking = async (newBooking, guestData) => {
  const { data, error } = await supabase.rpc("create_booking", {
    p_booking: newBooking,
    p_guest: guestData,
  });

  if (error) throw new Error(error.message);

  return data;
};

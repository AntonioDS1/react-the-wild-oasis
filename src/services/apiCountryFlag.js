export const returnCountryFlag = async (country) => {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(country)}&format=jsonv2&addressdetails=1&limit=1`;

  const response = await fetch(url);
  const data = await response.json();

  return `https://flagcdn.com/${data[0].address.country_code}.svg`;
};

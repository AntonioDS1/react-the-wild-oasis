export const capitalise = (str) => {
  return str
    .replace(/-([a-z])/gi, (_, letter) => ` ${letter.toUpperCase()}`)
    .replace(/^./, (letter) => letter.toUpperCase());
};

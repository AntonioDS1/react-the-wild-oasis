import { useEffect, useRef } from "react";

const useOutsideClick = (openElement, handler, listenOnCapturing = false) => {
  const ref = useRef();

  useEffect(() => {
    if (!openElement) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler();
    };
    document.addEventListener("click", handleClick, listenOnCapturing);

    return () =>
      document.removeEventListener("click", handleClick, listenOnCapturing);
  }, [handler, openElement, listenOnCapturing]);

  return ref;
};

export default useOutsideClick;

import { useEffect } from "react";

export default function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

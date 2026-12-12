import { Input, InputGroup } from "@chakra-ui/react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { LuSearch, LuX } from "react-icons/lu";
interface Props { onSearch: (searchText: string, committed?: boolean) => void }
export default function SearchInput({ onSearch }: Props) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const update = useCallback((next: string) => { setValue(next); onSearch(next.trim()); }, [onSearch]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName ?? "";
      if (event.key === "Escape" && document.activeElement === inputRef.current) { update(""); inputRef.current?.blur(); }
      else if (event.key === "/" && !event.ctrlKey && !event.metaKey && !["INPUT", "TEXTAREA"].includes(tag)) { event.preventDefault(); inputRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [update]);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); onSearch(value.trim(), true); }
  return <form onSubmit={submit} role="search" aria-label="Search the GameBaz catalogue">
    <InputGroup startElement={<LuSearch />} endElement={value ? <button type="button" onClick={() => update("")} aria-label="Clear search" className="search-clear-button"><LuX size={15}/></button> : undefined}>
      <Input ref={inputRef} value={value} onChange={(event) => update(event.target.value)} aria-label="Search games by title, genre, platform or studio" borderRadius="xl" borderWidth="1px" borderColor="blue.300" boxShadow="0 0 0 1px rgba(59,130,246,.08)" placeholder="Search games, genres, studios…" variant="subtle"/>
    </InputGroup>
  </form>;
}

import { Input, InputGroup } from "@chakra-ui/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { LuSearch, LuX } from "react-icons/lu";
interface Props { onSearch: (searchText: string) => void }
export default function SearchInput({ onSearch }: Props) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && document.activeElement === inputRef.current) { update(""); inputRef.current?.blur(); } else if (event.key === "/" && !event.ctrlKey && !event.metaKey && !["INPUT","TEXTAREA"].includes((event.target as HTMLElement)?.tagName || "")) { event.preventDefault(); inputRef.current?.focus(); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);
  function update(next: string) { setValue(next); onSearch(next.trim()); }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); onSearch(value.trim()); }
  return <form onSubmit={submit} role="search">
    <InputGroup startElement={<LuSearch />} endElement={value ? <button type="button" onClick={() => update("")} aria-label="Clear search" className="search-clear-button"><LuX size={15}/></button> : undefined}>
      <Input ref={inputRef} value={value} onChange={(event) => update(event.target.value)} aria-label="Search games" borderRadius="xl" placeholder="Search games…" variant="subtle"/>
    </InputGroup>
  </form>;
}
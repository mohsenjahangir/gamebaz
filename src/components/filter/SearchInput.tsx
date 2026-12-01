import { Input, InputGroup } from "@chakra-ui/react";
import { useState, type FormEvent } from "react";
import { LuSearch } from "react-icons/lu";

interface Props { onSearch: (searchText: string) => void }

export default function SearchInput({ onSearch }: Props) {
  const [value, setValue] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value.trim());
  }
  return <form onSubmit={submit} role="search"><InputGroup startElement={<LuSearch />}>
    <Input value={value} onChange={(event) => setValue(event.target.value)} aria-label="Search games" borderRadius="xl" placeholder="Search games…" variant="subtle" />
  </InputGroup></form>;
}

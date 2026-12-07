import { useEffect, useState, type FormEvent } from "react";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { Box, Heading, HStack, Image, Text, Button, Input } from "@chakra-ui/react";
import logo from "@/assets/images/logo.png";
import ColorModeSwitch from "../common/ColorModeSwitch";
import SearchInput from "../filter/SearchInput";
let authClient: SupabaseClient | null = null;
function getAuthClient(){const url=import.meta.env.VITE_SUPABASE_URL as string|undefined,key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;if(!url||!key)return null;if(!authClient)authClient=createClient(url,key);return authClient;}
export default function Navbar({ onSearch }: { onSearch: (searchText: string) => void }) {
 const [showAuth,setShowAuth]=useState(false),[mode,setMode]=useState<"login"|"signup">("login"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[name,setName]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[user,setUser]=useState<User|null>(null);
 const supabase=getAuthClient();
 useEffect(()=>{if(!supabase)return;supabase.auth.getUser().then(({data})=>setUser(data.user));const {data}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>data.subscription.unsubscribe();},[supabase]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase)return;setBusy(true);setMessage("");const result=mode==="signup"?await supabase.auth.signUp({email,password,options:{data:{full_name:name}}}):await supabase.auth.signInWithPassword({email,password});setBusy(false);setMessage(result.error?result.error.message:mode==="signup"&&!result.data.session?"Check your inbox to confirm your email.":"You're signed in.");}
 async function signInWithProvider(provider:"google"|"github"){if(!supabase)return;setBusy(true);setMessage("");const {error}=await supabase.auth.signInWithOAuth({provider,options:{redirectTo:window.location.origin}});if(error){setBusy(false);setMessage(error.message);}}
 async function signOut(){if(supabase)await supabase.auth.signOut();setMessage("Signed out.");}
 return <>
 <HStack as="header" justify="space-between" gap={{ base: 3, md: 6 }} wrap="wrap">
  <HStack flexShrink={0} gap={2}><Image bg="white" borderRadius="lg" p={1} src={logo} boxSize={10} alt="GameBaz logo"/><Box><Heading fontSize="2xl" letterSpacing="tight">Game<Text as="span" color="blue.500">Baz</Text></Heading><Text color="fg.muted" fontSize="2xs" letterSpacing="widest">YOUR NEXT GAME STARTS HERE</Text></Box></HStack>
  <Box flex="1" minW={{ base: "100%", md: "260px" }} maxW={{ md: "520px" }} order={{ base: 3, md: 2 }}><SearchInput onSearch={onSearch}/></Box>
  <HStack order={{ base: 2, md: 3 }}><ColorModeSwitch/><Button size="sm" colorPalette="blue" onClick={()=>setShowAuth(true)}>{user?"Account":"Log in / Sign up"}</Button></HStack>
 </HStack>
 {showAuth&&<Box position="fixed" inset={0} zIndex={1500} bg="blackAlpha.700" display="grid" placeItems="center" p={4} onMouseDown={e=>{if(e.target===e.currentTarget)setShowAuth(false);}}>
  <Box bg="bg.panel" color="fg" borderRadius="2xl" p={{base:5,md:8}} w="full" maxW="430px" boxShadow="2xl">
   <HStack justify="space-between"><Heading size="lg">{user?"Your GameBaz account":mode==="login"?"Welcome back":"Create your account"}</Heading><Button size="xs" variant="ghost" onClick={()=>setShowAuth(false)}>✕</Button></HStack>
   {user?<><Text mt={4} color="fg.muted">{user.email}</Text><Button mt={5} w="full" onClick={signOut}>Sign out</Button></>:<>
    <HStack mt={5} mb={4}><Button flex="1" variant={mode==="login"?"solid":"outline"} onClick={()=>{setMode("login");setMessage("");}}>Log in</Button><Button flex="1" variant={mode==="signup"?"solid":"outline"} onClick={()=>{setMode("signup");setMessage("");}}>Sign up</Button></HStack>
    <form onSubmit={submit} style={{display:"grid",gap:12}}>
     {mode==="signup"&&<Input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/>}
     <Input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/>
     <Input type="password" placeholder="Password (8+ characters)" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required/>
     <Button type="submit" colorPalette="blue" disabled={busy||!supabase}>{busy?"Please wait…":mode==="login"?"Log in":"Create account"}</Button>
     <Text textAlign="center" color="fg.muted" fontSize="xs">OR CONTINUE WITH</Text>
     <HStack><Button type="button" flex="1" variant="outline" disabled={busy||!supabase} onClick={()=>signInWithProvider("google")}>Google</Button><Button type="button" flex="1" variant="outline" disabled={busy||!supabase} onClick={()=>signInWithProvider("github")}>GitHub</Button></HStack>
    </form></>}
   {message&&<Text mt={3} fontSize="sm" color="fg.muted" role="status">{message}</Text>}
   {!supabase&&<Text mt={3} fontSize="xs" color="orange.400">Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Vercel environment variables to activate accounts.</Text>}
  </Box>
 </Box>}
 </>;
}

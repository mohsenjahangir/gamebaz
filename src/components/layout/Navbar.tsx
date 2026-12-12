import { useEffect, useState, type FormEvent } from "react";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { Box, Heading, HStack, Image, Text, Button, Input } from "@chakra-ui/react";
import logo from "@/assets/images/logo.png";
import ColorModeSwitch from "../common/ColorModeSwitch";
import SearchInput from "../filter/SearchInput";

function GoogleIcon(){return <svg aria-hidden="true" viewBox="0 0 48 48" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.93c-.58 2.96-2.25 5.48-4.73 7.18l7.62 5.91c4.45-4.11 7.16-10.16 7.16-17.56Z"/><path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.42-4.84 2.26-8.28 2.26-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>}
function GitHubIcon(){return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>}
let authClient: SupabaseClient | null = null;
function getAuthClient(){const url=import.meta.env.VITE_SUPABASE_URL as string|undefined,key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;if(!url||!key)return null;if(!authClient)authClient=createClient(url,key);return authClient;}
export default function Navbar({ onSearch }: { onSearch: (searchText: string, committed?: boolean) => void }) {
 const [showAuth,setShowAuth]=useState(false),[mode,setMode]=useState<"login"|"signup">("login"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[name,setName]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[user,setUser]=useState<User|null>(null);
 const supabase=getAuthClient();
 const metadata=user?.user_metadata??{};
 const displayName=metadata.full_name||metadata.name||metadata.user_name||metadata.preferred_username||user?.email?.split("@")[0]||"Player";
 const avatarUrl=metadata.avatar_url||metadata.picture||metadata.avatar||"";
 const provider=(user?.app_metadata?.provider||"email").toString();
 const providerName=provider==="google"?"Google":provider==="github"?"GitHub":"Email and password";
 const initials=displayName.split(/\s+/).filter(Boolean).slice(0,2).map((part:string)=>part[0]).join("").toUpperCase()||"P";
 useEffect(()=>{if(!supabase)return;supabase.auth.getUser().then(({data})=>setUser(data.user));const {data}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>data.subscription.unsubscribe();},[supabase]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase)return;setBusy(true);setMessage("");const result=mode==="signup"?await supabase.auth.signUp({email,password,options:{data:{full_name:name}}}):await supabase.auth.signInWithPassword({email,password});setBusy(false);setMessage(result.error?result.error.message:mode==="signup"&&!result.data.session?"Check your inbox to confirm your email.":"You're signed in.");}
 async function signInWithProvider(provider:"google"|"github"){if(!supabase)return;setBusy(true);setMessage("");const {error}=await supabase.auth.signInWithOAuth({provider,options:{redirectTo:window.location.origin}});if(error){setBusy(false);setMessage(error.message);}}
 async function signOut(){if(supabase)await supabase.auth.signOut();setMessage("Signed out.");}
 return <>
 <HStack as="header" justify="space-between" gap={{ base: 3, md: 6 }} wrap="wrap">
  <HStack flexShrink={0} gap={2}><Image bg="white" borderRadius="lg" p={1} src={logo} boxSize={10} alt="GameBaz logo"/><Box><Heading fontSize="2xl" letterSpacing="tight">Game<Text as="span" color="blue.500">Baz</Text></Heading><Text color="fg.muted" fontSize="2xs" letterSpacing="widest">YOUR NEXT GAME STARTS HERE</Text></Box></HStack>
  <Box flex="1" minW={{ base: "100%", md: "260px" }} maxW={{ md: "520px" }} order={{ base: 3, md: 2 }}><SearchInput onSearch={onSearch}/></Box>
  <HStack order={{ base: 2, md: 3 }}><ColorModeSwitch/><Button size="sm" colorPalette="blue" onClick={()=>setShowAuth(true)}>{user?displayName:"Log in / Sign up"}</Button></HStack>
 </HStack>
 {showAuth&&<Box position="fixed" inset={0} zIndex={1500} bg="blackAlpha.700" display="grid" placeItems="center" p={4} onMouseDown={e=>{if(e.target===e.currentTarget)setShowAuth(false);}}>
  <Box bg="bg.panel" color="fg" borderRadius="2xl" p={{base:5,md:8}} w="full" maxW="430px" boxShadow="2xl">
   <HStack justify="space-between"><Heading size="lg">{user?"Your GameBaz account":mode==="login"?"Welcome back":"Create your account"}</Heading><Button size="xs" variant="ghost" onClick={()=>setShowAuth(false)}>✕</Button></HStack>
   {user?<><HStack mt={5} align="center" gap={4}>
       {avatarUrl?<Image src={avatarUrl} alt={displayName} boxSize="76px" borderRadius="full" objectFit="cover" border="3px solid" borderColor="blue.400"/>:<Box boxSize="76px" borderRadius="full" bg="blue.600" color="white" display="grid" placeItems="center" fontSize="2xl" fontWeight="bold">{initials}</Box>}
       <Box minW={0}><Heading size="md">{displayName}</Heading><Text color="fg.muted" fontSize="sm" wordBreak="break-word">{user.email}</Text><Text mt={1} fontSize="xs" color="fg.muted">Signed in with {providerName}</Text></Box>
      </HStack>
      <Box mt={5} p={4} borderRadius="xl" bg="bg.subtle"><Text fontWeight="semibold" fontSize="sm">Account overview</Text><Text mt={2} fontSize="sm" color="fg.muted">Name: {displayName}</Text><Text mt={1} fontSize="sm" color="fg.muted">Email: {user.email||"Not provided"}</Text><Text mt={1} fontSize="sm" color="fg.muted">Email verified: {user.email_confirmed_at?"Yes":"Not confirmed"}</Text><Text mt={1} fontSize="sm" color="fg.muted">Account provider: {providerName}</Text>{metadata.user_name&&<Text mt={1} fontSize="sm" color="fg.muted">GitHub username: @{metadata.user_name}</Text>}</Box>
      <Button mt={5} w="full" variant="outline" onClick={signOut}>Sign out</Button></>:<>
    <HStack mt={5} mb={4}><Button flex="1" variant={mode==="login"?"solid":"outline"} onClick={()=>{setMode("login");setMessage("");}}>Log in</Button><Button flex="1" variant={mode==="signup"?"solid":"outline"} onClick={()=>{setMode("signup");setMessage("");}}>Sign up</Button></HStack>
    <form onSubmit={submit} style={{display:"grid",gap:12}}>
     {mode==="signup"&&<Input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/>}
     <Input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/>
     <Input type="password" placeholder="Password (8+ characters)" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required/>
     <Button type="submit" colorPalette="blue" disabled={busy||!supabase}>{busy?"Please wait…":mode==="login"?"Log in":"Create account"}</Button>
     <Text textAlign="center" color="fg.muted" fontSize="xs">OR CONTINUE WITH</Text>
     <HStack><Button type="button" flex="1" variant="outline" disabled={busy||!supabase} onClick={()=>signInWithProvider("google")}><GoogleIcon/>Google</Button><Button type="button" flex="1" variant="outline" disabled={busy||!supabase} onClick={()=>signInWithProvider("github")}><GitHubIcon/>GitHub</Button></HStack>
    </form></>}
   {message&&<Text mt={3} fontSize="sm" color="fg.muted" role="status">{message}</Text>}
   {!supabase&&<Text mt={3} fontSize="xs" color="orange.400">Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Vercel environment variables to activate accounts.</Text>}
  </Box>
 </Box>}
 </>;
}

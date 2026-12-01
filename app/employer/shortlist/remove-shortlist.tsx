"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {BookmarkX} from "lucide-react";

import styles from "./shortlist.module.css";
export default function RemoveShortlist({employerId,applicationId}:{employerId:string;applicationId:string}){
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const router=useRouter();
 async function remove(){setBusy(true);setError("");try{const response=await fetch("/api/shortlist",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({application_id:applicationId})});const payload=await response.json().catch(()=>null) as {error?:string}|null;if(!response.ok) throw new Error(payload?.error||"Could not remove shortlist.");router.refresh();}catch(e){setError(e instanceof Error?e.message:"Could not remove shortlist.");}setBusy(false);}
 return <div className={styles.action}><button type="button" disabled={busy} onClick={()=>void remove()}><BookmarkX size={16}/>{busy?"Removing...":"Remove"}</button>{error&&<span role="alert">{error}</span>}</div>;
}

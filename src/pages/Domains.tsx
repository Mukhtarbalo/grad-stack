import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppFrame, DomainCard, domains } from "@/components/solv";
import { useSolv } from "@/App";
const Domains = () => { const navigate=useNavigate(); const {domain,setDomain}=useSolv(); return <AppFrame title="Choose a domain" action={<button className="icon-button" onClick={()=>navigate(-1)} aria-label="Back"><ArrowLeft size={18}/></button>}><section className="page-heading"><span className="eyebrow">A LITTLE CONTEXT GOES A LONG WAY</span><h1>What’s on your mind?</h1><p>Pick a starting point. SOLV can help with anything.</p></section><div className="domain-grid">{domains.map(item=><DomainCard key={item.name} item={item} selected={domain===item.name} onClick={()=>{setDomain(item.name);navigate("/chat");}}/>)}</div><button className="skip-link" onClick={()=>{setDomain("");navigate("/chat");}}>Skip — I’ll ask anything <ArrowLeft size={14}/></button></AppFrame>; };
export default Domains;

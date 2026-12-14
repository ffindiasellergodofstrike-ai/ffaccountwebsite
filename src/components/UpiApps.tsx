import {useState} from 'react';
import {Smartphone} from 'lucide-react';
import {appUpiLink,iosDevice,iosUpiApps} from '../utils/upi';
const logos=[{name:'Google Pay',file:'google-pay.svg'},{name:'PhonePe',file:'phonepe.svg'},{name:'Paytm',file:'paytm.svg'},{name:'Amazon Pay',file:'amazon-pay.svg'},{name:'Navi',file:'navi.svg'}];
export function UpiApps({uri}:{uri:string}){
 const ios=iosDevice(navigator.userAgent,navigator.platform,navigator.maxTouchPoints),[choose,setChoose]=useState(false);
 return <div className="upi-apps">
 {ios?<button type="button" className="store-button store-button-primary w-full" onClick={()=>setChoose(v=>!v)} aria-expanded={choose}><Smartphone size={18}/> Open UPI app</button>:<a className="store-button store-button-primary w-full" href={uri}><Smartphone size={18}/> Open UPI app</a>}
 {ios&&choose&&<div className="ios-upi-options">{iosUpiApps.map(app=><a key={app.label} href={appUpiLink(uri,app.prefix)??undefined}><img src={'/assets/payment/'+app.icon} alt=""/><span>{app.label}</span></a>)}<p>Choose an installed UPI app. Return here after paying.</p></div>}
 <p className="upi-logo-caption">Scan and pay with UPI apps</p><div className="upi-logo-row">{logos.map(app=><img key={app.file} src={'/assets/payment/'+app.file} alt={app.name}/>)}</div>
 </div>;
}

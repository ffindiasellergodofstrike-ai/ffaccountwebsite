import type {CheckoutOrder} from '../paymentTypes.ts';
type Status=CheckoutOrder['status'];
export const orderIdAt=(path:string)=>/^\/checkout\/(ORDNUM\d{20})\/?$/.exec(path)?.[1]??null;
export const isClosed=(status:Status|null|undefined)=>status==='confirmed'||status==='cancelled'||status==='expired'||status==='failed';
export const canCancel=(status:Status|null|undefined)=>status==='pending';
export function mergeOrder(previous:CheckoutOrder|undefined,current:CheckoutOrder):CheckoutOrder{
 if(previous&&previous.orderId===current.orderId){
  // Confirmed/cancelled are immutable in the browser. An expired/review order can
  // still become confirmed, but must never render a payable QR again.
  if(previous.status==='confirmed'||previous.status==='cancelled'){const {qr,upiUri,...safe}=previous;return safe;}
  if((previous.status==='expired'||previous.status==='review'||previous.status==='failed')&&current.status==='pending'){const {qr,upiUri,...safe}=previous;return safe;}
 }
 if(current.status!=='pending'){const {qr,upiUri,...safe}=current;return safe;}
 if(previous?.orderId===current.orderId&&previous.status==='pending')return {...previous,...current,qr:current.qr??previous.qr,upiUri:current.upiUri??previous.upiUri};
 return current;
}
export function safeReturnPath(path:unknown):string{
 return typeof path==='string'&&(/^\/(?:shop|product|policy)\/[a-zA-Z0-9_-]+$/.test(path)||path==='/profile'||path==='/verify-uid'||path==='/faq'||path==='/')?path:'/';
}
export function readOrderStatus(storage:Pick<Storage,'getItem'>,id:string):Status|null{
 try{const s=storage.getItem('kp-order-state:'+id);return ['pending','confirmed','cancelled','expired','review','failed'].includes(s??'')?s as Status:null;}catch{return null;}
}
export function rememberOrderStatus(storage:Pick<Storage,'getItem'|'setItem'>,id:string,status:Status):Status{
 const old=readOrderStatus(storage,id);
 if(old==='confirmed'||old==='cancelled'||(old&&(isClosed(old)||old==='review')&&status==='pending'))return old;
 try{storage.setItem('kp-order-state:'+id,status);}catch{}
 return status;
}

// Leaving a checkout must not create a duplicate of its known preceding page.
export function departureAction(path:string,returnPath:unknown,poppedCheckout=false):'back'|'replace'{
 return !poppedCheckout&&typeof returnPath==='string'&&safeReturnPath(returnPath)===returnPath&&safeReturnPath(path)===returnPath?'back':'replace';
}
export function blocksPayableQr(status:Status|null|undefined){return isClosed(status)||status==='review';}

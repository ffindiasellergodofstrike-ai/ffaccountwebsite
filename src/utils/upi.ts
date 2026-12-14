export const iosUpiApps=[{label:'Google Pay',icon:'google-pay.svg',prefix:'gpay://upi/pay?'},{label:'PhonePe',icon:'phonepe.svg',prefix:'phonepe://pay?'},{label:'Paytm',icon:'paytm.svg',prefix:'paytmmp://pay?'}] as const;
export function iosDevice(userAgent:string,platform:string,touchPoints:number){return /iPad|iPhone|iPod/i.test(userAgent)||(platform==='MacIntel'&&touchPoints>1);}
export function appUpiLink(uri:string,prefix:string){if(!uri.startsWith('upi://pay?')||!iosUpiApps.some(a=>a.prefix===prefix))return null;return prefix+uri.slice('upi://pay?'.length);}

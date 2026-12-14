import {useState} from 'react';
import {CheckCircle2, Copy, Package, UserRound} from 'lucide-react';
import type { CheckoutOrder } from '../paymentTypes';
const categories={diamonds:'Diamonds',passes:'Pass', 'rare-bundles':'Rare Bundle',emotes:'Emote'};
function ReceiptImage({src,avatar=false}:{src?:string;avatar?:boolean}){
 const [failed,setFailed]=useState(false);
 const Icon=avatar?UserRound:Package;
 return <span className={avatar?'receipt-avatar':'receipt-art'}>{src&&!failed?<img src={src} alt="" onError={()=>setFailed(true)} decoding="async"/>:<Icon size={avatar?22:28} aria-hidden="true"/>}</span>;
}
export function PaymentReceipt({order,onCopy}:{order:CheckoutOrder;onCopy:()=>void}){
 const product=order.receiptProduct, player=order.receiptPlayer;
 const diamonds=product?.category==='diamonds'&&typeof product.baseDiamonds==='number';
 const total=diamonds?(product.baseDiamonds??0)+(product.bonusDiamonds??0):0;
 const name=product?.name||order.itemName||'Purchased item';
 const itemLabel=product?.category==='diamonds'?'diamond top-up':product?.category==='passes'?'pass':product?.category==='rare-bundles'?'bundle':product?.category==='emotes'?'emote':'item';
 return <>
  <div className="receipt-product">
   <ReceiptImage key={product?.imageUrl} src={product?.imageUrl}/>
   <div className="receipt-product-copy"><h2>{name}</h2>
    {diamonds?<><strong className="receipt-diamonds">{total.toLocaleString('en-IN')} Diamonds</strong>{Boolean(product.bonusDiamonds)&&<p>{product.baseDiamonds?.toLocaleString('en-IN')} base + {product.bonusDiamonds?.toLocaleString('en-IN')} first-time bonus (if eligible)</p>}</>:<><span className="receipt-category">{product?categories[product.category]:'Purchased item'}</span>{product?.subtitle&&<p>{product.subtitle}</p>}</>}
   </div>
  </div>
  {player&&<div className="receipt-player"><ReceiptImage key={player.avatarUrl} src={player.avatarUrl} avatar/><div>{player.nickname&&<strong>{player.nickname}</strong>}<p>UID: {player.uid}</p></div></div>}
  <div className="receipt-delivery"><CheckCircle2 size={20} aria-hidden="true"/><p>Payment received. Your {itemLabel} order {player?'for this UID ':''}is being processed.</p></div>
  <dl className="receipt-summary">
   <div><dt>Package</dt><dd>{name}</dd></div>
   <div><dt>Amount paid</dt><dd className="receipt-paid">₹{Number(order.total).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</dd></div>
   <div className="receipt-order-number"><dt>Order number</dt><dd><span>{order.orderId}</span><button type="button" onClick={onCopy} aria-label="Copy order number"><Copy size={15}/></button></dd></div>
  </dl>
 </>;
}

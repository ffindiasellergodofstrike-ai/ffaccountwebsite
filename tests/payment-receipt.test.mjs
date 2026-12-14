import test from 'node:test';
import assert from 'node:assert/strict';
import { receiptProduct,receiptPlayer,receiptSnapshot } from '../server/payment-receipt.ts';
// Historic order snapshots, separate from the current account catalog.
const UID_ITEMS = [
 {id:'dia-1', categoryId:'diamonds', diamondPack:{baseDiamonds:320,firstTimeBonus:320}},
 {id:'pass-weekly', categoryId:'passes', imageUrl:'/assets/store/passes/weekly.webp'},
 {id:'emo-lol', categoryId:'emotes', imageUrl:'/assets/store/emotes/909000002.webp'},
 {id:'bun-red-criminal', categoryId:'rare-bundles', thumbnailUrl:'/assets/store/bundles/cards/203000348.webp'},
].map(item => ({...item, requiresUid:true}));
import { sign,readSigned } from '../server/session.ts';
test('receipt art and quantities reflect purchased SKU, not a fixed diamond icon',()=>{
 const find=id=>UID_ITEMS.find(i=>i.id===id);
 const diamond=receiptProduct(find('dia-1'),'Starter Pack');
 assert.equal(diamond.baseDiamonds+diamond.bonusDiamonds,640);
 assert.equal(diamond.imageUrl,'/assets/store/diamond-package.webp');
 assert.equal(receiptProduct(find('pass-weekly'),'Weekly Membership').imageUrl,'/assets/store/passes/weekly.webp');
 assert.equal(receiptProduct(find('emo-lol'),'LOL').imageUrl,'/assets/store/emotes/909000002.webp');
 assert.equal(receiptProduct(find('bun-red-criminal'),'Red Criminal Bundle').imageUrl,'/assets/store/bundles/cards/203000348.webp');
});
test('order player takes precedence and cannot be replaced by a different UID',()=>{
 const old=process.env.SHOP_SESSION_SECRET;process.env.SHOP_SESSION_SECRET='test-only-secret-1234567890-1234567890';
 try{
 const original=receiptSnapshot({uid:'11111111',nickname:'Original',region:'IND',level:2,headPic:'902000001'});
 const different={uid:'11111118',nickname:'Different',region:'IND',level:2,headPic:'902000002'};
 const result=receiptPlayer(original.uid,original,different);
 assert.equal(result.nickname,'Original');
 const grant=new URL(result.avatarUrl,'https://example.com').searchParams.get('receipt');
 assert.equal(readSigned('receipt-avatar',grant).id,original.headPic);
 assert.deepEqual(receiptPlayer(original.uid,undefined,different),{uid:original.uid});
 assert.equal(receiptPlayer('invalid',original,different),undefined);
 }finally{if(old===undefined)delete process.env.SHOP_SESSION_SECRET;else process.env.SHOP_SESSION_SECRET=old;}
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProfile, privateGateway } from '../server/player-profile.ts';
import { lookupPlayer } from '../api/player.ts';
import { sign, readSigned } from '../server/session.ts';

const uid='11111118';
const fixture={basicInfo:{accountId:uid,region:'IND',nickname:'Preview Player',level:63,liked:1234,headPic:902000162},profileInfo:{clothes:['211000001','211000002','211000001','../invalid']},socialInfo:{signature:'Example signature'},clanBasicInfo:{clanName:'Preview Guild'}};
test('normalizes player details and safe outfit IDs',()=>{const p=normalizeProfile(uid,fixture);assert.equal(p.nickname,'Preview Player');assert.equal(p.headPic,'902000162');assert.deepEqual(p.clothes,['211000001','211000002']);assert.equal(p.signature,'Example signature');assert.equal(p.clan,'Preview Guild');assert.equal(p.likes,1234);});
test('rejects mismatched UID and region',()=>{assert.throws(()=>normalizeProfile('123456',fixture));assert.throws(()=>normalizeProfile(uid,{...fixture,basicInfo:{...fixture.basicInfo,region:'SG'}}));});
test('private gateway configuration and retry, no direct fallback',async()=>{const old=globalThis.fetch;const env={...process.env};try{delete process.env.PRIVATE_GATEWAY_URL;process.env.UID_PROFILE_URL='https://example.com/direct';assert.throws(privateGateway);process.env.PRIVATE_GATEWAY_URL='https://example.com';process.env.GATEWAY_SHARED_SECRET='fixture-secret-only-123';let calls=0;globalThis.fetch=async(url,options)=>{calls++;assert.equal(url.pathname,'/gateway');assert.equal(url.searchParams.get('u'),uid);assert.equal(url.searchParams.get('s'),'ind');assert.equal(options.headers['X-Gateway-Secret'],'fixture-secret-only-123');return calls===1?new Response('',{status:503}):Response.json(fixture);};assert.equal((await lookupPlayer(uid)).level,63);assert.equal(calls,2);}finally{globalThis.fetch=old;for(const key of ['PRIVATE_GATEWAY_URL','UID_PROFILE_URL','GATEWAY_SHARED_SECRET']){if(env[key]===undefined)delete process.env[key];else process.env[key]=env[key];}}});
test('bounded profile remains within signed cookie limit',()=>{process.env.SHOP_SESSION_SECRET='fixture-session-secret-only-123456789';const p=normalizeProfile(uid,{...fixture,basicInfo:{...fixture.basicInfo,nickname:'😀'.repeat(100)},socialInfo:{signature:'😀'.repeat(150)},clanBasicInfo:{clanName:'😀'.repeat(90)},profileInfo:{clothes:Array.from({length:50},(_,i)=>String(211000000000+i))}});const token=sign('player',{player:p,nonce:'a'.repeat(36)},60);assert.ok(token.length<=2200);assert.equal(readSigned('player',token).player.uid,uid);});

test('player profiles need a region and sessions need a configured signing secret', () => {
  const { region, ...basicInfo } = fixture.basicInfo;
  assert.equal(region, 'IND');
  assert.throws(() => normalizeProfile(uid, { ...fixture, basicInfo }), { status: 404 });
  const previous = process.env.SHOP_SESSION_SECRET;
  try {
    delete process.env.SHOP_SESSION_SECRET;
    assert.throws(() => sign('player', { uid }, 60), { status: 503 });
  } finally {
    if (previous === undefined) delete process.env.SHOP_SESSION_SECRET;
    else process.env.SHOP_SESSION_SECRET = previous;
  }
});

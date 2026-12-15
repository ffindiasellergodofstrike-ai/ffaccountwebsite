import type { FullPlayerProfile, VerifiedPlayer, PlayerDetailField } from '../src/paymentTypes.ts';
type Obj=Record<string,unknown>;
const obj=(v:unknown):Obj=>v&&typeof v==='object'&&!Array.isArray(v)?v as Obj:{};
const labels:Record<string,string>={createAt:'Account created',lastLoginAt:'Last login',exp:'Experience (XP)',rank:'Battle Royale rank',rankingPoints:'BR rank points',maxRank:'Highest BR rank',maxRankingPoints:'Highest BR points',csRank:'Clash Squad rank',csRankingPoints:'CS rank points / stars',csMaxRank:'Highest CS rank',seasonId:'Season',badgeCnt:'Badge count',hasElitePass:'Elite pass',clanLevel:'Guild level',clanId:'Guild ID',clanName:'Guild name',memberNum:'Members',captainId:'Guild captain UID',accountId:'Player UID',liked:'Likes',headPic:'Avatar ID',bannerId:'Banner ID',avatarId:'Character ID',clothes:'Equipped clothing IDs',weaponSkinShows:'Displayed weapon skins',releaseVersion:'Game version',creditScore:'Credit score',diamondCost:'Reported diamond cost',skinId:'Skin ID',selectedSkillId:'Selected skill ID',modePrefer:'Preferred mode',csPeakPoints:'CS peak points',epEventId:'Pass event ID',maxLevel:'Maximum level',ownedPass:'Pass owned'};
// Only suppress technical identifiers, never numeric stats, dates, or readable names.
const technicalIdentifier=(k:string)=>/(?:ids?|uids?)$/i.test(k)||/^(?:headPic|avatarFrame|title|gameBagShow|weaponSkinShows|selectedItemSlots|clothes)$/i.test(k);
const human=(k:string)=>labels[k]||k.replace(/_/g,' ').replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
const ranks:Record<number,string>={201:'Bronze I',202:'Bronze II',203:'Bronze III',204:'Silver I',205:'Silver II',206:'Silver III',207:'Gold I',208:'Gold II',209:'Gold III',210:'Platinum I',211:'Platinum II',212:'Platinum III',213:'Diamond I',214:'Diamond II',215:'Diamond III',216:'Heroic',217:'Master',218:'Grandmaster'};
const rankKeys=new Set(['rank','maxRank','csRank','csMaxRank','periodicRank','hippoRank','hippoMaxRank']);
const dates=new Set(['createAt','lastLoginAt','returnAt','createTime','endTime','expireTime','veteranExpireTime']);
const hidden=/(?:token|secret|password|credential|authorization|cookie|external|device|openid|session|blacklist|ipaddress|email|phone|accountprefers|abtest|signatureban)/i;
export function formatField(k:string,v:unknown):string|undefined {
 if(v===null||v===undefined||v==='')return;
 if(dates.has(k)){const n=Number(v);if(!Number.isFinite(n)||n<=0)return;const d=new Date(n<1e12?n*1000:n);return Number.isNaN(d.getTime())?undefined:new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(d)+' IST';}
 if(rankKeys.has(k)){const n=Number(v);if(!Number.isSafeInteger(n)||n<=0)return;return ranks[n]??undefined;}
 if(typeof v==='boolean')return v?'Yes':'No';
 if(typeof v==='number')return Number.isFinite(v)?(/(?:id|uid|ids)$/i.test(k)?String(v):v.toLocaleString('en-IN')):undefined;
 if(typeof v==='string')return v.replace(/^(?:Language|Gender|RankShow|RewardState|ModePrefer)_/i,'').slice(0,600);
 if(Array.isArray(v)&&v.every(x=>typeof x==='string'||typeof x==='number'||typeof x==='boolean'))return v.slice(0,100).map(String).join(', ')||undefined;
}
function fields(input:unknown,allowed?:string[],prefix='',depth=0):PlayerDetailField[]{
 const out:PlayerDetailField[]=[];if(depth>3)return out;
 for(const [k,v] of Object.entries(obj(input))){
 if(hidden.test(k)||technicalIdentifier(k)||(allowed&&!allowed.includes(k)))continue;
 const name=prefix+human(k),value=formatField(k,v);
 if(value!==undefined)out.push({label:name,value});
 else if(Array.isArray(v))v.slice(0,30).forEach((x,i)=>out.push(...fields(x,undefined,name+' '+(i+1)+' · ',depth+1)));
 else if(v&&typeof v==='object')out.push(...fields(v,undefined,name+' · ',depth+1));
 if(out.length>=160)break;
 }return out.slice(0,160);
}
export function buildPlayerDetails(player:VerifiedPlayer,data:unknown):FullPlayerProfile{
 const d=obj(data),b=obj(d.basicInfo);
 const sections=[
 {title:'Account information',fields:fields(b,['accountId','nickname','region','level','liked','createAt','lastLoginAt','exp','returnAt','seasonId','releaseVersion','accountType','role','hasElitePass','badgeCnt','badgeId','headPic','avatarFrame','pinId','membershipState','isDeleted','gameBagShow','clanName','clanId'])},
 {title:'Guild',fields:fields(d.clanBasicInfo,['clanId','clanName','captainId','clanLevel','capacity','memberNum','honorPoint'])},
 {title:'Social profile',fields:fields(d.socialInfo,['signature','language','timeOnline','timeActive','battleTag','socialTag','modePrefer','rankShow','battleTagCount','leaderboardTitles'])},
 {title:'Season & pass history',fields:Array.isArray(d.historyEpInfo)?d.historyEpInfo.slice(0,30).flatMap((v,i)=>fields(v,undefined,'Pass '+(i+1)+' · ')).slice(0,160):[]},
 {title:'Achievements & game statistics',fields:[...fields(b,['modeStatsInfos','selectOccupations','workshopSummaryInfo']),...fields(d.modeStatsSummaryInfo),...fields(d,['equippedAch','collectionCustomList'])].slice(0,160)}
 ].filter(s=>s.fields.length);
 return {player,sections,retrievedAt:new Date().toISOString()};
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { CategoryDetailView } from './components/CategoryDetailView';
import { ProductDetailView } from './components/ProductDetailView';
import { Footer } from './components/Footer';
import { FaqPage } from './components/FaqPage';
import { FAQ_PATH } from './data/faq';
import { PolicyPageView } from './components/PolicyPageView';
import { PlayerVerificationPage } from './components/PlayerVerificationPage';
import { PlayerProfilePage } from './components/PlayerProfilePage';
import { PaymentPage } from './components/PaymentPage';
import { CATEGORIES, CATALOG_ITEMS, isUidCategory } from './data/catalog';
import { POLICY_DOCUMENTS } from './data/policies';
import type { CategoryId } from './types';
import type { CheckoutAccess, CheckoutOrder, VerifiedPlayer } from './paymentTypes';
import { syncRouteSeo } from './utils/seo';
import { cancelPayment, clearPlayer, getPlayer, paymentAccess, saveCheckout, fetchPayment } from './utils/paymentApi';
import {orderIdAt,isClosed,canCancel,readOrderStatus,rememberOrderStatus,safeReturnPath,departureAction} from './utils/checkoutLifecycle';

const VERIFY_UID_PATH = '/verify-uid';

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const [player, setPlayer] = useState<VerifiedPlayer | null>(null);
  const [sessionStatus, setSessionStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [sessionAttempt, setSessionAttempt] = useState(0);
  const playerLoading = sessionStatus === 'loading';
  const routeRef=useRef(pathname);
  const initialOrderId=orderIdAt(pathname);
  const orderStatus=useRef<CheckoutOrder['status']|null>(initialOrderId?readOrderStatus(sessionStorage,initialOrderId):null);
  const statusRequest=useRef<AbortController|null>(null);
  const [cancelResult,setCancelResult]=useState<CheckoutOrder|undefined>();
  const leaving=useRef(false);
  const poppedCheckout=useRef(false);
  const [leaveError,setLeaveError]=useState('');
  const [leaveBusy,setLeaveBusy]=useState(false);
  const [leaveTarget,setLeaveTarget]=useState<string|null>(null);
  const activeOrderId=()=>orderIdAt(routeRef.current);
  const needsCancellation=()=>{const id=activeOrderId();return Boolean(id&&paymentAccess(id)&&canCancel(orderStatus.current));};
  const unknownCheckout=()=>{const id=activeOrderId();return Boolean(id&&paymentAccess(id)&&!orderStatus.current);};
  function recordStatus(id:string,status:CheckoutOrder['status']){const next=rememberOrderStatus(sessionStorage,id,status);if(activeOrderId()===id)orderStatus.current=next;return next;}

  useEffect(() => {
    const onPopState = () => {
      const target=window.location.pathname;
      if(target===routeRef.current)return;
      if(needsCancellation()||unknownCheckout()||leaving.current){
        // Never allow multiple popstate events to start competing cancellation requests.
        window.history.pushState({kpReturnPath:safeReturnPath(target)},'',routeRef.current);
        poppedCheckout.current=true;
        if(!leaving.current&&!statusRequest.current)requestLeave(target);
        return;
      }
      const id=orderIdAt(target);
      if(id&&isClosed(readOrderStatus(sessionStorage,id))){
        const destination=safeReturnPath(window.history.state?.kpReturnPath);
        window.history.replaceState(null,'',destination);
        applyRoute(destination,false);
        return;
      }
      applyRoute(target,false);
    };
    const onBeforeUnload=(event:BeforeUnloadEvent)=>{
      if(needsCancellation()||unknownCheckout()){event.preventDefault();event.returnValue='';}
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('beforeunload',onBeforeUnload);
    return () => {window.removeEventListener('popstate', onPopState);window.removeEventListener('beforeunload',onBeforeUnload);};
  }, []);

  useEffect(() => {
    let current = true;
    getPlayer().then(result => {
      if (!current) return;
      setPlayer(result.player);
      setSessionStatus('ready');
    }).catch(() => {
      if (current) setSessionStatus('error');
    });
    return () => { current = false; };
  }, [sessionAttempt]);

  function retryPlayerSession() {
    setSessionStatus('loading');
    setSessionAttempt(attempt => attempt + 1);
  }

  const [, route, slug] = pathname.split('/');
  const profile = route === 'profile' && !slug;
  const faq = pathname.replace(/\/+$/, '') === FAQ_PATH;
  const verification = route === 'verify-uid' && !slug;
  const category = route === 'shop' && CATEGORIES.find(entry => entry.id === slug);
  const product = route === 'product' && CATALOG_ITEMS.find(item => item.id === slug);
  const policy = route === 'policy' && POLICY_DOCUMENTS.find(entry => entry.id === slug);
  const checkout = route === 'checkout' && /^ORDNUM\d{20}$/.test(slug) ? slug : null;
  const requiresPlayer = Boolean((category && isUidCategory(category.id)) || (product && product.requiresUid));
  const gated = requiresPlayer && !player;
  useEffect(() => {
    if (!gated || sessionStatus !== 'ready' || routeRef.current !== pathname) return;
    window.history.replaceState({ kpVerifyNext: pathname.replace(/\/+$/, '') }, '', VERIFY_UID_PATH);
    applyRoute(VERIFY_UID_PATH, false);
  }, [gated, pathname, sessionStatus]);

  useEffect(() => {
    syncRouteSeo({ pathname, category, product, policy });
  }, [pathname, category, product, policy]);

  function applyRoute(path: string, push = true, historyState: { kpVerifyNext: string } | null = null) {
    if (push && (window.location.pathname !== path || window.location.hash)) window.history.pushState(historyState, '', path);
    if(routeRef.current!==path){
      statusRequest.current?.abort();statusRequest.current=null;setLeaveBusy(false);
      routeRef.current=path;
      const id=orderIdAt(path);
      orderStatus.current=id?readOrderStatus(sessionStorage,id):null;
      poppedCheckout.current=false;setCancelResult(undefined);
    }
    setPathname(path);
    setLeaveError('');
    setLeaveTarget(null);
    window.scrollTo({top:0,behavior:'instant'});
  }
  function finishLeave(path:string){
    const target=safeReturnPath(path);
    // Replace the checkout entry, rather than placing home on top of a paid/cancelled order.
    if(activeOrderId()&&departureAction(target,window.history.state?.kpReturnPath,poppedCheckout.current)==='back'){poppedCheckout.current=false;window.history.back();return;}
    if(activeOrderId()){window.history.replaceState(null,'',target);applyRoute(target,false);}
    else applyRoute(target);
  }
  function requestLeave(path:string){
    if(leaving.current)return;
    const id=activeOrderId(),access=id&&paymentAccess(id);
    if(!id||!access){finishLeave(path);return;}
    if(needsCancellation()){setLeaveError('');setLeaveTarget(safeReturnPath(path));return;}
    if(!unknownCheckout()){finishLeave(path);return;}
    // A restored checkout is not assumed pending: ask for status without a QR.
    if(statusRequest.current)return;
    const controller=new AbortController();statusRequest.current=controller;
    setLeaveTarget(safeReturnPath(path));setLeaveBusy(true);setLeaveError('');
    fetchPayment(access,false,controller.signal).then(result=>{
      if(controller.signal.aborted||activeOrderId()!==id)return;
      const status=recordStatus(id,result.status);setCancelResult(result);
      if(!canCancel(status))finishLeave(path);
    }).catch(()=>{
      if(!controller.signal.aborted)setLeaveError('Could not check this order. Continue payment and try again.');
    }).finally(()=>{if(statusRequest.current===controller){statusRequest.current=null;setLeaveBusy(false);}});
  }
  function navigate(path:string){
    if(path===routeRef.current)return;
    if(leaving.current)return;
    if(activeOrderId()){requestLeave(path);return;}
    applyRoute(path);
  }
  async function confirmLeave(){
    if(leaving.current||!leaveTarget||leaveBusy)return;
    const target=leaveTarget,id=activeOrderId(),access=id&&paymentAccess(id);
    if(!id||!access){finishLeave(target);return;}
    if(!needsCancellation()){if(unknownCheckout())requestLeave(target);else finishLeave(target);return;}
    leaving.current=true;setLeaveBusy(true);setLeaveError('');
    try{
      const result=await cancelPayment(access);
      if(activeOrderId()!==id)return;
      const status=recordStatus(id,result.status);
      setCancelResult(result);
      if(status==='confirmed'||status==='review'){setLeaveTarget(null);return;}
      if(status!=='cancelled'&&status!=='expired'&&status!=='failed')throw new Error('Cancellation was not confirmed. Please stay on this checkout.');
      finishLeave(target);
    }catch(e){
      // Cancellation may race with the bank or complete even if the HTTP response is lost.
      try{
        const fresh=await fetchPayment(access,false,new AbortController().signal);
        if(activeOrderId()!==id)return;
        const status=recordStatus(id,fresh.status);setCancelResult(fresh);
        if(status==='confirmed'||status==='review'){setLeaveTarget(null);return;}
        if(isClosed(status)){finishLeave(target);return;}
      }catch{/* Keep the current checkout and allow a retry. */}
      setLeaveError(e instanceof Error?e.message:'Could not cancel payment. Please retry.');
    }finally{leaving.current=false;setLeaveBusy(false);}
  }
  const reportStatus=useCallback((id:string,status:CheckoutOrder['status'])=>{
    if(activeOrderId()!==id)return;
    const next=recordStatus(id,status);
    if(next==='confirmed'||next==='review'||isClosed(next))setLeaveTarget(null);
  },[]);
  const returnFromCancelled=useCallback((id:string,itemId?:string)=>{
    if(activeOrderId()!==id)return;
    recordStatus(id,'cancelled');
    if(!leaving.current)finishLeave(itemId?'/product/'+itemId:'/shop/diamonds');
  },[]);
  const goHome = () => navigate('/');
  const goToCategory = (id: CategoryId) => navigate('/shop/' + id);

  function openVerification() {
    const currentPath = routeRef.current;
    if (currentPath === VERIFY_UID_PATH) return;
    if (activeOrderId()) {
      navigate(VERIFY_UID_PATH);
      return;
    }
    applyRoute(VERIFY_UID_PATH, true, { kpVerifyNext: safeReturnPath(currentPath) });
  }

  function leaveVerification(target: unknown) {
    const destination = safeReturnPath(target);
    window.history.replaceState(null, '', destination);
    applyRoute(destination, false);
  }

  async function logoutPlayer() {
    await clearPlayer();
    setPlayer(null);
    navigate('/');
  }

  function openCheckout(access: CheckoutAccess, expectedPath:string) {
    if(routeRef.current!==expectedPath){void cancelPayment(access.access).catch(()=>{});return;}
    try{saveCheckout(access);}catch(error){void cancelPayment(access.access).catch(()=>{});throw error;}
    rememberOrderStatus(sessionStorage,access.orderId,'pending');
    const target='/checkout/'+access.orderId;
    window.history.pushState({kpReturnPath:routeRef.current},'',target);
    applyRoute(target,false);
  }


  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar player={player} sessionStatus={sessionStatus} onRetrySession={retryPlayerSession}
        onVerifyPlayer={() => player ? navigate('/profile') : openVerification()} onNavigateHome={goHome} />

      <div className="flex-1">
        {!profile && !verification && !faq && !category && !product && !policy && !checkout && <HomeView onSelectCategory={goToCategory} />}
        {profile && <PlayerProfilePage player={player} isLoading={playerLoading} sessionError={sessionStatus === 'error'} onBack={goHome} onRetrySession={retryPlayerSession} onVerify={openVerification} onLogout={logoutPlayer} />}
        {verification && (
          <PlayerVerificationPage player={player} sessionStatus={sessionStatus} onRetrySession={retryPlayerSession}
            onVerified={setPlayer} onContinue={() => leaveVerification(window.history.state?.kpVerifyNext)}
            onBack={() => leaveVerification('/')} />
        )}
        {gated && (
          <main id="main-content" className="store-shell py-10">
            <div className="mx-auto max-w-lg rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h1 className="text-3xl font-bold">{category ? category.name : product ? product.name : 'Verify your UID'}</h1>
              <p className="mt-2 text-sm text-muted" role="status">
                {playerLoading ? 'Checking your player session…' : sessionStatus === 'error'
                  ? 'We couldn’t check your player session. Please try again.'
                  : 'Opening UID verification…'}
              </p>
              {sessionStatus === 'error' && <button className="store-button store-button-primary mt-4" type="button" onClick={retryPlayerSession}>Try again</button>}
            </div>
          </main>
        )}
        {checkout && (
          <PaymentPage key={checkout} orderId={checkout} cancelling={leaveBusy} externalOrder={cancelResult} onBack={itemId=>navigate(itemId?'/product/'+itemId:(window.history.state?.kpReturnPath||'/'))} onCancelled={returnFromCancelled} onStatus={reportStatus}
            onRetry={itemId => itemId ? navigate('/product/' + itemId) : goToCategory('diamonds')} />
        )}
        {category && !gated && (
          <CategoryDetailView key={category.id} categoryId={category.id}
            onSelectItem={item => navigate('/product/' + item.id)} onBackHome={goHome} />
        )}
        {product && !gated && (
          <ProductDetailView key={product.id + (player?.uid ?? '')} item={product} player={player}
            onBackToCategory={goToCategory} onCheckout={access=>openCheckout(access,'/product/'+product.id)} />
        )}
        {faq && <FaqPage onNavigate={navigate} />}
        {policy && <PolicyPageView key={policy.id} policy={policy} onBackHome={goHome} />}
      </div>

      <Footer onNavigate={navigate} />
      {leaveTarget&&<div className="cancel-overlay" role="presentation"><section className="cancel-dialog" role="alertdialog" aria-modal="true" aria-labelledby="cancel-heading">
        <h2 id="cancel-heading">Cancel payment?</h2><p>If you've already paid, stay on this page.</p>
        {leaveError&&<p role="alert" className="checkout-error">{leaveError}</p>}
        <button className="store-button store-button-primary w-full" disabled={leaveBusy} onClick={()=>void confirmLeave()}>{leaveBusy?'Please wait…':'Cancel payment'}</button>
        <button className="store-button w-full" disabled={leaveBusy} onClick={()=>{setLeaveTarget(null);setLeaveError('');}}>Continue payment</button>
      </section></div>}
    </div>
  );
}

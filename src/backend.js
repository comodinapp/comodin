import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut} from 'firebase/auth';
import {getFirestore,collection,doc,onSnapshot,setDoc,deleteDoc,query,where} from 'firebase/firestore';
import {getAnalytics,logEvent,isSupported} from 'firebase/analytics';
let app,auth,fs,an=null,pre='',mismo=false;
window.TPBackend={
  init(cfg,prefijo){
    pre=prefijo||'';
    const h=location.hostname;
    if(h.endsWith('.web.app')){location.replace('https://'+h.replace(/\.web\.app$/,'.firebaseapp.com')+location.pathname+location.search+location.hash);return}
    mismo=h===cfg.authDomain;
    app=initializeApp(cfg);auth=getAuth(app);fs=getFirestore(app);
    isSupported().then(ok=>{if(ok&&cfg.measurementId&&!pre)an=getAnalytics(app)}).catch(()=>{});
    getRedirectResult(auth).catch(()=>{});
  },
  onUser(cb){return onAuthStateChanged(auth,cb)},
  async login(){
    const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
    if(mismo){await signInWithRedirect(auth,p);return}
    try{await signInWithPopup(auth,p)}
    catch(e){if(e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request')return;throw e}
  },
  logout(){return signOut(auth)},
  db:{
    collection:c=>({onSnapshot:(next,err)=>onSnapshot(collection(fs,pre+c),s=>next({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()}))}),err)}),
    query:(c,campo,op,valor)=>({onSnapshot:(next,err)=>onSnapshot(query(collection(fs,pre+c),where(campo,op,valor)),s=>next({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()}))}),err)}),
    doc:p=>({set:d=>setDoc(doc(fs,pre+p),d),delete:()=>deleteDoc(doc(fs,pre+p)),onSnapshot:(next,err)=>onSnapshot(doc(fs,pre+p),s=>next({exists:s.exists(),data:()=>s.data()}),err)})
  },
  log(ev,params){try{an&&logEvent(an,ev,params||{})}catch(e){}}
};

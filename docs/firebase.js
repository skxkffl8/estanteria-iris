// Inicio de sesión con Google y progreso en Firestore: un documento por libro, lecturas/{uid}/libros/{id}
import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getFirestore,collection,doc,setDoc,onSnapshot} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
// Estos datos son públicos por diseño: lo que protege el progreso son las reglas de firestore.rules
const app=initializeApp({
  apiKey:'AIzaSyBEoJCrVt3VQIsZU2rPjKMgo3tOCOCoX4A',
  authDomain:'estanteria-iris.firebaseapp.com',
  projectId:'estanteria-iris',
  storageBucket:'estanteria-iris.firebasestorage.app',
  messagingSenderId:'955559340696',
  appId:'1:955559340696:web:b2e3663b8738ab4939beed'
});
const auth=getAuth(app),db=getFirestore(app),b=document.getElementById('cuenta'),sync=document.getElementById('sync');
auth.languageCode='es';
let cortar=null,sure=0;
onAuthStateChanged(auth,u=>{
  cortar?.();cortar=null;b.disabled=false;
  if(!u){b.textContent='Entrar con Google';sync.textContent='Guardado solo en este navegador';return}
  b.textContent='Salir';b.title=u.email||'';sync.textContent='Conectando…';
  const c=collection(db,'lecturas',u.uid,'libros');
  cortar=self.lectura.entrar(u.uid,{put:(id,x)=>setDoc(doc(c,id),x),
    watch:(ok,mal)=>onSnapshot(c,{includeMetadataChanges:true},s=>{if(!s.metadata.hasPendingWrites)ok(s.docs.map(d=>[d.id,d.data()]),s.metadata.fromCache)},mal)});
});
const ERR={'auth/popup-blocked':'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes y vuelve a pulsar.','auth/unauthorized-domain':'Falta autorizar esta dirección en Firebase: Authentication, Configuración, Dominios autorizados.','auth/network-request-failed':'Sin conexión. Inténtalo de nuevo.','auth/popup-closed-by-user':'No terminaste de entrar.','auth/cancelled-popup-request':''};
b.addEventListener('click',async()=>{
  if(auth.currentUser){
    if(self.lectura.pendiente()&&Date.now()-sure>5000){sure=Date.now();sync.textContent='Aún se está guardando. Pulsa Salir otra vez para salir igualmente.';return}
    return signOut(auth)}
  try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){sync.textContent=ERR[e.code]??'No se pudo entrar ('+e.code+').'}
});

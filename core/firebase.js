import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,setPersistence,browserSessionPersistence,signInAnonymously,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getDatabase,ref,get,set,update,onValue,serverTimestamp,runTransaction,remove} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';
import {firebaseConfig} from './firebase-config.js';
export {ref,get,set,update,onValue,serverTimestamp,runTransaction,remove,signInAnonymously,signInWithEmailAndPassword,signOut};
export async function connect(name){
 if(!firebaseConfig.apiKey || firebaseConfig.apiKey.includes('PASTE') || !firebaseConfig.databaseURL || firebaseConfig.databaseURL.includes('YOUR_')) throw Error('尚未設定 core/firebase-config.js，請使用離線模式或聯絡教師。');
 const app=initializeApp(firebaseConfig,name), auth=getAuth(app), db=getDatabase(app);
 await setPersistence(auth,browserSessionPersistence); await auth.authStateReady(); return {auth,db};
}

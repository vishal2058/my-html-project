// Login + student database helpers (Firebase Auth with Google, Firestore "users")
import { auth, db } from "./firebase.js";
import {
  GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  doc, getDoc, setDoc, serverTimestamp, collection, getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const POPUP_FALLBACK = ["auth/popup-blocked", "auth/operation-not-supported-in-this-environment", "auth/web-storage-unsupported"];

export async function googleLogin() {
  const p = new GoogleAuthProvider();
  p.setCustomParameters({ prompt: "select_account" });
  try {
    const r = await signInWithPopup(auth, p);
    await saveStudent(r.user);
    return r.user;
  } catch (e) {
    if (POPUP_FALLBACK.includes(e.code)) { await signInWithRedirect(auth, p); return null; }
    throw e;
  }
}

export async function finishRedirect() {
  try { const r = await getRedirectResult(auth); if (r?.user) { await saveStudent(r.user); return r.user; } }
  catch (e) { console.warn(e); }
  return null;
}

// Every student who signs in gets a record in Firestore: users/{uid}
export async function saveStudent(u) {
  remember(u);
  try {
    const ref = doc(db, "users", u.uid);
    const snap = await getDoc(ref);
    const data = { name: u.displayName || "", email: u.email || "", photo: u.photoURL || "", provider: "google", lastLogin: serverTimestamp() };
    if (!snap.exists()) { data.role = "student"; data.createdAt = serverTimestamp(); }
    await setDoc(ref, data, { merge: true });
    return { ...(snap.data() || {}), ...data };
  } catch (e) { console.warn("Could not save student record", e); return null; }
}

export function currentUser() {
  return new Promise(res => { const off = onAuthStateChanged(auth, u => { off(); res(u); }); });
}

export async function logout() {
  try { localStorage.removeItem("ms_me"); } catch {}
  await signOut(auth);
  location.reload();
}

export function remember(u) {
  try { localStorage.setItem("ms_me", JSON.stringify({ n: u.displayName || "", p: u.photoURL || "" })); } catch {}
}
export function remembered() {
  try { return JSON.parse(localStorage.getItem("ms_me")); } catch { return null; }
}

// All PDFs in one request, cached locally so the next visit opens instantly
export function cachedPdfs() {
  try { return JSON.parse(localStorage.getItem("ms_pdfs2"))?.list || null; } catch { return null; }
}
// Re-download the chapter list at most once an hour per device.
export async function freshPdfs(maxAgeMs = 3600e3) {
  try {
    const c = JSON.parse(localStorage.getItem("ms_pdfs2"));
    if (c?.list?.length && Date.now() - c.at < maxAgeMs) return c.list;
  } catch {}
  return loadPdfs();
}
export function normalise(id, x) {
  return { id, title: String(x.title || "Untitled"), subject: String(x.subject || "other").toLowerCase().trim(),
    cls: String(x.class || x.cls || "10").trim(), url: String(x.url || "") };
}
export function sortPdfs(list) {
  return list.filter(p => p.url).sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "base" }));
}
// The admin panel keeps one "catalog/pdfs" document with every PDF in it,
// so a student visit costs ONE Firestore read however many PDFs there are.
export async function loadPdfs() {
  let list;
  const cat = await getDoc(doc(db, "catalog", "pdfs")).catch(() => null);
  if (cat?.exists() && Array.isArray(cat.data().list)) list = cat.data().list.map(x => normalise(x.id, x));
  else {
    const snap = await getDocs(collection(db, "pdfs"));
    list = snap.docs.map(d => normalise(d.id, d.data()));
  }
  list = sortPdfs(list);
  try { localStorage.setItem("ms_pdfs2", JSON.stringify({ at: Date.now(), list })); } catch {}
  return list;
}

export { auth, db };

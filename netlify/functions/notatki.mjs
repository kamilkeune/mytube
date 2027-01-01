/* Kopia notatek w Netlify Blobs. Dostęp ma tylko osoba zalogowana do Netlify na prywatnej stronie. */
import { getStore } from "@netlify/blobs";

const odp = (dane, status = 200) => Response.json(dane, {status, headers:{"Cache-Control":"private, no-store"}});
const obiekt = v => v && typeof v === "object" && !Array.isArray(v);

export default async (req, context) => {
  /* Gdyby strona stała się publiczna, nikt nie jest zalogowany i notatek nie widać */
  if (!context.user?.id) return odp({blad:"logowanie"}, 401);
  /* Podglądy zmian mają osobny magazyn, żeby testy nie ruszały prawdziwych notatek */
  const magazyn = getStore({name:context.deploy?.context === "production" ? "mytube" : "mytube-podglad", consistency:"strong"});
  const klucz = "stan-" + context.user.id;

  if (req.method === "GET") {
    const w = await magazyn.getWithMetadata(klucz, {type:"json"});
    if (!w) return odp({etag:null, dane:null});
    return odp(new URL(req.url).searchParams.get("mam") === w.etag ? {etag:w.etag, bezZmian:true} : {etag:w.etag, dane:w.data});
  }

  /* application/json nie przejdzie z obcej strony bez zgody przeglądarki */
  if (!(req.headers.get("content-type") || "").startsWith("application/json")) return odp({blad:"format"}, 415);
  let c; try { c = await req.json(); } catch { return odp({blad:"format"}, 400); }
  if (!obiekt(c) || !obiekt(c.dane) || !obiekt(c.dane.notatki) || !obiekt(c.dane.zm)) return odp({blad:"format"}, 400);
  /* Zapis tylko na wersję, którą przeglądarka już widziała. Inaczej najpierw musi połączyć zmiany. */
  const {modified, etag} = await magazyn.setJSON(klucz, c.dane, c.etag ? {onlyIfMatch:String(c.etag)} : {onlyIfNew:true});
  return modified ? odp({etag}) : odp({blad:"nowsza wersja"}, 409);
};

export const config = {path:"/api/notatki", method:["GET", "PUT"]};

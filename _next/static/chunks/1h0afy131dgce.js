(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,77825,97579,17381,16762,21905,a=>{"use strict";var b=a.i(47167),c=a.i(56955);class d{now;getStore(){return this.now}run(a,b){let c=this.now;this.now=a;try{return b()}finally{this.now=c}}exit(a){let b=this.now;this.now=void 0;try{return a()}finally{this.now=b}}}a.s(["f",0,d],97579);var e=a.i(53046),f=a.i(1660),g=a.i(67034),h=a.i(26637),i=a.i(98108);let j="llave.json",k="llave.copia.json";class l extends Error{}let m=g.Buffer.from("PTC1");function n(a,b){let c=(0,i.a)(12),d=(0,i.r)("aes-256-gcm",a,c),e=g.Buffer.concat([d.update(b),d.final()]);return g.Buffer.concat([m,c,d.getAuthTag(),e])}function o(a,b){if(b.length<32||!b.subarray(0,4).equals(m))throw Error("El archivo cifrado está dañado.");let c=(0,i.X)("aes-256-gcm",a,b.subarray(4,16));c.setAuthTag(b.subarray(16,32));try{return g.Buffer.concat([c.update(b.subarray(32)),c.final()])}catch{throw new l("No se pudo abrir: la clave no es o el archivo está dañado.")}}let p=(a,b)=>(0,i.I)("sha256",a).update(b).digest("hex").slice(0,40);function q(a){for(let b of[j,k])try{let c=JSON.parse(e.default.readFileSync(f.default.join(a,b),"utf8"));if(1===c.v&&c.clave&&c.codigo)return c}catch{}return null}let r=a=>({v:a.v,kid:a.kid,clave:a.clave,codigo:a.codigo,at:a.at}),s=globalThis;function t(a){let c,d=q(a);if(!d)return null;if(s.__totalKey?.kid===d.kid)return s.__totalKey.key;let h=null;try{var j;let a,c;d.win&&(j=g.Buffer.from(d.win,"base64"),a="Add-Type -AssemblyName System.Security; $d = [Convert]::FromBase64String([Console]::In.ReadToEnd().Trim()); $e = [Text.Encoding]::UTF8.GetBytes('proyecto-total'); [Console]::Out.Write([Convert]::ToBase64String([Security.Cryptography.ProtectedData]::Unprotect($d, $e, 'CurrentUser')))",c=(0,e.execFileSync)(((...a)=>f.default.join(b.default.env.SystemRoot??"C:\\Windows","System32",...a))("WindowsPowerShell","v1.0","powershell.exe"),["-NoProfile","-NonInteractive","-Command",a],{input:j.toString("base64"),windowsHide:!0,timeout:3e4,stdio:["pipe","pipe","ignore"]}),h=g.Buffer.from(c.toString("utf8").trim(),"base64"))}catch{}if(!h||(c=h,(0,i.Y)("sha256").update("total").update(c).digest("hex").slice(0,16)!==d.kid))throw Error("Windows no pudo abrir la llave de tus datos. Pon tu clave en Ajustes → Tu clave.");return s.__totalKey={kid:d.kid,key:h},h}a.s(["J",0,q,"U",0,k,"a",0,t,"l",0,p,"m",0,n,"o",0,r,"s",0,j,"v",0,o],17381);let u=b.default.env.TOTAL_BACKUP_DIR??f.default.join(e.default.homedir(),"Copias Proyecto Total"),v=/^\d{4}-\d{2}-\d{2} \d{2}-\d{2}-\d{2}$/,w="copia.json";function x(a,b=""){return e.default.readdirSync(f.default.join(a,b),{withFileTypes:!0}).flatMap(c=>{let d=f.default.join(b,c.name);return c.isDirectory()?x(a,d):c.isFile()?[d]:[]})}let y=a=>{let b=a=>String(a).padStart(2,"0");return`${a.getFullYear()}-${b(a.getMonth()+1)}-${b(a.getDate())} ${b(a.getHours())}-${b(a.getMinutes())}-${b(a.getSeconds())}`};function z(a){let b,c="string"==typeof a?new h.G(a,{readOnly:!0}):((b=new h.G(":memory:")).deserialize(a),b);try{let a=c.prepare("PRAGMA integrity_check").get();if("ok"!==a.integrity_check)throw Error("La copia salió dañada.");let b=a=>{try{return c.prepare(`SELECT COUNT(*) AS n FROM ${a}`).get().n}catch{return 0}};return{proyectos:b("projects"),tareas:b("tasks"),piezas:b("content"),notas:b("notes")}}finally{c.close()}}function A(a=u){return e.default.existsSync(a)?e.default.readdirSync(a).filter(a=>v.test(a)).sort().reverse().flatMap(b=>{try{return[{...JSON.parse(e.default.readFileSync(f.default.join(a,b,w),"utf8")),name:b}]}catch{return[]}}):[]}let B=a=>!/^total\.db(-wal|-shm|-journal|\.antes|\.nuevo)?$/.test(a)&&"compartido"!==a.split(f.default.sep)[0]&&a!==j&&a!==k&&!a.endsWith(".nuevo")&&!f.default.basename(a).startsWith("~$");function C(a,b,c,d){e.default.mkdirSync(c,{recursive:!0});let h=A(c)[0],i=new Date;for(;e.default.existsSync(f.default.join(c,y(i)));)i=new Date(i.getTime()+1e3);let k=y(i),l=f.default.join(c,`en curso ${k}`),m=f.default.join(c,k);try{e.default.mkdirSync(l);let m=t(b);if(m){var s,u,v,C,D,E,F,G,H;let t,w,y,A;return I((s={name:k,at:i.toISOString(),why:d},u=((t=g.Buffer.from(a.serialize()))[18]=t[19]=1,t),v=b,C=x(b).filter(B),D=l,E=m,F=r(q(b)),G=h?.locked?f.default.join(c,h.name):null,H=s,e.default.mkdirSync(f.default.join(D,"f"),{recursive:!0}),e.default.writeFileSync(f.default.join(D,j),JSON.stringify(F,null,2)),e.default.writeFileSync(f.default.join(D,"total.bloq"),n(E,u)),w=z(o(E,e.default.readFileSync(f.default.join(D,"total.bloq")))),y=u.length,A=C.map(a=>{let b=f.default.join(v,a),c=e.default.statSync(b),d=a.split(f.default.sep).join("/"),g=p(E,`${d}|${c.size}|${Math.floor(c.mtimeMs/1e3)}`),h=f.default.join(D,"f",g);y+=c.size;let i=!1;if(G)try{e.default.linkSync(f.default.join(G,"f",g),h),i=!0}catch{}return i||e.default.writeFileSync(h,n(E,e.default.readFileSync(b))),{p:d,id:g,size:c.size,mtime:c.mtimeMs}}),e.default.writeFileSync(f.default.join(D,"indice.bloq"),n(E,g.Buffer.from(JSON.stringify(A)))),{...H,files:C.length,bytes:y,counts:w,locked:!0}))}let w=f.default.join(l,"total.db");a.prepare("VACUUM INTO ?").run(w);let y=z(w),A=e.default.statSync(w).size,J=x(b).filter(B);for(let a of J){let d=f.default.join(b,a),g=f.default.join(l,a),i=h&&!h.locked&&f.default.join(c,h.name,a),j=e.default.statSync(d);if(A+=j.size,e.default.mkdirSync(f.default.dirname(g),{recursive:!0}),i)try{let a=e.default.statSync(i);if(a.size===j.size&&2e3>Math.abs(a.mtimeMs-j.mtimeMs)){e.default.linkSync(i,g);continue}}catch{}e.default.copyFileSync(d,g),e.default.utimesSync(g,j.atime,j.mtime)}return I({name:k,at:i.toISOString(),why:d,files:J.length,bytes:A,counts:y})}catch(a){throw e.default.rmSync(l,{recursive:!0,force:!0}),a}function I(a){return e.default.writeFileSync(f.default.join(l,w),JSON.stringify(a,null,2)),e.default.renameSync(l,m),function(a,b){let c,d,g,h=A(a),i=(d=new Set((c=[...h.map(a=>a.name)].sort().reverse()).slice(0,5)),(g=(a,b)=>{let e=new Set;for(let f of c){let c=a(f);if(!e.has(c)){if(e.size>=b)break;e.add(c),d.add(f)}}})(a=>a.slice(0,10),14),g(a=>String(Math.floor((Date.parse(a.slice(0,10))/864e5+3)/7)),8),g(a=>a.slice(0,7),12),d);for(let b of h)i.has(b.name)||e.default.rmSync(f.default.join(a,b.name),{recursive:!0,force:!0});return h.find(a=>a.name===b)}(c,k)}}function D(a,b,c){let d=C(a,b,u,c),g=null,h=a.prepare("SELECT value FROM settings WHERE key = ?").get("backup_extra_dir")?.value||null;if(h)try{if(!e.default.existsSync(h))throw Error("no está conectada");C(a,b,f.default.join(h,"Copias Proyecto Total"),c)}catch(a){g=`La segunda carpeta fall\xf3: ${a instanceof Error?a.message:"error"}.`}return{info:d,extraError:g}}a.s(["A",0,D,"I",0,({info:a,extraError:b})=>`Copia hecha y comprobada: ${a.counts.proyectos} proyectos, ${a.counts.tareas} tareas, ${a.files} archivos.${b?` ${b}`:""}`],16762);let E=()=>!1,F=()=>{throw Error("La base todavía no está lista.")},G=()=>{};a.s(["G",0,F,"U",0,G,"k",0,E],21905);let H=b.default.env.TOTAL_DATA_DIR??f.default.join(b.default.cwd(),"..","data"),I=[`
  CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    emoji TEXT NOT NULL DEFAULT '✨',
    color TEXT NOT NULL DEFAULT 'wine',
    status TEXT NOT NULL DEFAULT 'activo' CHECK (status IN ('idea','activo','pausado','terminado')),
    pinned INTEGER NOT NULL DEFAULT 0,
    due_date TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    due_date TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    done_at TEXT
  );
  CREATE INDEX tasks_project ON tasks(project_id);
  CREATE TABLE notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX notes_project ON notes(project_id);
  `,`
  ALTER TABLE tasks ADD COLUMN important INTEGER NOT NULL DEFAULT 0;
  UPDATE projects SET color = 'peri' WHERE color = 'wine';

  CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);

  CREATE TABLE events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    start_time TEXT,
    end_time TEXT,
    tone TEXT NOT NULL DEFAULT 'sky',
    notes TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'local',
    external_id TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX events_date ON events(date);

  CREATE TABLE library (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT,
    title TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'articulo',
    author TEXT NOT NULL DEFAULT '',
    site TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    image TEXT,
    notes TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pendiente',
    favorite INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE VIRTUAL TABLE library_fts USING fts5(
    title, author, description, notes, tags, site,
    content='library', content_rowid='id', tokenize='unicode61 remove_diacritics 2'
  );
  CREATE TRIGGER library_ai AFTER INSERT ON library BEGIN
    INSERT INTO library_fts(rowid, title, author, description, notes, tags, site)
    VALUES (new.id, new.title, new.author, new.description, new.notes, new.tags, new.site);
  END;
  CREATE TRIGGER library_ad AFTER DELETE ON library BEGIN
    INSERT INTO library_fts(library_fts, rowid, title, author, description, notes, tags, site)
    VALUES ('delete', old.id, old.title, old.author, old.description, old.notes, old.tags, old.site);
  END;
  CREATE TRIGGER library_au AFTER UPDATE ON library BEGIN
    INSERT INTO library_fts(library_fts, rowid, title, author, description, notes, tags, site)
    VALUES ('delete', old.id, old.title, old.author, old.description, old.notes, old.tags, old.site);
    INSERT INTO library_fts(rowid, title, author, description, notes, tags, site)
    VALUES (new.id, new.title, new.author, new.description, new.notes, new.tags, new.site);
  END;

  CREATE TABLE docs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'nota',
    content TEXT NOT NULL DEFAULT '',
    filename TEXT,
    size INTEGER,
    project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE VIRTUAL TABLE docs_fts USING fts5(
    title, content, content='docs', content_rowid='id', tokenize='unicode61 remove_diacritics 2'
  );
  CREATE TRIGGER docs_ai AFTER INSERT ON docs BEGIN
    INSERT INTO docs_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
  END;
  CREATE TRIGGER docs_ad AFTER DELETE ON docs BEGIN
    INSERT INTO docs_fts(docs_fts, rowid, title, content) VALUES ('delete', old.id, old.title, old.content);
  END;
  CREATE TRIGGER docs_au AFTER UPDATE ON docs BEGIN
    INSERT INTO docs_fts(docs_fts, rowid, title, content) VALUES ('delete', old.id, old.title, old.content);
    INSERT INTO docs_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
  END;
  `,`
  ALTER TABLE events ADD COLUMN done INTEGER NOT NULL DEFAULT 0;
  `,`
  CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'otros',
    note TEXT NOT NULL DEFAULT '',
    receipt TEXT,
    ocr_text TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX expenses_date ON expenses(date);
  `,`
  CREATE TABLE areas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '📁',
    tone TEXT NOT NULL DEFAULT 'sky',
    sort INTEGER NOT NULL DEFAULT 0
  );
  INSERT INTO areas (name, emoji, tone, sort) VALUES
    ('\u0043etus', '🐋', 'sky', 1), ('YouTube', '▶️', 'coral', 2), ('Estudios', '🎓', 'butter', 3), ('Personal', '✨', 'mint', 4);

  ALTER TABLE projects ADD COLUMN area_id INTEGER REFERENCES areas(id) ON DELETE SET NULL;
  ALTER TABLE projects ADD COLUMN kind TEXT NOT NULL DEFAULT 'general';
  ALTER TABLE projects ADD COLUMN handle TEXT NOT NULL DEFAULT '';
  UPDATE projects SET area_id = (SELECT id FROM areas WHERE name = 'Personal');

  CREATE TABLE content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    kind TEXT NOT NULL DEFAULT 'post',
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'idea',
    date TEXT,
    url TEXT NOT NULL DEFAULT '',
    image TEXT,
    caption TEXT NOT NULL DEFAULT '',
    script TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX content_project_date ON content(project_id, date);
  `,`
  CREATE TABLE reviews (
    date TEXT PRIMARY KEY,
    mood INTEGER CHECK (mood BETWEEN 1 AND 5),
    wins TEXT NOT NULL DEFAULT '',
    learned TEXT NOT NULL DEFAULT '',
    grateful TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE weeks (
    week TEXT PRIMARY KEY,
    focus TEXT NOT NULL DEFAULT '',
    reflection TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE week_goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    week TEXT NOT NULL,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX week_goals_week ON week_goals(week);
  `,`
  CREATE TABLE habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '🌱',
    tone TEXT NOT NULL DEFAULT 'mint',
    days TEXT NOT NULL DEFAULT '1234567',
    archived INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE habit_logs (
    habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    PRIMARY KEY (habit_id, date)
  ) WITHOUT ROWID;
  CREATE INDEX habit_logs_date ON habit_logs(date);

  CREATE TABLE grids (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    canva_id TEXT UNIQUE,
    month TEXT,
    pages INTEGER,
    image TEXT,
    review TEXT NOT NULL DEFAULT '',
    edited_at TEXT,
    checked_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX grids_project ON grids(project_id);

  CREATE TABLE ai_chats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE ai_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chat_id INTEGER NOT NULL REFERENCES ai_chats(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user','assistant')),
    content TEXT NOT NULL,
    engine TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX ai_messages_chat ON ai_messages(chat_id);
  `,`
  CREATE TABLE \u0063etus_moves (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year INTEGER NOT NULL,
    month INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
    date TEXT,
    category TEXT NOT NULL,
    amount REAL NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    grp TEXT NOT NULL DEFAULT 'Otros',
    income INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX \u0063etus_moves_month ON \u0063etus_moves(month);
  CREATE TABLE \u0063etus_clients (
    name TEXT PRIMARY KEY,
    business TEXT NOT NULL DEFAULT '',
    fee REAL NOT NULL DEFAULT 0,
    pay_days TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT '',
    area TEXT NOT NULL DEFAULT ''
  );
  CREATE TABLE \u0063etus_payments (
    client TEXT NOT NULL,
    month INTEGER NOT NULL,
    amount REAL NOT NULL DEFAULT 0,
    paid INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (client, month)
  );
  `,`
  CREATE TABLE channels (
    project_id INTEGER PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE,
    channel_id TEXT NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    subs INTEGER,
    total_views INTEGER,
    video_count INTEGER,
    synced_at TEXT,
    stats_at TEXT,
    error TEXT
  );
  CREATE TABLE channel_days (
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    subs INTEGER,
    views INTEGER,
    PRIMARY KEY (project_id, date)
  );
  CREATE TABLE yt_videos (
    id TEXT PRIMARY KEY,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    published TEXT NOT NULL,
    short INTEGER NOT NULL DEFAULT 0,
    views INTEGER NOT NULL DEFAULT 0,
    likes INTEGER NOT NULL DEFAULT 0,
    description TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX yt_videos_project ON yt_videos(project_id, published);
  CREATE TABLE yt_stats (
    video_id TEXT NOT NULL REFERENCES yt_videos(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    views INTEGER NOT NULL,
    likes INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (video_id, date)
  );
  `,`
  CREATE TABLE outings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'grabacion',
    project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    client TEXT NOT NULL DEFAULT '',
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    place TEXT NOT NULL DEFAULT '',
    lodging TEXT NOT NULL DEFAULT '',
    lodging_link TEXT NOT NULL DEFAULT '',
    lodging_again TEXT NOT NULL DEFAULT '',
    people TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    charged REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX outings_date ON outings(start_date);
  CREATE TABLE outing_expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    outing_id INTEGER NOT NULL REFERENCES outings(id) ON DELETE CASCADE,
    category TEXT NOT NULL DEFAULT 'otros',
    amount REAL NOT NULL,
    date TEXT,
    note TEXT NOT NULL DEFAULT '',
    sheet_key TEXT UNIQUE
  );
  CREATE INDEX outing_expenses_outing ON outing_expenses(outing_id);
  CREATE TABLE outing_files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    outing_id INTEGER NOT NULL REFERENCES outings(id) ON DELETE CASCADE,
    file TEXT NOT NULL
  );

  CREATE TABLE subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner TEXT NOT NULL DEFAULT 'personal',
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '🔁',
    amount REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'DOP',
    cycle TEXT NOT NULL DEFAULT 'mensual',
    day INTEGER,
    month INTEGER,
    paid_from TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'activa',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE subscription_payments (
    subscription_id INTEGER NOT NULL REFERENCES subscriptions(id) ON DELETE CASCADE,
    due TEXT NOT NULL,
    paid_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    PRIMARY KEY (subscription_id, due)
  );

  CREATE TABLE bookings (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    type_name TEXT NOT NULL,
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    name TEXT NOT NULL,
    company TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    place TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    meet TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'confirmada',
    told_at TEXT,
    created_at TEXT NOT NULL
  );
  CREATE INDEX bookings_date ON bookings(date);

  CREATE TABLE update_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    target TEXT NOT NULL,
    state TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    auto INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX update_log_target ON update_log(target, id);
  CREATE TABLE update_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    target TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    done_at TEXT
  );
  `,`
  CREATE TABLE collections (
    client TEXT NOT NULL,
    year INTEGER NOT NULL,
    month INTEGER NOT NULL,
    state TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    PRIMARY KEY (client, year, month)
  );
  CREATE TABLE collection_clients (client TEXT PRIMARY KEY, phone TEXT NOT NULL DEFAULT '', asked_at TEXT);
  ALTER TABLE outings ADD COLUMN draft INTEGER NOT NULL DEFAULT 0;
  `,`
  CREATE TABLE books (
    library_id INTEGER PRIMARY KEY REFERENCES library(id) ON DELETE CASCADE,
    filename TEXT NOT NULL,
    size INTEGER NOT NULL DEFAULT 0,
    pages INTEGER NOT NULL DEFAULT 0,
    days INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE book_texts (
    library_id INTEGER NOT NULL REFERENCES books(library_id) ON DELETE CASCADE,
    key TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '',
    text TEXT NOT NULL,
    PRIMARY KEY (library_id, key)
  );
  `,`
  CREATE TABLE bible_marks (
    id INTEGER PRIMARY KEY,
    color TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  CREATE TABLE ledgers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '💼',
    tone TEXT NOT NULL DEFAULT 'peri',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE ledger_moves (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ledger_id INTEGER NOT NULL REFERENCES ledgers(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    title TEXT NOT NULL,
    amount REAL NOT NULL,
    income INTEGER NOT NULL DEFAULT 1,
    paid INTEGER NOT NULL DEFAULT 1,
    note TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX ledger_moves_date ON ledger_moves(ledger_id, date);
  ALTER TABLE expenses ADD COLUMN ledger TEXT NOT NULL DEFAULT 'personal';
  `,`
  CREATE TABLE ai_actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL,
    action TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    changes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  CREATE TABLE contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    tone TEXT NOT NULL DEFAULT 'coral',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE shares (
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'editar',
    parts TEXT NOT NULL DEFAULT '{}',
    PRIMARY KEY (project_id, contact_id)
  );
  CREATE TABLE spaces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '💼',
    tone TEXT NOT NULL DEFAULT 'sky',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE space_contacts (
    space_id INTEGER NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    PRIMARY KEY (space_id, contact_id)
  );
  CREATE TABLE outbox (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  ALTER TABLE expenses ADD COLUMN account TEXT NOT NULL DEFAULT '';
  ALTER TABLE ledger_moves ADD COLUMN account TEXT NOT NULL DEFAULT '';
  ALTER TABLE ledger_moves ADD COLUMN debt TEXT NOT NULL DEFAULT '';
  ALTER TABLE subscription_payments ADD COLUMN amount REAL;
  ALTER TABLE collections ADD COLUMN amount REAL;
  CREATE TABLE money_apart (ref TEXT PRIMARY KEY);
  `,`
  UPDATE collections SET amount = (SELECT fee FROM \u0063etus_clients WHERE name = client) WHERE amount IS NULL AND state = 'pagado';
  `,`
  ALTER TABLE contacts ADD COLUMN person TEXT;
  ALTER TABLE contacts ADD COLUMN keys TEXT;
  ALTER TABLE contacts ADD COLUMN state TEXT NOT NULL DEFAULT 'nuevo';
  ALTER TABLE outbox ADD COLUMN sent_at TEXT;
  ALTER TABLE outbox ADD COLUMN error TEXT;
  CREATE TABLE contact_requests (person TEXT PRIMARY KEY, name TEXT NOT NULL, code TEXT NOT NULL, keys TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
  CREATE TABLE inbox (
    id TEXT PRIMARY KEY,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    sent_at TEXT NOT NULL,
    received_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  CREATE TABLE things (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    mine INTEGER NOT NULL DEFAULT 0,
    owner TEXT,
    project_id INTEGER,
    space_id INTEGER,
    role TEXT NOT NULL DEFAULT 'editar',
    parts TEXT NOT NULL DEFAULT '[]',
    keys TEXT NOT NULL DEFAULT '{}',
    sent TEXT NOT NULL DEFAULT '{}',
    since TEXT,
    rev INTEGER NOT NULL DEFAULT 0,
    name TEXT NOT NULL DEFAULT '',
    emoji TEXT NOT NULL DEFAULT '💼',
    tone TEXT NOT NULL DEFAULT 'sky',
    members TEXT NOT NULL DEFAULT '[]',
    seen INTEGER NOT NULL DEFAULT 0,
    error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE thing_projects (project_id INTEGER PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE, thing TEXT NOT NULL REFERENCES things(id) ON DELETE CASCADE);
  CREATE TABLE thing_rows (
    thing TEXT NOT NULL REFERENCES things(id) ON DELETE CASCADE,
    uid TEXT NOT NULL,
    type TEXT NOT NULL,
    local_id INTEGER,
    rev INTEGER NOT NULL DEFAULT 0,
    base TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (thing, uid)
  );
  CREATE INDEX thing_rows_local ON thing_rows(thing, type, local_id);
  CREATE TABLE thing_files (
    thing TEXT NOT NULL REFERENCES things(id) ON DELETE CASCADE,
    uid TEXT NOT NULL,
    folder TEXT NOT NULL,
    file TEXT NOT NULL,
    stamp TEXT NOT NULL DEFAULT '',
    part TEXT NOT NULL,
    up INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (thing, uid)
  );
  CREATE TABLE comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    content_id INTEGER REFERENCES content(id) ON DELETE CASCADE,
    name TEXT NOT NULL DEFAULT '',
    mine INTEGER NOT NULL DEFAULT 1,
    text TEXT NOT NULL,
    seen INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX comments_project ON comments(project_id);
  ALTER TABLE space_contacts ADD COLUMN role TEXT NOT NULL DEFAULT 'editar';
  `,`
  ALTER TABLE docs ADD COLUMN tone TEXT NOT NULL DEFAULT '';
  ALTER TABLE docs ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE habits ADD COLUMN target INTEGER NOT NULL DEFAULT 1;
  ALTER TABLE habits ADD COLUMN moment TEXT NOT NULL DEFAULT '';
  ALTER TABLE habit_logs ADD COLUMN count INTEGER NOT NULL DEFAULT 1;
  `,`
  ALTER TABLE tasks ADD COLUMN repeat TEXT NOT NULL DEFAULT '';
  ALTER TABLE tasks ADD COLUMN repeat_day INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE tasks ADD COLUMN next_id INTEGER;
  ALTER TABLE events ADD COLUMN series INTEGER;
  CREATE TRIGGER task_repeat_day AFTER UPDATE OF due_date, repeat ON tasks
  WHEN NEW.repeat <> '' AND (NEW.due_date IS NOT OLD.due_date OR NEW.repeat IS NOT OLD.repeat)
  BEGIN
    UPDATE tasks SET repeat_day = CAST(strftime('%d', COALESCE(NEW.due_date, date('now','localtime'))) AS INTEGER) WHERE id = NEW.id;
  END;
  -- Al marcarla, nace la siguiente: siempre despu\xe9s de hoy, aunque se haya hecho tarde
  CREATE TRIGGER task_next AFTER UPDATE OF done ON tasks
  WHEN NEW.done = 1 AND OLD.done = 0 AND NEW.repeat <> ''
  BEGIN
    INSERT INTO tasks (project_id, title, important, repeat, repeat_day, due_date)
    SELECT NEW.project_id, NEW.title, NEW.important, NEW.repeat, rd,
      CASE NEW.repeat
        WHEN 'dia' THEN max(date(d, '+1 day'), date(h, '+1 day'))
        WHEN 'semana' THEN date(d, '+' || (7 * max(1, CAST(julianday(h) - julianday(d) AS INTEGER) / 7 + 1)) || ' days')
        ELSE date(first, '+' || (min(rd, CAST(strftime('%d', date(first, '+1 month', '-1 day')) AS INTEGER)) - 1) || ' days')
      END
    FROM (SELECT d, h, rd, date(d, 'start of month', '+' || CASE NEW.repeat
        WHEN 'mes' THEN max(1, (CAST(strftime('%Y', h) AS INTEGER) - CAST(strftime('%Y', d) AS INTEGER)) * 12 + CAST(strftime('%m', h) AS INTEGER) - CAST(strftime('%m', d) AS INTEGER)
          + (min(rd, CAST(strftime('%d', date(h, 'start of month', '+1 month', '-1 day')) AS INTEGER)) <= CAST(strftime('%d', h) AS INTEGER)))
        ELSE 12 * max(1, CAST(strftime('%Y', h) AS INTEGER) - CAST(strftime('%Y', d) AS INTEGER) + (strftime('%m-%d', d) <= strftime('%m-%d', h)))
      END || ' months') AS first
      FROM (SELECT COALESCE(NEW.due_date, date('now','localtime')) AS d, date('now','localtime') AS h,
        CASE WHEN NEW.repeat_day > 0 THEN NEW.repeat_day ELSE CAST(strftime('%d', COALESCE(NEW.due_date, date('now','localtime'))) AS INTEGER) END AS rd));
    UPDATE tasks SET next_id = last_insert_rowid() WHERE id = NEW.id;
  END;
  CREATE TRIGGER task_undo AFTER UPDATE OF done ON tasks
  WHEN NEW.done = 0 AND OLD.done = 1 AND OLD.next_id IS NOT NULL
  BEGIN
    DELETE FROM tasks WHERE id = OLD.next_id AND done = 0;
    UPDATE tasks SET next_id = NULL WHERE id = NEW.id;
  END;

  CREATE TABLE feeds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    url TEXT NOT NULL UNIQUE,
    tone TEXT NOT NULL DEFAULT 'teal',
    total INTEGER NOT NULL DEFAULT 0,
    synced_at TEXT,
    error TEXT
  );
  CREATE TABLE follows (
    channel_id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    synced_at TEXT,
    error TEXT
  );
  CREATE TABLE follow_videos (
    id TEXT PRIMARY KEY,
    channel_id TEXT NOT NULL REFERENCES follows(channel_id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    published TEXT NOT NULL,
    short INTEGER NOT NULL DEFAULT 0,
    seen INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX follow_videos_date ON follow_videos(published);
  `,`
  CREATE TABLE mirror (
    uid TEXT PRIMARY KEY,
    db TEXT NOT NULL DEFAULT 'm',
    tabla TEXT NOT NULL,
    clave TEXT,
    alias TEXT,
    rev INTEGER NOT NULL DEFAULT 0,
    base TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX mirror_row ON mirror(db, tabla, clave);
  `,`
  CREATE TABLE trash (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    tabla TEXT NOT NULL,
    fila INTEGER,
    data TEXT NOT NULL DEFAULT '',
    extra TEXT NOT NULL DEFAULT '',
    pc INTEGER NOT NULL DEFAULT 0,
    deleted_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX trash_date ON trash(deleted_at);
  `,`
  CREATE TABLE rooms (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL DEFAULT 'sala',
    mine INTEGER NOT NULL DEFAULT 0,
    owner TEXT NOT NULL,
    me TEXT NOT NULL,
    contact_id INTEGER REFERENCES contacts(id) ON DELETE SET NULL,
    name TEXT NOT NULL DEFAULT '',
    emoji TEXT NOT NULL DEFAULT '🎙️',
    tone TEXT NOT NULL DEFAULT 'sky',
    people TEXT NOT NULL DEFAULT '[]',
    llave TEXT NOT NULL DEFAULT '',
    signal TEXT NOT NULL DEFAULT '',
    closed INTEGER NOT NULL DEFAULT 0,
    head TEXT NOT NULL DEFAULT '',
    head_rev INTEGER NOT NULL DEFAULT 0,
    sent TEXT NOT NULL DEFAULT '{}',
    rev INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE room_people (
    room TEXT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    PRIMARY KEY (room, contact_id)
  );
  CREATE TABLE messages (
    id TEXT PRIMARY KEY,
    room TEXT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    author TEXT NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    kind TEXT NOT NULL DEFAULT 'texto',
    text TEXT NOT NULL,
    at TEXT NOT NULL,
    rev INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX messages_room ON messages(room, at);
  CREATE TABLE room_reads (room TEXT PRIMARY KEY, at TEXT NOT NULL);
  `,`
  ALTER TABLE habits ADD COLUMN remind INTEGER NOT NULL DEFAULT 1;
  ALTER TABLE habits ADD COLUMN question TEXT NOT NULL DEFAULT '';
  ALTER TABLE habits ADD COLUMN times TEXT NOT NULL DEFAULT '';
  ALTER TABLE habits ADD COLUMN again INTEGER NOT NULL DEFAULT 60;
  ALTER TABLE habits ADD COLUMN wait TEXT NOT NULL DEFAULT '';
  ALTER TABLE rooms ADD COLUMN state TEXT NOT NULL DEFAULT '';
  CREATE TABLE cycle_days (
    date TEXT PRIMARY KEY,
    flow TEXT NOT NULL DEFAULT '',
    mood TEXT NOT NULL DEFAULT '',
    signs TEXT NOT NULL DEFAULT '',
    pain INTEGER NOT NULL DEFAULT 0,
    energy INTEGER NOT NULL DEFAULT 0,
    sleep REAL,
    note TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  CREATE TABLE businesses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '💼',
    tone TEXT NOT NULL DEFAULT 'teal',
    kind TEXT NOT NULL DEFAULT 'servicios',
    brand TEXT NOT NULL DEFAULT '{}',
    rules TEXT NOT NULL DEFAULT '{}',
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    also TEXT NOT NULL DEFAULT '',
    emoji TEXT NOT NULL DEFAULT '🙂',
    tone TEXT NOT NULL DEFAULT 'sky',
    stage TEXT NOT NULL DEFAULT 'interesado',
    level INTEGER NOT NULL DEFAULT 1,
    plan TEXT NOT NULL DEFAULT '{}',
    phone TEXT NOT NULL DEFAULT '',
    about TEXT NOT NULL DEFAULT '',
    checked_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX clients_business ON clients(business_id);
  CREATE TABLE client_checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    level INTEGER NOT NULL,
    yes INTEGER NOT NULL,
    total INTEGER NOT NULL,
    moved INTEGER NOT NULL DEFAULT 0,
    answers TEXT NOT NULL DEFAULT '{}'
  );
  CREATE TABLE metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    followers INTEGER, reach INTEGER, interactions INTEGER, saves INTEGER, comments INTEGER, messages INTEGER,
    source TEXT NOT NULL DEFAULT '',
    UNIQUE (client_id, date)
  );
  CREATE TABLE people (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    contact_id INTEGER REFERENCES contacts(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    does TEXT NOT NULL DEFAULT '',
    tone TEXT NOT NULL DEFAULT 'lilac',
    fits INTEGER NOT NULL DEFAULT 10
  );
  CREATE TABLE work (
    task_id INTEGER PRIMARY KEY REFERENCES tasks(id) ON DELETE CASCADE,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    client_id INTEGER REFERENCES clients(id) ON DELETE SET NULL,
    person_id INTEGER REFERENCES people(id) ON DELETE SET NULL,
    content_id INTEGER REFERENCES content(id) ON DELETE SET NULL,
    after_id INTEGER REFERENCES tasks(id) ON DELETE SET NULL,
    kind TEXT NOT NULL DEFAULT 'tarea',
    wait TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    chases INTEGER NOT NULL DEFAULT 0,
    chased_at TEXT,
    other INTEGER NOT NULL DEFAULT 0,
    flow TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX work_business ON work(business_id);
  CREATE TABLE papers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    client_id INTEGER REFERENCES clients(id) ON DELETE SET NULL,
    kind TEXT NOT NULL DEFAULT 'factura',
    number TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'borrador',
    data TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    client_id INTEGER REFERENCES clients(id) ON DELETE SET NULL,
    paper_id INTEGER REFERENCES papers(id) ON DELETE SET NULL,
    kind TEXT NOT NULL DEFAULT 'otro',
    title TEXT NOT NULL,
    brief TEXT NOT NULL DEFAULT '',
    folder TEXT NOT NULL DEFAULT '',
    state TEXT NOT NULL DEFAULT 'enviado',
    result TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    done_at TEXT
  );
  CREATE VIEW my_tasks AS SELECT * FROM tasks WHERE id NOT IN (SELECT task_id FROM work WHERE other = 1);
  `,`
  CREATE TABLE learned (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    said TEXT NOT NULL,
    means TEXT NOT NULL DEFAULT '',
    part TEXT NOT NULL DEFAULT '',
    uses INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    last_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    UNIQUE (kind, said, part)
  );
  `,`
  ALTER TABLE projects ADD COLUMN biz TEXT NOT NULL DEFAULT '';
  CREATE TABLE partners (
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    whole INTEGER NOT NULL DEFAULT 1,
    clients TEXT NOT NULL DEFAULT '[]',
    role TEXT NOT NULL DEFAULT 'editar',
    parts TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    PRIMARY KEY (business_id, contact_id)
  );
  CREATE TABLE socials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    network TEXT NOT NULL,
    url TEXT NOT NULL,
    handle TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    followers INTEGER, posts INTEGER, likes INTEGER, views INTEGER,
    checked_at TEXT,
    error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX socials_client ON socials(client_id);
  CREATE TABLE social_days (
    social_id INTEGER NOT NULL REFERENCES socials(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    followers INTEGER, posts INTEGER, likes INTEGER, views INTEGER,
    PRIMARY KEY (social_id, date)
  );
  `,`
  ALTER TABLE projects ADD COLUMN business_id INTEGER REFERENCES businesses(id) ON DELETE SET NULL;
  UPDATE projects SET business_id = (SELECT k.business_id FROM clients k WHERE k.project_id = projects.id ORDER BY k.id LIMIT 1)
    WHERE id IN (SELECT project_id FROM clients WHERE project_id IS NOT NULL);
  UPDATE projects SET business_id = (SELECT b.id FROM businesses b JOIN areas a ON lower(trim(a.name)) = lower(trim(b.name)) WHERE a.id = projects.area_id ORDER BY b.id LIMIT 1)
    WHERE business_id IS NULL AND kind != 'estudio';
  CREATE INDEX projects_business ON projects(business_id);
  `,`
  ALTER TABLE businesses ADD COLUMN ledger TEXT NOT NULL DEFAULT '';
  ALTER TABLE businesses ADD COLUMN money_project INTEGER;
  ALTER TABLE partners ADD COLUMN money INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE ledgers ADD COLUMN project_id INTEGER;
  ALTER TABLE ledgers ADD COLUMN snap TEXT NOT NULL DEFAULT '';
  UPDATE businesses SET ledger = '\u0063etus' WHERE lower(trim(name)) = '\u0063etus' AND id = (SELECT MIN(id) FROM businesses WHERE lower(trim(name)) = '\u0063etus');
  `,`
  CREATE TABLE money_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ledger TEXT NOT NULL,
    kind TEXT NOT NULL,
    name TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT '',
    balance REAL NOT NULL DEFAULT 0,
    top REAL NOT NULL DEFAULT 0,
    day INTEGER NOT NULL DEFAULT 0,
    cut INTEGER NOT NULL DEFAULT 0,
    fee REAL NOT NULL DEFAULT 0,
    note TEXT NOT NULL DEFAULT '',
    date TEXT,
    since TEXT NOT NULL DEFAULT (date('now','localtime')),
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX money_items_ledger ON money_items(ledger, kind);
  `,`
  CREATE TABLE libros (
    n INTEGER PRIMARY KEY AUTOINCREMENT,
    id TEXT NOT NULL UNIQUE,
    owner TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'ver',
    keys TEXT NOT NULL DEFAULT '{}',
    inner TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    emoji TEXT NOT NULL DEFAULT '💼',
    tone TEXT NOT NULL DEFAULT 'teal',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  `,`
  CREATE TABLE passages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    src TEXT NOT NULL,
    ref INTEGER NOT NULL,
    title TEXT NOT NULL,
    page INTEGER,
    label TEXT NOT NULL DEFAULT '',
    text TEXT NOT NULL
  );
  CREATE INDEX passages_src ON passages(src, ref);
  CREATE VIRTUAL TABLE passages_fts USING fts5(title, text, content='passages', content_rowid='id', tokenize='unicode61 remove_diacritics 2');
  CREATE TRIGGER passages_ai AFTER INSERT ON passages BEGIN INSERT INTO passages_fts(rowid, title, text) VALUES (new.id, new.title, new.text); END;
  CREATE TRIGGER passages_ad AFTER DELETE ON passages BEGIN INSERT INTO passages_fts(passages_fts, rowid, title, text) VALUES ('delete', old.id, old.title, old.text); END;
  `,`
  CREATE TABLE ugc_brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    url TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    niche TEXT NOT NULL DEFAULT '',
    contact TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT '',
    stage TEXT NOT NULL DEFAULT 'aplicar',
    follow_up TEXT,
    deal TEXT NOT NULL DEFAULT '{}',
    notes TEXT NOT NULL DEFAULT '',
    moved_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX ugc_brands_business ON ugc_brands(business_id, stage);
  CREATE TABLE ugc_products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    brand_id INTEGER REFERENCES ugc_brands(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    value REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'USD',
    give_back INTEGER NOT NULL DEFAULT 0,
    tracking TEXT NOT NULL DEFAULT '',
    carrier TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'camino',
    arrived TEXT,
    seen TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE TABLE ugc_platforms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    url TEXT NOT NULL DEFAULT '',
    fee REAL NOT NULL DEFAULT 0,
    pays TEXT NOT NULL DEFAULT '',
    dr INTEGER NOT NULL DEFAULT -1,
    status TEXT NOT NULL DEFAULT 'quiero',
    note TEXT NOT NULL DEFAULT ''
  );
  CREATE TABLE ugc_portfolio (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL DEFAULT '',
    brand TEXT NOT NULL DEFAULT '',
    niche TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0
  );
  `,`
  CREATE TABLE ugc_scripts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    brand_id INTEGER REFERENCES ugc_brands(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    format TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'borrador',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  ALTER TABLE ugc_products ADD COLUMN history TEXT NOT NULL DEFAULT '[]';
  ALTER TABLE ugc_portfolio ADD COLUMN image TEXT NOT NULL DEFAULT '';
  ALTER TABLE ugc_portfolio ADD COLUMN views INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE ugc_portfolio ADD COLUMN platform TEXT NOT NULL DEFAULT '';
  `,`
  ALTER TABLE docs ADD COLUMN pin_date TEXT;
  ALTER TABLE docs ADD COLUMN board_x REAL;
  ALTER TABLE docs ADD COLUMN board_y REAL;
  `,`
  CREATE TABLE mail_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account TEXT NOT NULL,
    thread TEXT NOT NULL,
    subject TEXT NOT NULL DEFAULT '',
    sender TEXT NOT NULL DEFAULT '',
    kind TEXT NOT NULL,
    item_id INTEGER,
    title TEXT NOT NULL DEFAULT '',
    auto INTEGER NOT NULL DEFAULT 0,
    seen INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX mail_links_thread ON mail_links(account, thread);
  CREATE TABLE mail_done (account TEXT NOT NULL, thread TEXT NOT NULL, rule TEXT NOT NULL, at TEXT NOT NULL DEFAULT (datetime('now','localtime')), PRIMARY KEY (account, thread, rule));
  `,`
  ALTER TABLE events ADD COLUMN g_account TEXT;
  ALTER TABLE events ADD COLUMN g_calendar TEXT;
  ALTER TABLE events ADD COLUMN g_event TEXT;
  ALTER TABLE events ADD COLUMN g_write INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE events ADD COLUMN g_name TEXT;
  `,`
  DROP VIEW my_tasks;
  CREATE VIEW my_tasks AS SELECT t.*, (SELECT m.account || '/' || m.thread FROM mail_links m WHERE m.kind = 'tarea' AND m.item_id = t.id ORDER BY m.id DESC LIMIT 1) AS mail_ref FROM tasks t WHERE t.id NOT IN (SELECT task_id FROM work WHERE other = 1);
  `,`
  ALTER TABLE ledger_moves ADD COLUMN sheet_state TEXT;
  ALTER TABLE expenses ADD COLUMN sheet_state TEXT;
  UPDATE ledger_moves SET sheet_state = 'antes';
  UPDATE expenses SET sheet_state = 'antes';
  `,`
  CREATE TABLE templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    kind TEXT NOT NULL DEFAULT 'factura',
    name TEXT NOT NULL DEFAULT '',
    fav INTEGER NOT NULL DEFAULT 0,
    data TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  ALTER TABLE papers ADD COLUMN template_id INTEGER REFERENCES templates(id) ON DELETE SET NULL;
  `,`
  CREATE TABLE project_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    label TEXT NOT NULL DEFAULT '',
    data TEXT NOT NULL DEFAULT '{}',
    checked_at TEXT,
    error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );
  CREATE INDEX project_links_project ON project_links(project_id);
  CREATE TABLE link_secrets (
    link_id INTEGER PRIMARY KEY REFERENCES project_links(id) ON DELETE CASCADE,
    data TEXT NOT NULL DEFAULT '{}'
  );
  CREATE TABLE project_stats (
    project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    network TEXT NOT NULL DEFAULT '',
    metric TEXT NOT NULL,
    value REAL NOT NULL,
    source TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (project_id, date, network, metric)
  );
  CREATE TABLE insights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT NOT NULL UNIQUE,
    area TEXT NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    text TEXT NOT NULL DEFAULT '',
    href TEXT NOT NULL DEFAULT '',
    task TEXT NOT NULL DEFAULT '',
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    seen INTEGER NOT NULL DEFAULT 0,
    done INTEGER NOT NULL DEFAULT 0
  );
  `],J=f.default.join(H,"archivos"),K=f.default.join(H,"libros"),L=f.default.join(H,"recibos"),M=f.default.join(H,"contenido"),N=f.default.join(H,"parrillas"),O=f.default.join(H,"salidas"),P="compartido",Q=a=>Number(a)>=1e9;function R(a,b=!0){let{user_version:d}=a.prepare("PRAGMA user_version").get();for(let b=d;b<I.length;b++){a.exec("BEGIN IMMEDIATE");try{if(a.prepare("PRAGMA user_version").get().user_version>b){a.exec("ROLLBACK");continue}a.exec(I[b]),a.exec(`PRAGMA user_version = ${b+1}`),a.exec("COMMIT")}catch(b){throw a.exec("ROLLBACK"),b}}b&&(0,c.loadPrefs)(a)}let S=globalThis,T=S.__totalDb??(S.__totalDb=function(){e.default.mkdirSync(H,{recursive:!0});let a=F(),{user_version:b}=a.prepare("PRAGMA user_version").get();if(b>1&&b<I.length)try{D(a,H,"antes de actualizar la app")}catch(a){console.error("[copias]",a instanceof Error?a.message:a)}return R(a),0===b&&a.exec("UPDATE areas SET name = 'Trabajo', emoji = '💼' WHERE name = '\u0043etus'; UPDATE areas SET name = 'Contenido', emoji = '🎬' WHERE name = 'YouTube';"),a}()),U=S.__totalBase??=new d,V=new Proxy(T,{get(a,b){let c=U.getStore()??a,d=Reflect.get(c,b);return"function"==typeof d?d.bind(c):d}}),W=globalThis,X=()=>W.__totalShared??(W.__totalShared=function(){e.default.mkdirSync(f.default.join(H,P),{recursive:!0});let a=F();if(R(a,!1),E()&&!E())try{G()}catch(a){console.error("[compartir]",a instanceof Error?a.message:a)}let b=a.prepare("SELECT 1 FROM sqlite_sequence WHERE name = ? AND seq >= ?");for(let c of["projects","tasks","notes","content","grids","outings","outing_expenses","outing_files","comments","things"])b.get(c,1e9)||(a.prepare("DELETE FROM sqlite_sequence WHERE name = ?").run(c),a.prepare("INSERT INTO sqlite_sequence (name, seq) VALUES (?, ?)").run(c,1e9));return a}());a.s(["BOOKS_DIR",0,K,"CONTENT_DIR",0,M,"DATA_DIR",0,H,"FILES_DIR",0,J,"GRIDS_DIR",0,N,"OUTINGS_DIR",0,O,"RECEIPTS_DIR",0,L,"SHARED",0,P,"at",0,a=>Q(a)?X():V,"atOnce",0,function(a,b){a.exec("BEGIN IMMEDIATE");try{let c=b();return a.exec("COMMIT"),c}catch(b){throw a.exec("ROLLBACK"),b}},"db",0,V,"elsewhere",0,()=>!!U.getStore(),"folderOf",0,(a,b)=>Q(b)?f.default.join(H,P,f.default.basename(a)):a,"isForeign",0,Q,"migrate",0,R,"onBase",0,(a,b)=>U.run(a,b),"shared",0,X],77825)}]);
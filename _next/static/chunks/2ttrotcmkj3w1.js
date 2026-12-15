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
  `],J=f.default.join(H,"archivos"),K=f.default.join(H,"libros"),L=f.default.join(H,"recibos"),M=f.default.join(H,"contenido"),N=f.default.join(H,"parrillas"),O=f.default.join(H,"salidas"),P="compartido",Q=a=>Number(a)>=1e9;function R(a,b=!0){let{user_version:d}=a.prepare("PRAGMA user_version").get();for(let b=d;b<I.length;b++){a.exec("BEGIN IMMEDIATE");try{if(a.prepare("PRAGMA user_version").get().user_version>b){a.exec("ROLLBACK");continue}a.exec(I[b]),a.exec(`PRAGMA user_version = ${b+1}`),a.exec("COMMIT")}catch(b){throw a.exec("ROLLBACK"),b}}b&&(0,c.loadPrefs)(a)}let S=globalThis,T=S.__totalDb??(S.__totalDb=function(){e.default.mkdirSync(H,{recursive:!0});let a=F(),{user_version:b}=a.prepare("PRAGMA user_version").get();if(b>1&&b<I.length)try{D(a,H,"antes de actualizar la app")}catch(a){console.error("[copias]",a instanceof Error?a.message:a)}return R(a),0===b&&a.exec("UPDATE areas SET name = 'Trabajo', emoji = '💼' WHERE name = '\u0043etus'; UPDATE areas SET name = 'Contenido', emoji = '🎬' WHERE name = 'YouTube';"),a}()),U=S.__totalBase??=new d,V=new Proxy(T,{get(a,b){let c=U.getStore()??a,d=Reflect.get(c,b);return"function"==typeof d?d.bind(c):d}}),W=globalThis,X=()=>W.__totalShared??(W.__totalShared=function(){e.default.mkdirSync(f.default.join(H,P),{recursive:!0});let a=F();if(R(a,!1),E()&&!E())try{G()}catch(a){console.error("[compartir]",a instanceof Error?a.message:a)}let b=a.prepare("SELECT 1 FROM sqlite_sequence WHERE name = ? AND seq >= ?");for(let c of["projects","tasks","notes","content","grids","outings","outing_expenses","outing_files","comments","things"])b.get(c,1e9)||(a.prepare("DELETE FROM sqlite_sequence WHERE name = ?").run(c),a.prepare("INSERT INTO sqlite_sequence (name, seq) VALUES (?, ?)").run(c,1e9));return a}());a.s(["BOOKS_DIR",0,K,"CONTENT_DIR",0,M,"DATA_DIR",0,H,"FILES_DIR",0,J,"GRIDS_DIR",0,N,"OUTINGS_DIR",0,O,"RECEIPTS_DIR",0,L,"SHARED",0,P,"at",0,a=>Q(a)?X():V,"atOnce",0,function(a,b){a.exec("BEGIN IMMEDIATE");try{let c=b();return a.exec("COMMIT"),c}catch(b){throw a.exec("ROLLBACK"),b}},"db",0,V,"elsewhere",0,()=>!!U.getStore(),"folderOf",0,(a,b)=>Q(b)?f.default.join(H,P,f.default.basename(a)):a,"isForeign",0,Q,"migrate",0,R,"onBase",0,(a,b)=>U.run(a,b),"shared",0,X],77825)},67034,(a,b,c)=>{var d={872:function(a,b){"use strict";b.byteLength=function(a){var b=i(a),c=b[0],d=b[1];return(c+d)*3/4-d},b.toByteArray=function(a){var b,c,f=i(a),g=f[0],h=f[1],j=new e((g+h)*3/4-h),k=0,l=h>0?g-4:g;for(c=0;c<l;c+=4)b=d[a.charCodeAt(c)]<<18|d[a.charCodeAt(c+1)]<<12|d[a.charCodeAt(c+2)]<<6|d[a.charCodeAt(c+3)],j[k++]=b>>16&255,j[k++]=b>>8&255,j[k++]=255&b;return 2===h&&(b=d[a.charCodeAt(c)]<<2|d[a.charCodeAt(c+1)]>>4,j[k++]=255&b),1===h&&(b=d[a.charCodeAt(c)]<<10|d[a.charCodeAt(c+1)]<<4|d[a.charCodeAt(c+2)]>>2,j[k++]=b>>8&255,j[k++]=255&b),j},b.fromByteArray=function(a){for(var b,d=a.length,e=d%3,f=[],g=0,h=d-e;g<h;g+=16383)f.push(function(a,b,d){for(var e,f=[],g=b;g<d;g+=3)e=(a[g]<<16&0xff0000)+(a[g+1]<<8&65280)+(255&a[g+2]),f.push(c[e>>18&63]+c[e>>12&63]+c[e>>6&63]+c[63&e]);return f.join("")}(a,g,g+16383>h?h:g+16383));return 1===e?f.push(c[(b=a[d-1])>>2]+c[b<<4&63]+"=="):2===e&&f.push(c[(b=(a[d-2]<<8)+a[d-1])>>10]+c[b>>4&63]+c[b<<2&63]+"="),f.join("")};for(var c=[],d=[],e="u">typeof Uint8Array?Uint8Array:Array,f="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",g=0,h=f.length;g<h;++g)c[g]=f[g],d[f.charCodeAt(g)]=g;function i(a){var b=a.length;if(b%4>0)throw Error("Invalid string. Length must be a multiple of 4");var c=a.indexOf("=");-1===c&&(c=b);var d=c===b?0:4-c%4;return[c,d]}d[45]=62,d[95]=63},230:function(a,b,c){"use strict";var d=c(872),e=c(321),f="function"==typeof Symbol&&"function"==typeof Symbol.for?Symbol.for("nodejs.util.inspect.custom"):null;function g(a){if(a>0x7fffffff)throw RangeError('The value "'+a+'" is invalid for option "size"');var b=new Uint8Array(a);return Object.setPrototypeOf(b,h.prototype),b}function h(a,b,c){if("number"==typeof a){if("string"==typeof b)throw TypeError('The "string" argument must be of type string. Received type number');return k(a)}return i(a,b,c)}function i(a,b,c){if("string"==typeof a){var d=a,e=b;if(("string"!=typeof e||""===e)&&(e="utf8"),!h.isEncoding(e))throw TypeError("Unknown encoding: "+e);var f=0|n(d,e),i=g(f),j=i.write(d,e);return j!==f&&(i=i.slice(0,j)),i}if(ArrayBuffer.isView(a))return l(a);if(null==a)throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof a);if(D(a,ArrayBuffer)||a&&D(a.buffer,ArrayBuffer)||"u">typeof SharedArrayBuffer&&(D(a,SharedArrayBuffer)||a&&D(a.buffer,SharedArrayBuffer)))return function(a,b,c){var d;if(b<0||a.byteLength<b)throw RangeError('"offset" is outside of buffer bounds');if(a.byteLength<b+(c||0))throw RangeError('"length" is outside of buffer bounds');return Object.setPrototypeOf(d=void 0===b&&void 0===c?new Uint8Array(a):void 0===c?new Uint8Array(a,b):new Uint8Array(a,b,c),h.prototype),d}(a,b,c);if("number"==typeof a)throw TypeError('The "value" argument must not be of type number. Received type number');var k=a.valueOf&&a.valueOf();if(null!=k&&k!==a)return h.from(k,b,c);var o=function(a){if(h.isBuffer(a)){var b=0|m(a.length),c=g(b);return 0===c.length||a.copy(c,0,0,b),c}return void 0!==a.length?"number"!=typeof a.length||function(a){return a!=a}(a.length)?g(0):l(a):"Buffer"===a.type&&Array.isArray(a.data)?l(a.data):void 0}(a);if(o)return o;if("u">typeof Symbol&&null!=Symbol.toPrimitive&&"function"==typeof a[Symbol.toPrimitive])return h.from(a[Symbol.toPrimitive]("string"),b,c);throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof a)}function j(a){if("number"!=typeof a)throw TypeError('"size" argument must be of type number');if(a<0)throw RangeError('The value "'+a+'" is invalid for option "size"')}function k(a){return j(a),g(a<0?0:0|m(a))}function l(a){for(var b=a.length<0?0:0|m(a.length),c=g(b),d=0;d<b;d+=1)c[d]=255&a[d];return c}b.Buffer=h,b.SlowBuffer=function(a){return+a!=a&&(a=0),h.alloc(+a)},b.INSPECT_MAX_BYTES=50,b.kMaxLength=0x7fffffff,h.TYPED_ARRAY_SUPPORT=function(){try{var a=new Uint8Array(1),b={foo:function(){return 42}};return Object.setPrototypeOf(b,Uint8Array.prototype),Object.setPrototypeOf(a,b),42===a.foo()}catch(a){return!1}}(),!h.TYPED_ARRAY_SUPPORT&&"u">typeof console&&"function"==typeof console.error&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."),Object.defineProperty(h.prototype,"parent",{enumerable:!0,get:function(){if(h.isBuffer(this))return this.buffer}}),Object.defineProperty(h.prototype,"offset",{enumerable:!0,get:function(){if(h.isBuffer(this))return this.byteOffset}}),h.poolSize=8192,h.from=function(a,b,c){return i(a,b,c)},Object.setPrototypeOf(h.prototype,Uint8Array.prototype),Object.setPrototypeOf(h,Uint8Array),h.alloc=function(a,b,c){return(j(a),a<=0)?g(a):void 0!==b?"string"==typeof c?g(a).fill(b,c):g(a).fill(b):g(a)},h.allocUnsafe=function(a){return k(a)},h.allocUnsafeSlow=function(a){return k(a)};function m(a){if(a>=0x7fffffff)throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");return 0|a}function n(a,b){if(h.isBuffer(a))return a.length;if(ArrayBuffer.isView(a)||D(a,ArrayBuffer))return a.byteLength;if("string"!=typeof a)throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof a);var c=a.length,d=arguments.length>2&&!0===arguments[2];if(!d&&0===c)return 0;for(var e=!1;;)switch(b){case"ascii":case"latin1":case"binary":return c;case"utf8":case"utf-8":return z(a).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return 2*c;case"hex":return c>>>1;case"base64":return B(a).length;default:if(e)return d?-1:z(a).length;b=(""+b).toLowerCase(),e=!0}}function o(a,b,c){var e,f,g,h=!1;if((void 0===b||b<0)&&(b=0),b>this.length||((void 0===c||c>this.length)&&(c=this.length),c<=0||(c>>>=0)<=(b>>>=0)))return"";for(a||(a="utf8");;)switch(a){case"hex":return function(a,b,c){var d=a.length;(!b||b<0)&&(b=0),(!c||c<0||c>d)&&(c=d);for(var e="",f=b;f<c;++f)e+=E[a[f]];return e}(this,b,c);case"utf8":case"utf-8":return s(this,b,c);case"ascii":return function(a,b,c){var d="";c=Math.min(a.length,c);for(var e=b;e<c;++e)d+=String.fromCharCode(127&a[e]);return d}(this,b,c);case"latin1":case"binary":return function(a,b,c){var d="";c=Math.min(a.length,c);for(var e=b;e<c;++e)d+=String.fromCharCode(a[e]);return d}(this,b,c);case"base64":return e=this,f=b,g=c,0===f&&g===e.length?d.fromByteArray(e):d.fromByteArray(e.slice(f,g));case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return function(a,b,c){for(var d=a.slice(b,c),e="",f=0;f<d.length;f+=2)e+=String.fromCharCode(d[f]+256*d[f+1]);return e}(this,b,c);default:if(h)throw TypeError("Unknown encoding: "+a);a=(a+"").toLowerCase(),h=!0}}function p(a,b,c){var d=a[b];a[b]=a[c],a[c]=d}function q(a,b,c,d,e){var f;if(0===a.length)return -1;if("string"==typeof c?(d=c,c=0):c>0x7fffffff?c=0x7fffffff:c<-0x80000000&&(c=-0x80000000),(f=c*=1)!=f&&(c=e?0:a.length-1),c<0&&(c=a.length+c),c>=a.length)if(e)return -1;else c=a.length-1;else if(c<0)if(!e)return -1;else c=0;if("string"==typeof b&&(b=h.from(b,d)),h.isBuffer(b))return 0===b.length?-1:r(a,b,c,d,e);if("number"==typeof b){if(b&=255,"function"==typeof Uint8Array.prototype.indexOf)if(e)return Uint8Array.prototype.indexOf.call(a,b,c);else return Uint8Array.prototype.lastIndexOf.call(a,b,c);return r(a,[b],c,d,e)}throw TypeError("val must be string, number or Buffer")}function r(a,b,c,d,e){var f,g=1,h=a.length,i=b.length;if(void 0!==d&&("ucs2"===(d=String(d).toLowerCase())||"ucs-2"===d||"utf16le"===d||"utf-16le"===d)){if(a.length<2||b.length<2)return -1;g=2,h/=2,i/=2,c/=2}function j(a,b){return 1===g?a[b]:a.readUInt16BE(b*g)}if(e){var k=-1;for(f=c;f<h;f++)if(j(a,f)===j(b,-1===k?0:f-k)){if(-1===k&&(k=f),f-k+1===i)return k*g}else -1!==k&&(f-=f-k),k=-1}else for(c+i>h&&(c=h-i),f=c;f>=0;f--){for(var l=!0,m=0;m<i;m++)if(j(a,f+m)!==j(b,m)){l=!1;break}if(l)return f}return -1}h.isBuffer=function(a){return null!=a&&!0===a._isBuffer&&a!==h.prototype},h.compare=function(a,b){if(D(a,Uint8Array)&&(a=h.from(a,a.offset,a.byteLength)),D(b,Uint8Array)&&(b=h.from(b,b.offset,b.byteLength)),!h.isBuffer(a)||!h.isBuffer(b))throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(a===b)return 0;for(var c=a.length,d=b.length,e=0,f=Math.min(c,d);e<f;++e)if(a[e]!==b[e]){c=a[e],d=b[e];break}return c<d?-1:+(d<c)},h.isEncoding=function(a){switch(String(a).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},h.concat=function(a,b){if(!Array.isArray(a))throw TypeError('"list" argument must be an Array of Buffers');if(0===a.length)return h.alloc(0);if(void 0===b)for(c=0,b=0;c<a.length;++c)b+=a[c].length;var c,d=h.allocUnsafe(b),e=0;for(c=0;c<a.length;++c){var f=a[c];if(D(f,Uint8Array)&&(f=h.from(f)),!h.isBuffer(f))throw TypeError('"list" argument must be an Array of Buffers');f.copy(d,e),e+=f.length}return d},h.byteLength=n,h.prototype._isBuffer=!0,h.prototype.swap16=function(){var a=this.length;if(a%2!=0)throw RangeError("Buffer size must be a multiple of 16-bits");for(var b=0;b<a;b+=2)p(this,b,b+1);return this},h.prototype.swap32=function(){var a=this.length;if(a%4!=0)throw RangeError("Buffer size must be a multiple of 32-bits");for(var b=0;b<a;b+=4)p(this,b,b+3),p(this,b+1,b+2);return this},h.prototype.swap64=function(){var a=this.length;if(a%8!=0)throw RangeError("Buffer size must be a multiple of 64-bits");for(var b=0;b<a;b+=8)p(this,b,b+7),p(this,b+1,b+6),p(this,b+2,b+5),p(this,b+3,b+4);return this},h.prototype.toString=function(){var a=this.length;return 0===a?"":0==arguments.length?s(this,0,a):o.apply(this,arguments)},h.prototype.toLocaleString=h.prototype.toString,h.prototype.equals=function(a){if(!h.isBuffer(a))throw TypeError("Argument must be a Buffer");return this===a||0===h.compare(this,a)},h.prototype.inspect=function(){var a="",c=b.INSPECT_MAX_BYTES;return a=this.toString("hex",0,c).replace(/(.{2})/g,"$1 ").trim(),this.length>c&&(a+=" ... "),"<Buffer "+a+">"},f&&(h.prototype[f]=h.prototype.inspect),h.prototype.compare=function(a,b,c,d,e){if(D(a,Uint8Array)&&(a=h.from(a,a.offset,a.byteLength)),!h.isBuffer(a))throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof a);if(void 0===b&&(b=0),void 0===c&&(c=a?a.length:0),void 0===d&&(d=0),void 0===e&&(e=this.length),b<0||c>a.length||d<0||e>this.length)throw RangeError("out of range index");if(d>=e&&b>=c)return 0;if(d>=e)return -1;if(b>=c)return 1;if(b>>>=0,c>>>=0,d>>>=0,e>>>=0,this===a)return 0;for(var f=e-d,g=c-b,i=Math.min(f,g),j=this.slice(d,e),k=a.slice(b,c),l=0;l<i;++l)if(j[l]!==k[l]){f=j[l],g=k[l];break}return f<g?-1:+(g<f)},h.prototype.includes=function(a,b,c){return -1!==this.indexOf(a,b,c)},h.prototype.indexOf=function(a,b,c){return q(this,a,b,c,!0)},h.prototype.lastIndexOf=function(a,b,c){return q(this,a,b,c,!1)};function s(a,b,c){c=Math.min(a.length,c);for(var d=[],e=b;e<c;){var f,g,h,i,j=a[e],k=null,l=j>239?4:j>223?3:j>191?2:1;if(e+l<=c)switch(l){case 1:j<128&&(k=j);break;case 2:(192&(f=a[e+1]))==128&&(i=(31&j)<<6|63&f)>127&&(k=i);break;case 3:f=a[e+1],g=a[e+2],(192&f)==128&&(192&g)==128&&(i=(15&j)<<12|(63&f)<<6|63&g)>2047&&(i<55296||i>57343)&&(k=i);break;case 4:f=a[e+1],g=a[e+2],h=a[e+3],(192&f)==128&&(192&g)==128&&(192&h)==128&&(i=(15&j)<<18|(63&f)<<12|(63&g)<<6|63&h)>65535&&i<1114112&&(k=i)}null===k?(k=65533,l=1):k>65535&&(k-=65536,d.push(k>>>10&1023|55296),k=56320|1023&k),d.push(k),e+=l}var m=d,n=m.length;if(n<=4096)return String.fromCharCode.apply(String,m);for(var o="",p=0;p<n;)o+=String.fromCharCode.apply(String,m.slice(p,p+=4096));return o}function t(a,b,c){if(a%1!=0||a<0)throw RangeError("offset is not uint");if(a+b>c)throw RangeError("Trying to access beyond buffer length")}function u(a,b,c,d,e,f){if(!h.isBuffer(a))throw TypeError('"buffer" argument must be a Buffer instance');if(b>e||b<f)throw RangeError('"value" argument is out of bounds');if(c+d>a.length)throw RangeError("Index out of range")}function v(a,b,c,d,e,f){if(c+d>a.length||c<0)throw RangeError("Index out of range")}function w(a,b,c,d,f){return b*=1,c>>>=0,f||v(a,b,c,4,34028234663852886e22,-34028234663852886e22),e.write(a,b,c,d,23,4),c+4}function x(a,b,c,d,f){return b*=1,c>>>=0,f||v(a,b,c,8,17976931348623157e292,-17976931348623157e292),e.write(a,b,c,d,52,8),c+8}h.prototype.write=function(a,b,c,d){if(void 0===b)d="utf8",c=this.length,b=0;else if(void 0===c&&"string"==typeof b)d=b,c=this.length,b=0;else if(isFinite(b))b>>>=0,isFinite(c)?(c>>>=0,void 0===d&&(d="utf8")):(d=c,c=void 0);else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");var e,f,g,h,i,j,k,l,m=this.length-b;if((void 0===c||c>m)&&(c=m),a.length>0&&(c<0||b<0)||b>this.length)throw RangeError("Attempt to write outside buffer bounds");d||(d="utf8");for(var n=!1;;)switch(d){case"hex":return function(a,b,c,d){c=Number(c)||0;var e=a.length-c;d?(d=Number(d))>e&&(d=e):d=e;var f=b.length;d>f/2&&(d=f/2);for(var g=0;g<d;++g){var h,i=parseInt(b.substr(2*g,2),16);if((h=i)!=h)break;a[c+g]=i}return g}(this,a,b,c);case"utf8":case"utf-8":return e=b,f=c,C(z(a,this.length-e),this,e,f);case"ascii":return g=b,h=c,C(A(a),this,g,h);case"latin1":case"binary":return function(a,b,c,d){return C(A(b),a,c,d)}(this,a,b,c);case"base64":return i=b,j=c,C(B(a),this,i,j);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return k=b,l=c,C(function(a,b){for(var c,d,e=[],f=0;f<a.length&&!((b-=2)<0);++f)d=(c=a.charCodeAt(f))>>8,e.push(c%256),e.push(d);return e}(a,this.length-k),this,k,l);default:if(n)throw TypeError("Unknown encoding: "+d);d=(""+d).toLowerCase(),n=!0}},h.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},h.prototype.slice=function(a,b){var c=this.length;a=~~a,b=void 0===b?c:~~b,a<0?(a+=c)<0&&(a=0):a>c&&(a=c),b<0?(b+=c)<0&&(b=0):b>c&&(b=c),b<a&&(b=a);var d=this.subarray(a,b);return Object.setPrototypeOf(d,h.prototype),d},h.prototype.readUIntLE=function(a,b,c){a>>>=0,b>>>=0,c||t(a,b,this.length);for(var d=this[a],e=1,f=0;++f<b&&(e*=256);)d+=this[a+f]*e;return d},h.prototype.readUIntBE=function(a,b,c){a>>>=0,b>>>=0,c||t(a,b,this.length);for(var d=this[a+--b],e=1;b>0&&(e*=256);)d+=this[a+--b]*e;return d},h.prototype.readUInt8=function(a,b){return a>>>=0,b||t(a,1,this.length),this[a]},h.prototype.readUInt16LE=function(a,b){return a>>>=0,b||t(a,2,this.length),this[a]|this[a+1]<<8},h.prototype.readUInt16BE=function(a,b){return a>>>=0,b||t(a,2,this.length),this[a]<<8|this[a+1]},h.prototype.readUInt32LE=function(a,b){return a>>>=0,b||t(a,4,this.length),(this[a]|this[a+1]<<8|this[a+2]<<16)+0x1000000*this[a+3]},h.prototype.readUInt32BE=function(a,b){return a>>>=0,b||t(a,4,this.length),0x1000000*this[a]+(this[a+1]<<16|this[a+2]<<8|this[a+3])},h.prototype.readIntLE=function(a,b,c){a>>>=0,b>>>=0,c||t(a,b,this.length);for(var d=this[a],e=1,f=0;++f<b&&(e*=256);)d+=this[a+f]*e;return d>=(e*=128)&&(d-=Math.pow(2,8*b)),d},h.prototype.readIntBE=function(a,b,c){a>>>=0,b>>>=0,c||t(a,b,this.length);for(var d=b,e=1,f=this[a+--d];d>0&&(e*=256);)f+=this[a+--d]*e;return f>=(e*=128)&&(f-=Math.pow(2,8*b)),f},h.prototype.readInt8=function(a,b){return(a>>>=0,b||t(a,1,this.length),128&this[a])?-((255-this[a]+1)*1):this[a]},h.prototype.readInt16LE=function(a,b){a>>>=0,b||t(a,2,this.length);var c=this[a]|this[a+1]<<8;return 32768&c?0xffff0000|c:c},h.prototype.readInt16BE=function(a,b){a>>>=0,b||t(a,2,this.length);var c=this[a+1]|this[a]<<8;return 32768&c?0xffff0000|c:c},h.prototype.readInt32LE=function(a,b){return a>>>=0,b||t(a,4,this.length),this[a]|this[a+1]<<8|this[a+2]<<16|this[a+3]<<24},h.prototype.readInt32BE=function(a,b){return a>>>=0,b||t(a,4,this.length),this[a]<<24|this[a+1]<<16|this[a+2]<<8|this[a+3]},h.prototype.readFloatLE=function(a,b){return a>>>=0,b||t(a,4,this.length),e.read(this,a,!0,23,4)},h.prototype.readFloatBE=function(a,b){return a>>>=0,b||t(a,4,this.length),e.read(this,a,!1,23,4)},h.prototype.readDoubleLE=function(a,b){return a>>>=0,b||t(a,8,this.length),e.read(this,a,!0,52,8)},h.prototype.readDoubleBE=function(a,b){return a>>>=0,b||t(a,8,this.length),e.read(this,a,!1,52,8)},h.prototype.writeUIntLE=function(a,b,c,d){if(a*=1,b>>>=0,c>>>=0,!d){var e=Math.pow(2,8*c)-1;u(this,a,b,c,e,0)}var f=1,g=0;for(this[b]=255&a;++g<c&&(f*=256);)this[b+g]=a/f&255;return b+c},h.prototype.writeUIntBE=function(a,b,c,d){if(a*=1,b>>>=0,c>>>=0,!d){var e=Math.pow(2,8*c)-1;u(this,a,b,c,e,0)}var f=c-1,g=1;for(this[b+f]=255&a;--f>=0&&(g*=256);)this[b+f]=a/g&255;return b+c},h.prototype.writeUInt8=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,1,255,0),this[b]=255&a,b+1},h.prototype.writeUInt16LE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,2,65535,0),this[b]=255&a,this[b+1]=a>>>8,b+2},h.prototype.writeUInt16BE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,2,65535,0),this[b]=a>>>8,this[b+1]=255&a,b+2},h.prototype.writeUInt32LE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,4,0xffffffff,0),this[b+3]=a>>>24,this[b+2]=a>>>16,this[b+1]=a>>>8,this[b]=255&a,b+4},h.prototype.writeUInt32BE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,4,0xffffffff,0),this[b]=a>>>24,this[b+1]=a>>>16,this[b+2]=a>>>8,this[b+3]=255&a,b+4},h.prototype.writeIntLE=function(a,b,c,d){if(a*=1,b>>>=0,!d){var e=Math.pow(2,8*c-1);u(this,a,b,c,e-1,-e)}var f=0,g=1,h=0;for(this[b]=255&a;++f<c&&(g*=256);)a<0&&0===h&&0!==this[b+f-1]&&(h=1),this[b+f]=(a/g|0)-h&255;return b+c},h.prototype.writeIntBE=function(a,b,c,d){if(a*=1,b>>>=0,!d){var e=Math.pow(2,8*c-1);u(this,a,b,c,e-1,-e)}var f=c-1,g=1,h=0;for(this[b+f]=255&a;--f>=0&&(g*=256);)a<0&&0===h&&0!==this[b+f+1]&&(h=1),this[b+f]=(a/g|0)-h&255;return b+c},h.prototype.writeInt8=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,1,127,-128),a<0&&(a=255+a+1),this[b]=255&a,b+1},h.prototype.writeInt16LE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,2,32767,-32768),this[b]=255&a,this[b+1]=a>>>8,b+2},h.prototype.writeInt16BE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,2,32767,-32768),this[b]=a>>>8,this[b+1]=255&a,b+2},h.prototype.writeInt32LE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,4,0x7fffffff,-0x80000000),this[b]=255&a,this[b+1]=a>>>8,this[b+2]=a>>>16,this[b+3]=a>>>24,b+4},h.prototype.writeInt32BE=function(a,b,c){return a*=1,b>>>=0,c||u(this,a,b,4,0x7fffffff,-0x80000000),a<0&&(a=0xffffffff+a+1),this[b]=a>>>24,this[b+1]=a>>>16,this[b+2]=a>>>8,this[b+3]=255&a,b+4},h.prototype.writeFloatLE=function(a,b,c){return w(this,a,b,!0,c)},h.prototype.writeFloatBE=function(a,b,c){return w(this,a,b,!1,c)},h.prototype.writeDoubleLE=function(a,b,c){return x(this,a,b,!0,c)},h.prototype.writeDoubleBE=function(a,b,c){return x(this,a,b,!1,c)},h.prototype.copy=function(a,b,c,d){if(!h.isBuffer(a))throw TypeError("argument should be a Buffer");if(c||(c=0),d||0===d||(d=this.length),b>=a.length&&(b=a.length),b||(b=0),d>0&&d<c&&(d=c),d===c||0===a.length||0===this.length)return 0;if(b<0)throw RangeError("targetStart out of bounds");if(c<0||c>=this.length)throw RangeError("Index out of range");if(d<0)throw RangeError("sourceEnd out of bounds");d>this.length&&(d=this.length),a.length-b<d-c&&(d=a.length-b+c);var e=d-c;if(this===a&&"function"==typeof Uint8Array.prototype.copyWithin)this.copyWithin(b,c,d);else if(this===a&&c<b&&b<d)for(var f=e-1;f>=0;--f)a[f+b]=this[f+c];else Uint8Array.prototype.set.call(a,this.subarray(c,d),b);return e},h.prototype.fill=function(a,b,c,d){if("string"==typeof a){if("string"==typeof b?(d=b,b=0,c=this.length):"string"==typeof c&&(d=c,c=this.length),void 0!==d&&"string"!=typeof d)throw TypeError("encoding must be a string");if("string"==typeof d&&!h.isEncoding(d))throw TypeError("Unknown encoding: "+d);if(1===a.length){var e,f=a.charCodeAt(0);("utf8"===d&&f<128||"latin1"===d)&&(a=f)}}else"number"==typeof a?a&=255:"boolean"==typeof a&&(a=Number(a));if(b<0||this.length<b||this.length<c)throw RangeError("Out of range index");if(c<=b)return this;if(b>>>=0,c=void 0===c?this.length:c>>>0,a||(a=0),"number"==typeof a)for(e=b;e<c;++e)this[e]=a;else{var g=h.isBuffer(a)?a:h.from(a,d),i=g.length;if(0===i)throw TypeError('The value "'+a+'" is invalid for argument "value"');for(e=0;e<c-b;++e)this[e+b]=g[e%i]}return this};var y=/[^+/0-9A-Za-z-_]/g;function z(a,b){b=b||1/0;for(var c,d=a.length,e=null,f=[],g=0;g<d;++g){if((c=a.charCodeAt(g))>55295&&c<57344){if(!e){if(c>56319||g+1===d){(b-=3)>-1&&f.push(239,191,189);continue}e=c;continue}if(c<56320){(b-=3)>-1&&f.push(239,191,189),e=c;continue}c=(e-55296<<10|c-56320)+65536}else e&&(b-=3)>-1&&f.push(239,191,189);if(e=null,c<128){if((b-=1)<0)break;f.push(c)}else if(c<2048){if((b-=2)<0)break;f.push(c>>6|192,63&c|128)}else if(c<65536){if((b-=3)<0)break;f.push(c>>12|224,c>>6&63|128,63&c|128)}else if(c<1114112){if((b-=4)<0)break;f.push(c>>18|240,c>>12&63|128,c>>6&63|128,63&c|128)}else throw Error("Invalid code point")}return f}function A(a){for(var b=[],c=0;c<a.length;++c)b.push(255&a.charCodeAt(c));return b}function B(a){return d.toByteArray(function(a){if((a=(a=a.split("=")[0]).trim().replace(y,"")).length<2)return"";for(;a.length%4!=0;)a+="=";return a}(a))}function C(a,b,c,d){for(var e=0;e<d&&!(e+c>=b.length)&&!(e>=a.length);++e)b[e+c]=a[e];return e}function D(a,b){return a instanceof b||null!=a&&null!=a.constructor&&null!=a.constructor.name&&a.constructor.name===b.name}var E=function(){for(var a="0123456789abcdef",b=Array(256),c=0;c<16;++c)for(var d=16*c,e=0;e<16;++e)b[d+e]=a[c]+a[e];return b}()},321:function(a,b){b.read=function(a,b,c,d,e){var f,g,h=8*e-d-1,i=(1<<h)-1,j=i>>1,k=-7,l=c?e-1:0,m=c?-1:1,n=a[b+l];for(l+=m,f=n&(1<<-k)-1,n>>=-k,k+=h;k>0;f=256*f+a[b+l],l+=m,k-=8);for(g=f&(1<<-k)-1,f>>=-k,k+=d;k>0;g=256*g+a[b+l],l+=m,k-=8);if(0===f)f=1-j;else{if(f===i)return g?0/0:(n?-1:1)*2e308;g+=Math.pow(2,d),f-=j}return(n?-1:1)*g*Math.pow(2,f-d)},b.write=function(a,b,c,d,e,f){var g,h,i,j=8*f-e-1,k=(1<<j)-1,l=k>>1,m=5960464477539062e-23*(23===e),n=d?0:f-1,o=d?1:-1,p=+(b<0||0===b&&1/b<0);for(isNaN(b=Math.abs(b))||1/0===b?(h=+!!isNaN(b),g=k):(g=Math.floor(Math.log(b)/Math.LN2),b*(i=Math.pow(2,-g))<1&&(g--,i*=2),g+l>=1?b+=m/i:b+=m*Math.pow(2,1-l),b*i>=2&&(g++,i/=2),g+l>=k?(h=0,g=k):g+l>=1?(h=(b*i-1)*Math.pow(2,e),g+=l):(h=b*Math.pow(2,l-1)*Math.pow(2,e),g=0));e>=8;a[c+n]=255&h,n+=o,h/=256,e-=8);for(g=g<<e|h,j+=e;j>0;a[c+n]=255&g,n+=o,g/=256,j-=8);a[c+n-o]|=128*p}}},e={};function f(a){var b=e[a];if(void 0!==b)return b.exports;var c=e[a]={exports:{}},g=!0;try{d[a](c,c.exports,f),g=!1}finally{g&&delete e[a]}return c.exports}f.ab="/ROOT/node_modules/next/dist/compiled/buffer/",b.exports=f(230)}]);
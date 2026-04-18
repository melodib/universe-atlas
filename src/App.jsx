import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { DIMS, ORIGINS, buildTree } from "./data/footwear";

// ════════════════════════════════════════════════
// THEME
// ════════════════════════════════════════════════
const C = { bg:"#0a0a0f",surface:"#12121a",surfaceHover:"#1a1a26",surfaceActive:"#22222f",border:"#2a2a3a",borderLight:"#3a3a4f",text:"#e8e6e1",textMuted:"#8a8896",textDim:"#5a586a",accent:"#c9a87c",accentBg:"rgba(201,168,124,0.08)",danger:"#c45c5c",dangerBg:"rgba(196,92,92,0.1)",tagBg:"rgba(201,168,124,0.12)",tagBorder:"rgba(201,168,124,0.25)",propBg:"rgba(108,135,168,0.10)",propBorder:"rgba(108,135,168,0.25)",propColor:"#8aa8c4",metaBg:"rgba(168,140,108,0.08)",metaBorder:"rgba(168,140,108,0.25)",metaColor:"#c49b6c" };
const pillBtn={background:"none",border:`1px solid ${C.borderLight}`,borderRadius:20,color:C.textMuted,fontFamily:"'DM Sans',sans-serif",fontSize:12,padding:"6px 14px",cursor:"pointer"};
const actionBtn={background:C.surfaceHover,border:`1px solid ${C.border}`,borderRadius:8,color:C.textMuted,fontFamily:"'DM Sans',sans-serif",fontSize:12,padding:"7px 12px",cursor:"pointer"};
const tagStyle={fontFamily:"'DM Sans',sans-serif",fontSize:11,padding:"3px 8px",borderRadius:4,background:C.tagBg,color:C.textMuted,border:"none",whiteSpace:"nowrap"};
const propStyle={fontFamily:"'DM Sans',sans-serif",fontSize:11,padding:"3px 8px",borderRadius:4,background:C.propBg,color:C.propColor,border:"none",whiteSpace:"nowrap"};
const metaStyle={fontFamily:"'DM Sans',sans-serif",fontSize:11,padding:"3px 8px",borderRadius:4,background:C.metaBg,color:C.metaColor,border:`1px solid ${C.metaBorder}`,whiteSpace:"nowrap"};
const inputStyle={width:"100%",boxSizing:"border-box",background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 12px",color:C.text,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:"none"};
const labelStyle={display:"block",fontFamily:"'DM Sans',sans-serif",fontSize:11,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4,marginTop:10};

// ════════════════════════════════════════════════
// DATA INIT
// ════════════════════════════════════════════════
const buildData = () => {
  const categories = buildTree();
  const allTags = new Set();
  const walk = items => { for (const i of items) { (i.tags||[]).forEach(t => allTags.add(t)); if (i.children) walk(i.children); } };
  walk(categories);
  ["Athleisure","Gorpcore","Outdoorsy","Minimalist","Streetwear","Hip-Hop","Skater","Grunge","Preppy","Old Money","Retro","Disco","Dark Academia","Quiet Luxury","British","Mod","Indie","Punk","Goth","Military","Utilitarian","Workwear","Rugged","Lumberjack","Biker","Americana","Western","Coastal Cowgirl","Equestrian","Rock","Glam","Avant-Garde","Bohemian","Cottagecore","Country","New England","Techwear","Classic","Dandy","Black Tie","Corporate","Ivy League","Italian","Mediterranean","Coastal","Folk","Normcore","Casual","Greco-Roman","70s","Beach","Vintage","Coquette","Old Hollywood","Y2K","Power Dressing","Rococo","Art","Balletcore","Parisian","Lolita","Elegant","Boudoir","Scandinavian","Dutch","Japanese","Traditional","South Asian","Mexican","Eastern European","Historical","Moroccan","North African","Balkan","Greek","Broadway","Spanish","Dramatic","Theatre","Industrial","Futuristic","Renaissance","Medieval","Armor","Gothic","Classical","Smart Casual","Victorian","Baroque","Rockabilly","Teddy Boy","Alternative","60s","Steampunk","Celtic","Cozy","Ski","Jazz Age","Indigenous","Nautical","Sustainable","Irish","Heritage"].forEach(t => allTags.add(t));
  return { categories, allTags: [...allTags].sort(), properties: {} };
};

// flatten all nodes (with path info) for cross-axis views
const flattenAll = (items, path = []) => {
  const out = [];
  for (const i of items) {
    out.push({ ...i, breadcrumb: path, pathIds: path.map(p => p.id) });
    if (i.children) out.push(...flattenAll(i.children, [...path, { id: i.id, name: i.name }]));
  }
  return out;
};

// factory to create a bare node for manual additions
let _ac = 0;
const newNode = (name) => ({ id: "u" + (_ac++).toString(36), name, children: [], tags: [], origin: null, era: null, description: null, aliases: [] });

// ════════════════════════════════════════════════
// APP
// ════════════════════════════════════════════════
function App() {
  const [data, setData] = useState(null);
  const [path, setPath] = useState([]);
  const [sel, setSel] = useState(null);
  const [modal, setModal] = useState(null);
  const [tagFilter, setTagFilter] = useState(null);
  const [propFilter, setPropFilter] = useState({});
  const [sq, setSq] = useState("");
  const [sr, setSr] = useState([]);
  const [panel, setPanel] = useState(null);
  const [propEdit, setPropEdit] = useState(null);
  const [viewMode, setViewMode] = useState("tree"); // tree | origin | era

  useEffect(() => { (async () => { try { const s = await window.storage.get("tax-v5"); if (s?.value) setData(JSON.parse(s.value)); else { const d = buildData(); setData(d); await window.storage.set("tax-v5", JSON.stringify(d)); } } catch { setData(buildData()); } })(); }, []);

  const save = useCallback(async d => { setData(d); try { await window.storage.set("tax-v5", JSON.stringify(d)); } catch {} }, []);
  const getNode = useCallback((items, p) => { let nd = null, list = items; for (const s of p) { nd = list.find(i => i.id === s); if (!nd) return null; list = nd.children || []; } return nd; }, []);

  const matchesProps = useCallback((nodeId) => {
    if (!data || Object.keys(propFilter).length === 0) return true;
    const np = data.properties?.[nodeId] || {};
    return Object.entries(propFilter).every(([dim, val]) => (np[dim] || []).includes(val));
  }, [data, propFilter]);

  const filterByPropDeep = useCallback((items) => {
    if (Object.keys(propFilter).length === 0) return items;
    let r = [];
    for (const item of items) {
      const cr = filterByPropDeep(item.children || []);
      if (matchesProps(item.id) || cr.length > 0) r.push({ ...item, children: cr.length > 0 ? cr : item.children });
    }
    return r;
  }, [propFilter, matchesProps]);

  const getCurrent = useCallback(() => {
    if (!data) return [];
    let items = data.categories;
    for (const s of path) { const f = items.find(i => i.id === s); if (!f) return []; items = f.children || []; }
    if (tagFilter) { const fT = (items, tag) => { let r = []; for (const i of items) { const cr = fT(i.children || [], tag); if ((i.tags || []).includes(tag) || cr.length > 0) r.push({ ...i, children: cr.length > 0 ? cr : i.children }); } return r; }; items = fT(items, tagFilter); }
    if (Object.keys(propFilter).length > 0) items = filterByPropDeep(items);
    return items;
  }, [data, path, tagFilter, propFilter, filterByPropDeep]);

  // flattened for cross-axis views
  const flat = useMemo(() => data ? flattenAll(data.categories) : [], [data]);
  const byOrigin = useMemo(() => {
    const g = {};
    for (const n of flat) { if (n.origin) { (g[n.origin] ||= []).push(n); } }
    return g;
  }, [flat]);
  const byEra = useMemo(() => {
    const g = {};
    for (const n of flat) { if (n.era) { (g[n.era] ||= []).push(n); } }
    return g;
  }, [flat]);

  const search = useCallback(q => {
    if (!data || !q.trim()) { setSr([]); return; }
    const ql = q.toLowerCase(), res = [];
    const w = (items, crumbs, pids) => {
      for (const i of items) {
        const mn = i.name.toLowerCase().includes(ql);
        const mt = (i.tags || []).some(t => t.toLowerCase().includes(ql));
        const mp = Object.values(data.properties?.[i.id] || {}).flat().some(v => v.toLowerCase().includes(ql));
        const ma = (i.aliases || []).some(a => a.toLowerCase().includes(ql));
        const md = (i.description || "").toLowerCase().includes(ql);
        const mo = (i.origin || "").toLowerCase().includes(ql);
        const me = (i.era || "").toLowerCase().includes(ql);
        if (mn || mt || mp || ma || md || mo || me) res.push({ ...i, breadcrumb: crumbs, pathIds: pids });
        if (i.children) w(i.children, [...crumbs, i.name], [...pids, i.id]);
      }
    };
    w(data.categories, [], []); setSr(res);
  }, [data]);

  const mod = useCallback((pp, action) => { const nd = JSON.parse(JSON.stringify(data)); let items = nd.categories; for (const s of pp) { const f = items.find(i => i.id === s); if (!f) return; items = f.children; } action(items); save(nd); }, [data, save]);

  // Deep find + mutate by ID (works regardless of current path)
  const modById = useCallback((id, action) => {
    const nd = JSON.parse(JSON.stringify(data));
    const walk = items => { for (const i of items) { if (i.id === id) { action(i); return true; } if (i.children && walk(i.children)) return true; } return false; };
    walk(nd.categories);
    save(nd);
  }, [data, save]);

  const addItem = nm => { mod(path, i => i.push(newNode(nm))); setModal(null); };
  const delItem = id => { mod(path, i => { const x = i.findIndex(j => j.id === id); if (x !== -1) i.splice(x, 1); }); setSel(null); };
  const renItem = (id, nm) => { mod(path, i => { const f = i.find(j => j.id === id); if (f) f.name = nm; }); setModal(null); };
  const addTagI = (id, tag) => { mod(path, i => { const f = i.find(j => j.id === id); if (f && !f.tags.includes(tag)) f.tags.push(tag); }); };
  const rmTagI = (id, tag) => { mod(path, i => { const f = i.find(j => j.id === id); if (f) f.tags = f.tags.filter(t => t !== tag); }); };
  const addGT = tag => { if (!data.allTags.includes(tag)) save({ ...data, allTags: [...data.allTags, tag].sort() }); };

  const saveMeta = (id, meta) => {
    modById(id, item => {
      item.origin = meta.origin || null;
      item.era = meta.era || null;
      item.description = meta.description || null;
      item.aliases = meta.aliases || [];
    });
    setModal(null);
  };

  const setProp = (nodeId, dim, val) => {
    const nd = JSON.parse(JSON.stringify(data));
    if (!nd.properties) nd.properties = {};
    if (!nd.properties[nodeId]) nd.properties[nodeId] = {};
    if (!nd.properties[nodeId][dim]) nd.properties[nodeId][dim] = [];
    const arr = nd.properties[nodeId][dim];
    if (arr.includes(val)) nd.properties[nodeId][dim] = arr.filter(v => v !== val);
    else arr.push(val);
    save(nd);
  };

  const reset = async () => { const d = buildData(); setData(d); setPath([]); setSel(null); setPropFilter({}); try { await window.storage.set("tax-v5", JSON.stringify(d)); } catch {} setModal(null); };
  const cD = nd => !nd.children?.length ? 0 : nd.children.length + nd.children.reduce((s, c) => s + cD(c), 0);

  // Jump to canonical location of an item by ID path
  const jumpTo = (pids) => { setPath(pids); setSel(null); setViewMode("tree"); setSq(""); setSr([]); };

  if (!data) return <div style={{ background: C.bg, color: C.text, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'EB Garamond',Georgia,serif" }}><p style={{ color: C.textMuted }}>Loading…</p></div>;

  const children = getCurrent();
  const crumbs = [{ label: "All", path: [] }];
  for (let i = 0; i < path.length; i++) { const nd = getNode(data.categories, path.slice(0, i + 1)); if (nd) crumbs.push({ label: nd.name, path: path.slice(0, i + 1) }); }
  const curP = path.length > 0 ? getNode(data.categories, path) : null;
  const hasActiveFilters = tagFilter || Object.keys(propFilter).length > 0;

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: "'EB Garamond',Georgia,serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* HEADER */}
      <header style={{ borderBottom: `1px solid ${C.border}`, padding: "20px 24px", background: "linear-gradient(180deg,rgba(201,168,124,0.04) 0%,transparent 100%)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <h1 style={{ fontSize: 21, fontWeight: 600, margin: 0, letterSpacing: "0.02em", background: `linear-gradient(135deg,${C.accent},${C.text})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>◇ Taxonomy Atlas <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.5 }}>v5</span></h1>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <button onClick={() => setPanel(panel === "tags" ? null : "tags")} style={{ ...pillBtn, color: panel === "tags" ? C.accent : C.textMuted, borderColor: panel === "tags" ? C.accent : C.borderLight }}>⬡ Aesthetics</button>
            <button onClick={() => setPanel(panel === "props" ? null : "props")} style={{ ...pillBtn, color: panel === "props" ? C.propColor : C.textMuted, borderColor: panel === "props" ? C.propColor : C.borderLight }}>⚙ Properties</button>
            <button onClick={() => setModal({ type: "reset" })} style={{ ...pillBtn, color: C.textDim, borderColor: C.border }}>↻</button>
          </div>
        </div>

        {/* VIEW MODE TOGGLE */}
        <div style={{ display: "flex", gap: 4, marginBottom: 12, padding: 3, background: C.surface, borderRadius: 8, border: `1px solid ${C.border}`, width: "fit-content" }}>
          {["tree", "origin", "era"].map(m => (
            <button key={m} onClick={() => { setViewMode(m); setSel(null); }} style={{ background: viewMode === m ? C.accent : "transparent", color: viewMode === m ? C.bg : C.textMuted, border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans',sans-serif", cursor: "pointer", fontWeight: viewMode === m ? 500 : 400, textTransform: "capitalize" }}>
              {m === "tree" ? "◩ Tree" : m === "origin" ? "◉ Origin" : "⏳ Era"}
            </button>
          ))}
        </div>

        <div style={{ position: "relative" }}>
          <input placeholder="Search types, aesthetics, origins, eras, properties…" value={sq} onChange={e => { setSq(e.target.value); search(e.target.value); }} style={inputStyle} />
          {sq && sr.length > 0 && <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, marginTop: 4, maxHeight: 360, overflowY: "auto", boxShadow: "0 12px 40px rgba(0,0,0,0.5)" }}>
            {sr.slice(0, 40).map((r, i) => <div key={i} style={{ padding: "10px 14px", borderBottom: `1px solid ${C.border}`, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans',sans-serif" }} onClick={() => jumpTo(r.pathIds)}>
              <div style={{ color: C.text }}>{r.name}</div>
              <div style={{ color: C.textDim, fontSize: 11, marginTop: 2 }}>{r.breadcrumb.join(" › ")}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                {r.origin && <span style={{ ...metaStyle, fontSize: 10 }}>◉ {r.origin}</span>}
                {r.era && <span style={{ ...metaStyle, fontSize: 10 }}>⏳ {r.era}</span>}
                {r.tags?.map(t => <span key={t} style={{ ...tagStyle, fontSize: 10 }}>{t}</span>)}
              </div>
            </div>)}
          </div>}
          {sq && sr.length === 0 && <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, marginTop: 4, padding: "16px 14px", textAlign: "center", color: C.textDim, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>No matches.</div>}
        </div>
      </header>

      {/* AESTHETIC TAGS PANEL */}
      {panel === "tags" && <div style={{ borderBottom: `1px solid ${C.border}`, padding: "16px 24px", background: C.accentBg }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 500, color: C.accent, textTransform: "uppercase", letterSpacing: "0.08em" }}>Aesthetic Tags ({data.allTags.length})</span>
          <button onClick={() => setModal({ type: "addTag" })} style={{ ...pillBtn, fontSize: 11, padding: "4px 10px" }}>+ New</button>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {tagFilter && <button onClick={() => setTagFilter(null)} style={{ ...tagStyle, background: C.danger + "22", borderColor: C.danger + "44", color: C.danger, cursor: "pointer", border: "1px solid" }}>✕ Clear</button>}
          {data.allTags.map(tag => <button key={tag} onClick={() => setTagFilter(tagFilter === tag ? null : tag)} style={{ ...tagStyle, cursor: "pointer", border: "1px solid", background: tagFilter === tag ? C.accent + "22" : C.tagBg, borderColor: tagFilter === tag ? C.accent : C.tagBorder, color: tagFilter === tag ? C.accent : C.textMuted, fontWeight: tagFilter === tag ? 500 : 400 }}>{tag}</button>)}
        </div>
      </div>}

      {/* PROPERTY FILTER PANEL */}
      {panel === "props" && <div style={{ borderBottom: `1px solid ${C.border}`, padding: "16px 24px", background: C.propBg }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 500, color: C.propColor, textTransform: "uppercase", letterSpacing: "0.08em" }}>Property Filters</span>
          {Object.keys(propFilter).length > 0 && <button onClick={() => setPropFilter({})} style={{ ...pillBtn, fontSize: 11, padding: "4px 10px", color: C.danger, borderColor: C.danger + "44" }}>✕ Clear all</button>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.entries(DIMS).map(([key, dim]) => (
            <div key={key}>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: C.textDim, marginBottom: 4 }}>{dim.icon} {dim.label}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {dim.values.map(v => <button key={v} onClick={() => { const nf = { ...propFilter }; if (nf[key] === v) delete nf[key]; else nf[key] = v; setPropFilter(nf); }} style={{ ...propStyle, cursor: "pointer", border: "1px solid", background: propFilter[key] === v ? C.propColor + "22" : C.propBg, borderColor: propFilter[key] === v ? C.propColor : C.propBorder, color: propFilter[key] === v ? C.propColor : C.textDim, fontWeight: propFilter[key] === v ? 500 : 400 }}>{v}</button>)}
              </div>
            </div>
          ))}
        </div>
      </div>}

      {/* ACTIVE FILTERS BAR */}
      {viewMode === "tree" && hasActiveFilters && panel === null && <div style={{ padding: "8px 24px", background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: C.textDim }}>Filtering:</span>
        {tagFilter && <span style={{ ...tagStyle, fontSize: 10 }}>⬡ {tagFilter}</span>}
        {Object.entries(propFilter).map(([k, v]) => <span key={k} style={{ ...propStyle, fontSize: 10 }}>⚙ {v}</span>)}
        <button onClick={() => { setTagFilter(null); setPropFilter({}); }} style={{ background: "none", border: "none", color: C.danger, fontSize: 11, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Clear all</button>
      </div>}

      {/* ══════════════════════════════════════ */}
      {/*  TREE VIEW                             */}
      {/* ══════════════════════════════════════ */}
      {viewMode === "tree" && <>
        <nav style={{ padding: "12px 24px", display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
          {crumbs.map((b, i) => <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {i > 0 && <span style={{ color: C.textDim, fontSize: 11 }}>›</span>}
            <button onClick={() => { setPath(b.path); setSel(null); }} style={{ background: "none", border: "none", color: i === crumbs.length - 1 ? C.accent : C.textMuted, fontFamily: "'DM Sans',sans-serif", fontSize: 12, cursor: "pointer", padding: "2px 4px", textDecoration: i === crumbs.length - 1 ? "none" : "underline", textDecorationColor: C.border, textUnderlineOffset: 3 }}>{b.label}</button>
          </span>)}
        </nav>

        <main style={{ padding: "0 24px 100px" }}>
          {curP && (curP.description || curP.origin || curP.era) && <div style={{ marginBottom: 14, padding: 14, background: C.metaBg, border: `1px solid ${C.metaBorder}`, borderRadius: 8 }}>
            {(curP.origin || curP.era) && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: curP.description ? 8 : 0 }}>
              {curP.origin && <span style={metaStyle}>◉ {curP.origin}</span>}
              {curP.era && <span style={metaStyle}>⏳ {curP.era}</span>}
            </div>}
            {curP.description && <p style={{ margin: 0, fontSize: 14, color: C.text, fontStyle: "italic", lineHeight: 1.5 }}>{curP.description}</p>}
          </div>}
          {curP?.tags?.length > 0 && <div style={{ marginBottom: 12, display: "flex", gap: 4, flexWrap: "wrap" }}>{curP.tags.map(t => <span key={t} style={tagStyle}>{t}</span>)}</div>}

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {children.map(item => <div key={item.id}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 8, cursor: "pointer", background: sel === item.id ? C.surfaceActive : "transparent", border: `1px solid ${sel === item.id ? C.borderLight : "transparent"}`, transition: "all 0.15s ease" }}
                onClick={() => setSel(sel === item.id ? null : item.id)}
                onDoubleClick={() => { if (item.children?.length > 0) { setPath([...path, item.id]); setSel(null); } }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: C.text }}>{item.name}</span>
                    {item.children?.length > 0 && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: C.textDim, background: C.surface, padding: "2px 6px", borderRadius: 4 }}>{item.children.length} · {cD(item)}</span>}
                    {item.origin && <span style={{ ...metaStyle, fontSize: 10 }}>◉ {item.origin}</span>}
                    {item.era && <span style={{ ...metaStyle, fontSize: 10 }}>⏳ {item.era}</span>}
                  </div>
                  {item.description && <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4, fontFamily: "'EB Garamond',serif", fontStyle: "italic", lineHeight: 1.4 }}>{item.description}</div>}
                  {(item.tags?.length > 0 || item.aliases?.length > 0 || Object.keys(data.properties?.[item.id] || {}).length > 0) && <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 6 }}>
                    {item.aliases?.map(a => <span key={a} style={{ ...tagStyle, fontSize: 10, fontStyle: "italic", opacity: 0.7 }}>aka {a}</span>)}
                    {item.tags?.map(t => <span key={t} style={{ ...tagStyle, fontSize: 10 }}>{t}</span>)}
                    {Object.entries(data.properties?.[item.id] || {}).map(([dim, vals]) => vals.map(v => <span key={dim + v} style={{ ...propStyle, fontSize: 10 }}>{DIMS[dim]?.icon} {v}</span>))}
                  </div>}
                </div>
                {item.children?.length > 0 && <button onClick={e => { e.stopPropagation(); setPath([...path, item.id]); setSel(null); }} style={{ background: "none", border: "none", color: C.textDim, fontSize: 16, cursor: "pointer", padding: 4 }}>→</button>}
              </div>

              {sel === item.id && <div style={{ margin: "4px 0 8px", padding: 14, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                  {item.children?.length > 0 && <button onClick={() => { setPath([...path, item.id]); setSel(null); }} style={actionBtn}>Open ↓</button>}
                  <button onClick={() => setModal({ type: "addChild", parentId: item.id })} style={actionBtn}>+ Subtype</button>
                  <button onClick={() => setModal({ type: "rename", id: item.id, currentName: item.name })} style={actionBtn}>✎ Rename</button>
                  <button onClick={() => setModal({ type: "meta", item })} style={{ ...actionBtn, color: C.metaColor, borderColor: C.metaBorder }}>ⓘ Info</button>
                  <button onClick={() => setModal({ type: "tag", id: item.id, currentTags: item.tags || [] })} style={actionBtn}>⬡ Tags</button>
                  <button onClick={() => setPropEdit(propEdit === item.id ? null : item.id)} style={{ ...actionBtn, color: propEdit === item.id ? C.propColor : C.textMuted }}>⚙ Properties</button>
                  <button onClick={() => setModal({ type: "confirmDelete", id: item.id, name: item.name })} style={{ ...actionBtn, color: C.danger, borderColor: C.danger + "44" }}>✕</button>
                </div>

                {propEdit === item.id && <div style={{ marginTop: 8, padding: 12, background: C.bg, borderRadius: 6, border: `1px solid ${C.border}` }}>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: C.propColor, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Assign Properties</div>
                  {Object.entries(DIMS).map(([key, dim]) => {
                    const active = data.properties?.[item.id]?.[key] || [];
                    return <div key={key} style={{ marginBottom: 8 }}>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: C.textDim, marginBottom: 3 }}>{dim.icon} {dim.label}</div>
                      <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                        {dim.values.map(v => <button key={v} onClick={() => setProp(item.id, key, v)} style={{ ...propStyle, cursor: "pointer", border: "1px solid", fontSize: 10, background: active.includes(v) ? C.propColor + "22" : "transparent", borderColor: active.includes(v) ? C.propColor : C.border, color: active.includes(v) ? C.propColor : C.textDim }}>{v}</button>)}
                      </div>
                    </div>;
                  })}
                </div>}
              </div>}
            </div>)}
          </div>

          {children.length === 0 && <div style={{ textAlign: "center", padding: "48px 0", color: C.textDim }}><p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>{hasActiveFilters ? "No matches." : "No subtypes yet."}</p></div>}
        </main>

        <button onClick={() => setModal({ type: path.length === 0 ? "addCategory" : "add" })} style={{ position: "fixed", bottom: 24, right: 24, width: 52, height: 52, borderRadius: "50%", background: C.accent, color: C.bg, border: "none", fontSize: 24, cursor: "pointer", fontWeight: 300, boxShadow: "0 4px 20px rgba(201,168,124,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
      </>}

      {/* ══════════════════════════════════════ */}
      {/*  ORIGIN VIEW                           */}
      {/* ══════════════════════════════════════ */}
      {viewMode === "origin" && <main style={{ padding: "16px 24px 100px" }}>
        <div style={{ marginBottom: 16, color: C.textMuted, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
          Showing <strong style={{ color: C.metaColor }}>{flat.filter(n => n.origin).length}</strong> items grouped by cultural origin. Items without an origin tag are hidden — use the ⓘ Info editor on any item to add origin metadata.
        </div>
        {Object.keys(byOrigin).sort().map(origin => (
          <div key={origin} style={{ marginBottom: 24 }}>
            <h3 style={{ fontFamily: "'EB Garamond',serif", fontSize: 18, color: C.metaColor, margin: "0 0 10px", paddingBottom: 6, borderBottom: `1px solid ${C.metaBorder}` }}>◉ {origin} <span style={{ fontSize: 12, color: C.textDim, fontWeight: 400 }}>({byOrigin[origin].length})</span></h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 6 }}>
              {byOrigin[origin].map(item => <div key={item.id} onClick={() => jumpTo(item.pathIds)} style={{ padding: "10px 12px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                <div style={{ fontSize: 14, color: C.text }}>{item.name}</div>
                <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{item.breadcrumb.map(b => b.name).join(" › ")}</div>
                {item.era && <span style={{ ...metaStyle, fontSize: 9, marginTop: 4, display: "inline-block" }}>⏳ {item.era}</span>}
              </div>)}
            </div>
          </div>
        ))}
      </main>}

      {/* ══════════════════════════════════════ */}
      {/*  ERA VIEW                              */}
      {/* ══════════════════════════════════════ */}
      {viewMode === "era" && <main style={{ padding: "16px 24px 100px" }}>
        <div style={{ marginBottom: 16, color: C.textMuted, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
          Showing <strong style={{ color: C.metaColor }}>{flat.filter(n => n.era).length}</strong> items grouped by era. Items without an era tag are hidden — use the ⓘ Info editor on any item to add era metadata.
        </div>
        {DIMS.era.values.filter(e => byEra[e]).map(era => (
          <div key={era} style={{ marginBottom: 24 }}>
            <h3 style={{ fontFamily: "'EB Garamond',serif", fontSize: 18, color: C.metaColor, margin: "0 0 10px", paddingBottom: 6, borderBottom: `1px solid ${C.metaBorder}` }}>⏳ {era} <span style={{ fontSize: 12, color: C.textDim, fontWeight: 400 }}>({byEra[era].length})</span></h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 6 }}>
              {byEra[era].map(item => <div key={item.id} onClick={() => jumpTo(item.pathIds)} style={{ padding: "10px 12px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                <div style={{ fontSize: 14, color: C.text }}>{item.name}</div>
                <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{item.breadcrumb.map(b => b.name).join(" › ")}</div>
                {item.origin && <span style={{ ...metaStyle, fontSize: 9, marginTop: 4, display: "inline-block" }}>◉ {item.origin}</span>}
              </div>)}
            </div>
          </div>
        ))}
      </main>}

      {/* MODALS */}
      {modal && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setModal(null)}>
        <div style={{ background: C.surface, borderRadius: "16px 16px 0 0", width: "100%", maxWidth: 520, padding: 24, maxHeight: "80vh", overflowY: "auto", border: `1px solid ${C.border}`, borderBottom: "none" }} onClick={e => e.stopPropagation()}>
          {(modal.type === "add" || modal.type === "addCategory") && <MF title={modal.type === "addCategory" ? "New Root Category" : "Add Item"} onSubmit={addItem} onClose={() => setModal(null)} />}
          {modal.type === "addChild" && <MF title="Add subtype" onSubmit={nm => { mod([...path, modal.parentId], i => i.push(newNode(nm))); setModal(null); }} onClose={() => setModal(null)} />}
          {modal.type === "rename" && <MF title="Rename" iv={modal.currentName} onSubmit={nm => renItem(modal.id, nm)} onClose={() => setModal(null)} />}
          {modal.type === "confirmDelete" && <div><h3 style={{ margin: "0 0 12px", fontSize: 18 }}>Delete "{modal.name}"?</h3><p style={{ color: C.textMuted, fontFamily: "'DM Sans',sans-serif", fontSize: 14, margin: "0 0 20px" }}>Removes item and all subtypes.</p><div style={{ display: "flex", gap: 8 }}><button onClick={() => setModal(null)} style={{ ...actionBtn, flex: 1, padding: "10px 0" }}>Cancel</button><button onClick={() => { delItem(modal.id); setModal(null); }} style={{ ...actionBtn, flex: 1, padding: "10px 0", background: C.dangerBg, color: C.danger, borderColor: C.danger + "44" }}>Delete</button></div></div>}
          {modal.type === "reset" && <div><h3 style={{ margin: "0 0 12px", fontSize: 18 }}>Reset to defaults?</h3><p style={{ color: C.textMuted, fontFamily: "'DM Sans',sans-serif", fontSize: 14, margin: "0 0 20px" }}>Erases all changes.</p><div style={{ display: "flex", gap: 8 }}><button onClick={() => setModal(null)} style={{ ...actionBtn, flex: 1, padding: "10px 0" }}>Cancel</button><button onClick={reset} style={{ ...actionBtn, flex: 1, padding: "10px 0", background: C.dangerBg, color: C.danger, borderColor: C.danger + "44" }}>Reset</button></div></div>}
          {modal.type === "tag" && <TM ct={modal.currentTags} at={data.allTags} onAdd={t => addTagI(modal.id, t)} onRm={t => rmTagI(modal.id, t)} onAG={addGT} onClose={() => setModal(null)} />}
          {modal.type === "addTag" && <MF title="New Aesthetic Tag" onSubmit={t => { addGT(t); setModal(null); }} onClose={() => setModal(null)} />}
          {modal.type === "meta" && <MetaEditor item={modal.item} onSave={m => saveMeta(modal.item.id, m)} onClose={() => setModal(null)} />}
        </div>
      </div>}
    </div>
  );
}

function MF({ title, iv = "", onSubmit, onClose }) {
  const [v, setV] = useState(iv);
  const ref = useRef(null);
  useEffect(() => { setTimeout(() => ref.current?.focus(), 100); }, []);
  return <div>
    <h3 style={{ margin: "0 0 16px", fontSize: 18 }}>{title}</h3>
    <input ref={ref} value={v} onChange={e => setV(e.target.value)} placeholder="Name…" onKeyDown={e => { if (e.key === "Enter" && v.trim()) onSubmit(v.trim()); }} style={{ ...inputStyle, fontSize: 15, marginBottom: 16 }} />
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={onClose} style={{ ...actionBtn, flex: 1, padding: "10px 0" }}>Cancel</button>
      <button onClick={() => { if (v.trim()) onSubmit(v.trim()); }} style={{ ...actionBtn, flex: 1, padding: "10px 0", background: C.accentBg, color: C.accent, borderColor: C.accent + "44" }}>Save</button>
    </div>
  </div>;
}

function TM({ ct, at, onAdd, onRm, onAG, onClose }) {
  const [nt, setNt] = useState("");
  const av = at.filter(t => !ct.includes(t));
  return <div>
    <h3 style={{ margin: "0 0 16px", fontSize: 18 }}>Aesthetic Tags</h3>
    {ct.length > 0 && <div style={{ marginBottom: 16 }}>
      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: C.textDim, textTransform: "uppercase", letterSpacing: "0.08em" }}>Current</span>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
        {ct.map(t => <button key={t} onClick={() => onRm(t)} style={{ ...tagStyle, cursor: "pointer", border: "1px solid", borderColor: C.accent + "44", background: C.accent + "18", color: C.accent }}>{t} ✕</button>)}
      </div>
    </div>}
    <div style={{ marginBottom: 16 }}>
      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: C.textDim, textTransform: "uppercase", letterSpacing: "0.08em" }}>Add</span>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6, maxHeight: 200, overflowY: "auto" }}>
        {av.length === 0 && <span style={{ color: C.textDim, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>All assigned</span>}
        {av.map(t => <button key={t} onClick={() => onAdd(t)} style={{ ...tagStyle, cursor: "pointer", border: "1px solid", borderColor: C.tagBorder }}>+ {t}</button>)}
      </div>
    </div>
    <div style={{ display: "flex", gap: 8 }}>
      <input value={nt} onChange={e => setNt(e.target.value)} placeholder="Create new…" onKeyDown={e => { if (e.key === "Enter" && nt.trim()) { onAG(nt.trim()); onAdd(nt.trim()); setNt(""); } }} style={{ ...inputStyle, flex: 1, padding: "10px 12px", fontSize: 13 }} />
      <button onClick={onClose} style={{ ...actionBtn, padding: "10px 16px" }}>Done</button>
    </div>
  </div>;
}

function MetaEditor({ item, onSave, onClose }) {
  const [origin, setOrigin] = useState(item.origin || "");
  const [era, setEra] = useState(item.era || "");
  const [description, setDescription] = useState(item.description || "");
  const [aliasesStr, setAliasesStr] = useState((item.aliases || []).join(", "));
  const [originSearch, setOriginSearch] = useState(item.origin || "");
  const [showOriginPicker, setShowOriginPicker] = useState(false);
  const filteredOrigins = useMemo(() => {
    if (!originSearch.trim()) return ORIGINS;
    return ORIGINS.filter(o => o.toLowerCase().includes(originSearch.toLowerCase()));
  }, [originSearch]);

  const submit = () => {
    onSave({
      origin: origin.trim() || null,
      era: era || null,
      description: description.trim() || null,
      aliases: aliasesStr.split(",").map(s => s.trim()).filter(Boolean),
    });
  };

  return <div>
    <h3 style={{ margin: "0 0 4px", fontSize: 18 }}>Info: {item.name}</h3>
    <p style={{ margin: "0 0 16px", color: C.textDim, fontSize: 12, fontFamily: "'DM Sans',sans-serif" }}>Encyclopedia metadata — origin, era, description, aliases.</p>

    <label style={labelStyle}>◉ Origin / Culture</label>
    <div style={{ display: "flex", gap: 6 }}>
      <input value={origin} onChange={e => { setOrigin(e.target.value); setOriginSearch(e.target.value); setShowOriginPicker(true); }} onFocus={() => setShowOriginPicker(true)} placeholder="e.g. Japan, Italy, Inuit (Arctic)…" style={{ ...inputStyle, flex: 1 }} />
      <button onClick={() => { setOrigin(""); setShowOriginPicker(false); }} style={{ ...actionBtn, padding: "10px 12px" }}>✕</button>
    </div>
    {showOriginPicker && <div style={{ maxHeight: 140, overflowY: "auto", marginTop: 4, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: 4 }}>
      {filteredOrigins.slice(0, 50).map(o => <button key={o} onClick={() => { setOrigin(o); setShowOriginPicker(false); setOriginSearch(o); }} style={{ ...metaStyle, fontSize: 11, margin: 2, cursor: "pointer", border: "1px solid" }}>{o}</button>)}
    </div>}

    <label style={labelStyle}>⏳ Era</label>
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
      <button onClick={() => setEra("")} style={{ ...metaStyle, cursor: "pointer", border: "1px solid", background: era === "" ? C.metaColor + "22" : "transparent", borderColor: era === "" ? C.metaColor : C.border, color: era === "" ? C.metaColor : C.textDim }}>None</button>
      {DIMS.era.values.map(e => <button key={e} onClick={() => setEra(e)} style={{ ...metaStyle, cursor: "pointer", border: "1px solid", background: era === e ? C.metaColor + "22" : "transparent", borderColor: era === e ? C.metaColor : C.border, color: era === e ? C.metaColor : C.textDim }}>{e}</button>)}
    </div>

    <label style={labelStyle}>Description</label>
    <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief encyclopedia-style description…" rows={4} style={{ ...inputStyle, resize: "vertical", fontFamily: "'EB Garamond',serif", fontSize: 15 }} />

    <label style={labelStyle}>Aliases (comma-separated)</label>
    <input value={aliasesStr} onChange={e => setAliasesStr(e.target.value)} placeholder="e.g. Weejun, Bit Loafer" style={inputStyle} />

    <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
      <button onClick={onClose} style={{ ...actionBtn, flex: 1, padding: "10px 0" }}>Cancel</button>
      <button onClick={submit} style={{ ...actionBtn, flex: 1, padding: "10px 0", background: C.metaColor + "22", color: C.metaColor, borderColor: C.metaBorder }}>Save</button>
    </div>
  </div>;
}

export default App;

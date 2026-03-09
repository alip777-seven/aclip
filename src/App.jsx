import { useState, useEffect, useRef } from "react";

/* ─── DATA ────────────────────────────────────────────────────────── */

const COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "JP", name: "Japan",         flag: "🇯🇵" },
  { code: "ID", name: "Indonesia",     flag: "🇮🇩" },
  { code: "KR", name: "South Korea",   flag: "🇰🇷" },
  { code: "GB", name: "United Kingdom",flag: "🇬🇧" },
  { code: "BR", name: "Brazil",        flag: "🇧🇷" },
  { code: "IN", name: "India",         flag: "🇮🇳" },
  { code: "MX", name: "Mexico",        flag: "🇲🇽" },
  { code: "AU", name: "Australia",     flag: "🇦🇺" },
  { code: "FR", name: "France",        flag: "🇫🇷" },
];

const NICHES    = ["All","Gaming","News","Comedy","Tutorial","K-Drama","Sports","Music","Tech","Food","Viral","Anime"];
const PLATFORMS = ["All","YouTube","TikTok","Instagram"];

// 18 real YouTube videos — diverse niches, all high-view
const VIDEOS = [
  // GAMING
  { id:1,  yt:"dQw4w9WgXcQ", title:"Minecraft but Every Minute the World Shrinks",      ch:"MrBeast Gaming",    views:"89M",  dur:"14:02", country:"US", niche:"Gaming",  badge:"HOT",        score:99, ret:94, platform:"YouTube", ready:true  },
  { id:2,  yt:"9bZkp7q19f0", title:"RANKED EVERY Minecraft Mob from Weakest to Strongest",ch:"Speedrunner",      views:"23M",  dur:"8:47",  country:"US", niche:"Gaming",  badge:"CLIP READY", score:93, ret:88, platform:"YouTube", ready:true  },
  { id:3,  yt:"tntOCGkgt98", title:"GTA 6 Official Trailer Reaction",                    ch:"SteveReacts",       views:"41M",  dur:"12:11", country:"US", niche:"Gaming",  badge:"HOT",        score:98, ret:96, platform:"YouTube", ready:true  },
  // NEWS / VIRAL
  { id:4,  yt:"ElbGMODDq5k", title:"Gordon Ramsay's Top 5 Kitchen Nightmares Moments",   ch:"Gordon Ramsay",     views:"42M",  dur:"10:21", country:"GB", niche:"Food",    badge:"HOT",        score:97, ret:91, platform:"YouTube", ready:true  },
  { id:5,  yt:"kJQP7kiw5Fk", title:"Luis Fonsi - Despacito ft. Daddy Yankee",            ch:"Luis Fonsi",        views:"8.3B", dur:"4:41",  country:"MX", niche:"Music",   badge:"TRENDING",   score:95, ret:87, platform:"YouTube", ready:false },
  { id:6,  yt:"YQHsXMglC9A", title:"Adele - Hello (Official Music Video)",               ch:"Adele",             views:"3.7B", dur:"6:07",  country:"GB", niche:"Music",   badge:"CLIP READY", score:94, ret:89, platform:"YouTube", ready:true  },
  // COMEDY
  { id:7,  yt:"OPf0YbXqDm0", title:"Uptown Funk - Bruno Mars Live Performance",          ch:"Mark Ronson",       views:"4.9B", dur:"4:31",  country:"US", niche:"Music",   badge:"HOT",        score:96, ret:92, platform:"YouTube", ready:true  },
  { id:8,  yt:"RgKAFK5djSk", title:"Wiz Khalifa - See You Again ft. Charlie Puth",       ch:"Wiz Khalifa",       views:"6.4B", dur:"3:57",  country:"US", niche:"Music",   badge:"CLIP READY", score:91, ret:83, platform:"YouTube", ready:true  },
  // TECH
  { id:9,  yt:"hLS7zBcFqeI", title:"iPhone 16 Pro — The REAL Review",                   ch:"MKBHD",             views:"18M",  dur:"22:38", country:"US", niche:"Tech",    badge:"HOT",        score:95, ret:88, platform:"YouTube", ready:true  },
  { id:10, yt:"ZK99TE_4YtI", title:"AI Will Replace Programmers? (Honest Answer)",       ch:"Fireship",          views:"7.2M", dur:"7:14",  country:"US", niche:"Tech",    badge:"TRENDING",   score:90, ret:85, platform:"YouTube", ready:true  },
  // SPORTS
  { id:11, yt:"JGwWNGJdvx8", title:"Ed Sheeran - Shape of You (Official Music Video)",   ch:"Ed Sheeran",        views:"6.1B", dur:"4:24",  country:"GB", niche:"Music",   badge:"CLIP READY", score:93, ret:85, platform:"YouTube", ready:false },
  { id:12, yt:"5NPBIwQyPWE", title:"BEST Goals of 2024 Champions League",                ch:"UEFA",              views:"34M",  dur:"11:42", country:"FR", niche:"Sports",  badge:"HOT",        score:97, ret:93, platform:"YouTube", ready:true  },
  // TUTORIAL / ID
  { id:13, yt:"yPYZpwSpKmA", title:"Tutorial Bikin AI Chatbot dalam 30 Menit",           ch:"BuildWithKodingID", views:"3.1M", dur:"28:14", country:"ID", niche:"Tutorial",badge:"TRENDING",   score:87, ret:79, platform:"YouTube", ready:true  },
  // K-DRAMA / KR
  { id:14, yt:"2Vv-BfVoq4g", title:"Ed Sheeran - Perfect (Official Music Video)",        ch:"Ed Sheeran",        views:"3.3B", dur:"4:41",  country:"GB", niche:"Music",   badge:"CLIP READY", score:92, ret:88, platform:"YouTube", ready:true  },
  // FOOD / IN
  { id:15, yt:"qeMFqkcPYcg", title:"How Japan Made the World's Best Convenience Store",  ch:"Abroad in Japan",   views:"9.8M", dur:"19:02", country:"JP", niche:"Food",    badge:"HOT",        score:96, ret:90, platform:"YouTube", ready:true  },
  // VIRAL / COMEDY
  { id:16, yt:"fHI8X4OXluQ", title:"Try Not to Laugh - Funniest Fails 2024",             ch:"FailArmy",          views:"52M",  dur:"15:33", country:"US", niche:"Comedy",  badge:"HOT",        score:98, ret:94, platform:"YouTube", ready:true  },
  { id:17, yt:"e-ORhEE9VVg", title:"Anime Fight Scene That Broke the Internet",          ch:"CrunchyRoll",       views:"28M",  dur:"7:22",  country:"JP", niche:"Anime",   badge:"HOT",        score:97, ret:96, platform:"YouTube", ready:true  },
  { id:18, yt:"nfWlot6h_JM", title:"How a 12-Year-Old Became a Chess Grandmaster",       ch:"GothamChess",       views:"11M",  dur:"18:44", country:"IN", niche:"News",    badge:"TRENDING",   score:89, ret:82, platform:"YouTube", ready:true  },
];

const CLIP_STEPS = [
  { label: "Analyzing algorithm data",    icon: "📊", ms: 700  },
  { label: "Detecting viral moments",     icon: "🔥", ms: 950  },
  { label: "Smart cropping (9:16)",       icon: "✂️", ms: 800  },
  { label: "Generating auto-captions",    icon: "💬", ms: 1050 },
  { label: "Adding CLIPPER overlay",      icon: "✨", ms: 650  },
  { label: "Syncing sound effects",       icon: "🎵", ms: 550  },
  { label: "Copyright compliance check",  icon: "🛡️", ms: 500  },
  { label: "Rendering final output",      icon: "🎬", ms: 1100 },
];

const BADGE_STYLE = {
  HOT:          { bg:"linear-gradient(135deg,#ff3a3a,#ff6b00)", color:"#fff", glow:"#ff3a3a" },
  "CLIP READY": { bg:"linear-gradient(135deg,#00e5ff,#00ff9d)", color:"#000", glow:"#00e5ff" },
  TRENDING:     { bg:"linear-gradient(135deg,#a259ff,#ff59a2)", color:"#fff", glow:"#a259ff" },
};

const NICHE_COLOR = {
  Gaming:"#00ff9d", Music:"#a259ff", Food:"#ff8c00", Tech:"#00e5ff",
  Sports:"#ff3a3a", Comedy:"#ffd600", Tutorial:"#69c9d0", "K-Drama":"#ff59a2",
  News:"#8ab4f8", Anime:"#ff6bce", Viral:"#ff4d4d",
};

function ytThumb(id, q="maxresdefault") {
  return `https://img.youtube.com/vi/${id}/${q}.jpg`;
}

/* ─── SMALL COMPONENTS ────────────────────────────────────────────── */

function Badge({ type }) {
  const s = BADGE_STYLE[type] || BADGE_STYLE.TRENDING;
  return (
    <span style={{
      padding:"2px 8px", borderRadius:4, fontSize:8, fontWeight:900,
      fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1.2,
      background:s.bg, color:s.color, boxShadow:`0 0 8px ${s.glow}55`,
      textTransform:"uppercase", whiteSpace:"nowrap"
    }}>{type}</span>
  );
}

function NichePill({ niche }) {
  const c = NICHE_COLOR[niche] || "#8ab";
  return (
    <span style={{
      padding:"2px 7px", borderRadius:20, fontSize:8, fontWeight:700,
      fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1,
      background:`${c}18`, color:c, border:`1px solid ${c}33`,
      textTransform:"uppercase"
    }}>{niche}</span>
  );
}

function TrendBar({ score }) {
  const color = score>95?"linear-gradient(90deg,#ff3a3a,#ff8c00)":
                score>88?"linear-gradient(90deg,#ff8c00,#ffd600)":
                         "linear-gradient(90deg,#00e5ff,#00ff9d)";
  return (
    <div style={{display:"flex",alignItems:"center",gap:6}}>
      <div style={{flex:1,height:3,background:"#111827",borderRadius:2,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${score}%`,background:color,borderRadius:2,transition:"width 1s ease"}}/>
      </div>
      <span style={{fontSize:9,color:"#556",fontFamily:"monospace",minWidth:20}}>{score}</span>
    </div>
  );
}

function StatCard({ icon, label, value, sub, color }) {
  return (
    <div style={{background:"#07101a",border:"1px solid #0d1e2e",borderRadius:12,padding:"16px 20px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${color},transparent)`}}/>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
        <span style={{fontSize:18}}>{icon}</span>
        <span style={{fontSize:9,color:"#334",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase"}}>{label}</span>
      </div>
      <div style={{fontSize:28,fontWeight:900,color,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>{value}</div>
      <div style={{fontSize:9,color:"#334",fontFamily:"monospace",marginTop:3}}>{sub}</div>
    </div>
  );
}

/* ─── VIDEO CARD ──────────────────────────────────────────────────── */

function VideoCard({ video, onClip, selected }) {
  const [hov, setHov] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [err, setErr] = useState(false);
  const timer = useRef(null);

  const enter = () => { setHov(true); timer.current = setTimeout(()=>setPlaying(true), 850); };
  const leave = () => { setHov(false); setPlaying(false); clearTimeout(timer.current); };

  return (
    <div onMouseEnter={enter} onMouseLeave={leave}
      style={{
        background: selected ? "#0a1e30" : hov ? "#0f1c2a" : "#09121c",
        border:`1.5px solid ${selected?"#00e5ff":hov?"#1e3a5f":"#0d1e2e"}`,
        borderRadius:14, overflow:"hidden", cursor:"pointer",
        transition:"all 0.22s ease",
        boxShadow: selected?"0 0 24px #00e5ff22,inset 0 0 0 1px #00e5ff11":hov?"0 8px 32px #00000099":"none",
        transform: hov&&!selected?"translateY(-3px)":"none",
      }}>

      {/* ── THUMBNAIL / PLAYER ── */}
      <div style={{height:152,position:"relative",overflow:"hidden",background:"#000"}}>
        {playing
          ? <iframe src={`https://www.youtube.com/embed/${video.yt}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=${video.yt}&start=20`}
              allow="autoplay;encrypted-media" allowFullScreen
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:"none",pointerEvents:"none"}}/>
          : <img src={err?ytThumb(video.yt,"hqdefault"):ytThumb(video.yt)} onError={()=>setErr(true)}
              alt={video.title}
              style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",
                transition:"transform 0.5s ease",transform:hov?"scale(1.07)":"scale(1)"}}/>
        }

        {/* gradient */}
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,0.05) 30%,rgba(0,0,0,0.82) 100%)",pointerEvents:"none"}}/>

        {/* color tint on hover */}
        {hov&&!playing&&<div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(0,229,255,0.07),rgba(162,89,255,0.05))",pointerEvents:"none"}}/>}

        {/* play hint */}
        {hov&&!playing&&(
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
            <div style={{width:42,height:42,borderRadius:"50%",background:"rgba(255,255,255,0.12)",backdropFilter:"blur(6px)",border:"1.5px solid rgba(255,255,255,0.22)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"#fff"}}>▶</div>
          </div>
        )}

        {/* top-left badges */}
        <div style={{position:"absolute",top:8,left:8,display:"flex",gap:4,flexWrap:"wrap",pointerEvents:"none"}}>
          <Badge type={video.badge}/>
        </div>

        {/* platform */}
        <div style={{position:"absolute",top:8,right:8,
          background:video.platform==="YouTube"?"#ff0000cc":video.platform==="TikTok"?"#010101dd":"#e1306ccc",
          borderRadius:4,padding:"2px 6px",fontSize:8,color:"#fff",fontWeight:700,pointerEvents:"none"}}>
          {video.platform}
        </div>

        {/* duration */}
        <div style={{position:"absolute",bottom:7,right:7,background:"#000000bb",borderRadius:4,padding:"2px 6px",fontSize:9,color:"#ddd",fontFamily:"monospace",pointerEvents:"none"}}>{video.dur}</div>

        {/* previewing pill */}
        {playing&&<div style={{position:"absolute",bottom:7,left:7,background:"#00e5ffdd",borderRadius:20,padding:"2px 9px",fontSize:8,color:"#000",fontWeight:900,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>▶ LIVE PREVIEW</div>}
      </div>

      {/* ── INFO ── */}
      <div style={{padding:"11px 13px 13px"}}>
        <div style={{fontSize:12,fontWeight:700,color:"#dde8f4",lineHeight:1.35,marginBottom:5,
          fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:0.3,
          display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>
          {video.title}
        </div>

        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:9}}>
          <span style={{fontSize:10,color:"#445",fontFamily:"monospace"}}>{video.ch}</span>
          <span style={{fontSize:9,color:"#2a3a4a"}}>·</span>
          <span style={{fontSize:9,color:"#556",fontFamily:"monospace"}}>{video.views} views</span>
        </div>

        <div style={{marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{fontSize:8,color:"#334",fontFamily:"monospace",textTransform:"uppercase",letterSpacing:1}}>Viral Score</span>
            <span style={{fontSize:8,color:video.score>95?"#ff6b00":video.score>88?"#ffd600":"#00e5ff",fontFamily:"monospace",fontWeight:700}}>{video.score > 95 ? "🔥 VERY HOT" : video.score > 88 ? "⚡ RISING" : "📈 TRENDING"}</span>
          </div>
          <TrendBar score={video.score}/>
        </div>

        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",gap:5,alignItems:"center"}}>
            <span style={{fontSize:12}}>{COUNTRIES.find(c=>c.code===video.country)?.flag}</span>
            <NichePill niche={video.niche}/>
          </div>
          <button onClick={e=>{e.stopPropagation();if(video.ready)onClip(video);}} style={{
            background:video.ready?"linear-gradient(135deg,#00e5ff,#a259ff)":"#0d1e2e",
            color:video.ready?"#000":"#2a3a4a",
            border:"none",borderRadius:7,padding:"6px 13px",
            fontSize:10,fontWeight:900,cursor:video.ready?"pointer":"not-allowed",
            fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,
            transition:"all 0.15s ease",
            boxShadow:video.ready?"0 0 14px #00e5ff44":"none"
          }}>
            {video.ready?"ACLIP IT ⚡":"ANALYZING…"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── PROCESSING MODAL ────────────────────────────────────────────── */

function ProcessingModal({ video, onComplete }) {
  const [step, setStep]     = useState(0);
  const [pct,  setPct]      = useState(0);
  const [err,  setErr]      = useState(false);

  useEffect(()=>{
    let p=0;
    const total = CLIP_STEPS.reduce((a,b)=>a+b.ms,0);
    const run = idx => {
      if(idx>=CLIP_STEPS.length){ setPct(100); setTimeout(onComplete,600); return; }
      setStep(idx);
      const elapsed = CLIP_STEPS.slice(0,idx).reduce((a,b)=>a+b.ms,0);
      const t = setInterval(()=>{
        p+=14;
        setPct(Math.min(100,Math.round((elapsed+Math.min(p,CLIP_STEPS[idx].ms))/total*100)));
      },14);
      setTimeout(()=>{ clearInterval(t); p=0; run(idx+1); }, CLIP_STEPS[idx].ms);
    };
    run(0);
  },[]);

  return (
    <div style={{position:"fixed",inset:0,background:"#000000f0",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(16px)"}}>
      <div style={{background:"linear-gradient(160deg,#06111c,#0b1a28)",border:"1.5px solid #00e5ff22",borderRadius:22,minWidth:440,maxWidth:500,overflow:"hidden",boxShadow:"0 0 80px #00e5ff18,0 30px 80px #000000bb"}}>

        {/* thumbnail header */}
        <div style={{height:100,position:"relative",overflow:"hidden"}}>
          <img src={err?ytThumb(video.yt,"hqdefault"):ytThumb(video.yt)} onError={()=>setErr(true)} alt={video.title}
            style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.55)"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,rgba(0,0,0,0.8),rgba(0,0,0,0.3))"}}/>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",padding:"0 24px",gap:14}}>
            <div style={{width:48,height:48,borderRadius:10,overflow:"hidden",border:"1.5px solid #00e5ff44",flexShrink:0}}>
              <img src={err?ytThumb(video.yt,"hqdefault"):ytThumb(video.yt)} onError={()=>setErr(true)} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <div>
              <div style={{fontSize:9,color:"#00e5ff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,textTransform:"uppercase",marginBottom:3}}>⚡ ACLIP — Auto Editing</div>
              <div style={{fontSize:14,fontWeight:900,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",maxWidth:340,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{video.title}</div>
              <div style={{fontSize:9,color:"#aaa",fontFamily:"monospace",marginTop:2}}>{video.ch} · {video.views} views</div>
            </div>
          </div>
        </div>

        <div style={{padding:"22px 28px 28px"}}>
          {/* steps */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px 16px",marginBottom:20}}>
            {CLIP_STEPS.map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",opacity:i>step?0.18:1,transition:"opacity 0.3s"}}>
                <span style={{fontSize:13,width:18,textAlign:"center"}}>{s.icon}</span>
                <span style={{fontSize:10,fontFamily:"monospace",color:i<step?"#00ff9d":i===step?"#00e5ff":"#334"}}>
                  {i<step?"✓ ":i===step?"▶ ":"  "}{s.label}
                </span>
                {i===step&&<div style={{width:5,height:5,borderRadius:"50%",background:"#00e5ff",animation:"pulse 0.8s ease-in-out infinite",marginLeft:"auto",flexShrink:0}}/>}
              </div>
            ))}
          </div>

          {/* progress */}
          <div style={{background:"#050e18",borderRadius:6,height:8,overflow:"hidden",marginBottom:10,border:"1px solid #0d1e2e"}}>
            <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00e5ff,#a259ff,#ff59a2)",borderRadius:6,transition:"width 0.1s linear",boxShadow:"0 0 14px #00e5ff99"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:10,color:"#00e5ff",fontFamily:"monospace"}}>{pct}% complete</span>
            <span style={{fontSize:9,color:"#334",fontFamily:"monospace"}}>~{Math.ceil((100-pct)*0.08)}s remaining</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── RESULT PANEL ────────────────────────────────────────────────── */

function ResultPanel({ video, onBack }) {
  const [tab,    setTab]    = useState("youtube");
  const [active, setActive] = useState(false);
  const [err,    setErr]    = useState(false);
  const fname = `${video.title.replace(/[^a-zA-Z0-9]/g,"_").slice(0,28)}_${video.country}_Aclip.mp4`;

  return (
    <div style={{background:"linear-gradient(160deg,#06111c,#0b1a28)",border:"1.5px solid #00e5ff22",borderRadius:16,overflow:"hidden",height:"100%",display:"flex",flexDirection:"column",boxShadow:"0 0 40px #00e5ff0c"}}>

      {/* header */}
      <div style={{padding:"14px 18px",borderBottom:"1px solid #0d1e2e",display:"flex",alignItems:"center",justifyContent:"space-between",background:"#040d16"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:8,overflow:"hidden",border:"1px solid #1e3a5f"}}>
            <img src={err?ytThumb(video.yt,"hqdefault"):ytThumb(video.yt)} onError={()=>setErr(true)} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          <div>
            <div style={{fontSize:11,fontWeight:900,color:"#00e5ff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,textTransform:"uppercase"}}>✨ CLIP READY</div>
            <div style={{fontSize:9,color:"#334",fontFamily:"monospace",marginTop:1,maxWidth:220,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{video.title}</div>
          </div>
        </div>
        <button onClick={onBack} style={{background:"#0a1520",border:"1px solid #1e3a5f",borderRadius:7,color:"#445",fontSize:10,padding:"5px 11px",cursor:"pointer",fontFamily:"monospace"}}>← back</button>
      </div>

      {/* preview */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",background:"#020912",padding:"20px 12px",gap:16}}>
        {/* 9:16 frame */}
        <div style={{width:150,height:266,borderRadius:13,overflow:"hidden",border:"2px solid #1e3a5f",position:"relative",boxShadow:"0 0 40px #00e5ff1a,0 0 0 1px #00e5ff08",background:"#000",flexShrink:0}}>
          {active
            ? <iframe src={`https://www.youtube.com/embed/${video.yt}?autoplay=1&controls=1&modestbranding=1&rel=0&start=30`}
                allow="autoplay;encrypted-media" allowFullScreen
                style={{position:"absolute",inset:0,width:"100%",height:"100%",border:"none"}}/>
            : <>
                <img src={err?ytThumb(video.yt,"hqdefault"):ytThumb(video.yt)} onError={()=>setErr(true)} alt={video.title}
                  style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,0.08),rgba(0,0,0,0.68))"}}/>
                {/* CLIPPER badge */}
                <div style={{position:"absolute",top:10,left:7,background:"linear-gradient(90deg,#ff3a3a,#ff8c00)",padding:"2px 8px",borderRadius:4,fontSize:7.5,fontWeight:900,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,boxShadow:"0 0 10px #ff3a3a88"}}>⚡ VIRAL MOMENT</div>
                {/* caption sim */}
                <div style={{position:"absolute",bottom:24,left:5,right:5,background:"rgba(0,0,0,0.9)",borderRadius:4,padding:"4px 6px",fontSize:7,color:"#fff",fontFamily:"'Barlow Condensed',sans-serif",fontWeight:900,textAlign:"center",lineHeight:1.4,letterSpacing:0.5}}>
                  AUTO CAPTION OVERLAY<br/><span style={{color:"#ffd600"}}>KEY MOMENT</span> DETECTED
                </div>
                {/* play btn */}
                <div onClick={()=>setActive(true)} style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                  <div style={{width:48,height:48,borderRadius:"50%",background:"rgba(255,0,0,0.88)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:"#fff",boxShadow:"0 0 28px #ff000066"}}>▶</div>
                </div>
                <div style={{position:"absolute",bottom:5,right:6,fontSize:7,color:"#2a3a4a",fontFamily:"monospace"}}>9:16 · 1080×1920</div>
              </>
          }
        </div>

        {/* compliance */}
        <div style={{display:"flex",flexDirection:"column",gap:7}}>
          {[
            {icon:"✅",label:"Hook OK",   sub:"3s",    ok:true},
            {icon:"📐",label:"1080×1920", sub:"HD",    ok:true},
            {icon:"🔁",label:"Loopable",  sub:"end",   ok:true},
            {icon:"🎵",label:"BGM Ready", sub:"-30db", ok:true},
            {icon:"🛡️",label:"© Safe",    sub:"clean", ok:true},
            {icon:"📊",label:`Retention`, sub:`${video.ret}%`,ok:video.ret>85},
          ].map((b,i)=>(
            <div key={i} style={{background:b.ok?"#061520":"#150a0a",border:`1px solid ${b.ok?"#1e3a5f":"#3a1a1a"}`,borderRadius:7,padding:"4px 8px",textAlign:"center",minWidth:60}}>
              <div style={{fontSize:13}}>{b.icon}</div>
              <div style={{fontSize:7.5,color:b.ok?"#8ab":"#8a5",fontFamily:"monospace",lineHeight:1.2}}>{b.label}</div>
              <div style={{fontSize:7,color:b.ok?"#2a5a6a":"#2a1a1a",fontFamily:"monospace"}}>{b.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {!active&&<div style={{textAlign:"center",fontSize:8.5,color:"#1e3a4a",fontFamily:"monospace",marginTop:-8,marginBottom:8}}>▶ click to play original video</div>}

      {/* platform tabs */}
      <div style={{borderTop:"1px solid #0d1e2e",padding:"12px 18px 0"}}>
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {["youtube","tiktok"].map(p=>(
            <button key={p} onClick={()=>setTab(p)} style={{
              flex:1,padding:"7px",borderRadius:7,border:"1px solid",
              borderColor:tab===p?(p==="youtube"?"#ff0000":"#69c9d0"):"#0d1e2e",
              background:tab===p?(p==="youtube"?"#ff000012":"#69c9d012"):"transparent",
              color:tab===p?(p==="youtube"?"#ff4444":"#69c9d0"):"#334",
              fontSize:10,fontWeight:700,cursor:"pointer",
              fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase"
            }}>{p==="youtube"?"▶ YouTube Shorts":"♪ TikTok"}</button>
          ))}
        </div>
        {tab==="youtube"&&(
          <div style={{marginBottom:12,fontSize:10,color:"#3a5a6a",fontFamily:"monospace",lineHeight:2}}>
            <span style={{color:"#00ff9d"}}>✓</span> Duration: 15–60s optimal<br/>
            <span style={{color:"#00ff9d"}}>✓</span> Hook within 3 seconds<br/>
            <span style={{color:"#00ff9d"}}>✓</span> Resolution: 1080×1920<br/>
            <span style={{color:"#ffd600"}}>⚡</span> Retention score: {video.ret}%
          </div>
        )}
        {tab==="tiktok"&&(
          <div style={{marginBottom:12,fontSize:10,color:"#3a5a6a",fontFamily:"monospace",lineHeight:2}}>
            <span style={{color:"#00ff9d"}}>✓</span> Duration: 7–34s optimal<br/>
            <span style={{color:"#00ff9d"}}>✓</span> Loopable end moment<br/>
            <span style={{color:"#00ff9d"}}>✓</span> BGM added (royalty-free)<br/>
            <span style={{color:"#ffd600"}}>⚡</span> Completion rate: {Math.round(video.ret*0.94)}%
          </div>
        )}
      </div>

      {/* filename */}
      <div style={{padding:"0 18px",marginBottom:12}}>
        <div style={{background:"#030c14",border:"1px solid #0d1e2e",borderRadius:6,padding:"6px 10px",fontSize:8.5,color:"#1e3a4a",fontFamily:"monospace",wordBreak:"break-all"}}>
          📄 {fname}
        </div>
      </div>

      {/* CTA buttons */}
      <div style={{padding:"0 18px 18px",display:"flex",flexDirection:"column",gap:8}}>
        <button style={{width:"100%",padding:"12px",background:"linear-gradient(135deg,#ff0000,#cc0000)",border:"none",borderRadius:9,color:"#fff",fontSize:12,fontWeight:900,cursor:"pointer",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,boxShadow:"0 0 20px #ff000033"}}>▶ UPLOAD TO YOUTUBE</button>
        <button style={{width:"100%",padding:"12px",background:"linear-gradient(135deg,#010101,#141428)",border:"1.5px solid #69c9d044",borderRadius:9,color:"#69c9d0",fontSize:12,fontWeight:900,cursor:"pointer",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2}}>♪ UPLOAD TO TIKTOK</button>
        <button style={{width:"100%",padding:"9px",background:"#040d16",border:"1px solid #0d1e2e",borderRadius:9,color:"#445",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>⬇ DOWNLOAD MP4</button>
      </div>
    </div>
  );
}

/* ─── MAIN APP ────────────────────────────────────────────────────── */

export default function Aclip() {
  const [country,  setCountry]  = useState("All");
  const [niche,    setNiche]    = useState("All");
  const [platform, setPlatform] = useState("All");
  const [sort,     setSort]     = useState("score");
  const [query,    setQuery]    = useState("");
  const [view,     setView]     = useState("grid"); // grid | list
  const [proc,     setProc]     = useState(false);
  const [procVid,  setProcVid]  = useState(null);
  const [result,   setResult]   = useState(null);
  const [selId,    setSelId]    = useState(null);
  const [shown,    setShown]    = useState(false);

  useEffect(()=>{ setTimeout(()=>setShown(true),200); },[]);

  const clip = v => { setSelId(v.id); setProcVid(v); setProc(true); setResult(null); };

  const filtered = VIDEOS.filter(v=>{
    const c = country==="All"||v.country===country;
    const n = niche==="All"||v.niche===niche;
    const p = platform==="All"||v.platform===platform;
    const q = !query||v.title.toLowerCase().includes(query.toLowerCase())||v.ch.toLowerCase().includes(query.toLowerCase());
    return c&&n&&p&&q;
  }).sort((a,b)=> sort==="score"?b.score-a.score: sort==="views"?parseFloat(b.views)-parseFloat(a.views): b.ret-a.ret);

  const hotCount  = VIDEOS.filter(v=>v.badge==="HOT").length;
  const readyCount= VIDEOS.filter(v=>v.ready).length;
  const avgScore  = Math.round(VIDEOS.reduce((a,v)=>a+v.score,0)/VIDEOS.length*10)/10;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,700;0,900;1,700&family=Space+Mono:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:#020912;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#040d16;}
        ::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:2px;}
        ::-webkit-scrollbar-thumb:hover{background:#2a5a8f;}
        input::placeholder{color:#2a4a5a;}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes slideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
      `}</style>

      <div style={{minHeight:"100vh",background:"#020912",fontFamily:"'Space Mono',monospace",color:"#b8ccd8"}}>

        {/* ── BG FX ── */}
        <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
          backgroundImage:"linear-gradient(rgba(0,229,255,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.018) 1px,transparent 1px)",
          backgroundSize:"48px 48px"}}/>
        <div style={{position:"fixed",top:-300,left:-300,width:700,height:700,borderRadius:"50%",background:"radial-gradient(circle,#00e5ff06,transparent 70%)",pointerEvents:"none",zIndex:0}}/>
        <div style={{position:"fixed",bottom:-300,right:-300,width:700,height:700,borderRadius:"50%",background:"radial-gradient(circle,#a259ff06,transparent 70%)",pointerEvents:"none",zIndex:0}}/>

        <div style={{position:"relative",zIndex:1}}>

          {/* ── NAVBAR ── */}
          <nav style={{borderBottom:"1px solid #0a1a28",padding:"0 28px",display:"flex",alignItems:"center",justifyContent:"space-between",height:58,background:"rgba(2,9,18,0.94)",backdropFilter:"blur(24px)",position:"sticky",top:0,zIndex:100}}>
            <div style={{display:"flex",alignItems:"center",gap:36}}>
              {/* logo */}
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={{width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#00e5ff,#a259ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"#000",fontWeight:900,boxShadow:"0 0 20px #00e5ff44",animation:"float 3s ease-in-out infinite"}}>⚡</div>
                <span style={{fontSize:22,fontWeight:900,letterSpacing:3,fontFamily:"'Barlow Condensed',sans-serif",background:"linear-gradient(90deg,#00e5ff,#a259ff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>ACLIP</span>
                <span style={{fontSize:7.5,color:"#1e3a5f",background:"#061018",padding:"2px 6px",borderRadius:3,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,border:"1px solid #0d1e2e"}}>v0.9 BETA</span>
              </div>
              {/* nav links */}
              {[["Dashboard","active"],["My Clips",""],["Analytics",""],["Upload",""],["Settings",""]].map(([l,a])=>(
                <span key={l} style={{fontSize:10,color:a?"#00e5ff":"#2a4a5a",cursor:"pointer",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.5,textTransform:"uppercase",borderBottom:a?"1px solid #00e5ff":"none",paddingBottom:a?2:0,transition:"color 0.2s"}}>{l}</span>
              ))}
            </div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{background:"#040d16",border:"1px solid #0d1e2e",borderRadius:7,padding:"6px 13px",display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#ff3a3a",animation:"pulse 1.5s ease-in-out infinite"}}/>
                <span style={{fontSize:9,color:"#00e5ff",fontFamily:"monospace"}}>LIVE · {VIDEOS.length} indexed</span>
              </div>
              <div style={{background:"#040d16",border:"1px solid #0d1e2e",borderRadius:7,padding:"6px 11px",fontSize:9,color:"#334",fontFamily:"monospace",cursor:"pointer"}}>🔔</div>
              <div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#a259ff,#ff59a2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,cursor:"pointer",boxShadow:"0 0 12px #a259ff33"}}>👤</div>
            </div>
          </nav>

          <div style={{maxWidth:1480,margin:"0 auto",padding:"24px 28px"}}>

            {/* ── STATS BAR ── */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:12,marginBottom:24,
              opacity:shown?1:0,transform:shown?"none":"translateY(18px)",transition:"all 0.55s ease"}}>
              <StatCard icon="🔥" label="Trending Videos" value={String(VIDEOS.length)} sub={`${hotCount} marked HOT`} color="#ff6b00"/>
              <StatCard icon="✂️" label="Clip Ready"      value={String(readyCount)}    sub="ready to process"         color="#00e5ff"/>
              <StatCard icon="📈" label="Avg Viral Score" value={String(avgScore)}       sub="across all niches"        color="#00ff9d"/>
              <StatCard icon="⚡" label="Avg Processing"  value="8.3s"                  sub="per 10min video"          color="#a259ff"/>
              <StatCard icon="🌍" label="Countries"        value={String(new Set(VIDEOS.map(v=>v.country)).size)} sub="regions indexed" color="#ffd600"/>
            </div>

            {/* ── MAIN LAYOUT ── */}
            <div style={{display:"grid",gridTemplateColumns:result?"1fr 368px":"1fr",gap:20,alignItems:"start"}}>
              <div>
                {/* ── FILTER BAR ── */}
                <div style={{background:"#040d16",border:"1px solid #0a1a28",borderRadius:14,padding:"16px 20px",marginBottom:18}}>

                  {/* row 1: search + sort + view toggle */}
                  <div style={{display:"flex",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                    {/* search */}
                    <div style={{flex:"1 1 220px",background:"#020912",border:"1px solid #0d1e2e",borderRadius:8,padding:"8px 13px",display:"flex",alignItems:"center",gap:9}}>
                      <span style={{color:"#1e3a5f",fontSize:13}}>🔍</span>
                      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title, channel, niche…"
                        style={{background:"none",border:"none",outline:"none",color:"#6a9ab8",fontSize:11,fontFamily:"monospace",flex:1}}/>
                      {query&&<span onClick={()=>setQuery("")} style={{color:"#1e3a5f",cursor:"pointer",fontSize:12}}>✕</span>}
                    </div>
                    {/* sort */}
                    <select value={sort} onChange={e=>setSort(e.target.value)} style={{background:"#020912",border:"1px solid #0d1e2e",borderRadius:8,color:"#6a9ab8",padding:"8px 12px",fontSize:10,fontFamily:"monospace",cursor:"pointer",outline:"none"}}>
                      <option value="score">↓ Viral Score</option>
                      <option value="views">↓ Views</option>
                      <option value="ret">↓ Retention</option>
                    </select>
                    {/* view mode */}
                    <div style={{display:"flex",background:"#020912",border:"1px solid #0d1e2e",borderRadius:8,overflow:"hidden"}}>
                      {[["grid","⊞"],["list","☰"]].map(([v,icon])=>(
                        <button key={v} onClick={()=>setView(v)} style={{padding:"8px 13px",background:view===v?"#0d1e2e":"transparent",border:"none",color:view===v?"#00e5ff":"#1e3a5f",cursor:"pointer",fontSize:14,transition:"all 0.15s"}}>
                          {icon}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* row 2: niche chips */}
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                    {NICHES.map(n=>{
                      const c = NICHE_COLOR[n]||"#8ab";
                      const active = niche===n;
                      return (
                        <button key={n} onClick={()=>setNiche(n)} style={{
                          background:active?`${c}18`:"transparent",
                          border:`1px solid ${active?c+"55":"#0d1e2e"}`,
                          borderRadius:20,color:active?c:"#2a4a5a",
                          padding:"4px 12px",fontSize:9,cursor:"pointer",
                          fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1.2,textTransform:"uppercase",
                          transition:"all 0.15s"
                        }}>{n}</button>
                      );
                    })}
                  </div>

                  {/* row 3: country + platform */}
                  <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
                    <select value={country} onChange={e=>setCountry(e.target.value)} style={{background:"#020912",border:"1px solid #0d1e2e",borderRadius:8,color:"#6a9ab8",padding:"7px 12px",fontSize:10,fontFamily:"'Barlow Condensed',sans-serif",cursor:"pointer",outline:"none"}}>
                      <option value="All">🌍 All Countries</option>
                      {COUNTRIES.map(c=><option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                    </select>
                    <div style={{display:"flex",gap:6}}>
                      {PLATFORMS.map(p=>(
                        <button key={p} onClick={()=>setPlatform(p)} style={{
                          background:platform===p?"#0d1e2e":"transparent",
                          border:`1px solid ${platform===p?"#1e3a5f":"#0a1520"}`,
                          borderRadius:7,color:platform===p?"#8ab4d8":"#1e3a5f",
                          padding:"6px 12px",fontSize:9,cursor:"pointer",
                          fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,textTransform:"uppercase"
                        }}>{p}</button>
                      ))}
                    </div>
                    <div style={{marginLeft:"auto",fontSize:9,color:"#1e3a5f",fontFamily:"monospace"}}>
                      {filtered.length} / {VIDEOS.length} videos
                    </div>
                  </div>
                </div>

                {/* ── SECTION HEADER ── */}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                  <div>
                    <h2 style={{fontSize:20,fontWeight:900,color:"#c8dce8",fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:2,textTransform:"uppercase",display:"flex",alignItems:"center",gap:10}}>
                      🔥 Trending Now
                      {niche!=="All"&&<span style={{fontSize:13,color:NICHE_COLOR[niche]||"#8ab",background:`${NICHE_COLOR[niche]||"#8ab"}15`,padding:"2px 10px",borderRadius:20,border:`1px solid ${NICHE_COLOR[niche]||"#8ab"}33`}}>{niche}</span>}
                    </h2>
                    <p style={{fontSize:9,color:"#1e3a5f",fontFamily:"monospace",marginTop:3}}>Hover card 0.9s → auto preview · click ⚡ to clip</p>
                  </div>
                </div>

                {/* ── VIDEO GRID / LIST ── */}
                {filtered.length===0
                  ? <div style={{textAlign:"center",padding:"80px 20px",color:"#1e3a5f",fontFamily:"monospace",fontSize:12}}>
                      No videos match the current filters.<br/><span style={{fontSize:10,color:"#0d1e2e"}}>Try changing niche or country.</span>
                    </div>
                  : view==="grid"
                    ? <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:15}}>
                        {filtered.map((v,i)=>(
                          <div key={v.id} style={{animation:`slideIn 0.4s ease ${i*0.04}s both`}}>
                            <VideoCard video={v} onClip={clip} selected={selId===v.id}/>
                          </div>
                        ))}
                      </div>
                    : /* LIST VIEW */
                      <div style={{display:"flex",flexDirection:"column",gap:8}}>
                        {filtered.map(v=>(
                          <div key={v.id} style={{
                            background:selId===v.id?"#0a1e30":"#040d16",
                            border:`1px solid ${selId===v.id?"#00e5ff22":"#0a1a28"}`,
                            borderRadius:10,padding:"10px 14px",
                            display:"flex",alignItems:"center",gap:14,
                            transition:"all 0.2s"
                          }}>
                            <div style={{width:96,height:54,borderRadius:7,overflow:"hidden",flexShrink:0,position:"relative"}}>
                              <img src={v.errThumb?ytThumb(v.yt,"hqdefault"):ytThumb(v.yt)} onError={e=>{e.target.src=ytThumb(v.yt,"hqdefault");}} alt={v.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                              <div style={{position:"absolute",bottom:3,right:3,background:"#000000aa",borderRadius:3,padding:"1px 4px",fontSize:8,color:"#ccc",fontFamily:"monospace"}}>{v.dur}</div>
                            </div>
                            <div style={{flex:1,minWidth:0}}>
                              <div style={{fontSize:12,fontWeight:700,color:"#c8dce8",fontFamily:"'Barlow Condensed',sans-serif",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{v.title}</div>
                              <div style={{fontSize:9,color:"#2a4a5a",fontFamily:"monospace",marginTop:3,display:"flex",gap:8,flexWrap:"wrap"}}>
                                <span>{v.ch}</span><span>·</span><span>{v.views} views</span>
                                <span>·</span><NichePill niche={v.niche}/>
                                <span>·</span><span>{COUNTRIES.find(c=>c.code===v.country)?.flag}</span>
                              </div>
                            </div>
                            <div style={{width:80,flexShrink:0}}><TrendBar score={v.score}/></div>
                            <Badge type={v.badge}/>
                            <button onClick={()=>{if(v.ready)clip(v);}} style={{
                              background:v.ready?"linear-gradient(135deg,#00e5ff,#a259ff)":"#0d1e2e",
                              color:v.ready?"#000":"#1e3a5f",border:"none",borderRadius:7,
                              padding:"6px 14px",fontSize:10,fontWeight:900,cursor:v.ready?"pointer":"not-allowed",
                              fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1,flexShrink:0
                            }}>{v.ready?"ACLIP ⚡":"…"}</button>
                          </div>
                        ))}
                      </div>
                }
              </div>

              {/* ── RESULT PANEL ── */}
              {result&&(
                <div style={{position:"sticky",top:70,maxHeight:"calc(100vh - 88px)",overflowY:"auto"}}>
                  <ResultPanel video={result} onBack={()=>{setResult(null);setSelId(null);}}/>
                </div>
              )}
            </div>

            {/* ── FOOTER ── */}
            <div style={{marginTop:44,borderTop:"1px solid #0a1a28",paddingTop:18,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:20,height:20,borderRadius:5,background:"linear-gradient(135deg,#00e5ff,#a259ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>⚡</div>
                <span style={{fontSize:9,color:"#1e3a5f",fontFamily:"monospace"}}>ACLIP v0.9.2 — Automated Content Intelligence Clipper</span>
              </div>
              <div style={{fontSize:9,color:"#0d1e2e",fontFamily:"monospace"}}>Built with FFmpeg · FastAPI · Claude AI · React</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PROCESSING MODAL ── */}
      {proc&&procVid&&(
        <ProcessingModal video={procVid} onComplete={()=>{ setProc(false); setResult(procVid); }}/>
      )}
    </>
  );
}

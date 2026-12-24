const APP_HTML = "<!doctype html>\n<html lang=\"id\"><head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#090b16\"><title>Watch Together</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link href=\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n:root{color-scheme:dark;--bg:#090b16;--panel:#12182a;--panel2:#1a2239;--line:#293451;--text:#f4f5ff;--muted:#929bb7;--purple:#9273ff;--blue:#4b9eff;--green:#49d5a0;--red:#ff718d}*{box-sizing:border-box}html,body{width:100%;max-width:100%;overflow-x:clip}html{-webkit-text-size-adjust:100%;text-size-adjust:100%}body{margin:0;background:radial-gradient(ellipse at 10% -15%,#2b2052 0,transparent 42%),radial-gradient(ellipse at 95% 10%,#112c4c 0,transparent 32%),var(--bg);color:var(--text);font-family:\"DM Sans\",sans-serif;min-height:100vh;min-height:100svh;min-height:100dvh}button,input,textarea,select{font:inherit}button{cursor:pointer}.hidden{display:none!important}.muted{color:var(--muted)}.brand{display:flex;align-items:center;gap:10px;font:700 19px \"Space Grotesk\"}.logo{width:35px;height:35px;border-radius:12px;background:linear-gradient(145deg,#a184ff,#4d8eff);display:grid;place-items:center;box-shadow:0 7px 24px #785aff55}.eyebrow{color:#a99aff;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}.btn{border:1px solid var(--line);background:#1a2035;color:var(--text);border-radius:12px;padding:10px 14px;display:inline-flex;align-items:center;gap:8px;font-weight:700}.btn:hover{border-color:#7965db}.btn.primary{border:0;background:linear-gradient(110deg,#8c68ff,#477fe9);box-shadow:0 9px 28px #7657ff38}.btn.ghost{background:transparent}.btn.danger{color:#ff9aae;border-color:#583146;background:#271827}.field{display:grid;gap:7px}.field label{font-size:12px;font-weight:700;color:#b9c0d6}.field input,.field textarea,.field select,.search{width:100%;border:1px solid #2c3551;background:#0c1120;color:var(--text);border-radius:12px;padding:12px;outline:none}.field textarea{min-height:85px;resize:vertical}.field input:focus,.field textarea:focus,.field select:focus,.search:focus{border-color:#9077ff;box-shadow:0 0 0 3px #8b6cff22}.layout{width:100%;max-width:100%;min-width:0;min-height:100vh;min-height:100svh;min-height:100dvh;display:grid;grid-template-columns:minmax(0,240px) minmax(0,1fr);overflow-x:clip}.sidebar{min-width:0;padding:23px 15px;border-right:1px solid #ffffff0d;background:#090d1ad9;display:flex;flex-direction:column;gap:23px;position:sticky;top:0;height:100vh;height:100svh;height:100dvh}.nav{display:grid;gap:5px}.nav button,.friend-link{display:flex;align-items:center;gap:12px;padding:11px 12px;border:0;background:transparent;color:#aab3cd;border-radius:12px;text-align:left;width:100%;font-weight:600}.nav button.active,.nav button:hover,.friend-link:hover{background:linear-gradient(90deg,#30285a88,#202c4988);color:#fff}.side-label{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#69738f;font-weight:700;padding:0 12px;margin-bottom:7px}.mini,.avatar{flex:none;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#9674ff,#4399e8);color:white;font-weight:700;overflow:hidden}.mini{width:30px;height:30px;font-size:11px}.mini img,.avatar img{width:100%;height:100%;object-fit:cover}.presence{width:8px;height:8px;border-radius:50%;background:var(--green);margin-left:auto}.side-user{margin-top:auto;border:1px solid var(--line);border-radius:15px;background:#111729;padding:13px;display:flex;align-items:center;gap:10px}.side-user .meta{flex:1;min-width:0}.side-user strong{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.side-user small{color:var(--muted);font-size:10px}.main{width:100%;max-width:100%;min-width:0;padding:24px clamp(14px,3vw,38px) 45px;overflow-x:clip}.topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px}.content{width:100%;max-width:1400px;min-width:0;margin:auto}.welcome{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:22px}.welcome h1{font:700 clamp(28px,4vw,42px) \"Space Grotesk\";letter-spacing:-.05em;margin:5px 0}.welcome p{margin:0;color:var(--muted)}.hero{position:relative;overflow:hidden;border:1px solid #8d78ff4d;border-radius:24px;padding:30px;background:linear-gradient(115deg,#352b65,#1c315b 54%,#10233d);margin-bottom:25px;display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:185px}.hero h2{font:700 clamp(24px,3vw,34px) \"Space Grotesk\";letter-spacing:-.04em;margin:8px 0}.hero p{color:#d1d5ec;max-width:530px;line-height:1.6;margin:0 0 17px}.hero-mark{width:110px;height:110px;flex:none;border-radius:35px;background:linear-gradient(145deg,#a58aff,#558fff);display:grid;place-items:center;font-size:45px;box-shadow:0 14px 45px #0a0c1d88;transform:rotate(8deg)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:28px}.stat,.profile-stat{padding:15px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(145deg,#151b30,#101526)}.stat small,.profile-stat small{color:var(--muted);font-size:11px}.stat strong,.profile-stat strong{display:block;font:700 24px \"Space Grotesk\";margin-top:5px}.section-head{display:flex;align-items:center;justify-content:space-between;margin:21px 0 13px}.section-head h2{font:700 18px \"Space Grotesk\";margin:0}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.card{overflow:hidden;border:1px solid var(--line);border-radius:17px;background:#12182a;cursor:pointer}.thumb{height:130px;background:linear-gradient(135deg,#39285f,#1e4971);display:grid;place-items:center;position:relative}.thumb img{width:100%;height:100%;object-fit:cover}.thumb b{position:absolute;background:#090d1dcc;border:1px solid #ffffff70;border-radius:50%;width:44px;height:44px;display:grid;place-items:center}.card-info{padding:13px}.card-info strong{display:block;margin-bottom:7px}.meta-row{display:flex;justify-content:space-between;color:var(--muted);font-size:11px}.pill{display:inline-flex;padding:5px 8px;border:1px solid #413966;border-radius:99px;color:#c0b3ff;font-size:10px;font-weight:700}.empty{border:1px dashed #38425e;border-radius:16px;padding:25px;text-align:center;color:var(--muted);grid-column:1/-1}.panel{border:1px solid var(--line);background:#111729;border-radius:17px;padding:17px;min-width:0}.panel h3{font:700 15px \"Space Grotesk\";margin:0 0 13px}.auth-overlay{position:fixed;inset:0;z-index:20;background:#060812eF;backdrop-filter:blur(18px);display:grid;place-items:center;padding:20px}.auth-card{width:min(100%,450px);border:1px solid #394365;border-radius:25px;background:linear-gradient(145deg,#171e34,#0e1323);padding:27px;box-shadow:0 32px 100px #0009}.auth-card h1{font:700 27px \"Space Grotesk\";margin:18px 0 5px}.auth-card>p{color:var(--muted);margin:0 0 20px}.tabs{display:grid;grid-template-columns:1fr 1fr;padding:4px;background:#090e1d;border-radius:12px;margin:20px 0}.tabs button{border:0;color:var(--muted);background:transparent;padding:10px;border-radius:9px;font-weight:700}.tabs button.active{background:#292446;color:white}.form{display:grid;gap:12px}.note{margin-top:14px;color:#8c96b3;font-size:11px;line-height:1.55}.toast{position:fixed;z-index:50;right:20px;bottom:20px;background:#1c2940;border:1px solid #46577c;padding:13px 17px;border-radius:13px;box-shadow:0 10px 50px #0008;max-width:min(90vw,400px)}.cover{height:225px;border-radius:22px 22px 0 0;background:radial-gradient(circle at 75% 15%,#587de6,#4a367f 45%,#171b36);background-size:cover;background-position:center;border:1px solid #343d5d;border-bottom:0}.profile{background:#111729;border:1px solid #343d5d;border-radius:0 0 22px 22px;padding:0 24px 22px}.profile-top{display:flex;align-items:end;gap:16px;position:relative;margin-top:-55px}.avatar-xl{width:112px;height:112px;border:5px solid #111729;border-radius:28px;font:700 38px \"Space Grotesk\";box-shadow:0 13px 30px #080b18}.ident{min-width:0;flex:1;padding-bottom:9px}.ident h1{font:700 26px \"Space Grotesk\";margin:0 0 4px}.tag{color:#b0a2ff;font-size:12px}.actions{display:flex;gap:8px;padding-bottom:8px}.bio{margin:15px 0 18px;color:#b8c0d6;line-height:1.6}.profile-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.profile-stat{background:#0e1424;padding:13px}.profile-lower{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:15px}.edit-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}.wide{grid-column:1/-1}.person-card{border:1px solid var(--line);background:#12182a;padding:13px;border-radius:15px;display:flex;align-items:center;gap:10px;min-width:0}.people{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.activity-page{min-width:0}\n.activity-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:17px}\n.activity-intro h1{font:700 clamp(25px,3vw,34px) \"Space Grotesk\";margin:5px 0}\n.activity-intro p{color:var(--muted);font-size:12px;line-height:1.6;margin:0;max-width:720px}\n.activity-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}\n.activity-card{min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:#111a2c}\n.activity-person-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 13px 9px}\n.activity-person{display:flex;align-items:center;gap:9px;min-width:0;padding:0;border:0;background:transparent;color:var(--text);text-align:left}\n.activity-avatar{width:35px;height:35px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#9674ff,#4399e8);font-weight:700}\n.activity-avatar img{width:100%;height:100%;object-fit:cover}\n.activity-person strong,.activity-person small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.activity-person strong{font-size:12px}\n.activity-person small{margin-top:3px;color:var(--muted);font-size:10px}\n.activity-status{flex:none;padding:5px 8px;border:1px solid #39445b;border-radius:20px;color:#b7c1d7;font-size:9px;font-weight:700}\n.activity-status.watching{border-color:#28634d;background:#12382a;color:#8fe1b8}\n.activity-video{display:grid;grid-template-columns:112px minmax(0,1fr);gap:11px;padding:0 12px 12px;color:inherit;text-decoration:none}\n.activity-video:hover .activity-title{color:#b7a8ff}\n.activity-thumb{width:112px;aspect-ratio:16/9;overflow:hidden;border-radius:9px;background:#080d18}\n.activity-thumb img{width:100%;height:100%;object-fit:cover}\n.activity-details{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px}\n.activity-title{font-size:12px;font-weight:700;line-height:1.4;overflow-wrap:anywhere}\n.activity-room{color:#aeb8d0;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.activity-meta{color:var(--muted);font-size:10px;line-height:1.4}\n.activity-privacy{margin:0 0 14px;color:#91a0bb;font-size:11px;line-height:1.6}\n@media(max-width:650px){.activity-grid{grid-template-columns:1fr}.activity-video{grid-template-columns:100px minmax(0,1fr)}.activity-thumb{width:100px}.activity-intro{align-items:flex-start;flex-direction:column}}\n.chat-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:14px;min-height:500px}.chat-list,.chat-window,.room-chat{border:1px solid var(--line);border-radius:17px;background:#111729;overflow:hidden}.chat-list{padding:12px}.chat-list button{width:100%;border:0;background:transparent;color:#dce2f5;padding:10px;border-radius:12px;display:flex;align-items:center;gap:10px;text-align:left}.chat-list button.active,.chat-list button:hover{background:#242a45}.chat-window{display:flex;flex-direction:column;min-height:500px}.chat-window header,.room-chat header{padding:14px 17px;border-bottom:1px solid var(--line)}.stream{flex:1;overflow:auto;padding:17px;display:flex;flex-direction:column;gap:12px}.bubble{max-width:82%;align-self:flex-start;background:#202941;padding:10px 13px;border-radius:13px 13px 13px 4px;line-height:1.5;overflow-wrap:anywhere}.bubble.mine{align-self:flex-end;background:linear-gradient(120deg,#5947a1,#37558f);border-radius:13px 13px 4px 13px}.bubble small{display:block;color:#c7cdea99;font-size:10px;margin-top:4px}.compose{padding:11px;border-top:1px solid var(--line);display:flex;gap:8px}.compose input{flex:1;min-width:0}.watch-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:15px;align-items:start}.player-card{background:#080b14;border:1px solid var(--line);border-radius:18px;overflow:hidden}.player-frame{width:100%;aspect-ratio:16/9;background:#05070d;position:relative}.player-frame #yt-player{position:absolute;inset:0;width:100%;height:100%}.player-caption{padding:13px 15px;display:flex;justify-content:space-between;gap:10px}.room-chat{min-height:540px;display:flex;flex-direction:column}.room-chat .stream{max-height:430px}.msg{display:flex;gap:9px;align-items:start}.msg-body{min-width:0;flex:1;padding:8px 10px;border-radius:12px;background:#192239;overflow-wrap:anywhere}.msg-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.msg-meta b{font-size:11px;color:#c8baff}.msg-meta time{font-size:10px;color:var(--muted)}.msg-body p{font-size:12px;line-height:1.55;margin:4px 0 0;overflow-wrap:anywhere;white-space:pre-wrap}.room-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px}.room-head h1{font:700 25px \"Space Grotesk\";margin:7px 0}.room-sub{font-size:11px;color:var(--muted)}.room-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;min-width:0}.mobile-menu{display:none}\n@media(max-width:1200px){\n  .watch-grid{grid-template-columns:minmax(0,1fr)}\n  .player-frame{min-height:260px}\n  .room-chat{min-height:440px}\n  .room-chat .stream{max-height:360px;min-height:260px}\n  .topbar{flex-wrap:wrap}\n  .topbar>div:last-child{flex-wrap:wrap;min-width:0;max-width:100%}\n  .topbar .search{width:min(100%,270px)!important;min-width:0}\n}\n@media(max-width:1050px){.layout{grid-template-columns:215px minmax(0,1fr)}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.main{min-width:0}}\n@media(max-width:800px){\n  html,body{overflow-x:hidden}\n  .layout{grid-template-columns:minmax(0,1fr)}\n  .sidebar{position:fixed;z-index:12;left:0;top:0;bottom:0;width:min(250px,86vw);height:100vh;height:100svh;height:100dvh;overscroll-behavior:contain;transform:translateX(-105%);transition:.2s;box-shadow:22px 0 60px #0008}\n  .sidebar.open{transform:translateX(0)}\n  .mobile-menu{display:inline-flex}\n  .main{width:100%;min-width:0;padding:16px 13px 30px}\n  .topbar{width:100%;max-width:100%;flex-wrap:wrap;gap:10px}\n  .topbar>div:first-child,.topbar>div:last-child{min-width:0;max-width:100%}\n  .topbar>div:last-child{width:100%;flex-wrap:wrap}\n  .topbar .search{flex:1;min-width:0;width:auto!important}\n  .content,.welcome,.hero,.stats,.section-head,.watch-grid,.room-head,.player-card,.dm-page,.dm-shell{min-width:0;max-width:100%}\n  .watch-grid{grid-template-columns:minmax(0,1fr);gap:12px}\n  .player-frame{min-height:220px}\n  .room-chat{min-height:420px}\n  .room-chat .stream{max-height:340px;min-height:260px}\n  .profile-lower{grid-template-columns:1fr}\n  .cover{height:180px}\n}\n@media(max-width:560px){\n  input,select,textarea,.search{font-size:16px}\n  button,.btn{min-height:42px}\n  .welcome{align-items:start;flex-direction:column}\n  .hero{padding:21px;min-height:165px}\n  .hero-mark{width:65px;height:65px;font-size:30px;border-radius:22px}\n  .stats{gap:7px}\n  .stat{padding:10px}\n  .stat strong{font-size:18px}\n  .grid{grid-template-columns:1fr}\n  .thumb{height:150px}\n  .profile{padding:0 13px 15px}\n  .profile-top{flex-wrap:wrap;gap:10px}\n  .avatar-xl{width:88px;height:88px;font-size:31px;border-radius:22px}\n  .ident h1{font-size:21px}\n  .actions{width:100%;padding:0 0 10px}\n  .actions .btn{flex:1;justify-content:center}\n  .profile-stats{gap:6px}\n  .profile-stat{padding:9px}\n  .profile-stat strong{font-size:17px}\n  .profile-stat small{font-size:10px}\n  .edit-grid{grid-template-columns:1fr}\n  .wide{grid-column:auto}\n  .chat-layout{grid-template-columns:1fr}\n  .chat-list{display:flex;overflow:auto;gap:5px}\n  .chat-list button{min-width:170px}\n  .people{grid-template-columns:1fr}\n  .room-head{align-items:flex-start;flex-wrap:wrap}\n  .room-head>div:last-child{width:100%;flex-wrap:wrap}\n  .room-actions{width:100%;justify-content:flex-start}\n  .player-frame{min-height:200px}\n  .player-caption{align-items:flex-start;flex-direction:column}\n  .room-chat{min-height:400px}\n  .room-chat .stream{max-height:320px;min-height:240px}\n  .topbar{margin-bottom:18px}\n  .topbar>div:last-child{width:100%}\n  .topbar .search{flex:1}\n}\n\n/* WhatsApp-inspired private conversation */\n.dm-page{min-width:0}\n.dm-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px}\n.dm-intro h1{margin:5px 0 4px;font:700 clamp(24px,3vw,31px) \"Space Grotesk\"}\n.dm-intro p{margin:0;color:var(--muted);font-size:12px}\n.dm-shell{display:grid;grid-template-columns:290px minmax(0,1fr);height:min(720px,calc(100vh - 235px));min-height:560px;max-height:780px;border:1px solid #263640;border-radius:19px;overflow:hidden;background:#0b141a;box-shadow:0 18px 50px #0002}\n.dm-sidebar{display:flex;flex-direction:column;min-width:0;background:#111b21;border-right:1px solid #263640}\n.dm-sidebar-head{display:flex;align-items:center;justify-content:space-between;padding:17px 17px 12px}\n.dm-sidebar-head h2{margin:4px 0 0;font:700 20px \"Space Grotesk\"}\n.dm-sidebar-head .eyebrow{color:#86d7b1}\n.dm-count{min-width:27px;height:27px;padding:0 7px;display:grid;place-items:center;border-radius:20px;background:#20352f;color:#9ee5c1;font-size:11px;font-weight:700}\n.dm-search-wrap{height:40px;display:flex;align-items:center;gap:8px;margin:0 12px 10px;padding:0 12px;border-radius:10px;background:#202c33;color:#90a4ad}\n.dm-search-wrap input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:#e9edef;font:400 12px Inter, sans-serif}\n.dm-search-wrap input::placeholder{color:#86969e}\n.dm-friend-list{flex:1;min-height:0;overflow:auto;padding:3px 7px 12px}\n.dm-friend{width:100%;display:flex;align-items:center;gap:11px;padding:11px 10px;margin:2px 0;border:0;border-radius:11px;background:transparent;color:#e9edef;text-align:left;cursor:pointer;transition:background .16s}\n.dm-friend:hover{background:#1c2a31}\n.dm-friend.active{background:#263943}\n.dm-friend-avatar,.dm-header-avatar{flex:none;width:43px;height:43px;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#4a9c82,#347c72);color:#f4fff9;font-weight:700;font-size:14px}\n.dm-friend-avatar img,.dm-header-avatar img{width:100%;height:100%;object-fit:cover}\n.dm-friend-info{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}\n.dm-friend-info strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:650}\n.dm-friend-info small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8ea1aa;font-size:10px}\n.dm-friend-state{width:7px;height:7px;flex:none;border-radius:50%;background:#61717a}\n.dm-friend-state.online{background:#36c98a;box-shadow:0 0 0 3px #36c98a20}\n.dm-list-empty{padding:22px 14px;text-align:center;color:#82949c;font-size:12px;line-height:1.6}\n.dm-window{display:flex;min-width:0;min-height:0;flex-direction:column;background:#0b141a}\n.dm-header{height:72px;flex:none;display:flex;align-items:center;gap:12px;padding:12px 18px;background:#202c33;border-bottom:1px solid #2a3942}\n.dm-header-person{display:flex;align-items:center;gap:11px;flex:1;min-width:0}\n.dm-header-avatar{width:42px;height:42px}\n.dm-header-info{display:flex;min-width:0;flex-direction:column;gap:4px}\n.dm-header-info strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f0f4f5;font-size:13px}\n.dm-header-info small{color:#9eafb6;font-size:10px}\n.dm-header-actions{flex:none}\n.dm-header-actions .btn{border-color:#43545c;color:#d7e2e5}\n.dm-stream{position:relative;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:7px;padding:22px clamp(14px,4vw,48px);background-color:#0b141a;background-image:radial-gradient(circle at 20% 18%,#20322d48 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#243a3540 0 1px,transparent 1.6px),linear-gradient(135deg,#0b141a,#0e191e);background-size:36px 36px,44px 44px,auto;scroll-behavior:smooth}\n.dm-day{align-self:center;margin:7px 0 10px;padding:6px 11px;border:1px solid #2c3b42;border-radius:8px;background:#18252b;color:#b8c8ce;font-size:10px;box-shadow:0 1px 3px #0003}\n.dm-bubble{position:relative;max-width:min(78%,620px);align-self:flex-start;padding:9px 11px 6px;border:1px solid #2a3a41;border-radius:10px 10px 10px 3px;background:#202c33;color:#e9edef;box-shadow:0 1px 1px #0002;overflow-wrap:anywhere}\n.dm-bubble.mine{align-self:flex-end;border-color:#075e50;border-radius:10px 10px 3px 10px;background:#075e54}\n.dm-sender-avatar{width:19px;height:19px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:#3c6265;color:#e7f5f2;font-size:9px;font-weight:700}.dm-sender-avatar img{width:100%;height:100%;object-fit:cover}.dm-bubble-sender{display:flex;align-items:center;gap:6px;margin:0 0 5px;color:#a8d8cc;font-size:10px;font-weight:700;line-height:1.2}.dm-bubble.mine .dm-bubble-sender{justify-content:flex-end;color:#c7e9df}.dm-bubble-meta span{font-size:10px;letter-spacing:-2px;color:#c5e9df}.dm-bubble-text{font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-bubble-meta{display:flex;justify-content:flex-end;align-items:center;gap:5px;margin-top:4px;color:#b7c9c8;font-size:9px;line-height:1}\n.dm-bubble.mine .dm-bubble-meta{color:#b8d6cf}\n.dm-empty{align-self:center;max-width:340px;margin:auto;padding:20px 22px;border:1px solid #2b3d43;border-radius:14px;background:#17252a;color:#b5c5c9;text-align:center;font-size:12px;line-height:1.7}\n.dm-compose{flex:none;display:flex;align-items:center;gap:10px;padding:12px 16px;background:#202c33;border-top:1px solid #2a3942}\n.dm-compose-field{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0 14px;border:1px solid #34464e;border-radius:22px;background:#111b21;color:#91a4ac}\n.dm-compose-field input{width:100%;min-width:0;height:42px;border:0;outline:0;background:transparent;color:#edf3f4;font:400 13px Inter,sans-serif}\n.dm-compose-field input::placeholder{color:#899ba3}\n.dm-send{width:42px;height:42px;flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:#087e68;color:white;font-size:17px;cursor:pointer;transition:filter .15s,transform .15s}\n.dm-send:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}\n.dm-send:disabled{opacity:.4;cursor:not-allowed}\n.dm-no-friends{padding:30px 18px;text-align:center;color:#91a2a8;font-size:12px;line-height:1.7}\n@media(max-width:800px){\n  .dm-page{display:flex;flex-direction:column;min-height:calc(100dvh - 185px)}\n  .dm-shell{display:flex;flex:1;flex-direction:column;height:auto;min-height:58dvh;max-height:none;border-radius:16px}\n  .dm-sidebar{display:flex;flex:1;min-height:58dvh;border-right:0;border-bottom:0}\n  .dm-sidebar-head{padding:16px 15px 10px}\n  .dm-sidebar-head h2{font-size:18px}\n  .dm-search-wrap{height:42px;margin:0 12px 9px}\n  .dm-search-wrap input{font-size:15px}\n  .dm-friend-list{display:flex;flex:1;flex-direction:column;gap:2px;overflow-x:hidden;overflow-y:auto;padding:4px 9px 12px}\n  .dm-friend{width:100%;min-width:0;max-width:none;flex:none;margin:0;padding:12px 10px;border:0;border-bottom:1px solid #25333b;border-radius:10px;background:transparent}\n  .dm-friend.active{border-color:#25333b;background:#1d302e}\n  .dm-friend-avatar{width:46px;height:46px}\n  .dm-friend-info strong{font-size:13px}\n  .dm-friend-info small{font-size:10px}\n  .dm-window{display:none;min-height:0}\n  .dm-shell:not(.is-chat-open) .dm-window{display:none}\n  .dm-shell.is-chat-open .dm-sidebar{display:none}\n  .dm-shell.is-chat-open .dm-window{display:flex;flex:1;height:min(70dvh,760px);min-height:62dvh}\n  .dm-header{height:66px;padding:9px 11px}\n  .dm-stream{flex:1;min-height:0;max-height:none;padding:15px 12px}\n  .dm-bubble{max-width:88%}\n  .dm-compose{padding:9px 10px}\n  .dm-back{display:grid;width:38px;height:38px;flex:none;place-items:center;border:0;border-radius:50%;background:#31434a;color:#f2f7f8;font-size:21px;cursor:pointer}\n  .dm-header-person{gap:9px}\n}\n@media(min-width:801px){\n  .dm-back{display:none}\n  .dm-shell:not(.is-chat-open) .dm-window{display:flex}\n}\n@media(max-width:560px){\n  .dm-intro{margin-bottom:12px}\n  .dm-shell{border-radius:14px}\n  .dm-sidebar-head{padding:11px 12px 8px}\n  .dm-count{height:24px;min-width:24px}\n  .dm-friend{min-width:158px;gap:8px;padding:8px}\n  .dm-friend-info strong{font-size:11px}\n  .dm-friend-info small{font-size:9px}\n  .dm-header{gap:9px}\n  .dm-header-avatar{width:38px;height:38px}\n  .dm-header-info strong{font-size:12px}\n  .dm-stream{min-height:48vh;max-height:55vh;padding:13px 9px}\n  .dm-bubble{max-width:91%;padding:8px 10px 6px}\n  .dm-bubble-text{font-size:12px}\n  .dm-compose{gap:8px;padding:8px}\n  .dm-compose-field input{height:40px;font-size:12px}\n  .dm-send{width:40px;height:40px}\n}\n\n/* Live friend presence and in-app room invitations */\n.invite-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;margin-left:3px;border-radius:20px;background:#f06487;color:#fff;font-size:10px;font-weight:800}\n.developer-credit{display:flex;align-items:center;justify-content:center;gap:5px 12px;flex-wrap:wrap;padding:13px 8px 20px;color:var(--muted);font-size:10px;text-align:center;line-height:1.5}\n.developer-credit strong{color:#d8d0ff}\n.developer-credit a{color:#bba8ff;text-decoration:none;font-weight:700}\n.developer-credit a:hover{text-decoration:underline}\n.invite-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-card{width:min(540px,100%);max-height:min(82vh,760px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #34415e;border-radius:20px;background:linear-gradient(155deg,#171f36,#101625 65%);box-shadow:0 28px 90px #0009}\n.invite-card-head{padding:20px 20px 15px;border-bottom:1px solid #2d3853}\n.invite-card-head .eyebrow{color:#b9a4ff}\n.invite-card-head h2{margin:5px 0;font:700 22px \"Space Grotesk\"}\n.invite-card-head p{margin:0;color:var(--muted);font-size:12px;line-height:1.6}\n.invite-card-tools{padding:12px 16px 8px}\n.invite-card-tools input{width:100%;height:42px}\n.invite-online-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 18px 9px;color:var(--muted);font-size:11px}\n.invite-friend-list{flex:1;min-height:100px;overflow:auto;padding:0 12px 12px}\n.invite-friend{display:flex;align-items:center;gap:11px;padding:10px;border:1px solid transparent;border-radius:13px}\n.invite-friend+.invite-friend{margin-top:4px}\n.invite-friend:hover{background:#202b45}\n.invite-avatar{width:40px;height:40px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#8067d9,#3985c4);font-weight:800;color:white}\n.invite-avatar img{width:100%;height:100%;object-fit:cover}\n.invite-friend-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.invite-friend-info strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.invite-friend-info small{font-size:10px;color:var(--muted)}\n.invite-online-dot{width:7px;height:7px;display:inline-block;margin-right:5px;border-radius:50%;background:#5d6a80}\n.invite-online-dot.online{background:#47d49a;box-shadow:0 0 0 3px #47d49a20}\n.invite-action{min-width:102px;justify-content:center}\n.invite-action.sent{border-color:#3d816c;color:#8be0ba;background:#17352f}\n.invite-action.accepted{border-color:#3d816c;color:#8be0ba}\n.invite-action:disabled{opacity:.55;cursor:not-allowed}\n.invite-card-foot{padding:12px 16px;border-top:1px solid #2d3853;display:flex;justify-content:space-between;align-items:center;gap:10px}\n.invite-inbox-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-inbox-card{width:min(430px,100%);border:1px solid #4e4779;border-radius:20px;padding:22px;background:linear-gradient(145deg,#211d3f,#11182a 74%);box-shadow:0 28px 90px #000a}\n.invite-inbox-icon{width:58px;height:58px;display:grid;place-items:center;margin-bottom:13px;border-radius:18px;background:#40336f;color:#d6caff;font-size:26px}\n.invite-inbox-card h2{margin:0 0 5px;font:700 21px \"Space Grotesk\"}\n.invite-inbox-card p{color:#b8c0d5;font-size:12px;line-height:1.7}\n.invite-inbox-detail{display:flex;flex-direction:column;gap:5px;margin:14px 0;padding:13px;border:1px solid #3a3a5c;border-radius:13px;background:#141a2c}\n.invite-inbox-detail strong{font-size:13px}\n.invite-inbox-detail small{font-size:11px;color:var(--muted)}\n.invite-inbox-actions{display:flex;gap:9px;margin-top:16px}\n.invite-inbox-actions button{flex:1;justify-content:center;min-height:43px}\n.invite-accept{background:linear-gradient(120deg,#28ae7b,#278c82);border:0;color:#fff}\n.invite-decline{background:#2a3045;border:1px solid #424d66;color:#e1e5f3}\n.invite-note{margin-top:10px;color:#8994ad;font-size:10px;text-align:center}\n@media(max-width:560px){\n  .developer-credit{font-size:9px;gap:4px 9px}\n  .invite-card{border-radius:16px;max-height:88vh}\n  .invite-card-head{padding:16px 16px 12px}\n  .invite-card-head h2{font-size:19px}\n  .invite-friend-list{padding:0 9px 10px}\n  .invite-friend{gap:8px;padding:9px 7px}\n  .invite-action{min-width:88px;padding:8px 9px;font-size:10px}\n  .invite-inbox-card{padding:18px}\n}\n\n/* First-class developer information */\n.about-page{max-width:840px;margin:0 auto;padding:clamp(8px,3vw,28px) 0 32px}\n.about-card{position:relative;overflow:hidden;margin-top:18px;padding:clamp(22px,5vw,48px);border:1px solid #4d4b82;border-radius:25px;background:radial-gradient(ellipse at 90% 0%,#5940a850,transparent 45%),linear-gradient(145deg,#171d35,#101827);box-shadow:0 20px 60px #0003}\n.about-mark{width:76px;height:76px;display:grid;place-items:center;margin-bottom:23px;border:1px solid #aa9aff66;border-radius:24px;background:linear-gradient(145deg,#9b7aff,#427fdb);color:white;font:700 34px \"Space Grotesk\";box-shadow:0 12px 35px #6f5bd744}\n.about-card h1{margin:7px 0 10px;font:700 clamp(34px,7vw,50px) \"Space Grotesk\";letter-spacing:-.05em}\n.about-lead{max-width:610px;margin:0;color:#dce2f4;font:600 clamp(16px,2vw,19px)/1.6 \"DM Sans\",sans-serif}\n.about-divider{width:64px;height:3px;margin:24px 0;border-radius:9px;background:linear-gradient(90deg,#9b7aff,#50b5d5)}\n.about-copy{max-width:650px;color:#aab5cb;font-size:14px;line-height:1.9}\n.about-youtube{margin-top:10px;text-decoration:none}\n.about-channel{margin-top:11px;color:#8795b4;font-size:11px}\n.about-footnote{margin:14px 4px 0;color:var(--muted);font-size:11px;line-height:1.7;text-align:center}\n\n/* Sender identity, sticker pack and conversation previews */\n.dm-bubble-sender{margin:0 0 4px;color:#9fd8c7;font-size:10px;font-weight:750;letter-spacing:.01em}\n.dm-bubble.mine .dm-bubble-sender{color:#b8eadb;text-align:right}\n.dm-bubble-text{white-space:pre-wrap}\n.dm-sticker-message{display:flex;align-items:center;flex-direction:column;gap:2px;padding:2px 5px 1px}\n.dm-sticker-message span{font-size:clamp(44px,7vw,68px);line-height:1.13;filter:drop-shadow(0 5px 7px #0004)}\n.dm-sticker-message small{color:#bcd7d1;font-size:10px;font-weight:650}\n.dm-bubble.is-sticker{min-width:110px;background:transparent;border-color:transparent;box-shadow:none;padding:3px 6px}\n.dm-bubble.mine.is-sticker{background:transparent;border-color:transparent}\n.dm-bubble.is-sticker .dm-bubble-meta{color:#9bb0b2}\n.dm-friend-tag{color:#8ea1aa!important}\n.dm-friend-info .dm-preview{max-width:100%;color:#bdcbd0;font-size:10px}\n\n.dm-unread-count{min-width:19px;height:19px;display:inline-grid;place-items:center;padding:0 5px;border-radius:50px;background:#19a878;color:#fff;font-size:10px;font-weight:800;line-height:1}\n.dm-read-tick{font-size:11px;letter-spacing:-2px;color:#9ad8cd}\n.dm-bubble.mine .dm-read-tick{color:#bcece0}\n.dm-friend-side{display:flex;align-self:stretch;flex:none;flex-direction:column;align-items:flex-end;justify-content:space-between;padding:3px 0}\n.dm-friend-side time{color:#7f969d;font-size:9px;white-space:nowrap}\n.dm-sticker-toggle{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid #40545d;border-radius:50%;background:#26353c;color:#d5e9e4;font-size:22px;cursor:pointer}\n.dm-sticker-toggle[aria-expanded=\"true\"]{border-color:#50b895;background:#183d34;color:#a8f2d5}\n.dm-sticker-panel{flex:none;max-height:270px;overflow:auto;padding:11px 13px 13px;border-top:1px solid #33464d;background:#16252b}\n.dm-sticker-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 9px}\n.dm-sticker-heading strong{color:#e6f1ef;font-size:12px}\n.dm-sticker-heading small{color:#8fa7a9;font-size:10px}\n.dm-sticker-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}\n.dm-sticker-option{min-width:0;min-height:74px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:7px 3px;border:1px solid #34474e;border-radius:12px;background:#202f35;color:#e7f2f0;cursor:pointer;transition:transform .14s,border-color .14s,background .14s}\n.dm-sticker-option:hover{transform:translateY(-2px);border-color:#56b89a;background:#28433e}\n.dm-sticker-option:disabled{opacity:.45;cursor:wait}\n.dm-sticker-option span{font-size:29px;line-height:1.1}\n.dm-sticker-option small{font-size:9px;color:#b6c7c8;white-space:nowrap}\n.dm-compose{gap:8px}\n.dm-header-actions{flex:none}\n.dm-header-actions .btn{border-color:#43545c;color:#d7e2e5}\n.dm-stream{position:relative;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:7px;padding:22px clamp(14px,4vw,48px);background-color:#0b141a;background-image:radial-gradient(circle at 20% 18%,#20322d48 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#243a3540 0 1px,transparent 1.6px),linear-gradient(135deg,#0b141a,#0e191e);background-size:36px 36px,44px 44px,auto;scroll-behavior:smooth}\n.dm-day{align-self:center;margin:7px 0 10px;padding:6px 11px;border:1px solid #2c3b42;border-radius:8px;background:#18252b;color:#b8c8ce;font-size:10px;box-shadow:0 1px 3px #0003}\n.dm-bubble{position:relative;max-width:min(78%,620px);align-self:flex-start;padding:9px 11px 6px;border:1px solid #2a3a41;border-radius:10px 10px 10px 3px;background:#202c33;color:#e9edef;box-shadow:0 1px 1px #0002;overflow-wrap:anywhere}\n.dm-bubble.mine{align-self:flex-end;border-color:#075e50;border-radius:10px 10px 3px 10px;background:#075e54}\n.dm-sender-avatar{width:19px;height:19px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:#3c6265;color:#e7f5f2;font-size:9px;font-weight:700}.dm-sender-avatar img{width:100%;height:100%;object-fit:cover}.dm-bubble-sender{display:flex;align-items:center;gap:6px;margin:0 0 5px;color:#a8d8cc;font-size:10px;font-weight:700;line-height:1.2}.dm-bubble.mine .dm-bubble-sender{justify-content:flex-end;color:#c7e9df}.dm-bubble-meta span{font-size:10px;letter-spacing:-2px;color:#c5e9df}.dm-bubble-text{font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-bubble-meta{display:flex;justify-content:flex-end;align-items:center;gap:5px;margin-top:4px;color:#b7c9c8;font-size:9px;line-height:1}\n.dm-bubble.mine .dm-bubble-meta{color:#b8d6cf}\n.dm-empty{align-self:center;max-width:340px;margin:auto;padding:20px 22px;border:1px solid #2b3d43;border-radius:14px;background:#17252a;color:#b5c5c9;text-align:center;font-size:12px;line-height:1.7}\n.dm-compose{flex:none;display:flex;align-items:center;gap:10px;padding:12px 16px;background:#202c33;border-top:1px solid #2a3942}\n.dm-compose-field{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0 14px;border:1px solid #34464e;border-radius:22px;background:#111b21;color:#91a4ac}\n.dm-compose-field input{width:100%;min-width:0;height:42px;border:0;outline:0;background:transparent;color:#edf3f4;font:400 13px Inter,sans-serif}\n.dm-compose-field input::placeholder{color:#899ba3}\n.dm-send{width:42px;height:42px;flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:#087e68;color:white;font-size:17px;cursor:pointer;transition:filter .15s,transform .15s}\n.dm-send:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}\n.dm-send:disabled{opacity:.4;cursor:not-allowed}\n.dm-no-friends{padding:30px 18px;text-align:center;color:#91a2a8;font-size:12px;line-height:1.7}\n@media(max-width:800px){\n  .dm-page{display:flex;flex-direction:column;min-height:calc(100dvh - 185px)}\n  .dm-shell{display:flex;flex:1;flex-direction:column;height:auto;min-height:58dvh;max-height:none;border-radius:16px}\n  .dm-sidebar{display:flex;flex:1;min-height:58dvh;border-right:0;border-bottom:0}\n  .dm-sidebar-head{padding:16px 15px 10px}\n  .dm-sidebar-head h2{font-size:18px}\n  .dm-search-wrap{height:42px;margin:0 12px 9px}\n  .dm-search-wrap input{font-size:15px}\n  .dm-friend-list{display:flex;flex:1;flex-direction:column;gap:2px;overflow-x:hidden;overflow-y:auto;padding:4px 9px 12px}\n  .dm-friend{width:100%;min-width:0;max-width:none;flex:none;margin:0;padding:12px 10px;border:0;border-bottom:1px solid #25333b;border-radius:10px;background:transparent}\n  .dm-friend.active{border-color:#25333b;background:#1d302e}\n  .dm-friend-avatar{width:46px;height:46px}\n  .dm-friend-info strong{font-size:13px}\n  .dm-friend-info small{font-size:10px}\n  .dm-window{display:none;min-height:0}\n  .dm-shell:not(.is-chat-open) .dm-window{display:none}\n  .dm-shell.is-chat-open .dm-sidebar{display:none}\n  .dm-shell.is-chat-open .dm-window{display:flex;flex:1;height:min(70dvh,760px);min-height:62dvh}\n  .dm-header{height:66px;padding:9px 11px}\n  .dm-stream{flex:1;min-height:0;max-height:none;padding:15px 12px}\n  .dm-bubble{max-width:88%}\n  .dm-compose{padding:9px 10px}\n  .dm-back{display:grid;width:38px;height:38px;flex:none;place-items:center;border:0;border-radius:50%;background:#31434a;color:#f2f7f8;font-size:21px;cursor:pointer}\n  .dm-header-person{gap:9px}\n}\n@media(min-width:801px){\n  .dm-back{display:none}\n  .dm-shell:not(.is-chat-open) .dm-window{display:flex}\n}\n@media(max-width:560px){\n  .dm-intro{margin-bottom:12px}\n  .dm-shell{border-radius:14px}\n  .dm-sidebar-head{padding:11px 12px 8px}\n  .dm-count{height:24px;min-width:24px}\n  .dm-friend{min-width:158px;gap:8px;padding:8px}\n  .dm-friend-info strong{font-size:11px}\n  .dm-friend-info small{font-size:9px}\n  .dm-header{gap:9px}\n  .dm-header-avatar{width:38px;height:38px}\n  .dm-header-info strong{font-size:12px}\n  .dm-stream{min-height:48vh;max-height:55vh;padding:13px 9px}\n  .dm-bubble{max-width:91%;padding:8px 10px 6px}\n  .dm-bubble-text{font-size:12px}\n  .dm-compose{gap:8px;padding:8px}\n  .dm-compose-field input{height:40px;font-size:12px}\n  .dm-send{width:40px;height:40px}\n}\n\n/* Live friend presence and in-app room invitations */\n.invite-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;margin-left:3px;border-radius:20px;background:#f06487;color:#fff;font-size:10px;font-weight:800}\n.developer-credit{display:flex;align-items:center;justify-content:center;gap:5px 12px;flex-wrap:wrap;padding:13px 8px 20px;color:var(--muted);font-size:10px;text-align:center;line-height:1.5}\n.developer-credit strong{color:#d8d0ff}\n.developer-credit a{color:#bba8ff;text-decoration:none;font-weight:700}\n.developer-credit a:hover{text-decoration:underline}\n.invite-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-card{width:min(540px,100%);max-height:min(82vh,760px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #34415e;border-radius:20px;background:linear-gradient(155deg,#171f36,#101625 65%);box-shadow:0 28px 90px #0009}\n.invite-card-head{padding:20px 20px 15px;border-bottom:1px solid #2d3853}\n.invite-card-head .eyebrow{color:#b9a4ff}\n.invite-card-head h2{margin:5px 0;font:700 22px \"Space Grotesk\"}\n.invite-card-head p{margin:0;color:var(--muted);font-size:12px;line-height:1.6}\n.invite-card-tools{padding:12px 16px 8px}\n.invite-card-tools input{width:100%;height:42px}\n.invite-online-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 18px 9px;color:var(--muted);font-size:11px}\n.invite-friend-list{flex:1;min-height:100px;overflow:auto;padding:0 12px 12px}\n.invite-friend{display:flex;align-items:center;gap:11px;padding:10px;border:1px solid transparent;border-radius:13px}\n.invite-friend+.invite-friend{margin-top:4px}\n.invite-friend:hover{background:#202b45}\n.invite-avatar{width:40px;height:40px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#8067d9,#3985c4);font-weight:800;color:white}\n.invite-avatar img{width:100%;height:100%;object-fit:cover}\n.invite-friend-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.invite-friend-info strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.invite-friend-info small{font-size:10px;color:var(--muted)}\n.invite-online-dot{width:7px;height:7px;display:inline-block;margin-right:5px;border-radius:50%;background:#5d6a80}\n.invite-online-dot.online{background:#47d49a;box-shadow:0 0 0 3px #47d49a20}\n.invite-action{min-width:102px;justify-content:center}\n.invite-action.sent{border-color:#3d816c;color:#8be0ba;background:#17352f}\n.invite-action.accepted{border-color:#3d816c;color:#8be0ba}\n.invite-action:disabled{opacity:.55;cursor:not-allowed}\n.invite-card-foot{padding:12px 16px;border-top:1px solid #2d3853;display:flex;justify-content:space-between;align-items:center;gap:10px}\n.invite-inbox-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-inbox-card{width:min(430px,100%);border:1px solid #4e4779;border-radius:20px;padding:22px;background:linear-gradient(145deg,#211d3f,#11182a 74%);box-shadow:0 28px 90px #000a}\n.invite-inbox-icon{width:58px;height:58px;display:grid;place-items:center;margin-bottom:13px;border-radius:18px;background:#40336f;color:#d6caff;font-size:26px}\n.invite-inbox-card h2{margin:0 0 5px;font:700 21px \"Space Grotesk\"}\n.invite-inbox-card p{color:#b8c0d5;font-size:12px;line-height:1.7}\n.invite-inbox-detail{display:flex;flex-direction:column;gap:5px;margin:14px 0;padding:13px;border:1px solid #3a3a5c;border-radius:13px;background:#141a2c}\n.invite-inbox-detail strong{font-size:13px}\n.invite-inbox-detail small{font-size:11px;color:var(--muted)}\n.invite-inbox-actions{display:flex;gap:9px;margin-top:16px}\n.invite-inbox-actions button{flex:1;justify-content:center;min-height:43px}\n.invite-accept{background:linear-gradient(120deg,#28ae7b,#278c82);border:0;color:#fff}\n.invite-decline{background:#2a3045;border:1px solid #424d66;color:#e1e5f3}\n.invite-note{margin-top:10px;color:#8994ad;font-size:10px;text-align:center}\n@media(max-width:560px){\n  .developer-credit{font-size:9px;gap:4px 9px}\n  .invite-card{border-radius:16px;max-height:88vh}\n  .invite-card-head{padding:16px 16px 12px}\n  .invite-card-head h2{font-size:19px}\n  .invite-friend-list{padding:0 9px 10px}\n  .invite-friend{gap:8px;padding:9px 7px}\n  .invite-action{min-width:88px;padding:8px 9px;font-size:10px}\n  .invite-inbox-card{padding:18px}\n}\n\n/* First-class developer information */\n.about-page{max-width:840px;margin:0 auto;padding:clamp(8px,3vw,28px) 0 32px}\n.about-card{position:relative;overflow:hidden;margin-top:18px;padding:clamp(22px,5vw,48px);border:1px solid #4d4b82;border-radius:25px;background:radial-gradient(ellipse at 90% 0%,#5940a850,transparent 45%),linear-gradient(145deg,#171d35,#101827);box-shadow:0 20px 60px #0003}\n.about-mark{width:76px;height:76px;display:grid;place-items:center;margin-bottom:23px;border:1px solid #aa9aff66;border-radius:24px;background:linear-gradient(145deg,#9b7aff,#427fdb);color:white;font:700 34px \"Space Grotesk\";box-shadow:0 12px 35px #6f5bd744}\n.about-card h1{margin:7px 0 10px;font:700 clamp(34px,7vw,50px) \"Space Grotesk\";letter-spacing:-.05em}\n.about-lead{max-width:610px;margin:0;color:#dce2f4;font:600 clamp(16px,2vw,19px)/1.6 \"DM Sans\",sans-serif}\n.about-divider{width:64px;height:3px;margin:24px 0;border-radius:9px;background:linear-gradient(90deg,#9b7aff,#50b5d5)}\n.about-copy{max-width:650px;color:#aab5cb;font-size:14px;line-height:1.9}\n.about-youtube{margin-top:10px;text-decoration:none}\n.about-channel{margin-top:11px;color:#8795b4;font-size:11px}\n.about-footnote{margin:14px 4px 0;color:var(--muted);font-size:11px;line-height:1.7;text-align:center}\n\n/* Sender identity, sticker pack and conversation previews */\n.dm-bubble-sender{margin:0 0 4px;color:#9fd8c7;font-size:10px;font-weight:750;letter-spacing:.01em}\n.dm-bubble.mine .dm-bubble-sender{color:#b8eadb;text-align:right}\n.dm-bubble-text{white-space:pre-wrap}\n.dm-sticker-message{display:flex;align-items:center;flex-direction:column;gap:2px;padding:2px 5px 1px}\n.dm-sticker-message span{font-size:clamp(44px,7vw,68px);line-height:1.13;filter:drop-shadow(0 5px 7px #0004)}\n.dm-sticker-message small{color:#bcd7d1;font-size:10px;font-weight:650}\n.dm-bubble.is-sticker{min-width:110px;background:transparent;border-color:transparent;box-shadow:none;padding:3px 6px}\n.dm-bubble.mine.is-sticker{background:transparent;border-color:transparent}\n.dm-bubble.is-sticker .dm-bubble-meta{color:#9bb0b2}\n.dm-friend-tag{color:#8ea1aa!important}\n.dm-friend-info .dm-preview{max-width:100%;color:#bdcbd0;font-size:10px}\n\n.dm-unread-count{min-width:19px;height:19px;display:inline-grid;place-items:center;padding:0 5px;border-radius:50px;background:#19a878;color:#fff;font-size:10px;font-weight:800;line-height:1}\n.dm-read-tick{font-size:11px;letter-spacing:-2px;color:#9ad8cd}\n.dm-bubble.mine .dm-read-tick{color:#bcece0}\n.dm-friend-side{display:flex;align-self:stretch;flex:none;flex-direction:column;align-items:flex-end;justify-content:space-between;padding:3px 0}\n.dm-friend-side time{color:#7f969d;font-size:9px;white-space:nowrap}\n.dm-sticker-toggle{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid #40545d;border-radius:50%;background:#26353c;color:#d5e9e4;font-size:22px;cursor:pointer}\n.dm-sticker-toggle[aria-expanded=\"true\"]{border-color:#50b895;background:#183d34;color:#a8f2d5}\n.dm-sticker-panel{flex:none;max-height:270px;overflow:auto;padding:11px 13px 13px;border-top:1px solid #33464d;background:#16252b}\n.dm-sticker-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 9px}\n.dm-sticker-heading strong{color:#e6f1ef;font-size:12px}\n.dm-sticker-heading small{color:#8fa7a9;font-size:10px}\n.dm-sticker-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}\n.dm-sticker-option{min-width:0;min-height:74px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:7px 3px;border:1px solid #34474e;border-radius:12px;background:#202f35;color:#e7f2f0;cursor:pointer;transition:transform .14s,border-color .14s,background .14s}\n.dm-sticker-option:hover{transform:translateY(-2px);border-color:#56b89a;background:#28433e}\n.dm-sticker-option:disabled{opacity:.45;cursor:wait}\n.dm-sticker-option span{font-size:29px;line-height:1.1}\n.dm-sticker-option small{font-size:9px;color:#b6c7c8;white-space:nowrap}\n.dm-compose{gap:8px}\n.dm-header-actions{display:flex;align-items:center;gap:6px}\n.dm-search-panel{flex:none;padding:10px 13px;border-bottom:1px solid #2a3942;background:#16242a}\n.dm-search-form{display:flex;align-items:center;gap:7px}\n.dm-search-form input{flex:1;min-width:0;height:39px;padding:0 12px;border:1px solid #405159;border-radius:10px;background:#0c171c;color:#eef5f4;font-size:12px;outline:none}\n.dm-search-form input:focus{border-color:#65b99c;box-shadow:0 0 0 3px #65b99c22}\n.dm-search-form .btn{min-height:39px;padding:8px 11px}\n.dm-search-results{display:grid;gap:5px;max-height:190px;overflow:auto;margin-top:8px}\n.dm-search-result{display:flex;flex-direction:column;gap:4px;width:100%;padding:9px 11px;border:1px solid #30434a;border-radius:10px;background:#1c2d33;color:#e8f1f1;text-align:left}\n.dm-search-result:hover{border-color:#5baf92;background:#223b38}\n.dm-search-result strong{font-size:10px;color:#a9d8c8}\n.dm-search-result small{font-size:11px;color:#d7e1e1;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-search-empty{padding:8px 3px;color:#91a5aa;font-size:11px}\n.dm-search-hit{outline:2px solid #e6c86b;outline-offset:3px;box-shadow:0 0 0 6px #e6c86b20}\n.dm-reactions{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px}\n.dm-reaction,.dm-reaction-add{min-width:30px;min-height:27px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:3px 7px;border:1px solid #3a5057;border-radius:20px;background:#17272d;color:#e7f2ef;font-size:12px}\n.dm-reaction small{font-size:10px;color:#b9ccca}\n.dm-reaction.mine{border-color:#4caa8b;background:#194438;color:#b8f0da}\n.dm-reaction-add{min-width:27px;color:#a6bebc;background:#1a292e}\n.dm-reaction-picker{display:inline-flex;flex-wrap:wrap;gap:4px;padding:3px 5px;border:1px solid #344a50;border-radius:18px;background:#152329}\n.dm-reaction-picker button{width:29px;height:27px;min-height:27px;padding:0;border:0;border-radius:14px;background:transparent;color:#f2f6f5;font-size:15px}\n.dm-reaction-picker button:hover{background:#34534c}\n.dm-reaction:disabled,.dm-reaction-add:disabled,.dm-reaction-picker button:disabled{opacity:.45}\n@media(max-width:800px){\n  .dm-search-panel{padding:8px}\n  .dm-search-form{gap:5px}\n  .dm-search-form .btn{padding:7px 9px;font-size:11px}\n  .dm-search-results{max-height:160px}\n  .dm-reaction-picker{max-width:100%}\n}\n@media(max-width:800px){\n  .dm-sticker-panel{max-height:220px;padding:9px}\n  .dm-sticker-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n  .dm-sticker-option{min-height:66px}\n}\n@media(max-width:560px){\n  .dm-bubble-sender{font-size:10px}\n  .dm-sticker-message span{font-size:56px}\n  .dm-sticker-toggle{width:38px;height:38px}\n}\n</style></head><body>\n<div id=\"auth\" class=\"auth-overlay\"><div class=\"auth-card\"><div class=\"brand\"><span class=\"logo\">▶</span> Watch Together</div><div class=\"eyebrow\" style=\"margin-top:23px\">YOUR PEOPLE. YOUR PLAYLIST.</div><h1 id=\"authTitle\">Nonton bareng, lebih dekat.</h1><p id=\"authSub\">Buat room, undang teman, dan nikmati YouTube bersama.</p><div class=\"tabs\"><button id=\"tabLogin\" class=\"active\">Masuk</button><button id=\"tabRegister\">Buat akun</button></div><form id=\"authForm\" class=\"form\"><div id=\"displayField\" class=\"field hidden\"><label>Nama tampilan</label><input name=\"displayName\" maxlength=\"40\" placeholder=\"Nama yang dilihat teman\"></div><div id=\"usernameField\" class=\"field hidden\"><label>Username</label><input name=\"username\" maxlength=\"24\" pattern=\"[A-Za-z0-9_]{3,24}\" placeholder=\"contoh: narevv\"></div><div class=\"field\"><label>Email</label><input name=\"email\" type=\"email\" required placeholder=\"nama@email.com\"></div><div class=\"field\"><label>Password</label><input name=\"password\" type=\"password\" minlength=\"10\" required placeholder=\"Minimal 10 karakter\"></div><button class=\"btn primary\" type=\"submit\" style=\"justify-content:center;padding:13px\">Lanjutkan →</button></form><button class=\"btn\" disabled style=\"width:100%;justify-content:center;margin-top:12px;opacity:.5\">◎ Google Login — belum dikonfigurasi</button><div class=\"note\">Gunakan password unik. Google OAuth, reset password, dan verifikasi email belum aktif.</div></div></div>\n<div class=\"layout\"><aside class=\"sidebar\" id=\"sidebar\"><div class=\"brand\"><span class=\"logo\">▶</span> Watch Together</div><div><div class=\"side-label\">MENU</div><nav class=\"nav\"><button data-screen=\"home\" class=\"active\">⌂ &nbsp; Beranda</button><button data-screen=\"friends\">♧ &nbsp; Teman</button><button data-screen=\"activity\">◷ &nbsp; Aktivitas teman</button><button data-screen=\"messages\">▤ &nbsp; Pesan pribadi</button><button data-screen=\"profile\">◎ &nbsp; Profil saya</button><button data-screen=\"about\">✦ &nbsp; Tentang developer</button></nav></div><div><div class=\"side-label\">TEMAN</div><div id=\"sideFriends\" class=\"muted\" style=\"font-size:12px;padding:8px\">Masuk untuk melihat daftar teman.</div></div><div class=\"side-user\"><div class=\"mini\" id=\"sideAvatar\">W</div><div class=\"meta\"><strong id=\"sideName\">Welcome</strong><small id=\"sideTag\">Belum masuk</small></div><button id=\"logout\" class=\"btn ghost\" style=\"padding:7px\">↗</button></div></aside>\n<main class=\"main\"><header class=\"topbar\"><div style=\"display:flex;align-items:center;gap:12px\"><button id=\"mobileMenu\" class=\"btn ghost mobile-menu\">☰</button><div><div class=\"eyebrow\">WATCH TOGETHER / SOCIAL WATCH PARTY</div><div class=\"muted\" style=\"font-size:11px;margin-top:3px\">Watch together, stay connected.</div></div></div><div style=\"display:flex;gap:9px;align-items:center\"><input id=\"quickSearch\" class=\"search\" style=\"width:210px\" placeholder=\"Cari Friend Tag...\"><button id=\"inviteInbox\" class=\"btn ghost\" title=\"Undangan nobar\">✉ <span id=\"inviteBadge\" class=\"invite-badge hidden\">0</span></button><button id=\"topCreate\" class=\"btn primary\">＋ Buat room</button></div></header><div id=\"content\" class=\"content\"></div><div class=\"muted\" style=\"font-size:10px;text-align:center;margin-top:26px\">YouTube playback tunduk pada izin embed dan kondisi jaringan. Sinkronisasi realtime via WebSocket dengan polling sebagai cadangan.</div><div class=\"developer-credit\"><span>Dirancang dan dikembangkan dengan dedikasi oleh <strong>Narevv</strong>.</span><span>Setiap ruang yang dibangun adalah ajakan untuk berbagi cerita dan waktu bersama.</span><a href=\"https://www.youtube.com/@narevvsky\" target=\"_blank\" rel=\"noopener noreferrer\">Dukung developer · YouTube @narevvsky ↗</a></div></main></div><div id=\"toast\" class=\"toast hidden\"></div><div id=\"modal\"></div><div id=\"inviteLayer\"></div>\n<script>\nconst DM_STICKERS=[\n  {id:\"wave\",emoji:\"👋\",label:\"Halo!\"},\n  {id:\"laugh\",emoji:\"😂\",label:\"Ngakak\"},\n  {id:\"love\",emoji:\"🥰\",label:\"Sayang\"},\n  {id:\"heart\",emoji:\"❤️\",label:\"Love\"},\n  {id:\"cry\",emoji:\"😭\",label:\"Huhu\"},\n  {id:\"hug\",emoji:\"🫂\",label:\"Peluk\"},\n  {id:\"thanks\",emoji:\"🙏\",label:\"Makasih\"},\n  {id:\"fire\",emoji:\"🔥\",label:\"Mantap\"},\n  {id:\"clap\",emoji:\"👏\",label:\"Keren\"},\n  {id:\"party\",emoji:\"🎉\",label:\"Yeay!\"},\n  {id:\"cool\",emoji:\"😎\",label:\"Santai\"},\n  {id:\"think\",emoji:\"🤔\",label:\"Hmm...\"},\n  {id:\"shy\",emoji:\"🥹\",label:\"Terharu\"},\n  {id:\"sleepy\",emoji:\"😴\",label:\"Ngantuk\"},\n  {id:\"cat\",emoji:\"🐱\",label:\"Meow\"},\n  {id:\"popcorn\",emoji:\"🍿\",label:\"Nonton yuk\"},\n  {id:\"eyes\",emoji:\"👀\",label:\"Lihat nih\"},\n  {id:\"ok\",emoji:\"👌\",label:\"Oke\"}\n];\nconst DM_REACTIONS=[\"👍\",\"❤️\",\"😂\",\"🔥\",\"😮\",\"😢\",\"🎉\",\"👏\"];\nlet dmFocusMessageId=\"\",dmSearchOpen=false;\nconst API=\"/api\";const S={token:sessionStorage.getItem(\"wt_token\")||\"\",me:null,screen:\"home\",friends:[],peer:null,room:null,cursor:0,poll:null,memberPoll:null,dmPoll:null,player:null,playerLoadId:0,playerTimer:null,ready:false,syncing:false,roomSocket:null,roomSocketRetry:null,roomSocketPing:null,roomSocketAttempts:0,viewTag:null,presenceTimer:null,inviteTimer:null,friendRefreshTimer:null,activeInviteId:null,roomInviteTimer:null,roomInviteId:null};\nconst $=s=>document.querySelector(s),esc=s=>String(s==null?\"\":s).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst initials=s=>(s||\"W\").trim().split(/\\s+/).slice(0,2).map(x=>x[0]).join(\"\").toUpperCase();\nconst duration=s=>{s=Math.max(0,+s||0);return s>=3600?Math.floor(s/3600)+\"j \"+Math.floor(s%3600/60)+\"m\":Math.floor(s/60)+\"m\"};\nfunction notice(t){const x=$(\"#toast\");x.textContent=t;x.classList.remove(\"hidden\");clearTimeout(notice.timer);notice.timer=setTimeout(()=>x.classList.add(\"hidden\"),3200)}\nasync function api(path,opt={}){const headers={...(opt.headers||{})};if(S.token)headers.Authorization=\"Bearer \"+S.token;if(opt.body)headers[\"Content-Type\"]=\"application/json\";const r=await fetch(API+path,{...opt,headers});let d={};try{d=await r.json()}catch{}if(r.status===401&&S.token){S.token=\"\";sessionStorage.removeItem(\"wt_token\");showAuth()}if(!r.ok)throw new Error(d.error||\"Request gagal (\"+r.status+\")\");return d}\nfunction showAuth(){$(\"#auth\").classList.remove(\"hidden\")}\nfunction authMode(reg){$(\"#tabLogin\").classList.toggle(\"active\",!reg);$(\"#tabRegister\").classList.toggle(\"active\",reg);$(\"#displayField\").classList.toggle(\"hidden\",!reg);$(\"#usernameField\").classList.toggle(\"hidden\",!reg);$(\"#authTitle\").textContent=reg?\"Mulai ruang nobarmu.\":\"Nonton bareng, lebih dekat.\";$(\"#authSub\").textContent=reg?\"Buat identitasmu dan temukan teman untuk menonton.\":\"Masuk dan lanjutkan sesi menonton bersama.\";$(\"#authForm\").dataset.mode=reg?\"register\":\"login\"}\n$(\"#tabLogin\").onclick=()=>authMode(false);$(\"#tabRegister\").onclick=()=>authMode(true);\n$(\"#authForm\").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.currentTarget),reg=e.currentTarget.dataset.mode===\"register\",d={email:f.get(\"email\"),password:f.get(\"password\")};if(reg){d.username=f.get(\"username\");d.displayName=f.get(\"displayName\")}try{const r=await api(\"/auth/\"+(reg?\"register\":\"login\"),{method:\"POST\",body:JSON.stringify(d)});S.token=r.token;sessionStorage.setItem(\"wt_token\",S.token);$(\"#auth\").classList.add(\"hidden\");await boot();notice(\"Berhasil masuk.\")}catch(x){notice(x.message)}};\n$(\"#logout\").onclick=async()=>{stopSocialServices();try{await api(\"/auth/logout\",{method:\"POST\",body:\"{}\"})}catch{}S.token=\"\";S.me=null;sessionStorage.removeItem(\"wt_token\");$(\"#inviteLayer\").innerHTML=\"\";$(\"#modal\").innerHTML=\"\";showAuth()};\n$(\"#mobileMenu\").onclick=()=>$(\"#sidebar\").classList.toggle(\"open\");$(\"#topCreate\").onclick=createRoomDialog;$(\"#inviteInbox\").onclick=openInviteInbox;\ndocument.querySelectorAll(\"[data-screen]\").forEach(b=>b.onclick=()=>go(b.dataset.screen));\n$(\"#quickSearch\").onkeydown=e=>{if(e.key===\"Enter\"){go(\"friends\");searchUser(e.target.value.trim())}};\nasync function boot(){\n  if(!S.token){showAuth();return}\n  try{\n    const r=await api(\"/me\");\n    S.me={...r.user,user_id:r.user.user_id||r.user.id,id:r.user.id||r.user.user_id};\n    $(\"#auth\").classList.add(\"hidden\");\n    $(\"#sideName\").textContent=S.me.display_name;\n    $(\"#sideTag\").textContent=S.me.friend_tag;\n    $(\"#sideAvatar\").innerHTML=S.me.avatar_url?'<img src=\"'+esc(S.me.avatar_url)+'\">':esc(initials(S.me.display_name));\n    const q=new URLSearchParams(location.search);\n    if(q.get(\"room\")){\n      setAppHistory(\"home\",null,null,true);\n      await joinRoom(q.get(\"room\"),q.get(\"invite\")||\"\",null,\"push\");\n    }else{\n      if(!history.state?.watchTogether)setAppHistory(\"home\",null,null,true);\n      else if(history.state.screen!==\"home\"&&!S.me)setAppHistory(\"home\",null,null,true);\n      render();\n    }\n    startSocialServices();\n    friends();\n  }catch(error){\n    stopSocialServices();\n    if(!S.token){showAuth();return}\n    $(\"#auth\").classList.add(\"hidden\");\n    if(S.me){render();notice(\"Koneksi terganggu. Sesi tetap disimpan; coba muat ulang jika data belum tampil.\");}\n    else showSessionRecovery(error);\n  }\n}\nasync function friends(){\n  try{\n    S.friends=(await api(\"/friends\")).friends||[];\n    $(\"#sideFriends\").innerHTML=S.friends.slice(0,10).map(p=>'<button class=\"friend-link\" data-dm=\"'+esc(p.user_id)+'\"><span class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</span>'+esc(p.display_name)+'<span class=\"presence\" title=\"'+esc(p.presence)+'\" style=\"background:'+(p.presence===\"online\"?\"var(--green)\":p.presence===\"away\"?\"#d4a75b\":\"#606985\")+'\"></span></button>').join(\"\")||\"Belum ada teman.\";\n    $(\"#sideFriends\").querySelectorAll(\"[data-dm]\").forEach(b=>b.onclick=()=>{S.peer=b.dataset.dm;go(\"messages\")});\n    if(S.screen===\"messages\"){\n      if(S.peer)updateDMFriendBadges();\n      else messages();\n    }\n  }catch{}\n}\nfunction updateDMFriendBadges(){\n  const list=$(\"#dmFriends\");if(!list)return;\n  for(const p of S.friends){\n    const row=Array.from(list.querySelectorAll(\"[data-peer]\")).find(x=>x.dataset.peer===p.user_id);\n    if(!row)continue;\n    const side=row.querySelector(\".dm-friend-side\");\n    if(!side)continue;\n    let badge=side.querySelector(\".dm-unread-count\");\n    const count=Math.max(0,Number(p.unread_count)||0);\n    if(count&&!badge){\n      badge=document.createElement(\"span\");badge.className=\"dm-unread-count\";\n      side.insertBefore(badge,side.querySelector(\".dm-friend-state\"));\n    }\n    if(badge){\n      if(!count){badge.remove();continue}\n      badge.textContent=count>99?\"99+\":String(count);\n      badge.setAttribute(\"aria-label\",count+\" pesan belum dibaca\");\n    }\n  }\n}\nfunction setAppHistory(screen,roomId=null,inviteToken=null,replace=false){\n  const state={watchTogether:true,screen,roomId:roomId||null,inviteToken:inviteToken||null};\n  const url=roomId?location.pathname+\"?room=\"+encodeURIComponent(roomId)+(inviteToken?\"&invite=\"+encodeURIComponent(inviteToken):\"\"):location.pathname;\n  if(replace)history.replaceState(state,\"\",url);\n  else history.pushState(state,\"\",url);\n}\nfunction go(screen,{historyMode=\"push\"}={}){\n  if(S.room&&screen!==\"room\")void leaveRoom({updateHistory:false});\n  S.screen=screen;\n  if(screen!==\"messages\")stopDm();\n  if(historyMode===\"push\"&&(!history.state?.watchTogether||history.state.screen!==screen||history.state.roomId))setAppHistory(screen);\n  else if(historyMode===\"replace\")setAppHistory(screen,null,null,true);\n  document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.toggle(\"active\",b.dataset.screen===screen));\n  $(\"#sidebar\").classList.remove(\"open\");\n  render();\n}\nasync function handleAppPopState(event){\n  const target=event.state?.watchTogether?event.state:null;\n  if(!target){\n    if(S.room)await leaveRoom({updateHistory:false});\n    return;\n  }\n  if(S.room&&S.room.id!==target.roomId)await leaveRoom({updateHistory:false});\n  if(target.screen===\"room\"&&target.roomId){\n    if(!S.room||S.room.id!==target.roomId)await joinRoom(target.roomId,target.inviteToken||\"\",null,\"none\");\n    else{S.screen=\"room\";renderRoom(S.room);}\n    return;\n  }\n  if(S.room)await leaveRoom({updateHistory:false});\n  S.screen=target.screen||\"home\";\n  if(S.screen===\"room\")S.screen=\"home\";\n  if(S.screen!==\"messages\")stopDm();\n  document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.toggle(\"active\",b.dataset.screen===S.screen));\n  render();\n}\nwindow.addEventListener(\"popstate\",handleAppPopState);\nfunction showSessionRecovery(error){\n  const message=error?.message||\"Koneksi ke server sedang terganggu.\";\n  $(\"#content\").innerHTML='<section class=\"panel session-recovery\"><div class=\"eyebrow\">SESI TETAP TERSIMPAN</div><h2 style=\"font:700 22px Space Grotesk;margin:8px 0\">Tidak bisa memuat halaman.</h2><p class=\"muted\" style=\"font-size:13px;line-height:1.65\">'+esc(message)+'</p><p class=\"muted\" style=\"font-size:12px\">Akunmu belum dikeluarkan. Periksa koneksi internet lalu coba lagi.</p><button class=\"btn primary\" id=\"retryBoot\">↻ Coba lagi</button></section>';\n  $(\"#retryBoot\").onclick=boot;\n}\nfunction render(){if(!S.me)return showAuth();if(S.screen===\"home\")home();if(S.screen===\"profile\")profile(S.me);if(S.screen===\"friends\")friendPage();if(S.screen===\"activity\")friendActivity();if(S.screen===\"messages\")messages();if(S.screen===\"about\")about()}\nfunction friendActivity(){\n  $(\"#content\").innerHTML='<section class=\"activity-page\"><div class=\"activity-intro\"><div><div class=\"eyebrow\">YOUR CIRCLE / WATCH ACTIVITY</div><h1>Aktivitas teman</h1><p>Lihat apa yang baru ditonton teman-temanmu. Panel ini hanya menampilkan satu aktivitas terbaru per teman dalam 7 hari terakhir.</p></div><button id=\"refreshActivity\" class=\"btn ghost\">↻ Segarkan</button></div><p class=\"activity-privacy\">Privasi tetap diutamakan: hanya teman yang mengizinkan riwayatnya dibagikan yang muncul. Aktivitas dari room privat tidak pernah ditampilkan di panel ini.</p><div id=\"friendActivityFeed\" class=\"activity-grid\"><div class=\"empty\">Memuat aktivitas teman...</div></div></section>';\n  $(\"#refreshActivity\").onclick=loadFriendActivity;\n  void loadFriendActivity();\n}\nasync function loadFriendActivity(){\n  const feed=$(\"#friendActivityFeed\");\n  if(!feed)return;\n  feed.innerHTML='<div class=\"empty\">Memuat aktivitas teman...</div>';\n  try{\n    const result=await api(\"/friends/activity?limit=24\");\n    const rows=Array.isArray(result.activities)?result.activities:[];\n    if(!rows.length){\n      feed.innerHTML='<div class=\"empty\">Belum ada aktivitas teman yang bisa dibagikan. Riwayat privat dan tontonan dari room private tidak ditampilkan.</div>';\n      return;\n    }\n    feed.innerHTML=rows.map(item=>{\n      const videoId=String(item.video_id||\"\");\n      if(!/^[A-Za-z0-9_-]{11}$/.test(videoId))return \"\";\n      const title=String(item.video_title||\"\").trim()||(\"Video YouTube · \"+videoId);\n      const active=item.activity_state===\"watching\";\n      const rawTime=String(item.ended_at||item.started_at||\"\");\n      const stamp=new Date(rawTime.includes(\"T\")?rawTime:rawTime.replace(\" \",\"T\")+\"Z\");\n      const when=Number.isNaN(stamp.getTime())?\"Waktu tidak tersedia\":stamp.toLocaleString(\"id-ID\",{day:\"2-digit\",month:\"short\",hour:\"2-digit\",minute:\"2-digit\"});\n      const avatar=item.avatar_url?'<img src=\"'+esc(item.avatar_url)+'\" alt=\"\">':esc(initials(item.display_name));\n      const thumbnail=\"https://i.ytimg.com/vi/\"+encodeURIComponent(videoId)+\"/hqdefault.jpg\";\n      return '<article class=\"activity-card\"><div class=\"activity-person-row\"><button type=\"button\" class=\"activity-person\" data-activity-profile=\"'+esc(item.friend_tag)+'\"><span class=\"activity-avatar\">'+avatar+'</span><span><strong>'+esc(item.display_name)+'</strong><small>'+esc(item.friend_tag)+'</small></span></button><span class=\"activity-status '+(active?\"watching\":\"\")+'\">'+(active?\"SEDANG MENONTON\":\"TERAKHIR MENONTON\")+'</span></div><a class=\"activity-video\" href=\"https://www.youtube.com/watch?v='+encodeURIComponent(videoId)+'\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"activity-thumb\"><img src=\"'+thumbnail+'\" alt=\"\" loading=\"lazy\"></span><span class=\"activity-details\"><strong class=\"activity-title\">'+esc(title)+'</strong><small class=\"activity-room\">'+esc(item.room_title||\"Room publik\")+'</small><span class=\"activity-meta\">'+esc(when)+' · '+(active?\"Berlangsung \"+esc(duration(item.duration_seconds)):\"Durasi \"+esc(duration(item.duration_seconds)))+'</span></span></a></article>';\n    }).join(\"\")||'<div class=\"empty\">Tidak ada aktivitas publik yang dapat ditampilkan saat ini.</div>';\n    feed.querySelectorAll(\"[data-activity-profile]\").forEach(button=>button.onclick=()=>viewProfile(button.dataset.activityProfile));\n  }catch(error){\n    feed.innerHTML='<div class=\"empty\">Gagal memuat aktivitas: '+esc(error.message)+'<br><button type=\"button\" class=\"btn ghost\" id=\"retryActivity\" style=\"margin-top:10px\">↻ Coba lagi</button></div>';\n    $(\"#retryActivity\")?.addEventListener(\"click\",loadFriendActivity);\n  }\n}\nfunction about(){\n  $(\"#content\").innerHTML='<section class=\"about-page\"><div class=\"eyebrow\">BUILT WITH PURPOSE</div><div class=\"about-card\"><div class=\"about-mark\">N</div><div class=\"eyebrow\">DEVELOPER / CREATOR</div><h1>Narevv</h1><p class=\"about-lead\">Watch Together dibangun untuk membuat jarak terasa lebih dekat melalui tontonan dan percakapan bersama.</p><div class=\"about-divider\"></div><p class=\"about-copy\">Proyek ini tumbuh dari ide sederhana: membuat ruang digital tempat teman bisa berkumpul, menonton, dan berbagi momen tanpa harus berada di tempat yang sama. Pengembangan dilakukan bertahap—mendengarkan masukan pengguna, memperbaiki kesalahan, dan terus meningkatkan pengalaman.</p><a class=\"btn primary about-youtube\" href=\"https://www.youtube.com/@narevvsky\" target=\"_blank\" rel=\"noopener noreferrer\">▶ Kunjungi YouTube Narevv ↗</a><div class=\"about-channel\">@narevvsky · YouTube</div></div><p class=\"about-footnote\">Terima kasih telah menggunakan Watch Together dan ikut membantu proyek ini berkembang.</p></section>';\n}\nfunction home(){const c=$(\"#content\");c.innerHTML='<section class=\"welcome\"><div><div class=\"eyebrow\">YOUR NEXT WATCH PARTY STARTS HERE</div><h1>Hey, '+esc(S.me.display_name)+' ✦</h1><p>Temukan temanmu, buat room, dan nikmati tontonan bersama.</p></div><button id=\"myProfile\" class=\"btn\">Lihat profil ↗</button></section><section class=\"hero\"><div><div class=\"eyebrow\">SINKRON. SOSIAL. SERU.</div><h2>One screen. Many friends.<br>One shared moment.</h2><p>Tempel tautan YouTube, undang teman, lalu mulai menonton. Semua sesi nobar tercatat di riwayatmu.</p><button id=\"heroCreate\" class=\"btn primary\">＋ Mulai watch party</button></div><div class=\"hero-mark\">▶</div></section><div class=\"stats\" id=\"stats\"><div class=\"stat\"><small>Total sesi nobar</small><strong>—</strong></div><div class=\"stat\"><small>Waktu menonton</small><strong>—</strong></div><div class=\"stat\"><small>Teman</small><strong>'+S.friends.length+'</strong></div></div><div class=\"section-head\"><h2>Room publik</h2><button id=\"refresh\" class=\"btn ghost\">↻ Segarkan</button></div><div id=\"rooms\" class=\"grid\"><div class=\"empty\">Memuat room...</div></div><div class=\"section-head\"><h2>Riwayat terbaru</h2></div><div class=\"panel\" id=\"history\">Memuat...</div>';$(\"#myProfile\").onclick=()=>go(\"profile\");$(\"#heroCreate\").onclick=createRoomDialog;$(\"#refresh\").onclick=roomCards;roomCards();loadStats()}\nasync function roomCards(){try{const r=await api(\"/rooms\"),all=[...(r.myRooms||[]),...(r.publicRooms||[]).filter(x=>!(r.myRooms||[]).some(y=>y.id===x.id))];$(\"#rooms\").innerHTML=all.length?all.slice(0,9).map(x=>'<article class=\"card\" data-room=\"'+esc(x.id)+'\"><div class=\"thumb\"><img src=\"https://i.ytimg.com/vi/'+esc(x.video_id)+'/hqdefault.jpg\"><b>▶</b></div><div class=\"card-info\"><strong>'+esc(x.title)+'</strong><div class=\"meta-row\"><span>'+esc(x.host_name||\"Host\")+' · '+x.participant_count+' orang</span><span class=\"pill\">'+x.visibility+'</span></div></div></article>').join(\"\"):'<div class=\"empty\">Belum ada room. Buat yang pertama!</div>';$(\"#rooms\").querySelectorAll(\"[data-room]\").forEach(b=>b.onclick=()=>joinRoom(b.dataset.room))}catch(e){$(\"#rooms\").textContent=e.message}}\nasync function loadStats(){try{const [s,h]=await Promise.all([api(\"/stats\"),api(\"/history\")]);$(\"#stats\").innerHTML='<div class=\"stat\"><small>Total sesi nobar</small><strong>'+s.sessions+'</strong></div><div class=\"stat\"><small>Waktu menonton</small><strong>'+duration(s.watchSeconds)+'</strong></div><div class=\"stat\"><small>Teman</small><strong>'+s.friends+'</strong></div>';$(\"#history\").innerHTML=h.sessions.slice(0,5).map(x=>'<div style=\"display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line)\"><strong>'+esc(x.room_title)+'</strong><span class=\"pill\">'+duration(x.duration_seconds)+'</span></div>').join(\"\")||\"Belum ada riwayat.\"}catch{}}\nfunction profile(p){const own=p.user_id===S.me.user_id;$(\"#content\").innerHTML='<div class=\"welcome\"><div><div class=\"eyebrow\">IDENTITY / PROFILE</div><h1>'+(own?\"Profil kamu\":\"Profil pengguna\")+'</h1><p>Ruang personal yang menggambarkan identitas dan perjalanan nobarmu.</p></div></div><div class=\"cover\" id=\"cover\"></div><section class=\"profile\"><div class=\"profile-top\"><div class=\"avatar avatar-xl\" id=\"avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</div><div class=\"ident\"><h1>'+esc(p.display_name)+'</h1><div class=\"tag\">'+esc(p.friend_tag)+' · <span style=\"color:'+(p.presence===\"online\"?\"var(--green)\":\"var(--muted)\")+'\">● '+esc(p.presence)+'</span></div></div><div class=\"actions\">'+(own?'<button class=\"btn primary\" id=\"editProfile\">✎ Edit profil</button>':'<button class=\"btn\" id=\"addProfileFriend\">＋ Tambah teman</button><button class=\"btn ghost\" id=\"profileMessage\">✉ Pesan</button>')+'</div></div><p class=\"bio\">'+esc(p.bio||\"Belum ada bio. Tambahkan sedikit cerita tentang dirimu.\")+'</p><div class=\"profile-stats\" id=\"profileStats\"><div class=\"profile-stat\"><strong>—</strong><small>Sesi nobar</small></div><div class=\"profile-stat\"><strong>—</strong><small>Waktu bersama</small></div><div class=\"profile-stat\"><strong>—</strong><small>Teman</small></div></div></section><div class=\"profile-lower\"><section class=\"panel\"><h3>✦ Tentang pengguna</h3><div class=\"muted\" style=\"font-size:12px;line-height:1.9\">Username: <b style=\"color:white\">'+esc(p.username)+'</b><br>Friend Tag: <b style=\"color:white\">'+esc(p.friend_tag)+'</b><br>Privasi profil: <b style=\"color:white\">'+esc(p.profile_visibility)+'</b></div></section><section class=\"panel\"><h3>⌁ Watch history</h3><div id=\"profileHistory\" class=\"muted\" style=\"font-size:12px\">Riwayat mengikuti pengaturan privasi.</div></section></div>';\nif(p.cover_url)$(\"#cover\").style.backgroundImage='linear-gradient(0deg,#0f1425aa,transparent),url(\"'+p.cover_url+'\")';if(own){$(\"#editProfile\").onclick=()=>editProfile(p);ownStats()}else{$(\"#addProfileFriend\").onclick=()=>addFriend(p.friend_tag);$(\"#profileMessage\").onclick=()=>{S.peer=p.user_id;go(\"messages\")};if(S.viewData){profileStats(S.viewData)}}\n}\nasync function ownStats(){try{const [s,h]=await Promise.all([api(\"/stats\"),api(\"/history\")]);profileStats({stats:s,history:h.sessions})}catch{}}\nfunction profileStats(r){if(r.stats)$(\"#profileStats\").innerHTML='<div class=\"profile-stat\"><strong>'+r.stats.sessions+'</strong><small>Sesi nobar</small></div><div class=\"profile-stat\"><strong>'+duration(r.stats.watchSeconds)+'</strong><small>Waktu bersama</small></div><div class=\"profile-stat\"><strong>'+r.stats.friends+'</strong><small>Teman</small></div>';$(\"#profileHistory\").innerHTML=(r.history||[]).slice(0,5).map(x=>'<div style=\"padding:7px 0;border-bottom:1px solid var(--line)\">'+esc(x.room_title)+' <span style=\"float:right;color:#b9adff\">'+duration(x.duration_seconds)+'</span></div>').join(\"\")||\"Belum ada riwayat publik.\"}\nfunction editProfile(p){$(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"editOverlay\"><div class=\"auth-card\" style=\"width:min(100%,650px);max-height:92vh;overflow:auto\"><div class=\"eyebrow\">PERSONALIZE YOUR SPACE</div><h2 style=\"font:700 24px Space Grotesk;margin:7px 0 16px\">Edit profil</h2><form id=\"editForm\" class=\"edit-grid\"><div class=\"field wide\"><label>Nama tampilan</label><input name=\"displayName\" maxlength=\"40\" required value=\"'+esc(p.display_name)+'\"></div><div class=\"field wide\"><label>Bio</label><textarea name=\"bio\" maxlength=\"240\">'+esc(p.bio)+'</textarea></div><div class=\"field\"><label>Avatar URL</label><input name=\"avatarUrl\" type=\"url\" value=\"'+esc(p.avatar_url)+'\" placeholder=\"https://...\"></div><div class=\"field\"><label>Cover / Banner URL</label><input name=\"coverUrl\" type=\"url\" value=\"'+esc(p.cover_url)+'\" placeholder=\"https://...\"></div><div class=\"field\"><label>Status</label><select name=\"presence\"><option value=\"online\">Online</option><option value=\"away\">Away</option><option value=\"offline\">Offline</option></select></div><div class=\"field\"><label>Visibilitas profil</label><select name=\"profileVisibility\"><option value=\"public\">Publik</option><option value=\"friends\">Teman saja</option><option value=\"private\">Privat</option></select></div><div class=\"field wide\"><label>Visibilitas riwayat</label><select name=\"historyVisibility\"><option value=\"public\">Publik</option><option value=\"friends\">Teman saja</option><option value=\"private\">Privat</option></select></div><div class=\"wide\" style=\"display:flex;justify-content:flex-end;gap:8px\"><button type=\"button\" id=\"cancelEdit\" class=\"btn\">Batal</button><button class=\"btn primary\">Simpan perubahan</button></div></form><div class=\"note\">Upload file belum tersedia; saat ini gunakan URL gambar HTTPS yang didukung. Jangan masukkan data pribadi sensitif ke bio.</div></div></div>';const f=$(\"#editForm\");f.elements.presence.value=p.presence;f.elements.profileVisibility.value=p.profile_visibility;f.elements.historyVisibility.value=p.history_visibility;$(\"#cancelEdit\").onclick=()=>$(\"#modal\").innerHTML=\"\";f.onsubmit=async e=>{e.preventDefault();try{const r=await api(\"/profile\",{method:\"PATCH\",body:JSON.stringify(Object.fromEntries(new FormData(f).entries()))});S.me=r.user;$(\"#modal\").innerHTML=\"\";$(\"#sideName\").textContent=S.me.display_name;$(\"#sideTag\").textContent=S.me.friend_tag;profile(S.me);notice(\"Profil berhasil diperbarui.\")}catch(x){notice(x.message)}}}\nfunction friendPage(){const c=$(\"#content\");c.innerHTML='<div class=\"welcome\"><div><div class=\"eyebrow\">YOUR CIRCLE</div><h1>Teman & koneksi</h1><p>Temukan teman lewat Friend Tag unik mereka.</p></div></div><section class=\"panel\" style=\"margin-bottom:16px\"><h3>＋ Tambahkan teman</h3><div style=\"display:flex;gap:8px;max-width:560px\"><input id=\"friendTag\" class=\"search\" placeholder=\"contoh: narev#4821\"><button class=\"btn primary\" id=\"findFriend\">Cari</button></div><div id=\"searchResult\" style=\"margin-top:12px\"></div></section><div class=\"profile-lower\"><section class=\"panel\"><h3>Temanmu ('+S.friends.length+')</h3><div class=\"people\" id=\"people\">'+S.friends.map(personCard).join(\"\")+'</div></section><section class=\"panel\"><h3>Permintaan masuk</h3><div id=\"requests\">Memuat...</div></section></div>';$(\"#findFriend\").onclick=()=>searchUser($(\"#friendTag\").value.trim());$(\"#friendTag\").onkeydown=e=>{if(e.key===\"Enter\")searchUser(e.target.value.trim())};$(\"#people\").querySelectorAll(\"[data-tag]\").forEach(b=>b.onclick=()=>viewProfile(b.dataset.tag));requests()}\nfunction personCard(p){return '<div class=\"person-card\" data-tag=\"'+esc(p.friend_tag)+'\"><div class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</div><div style=\"flex:1;min-width:0\"><b style=\"font-size:12px\">'+esc(p.display_name)+'</b><small class=\"muted\" style=\"display:block;font-size:10px\">'+esc(p.friend_tag)+'</small></div><span class=\"presence\"></span></div>'}\nasync function searchUser(tag){if(!tag)return notice(\"Masukkan Friend Tag lengkap.\");try{const r=await api(\"/users/search?tag=\"+encodeURIComponent(tag));$(\"#searchResult\").innerHTML=r.users.length?r.users.map(p=>'<div class=\"person-card\"><div class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</div><div style=\"flex:1\"><b>'+esc(p.display_name)+'</b><small class=\"muted\" style=\"display:block\">'+esc(p.friend_tag)+'</small></div><button class=\"btn primary\" data-add=\"'+esc(p.friend_tag)+'\">＋ Tambah</button></div>').join(\"\"):\"<div class=muted>Friend Tag tidak ditemukan.</div>\";$(\"#searchResult\").querySelectorAll(\"[data-add]\").forEach(b=>b.onclick=()=>addFriend(b.dataset.add))}catch(e){notice(e.message)}}\nasync function addFriend(tag){try{await api(\"/friend-requests\",{method:\"POST\",body:JSON.stringify({friendTag:tag})});notice(\"Permintaan pertemanan dikirim.\")}catch(e){notice(e.message)}}\nasync function requests(){try{const r=await api(\"/friend-requests\");$(\"#requests\").innerHTML=r.requests.length?r.requests.map(p=>'<div class=\"person-card\" style=\"margin-bottom:8px\"><div class=\"mini\">'+esc(initials(p.display_name))+'</div><div style=\"flex:1\"><b>'+esc(p.display_name)+'</b><small class=\"muted\" style=\"display:block\">'+esc(p.friend_tag)+'</small></div><button class=\"btn primary\" data-accept=\"'+p.id+'\">✓</button></div>').join(\"\"):\"<span class=muted>Tidak ada permintaan baru.</span>\";$(\"#requests\").querySelectorAll(\"[data-accept]\").forEach(b=>b.onclick=async()=>{try{await api(\"/friend-requests/\"+b.dataset.accept+\"/accept\",{method:\"POST\",body:\"{}\"});await friends();go(\"friends\");notice(\"Teman ditambahkan.\")}catch(e){notice(e.message)}})}catch(e){$(\"#requests\").textContent=e.message}}\nasync function viewProfile(tag){try{const r=await api(\"/profiles/\"+encodeURIComponent(tag));S.viewData=r;S.viewTag=tag;S.screen=\"profile\";document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.remove(\"active\"));profile(r.profile);profileStats(r)}catch(e){notice(e.message)}}\nfunction messages(){\n  stopDm();dmFocusMessageId=\"\";dmSearchOpen=false;\n  const c=$(\"#content\");\n  const selected=S.friends.find(p=>p.user_id===S.peer);\n  c.innerHTML='<div class=\"dm-page\"><section class=\"dm-intro\"><div><div class=\"eyebrow\">PRIVATE CONVERSATIONS</div><h1>Pesan</h1><p>Chat pribadi dengan teman-temanmu.</p></div></section><div class=\"dm-shell '+(selected?\"is-chat-open\":\"\")+'\"><aside class=\"dm-sidebar\"><div class=\"dm-sidebar-head\"><div><div class=\"eyebrow\">YOUR CONTACTS</div><h2>Semua percakapan</h2></div><span class=\"dm-count\">'+S.friends.length+'</span></div><label class=\"dm-search-wrap\"><span>⌕</span><input id=\"dmFilter\" type=\"search\" placeholder=\"Cari teman...\" autocomplete=\"off\" aria-label=\"Cari teman untuk mengirim pesan\"></label><div class=\"dm-friend-list\" id=\"dmFriends\"></div></aside><section class=\"dm-window\"><header id=\"dmHeader\" class=\"dm-header\"><div class=\"dm-header-person\"><div class=\"dm-header-avatar\">✉</div><div class=\"dm-header-info\"><strong>Pilih teman</strong><small>Pilih kontak untuk memulai percakapan</small></div></div></header><section id=\"dmSearchPanel\" class=\"dm-search-panel hidden\"><form id=\"dmSearchForm\" class=\"dm-search-form\"><input id=\"dmMessageSearch\" type=\"search\" minlength=\"2\" maxlength=\"80\" autocomplete=\"off\" placeholder=\"Cari isi pesan (min. 2 karakter)...\" aria-label=\"Cari pesan dalam percakapan\"><button class=\"btn primary\" type=\"submit\">Cari</button><button class=\"btn ghost\" type=\"button\" id=\"dmSearchClose\" aria-label=\"Tutup pencarian\">×</button></form><div id=\"dmSearchResults\" class=\"dm-search-results\" aria-live=\"polite\"></div></section><div class=\"dm-stream\" id=\"dmStream\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\"><div class=\"dm-empty\">Pilih teman dari daftar untuk membuka percakapan.</div></div><div class=\"dm-sticker-panel hidden\" id=\"dmStickerPanel\" aria-label=\"Pilih stiker\"><div class=\"dm-sticker-heading\"><strong>Stiker</strong><small>Paket ekspresi · siap dikirim</small></div><div class=\"dm-sticker-grid\">'+DM_STICKERS.map(s=>'<button type=\"button\" class=\"dm-sticker-option\" data-sticker=\"'+esc(s.id)+'\" aria-label=\"'+esc(s.label)+'\"><span>'+s.emoji+'</span><small>'+esc(s.label)+'</small></button>').join(\"\")+'</div></div><form id=\"dmForm\" class=\"dm-compose\"><button type=\"button\" class=\"dm-sticker-toggle\" id=\"dmStickerToggle\" aria-label=\"Buka stiker\" aria-expanded=\"false\">☺</button><label class=\"dm-compose-field\"><input id=\"dmInput\" placeholder=\"Ketik pesan...\" maxlength=\"2000\" autocomplete=\"off\" disabled aria-label=\"Ketik pesan\"></label><button class=\"dm-send\" type=\"submit\" id=\"dmSend\" disabled aria-label=\"Kirim pesan\">➤</button></form></section></div></div>';\n  const list=$(\"#dmFriends\");\n  if(!S.friends.length)list.innerHTML='<div class=\"dm-no-friends\">Belum ada teman.<br>Tambahkan teman terlebih dahulu untuk mulai mengobrol.</div>';\n  else list.innerHTML=S.friends.map(p=>{\n    const last= p.last_message ? (String(p.last_message_sender_id)===String(S.me.user_id)?\"Kamu: \":\"\")+p.last_message : p.friend_tag;\n    const stamp=p.last_message_at?new Date(String(p.last_message_at).replace(\" \",\"T\")+\"Z\"):null;\n    const time=stamp&&!Number.isNaN(stamp.getTime())?stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"}):\"\";\n    const unread=Math.max(0,Number(p.unread_count)||0);\n    return '<button type=\"button\" data-peer=\"'+esc(p.user_id)+'\" class=\"dm-friend '+(S.peer===p.user_id?\"active\":\"\")+'\"><span class=\"dm-friend-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"dm-friend-info\"><strong>'+esc(p.display_name)+'</strong><small class=\"dm-friend-tag\">'+esc(p.friend_tag)+'</small><small class=\"dm-preview\">'+esc(last)+'</small></span><span class=\"dm-friend-side\"><time>'+esc(time)+'</time>'+(unread?'<span class=\"dm-unread-count\" aria-label=\"'+unread+' pesan belum dibaca\">'+(unread>99?\"99+\":unread)+'</span>':'')+'<i class=\"dm-friend-state '+(p.presence===\"online\"?\"online\":\"\")+'\" title=\"'+esc(p.presence)+'\"></i></span></button>';\n  }).join(\"\");\n  list.querySelectorAll(\"[data-peer]\").forEach(b=>b.onclick=()=>{dmFocusMessageId=\"\";dmSearchOpen=false;S.peer=b.dataset.peer;messages()});\n  $(\"#dmFilter\").oninput=e=>{\n    const query=e.target.value.trim().toLowerCase();\n    list.querySelectorAll(\"[data-peer]\").forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(query)});\n  };\n  $(\"#dmForm\").onsubmit=dmSend;\n  $(\"#dmStickerToggle\").onclick=()=>{\n    const panel=$(\"#dmStickerPanel\"),button=$(\"#dmStickerToggle\");\n    panel.classList.toggle(\"hidden\");\n    button.setAttribute(\"aria-expanded\",String(!panel.classList.contains(\"hidden\")));\n  };\n  $(\"#dmStickerPanel\").querySelectorAll(\"[data-sticker]\").forEach(b=>b.onclick=()=>dmSendSticker(b.dataset.sticker,b));\n  if(S.peer)dmLoad();\n}\nfunction listUnreadBadge(peerId){const row=Array.from(document.querySelectorAll(\"#dmFriends [data-peer]\")).find(x=>x.dataset.peer===peerId);return row?.querySelector(\".dm-unread-count\")||null}\nfunction stopDm(){clearInterval(S.dmPoll);S.dmPoll=null}\nasync function dmLoad(){\n  const aroundId=dmFocusMessageId;\n  const peerId=S.peer;\n  const p=S.friends.find(x=>x.user_id===peerId);\n  if(!p||S.screen!==\"messages\")return;\n  const stream=$(\"#dmStream\");\n  const input=$(\"#dmInput\");\n  const send=$(\"#dmSend\");\n  if(!stream||!input||!send)return;\n  const nearBottom=stream.scrollHeight-stream.scrollTop-stream.clientHeight<90;\n  $(\"#dmHeader\").innerHTML='<button type=\"button\" id=\"dmBack\" class=\"dm-back\" aria-label=\"Kembali ke daftar chat\">←</button><div class=\"dm-header-person\"><div class=\"dm-header-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</div><div class=\"dm-header-info\"><strong>'+esc(p.display_name)+'</strong><small>'+esc(p.friend_tag)+' · Percakapan pribadi</small></div></div><div class=\"dm-header-actions\"><button type=\"button\" id=\"dmSearchToggle\" class=\"btn ghost\" aria-expanded=\"false\">⌕ Cari</button><button id=\"peerProfile\" class=\"btn ghost\">Profil ↗</button></div>';\n  $(\"#dmBack\").onclick=()=>{stopDm();S.peer=null;messages()};\n  $(\"#peerProfile\").onclick=()=>{stopDm();viewProfile(p.friend_tag)};\n  $(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",String(dmSearchOpen));\n  $(\"#dmSearchToggle\").onclick=()=>{dmSearchOpen=!dmSearchOpen;const panel=$(\"#dmSearchPanel\"),button=$(\"#dmSearchToggle\");panel.classList.toggle(\"hidden\",!dmSearchOpen);button.setAttribute(\"aria-expanded\",String(dmSearchOpen));if(dmSearchOpen){$(\"#dmSearchResults\").textContent=\"Cari isi pesan dalam percakapan ini. Maksimal 50 hasil.\" ;$(\"#dmMessageSearch\").focus()}};\n  $(\"#dmSearchForm\").onsubmit=dmSearchSubmit;\n  $(\"#dmSearchClose\").onclick=()=>{dmSearchOpen=false;$(\"#dmSearchPanel\").classList.add(\"hidden\");$(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",\"false\")};\n  input.disabled=false;\n  send.disabled=false;\n  try{\n    const r=await api(\"/dm?with=\"+encodeURIComponent(peerId)+(aroundId?\"&around=\"+encodeURIComponent(aroundId):\"\"));\n    if(peerId!==S.peer||S.screen!==\"messages\")return;\n    const rows=r.messages||[];\n    if(Number(r.markedReadCount)>0){\n      p.unread_count=0;\n      const unreadBadge=listUnreadBadge(peerId);\n      if(unreadBadge)unreadBadge.remove();\n    }\n    let lastDay=\"\";\n    const content=rows.map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const valid=!Number.isNaN(stamp.getTime());\n      const dayKey=valid?stamp.toLocaleDateString(\"id-ID\"):\"\";\n      const dayLabel=valid?(stamp.toDateString()===new Date().toDateString()?\"Hari ini\":stamp.toDateString()===new Date(Date.now()-86400000).toDateString()?\"Kemarin\":stamp.toLocaleDateString(\"id-ID\",{day:\"numeric\",month:\"long\",year:\"numeric\"})):\"\";\n      const time=valid?stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"}):\"\";\n      const separator=dayKey&&dayKey!==lastDay?'<div class=\"dm-day\">'+esc(dayLabel)+'</div>':\"\";\n      if(dayKey)lastDay=dayKey;\n      const mine=String(m.sender_id)===String(S.me.user_id||S.me.id);\n      const senderName=mine?(S.me.display_name||\"Kamu\"):(m.display_name||p.display_name||\"Teman\");const sender=mine?\"Kamu · \"+senderName:senderName;const senderAvatar=mine?(S.me.avatar_url||\"\"):(m.avatar_url||p.avatar_url||\"\");\n      const sticker=String(m.message_type||\"text\")===\"sticker\"?DM_STICKERS.find(x=>x.id===m.sticker_id):null;\n      const body=sticker?'<div class=\"dm-sticker-message\" role=\"img\" aria-label=\"'+esc(sticker.label)+'\"><span>'+sticker.emoji+'</span><small>'+esc(sticker.label)+'</small></div>':'<div class=\"dm-bubble-text\">'+esc(m.body)+'</div>';\n      const reactions=(Array.isArray(m.reactions)?m.reactions:[]).filter(r=>DM_REACTIONS.includes(r.emoji));\n      const reactionChips=reactions.map(r=>'<button type=\"button\" class=\"dm-reaction '+(r.reacted?\"mine\":\"\")+'\" data-react-message=\"'+esc(m.id)+'\" data-react-emoji=\"'+esc(r.emoji)+'\" aria-pressed=\"'+(r.reacted?\"true\":\"false\")+'\"><span>'+esc(r.emoji)+'</span><small>'+Math.max(0,Number(r.count)||0)+'</small></button>').join(\"\");\n      const reactionChoices=DM_REACTIONS.map(emoji=>'<button type=\"button\" data-react-message=\"'+esc(m.id)+'\" data-react-emoji=\"'+esc(emoji)+'\" aria-label=\"Reaksi '+esc(emoji)+'\">'+esc(emoji)+'</button>').join(\"\");\n      const reactionBar='<div class=\"dm-reactions\">'+reactionChips+'<button type=\"button\" class=\"dm-reaction-add\" data-reaction-toggle=\"'+esc(m.id)+'\" aria-expanded=\"false\" aria-label=\"Tambahkan reaksi\">＋</button><span class=\"dm-reaction-picker hidden\" data-reaction-picker=\"'+esc(m.id)+'\">'+reactionChoices+'</span></div>';\n      return separator+'<article class=\"dm-bubble '+(mine?\"mine\":\"\")+(sticker?\" is-sticker\":\"\")+'\" data-message-id=\"'+esc(m.id)+'\"><div class=\"dm-bubble-sender\"><span class=\"dm-sender-avatar\">'+(senderAvatar?'<img src=\"'+esc(senderAvatar)+'\" alt=\"\">':esc(initials(senderName)))+'</span><span>'+esc(sender)+'</span></div>'+body+'<div class=\"dm-bubble-meta\"><time>'+esc(time)+'</time>'+(mine?'<span class=\"dm-read-tick\" aria-label=\"'+(m.read_at?\"Dibaca\":\"Terkirim\")+'\" title=\"'+(m.read_at?\"Sudah dibaca\":\"Terkirim\")+'\">'+(m.read_at?\"✓✓\":\"✓\")+'</span>':'')+'</div>'+reactionBar+'</article>';\n    }).join(\"\");\n    stream.innerHTML=content||'<div class=\"dm-empty\">Belum ada pesan di sini.<br>Kirim pesan atau stiker pertama untuk memulai percakapan. 👋</div>';\n    stream.querySelectorAll(\"[data-reaction-toggle]\").forEach(button=>button.onclick=()=>{\n      const messageId=button.dataset.reactionToggle;\n      const picker=Array.from(stream.querySelectorAll(\"[data-reaction-picker]\")).find(x=>x.dataset.reactionPicker===messageId);\n      if(!picker)return;\n      picker.classList.toggle(\"hidden\");\n      button.setAttribute(\"aria-expanded\",String(!picker.classList.contains(\"hidden\")));\n    });\n    stream.querySelectorAll(\"[data-react-message]\").forEach(button=>button.onclick=()=>dmReact(button.dataset.reactMessage,button.dataset.reactEmoji,button));\n    if(aroundId){\n      const target=Array.from(stream.querySelectorAll(\"[data-message-id]\")).find(x=>x.dataset.messageId===aroundId);\n      if(target){target.classList.add(\"dm-search-hit\");target.scrollIntoView({block:\"center\",behavior:\"smooth\"});}\n    }else if(nearBottom)stream.scrollTop=stream.scrollHeight;\n  }catch(e){notice(e.message)}\n  stopDm();\n  if(peerId===S.peer&&S.screen===\"messages\")S.dmPoll=setInterval(dmLoad,3500);\n}\nasync function dmSearchSubmit(e){\n  e.preventDefault();\n  const peerId=S.peer,query=$(\"#dmMessageSearch\").value.trim(),results=$(\"#dmSearchResults\");\n  if(!peerId)return;\n  if(query.length<2){results.innerHTML='<div class=\"dm-search-empty\">Masukkan minimal 2 karakter untuk mencari pesan.</div>';return;}\n  results.textContent=\"Mencari pesan...\";\n  try{\n    const r=await api(\"/dm/search?with=\"+encodeURIComponent(peerId)+\"&q=\"+encodeURIComponent(query));\n    if(peerId!==S.peer||S.screen!==\"messages\")return;\n    const rows=r.messages||[];\n    const peer=S.friends.find(x=>x.user_id===peerId);\n    results.innerHTML=rows.length?rows.map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const time=Number.isNaN(stamp.getTime())?\"\":stamp.toLocaleString(\"id-ID\",{day:\"2-digit\",month:\"short\",hour:\"2-digit\",minute:\"2-digit\"});\n      const sender=String(m.sender_id)===String(S.me.user_id||S.me.id)?\"Kamu\":(m.display_name||peer?.display_name||\"Teman\");\n      return '<button type=\"button\" class=\"dm-search-result\" data-dm-search-result=\"'+esc(m.id)+'\"><strong>'+esc(sender)+' · '+esc(time)+'</strong><small>'+esc(m.body)+'</small></button>';\n    }).join(\"\"):'<div class=\"dm-search-empty\">Tidak ada pesan yang cocok dalam percakapan ini.</div>';\n    results.querySelectorAll(\"[data-dm-search-result]\").forEach(button=>button.onclick=()=>{\n      dmFocusMessageId=button.dataset.dmSearchResult;\n      dmSearchOpen=false;\n      $(\"#dmSearchPanel\").classList.add(\"hidden\");\n      $(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",\"false\");\n      dmLoad();\n    });\n  }catch(error){results.innerHTML='<div class=\"dm-search-empty\">'+esc(error.message)+'</div>'}\n}\nasync function dmReact(messageId,emoji,button){\n  if(!messageId||!DM_REACTIONS.includes(emoji)||button?.disabled)return;\n  if(button)button.disabled=true;\n  try{\n    await api(\"/dm/\"+encodeURIComponent(messageId)+\"/reactions\",{method:\"POST\",body:JSON.stringify({emoji})});\n    await dmLoad();\n  }catch(error){notice(error.message)}\n  finally{if(button?.isConnected)button.disabled=false;}\n}\nasync function dmSend(e){\n  e.preventDefault();\n  const input=$(\"#dmInput\"),send=$(\"#dmSend\"),body=input.value.trim(),peerId=S.peer;\n  if(!body||!peerId||send.disabled)return;\n  send.disabled=true;\n  try{\n    await api(\"/dm\",{method:\"POST\",body:JSON.stringify({to:peerId,type:\"text\",body})});\n    if(peerId===S.peer){input.value=\"\";dmFocusMessageId=\"\";await dmLoad();friends();}\n  }catch(e){notice(e.message)}\n  finally{if(send.isConnected)send.disabled=false;}\n}\nasync function dmSendSticker(stickerId,button){\n  const peerId=S.peer;\n  if(!peerId||!DM_STICKERS.some(x=>x.id===stickerId)||button?.disabled)return;\n  if(button)button.disabled=true;\n  try{\n    await api(\"/dm\",{method:\"POST\",body:JSON.stringify({to:peerId,type:\"sticker\",stickerId})});\n    if(peerId===S.peer){\n      dmFocusMessageId=\"\";\n      $(\"#dmStickerPanel\")?.classList.add(\"hidden\");\n      $(\"#dmStickerToggle\")?.setAttribute(\"aria-expanded\",\"false\");\n      await dmLoad();\n      friends();\n    }\n  }catch(e){notice(e.message)}\n  finally{if(button?.isConnected)button.disabled=false;}\n}\nasync function presenceHeartbeat(){\n  if(!S.token)return;\n  await api(\"/presence/heartbeat\",{method:\"POST\",body:\"{}\"});\n}\nfunction disconnectPresence(){\n  if(!S.token)return;\n  try{\n    fetch(API+\"/presence/disconnect\",{method:\"POST\",headers:{\"Authorization\":\"Bearer \"+S.token,\"Content-Type\":\"application/json\"},body:\"{}\",keepalive:true,credentials:\"omit\"}).catch(()=>{});\n  }catch{}\n}\nwindow.addEventListener(\"pagehide\",disconnectPresence);\nwindow.addEventListener(\"pageshow\",event=>{if(event.persisted&&S.token)presenceHeartbeat().catch(()=>{})});\nfunction resumePresence(){\n  if(!S.token||document.visibilityState===\"hidden\")return;\n  presenceHeartbeat().then(()=>friends()).catch(()=>{});\n}\ndocument.addEventListener(\"visibilitychange\",()=>{if(document.visibilityState===\"visible\")resumePresence()});\nwindow.addEventListener(\"online\",resumePresence);\nwindow.addEventListener(\"focus\",()=>{if(document.visibilityState===\"visible\")resumePresence()});\nfunction stopSocialServices(){\n  clearInterval(S.presenceTimer);clearInterval(S.inviteTimer);clearInterval(S.friendRefreshTimer);\n  clearInterval(S.roomInviteTimer);\n  S.presenceTimer=null;S.inviteTimer=null;S.friendRefreshTimer=null;S.roomInviteTimer=null;\n  S.activeInviteId=null;S.roomInviteId=null;\n  if($(\"#inviteLayer\"))$(\"#inviteLayer\").innerHTML=\"\";\n}\nfunction startSocialServices(){\n  stopSocialServices();\n  presenceHeartbeat().catch(()=>{});\n  S.presenceTimer=setInterval(()=>presenceHeartbeat().catch(()=>{}),15000);\n  S.inviteTimer=setInterval(pollRoomInvites,3000);\n  S.friendRefreshTimer=setInterval(()=>{if(S.token)friends()},15000);\n  pollRoomInvites();\n}\nasync function pollRoomInvites(){\n  if(!S.token||!S.me)return;\n  try{\n    const r=await api(\"/room-invites\");\n    const invites=r.invites||[];\n    const badge=$(\"#inviteBadge\");\n    if(badge){badge.textContent=String(invites.length);badge.classList.toggle(\"hidden\",!invites.length);}\n    if(S.activeInviteId){\n      const current=invites.find(x=>x.id===S.activeInviteId);\n      if(!current){S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";}\n      else return;\n    }\n    if(invites.length){\n      S.activeInviteId=invites[0].id;\n      renderIncomingRoomInvite(invites[0]);\n    }\n  }catch{}\n}\nfunction renderIncomingRoomInvite(invite){\n  $(\"#inviteLayer\").innerHTML='<div class=\"invite-inbox-overlay\"><section class=\"invite-inbox-card\"><div class=\"invite-inbox-icon\">▶</div><div class=\"eyebrow\">UNDANGAN NOBAR MASUK</div><h2>'+esc(invite.inviter_name)+' mengundangmu!</h2><p>Temanmu mengajakmu bergabung ke sesi menonton bersama.</p><div class=\"invite-inbox-detail\"><strong>'+esc(invite.room_title)+'</strong><small>Host: '+esc(invite.inviter_name)+' · '+esc(invite.inviter_tag)+'</small><small>'+((invite.video_kind===\"live\")?\"YouTube Live\":\"Video YouTube\")+' · Undangan berlaku sekitar 2 menit</small></div><div class=\"invite-inbox-actions\"><button id=\"declineRoomInvite\" class=\"btn invite-decline\">Tolak</button><button id=\"acceptRoomInvite\" class=\"btn invite-accept\">Terima & masuk ↗</button></div><div class=\"invite-note\">Undangan ini hanya bisa digunakan oleh akunmu.</div></section></div>';\n  $(\"#declineRoomInvite\").onclick=()=>respondToRoomInvite(invite,\"decline\");\n  $(\"#acceptRoomInvite\").onclick=()=>respondToRoomInvite(invite,\"accept\");\n}\nasync function respondToRoomInvite(invite,action){\n  const buttons=$(\"#inviteLayer\").querySelectorAll(\"button\");\n  buttons.forEach(b=>b.disabled=true);\n  try{\n    const r=await api(\"/room-invites/\"+encodeURIComponent(invite.id)+\"/respond\",{method:\"POST\",body:JSON.stringify({action})});\n    S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";\n    if(action===\"accept\"){\n      notice(\"Undangan diterima. Membuka room...\");\n      if(S.room&&S.room.id!==invite.room_id)await leaveRoom({updateHistory:false});\n      await joinRoom(r.roomId||invite.room_id);\n    }else notice(\"Undangan ditolak.\");\n    pollRoomInvites();\n  }catch(e){\n    buttons.forEach(b=>b.disabled=false);\n    notice(e.message);\n    S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";\n    pollRoomInvites();\n  }\n}\nasync function openInviteInbox(){\n  try{\n    const r=await api(\"/room-invites\");\n    if(!r.invites?.length){notice(\"Belum ada undangan nobar yang menunggu.\");return;}\n    if(!S.activeInviteId){S.activeInviteId=r.invites[0].id;renderIncomingRoomInvite(r.invites[0]);}\n  }catch(e){notice(e.message)}\n}\nfunction closeRoomInviteDialog(){\n  clearInterval(S.roomInviteTimer);S.roomInviteTimer=null;S.roomInviteId=null;\n  $(\"#modal\").innerHTML=\"\";\n}\nfunction openRoomInviteDialog(roomId){\n  if(!S.room||S.room.id!==roomId)return;\n  closeRoomInviteDialog();\n  S.roomInviteId=roomId;\n  $(\"#modal\").innerHTML='<div class=\"invite-overlay\" id=\"roomInviteOverlay\"><section class=\"invite-card\"><header class=\"invite-card-head\"><div class=\"eyebrow\">SOCIAL WATCH PARTY</div><h2>Undang teman ke room</h2><p>Pilih teman yang sedang online. Undangan akan muncul langsung di website mereka, tanpa perlu membagikan tautan.</p></header><div class=\"invite-card-tools\"><input id=\"inviteFriendSearch\" class=\"search\" placeholder=\"Cari nama atau Friend Tag...\" autocomplete=\"off\"></div><div class=\"invite-online-summary\"><span id=\"inviteOnlineCount\">Memeriksa status teman...</span><span class=\"pill\">Aktif 2 menit</span></div><div class=\"invite-friend-list\" id=\"inviteFriendList\"><div class=\"empty\">Memuat teman...</div></div><footer class=\"invite-card-foot\"><small class=\"muted\">Teman akan mendapat pilihan Terima atau Tolak.</small><button type=\"button\" id=\"closeRoomInviteDialog\" class=\"btn ghost\">Tutup</button></footer></section></div>';\n  $(\"#closeRoomInviteDialog\").onclick=closeRoomInviteDialog;\n  $(\"#inviteFriendSearch\").oninput=filterInviteFriends;\n  refreshRoomInviteDialog(roomId);\n  S.roomInviteTimer=setInterval(()=>refreshRoomInviteDialog(roomId),4000);\n}\nfunction filterInviteFriends(){\n  const q=($(\"#inviteFriendSearch\")?.value||\"\").trim().toLowerCase();\n  $(\"#inviteFriendList\")?.querySelectorAll(\"[data-friend-row]\").forEach(row=>{row.hidden=!row.dataset.search.includes(q)});\n}\nasync function refreshRoomInviteDialog(roomId){\n  if(S.roomInviteId!==roomId||!$(\"#inviteFriendList\"))return;\n  const query=$(\"#inviteFriendSearch\")?.value||\"\";\n  try{\n    const [f,o]=await Promise.all([\n      api(\"/friends\"),\n      api(\"/room-invites/outgoing?roomId=\"+encodeURIComponent(roomId))\n    ]);\n    if(S.roomInviteId!==roomId||!$(\"#inviteFriendList\"))return;\n    S.friends=f.friends||[];\n    const sent=new Map((o.invites||[]).map(x=>[x.invitee_id,x]));\n    const online=S.friends.filter(x=>x.presence===\"online\").length;\n    $(\"#inviteOnlineCount\").textContent=online+\" teman sedang online · \"+S.friends.length+\" total teman\";\n    $(\"#inviteFriendList\").innerHTML=S.friends.length?S.friends.map(p=>{\n      const old=sent.get(p.user_id);\n      let label=\"Undang\",disabled=false,kind=\"\";\n      if(old?.status===\"pending\"){label=\"Menunggu\";disabled=true;kind=\"sent\"}\n      else if(old?.status===\"accepted\"){label=\"Sudah bergabung\";disabled=true;kind=\"accepted\"}\n      else if(p.presence!==\"online\"){label=p.presence===\"away\"?\"Sedang tidak aktif\":\"Offline\";disabled=true}\n      const onlineLabel=p.presence===\"online\"?\"Online sekarang\":p.presence===\"away\"?\"Sedang tidak aktif\":\"Offline\";\n      const search=(p.display_name+\" \"+p.friend_tag).toLowerCase();\n      return '<div class=\"invite-friend\" data-friend-row data-search=\"'+esc(search)+'\"><span class=\"invite-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"invite-friend-info\"><strong>'+esc(p.display_name)+'</strong><small><i class=\"invite-online-dot '+(p.presence===\"online\"?\"online\":\"\")+'\"></i>'+esc(p.friend_tag)+' · '+onlineLabel+'</small></span><button type=\"button\" class=\"btn invite-action '+kind+'\" data-invite-friend=\"'+esc(p.user_id)+'\" '+(disabled?\"disabled\":\"\")+'>'+label+'</button></div>';\n    }).join(\"\"):'<div class=\"dm-no-friends\">Kamu belum memiliki teman.<br>Tambahkan teman terlebih dahulu untuk mengundang mereka.</div>';\n    $(\"#inviteFriendList\").querySelectorAll(\"[data-invite-friend]\").forEach(button=>{\n      button.onclick=()=>sendRoomInvite(roomId,button.dataset.inviteFriend,button);\n    });\n    $(\"#inviteFriendSearch\").value=query;\n    filterInviteFriends();\n  }catch(e){if($(\"#inviteFriendList\"))$(\"#inviteFriendList\").innerHTML='<div class=\"empty\">'+esc(e.message)+'</div>'}\n}\nasync function sendRoomInvite(roomId,inviteeId,button){\n  if(!button||button.disabled)return;\n  button.disabled=true;button.textContent=\"Mengirim...\";\n  try{\n    const r=await api(\"/room-invites\",{method:\"POST\",body:JSON.stringify({roomId,inviteeId})});\n    notice(r.alreadyPending?\"Undangan masih menunggu jawaban.\":\"Undangan berhasil dikirim.\");\n    await refreshRoomInviteDialog(roomId);\n  }catch(e){\n    notice(e.message);\n    await refreshRoomInviteDialog(roomId);\n  }\n}\nfunction createRoomDialog(){$(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"createOverlay\"><div class=\"auth-card\"><div class=\"eyebrow\">CREATE YOUR SPACE</div><h2 style=\"font:700 24px Space Grotesk\">Buat watch party</h2><form id=\"createForm\" class=\"form\"><div class=\"field\"><label>Nama room</label><input name=\"title\" maxlength=\"80\" placeholder=\"Movie night bareng teman\"></div><div class=\"field\"><label>Link YouTube / YouTube Live</label><input name=\"videoUrl\" type=\"url\" required placeholder=\"https://youtu.be/...\"></div><div class=\"field\"><label>Jenis tontonan</label><select name=\"videoKind\"><option value=\"auto\">Deteksi otomatis</option><option value=\"video\">Video biasa</option><option value=\"live\">YouTube Live / Siaran langsung</option></select><small class=\"muted\">Pilih YouTube Live bila link memakai format watch?v= tetapi sumbernya sedang live.</small></div><div class=\"field\"><label>Privasi</label><select name=\"visibility\"><option value=\"public\">Public — dapat ditemukan orang lain</option><option value=\"private\">Private — hanya melalui undangan</option></select></div><button class=\"btn primary\">Buat room ↗</button><button type=\"button\" class=\"btn ghost\" id=\"cancelCreate\">Batal</button></form><div class=\"note\">Sebagian video melarang embedding atau membutuhkan login di YouTube.</div></div></div>';$(\"#cancelCreate\").onclick=()=>$(\"#modal\").innerHTML=\"\";$(\"#createForm\").onsubmit=async e=>{e.preventDefault();try{const r=await api(\"/rooms\",{method:\"POST\",body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget).entries()))});$(\"#modal\").innerHTML=\"\";await joinRoom(r.room.id,\"\",r.inviteToken)}catch(x){notice(x.message)}}}\nasync function joinRoom(id,invite=\"\",newToken=null,historyMode=\"push\"){\n  try{\n    if(invite)await api(\"/rooms/\"+id+\"/join\",{method:\"POST\",body:JSON.stringify({inviteToken:invite})});\n    const r=await api(\"/rooms/\"+id);\n    stopRoom();S.room=r.room;S.room.inviteToken=newToken||invite;\n    S.cursor=Math.max(0,...(r.events||[]).map(x=>x.id));S.screen=\"room\";\n    renderRoom(S.room);\n    if(historyMode===\"push\")setAppHistory(\"room\",id,S.room.visibility===\"private\"?S.room.inviteToken:null);\n    else if(historyMode===\"replace\")setAppHistory(\"room\",id,S.room.visibility===\"private\"?S.room.inviteToken:null,true);\n    pollRoom();\n  }catch(e){notice(e.message)}\n}\nfunction renderRoom(r){\n  const host=r.ownerId===S.me.user_id;\n  $(\"#content\").innerHTML='<div class=\"room-head\"><div><button id=\"back\" class=\"btn ghost\">← Kembali</button><div class=\"eyebrow\" style=\"margin-top:12px\">WATCH ROOM / '+r.visibility.toUpperCase()+'</div><h1>'+esc(r.title)+'</h1><div class=\"room-sub\" id=\"memberCount\">YouTube · Memuat peserta</div></div><div class=\"room-actions\"><button id=\"inviteFriends\" class=\"btn primary\">＋ Undang teman online</button><button id=\"share\" class=\"btn ghost\">↗ Salin link alternatif</button>'+(host?'<button id=\"closeRoom\" class=\"btn danger\">Tutup room</button>':'<button id=\"leave\" class=\"btn danger\">Keluar</button>')+'</div></div><div class=\"watch-grid\"><section><div class=\"player-card\"><div class=\"player-frame\"><div id=\"yt-player\"></div></div><div class=\"player-caption\"><div><b id=\"videoCaption\">YouTube</b><div class=\"muted\" style=\"font-size:11px;margin-top:4px\">Kontrol pemutar mengikuti host. Sedikit perbedaan posisi dapat terjadi karena jaringan.</div></div><div style=\"display:flex;align-items:center;gap:7px;flex-wrap:wrap\"><span id=\"syncStatus\" class=\"pill\">● Menyambungkan</span><a id=\"ytFallback\" class=\"pill hidden\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Buka di YouTube ↗</a></div></div></div><div class=\"panel\" style=\"margin-top:13px\"><h3>Yang sedang menonton</h3><div id=\"memberNames\" class=\"muted\" style=\"font-size:12px\">Memuat peserta...</div></div></section><aside class=\"room-chat\"><header><h3 style=\"margin:0\">Room chat <span class=\"pill\" style=\"float:right\">LIVE FEED</span></h3><small id=\"roomRealtimeStatus\" class=\"muted\">Menghubungkan realtime · cadangan polling aktif</small></header><div class=\"stream\" id=\"roomStream\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\"></div><form id=\"roomForm\" class=\"compose\"><input id=\"roomInput\" class=\"search\" placeholder=\"Tulis pesan...\" maxlength=\"1000\" aria-label=\"Tulis pesan ke room\"><button class=\"btn primary\" aria-label=\"Kirim pesan\">➤</button></form></aside></div>';\n  $(\"#back\").onclick=()=>{if(history.state?.watchTogether&&history.state.screen===\"room\")history.back();else void leaveRoom()};\n  $(\"#inviteFriends\")?.addEventListener(\"click\",()=>openRoomInviteDialog(r.id));\n  $(\"#share\").onclick=()=>{const link=location.origin+location.pathname+\"?room=\"+r.id+(r.visibility===\"private\"&&S.room.inviteToken?\"&invite=\"+S.room.inviteToken:\"\");navigator.clipboard?.writeText(link).then(()=>notice(\"Tautan room disalin.\")).catch(()=>prompt(\"Salin link:\",link))};\n  $(\"#closeRoom\")?.addEventListener(\"click\",closeRoom);\n  $(\"#leave\")?.addEventListener(\"click\",leaveRoom);\n  $(\"#roomForm\").onsubmit=sendRoom;\n  player(r.videoId);\n}\nfunction player(videoId){\n  const loadId=++S.playerLoadId;\n  clearTimeout(S.playerTimer);\n  const isCurrent=()=>loadId===S.playerLoadId;\n  const showFallback=message=>{\n    if(!isCurrent())return;\n    $(\"#syncStatus\").textContent=\"⚠ \"+message;\n    const link=$(\"#ytFallback\");\n    if(link){link.href=\"https://www.youtube.com/watch?v=\"+encodeURIComponent(videoId);link.classList.remove(\"hidden\");}\n  };\n  S.playerTimer=setTimeout(()=>{if(isCurrent()&&!S.ready)showFallback(\"YouTube belum merespons\");},15000);\n  const ready=()=>{\n    if(!isCurrent())return;\n    if(!window.YT?.Player){clearTimeout(S.playerTimer);S.playerTimer=null;showFallback(\"API YouTube gagal dimuat\");return;}\n    S.player=new YT.Player(\"yt-player\",{videoId,playerVars:{autoplay:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,origin:location.origin},events:{\n      onReady:()=>{\n        if(!isCurrent())return;\n        clearTimeout(S.playerTimer);S.playerTimer=null;\n        S.ready=true;\n        $(\"#videoCaption\").textContent=\"YouTube · \"+videoId;\n        $(\"#syncStatus\").textContent=\"● Pemutar siap · tekan play\";\n        $(\"#ytFallback\").classList.add(\"hidden\");\n        if(S.room&&S.room.ownerId!==S.me.user_id)sync({state:S.room.playbackState,seconds:S.room.playbackSeconds},S.room.playbackUpdatedAt);\n        if(S.room&&S.room.ownerId===S.me.user_id){\n          clearInterval(S.hostBeat);\n          S.hostBeat=setInterval(()=>{\n            if(!isCurrent()||!S.room||!S.ready||!S.player||S.room.ownerId!==S.me.user_id)return;\n            try{\n              if(S.player.getPlayerState()===YT.PlayerState.PLAYING){\n                const seconds=S.room.videoKind===\"live\"?0:(S.player.getCurrentTime()||0);\n                api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"playing\",seconds})}).catch(()=>{});\n              }\n            }catch{}\n          },10000);\n        }\n      },\n      onStateChange:e=>{\n        if(!isCurrent()||S.syncing||!S.room)return;\n        const isLive=S.room.videoKind===\"live\";\n        if(isLive&&e.data===YT.PlayerState.ENDED){\n          showLiveReconnect(\"Sinyal Live terputus sementara. Room tetap aktif.\");\n          if(S.room.ownerId===S.me.user_id)api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"buffering\",seconds:0})}).catch(()=>{});\n          return;\n        }\n        if(S.room.ownerId!==S.me.user_id)return;\n        let state=\"paused\";\n        if(e.data===YT.PlayerState.PLAYING)state=\"playing\";\n        else if(e.data===YT.PlayerState.BUFFERING)state=\"buffering\";\n        else if(e.data!==YT.PlayerState.PAUSED&&e.data!==YT.PlayerState.ENDED)return;\n        const seconds=isLive?0:(S.player.getCurrentTime()||0);\n        api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state,seconds})}).catch(()=>{});\n      },\n      onError:e=>{\n        if(!isCurrent())return;\n        clearTimeout(S.playerTimer);S.playerTimer=null;\n        if(S.room?.videoKind===\"live\"){\n          showLiveReconnect(\"Sinyal Live perlu disambungkan ulang (kode \"+e.data+\").\");\n          if(S.room.ownerId===S.me.user_id)api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"buffering\",seconds:0})}).catch(()=>{});\n        }else showFallback(\"Embed tidak tersedia (kode \"+e.data+\")\");\n        notice(S.room?.videoKind===\"live\"?\"Koneksi Live terputus. Coba sambungkan ulang tanpa keluar dari room.\":\"YouTube tidak dapat memutar video ini. Coba buka langsung di YouTube.\");\n      }\n    }});\n  };\n  if(window.YT?.Player)ready();\n  else{\n    window.onYouTubeIframeAPIReady=ready;\n    let script=document.querySelector(\"[data-yt-api]\");\n    if(!script){\n      script=document.createElement(\"script\");\n      script.src=\"https://www.youtube.com/iframe_api\";\n      script.dataset.ytApi=\"1\";\n      document.head.appendChild(script);\n    }\n    script.onerror=()=>{if(!isCurrent())return;clearTimeout(S.playerTimer);S.playerTimer=null;showFallback(\"API YouTube gagal dimuat\");};\n  }\n}\nfunction showLiveReconnect(message){\n  const status=$(\"#syncStatus\");\n  if(!status)return;\n  status.innerHTML='<span>⚠ '+esc(message)+'</span> <button type=\"button\" id=\"retryLivePlayback\" class=\"btn ghost\" style=\"padding:5px 9px;font-size:10px\">↻ Coba sambungkan Live</button>';\n  const link=$(\"#ytFallback\");\n  if(link&&S.room){link.href=\"https://www.youtube.com/watch?v=\"+encodeURIComponent(S.room.videoId);link.classList.remove(\"hidden\");}\n  $(\"#retryLivePlayback\").onclick=retryLivePlayback;\n}\nfunction retryLivePlayback(){\n  if(!S.room||S.room.videoKind!==\"live\")return;\n  const videoId=S.room.videoId;\n  clearInterval(S.hostBeat);S.hostBeat=null;\n  const old=S.player;S.player=null;S.ready=false;S.syncing=false;\n  if(old){try{old.destroy()}catch{}}\n  const frame=$(\"#yt-player\");\n  if(frame)frame.innerHTML=\"\";\n  const status=$(\"#syncStatus\");\n  if(status)status.textContent=\"● Menyambungkan ulang Live...\";\n  $(\"#ytFallback\")?.classList.add(\"hidden\");\n  player(videoId);\n}\nasync function sendRoom(e){\n  e.preventDefault();\n  const input=$(\"#roomInput\"),send=$(\"#roomForm button\"),body=input?.value.trim();\n  if(!body||!S.room||send?.disabled)return;\n  send.disabled=true;\n  try{\n    await api(\"/rooms/\"+S.room.id+\"/messages\",{method:\"POST\",body:JSON.stringify({body})});\n    if(input.value.trim()===body)input.value=\"\";\n    await roomMessages();\n  }catch(error){\n    notice(error.message);\n  }finally{\n    if(send?.isConnected)send.disabled=false;\n  }\n}\nasync function roomMessages(){\n  if(!S.room)return;\n  try{\n    const stream=$(\"#roomStream\");\n    if(!stream)return;\n    const nearBottom=stream.scrollHeight-stream.scrollTop-stream.clientHeight<90;\n    const r=await api(\"/rooms/\"+S.room.id+\"/messages\");\n    stream.innerHTML=(r.messages||[]).map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const time=Number.isNaN(stamp.getTime())?\"\":stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"});\n      return '<div class=\"msg\" data-message-id=\"'+esc(m.id)+'\"><div class=\"mini\">'+(m.avatar_url?'<img src=\"'+esc(m.avatar_url)+'\" alt=\"\">':esc(initials(m.display_name)))+'</div><div class=\"msg-body\"><div class=\"msg-meta\"><b>'+esc(m.display_name)+'</b><time>'+esc(time)+'</time></div><p>'+esc(m.body)+'</p></div></div>';\n    }).join(\"\")||'<div class=\"muted\">Belum ada pesan. Katakan halo 👋</div>';\n    if(nearBottom)stream.scrollTop=stream.scrollHeight;\n  }catch{}\n}\nasync function members(){if(!S.room)return;try{const r=await api(\"/rooms/\"+S.room.id+\"/state\");$(\"#memberCount\").textContent=(r.members||[]).length+\" peserta · YouTube\";$(\"#memberNames\").textContent=(r.members||[]).map(x=>x.display_name+(x.role===\"host\"?\" · Host\":\"\")).join(\" · \")}catch{}}\nfunction applyRoomEvent(event){\n  if(!S.room)return;\n  const type=event.eventType||event.event_type;\n  let payload=event.payload||{};\n  if(typeof payload===\"string\"){try{payload=JSON.parse(payload)}catch{payload={}}}\n  const createdAt=event.createdAt||event.created_at||null;\n  if(type===\"playback.changed\"&&S.room.ownerId!==S.me.user_id)sync(payload,createdAt);\n  if(type===\"message.created\")roomMessages();\n  if(type===\"member.joined\"||type===\"member.left\")members();\n  if(type===\"room.closed\"){notice(\"Host menutup room.\");void leaveRoom();}\n}\nasync function pollRoomEvents(){\n  if(!S.room)return;\n  try{\n    const r=await api(\"/rooms/\"+S.room.id+\"/events?after=\"+S.cursor);\n    for(const event of r.events||[]){S.cursor=Math.max(S.cursor,event.id);applyRoomEvent(event);}\n  }catch{}\n}\nfunction setRoomPollInterval(ms){\n  clearInterval(S.poll);S.poll=null;\n  if(S.room)S.poll=setInterval(pollRoomEvents,ms);\n}\nfunction setMemberPollInterval(ms){\n  clearInterval(S.memberPoll);S.memberPoll=null;\n  if(S.room)S.memberPoll=setInterval(members,ms);\n}\nfunction connectRoomSocket(){\n  if(!S.room||!S.token||typeof WebSocket===\"undefined\")return;\n  clearTimeout(S.roomSocketRetry);S.roomSocketRetry=null;\n  const roomId=S.room.id;\n  if(S.roomSocket&&(S.roomSocket.readyState===WebSocket.OPEN||S.roomSocket.readyState===WebSocket.CONNECTING))return;\n  const endpoint=new URL(API+\"/rooms/\"+encodeURIComponent(roomId)+\"/socket\",location.origin);\n  endpoint.protocol=endpoint.protocol===\"https:\"?\"wss:\":\"ws:\";\n  let socket;\n  try{socket=new WebSocket(endpoint.toString(),[\"wt.v1\",\"bearer.\"+S.token]);}\n  catch{setRoomPollInterval(1600);setMemberPollInterval(5000);S.roomSocketRetry=setTimeout(connectRoomSocket,5000);return;}\n  S.roomSocket=socket;\n  socket.onopen=()=>{\n    if(S.room?.id!==roomId||S.roomSocket!==socket){socket.close();return;}\n    if(socket.protocol!==\"wt.v1\"){socket.close(1002,\"Protokol realtime tidak cocok\");return;}\n    S.roomSocketAttempts=0;\n    const status=$(\"#roomRealtimeStatus\");if(status)status.textContent=\"● Terhubung realtime · polling cadangan aktif\";\n    setRoomPollInterval(10000);\n    setMemberPollInterval(15000);\n    void pollRoomEvents();\n    clearInterval(S.roomSocketPing);\n    S.roomSocketPing=setInterval(()=>{if(socket.readyState===WebSocket.OPEN)try{socket.send(JSON.stringify({type:\"ping\",at:Date.now()}))}catch{}},25000);\n  };\n  socket.onmessage=event=>{\n    if(S.room?.id!==roomId||S.roomSocket!==socket)return;\n    try{const data=JSON.parse(event.data);if(data.eventType!==\"pong\")applyRoomEvent(data)}catch{}\n  };\n  socket.onerror=()=>{try{socket.close()}catch{}};\n  socket.onclose=()=>{\n    if(S.roomSocket===socket)S.roomSocket=null;\n    clearInterval(S.roomSocketPing);S.roomSocketPing=null;\n    if(S.room?.id!==roomId)return;\n    const status=$(\"#roomRealtimeStatus\");if(status)status.textContent=\"○ Realtime terputus · polling otomatis mengambil alih\";\n    setRoomPollInterval(1600);\n    setMemberPollInterval(5000);\n    const delay=Math.min(15000,1000*Math.pow(2,Math.min(S.roomSocketAttempts++,4)));\n    S.roomSocketRetry=setTimeout(()=>connectRoomSocket(),delay);\n  };\n}\nfunction pollRoom(){\n  clearInterval(S.poll);clearInterval(S.memberPoll);\n  roomMessages();members();\n  setRoomPollInterval(1600);setMemberPollInterval(5000);\n  connectRoomSocket();\n}\nfunction playbackTargetSeconds(seconds,state,createdAt){\n  let target=Math.max(0,Number(seconds)||0);\n  if(state!==\"playing\"||!createdAt)return target;\n  const value=String(createdAt).includes(\"T\")?String(createdAt):String(createdAt).replace(\" \",\"T\")+\"Z\";\n  const timestamp=Date.parse(value);\n  if(Number.isFinite(timestamp))target+=Math.max(0,(Date.now()-timestamp)/1000);\n  return target;\n}\nfunction sync(p,createdAt=null){\n  if(!S.ready||!S.player)return;\n  const isLive=S.room?.videoKind===\"live\";\n  const target=isLive?0:playbackTargetSeconds(p.seconds,p.state,createdAt);\n  S.syncing=true;\n  try{\n    if(!isLive&&Math.abs((S.player.getCurrentTime()||0)-target)>2.5)S.player.seekTo(target,true);\n    if(p.state===\"playing\")S.player.playVideo();\n    else if(p.state===\"paused\")S.player.pauseVideo();\n    if(isLive)$(\"#syncStatus\").textContent=p.state===\"buffering\"?\"● Menunggu sinyal Live\":\"● Mengikuti host · Live tanpa seek\";\n    else $(\"#syncStatus\").textContent=\"● Mengikuti host\";\n  }catch{}\n  setTimeout(()=>S.syncing=false,1300);\n}\nfunction stopRoom(){S.playerLoadId++;clearTimeout(S.playerTimer);S.playerTimer=null;clearInterval(S.poll);clearInterval(S.memberPoll);clearInterval(S.hostBeat);clearTimeout(S.roomSocketRetry);clearInterval(S.roomSocketPing);S.poll=null;S.memberPoll=null;S.hostBeat=null;S.roomSocketRetry=null;S.roomSocketPing=null;if(S.roomSocket){try{S.roomSocket.close(1000,\"Keluar dari room\")}catch{}S.roomSocket=null;}if(S.player){try{S.player.destroy()}catch{}S.player=null;}S.ready=false;S.syncing=false;}\nasync function leaveRoom({updateHistory=true}={}){\n  if(!S.room)return;\n  const id=S.room.id;\n  stopRoom();\n  S.room=null;\n  try{await api(\"/rooms/\"+id+\"/leave\",{method:\"POST\",body:\"{}\"})}catch{}\n  if(updateHistory){\n    setAppHistory(\"home\",null,null,true);\n    S.screen=\"home\";\n    render();\n  }\n}\nasync function closeRoom(){\n  if(!confirm(\"Tutup room untuk semua peserta?\"))return;\n  try{\n    await api(\"/rooms/\"+S.room.id+\"/close\",{method:\"POST\",body:\"{}\"});\n    notice(\"Room ditutup.\");\n    await leaveRoom({updateHistory:false});\n    go(\"home\",{historyMode:\"replace\"});\n  }catch(e){notice(e.message)}\n}\nboot();\n</script></body></html>";
const CORS_ORIGINS = new Set([
  "https://6b2ba8f5b019f3d01327a7bc--watch-together-nl4j.netlify.app",
  "https://watch-together-nl4j.netlify.app",
  "https://watch-together-api.nexus-tav-online.workers.dev",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);
const SESSION_DAYS = 30;
const encoder = new TextEncoder();

function response(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function cors(request) {
  const origin = request.headers.get("Origin");
  if (!origin || !CORS_ORIGINS.has(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Vary": "Origin"
  };
}
function randomHex(bytes = 32) {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return [...values].map(v => v.toString(16).padStart(2, "0")).join("");
}
async function sha256(value) {
  const hash = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(hash)].map(v => v.toString(16).padStart(2, "0")).join("");
}
function toBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
function fromBase64(value) {
  return Uint8Array.from(atob(value), c => c.charCodeAt(0));
}
async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return toBase64(new Uint8Array(bits));
}
async function newPasswordHash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt: toBase64(salt), hash: await hashPassword(password, salt) };
}
function bearer(request) {
  const value = request.headers.get("Authorization") || "";
  if (value.startsWith("Bearer ")) return value.slice(7).trim();
  if (request.headers.get("Upgrade")?.toLowerCase() === "websocket") {
    const protocols = (request.headers.get("Sec-WebSocket-Protocol") || "").split(",").map(item => item.trim());
    const credential = protocols.find(item => item.startsWith("bearer."));
    if (credential) return credential.slice(7);
  }
  return "";
}
async function currentUser(request, env) {
  const token = bearer(request);
  if (!token || token.length < 40) return null;
  const digest = await sha256(token);
  const row = await env.DB.prepare(`
    SELECT u.id,u.id AS user_id,u.email,p.username,p.friend_tag,p.display_name,p.bio,p.avatar_url,p.cover_url,
           p.presence,p.profile_visibility,p.history_visibility
    FROM sessions s
    JOIN users u ON u.id=s.user_id
    JOIN profiles p ON p.user_id=u.id
    WHERE s.token_hash=? AND unixepoch(s.expires_at)>unixepoch('now')
  `).bind(digest).first();
  return row || null;
}
async function issueSession(userId, env) {
  const token = randomHex(32);
  const expiry = new Date(Date.now() + SESSION_DAYS * 86400000).toISOString();
  await env.DB.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES(?,?,?,?,CURRENT_TIMESTAMP)")
    .bind(crypto.randomUUID(), userId, await sha256(token), expiry).run();
  return { token, expiresAt: expiry };
}
async function body(request) {
  try { return await request.json(); } catch { return null; }
}
function validEmail(value) {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function validUsername(value) {
  return typeof value === "string" && /^[a-zA-Z0-9_]{3,24}$/.test(value);
}
function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function isSafeImageUrl(value) {
  if (!value) return true;
  try {
    const u = new URL(value);
    return (u.protocol === "https:" && ["images.unsplash.com","i.imgur.com","lh3.googleusercontent.com","avatars.githubusercontent.com","cdn.discordapp.com"].includes(u.hostname))
      || (u.protocol === "https:" && u.hostname.endsWith(".supabase.co"));
  } catch { return false; }
}
function parseYouTube(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (!["youtube.com","youtu.be","youtube-nocookie.com"].includes(host)) return null;
    let id = "";
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
    else if (url.searchParams.has("v")) id = url.searchParams.get("v") || "";
    else id = url.pathname.split("/").filter(Boolean).find((part, index, parts) => ["embed","live","shorts","v"].includes(parts[index-1])) || "";
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    return { id, kind: url.pathname.includes("/live/") ? "live" : "video", url: `https://www.youtube.com/watch?v=${id}` };
  } catch { return null; }
}
const DM_STICKERS = Object.freeze({
  wave:{emoji:"👋",label:"Halo!"},
  laugh:{emoji:"😂",label:"Ngakak"},
  love:{emoji:"🥰",label:"Sayang"},
  heart:{emoji:"❤️",label:"Love"},
  cry:{emoji:"😭",label:"Huhu"},
  hug:{emoji:"🫂",label:"Peluk"},
  thanks:{emoji:"🙏",label:"Terima kasih"},
  fire:{emoji:"🔥",label:"Mantap"},
  clap:{emoji:"👏",label:"Keren"},
  party:{emoji:"🎉",label:"Yeay!"},
  cool:{emoji:"😎",label:"Santai"},
  think:{emoji:"🤔",label:"Hmm..."},
  shy:{emoji:"🥹",label:"Terharu"},
  sleepy:{emoji:"😴",label:"Ngantuk"},
  cat:{emoji:"🐱",label:"Meow"},
  popcorn:{emoji:"🍿",label:"Nonton yuk"},
  eyes:{emoji:"👀",label:"Lihat nih"},
  ok:{emoji:"👌",label:"Oke"}
});
const DM_REACTIONS = Object.freeze(["👍","❤️","😂","🔥","😮","😢","🎉","👏"]);
async function isFriend(env, a, b) {
  return !!(await env.DB.prepare("SELECT 1 FROM friendships WHERE user_id=? AND friend_id=?").bind(a,b).first());
}
async function roomMember(env, roomId, userId) {
  return env.DB.prepare("SELECT role FROM room_members WHERE room_id=? AND user_id=? AND left_at IS NULL").bind(roomId,userId).first();
}

const PUBLIC_ROOM_MEMBERSHIP_UPSERT_SQL = `
INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')
ON CONFLICT(room_id,user_id) DO UPDATE SET left_at=NULL
WHERE room_members.left_at IS NOT NULL
`;

const FRIEND_ACTIVITY_SQL = `
WITH candidate_activity AS (
  SELECT
    p.user_id,p.display_name,p.friend_tag,p.avatar_url,
    w.video_id,NULLIF(TRIM(w.video_title),'') AS video_title,
    r.title AS room_title,r.video_kind,w.started_at,w.ended_at,
    CASE WHEN w.ended_at IS NULL
      THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(w.started_at))*86400 AS INTEGER))
      ELSE MAX(0,w.duration_seconds)
    END AS duration_seconds,
    CASE WHEN w.ended_at IS NULL THEN 'watching' ELSE 'watched' END AS activity_state,
    ROW_NUMBER() OVER (
      PARTITION BY p.user_id
      ORDER BY CASE WHEN w.ended_at IS NULL THEN 0 ELSE 1 END,
        COALESCE(w.ended_at,w.started_at) DESC,w.id DESC
    ) AS activity_rank
  FROM friendships f
  JOIN profiles p ON p.user_id=f.friend_id
  JOIN watch_sessions w ON w.user_id=p.user_id
  JOIN rooms r ON r.id=w.room_id
  WHERE f.user_id=?
    AND p.history_visibility IN ('public','friends')
    AND r.visibility='public'
    AND w.started_at>=datetime('now','-7 days')
    AND (
      w.ended_at IS NOT NULL
      OR (
        w.ended_at IS NULL
        AND EXISTS (
          SELECT 1 FROM room_members rm
          WHERE rm.room_id=w.room_id AND rm.user_id=w.user_id AND rm.left_at IS NULL
        )
        AND EXISTS (
          SELECT 1 FROM sessions s
          WHERE s.user_id=w.user_id
            AND unixepoch(s.expires_at)>unixepoch('now')
            AND s.last_seen_at>=datetime('now','-30 seconds')
        )
      )
    )
)
SELECT user_id,display_name,friend_tag,avatar_url,video_id,video_title,
  room_title,video_kind,started_at,ended_at,duration_seconds,activity_state
FROM candidate_activity
WHERE activity_rank=1
ORDER BY CASE activity_state WHEN 'watching' THEN 0 ELSE 1 END,
  COALESCE(ended_at,started_at) DESC
LIMIT ?
`;

const FRIEND_TAG_SEARCH_SQL = `
SELECT p.user_id,p.username,p.friend_tag,p.display_name,p.bio,p.avatar_url,
  CASE WHEN p.presence='offline' THEN 'offline'
    WHEN EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
      AND unixepoch(s.expires_at)>unixepoch('now')
      AND s.last_seen_at>=datetime('now','-30 seconds')) THEN p.presence ELSE 'offline' END AS presence
FROM profiles p
WHERE p.friend_tag=? COLLATE NOCASE
  AND p.user_id<>?
  AND (
    p.profile_visibility='public'
    OR (
      p.profile_visibility IN ('friends','private')
      AND EXISTS(SELECT 1 FROM friendships f WHERE f.user_id=? AND f.friend_id=p.user_id)
    )
  )
LIMIT 5
`;

const PROFILE_HISTORY_STATS_SQL = `
SELECT COUNT(*) AS sessions,
  COALESCE(SUM(CASE WHEN w.ended_at IS NULL
    THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(w.started_at))*86400 AS INTEGER))
    ELSE MAX(0,w.duration_seconds) END),0) AS watch_seconds
FROM watch_sessions w
JOIN rooms r ON r.id=w.room_id
WHERE w.user_id=? AND (?=1 OR r.visibility='public')
`;

const PROFILE_HISTORY_SQL = `
SELECT w.id,w.video_id,w.video_title,w.started_at,w.ended_at,
  CASE WHEN w.ended_at IS NULL
    THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(w.started_at))*86400 AS INTEGER))
    ELSE MAX(0,w.duration_seconds) END AS duration_seconds,
  r.title AS room_title
FROM watch_sessions w
JOIN rooms r ON r.id=w.room_id
WHERE w.user_id=? AND (?=1 OR r.visibility='public')
ORDER BY w.started_at DESC
LIMIT 20
`;

const FINALIZE_STALE_WATCH_SESSIONS_SQL = `
UPDATE watch_sessions
SET ended_at=CURRENT_TIMESTAMP,
    duration_seconds=MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER))
WHERE user_id=? AND ended_at IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM sessions s
    WHERE s.user_id=? AND unixepoch(s.expires_at)>unixepoch('now')
      AND s.last_seen_at>=datetime('now','-10 minutes')
  )
`;
const ENSURE_ACTIVE_WATCH_SESSION_SQL = `
INSERT INTO watch_sessions(id,room_id,user_id,video_id)
SELECT ?,?,?,?
WHERE NOT EXISTS(
  SELECT 1 FROM watch_sessions
  WHERE room_id=? AND user_id=? AND ended_at IS NULL
)
`;
async function ensureActiveWatchSession(db,roomId,userId,videoId){
  await db.prepare(ENSURE_ACTIVE_WATCH_SESSION_SQL)
    .bind(crypto.randomUUID(),roomId,userId,videoId,roomId,userId).run();
}
async function finalizeStaleWatchSessions(db,userId){
  const result=await db.prepare(FINALIZE_STALE_WATCH_SESSIONS_SQL).bind(userId,userId).run();
  return Number(result.meta?.changes||0);
}
async function notifyRoom(env, roomId, eventType, payload = {}) {
  if (!env.ROOM_HUB) return false;
  try {
    const stub = env.ROOM_HUB.get(env.ROOM_HUB.idFromName(roomId));
    const result = await stub.fetch("https://room-hub/broadcast", {
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({eventType,payload,createdAt:new Date().toISOString()})
    });
    return result.ok;
  } catch (error) {
    console.warn("room_realtime_broadcast_failed", eventType, error instanceof Error ? error.message : "unknown");
    return false;
  }
}
function fail(message, status = 400) { return response({ error: message }, status); }

export async function checkDatabase(db) {
  try {
    const row = await db.prepare("SELECT 1 AS healthy").first();
    return Number(row?.healthy) === 1;
  } catch {
    return false;
  }
}

export async function consumeAuthLimit(db, bucketKey, maxAttempts, windowSeconds, nowSeconds = Math.floor(Date.now() / 1000)) {
  if (!bucketKey || !Number.isInteger(maxAttempts) || maxAttempts < 1 || !Number.isInteger(windowSeconds) || windowSeconds < 1) {
    throw new TypeError("Invalid authentication rate-limit configuration.");
  }
  const row = await db.prepare(`
    INSERT INTO auth_rate_limits (bucket_key, attempts, window_started_at, blocked_until)
    VALUES (?, 1, ?, 0)
    ON CONFLICT(bucket_key) DO UPDATE SET
      attempts = CASE
        WHEN auth_rate_limits.blocked_until > excluded.window_started_at THEN auth_rate_limits.attempts
        WHEN auth_rate_limits.window_started_at + CAST(? AS INTEGER) <= excluded.window_started_at THEN 1
        ELSE auth_rate_limits.attempts + 1
      END,
      window_started_at = CASE
        WHEN auth_rate_limits.blocked_until > excluded.window_started_at THEN auth_rate_limits.window_started_at
        WHEN auth_rate_limits.window_started_at + CAST(? AS INTEGER) <= excluded.window_started_at THEN excluded.window_started_at
        ELSE auth_rate_limits.window_started_at
      END,
      blocked_until = CASE
        WHEN auth_rate_limits.blocked_until > excluded.window_started_at THEN auth_rate_limits.blocked_until
        WHEN auth_rate_limits.window_started_at + CAST(? AS INTEGER) <= excluded.window_started_at THEN 0
        WHEN auth_rate_limits.attempts + 1 > CAST(? AS INTEGER) THEN excluded.window_started_at + CAST(? AS INTEGER)
        ELSE 0
      END,
      updated_at = CURRENT_TIMESTAMP
    RETURNING attempts, window_started_at, blocked_until
  `).bind(bucketKey, nowSeconds, windowSeconds, windowSeconds, windowSeconds, maxAttempts, windowSeconds).first();
  const blockedUntil = Number(row?.blocked_until || 0);
  return {
    allowed: blockedUntil <= nowSeconds,
    attempts: Number(row?.attempts || 0),
    retryAfterSeconds: Math.max(0, blockedUntil - nowSeconds)
  };
}

export async function authLimitStatus(db, bucketKey, nowSeconds = Math.floor(Date.now() / 1000)) {
  const row = await db.prepare("SELECT attempts, blocked_until FROM auth_rate_limits WHERE bucket_key=?").bind(bucketKey).first();
  const blockedUntil = Number(row?.blocked_until || 0);
  return {
    allowed: blockedUntil <= nowSeconds,
    attempts: Number(row?.attempts || 0),
    retryAfterSeconds: Math.max(0, blockedUntil - nowSeconds)
  };
}

export async function clearAuthLimit(db, bucketKey) {
  await db.prepare("DELETE FROM auth_rate_limits WHERE bucket_key=?").bind(bucketKey).run();
}

export async function consumeUserActionLimit(db,userId,action,maxAttempts,windowSeconds,nowSeconds=Math.floor(Date.now()/1000)) {
  if (typeof userId !== "string" || !userId.trim() || typeof action !== "string" || !/^[a-z][a-z0-9-]{1,39}$/.test(action)) {
    throw new TypeError("Invalid user action rate-limit identity.");
  }
  const bucketKey=await sha256("user-action:"+userId+":"+action);
  return consumeAuthLimit(db,bucketKey,maxAttempts,windowSeconds,nowSeconds);
}

async function enforceUserActionLimit(db,userId,action,maxAttempts,windowSeconds,message) {
  const status=await consumeUserActionLimit(db,userId,action,maxAttempts,windowSeconds);
  if(status.allowed)return null;
  return response({error:message},429,{"Retry-After":String(Math.max(1,status.retryAfterSeconds))});
}

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (request.method === "OPTIONS") {
    const headers = cors(request);
    if (!headers["Access-Control-Allow-Origin"]) return fail("Origin not allowed", 403);
    return new Response(null, { status: 204, headers });
  }
  if (path === "/api/health" && request.method === "GET") {
    const databaseReady = await checkDatabase(env.DB);
    if (!databaseReady) {
      return response({ ok: false, service: "watch-together-api", database: "unavailable", version: 2 }, 503);
    }
    return response({ ok: true, service: "watch-together-api", database: "connected", version: 2 });
  }
  
  if (path === "/api/auth/register" && request.method === "POST") {
    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    const registrationKey = await sha256("register:" + clientIp);
    const registrationStatus = await authLimitStatus(env.DB, registrationKey);
    if (!registrationStatus.allowed) {
      return response({ error: "Terlalu banyak percobaan pendaftaran. Coba lagi setelah beberapa saat." }, 429, {
        "Retry-After": String(Math.max(1, registrationStatus.retryAfterSeconds))
      });
    }
    const registrationAttempt = await consumeAuthLimit(env.DB, registrationKey, 5, 3600);
    if (!registrationAttempt.allowed) {
      return response({ error: "Batas pendaftaran tercapai. Coba lagi satu jam lagi." }, 429, {
        "Retry-After": String(Math.max(1, registrationAttempt.retryAfterSeconds))
      });
    }
    const data = await body(request);
    if (!data || !validEmail(data.email) || typeof data.password !== "string" || data.password.length < 10 || data.password.length > 128 || !validUsername(data.username)) {
      return fail("Isi email valid, username 3–24 karakter (huruf/angka/underscore), dan password 10–128 karakter.");
    }
    const email = data.email.trim().toLowerCase();
    const username = data.username.trim();
    if (await env.DB.prepare("SELECT 1 FROM users WHERE email=? OR id IN (SELECT user_id FROM profiles WHERE username=?)").bind(email,username).first()) return fail("Email atau username sudah digunakan.",409);
    const id = crypto.randomUUID();
    const credentials = await newPasswordHash(data.password);
    let tag = "";
    for (let i=0;i<5;i++) {
      const digits = (crypto.getRandomValues(new Uint16Array(1))[0] % 10000).toString().padStart(4,"0");
      tag = `${username}#${digits}`;
      try {
        await env.DB.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)").bind(id,email,credentials.salt,credentials.hash).run();
        await env.DB.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name,presence) VALUES(?,?,?,?,'online')").bind(id,username,tag,cleanText(data.displayName,40) || username).run();
        break;
      } catch (error) {
        await env.DB.prepare("DELETE FROM users WHERE id=?").bind(id).run();
        if (i === 4) throw error;
      }
    }
    const session = await issueSession(id,env);
    return response({ user: await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(id).first(), ...session },201);
  }

  if (path === "/api/auth/login" && request.method === "POST") {
    const data = await body(request);
    if (!data || !validEmail(data.email) || typeof data.password !== "string") return fail("Email atau password tidak valid.");
    const normalizedEmail = data.email.trim().toLowerCase();
    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipBucket = await sha256("login-ip:" + clientIp);
    const accountBucket = await sha256("login-account:" + clientIp + ":" + normalizedEmail);
    const [ipStatus, accountStatus] = await Promise.all([
      authLimitStatus(env.DB, ipBucket),
      authLimitStatus(env.DB, accountBucket)
    ]);
    const locked = [ipStatus, accountStatus].filter(item => !item.allowed);
    if (locked.length) {
      const retryAfter = Math.max(...locked.map(item => item.retryAfterSeconds));
      return response({ error: "Terlalu banyak percobaan login. Coba lagi setelah beberapa saat." }, 429, {
        "Retry-After": String(Math.max(1, retryAfter))
      });
    }
    const rejectLogin = async () => {
      const [ipAttempt, accountAttempt] = await Promise.all([
        consumeAuthLimit(env.DB, ipBucket, 30, 900),
        consumeAuthLimit(env.DB, accountBucket, 8, 900)
      ]);
      const blocked = [ipAttempt, accountAttempt].filter(item => !item.allowed);
      if (blocked.length) {
        const retryAfter = Math.max(...blocked.map(item => item.retryAfterSeconds));
        return response({ error: "Terlalu banyak percobaan login. Tunggu sebelum mencoba lagi." }, 429, {
          "Retry-After": String(Math.max(1, retryAfter))
        });
      }
      return fail("Email atau password salah.", 401);
    };
    const user = await env.DB.prepare("SELECT id,password_salt,password_hash FROM users WHERE email=?").bind(normalizedEmail).first();
    if (!user) return rejectLogin();
    const candidate = await hashPassword(data.password,fromBase64(user.password_salt));
    if (candidate !== user.password_hash) return rejectLogin();
    await clearAuthLimit(env.DB, accountBucket);
    await env.DB.prepare("UPDATE profiles SET presence='online',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(user.id).run();
    const session = await issueSession(user.id,env);
    const profile = await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(user.id).first();
    return response({ user: profile, ...session });
  }

  const user = await currentUser(request,env);
  if (!user) return fail("Silakan login terlebih dahulu.",401);

  if (path === "/api/auth/logout" && request.method === "POST") {
    const token = bearer(request);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash=? AND user_id=?").bind(await sha256(token),user.id).run();
    await env.DB.prepare(`UPDATE profiles SET presence='offline',updated_at=CURRENT_TIMESTAMP
      WHERE user_id=? AND NOT EXISTS (
        SELECT 1 FROM sessions s WHERE s.user_id=profiles.user_id
          AND unixepoch(s.expires_at)>unixepoch('now')
          AND s.last_seen_at>=datetime('now','-30 seconds')
      )`).bind(user.id).run();
    return response({ ok:true });
  }
  if (path === "/api/presence/heartbeat" && request.method === "POST") {
    const tokenHash = await sha256(bearer(request));
    const result = await env.DB.prepare(`UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP
      WHERE token_hash=? AND user_id=? AND unixepoch(expires_at)>unixepoch('now')`).bind(tokenHash,user.id).run();
    if (!result.meta?.changes) return fail("Sesi tidak aktif. Silakan login kembali.",401);
    return response({ok:true,serverTime:new Date().toISOString()});
  }
  if (path === "/api/presence/disconnect" && request.method === "POST") {
    const tokenHash = await sha256(bearer(request));
    const result = await env.DB.prepare(`UPDATE sessions SET last_seen_at=datetime('now','-2 minutes')
      WHERE token_hash=? AND user_id=? AND unixepoch(expires_at)>unixepoch('now')`).bind(tokenHash,user.id).run();
    return response({ok:true,disconnected:Number(result.meta?.changes||0)>0});
  }
  if (path === "/api/me" && request.method === "GET") return response({ user });

  const profilePrefix = "/api/profiles/";
  if (path.startsWith(profilePrefix) && request.method === "GET") {
    const tag = decodeURIComponent(path.slice(profilePrefix.length));
    const target = await env.DB.prepare(`SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility
      FROM profiles WHERE friend_tag=? COLLATE NOCASE`).bind(tag).first();
    if (!target) return fail("Profil tidak ditemukan.",404);
    const areFriends = target.user_id === user.id || await isFriend(env,user.id,target.user_id);
    if (target.profile_visibility === "private" && !areFriends) return fail("Profil ini bersifat privat.",403);
    if (target.profile_visibility === "friends" && !areFriends) return fail("Profil ini hanya dapat dilihat teman.",403);
    const canSeeHistory = target.user_id === user.id || target.history_visibility === "public" || (target.history_visibility === "friends" && areFriends);
    if (!canSeeHistory) return response({profile:target,stats:null,history:[]});
    const isOwnProfile=target.user_id===user.id;
    if(isOwnProfile)await finalizeStaleWatchSessions(env.DB,target.user_id);
    const stats = await env.DB.prepare(PROFILE_HISTORY_STATS_SQL).bind(target.user_id,isOwnProfile?1:0).first();
    const friendCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM friendships WHERE user_id=?").bind(target.user_id).first();
    const history = await env.DB.prepare(PROFILE_HISTORY_SQL).bind(target.user_id,isOwnProfile?1:0).all();
    return response({profile:target,stats:{sessions:stats?.sessions || 0,watchSeconds:stats?.watch_seconds || 0,friends:friendCount?.count || 0},history:history.results || []});
  }

  
  if (path === "/api/profile" && request.method === "PATCH") {
    const data = await body(request) || {};
    const displayName = cleanText(data.displayName ?? user.display_name,40);
    const bio = cleanText(data.bio ?? user.bio,240);
    const avatarUrl = data.avatarUrl ?? user.avatar_url;
    const coverUrl = data.coverUrl ?? user.cover_url;
    const presence = data.presence ?? user.presence;
    const profileVisibility = data.profileVisibility ?? user.profile_visibility;
    const historyVisibility = data.historyVisibility ?? user.history_visibility;
    if (!displayName || !isSafeImageUrl(avatarUrl) || !isSafeImageUrl(coverUrl) ||
      !["online","away","offline"].includes(presence) ||
      !["public","friends","private"].includes(profileVisibility) ||
      !["public","friends","private"].includes(historyVisibility)) return fail("Data profil tidak valid. Gunakan URL HTTPS dari penyedia gambar yang didukung.");
    await env.DB.prepare(`UPDATE profiles SET display_name=?,bio=?,avatar_url=?,cover_url=?,presence=?,profile_visibility=?,history_visibility=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?`)
      .bind(displayName,bio,avatarUrl,coverUrl,presence,profileVisibility,historyVisibility,user.id).run();
    const profile = await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(user.id).first();
    return response({ user:profile });
  }

  if (path === "/api/users/search" && request.method === "GET") {
    const tag = cleanText(url.searchParams.get("tag"),40);
    if (tag.length < 3) return response({ users:[] });
    const rows = await env.DB.prepare(FRIEND_TAG_SEARCH_SQL).bind(tag,user.id,user.id).all();
    return response({ users:rows.results || [] });
  }
  if (path === "/api/friends" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT p.user_id,p.username,p.friend_tag,p.display_name,p.bio,p.avatar_url,
      CASE WHEN p.presence='offline' THEN 'offline'
           WHEN EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
             AND unixepoch(s.expires_at)>unixepoch('now')
             AND s.last_seen_at>=datetime('now','-30 seconds')) THEN p.presence
           ELSE 'offline' END AS presence,
      CASE WHEN p.presence='online' AND EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
             AND unixepoch(s.expires_at)>unixepoch('now')
             AND s.last_seen_at>=datetime('now','-30 seconds')) THEN 1 ELSE 0 END AS is_online,
      (SELECT MAX(s.last_seen_at) FROM sessions s WHERE s.user_id=p.user_id
        AND unixepoch(s.expires_at)>unixepoch('now')) AS last_seen_at,
      (SELECT CASE WHEN m.message_type='sticker' THEN 'Mengirim stiker' ELSE m.body END
        FROM dm_messages m WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)
        ORDER BY m.created_at DESC LIMIT 1) AS last_message,
      (SELECT m.message_type FROM dm_messages m
        WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)
        ORDER BY m.created_at DESC LIMIT 1) AS last_message_type,
      (SELECT m.sticker_id FROM dm_messages m
        WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)
        ORDER BY m.created_at DESC LIMIT 1) AS last_sticker_id,
      (SELECT m.sender_id FROM dm_messages m
        WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)
        ORDER BY m.created_at DESC LIMIT 1) AS last_message_sender_id,
      (SELECT MAX(m.created_at) FROM dm_messages m
        WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)) AS last_message_at,
      (SELECT m.read_at FROM dm_messages m
        WHERE (m.sender_id=f.user_id AND m.recipient_id=f.friend_id)
          OR (m.sender_id=f.friend_id AND m.recipient_id=f.user_id)
        ORDER BY m.created_at DESC LIMIT 1) AS last_message_read_at,
      (SELECT COUNT(*) FROM dm_messages unread
        WHERE unread.sender_id=f.friend_id AND unread.recipient_id=f.user_id
          AND unread.read_at IS NULL) AS unread_count
      FROM friendships f JOIN profiles p ON p.user_id=f.friend_id
      WHERE f.user_id=?
      ORDER BY last_message_at DESC,
        CASE WHEN presence='online' THEN 0 WHEN presence='away' THEN 1 ELSE 2 END,
        p.display_name COLLATE NOCASE`).bind(user.id).all();
    return response({ friends:rows.results || [] });
  }
  if (path === "/api/friends/activity" && request.method === "GET") {
    const requestedLimit = Number.parseInt(url.searchParams.get("limit") || "20",10);
    const limit = Number.isInteger(requestedLimit) ? Math.min(30,Math.max(1,requestedLimit)) : 20;
    const rows = await env.DB.prepare(FRIEND_ACTIVITY_SQL).bind(user.id,limit).all();
    return response({activities:rows.results || [],windowDays:7});
  }

  if (path === "/api/room-invites" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT i.id,i.room_id,i.created_at,i.expires_at,
      r.title AS room_title,r.visibility,r.video_kind,
      p.user_id AS inviter_id,p.display_name AS inviter_name,p.friend_tag AS inviter_tag,p.avatar_url AS inviter_avatar
      FROM room_invites i
      JOIN rooms r ON r.id=i.room_id
      JOIN profiles p ON p.user_id=i.inviter_id
      WHERE i.invitee_id=? AND i.status='pending'
        AND i.expires_at>CURRENT_TIMESTAMP AND r.closed_at IS NULL
      ORDER BY i.created_at DESC LIMIT 20`).bind(user.id).all();
    return response({invites:rows.results || []});
  }
  if (path === "/api/room-invites/outgoing" && request.method === "GET") {
    const roomId = cleanText(url.searchParams.get("roomId"),80);
    const room = await env.DB.prepare("SELECT id,owner_id FROM rooms WHERE id=?").bind(roomId).first();
    if (!room) return fail("Room tidak ditemukan.",404);
    if (!(await roomMember(env,roomId,user.id))) return fail("Hanya peserta room yang dapat melihat undangan yang dikirimnya.",403);
    const rows = await env.DB.prepare(`SELECT i.id,i.invitee_id,
      CASE WHEN i.status='pending' AND r.closed_at IS NOT NULL THEN 'cancelled'
           WHEN i.status='pending' AND i.expires_at<=CURRENT_TIMESTAMP THEN 'expired'
           ELSE i.status END AS status,
      i.created_at,i.expires_at,p.display_name,p.friend_tag,p.avatar_url,
      CASE WHEN p.presence='online' AND EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
        AND unixepoch(s.expires_at)>unixepoch('now')
        AND s.last_seen_at>=datetime('now','-30 seconds')) THEN 1 ELSE 0 END AS is_online
      FROM room_invites i JOIN profiles p ON p.user_id=i.invitee_id
      JOIN rooms r ON r.id=i.room_id
      WHERE i.room_id=? AND i.inviter_id=? ORDER BY i.created_at DESC LIMIT 50`).bind(roomId,user.id).all();
    return response({invites:rows.results || []});
  }
  if (path === "/api/room-invites" && request.method === "POST") {
    const data = await body(request) || {};
    const roomId = cleanText(data.roomId,80);
    const inviteeId = cleanText(data.inviteeId,80);
    if (!roomId || !inviteeId || inviteeId===user.id) return fail("Pilih teman yang valid.");
    const room = await env.DB.prepare("SELECT id,title,owner_id,closed_at FROM rooms WHERE id=?").bind(roomId).first();
    if (!room) return fail("Room tidak ditemukan.",404);
    if (room.closed_at) return fail("Room sudah ditutup.",410);
    if (!(await roomMember(env,roomId,user.id))) return fail("Hanya peserta room yang dapat mengundang teman.",403);
    if (!await isFriend(env,user.id,inviteeId)) return fail("Undangan hanya dapat dikirim kepada teman yang sudah terhubung.",403);
    if (await roomMember(env,roomId,inviteeId)) return fail("Teman ini sudah berada di room.",409);
    const online = await env.DB.prepare(`SELECT p.presence,
      EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
        AND unixepoch(s.expires_at)>unixepoch('now')
        AND s.last_seen_at>=datetime('now','-30 seconds')) AS active_session
      FROM profiles p WHERE p.user_id=?`).bind(inviteeId).first();
    if (!online || online.presence!=="online" || !online.active_session) return fail("Teman ini sedang tidak online.",409);
    await env.DB.prepare(`UPDATE room_invites SET status='expired'
      WHERE room_id=? AND invitee_id=? AND status='pending' AND expires_at<=CURRENT_TIMESTAMP`).bind(roomId,inviteeId).run();
    const existing = await env.DB.prepare(`SELECT id,status,expires_at FROM room_invites
      WHERE room_id=? AND invitee_id=? AND status='pending' AND expires_at>CURRENT_TIMESTAMP
      ORDER BY created_at DESC LIMIT 1`).bind(roomId,inviteeId).first();
    if (existing) return response({ok:true,inviteId:existing.id,status:"pending",expiresAt:existing.expires_at,alreadyPending:true});
    const rate = await env.DB.prepare(`SELECT COUNT(*) AS count FROM room_invites
      WHERE inviter_id=? AND created_at>=datetime('now','-30 seconds')`).bind(user.id).first();
    if (Number(rate?.count||0)>=20) return fail("Terlalu banyak undangan. Coba lagi sebentar.",429);
    const id=crypto.randomUUID();
    const created=await env.DB.prepare(`INSERT INTO room_invites(id,room_id,inviter_id,invitee_id,expires_at)
      VALUES(?,?,?,?,datetime('now','+2 minutes'))`).bind(id,roomId,user.id,inviteeId).run();
    if (!created.meta?.changes) return fail("Undangan gagal dikirim. Coba lagi.");
    const expiry=await env.DB.prepare("SELECT expires_at FROM room_invites WHERE id=?").bind(id).first();
    return response({ok:true,inviteId:id,status:"pending",expiresAt:expiry?.expires_at},201);
  }
  const roomInviteResponse = path.match(/^\/api\/room-invites\/([0-9a-f-]+)\/respond$/);
  if (roomInviteResponse && request.method === "POST") {
    const [,inviteId]=roomInviteResponse;
    const data=await body(request)||{};
    const action=data.action;
    if (!["accept","decline"].includes(action)) return fail("Pilih terima atau tolak.");
    const invite=await env.DB.prepare(`SELECT i.*,r.closed_at,r.title AS room_title
      FROM room_invites i JOIN rooms r ON r.id=i.room_id
      WHERE i.id=? AND i.invitee_id=?`).bind(inviteId,user.id).first();
    if (!invite) return fail("Undangan tidak ditemukan.",404);
    if (invite.status!=="pending") return fail("Undangan ini sudah tidak aktif.",409);
    if (invite.expires_at<=new Date().toISOString().replace("T"," ").slice(0,19)) {
      await env.DB.prepare("UPDATE room_invites SET status='expired' WHERE id=? AND status='pending'").bind(inviteId).run();
      return fail("Undangan sudah kedaluwarsa.",410);
    }
    if (invite.closed_at) {
      await env.DB.prepare("UPDATE room_invites SET status='cancelled',responded_at=CURRENT_TIMESTAMP WHERE id=?").bind(inviteId).run();
      return fail("Room sudah ditutup oleh host.",410);
    }
    if (action==="decline") {
      const result=await env.DB.prepare(`UPDATE room_invites SET status='declined',responded_at=CURRENT_TIMESTAMP
        WHERE id=? AND invitee_id=? AND status='pending'`).bind(inviteId,user.id).run();
      if (!result.meta?.changes) return fail("Undangan sudah dijawab.",409);
      return response({ok:true,status:"declined"});
    }
    const acceptedAt=await env.DB.batch([
      env.DB.prepare(`UPDATE room_invites SET status='accepted',responded_at=CURRENT_TIMESTAMP
        WHERE id=? AND invitee_id=? AND status='pending' AND expires_at>CURRENT_TIMESTAMP`).bind(inviteId,user.id),
      env.DB.prepare(`INSERT INTO room_members(room_id,user_id,role)
        SELECT room_id,invitee_id,'viewer' FROM room_invites
        WHERE id=? AND invitee_id=? AND status='accepted'
        ON CONFLICT(room_id,user_id) DO UPDATE SET left_at=NULL`).bind(inviteId,user.id),
      env.DB.prepare(`INSERT INTO watch_sessions(id,room_id,user_id,video_id)
        SELECT lower(hex(randomblob(16))),i.room_id,i.invitee_id,r.video_id
        FROM room_invites i JOIN rooms r ON r.id=i.room_id
        WHERE i.id=? AND i.invitee_id=? AND i.status='accepted' AND r.closed_at IS NULL
          AND NOT EXISTS(SELECT 1 FROM watch_sessions w WHERE w.room_id=i.room_id AND w.user_id=i.invitee_id AND w.ended_at IS NULL)`).bind(inviteId,user.id),
      env.DB.prepare(`INSERT INTO room_events(room_id,user_id,event_type,payload)
        SELECT room_id,invitee_id,'member.joined',json_object('via','room_invite')
        FROM room_invites WHERE id=? AND invitee_id=? AND status='accepted'`).bind(inviteId,user.id)
    ]);
    const current=await env.DB.prepare("SELECT status FROM room_invites WHERE id=? AND invitee_id=?").bind(inviteId,user.id).first();
    if (current?.status!=="accepted") return fail("Undangan tidak lagi aktif.",409);
    return response({ok:true,status:"accepted",roomId:invite.room_id,roomTitle:invite.room_title});
  }

  if (path === "/api/friend-requests" && request.method === "GET") {
    const rows = await env.DB.prepare(`SELECT r.id,r.status,r.created_at,p.user_id,p.username,p.friend_tag,p.display_name,p.avatar_url
      FROM friend_requests r JOIN profiles p ON p.user_id=r.requester_id
      WHERE r.addressee_id=? AND r.status='pending' ORDER BY r.created_at DESC`).bind(user.id).all();
    return response({ requests:rows.results || [] });
  }
  if (path === "/api/friend-requests" && request.method === "POST") {
    const data = await body(request);
    const tag = cleanText(data?.friendTag,40);
    const target = await env.DB.prepare("SELECT user_id FROM profiles WHERE friend_tag=? COLLATE NOCASE").bind(tag).first();
    if (!target || target.user_id === user.id) return fail("Friend Tag tidak ditemukan.");
    if (await isFriend(env,user.id,target.user_id)) return fail("Kalian sudah berteman.",409);
    const existing = await env.DB.prepare("SELECT id,status FROM friend_requests WHERE requester_id=? AND addressee_id=?").bind(user.id,target.user_id).first();
    if (existing?.status === "pending") return fail("Permintaan sudah dikirim.",409);
    const rateLimitResponse=await enforceUserActionLimit(env.DB,user.id,"friend-request",10,3600,"Terlalu banyak permintaan pertemanan. Coba lagi setelah satu jam.");
    if(rateLimitResponse)return rateLimitResponse;
    if (existing) await env.DB.prepare("UPDATE friend_requests SET status='pending',created_at=CURRENT_TIMESTAMP WHERE id=?").bind(existing.id).run();
    else await env.DB.prepare("INSERT INTO friend_requests(id,requester_id,addressee_id) VALUES(?,?,?)").bind(crypto.randomUUID(),user.id,target.user_id).run();
    return response({ ok:true },201);
  }
  const requestMatch = path.match(/^\/api\/friend-requests\/([0-9a-f-]+)\/(accept|decline)$/);
  if (requestMatch && request.method === "POST") {
    const [,id,action] = requestMatch;
    const invite = await env.DB.prepare("SELECT requester_id,addressee_id FROM friend_requests WHERE id=? AND addressee_id=? AND status='pending'").bind(id,user.id).first();
    if (!invite) return fail("Permintaan pertemanan tidak ditemukan.",404);
    if (action === "accept") {
      await env.DB.batch([
        env.DB.prepare("UPDATE friend_requests SET status='accepted' WHERE id=?").bind(id),
        env.DB.prepare("INSERT OR IGNORE INTO friendships(user_id,friend_id) VALUES(?,?)").bind(user.id,invite.requester_id),
        env.DB.prepare("INSERT OR IGNORE INTO friendships(user_id,friend_id) VALUES(?,?)").bind(invite.requester_id,user.id)
      ]);
    } else await env.DB.prepare("UPDATE friend_requests SET status='declined' WHERE id=?").bind(id).run();
    return response({ok:true});
  }

  if (path === "/api/dm/search" && request.method === "GET") {
    const peerId = cleanText(url.searchParams.get("with"),80);
    const query = cleanText(url.searchParams.get("q"),80);
    if (query.length < 2) return fail("Masukkan minimal 2 karakter untuk mencari pesan.");
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    const rows = await env.DB.prepare("SELECT m.id,m.sender_id,m.recipient_id,m.body,m.created_at,p.display_name,p.avatar_url FROM dm_messages m JOIN profiles p ON p.user_id=m.sender_id WHERE ((m.sender_id=? AND m.recipient_id=?) OR (m.sender_id=? AND m.recipient_id=?)) AND m.message_type='text' AND instr(lower(m.body),lower(?)) > 0 ORDER BY m.created_at DESC,m.id DESC LIMIT 50")
      .bind(user.id,peerId,peerId,user.id,query).all();
    return response({messages:rows.results || []});
  }
  const dmReactionMatch = path.match(new RegExp("^/api/dm/([0-9a-f-]{36})/reactions$","i"));
  if (dmReactionMatch && request.method === "POST") {
    const messageId = dmReactionMatch[1];
    const data = await body(request);
    const emoji = cleanText(data?.emoji,8);
    if (!DM_REACTIONS.includes(emoji)) return fail("Reaksi emoji tidak diizinkan.");
    const message = await env.DB.prepare("SELECT sender_id,recipient_id FROM dm_messages WHERE id=?").bind(messageId).first();
    if (!message || (message.sender_id !== user.id && message.recipient_id !== user.id)) return fail("Pesan tidak ditemukan.",404);
    const peerId = message.sender_id === user.id ? message.recipient_id : message.sender_id;
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    const existing = await env.DB.prepare("SELECT 1 FROM dm_message_reactions WHERE message_id=? AND user_id=? AND emoji=?").bind(messageId,user.id,emoji).first();
    if (existing) {
      await env.DB.prepare("DELETE FROM dm_message_reactions WHERE message_id=? AND user_id=? AND emoji=?").bind(messageId,user.id,emoji).run();
    } else {
      await env.DB.prepare("INSERT OR IGNORE INTO dm_message_reactions(message_id,user_id,emoji) VALUES(?,?,?)").bind(messageId,user.id,emoji).run();
    }
    const count = await env.DB.prepare("SELECT COUNT(*) AS count FROM dm_message_reactions WHERE message_id=? AND emoji=?").bind(messageId,emoji).first();
    return response({ok:true,emoji,count:Number(count?.count || 0),reacted:!existing});
  }
  if (path === "/api/dm" && request.method === "GET") {
    const peerId = cleanText(url.searchParams.get("with"),80);
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    const marked = await env.DB.prepare("UPDATE dm_messages SET read_at=CURRENT_TIMESTAMP WHERE sender_id=? AND recipient_id=? AND read_at IS NULL").bind(peerId,user.id).run();
    const aroundId = cleanText(url.searchParams.get("around"),80);
    let rows;
    if (aroundId) {
      const anchor = await env.DB.prepare("SELECT id,created_at FROM dm_messages WHERE id=? AND ((sender_id=? AND recipient_id=?) OR (sender_id=? AND recipient_id=?))").bind(aroundId,user.id,peerId,peerId,user.id).first();
      if (!anchor) return fail("Pesan yang dicari tidak ditemukan dalam percakapan ini.",404);
      const position = await env.DB.prepare("SELECT COUNT(*) AS position FROM dm_messages WHERE ((sender_id=? AND recipient_id=?) OR (sender_id=? AND recipient_id=?)) AND (created_at < ? OR (created_at = ? AND id <= ?))").bind(user.id,peerId,peerId,user.id,anchor.created_at,anchor.created_at,aroundId).first();
      const offset = Math.max(0,Number(position?.position || 0)-51);
      rows = await env.DB.prepare("SELECT m.id,m.sender_id,m.recipient_id,m.body,m.message_type,m.sticker_id,m.created_at,m.read_at,p.display_name,p.friend_tag,p.avatar_url FROM dm_messages m JOIN profiles p ON p.user_id=m.sender_id WHERE (m.sender_id=? AND m.recipient_id=?) OR (m.sender_id=? AND m.recipient_id=?) ORDER BY m.created_at ASC,m.id ASC LIMIT 100 OFFSET ?").bind(user.id,peerId,peerId,user.id,offset).all();
    } else {
      rows = await env.DB.prepare("SELECT m.id,m.sender_id,m.recipient_id,m.body,m.message_type,m.sticker_id,m.created_at,m.read_at,p.display_name,p.friend_tag,p.avatar_url FROM dm_messages m JOIN profiles p ON p.user_id=m.sender_id WHERE (m.sender_id=? AND m.recipient_id=?) OR (m.sender_id=? AND m.recipient_id=?) ORDER BY m.created_at DESC,m.id DESC LIMIT 100").bind(user.id,peerId,peerId,user.id).all();
    }
    const messages = rows.results || [];
    const reactionRows = messages.length
      ? await env.DB.prepare("SELECT r.message_id,r.emoji,COUNT(*) AS count,MAX(CASE WHEN r.user_id=? THEN 1 ELSE 0 END) AS reacted FROM dm_message_reactions r WHERE r.message_id IN ("+messages.map(()=>"?").join(",")+") GROUP BY r.message_id,r.emoji ORDER BY r.message_id,r.emoji").bind(user.id,...messages.map(message=>message.id)).all()
      : {results:[]};
    const reactionsByMessage = new Map();
    for (const reaction of reactionRows.results || []) {
      const values = reactionsByMessage.get(reaction.message_id) || [];
      values.push({emoji:reaction.emoji,count:Number(reaction.count || 0),reacted:Number(reaction.reacted || 0)>0});
      reactionsByMessage.set(reaction.message_id,values);
    }
    if (!aroundId) messages.reverse();
    return response({messages:messages.map(message=>({...message,reactions:reactionsByMessage.get(message.id) || []})),markedReadCount:Number(marked.meta?.changes || 0)});
  }
  if (path === "/api/dm" && request.method === "POST") {
    const data = await body(request);
    const peerId = cleanText(data?.to,80);
    const messageType = data?.type ?? "text";
    if (!["text","sticker"].includes(messageType)) return fail("Jenis pesan tidak valid.");
    if (!await isFriend(env,user.id,peerId)) return fail("Pesan privat hanya tersedia untuk teman.",403);
    let text="",stickerId=null;
    if(messageType==="sticker"){
      stickerId=cleanText(data?.stickerId,32);
      const sticker=DM_STICKERS[stickerId];
      if(!sticker)return fail("Stiker tidak tersedia.");
      text=sticker.label;
    }else{
      text=cleanText(data?.body,2000);
      if(!text)return fail("Pesan tidak boleh kosong.");
    }
    const rateLimitResponse=await enforceUserActionLimit(env.DB,user.id,"dm-message",30,60,"Kamu mengirim pesan terlalu cepat. Coba lagi sebentar.");
    if(rateLimitResponse)return rateLimitResponse;
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO dm_messages(id,sender_id,recipient_id,body,message_type,sticker_id) VALUES(?,?,?,?,?,?)")
      .bind(id,user.id,peerId,text,messageType,stickerId).run();
    const msg = await env.DB.prepare("SELECT id,sender_id,recipient_id,body,message_type,sticker_id,created_at,read_at FROM dm_messages WHERE id=?").bind(id).first();
    return response({message:msg},201);
  }

  if (path === "/api/rooms" && request.method === "GET") {
    const publicRooms = await env.DB.prepare(`SELECT r.id,r.title,r.visibility,r.video_id,r.video_kind,r.created_at,p.display_name AS host_name,
      (SELECT COUNT(*) FROM room_members m WHERE m.room_id=r.id AND m.left_at IS NULL) AS participant_count
      FROM rooms r JOIN profiles p ON p.user_id=r.owner_id
      WHERE r.visibility='public' AND r.closed_at IS NULL ORDER BY r.created_at DESC LIMIT 30`).all();
    const mine = await env.DB.prepare(`SELECT r.id,r.title,r.visibility,r.video_id,r.video_kind,r.created_at,p.display_name AS host_name,
      (SELECT COUNT(*) FROM room_members m WHERE m.room_id=r.id AND m.left_at IS NULL) AS participant_count
      FROM room_members m JOIN rooms r ON r.id=m.room_id JOIN profiles p ON p.user_id=r.owner_id
      WHERE m.user_id=? AND m.left_at IS NULL AND r.closed_at IS NULL ORDER BY r.created_at DESC LIMIT 30`).bind(user.id).all();
    return response({ publicRooms:publicRooms.results || [], myRooms:mine.results || [] });
  }
  if (path === "/api/rooms" && request.method === "POST") {
    const data = await body(request);
    const parsed = parseYouTube(data?.videoUrl);
    const title = cleanText(data?.title,80) || "Watch party";
    const visibility = data?.visibility === "private" ? "private" : "public";
    if (!parsed) return fail("Masukkan tautan YouTube atau YouTube Live yang valid.");
    const requestedKind=data?.videoKind;
    const videoKind=requestedKind==="live"?"live":requestedKind==="video"?"video":parsed.kind;
    const rateLimitResponse=await enforceUserActionLimit(env.DB,user.id,"room-create",5,3600,"Batas pembuatan room tercapai. Coba lagi setelah satu jam.");
    if(rateLimitResponse)return rateLimitResponse;
    const id = crypto.randomUUID(), inviteToken = visibility === "private" ? randomHex(24) : "";
    await env.DB.prepare(`INSERT INTO rooms(id,title,owner_id,visibility,invite_token_hash,video_id,video_url,video_kind)
      VALUES(?,?,?,?,?,?,?,?)`).bind(id,title,user.id,visibility,inviteToken ? await sha256(inviteToken) : null,parsed.id,parsed.url,videoKind).run();
    await env.DB.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'host')").bind(id,user.id).run();
    await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'room.created',?)").bind(id,user.id,JSON.stringify({title})).run();
    await env.DB.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),id,user.id,parsed.id).run();
    return response({room:{id,title,visibility,videoId:parsed.id,videoKind:parsed.kind,videoUrl:parsed.url},inviteToken:inviteToken || null},201);
  }
  if (path === "/api/rooms/search" && request.method === "GET") {
    const q = cleanText(url.searchParams.get("q"),40);
    const rows = await env.DB.prepare(`SELECT id,title,video_id,video_kind FROM rooms WHERE visibility='public' AND closed_at IS NULL AND title LIKE ? ORDER BY created_at DESC LIMIT 20`).bind(`%${q.replace(/[%_]/g,"")}%`).all();
    return response({rooms:rows.results || []});
  }
  const roomMatch = path.match(/^\/api\/rooms\/([0-9a-f-]+)(?:\/(join|leave|close|messages|events|playback|state|socket))?$/);
  if (roomMatch) {
    const [,roomId,action] = roomMatch;
    const room = await env.DB.prepare("SELECT * FROM rooms WHERE id=?").bind(roomId).first();
    if (!room) return fail("Room tidak ditemukan.",404);
    if (room.closed_at && action !== "leave") return fail("Room sudah ditutup.",410);
    if (!action && request.method === "GET") {
      let membership=await roomMember(env,roomId,user.id);
      let newlyJoined=false;
      if (!membership && room.visibility === "public" && !room.closed_at) {
        const joined=await env.DB.prepare(PUBLIC_ROOM_MEMBERSHIP_UPSERT_SQL).bind(roomId,user.id).run();
        newlyJoined=Number(joined.meta?.changes||0)>0;
        membership=await roomMember(env,roomId,user.id);
      }
      if (!membership) return fail("Kamu tidak memiliki akses ke room ini.",403);
      await finalizeStaleWatchSessions(env.DB,user.id);
      await ensureActiveWatchSession(env.DB,roomId,user.id,room.video_id);
      if(newlyJoined){
        await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'member.joined','{}')").bind(roomId,user.id).run();
        await notifyRoom(env,roomId,"member.joined",{userId:user.id});
      }
      const memberRows = await env.DB.prepare(`SELECT p.user_id,p.username,p.friend_tag,p.display_name,p.avatar_url,p.presence,m.role
        FROM room_members m JOIN profiles p ON p.user_id=m.user_id
        WHERE m.room_id=? AND m.left_at IS NULL`).bind(roomId).all();
      const events = await env.DB.prepare("SELECT id,event_type,payload,created_at FROM room_events WHERE room_id=? ORDER BY id DESC LIMIT 50").bind(roomId).all();
      return response({room:{id:room.id,title:room.title,visibility:room.visibility,ownerId:room.owner_id,videoId:room.video_id,videoUrl:room.video_url,videoKind:room.video_kind,playbackState:room.playback_state,playbackSeconds:room.playback_seconds,playbackUpdatedAt:room.playback_updated_at,eventVersion:room.event_version,closed:!!room.closed_at},members:memberRows.results || [],events:(events.results || []).reverse()});
    }
    if (action === "join" && request.method === "POST") {
      if (room.closed_at) return fail("Room sudah ditutup.",410);
      const data = await body(request) || {};
      if (room.visibility === "private") {
        const token = cleanText(data.inviteToken,100);
        if (!token || await sha256(token) !== room.invite_token_hash) {
          if (room.owner_id !== user.id && !await roomMember(env,roomId,user.id)) return fail("Undangan room privat tidak valid.",403);
        }
      }
      await env.DB.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer') ON CONFLICT(room_id,user_id) DO UPDATE SET left_at=NULL").bind(roomId,user.id).run();
      await finalizeStaleWatchSessions(env.DB,user.id);
      await ensureActiveWatchSession(env.DB,roomId,user.id,room.video_id);
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'member.joined','{}')").bind(roomId,user.id).run();
      await notifyRoom(env,roomId,"member.joined",{userId:user.id});
      return response({ok:true});
    }
    const membership = await roomMember(env,roomId,user.id);
    if (!membership) return fail("Kamu tidak memiliki akses ke room ini.",403);
    if (action === "socket" && request.method === "GET") {
      if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return fail("Endpoint ini membutuhkan koneksi WebSocket.",426);
      if (!env.ROOM_HUB) return fail("Koneksi realtime belum tersedia. Polling otomatis tetap digunakan.",503);
      const protocols = (request.headers.get("Sec-WebSocket-Protocol") || "").split(",").map(item=>item.trim());
      if (!protocols.includes("wt.v1")) return fail("Protokol koneksi realtime tidak valid.",400);
      const stub = env.ROOM_HUB.get(env.ROOM_HUB.idFromName(roomId));
      return stub.fetch(new Request("https://room-hub/connect",{
        headers:{
          "Upgrade":"websocket",
          "Sec-WebSocket-Protocol":"wt.v1",
          "X-WT-User":user.id
        }
      }));
    }
    if (action === "leave" && request.method === "POST") {
      await env.DB.prepare("UPDATE room_members SET left_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?").bind(roomId,user.id).run();
      await env.DB.prepare("UPDATE watch_sessions SET ended_at=CURRENT_TIMESTAMP,duration_seconds=MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) WHERE room_id=? AND user_id=? AND ended_at IS NULL").bind(roomId,user.id).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'member.left','{}')").bind(roomId,user.id).run();
      await notifyRoom(env,roomId,"member.left",{userId:user.id});
      return response({ok:true});
    }
    if (action === "close" && request.method === "POST") {
      if (room.owner_id !== user.id) return fail("Hanya host yang dapat menutup room.",403);
      await env.DB.prepare("UPDATE rooms SET closed_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId).run();
      await env.DB.prepare("UPDATE room_invites SET status='cancelled',responded_at=CURRENT_TIMESTAMP WHERE room_id=? AND status='pending'").bind(roomId).run();
      await env.DB.prepare("UPDATE watch_sessions SET ended_at=CURRENT_TIMESTAMP,duration_seconds=MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) WHERE room_id=? AND ended_at IS NULL").bind(roomId).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'room.closed','{}')").bind(roomId,user.id).run();
      await notifyRoom(env,roomId,"room.closed",{userId:user.id});
      return response({ok:true});
    }
    if (action === "messages" && request.method === "GET") {
      const rows = await env.DB.prepare(`SELECT m.id,m.user_id,m.body,m.created_at,p.display_name,p.friend_tag,p.avatar_url
        FROM room_messages m JOIN profiles p ON p.user_id=m.user_id WHERE m.room_id=? ORDER BY m.created_at DESC LIMIT 100`).bind(roomId).all();
      return response({messages:(rows.results || []).reverse()});
    }
    if (action === "messages" && request.method === "POST") {
      const data = await body(request);
      const text = cleanText(data?.body,1000);
      if (!text) return fail("Pesan tidak boleh kosong.");
      const rateLimitResponse=await enforceUserActionLimit(env.DB,user.id,"room-message",20,60,"Pesan room terlalu cepat. Tunggu sebentar sebelum mengirim lagi.");
      if(rateLimitResponse)return rateLimitResponse;
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO room_messages(id,room_id,user_id,body) VALUES(?,?,?,?)").bind(id,roomId,user.id,text).run();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'message.created',?)").bind(roomId,user.id,JSON.stringify({id,body:text})).run();
      await notifyRoom(env,roomId,"message.created",{id,body:text,userId:user.id});
      return response({ok:true,id},201);
    }
    if (action === "playback" && request.method === "POST") {
      if (room.owner_id !== user.id && membership.role !== "moderator") return fail("Kontrol video hanya untuk host/moderator.",403);
      const data = await body(request);
      const state = data?.state;
      const seconds = room.video_kind==="live" ? 0 : Number(data?.seconds);
      if (!["playing","paused","buffering"].includes(state) || !Number.isFinite(seconds) || seconds < 0 || seconds > 86400) return fail("Status playback tidak valid.");
      const rateLimitResponse=await enforceUserActionLimit(env.DB,user.id,"playback-update",60,60,"Perubahan playback terlalu sering. Coba lagi sebentar.");
      if(rateLimitResponse)return rateLimitResponse;
      await env.DB.prepare("UPDATE rooms SET playback_state=?,playback_seconds=?,playback_updated_at=CURRENT_TIMESTAMP,event_version=event_version+1 WHERE id=?").bind(state,seconds,roomId).run();
      const version = await env.DB.prepare("SELECT event_version FROM rooms WHERE id=?").bind(roomId).first();
      await env.DB.prepare("INSERT INTO room_events(room_id,user_id,event_type,payload) VALUES(?,?,'playback.changed',?)").bind(roomId,user.id,JSON.stringify({state,seconds,version:version.event_version})).run();
      await notifyRoom(env,roomId,"playback.changed",{state,seconds,version:version.event_version});
      return response({ok:true,version:version.event_version});
    }
    if (action === "events" && request.method === "GET") {
      const after = Math.max(0,Number(url.searchParams.get("after") || 0));
      const rows = await env.DB.prepare("SELECT id,event_type,payload,created_at FROM room_events WHERE room_id=? AND id>? ORDER BY id ASC LIMIT 100").bind(roomId,after).all();
      return response({events:rows.results || [],latestId:rows.results?.at(-1)?.id || after});
    }
    if (action === "state" && request.method === "GET") {
      const fresh = await env.DB.prepare("SELECT playback_state,playback_seconds,playback_updated_at,event_version,closed_at FROM rooms WHERE id=?").bind(roomId).first();
      const members = await env.DB.prepare(`SELECT p.user_id,p.display_name,p.friend_tag,p.avatar_url,p.presence,m.role
        FROM room_members m JOIN profiles p ON p.user_id=m.user_id WHERE m.room_id=? AND m.left_at IS NULL`).bind(roomId).all();
      return response({state:fresh,members:members.results || []});
    }
  }

  if (path === "/api/history" && request.method === "GET") {
    await finalizeStaleWatchSessions(env.DB,user.id);
    const rows = await env.DB.prepare(`SELECT w.id,w.room_id,w.video_id,w.video_title,w.started_at,w.ended_at,
      CASE WHEN w.ended_at IS NULL THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(w.started_at))*86400 AS INTEGER)) ELSE w.duration_seconds END AS duration_seconds,
      r.title AS room_title FROM watch_sessions w JOIN rooms r ON r.id=w.room_id
      WHERE w.user_id=? ORDER BY w.started_at DESC LIMIT 100`).bind(user.id).all();
    return response({sessions:rows.results || []});
  }
  if (path === "/api/stats" && request.method === "GET") {
    await finalizeStaleWatchSessions(env.DB,user.id);
    const stats = await env.DB.prepare(`SELECT COUNT(*) AS sessions,
      COALESCE(SUM(CASE WHEN ended_at IS NULL THEN MAX(0,CAST((julianday(CURRENT_TIMESTAMP)-julianday(started_at))*86400 AS INTEGER)) ELSE duration_seconds END),0) AS watch_seconds
      FROM watch_sessions WHERE user_id=?`).bind(user.id).first();
    const friends = await env.DB.prepare("SELECT COUNT(*) AS count FROM friendships WHERE user_id=?").bind(user.id).first();
    return response({sessions:stats?.sessions || 0,watchSeconds:stats?.watch_seconds || 0,friends:friends?.count || 0});
  }

  return fail("Endpoint tidak ditemukan.",404);
}

export class RoomHub {
  constructor(ctx,env) {
    this.ctx=ctx;
    this.env=env;
  }
  async fetch(request) {
    const url=new URL(request.url);
    if(url.pathname==="/connect") {
      if(request.headers.get("Upgrade")?.toLowerCase()!=="websocket") return new Response("WebSocket upgrade required",{status:426});
      const pair=new WebSocketPair();
      const client=pair[0],server=pair[1];
      this.ctx.acceptWebSocket(server);
      return new Response(null,{status:101,webSocket:client,headers:{"Sec-WebSocket-Protocol":"wt.v1"}});
    }
    if(url.pathname==="/broadcast"&&request.method==="POST") {
      let event;
      try { event=await request.json(); } catch { return new Response("Invalid event",{status:400}); }
      const allowed=new Set(["message.created","playback.changed","member.joined","member.left","room.closed"]);
      if(!allowed.has(event?.eventType)) return new Response("Unsupported room event",{status:400});
      const payload=JSON.stringify({eventType:event.eventType,payload:event.payload||{},createdAt:event.createdAt||new Date().toISOString()});
      let delivered=0;
      for(const socket of this.ctx.getWebSockets()) {
        try { socket.send(payload); delivered++; }
        catch { try { socket.close(1011,"Realtime delivery failed"); } catch {} }
      }
      return Response.json({ok:true,delivered});
    }
    return new Response("Not found",{status:404});
  }
  webSocketMessage(socket,message) {
    if(message==="ping") {
      try { socket.send(JSON.stringify({eventType:"pong"})); } catch {}
      return;
    }
    try {
      const data=JSON.parse(String(message));
      if(data?.type==="ping") socket.send(JSON.stringify({eventType:"pong",at:data.at||null}));
      else socket.close(1008,"Read-only room event channel");
    } catch {
      try { socket.close(1008,"Invalid realtime message"); } catch {}
    }
  }
  webSocketClose(socket,code,reason) {
    if(code>=1000&&code<5000&&![1004,1005,1006,1015].includes(code)) {
      try { socket.close(code,reason); } catch {}
    }
  }
  webSocketError(socket) {
    try { socket.close(1011,"Room realtime error"); } catch {}
  }
}

export default {
  async fetch(request, env) {
    const corsHeaders = cors(request);
    const origin = request.headers.get("Origin");
    const pathname = new URL(request.url).pathname;
    if (request.method === "GET" && (pathname === "/" || pathname === "/app")) {
      const headers = new Headers({
        "content-type":"text/html; charset=utf-8",
        "cache-control":"no-store",
        "x-content-type-options":"nosniff",
        "referrer-policy":"strict-origin-when-cross-origin",
        "permissions-policy":"camera=(), microphone=(), geolocation=()",
        ...corsHeaders
      });
      return new Response(APP_HTML,{status:200,headers});
    }
    if (origin && !corsHeaders["Access-Control-Allow-Origin"]) return fail("Origin not allowed",403);
    if (request.method === "OPTIONS") return new Response(null,{status:204,headers:corsHeaders});
    try {
      const result = await handle(request,env);
      if (result.status === 101) return result;
      const headers = new Headers(result.headers);
      for (const [key,value] of Object.entries(corsHeaders)) headers.set(key,value);
      return new Response(result.body,{status:result.status,headers});
    } catch (error) {
      console.error(JSON.stringify({event:"api_error",message:error instanceof Error ? error.message : "unknown"}));
      const out = response({error:"Terjadi kesalahan pada server. Coba lagi."},500,corsHeaders);
      return out;
    }
  }
};

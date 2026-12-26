const APP_HTML = "<!doctype html>\n<html lang=\"id\"><head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content\">\n<meta name=\"theme-color\" content=\"#090b16\"><title>Watch Together</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link href=\"https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap\" rel=\"stylesheet\">\n<style>\n:root{color-scheme:dark;--bg:#090b16;--panel:#12182a;--panel2:#1a2239;--line:#293451;--text:#f4f5ff;--muted:#929bb7;--purple:#9273ff;--blue:#4b9eff;--green:#49d5a0;--red:#ff718d}*{box-sizing:border-box}html,body{width:100%;max-width:100%;overflow-x:clip}html{-webkit-text-size-adjust:100%;text-size-adjust:100%}body{margin:0;background:radial-gradient(ellipse at 10% -15%,#2b2052 0,transparent 42%),radial-gradient(ellipse at 95% 10%,#112c4c 0,transparent 32%),var(--bg);color:var(--text);font-family:\"DM Sans\",sans-serif;min-height:100vh;min-height:100svh;min-height:100dvh}button,input,textarea,select{font:inherit}button{cursor:pointer}.hidden{display:none!important}.muted{color:var(--muted)}.brand{display:flex;align-items:center;gap:10px;font:700 19px \"Space Grotesk\"}.logo{width:35px;height:35px;border-radius:12px;background:linear-gradient(145deg,#a184ff,#4d8eff);display:grid;place-items:center;box-shadow:0 7px 24px #785aff55}.eyebrow{color:#a99aff;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}.btn{border:1px solid var(--line);background:#1a2035;color:var(--text);border-radius:12px;padding:10px 14px;display:inline-flex;align-items:center;gap:8px;font-weight:700}.btn:hover{border-color:#7965db}.btn.primary{border:0;background:linear-gradient(110deg,#8c68ff,#477fe9);box-shadow:0 9px 28px #7657ff38}.btn.ghost{background:transparent}.btn.danger{color:#ff9aae;border-color:#583146;background:#271827}.field{display:grid;gap:7px}.field label{font-size:12px;font-weight:700;color:#b9c0d6}.field input,.field textarea,.field select,.search{width:100%;border:1px solid #2c3551;background:#0c1120;color:var(--text);border-radius:12px;padding:12px;outline:none}.field textarea{min-height:85px;resize:vertical}.field input:focus,.field textarea:focus,.field select:focus,.search:focus{border-color:#9077ff;box-shadow:0 0 0 3px #8b6cff22}.layout{width:100%;max-width:100%;min-width:0;min-height:100vh;min-height:100svh;min-height:100dvh;display:grid;grid-template-columns:minmax(0,240px) minmax(0,1fr);overflow-x:clip}.sidebar{min-width:0;padding:23px 15px;border-right:1px solid #ffffff0d;background:#090d1ad9;display:flex;flex-direction:column;gap:23px;position:sticky;top:0;height:100vh;height:100svh;height:100dvh}.nav{display:grid;gap:5px}.nav button,.friend-link{display:flex;align-items:center;gap:12px;padding:11px 12px;border:0;background:transparent;color:#aab3cd;border-radius:12px;text-align:left;width:100%;font-weight:600}.nav button.active,.nav button:hover,.friend-link:hover{background:linear-gradient(90deg,#30285a88,#202c4988);color:#fff}.side-label{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#69738f;font-weight:700;padding:0 12px;margin-bottom:7px}.mini,.avatar{flex:none;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#9674ff,#4399e8);color:white;font-weight:700;overflow:hidden}.mini{width:30px;height:30px;font-size:11px}.mini img,.avatar img{width:100%;height:100%;object-fit:cover}.presence{width:8px;height:8px;border-radius:50%;background:var(--green);margin-left:auto}.side-user{margin-top:auto;border:1px solid var(--line);border-radius:15px;background:#111729;padding:13px;display:flex;align-items:center;gap:10px}.side-user .meta{flex:1;min-width:0}.side-user strong{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.side-user small{color:var(--muted);font-size:10px}.main{width:100%;max-width:100%;min-width:0;padding:24px clamp(14px,3vw,38px) 45px;overflow-x:clip}.topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px}.content{width:100%;max-width:1400px;min-width:0;margin:auto}.welcome{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:22px}.welcome h1{font:700 clamp(28px,4vw,42px) \"Space Grotesk\";letter-spacing:-.05em;margin:5px 0}.welcome p{margin:0;color:var(--muted)}.hero{position:relative;overflow:hidden;border:1px solid #8d78ff4d;border-radius:24px;padding:30px;background:linear-gradient(115deg,#352b65,#1c315b 54%,#10233d);margin-bottom:25px;display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:185px}.hero h2{font:700 clamp(24px,3vw,34px) \"Space Grotesk\";letter-spacing:-.04em;margin:8px 0}.hero p{color:#d1d5ec;max-width:530px;line-height:1.6;margin:0 0 17px}.hero-mark{width:110px;height:110px;flex:none;border-radius:35px;background:linear-gradient(145deg,#a58aff,#558fff);display:grid;place-items:center;font-size:45px;box-shadow:0 14px 45px #0a0c1d88;transform:rotate(8deg)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:28px}.stat,.profile-stat{padding:15px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(145deg,#151b30,#101526)}.stat small,.profile-stat small{color:var(--muted);font-size:11px}.stat strong,.profile-stat strong{display:block;font:700 24px \"Space Grotesk\";margin-top:5px}.section-head{display:flex;align-items:center;justify-content:space-between;margin:21px 0 13px}.section-head h2{font:700 18px \"Space Grotesk\";margin:0}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.card{overflow:hidden;border:1px solid var(--line);border-radius:17px;background:#12182a;cursor:pointer}.thumb{height:130px;background:linear-gradient(135deg,#39285f,#1e4971);display:grid;place-items:center;position:relative}.thumb img{width:100%;height:100%;object-fit:cover}.thumb b{position:absolute;background:#090d1dcc;border:1px solid #ffffff70;border-radius:50%;width:44px;height:44px;display:grid;place-items:center}.card-info{padding:13px}.card-info strong{display:block;margin-bottom:7px}.meta-row{display:flex;justify-content:space-between;color:var(--muted);font-size:11px}.pill{display:inline-flex;padding:5px 8px;border:1px solid #413966;border-radius:99px;color:#c0b3ff;font-size:10px;font-weight:700}.empty{border:1px dashed #38425e;border-radius:16px;padding:25px;text-align:center;color:var(--muted);grid-column:1/-1}.panel{border:1px solid var(--line);background:#111729;border-radius:17px;padding:17px;min-width:0}.panel h3{font:700 15px \"Space Grotesk\";margin:0 0 13px}.auth-overlay{position:fixed;inset:0;z-index:20;background:#060812eF;backdrop-filter:blur(18px);display:grid;place-items:center;padding:20px}.auth-card{width:min(100%,450px);border:1px solid #394365;border-radius:25px;background:linear-gradient(145deg,#171e34,#0e1323);padding:27px;box-shadow:0 32px 100px #0009}.auth-card h1{font:700 27px \"Space Grotesk\";margin:18px 0 5px}.auth-card>p{color:var(--muted);margin:0 0 20px}.tabs{display:grid;grid-template-columns:1fr 1fr;padding:4px;background:#090e1d;border-radius:12px;margin:20px 0}.tabs button{border:0;color:var(--muted);background:transparent;padding:10px;border-radius:9px;font-weight:700}.tabs button.active{background:#292446;color:white}.form{display:grid;gap:12px}.note{margin-top:14px;color:#8c96b3;font-size:11px;line-height:1.55}.toast{position:fixed;z-index:50;right:20px;bottom:20px;background:#1c2940;border:1px solid #46577c;padding:13px 17px;border-radius:13px;box-shadow:0 10px 50px #0008;max-width:min(90vw,400px)}.cover{height:225px;border-radius:22px 22px 0 0;background:radial-gradient(circle at 75% 15%,#587de6,#4a367f 45%,#171b36);background-size:cover;background-position:center;border:1px solid #343d5d;border-bottom:0}.profile{background:#111729;border:1px solid #343d5d;border-radius:0 0 22px 22px;padding:0 24px 22px}.profile-top{display:flex;align-items:end;gap:16px;position:relative;margin-top:-55px}.avatar-xl{width:112px;height:112px;border:5px solid #111729;border-radius:28px;font:700 38px \"Space Grotesk\";box-shadow:0 13px 30px #080b18}.ident{min-width:0;flex:1;padding-bottom:9px}.ident h1{font:700 26px \"Space Grotesk\";margin:0 0 4px}.tag{color:#b0a2ff;font-size:12px}.actions{display:flex;gap:8px;padding-bottom:8px}.bio{margin:15px 0 18px;color:#b8c0d6;line-height:1.6}.profile-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.profile-stat{background:#0e1424;padding:13px}.profile-lower{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:15px}.edit-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}.wide{grid-column:1/-1}.person-card{border:1px solid var(--line);background:#12182a;padding:13px;border-radius:15px;display:flex;align-items:center;gap:10px;min-width:0}.people{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.activity-page{min-width:0}\n.activity-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:17px}\n.activity-intro h1{font:700 clamp(25px,3vw,34px) \"Space Grotesk\";margin:5px 0}\n.activity-intro p{color:var(--muted);font-size:12px;line-height:1.6;margin:0;max-width:720px}\n.activity-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}\n.activity-card{min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:#111a2c}\n.activity-person-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 13px 9px}\n.activity-person{display:flex;align-items:center;gap:9px;min-width:0;padding:0;border:0;background:transparent;color:var(--text);text-align:left}\n.activity-avatar{width:35px;height:35px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#9674ff,#4399e8);font-weight:700}\n.activity-avatar img{width:100%;height:100%;object-fit:cover}\n.activity-person strong,.activity-person small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.activity-person strong{font-size:12px}\n.activity-person small{margin-top:3px;color:var(--muted);font-size:10px}\n.activity-status{flex:none;padding:5px 8px;border:1px solid #39445b;border-radius:20px;color:#b7c1d7;font-size:9px;font-weight:700}\n.activity-status.watching{border-color:#28634d;background:#12382a;color:#8fe1b8}\n.activity-video{display:grid;grid-template-columns:112px minmax(0,1fr);gap:11px;padding:0 12px 12px;color:inherit;text-decoration:none}\n.activity-video:hover .activity-title{color:#b7a8ff}\n.activity-thumb{width:112px;aspect-ratio:16/9;overflow:hidden;border-radius:9px;background:#080d18}\n.activity-thumb img{width:100%;height:100%;object-fit:cover}\n.activity-details{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px}\n.activity-title{font-size:12px;font-weight:700;line-height:1.4;overflow-wrap:anywhere}\n.activity-room{color:#aeb8d0;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.activity-meta{color:var(--muted);font-size:10px;line-height:1.4}\n.activity-privacy{margin:0 0 14px;color:#91a0bb;font-size:11px;line-height:1.6}\n@media(max-width:650px){.activity-grid{grid-template-columns:1fr}.activity-video{grid-template-columns:100px minmax(0,1fr)}.activity-thumb{width:100px}.activity-intro{align-items:flex-start;flex-direction:column}}\n.chat-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:14px;min-height:500px}.chat-list,.chat-window,.room-chat{border:1px solid var(--line);border-radius:17px;background:#111729;overflow:hidden}.chat-list{padding:12px}.chat-list button{width:100%;border:0;background:transparent;color:#dce2f5;padding:10px;border-radius:12px;display:flex;align-items:center;gap:10px;text-align:left}.chat-list button.active,.chat-list button:hover{background:#242a45}.chat-window{display:flex;flex-direction:column;min-height:500px}.chat-window header,.room-chat header{padding:14px 17px;border-bottom:1px solid var(--line)}.stream{flex:1;overflow:auto;padding:17px;display:flex;flex-direction:column;gap:12px}.bubble{max-width:82%;align-self:flex-start;background:#202941;padding:10px 13px;border-radius:13px 13px 13px 4px;line-height:1.5;overflow-wrap:anywhere}.bubble.mine{align-self:flex-end;background:linear-gradient(120deg,#5947a1,#37558f);border-radius:13px 13px 4px 13px}.bubble small{display:block;color:#c7cdea99;font-size:10px;margin-top:4px}.compose{padding:11px;border-top:1px solid var(--line);display:flex;gap:8px}.compose input{flex:1;min-width:0}.watch-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:15px;align-items:start}.player-card{background:#080b14;border:1px solid var(--line);border-radius:18px;overflow:hidden}.player-frame{width:100%;aspect-ratio:16/9;background:#05070d;position:relative}.player-frame #yt-player{position:absolute;inset:0;width:100%;height:100%}.player-caption{padding:13px 15px;display:flex;justify-content:space-between;gap:10px}.room-chat{min-height:540px;display:flex;flex-direction:column}.room-chat .stream{max-height:430px}.msg{display:flex;gap:9px;align-items:start}.msg-body{min-width:0;flex:1;padding:8px 10px;border-radius:12px;background:#192239;overflow-wrap:anywhere}.msg-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.msg-meta b{font-size:11px;color:#c8baff}.msg-meta time{font-size:10px;color:var(--muted)}.msg-body p{font-size:12px;line-height:1.55;margin:4px 0 0;overflow-wrap:anywhere;white-space:pre-wrap}.room-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px}.room-head h1{font:700 25px \"Space Grotesk\";margin:7px 0}.room-sub{font-size:11px;color:var(--muted)}.room-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;min-width:0}.mobile-menu{display:none}\n@media(max-width:1200px){\n  .watch-grid{grid-template-columns:minmax(0,1fr)}\n  .player-frame{min-height:260px}\n  .room-chat{min-height:440px}\n  .room-chat .stream{max-height:360px;min-height:260px}\n  .topbar{flex-wrap:wrap}\n  .topbar>div:last-child{flex-wrap:wrap;min-width:0;max-width:100%}\n  .topbar .search{width:min(100%,270px)!important;min-width:0}\n}\n@media(max-width:1050px){.layout{grid-template-columns:215px minmax(0,1fr)}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.main{min-width:0}}\n@media(max-width:800px){\n  html,body{overflow-x:hidden}\n  .layout{grid-template-columns:minmax(0,1fr)}\n  .sidebar{position:fixed;z-index:12;left:0;top:0;bottom:0;width:min(250px,86vw);height:100vh;height:100svh;height:100dvh;overscroll-behavior:contain;transform:translateX(-105%);transition:.2s;box-shadow:22px 0 60px #0008}\n  .sidebar.open{transform:translateX(0)}\n  .mobile-menu{display:inline-flex}\n  .main{width:100%;min-width:0;padding:16px 13px 30px}\n  .topbar{width:100%;max-width:100%;flex-wrap:wrap;gap:10px}\n  .topbar>div:first-child,.topbar>div:last-child{min-width:0;max-width:100%}\n  .topbar>div:last-child{width:100%;flex-wrap:wrap}\n  .topbar .search{flex:1;min-width:0;width:auto!important}\n  .content,.welcome,.hero,.stats,.section-head,.watch-grid,.room-head,.player-card,.dm-page,.dm-shell{min-width:0;max-width:100%}\n  .watch-grid{grid-template-columns:minmax(0,1fr);gap:12px}\n  .player-frame{min-height:220px}\n  .room-chat{min-height:420px}\n  .room-chat .stream{max-height:340px;min-height:260px}\n  .profile-lower{grid-template-columns:1fr}\n  .cover{height:180px}\n}\n@media(max-width:560px){\n  input,select,textarea,.search{font-size:16px}\n  button,.btn{min-height:42px}\n  .welcome{align-items:start;flex-direction:column}\n  .hero{padding:21px;min-height:165px}\n  .hero-mark{width:65px;height:65px;font-size:30px;border-radius:22px}\n  .stats{gap:7px}\n  .stat{padding:10px}\n  .stat strong{font-size:18px}\n  .grid{grid-template-columns:1fr}\n  .thumb{height:150px}\n  .profile{padding:0 13px 15px}\n  .profile-top{flex-wrap:wrap;gap:10px}\n  .avatar-xl{width:88px;height:88px;font-size:31px;border-radius:22px}\n  .ident h1{font-size:21px}\n  .actions{width:100%;padding:0 0 10px}\n  .actions .btn{flex:1;justify-content:center}\n  .profile-stats{gap:6px}\n  .profile-stat{padding:9px}\n  .profile-stat strong{font-size:17px}\n  .profile-stat small{font-size:10px}\n  .edit-grid{grid-template-columns:1fr}\n  .wide{grid-column:auto}\n  .chat-layout{grid-template-columns:1fr}\n  .chat-list{display:flex;overflow:auto;gap:5px}\n  .chat-list button{min-width:170px}\n  .people{grid-template-columns:1fr}\n  .room-head{align-items:flex-start;flex-wrap:wrap}\n  .room-head>div:last-child{width:100%;flex-wrap:wrap}\n  .room-actions{width:100%;justify-content:flex-start}\n  .player-frame{min-height:200px}\n  .player-caption{align-items:flex-start;flex-direction:column}\n  .room-chat{min-height:400px}\n  .room-chat .stream{max-height:320px;min-height:240px}\n  .topbar{margin-bottom:18px}\n  .topbar>div:last-child{width:100%}\n  .topbar .search{flex:1}\n}\n\n/* WhatsApp-inspired private conversation */\n.dm-page{min-width:0}\n.dm-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px}\n.dm-intro h1{margin:5px 0 4px;font:700 clamp(24px,3vw,31px) \"Space Grotesk\"}\n.dm-intro p{margin:0;color:var(--muted);font-size:12px}\n.dm-shell{display:grid;grid-template-columns:290px minmax(0,1fr);height:min(720px,calc(100vh - 235px));min-height:560px;max-height:780px;border:1px solid #263640;border-radius:19px;overflow:hidden;background:#0b141a;box-shadow:0 18px 50px #0002}\n.dm-sidebar{display:flex;flex-direction:column;min-width:0;background:#111b21;border-right:1px solid #263640}\n.dm-sidebar-head{display:flex;align-items:center;justify-content:space-between;padding:17px 17px 12px}\n.dm-sidebar-head h2{margin:4px 0 0;font:700 20px \"Space Grotesk\"}\n.dm-sidebar-head .eyebrow{color:#86d7b1}\n.dm-count{min-width:27px;height:27px;padding:0 7px;display:grid;place-items:center;border-radius:20px;background:#20352f;color:#9ee5c1;font-size:11px;font-weight:700}\n.dm-search-wrap{height:40px;display:flex;align-items:center;gap:8px;margin:0 12px 10px;padding:0 12px;border-radius:10px;background:#202c33;color:#90a4ad}\n.dm-search-wrap input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:#e9edef;font:400 12px Inter, sans-serif}\n.dm-search-wrap input::placeholder{color:#86969e}\n.dm-friend-list{flex:1;min-height:0;overflow:auto;padding:3px 7px 12px}\n.dm-friend{width:100%;display:flex;align-items:center;gap:11px;padding:11px 10px;margin:2px 0;border:0;border-radius:11px;background:transparent;color:#e9edef;text-align:left;cursor:pointer;transition:background .16s}\n.dm-friend:hover{background:#1c2a31}\n.dm-friend.active{background:#263943}\n.dm-friend-avatar,.dm-header-avatar{flex:none;width:43px;height:43px;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#4a9c82,#347c72);color:#f4fff9;font-weight:700;font-size:14px}\n.dm-friend-avatar img,.dm-header-avatar img{width:100%;height:100%;object-fit:cover}\n.dm-friend-info{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}\n.dm-friend-info strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:650}\n.dm-friend-info small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8ea1aa;font-size:10px}\n.dm-friend-state{width:7px;height:7px;flex:none;border-radius:50%;background:#61717a}\n.dm-friend-state.online{background:#36c98a;box-shadow:0 0 0 3px #36c98a20}\n.dm-list-empty{padding:22px 14px;text-align:center;color:#82949c;font-size:12px;line-height:1.6}\n.dm-window{display:flex;min-width:0;min-height:0;flex-direction:column;background:#0b141a}\n.dm-header{height:72px;flex:none;display:flex;align-items:center;gap:12px;padding:12px 18px;background:#202c33;border-bottom:1px solid #2a3942}\n.dm-header-person{display:flex;align-items:center;gap:11px;flex:1;min-width:0}\n.dm-header-avatar{width:42px;height:42px}\n.dm-header-info{display:flex;min-width:0;flex-direction:column;gap:4px}\n.dm-header-info strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f0f4f5;font-size:13px}\n.dm-header-info small{color:#9eafb6;font-size:10px}\n.dm-header-actions{flex:none}\n.dm-header-actions .btn{border-color:#43545c;color:#d7e2e5}\n.dm-stream{position:relative;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:7px;padding:22px clamp(14px,4vw,48px);background-color:#0b141a;background-image:radial-gradient(circle at 20% 18%,#20322d48 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#243a3540 0 1px,transparent 1.6px),linear-gradient(135deg,#0b141a,#0e191e);background-size:36px 36px,44px 44px,auto;scroll-behavior:smooth}\n.dm-day{align-self:center;margin:7px 0 10px;padding:6px 11px;border:1px solid #2c3b42;border-radius:8px;background:#18252b;color:#b8c8ce;font-size:10px;box-shadow:0 1px 3px #0003}\n.dm-bubble{position:relative;max-width:min(78%,620px);align-self:flex-start;padding:9px 11px 6px;border:1px solid #2a3a41;border-radius:10px 10px 10px 3px;background:#202c33;color:#e9edef;box-shadow:0 1px 1px #0002;overflow-wrap:anywhere}\n.dm-bubble.mine{align-self:flex-end;border-color:#075e50;border-radius:10px 10px 3px 10px;background:#075e54}\n.dm-sender-avatar{width:19px;height:19px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:#3c6265;color:#e7f5f2;font-size:9px;font-weight:700}.dm-sender-avatar img{width:100%;height:100%;object-fit:cover}.dm-bubble-sender{display:flex;align-items:center;gap:6px;margin:0 0 5px;color:#a8d8cc;font-size:10px;font-weight:700;line-height:1.2}.dm-bubble.mine .dm-bubble-sender{justify-content:flex-end;color:#c7e9df}.dm-bubble-meta span{font-size:10px;letter-spacing:-2px;color:#c5e9df}.dm-bubble-text{font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-bubble-meta{display:flex;justify-content:flex-end;align-items:center;gap:5px;margin-top:4px;color:#b7c9c8;font-size:9px;line-height:1}\n.dm-bubble.mine .dm-bubble-meta{color:#b8d6cf}\n.dm-empty{align-self:center;max-width:340px;margin:auto;padding:20px 22px;border:1px solid #2b3d43;border-radius:14px;background:#17252a;color:#b5c5c9;text-align:center;font-size:12px;line-height:1.7}\n.dm-compose{flex:none;display:flex;align-items:center;gap:10px;padding:12px 16px;background:#202c33;border-top:1px solid #2a3942}\n.dm-compose-field{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0 14px;border:1px solid #34464e;border-radius:22px;background:#111b21;color:#91a4ac}\n.dm-compose-field input{width:100%;min-width:0;height:42px;border:0;outline:0;background:transparent;color:#edf3f4;font:400 13px Inter,sans-serif}\n.dm-compose-field input::placeholder{color:#899ba3}\n.dm-send{width:42px;height:42px;flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:#087e68;color:white;font-size:17px;cursor:pointer;transition:filter .15s,transform .15s}\n.dm-send:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}\n.dm-send:disabled{opacity:.4;cursor:not-allowed}\n.dm-no-friends{padding:30px 18px;text-align:center;color:#91a2a8;font-size:12px;line-height:1.7}\n@media(max-width:800px){\n  .dm-page{display:flex;flex-direction:column;min-height:calc(100dvh - 185px)}\n  .dm-shell{display:flex;flex:1;flex-direction:column;height:auto;min-height:58dvh;max-height:none;border-radius:16px}\n  .dm-sidebar{display:flex;flex:1;min-height:58dvh;border-right:0;border-bottom:0}\n  .dm-sidebar-head{padding:16px 15px 10px}\n  .dm-sidebar-head h2{font-size:18px}\n  .dm-search-wrap{height:42px;margin:0 12px 9px}\n  .dm-search-wrap input{font-size:15px}\n  .dm-friend-list{display:flex;flex:1;flex-direction:column;gap:2px;overflow-x:hidden;overflow-y:auto;padding:4px 9px 12px}\n  .dm-friend{width:100%;min-width:0;max-width:none;flex:none;margin:0;padding:12px 10px;border:0;border-bottom:1px solid #25333b;border-radius:10px;background:transparent}\n  .dm-friend.active{border-color:#25333b;background:#1d302e}\n  .dm-friend-avatar{width:46px;height:46px}\n  .dm-friend-info strong{font-size:13px}\n  .dm-friend-info small{font-size:10px}\n  .dm-window{display:none;min-height:0}\n  .dm-shell:not(.is-chat-open) .dm-window{display:none}\n  .dm-shell.is-chat-open .dm-sidebar{display:none}\n  .dm-shell.is-chat-open .dm-window{display:flex;flex:1;height:min(70dvh,760px);min-height:62dvh}\n  .dm-header{height:66px;padding:9px 11px}\n  .dm-stream{flex:1;min-height:0;max-height:none;padding:15px 12px}\n  .dm-bubble{max-width:88%}\n  .dm-compose{padding:9px 10px}\n  .dm-back{display:grid;width:38px;height:38px;flex:none;place-items:center;border:0;border-radius:50%;background:#31434a;color:#f2f7f8;font-size:21px;cursor:pointer}\n  .dm-header-person{gap:9px}\n}\n@media(min-width:801px){\n  .dm-back{display:none}\n  .dm-shell:not(.is-chat-open) .dm-window{display:flex}\n}\n@media(max-width:560px){\n  .dm-intro{margin-bottom:12px}\n  .dm-shell{border-radius:14px}\n  .dm-sidebar-head{padding:11px 12px 8px}\n  .dm-count{height:24px;min-width:24px}\n  .dm-friend{min-width:158px;gap:8px;padding:8px}\n  .dm-friend-info strong{font-size:11px}\n  .dm-friend-info small{font-size:9px}\n  .dm-header{gap:9px}\n  .dm-header-avatar{width:38px;height:38px}\n  .dm-header-info strong{font-size:12px}\n  .dm-stream{min-height:48vh;max-height:55vh;padding:13px 9px}\n  .dm-bubble{max-width:91%;padding:8px 10px 6px}\n  .dm-bubble-text{font-size:12px}\n  .dm-compose{gap:8px;padding:8px}\n  .dm-compose-field input{height:40px;font-size:12px}\n  .dm-send{width:40px;height:40px}\n}\n\n/* Live friend presence and in-app room invitations */\n.invite-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;margin-left:3px;border-radius:20px;background:#f06487;color:#fff;font-size:10px;font-weight:800}\n.developer-credit{display:flex;align-items:center;justify-content:center;gap:5px 12px;flex-wrap:wrap;padding:13px 8px 20px;color:var(--muted);font-size:10px;text-align:center;line-height:1.5}\n.developer-credit strong{color:#d8d0ff}\n.developer-credit a{color:#bba8ff;text-decoration:none;font-weight:700}\n.developer-credit a:hover{text-decoration:underline}\n.invite-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-card{width:min(540px,100%);max-height:min(82vh,760px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #34415e;border-radius:20px;background:linear-gradient(155deg,#171f36,#101625 65%);box-shadow:0 28px 90px #0009}\n.invite-card-head{padding:20px 20px 15px;border-bottom:1px solid #2d3853}\n.invite-card-head .eyebrow{color:#b9a4ff}\n.invite-card-head h2{margin:5px 0;font:700 22px \"Space Grotesk\"}\n.invite-card-head p{margin:0;color:var(--muted);font-size:12px;line-height:1.6}\n.invite-card-tools{padding:12px 16px 8px}\n.invite-card-tools input{width:100%;height:42px}\n.invite-online-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 18px 9px;color:var(--muted);font-size:11px}\n.invite-friend-list{flex:1;min-height:100px;overflow:auto;padding:0 12px 12px}\n.invite-friend{display:flex;align-items:center;gap:11px;padding:10px;border:1px solid transparent;border-radius:13px}\n.invite-friend+.invite-friend{margin-top:4px}\n.invite-friend:hover{background:#202b45}\n.invite-avatar{width:40px;height:40px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#8067d9,#3985c4);font-weight:800;color:white}\n.invite-avatar img{width:100%;height:100%;object-fit:cover}\n.invite-friend-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.invite-friend-info strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.invite-friend-info small{font-size:10px;color:var(--muted)}\n.invite-online-dot{width:7px;height:7px;display:inline-block;margin-right:5px;border-radius:50%;background:#5d6a80}\n.invite-online-dot.online{background:#47d49a;box-shadow:0 0 0 3px #47d49a20}\n.invite-action{min-width:102px;justify-content:center}\n.invite-action.sent{border-color:#3d816c;color:#8be0ba;background:#17352f}\n.invite-action.accepted{border-color:#3d816c;color:#8be0ba}\n.invite-action:disabled{opacity:.55;cursor:not-allowed}\n.invite-card-foot{padding:12px 16px;border-top:1px solid #2d3853;display:flex;justify-content:space-between;align-items:center;gap:10px}\n.invite-inbox-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-inbox-card{width:min(430px,100%);border:1px solid #4e4779;border-radius:20px;padding:22px;background:linear-gradient(145deg,#211d3f,#11182a 74%);box-shadow:0 28px 90px #000a}\n.invite-inbox-icon{width:58px;height:58px;display:grid;place-items:center;margin-bottom:13px;border-radius:18px;background:#40336f;color:#d6caff;font-size:26px}\n.invite-inbox-card h2{margin:0 0 5px;font:700 21px \"Space Grotesk\"}\n.invite-inbox-card p{color:#b8c0d5;font-size:12px;line-height:1.7}\n.invite-inbox-detail{display:flex;flex-direction:column;gap:5px;margin:14px 0;padding:13px;border:1px solid #3a3a5c;border-radius:13px;background:#141a2c}\n.invite-inbox-detail strong{font-size:13px}\n.invite-inbox-detail small{font-size:11px;color:var(--muted)}\n.invite-inbox-actions{display:flex;gap:9px;margin-top:16px}\n.invite-inbox-actions button{flex:1;justify-content:center;min-height:43px}\n.invite-accept{background:linear-gradient(120deg,#28ae7b,#278c82);border:0;color:#fff}\n.invite-decline{background:#2a3045;border:1px solid #424d66;color:#e1e5f3}\n.invite-note{margin-top:10px;color:#8994ad;font-size:10px;text-align:center}\n@media(max-width:560px){\n  .developer-credit{font-size:9px;gap:4px 9px}\n  .invite-card{border-radius:16px;max-height:88vh}\n  .invite-card-head{padding:16px 16px 12px}\n  .invite-card-head h2{font-size:19px}\n  .invite-friend-list{padding:0 9px 10px}\n  .invite-friend{gap:8px;padding:9px 7px}\n  .invite-action{min-width:88px;padding:8px 9px;font-size:10px}\n  .invite-inbox-card{padding:18px}\n}\n\n/* First-class developer information */\n.about-page{max-width:840px;margin:0 auto;padding:clamp(8px,3vw,28px) 0 32px}\n.about-card{position:relative;overflow:hidden;margin-top:18px;padding:clamp(22px,5vw,48px);border:1px solid #4d4b82;border-radius:25px;background:radial-gradient(ellipse at 90% 0%,#5940a850,transparent 45%),linear-gradient(145deg,#171d35,#101827);box-shadow:0 20px 60px #0003}\n.about-mark{width:76px;height:76px;display:grid;place-items:center;margin-bottom:23px;border:1px solid #aa9aff66;border-radius:24px;background:linear-gradient(145deg,#9b7aff,#427fdb);color:white;font:700 34px \"Space Grotesk\";box-shadow:0 12px 35px #6f5bd744}\n.about-card h1{margin:7px 0 10px;font:700 clamp(34px,7vw,50px) \"Space Grotesk\";letter-spacing:-.05em}\n.about-lead{max-width:610px;margin:0;color:#dce2f4;font:600 clamp(16px,2vw,19px)/1.6 \"DM Sans\",sans-serif}\n.about-divider{width:64px;height:3px;margin:24px 0;border-radius:9px;background:linear-gradient(90deg,#9b7aff,#50b5d5)}\n.about-copy{max-width:650px;color:#aab5cb;font-size:14px;line-height:1.9}\n.about-youtube{margin-top:10px;text-decoration:none}\n.about-channel{margin-top:11px;color:#8795b4;font-size:11px}\n.about-footnote{margin:14px 4px 0;color:var(--muted);font-size:11px;line-height:1.7;text-align:center}\n\n/* Sender identity, sticker pack and conversation previews */\n.dm-bubble-sender{margin:0 0 4px;color:#9fd8c7;font-size:10px;font-weight:750;letter-spacing:.01em}\n.dm-bubble.mine .dm-bubble-sender{color:#b8eadb;text-align:right}\n.dm-bubble-text{white-space:pre-wrap}\n.dm-sticker-message{display:flex;align-items:center;flex-direction:column;gap:2px;padding:2px 5px 1px}\n.dm-sticker-message span{font-size:clamp(44px,7vw,68px);line-height:1.13;filter:drop-shadow(0 5px 7px #0004)}\n.dm-sticker-message small{color:#bcd7d1;font-size:10px;font-weight:650}\n.dm-bubble.is-sticker{min-width:110px;background:transparent;border-color:transparent;box-shadow:none;padding:3px 6px}\n.dm-bubble.mine.is-sticker{background:transparent;border-color:transparent}\n.dm-bubble.is-sticker .dm-bubble-meta{color:#9bb0b2}\n.dm-friend-tag{color:#8ea1aa!important}\n.dm-friend-info .dm-preview{max-width:100%;color:#bdcbd0;font-size:10px}\n\n.dm-unread-count{min-width:19px;height:19px;display:inline-grid;place-items:center;padding:0 5px;border-radius:50px;background:#19a878;color:#fff;font-size:10px;font-weight:800;line-height:1}\n.dm-read-tick{font-size:11px;letter-spacing:-2px;color:#9ad8cd}\n.dm-bubble.mine .dm-read-tick{color:#bcece0}\n.dm-friend-side{display:flex;align-self:stretch;flex:none;flex-direction:column;align-items:flex-end;justify-content:space-between;padding:3px 0}\n.dm-friend-side time{color:#7f969d;font-size:9px;white-space:nowrap}\n.dm-sticker-toggle{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid #40545d;border-radius:50%;background:#26353c;color:#d5e9e4;font-size:22px;cursor:pointer}\n.dm-sticker-toggle[aria-expanded=\"true\"]{border-color:#50b895;background:#183d34;color:#a8f2d5}\n.dm-sticker-panel{flex:none;max-height:270px;overflow:auto;padding:11px 13px 13px;border-top:1px solid #33464d;background:#16252b}\n.dm-sticker-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 9px}\n.dm-sticker-heading strong{color:#e6f1ef;font-size:12px}\n.dm-sticker-heading small{color:#8fa7a9;font-size:10px}\n.dm-sticker-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}\n.dm-sticker-option{min-width:0;min-height:74px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:7px 3px;border:1px solid #34474e;border-radius:12px;background:#202f35;color:#e7f2f0;cursor:pointer;transition:transform .14s,border-color .14s,background .14s}\n.dm-sticker-option:hover{transform:translateY(-2px);border-color:#56b89a;background:#28433e}\n.dm-sticker-option:disabled{opacity:.45;cursor:wait}\n.dm-sticker-option span{font-size:29px;line-height:1.1}\n.dm-sticker-option small{font-size:9px;color:#b6c7c8;white-space:nowrap}\n.dm-compose{gap:8px}\n.dm-header-actions{flex:none}\n.dm-header-actions .btn{border-color:#43545c;color:#d7e2e5}\n.dm-stream{position:relative;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:7px;padding:22px clamp(14px,4vw,48px);background-color:#0b141a;background-image:radial-gradient(circle at 20% 18%,#20322d48 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#243a3540 0 1px,transparent 1.6px),linear-gradient(135deg,#0b141a,#0e191e);background-size:36px 36px,44px 44px,auto;scroll-behavior:smooth}\n.dm-day{align-self:center;margin:7px 0 10px;padding:6px 11px;border:1px solid #2c3b42;border-radius:8px;background:#18252b;color:#b8c8ce;font-size:10px;box-shadow:0 1px 3px #0003}\n.dm-bubble{position:relative;max-width:min(78%,620px);align-self:flex-start;padding:9px 11px 6px;border:1px solid #2a3a41;border-radius:10px 10px 10px 3px;background:#202c33;color:#e9edef;box-shadow:0 1px 1px #0002;overflow-wrap:anywhere}\n.dm-bubble.mine{align-self:flex-end;border-color:#075e50;border-radius:10px 10px 3px 10px;background:#075e54}\n.dm-sender-avatar{width:19px;height:19px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:#3c6265;color:#e7f5f2;font-size:9px;font-weight:700}.dm-sender-avatar img{width:100%;height:100%;object-fit:cover}.dm-bubble-sender{display:flex;align-items:center;gap:6px;margin:0 0 5px;color:#a8d8cc;font-size:10px;font-weight:700;line-height:1.2}.dm-bubble.mine .dm-bubble-sender{justify-content:flex-end;color:#c7e9df}.dm-bubble-meta span{font-size:10px;letter-spacing:-2px;color:#c5e9df}.dm-bubble-text{font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-bubble-meta{display:flex;justify-content:flex-end;align-items:center;gap:5px;margin-top:4px;color:#b7c9c8;font-size:9px;line-height:1}\n.dm-bubble.mine .dm-bubble-meta{color:#b8d6cf}\n.dm-empty{align-self:center;max-width:340px;margin:auto;padding:20px 22px;border:1px solid #2b3d43;border-radius:14px;background:#17252a;color:#b5c5c9;text-align:center;font-size:12px;line-height:1.7}\n.dm-compose{flex:none;display:flex;align-items:center;gap:10px;padding:12px 16px;background:#202c33;border-top:1px solid #2a3942}\n.dm-compose-field{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0 14px;border:1px solid #34464e;border-radius:22px;background:#111b21;color:#91a4ac}\n.dm-compose-field input{width:100%;min-width:0;height:42px;border:0;outline:0;background:transparent;color:#edf3f4;font:400 13px Inter,sans-serif}\n.dm-compose-field input::placeholder{color:#899ba3}\n.dm-send{width:42px;height:42px;flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:#087e68;color:white;font-size:17px;cursor:pointer;transition:filter .15s,transform .15s}\n.dm-send:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}\n.dm-send:disabled{opacity:.4;cursor:not-allowed}\n.dm-no-friends{padding:30px 18px;text-align:center;color:#91a2a8;font-size:12px;line-height:1.7}\n@media(max-width:800px){\n  .dm-page{display:flex;flex-direction:column;min-height:calc(100dvh - 185px)}\n  .dm-shell{display:flex;flex:1;flex-direction:column;height:auto;min-height:58dvh;max-height:none;border-radius:16px}\n  .dm-sidebar{display:flex;flex:1;min-height:58dvh;border-right:0;border-bottom:0}\n  .dm-sidebar-head{padding:16px 15px 10px}\n  .dm-sidebar-head h2{font-size:18px}\n  .dm-search-wrap{height:42px;margin:0 12px 9px}\n  .dm-search-wrap input{font-size:15px}\n  .dm-friend-list{display:flex;flex:1;flex-direction:column;gap:2px;overflow-x:hidden;overflow-y:auto;padding:4px 9px 12px}\n  .dm-friend{width:100%;min-width:0;max-width:none;flex:none;margin:0;padding:12px 10px;border:0;border-bottom:1px solid #25333b;border-radius:10px;background:transparent}\n  .dm-friend.active{border-color:#25333b;background:#1d302e}\n  .dm-friend-avatar{width:46px;height:46px}\n  .dm-friend-info strong{font-size:13px}\n  .dm-friend-info small{font-size:10px}\n  .dm-window{display:none;min-height:0}\n  .dm-shell:not(.is-chat-open) .dm-window{display:none}\n  .dm-shell.is-chat-open .dm-sidebar{display:none}\n  .dm-shell.is-chat-open .dm-window{display:flex;flex:1;height:min(70dvh,760px);min-height:62dvh}\n  .dm-header{height:66px;padding:9px 11px}\n  .dm-stream{flex:1;min-height:0;max-height:none;padding:15px 12px}\n  .dm-bubble{max-width:88%}\n  .dm-compose{padding:9px 10px}\n  .dm-back{display:grid;width:38px;height:38px;flex:none;place-items:center;border:0;border-radius:50%;background:#31434a;color:#f2f7f8;font-size:21px;cursor:pointer}\n  .dm-header-person{gap:9px}\n}\n@media(min-width:801px){\n  .dm-back{display:none}\n  .dm-shell:not(.is-chat-open) .dm-window{display:flex}\n}\n@media(max-width:560px){\n  .dm-intro{margin-bottom:12px}\n  .dm-shell{border-radius:14px}\n  .dm-sidebar-head{padding:11px 12px 8px}\n  .dm-count{height:24px;min-width:24px}\n  .dm-friend{min-width:158px;gap:8px;padding:8px}\n  .dm-friend-info strong{font-size:11px}\n  .dm-friend-info small{font-size:9px}\n  .dm-header{gap:9px}\n  .dm-header-avatar{width:38px;height:38px}\n  .dm-header-info strong{font-size:12px}\n  .dm-stream{min-height:48vh;max-height:55vh;padding:13px 9px}\n  .dm-bubble{max-width:91%;padding:8px 10px 6px}\n  .dm-bubble-text{font-size:12px}\n  .dm-compose{gap:8px;padding:8px}\n  .dm-compose-field input{height:40px;font-size:12px}\n  .dm-send{width:40px;height:40px}\n}\n\n/* Live friend presence and in-app room invitations */\n.invite-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;margin-left:3px;border-radius:20px;background:#f06487;color:#fff;font-size:10px;font-weight:800}\n.developer-credit{display:flex;align-items:center;justify-content:center;gap:5px 12px;flex-wrap:wrap;padding:13px 8px 20px;color:var(--muted);font-size:10px;text-align:center;line-height:1.5}\n.developer-credit strong{color:#d8d0ff}\n.developer-credit a{color:#bba8ff;text-decoration:none;font-weight:700}\n.developer-credit a:hover{text-decoration:underline}\n.invite-overlay{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-card{width:min(540px,100%);max-height:min(82vh,760px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #34415e;border-radius:20px;background:linear-gradient(155deg,#171f36,#101625 65%);box-shadow:0 28px 90px #0009}\n.invite-card-head{padding:20px 20px 15px;border-bottom:1px solid #2d3853}\n.invite-card-head .eyebrow{color:#b9a4ff}\n.invite-card-head h2{margin:5px 0;font:700 22px \"Space Grotesk\"}\n.invite-card-head p{margin:0;color:var(--muted);font-size:12px;line-height:1.6}\n.invite-card-tools{padding:12px 16px 8px}\n.invite-card-tools input{width:100%;height:42px}\n.invite-online-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 18px 9px;color:var(--muted);font-size:11px}\n.invite-friend-list{flex:1;min-height:100px;overflow:auto;padding:0 12px 12px}\n.invite-friend{display:flex;align-items:center;gap:11px;padding:10px;border:1px solid transparent;border-radius:13px}\n.invite-friend+.invite-friend{margin-top:4px}\n.invite-friend:hover{background:#202b45}\n.invite-avatar{width:40px;height:40px;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:linear-gradient(145deg,#8067d9,#3985c4);font-weight:800;color:white}\n.invite-avatar img{width:100%;height:100%;object-fit:cover}\n.invite-friend-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.invite-friend-info strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.invite-friend-info small{font-size:10px;color:var(--muted)}\n.invite-online-dot{width:7px;height:7px;display:inline-block;margin-right:5px;border-radius:50%;background:#5d6a80}\n.invite-online-dot.online{background:#47d49a;box-shadow:0 0 0 3px #47d49a20}\n.invite-action{min-width:102px;justify-content:center}\n.invite-action.sent{border-color:#3d816c;color:#8be0ba;background:#17352f}\n.invite-action.accepted{border-color:#3d816c;color:#8be0ba}\n.invite-action:disabled{opacity:.55;cursor:not-allowed}\n.invite-card-foot{padding:12px 16px;border-top:1px solid #2d3853;display:flex;justify-content:space-between;align-items:center;gap:10px}\n.invite-inbox-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:#050711c9;backdrop-filter:blur(8px)}\n.invite-inbox-card{width:min(430px,100%);border:1px solid #4e4779;border-radius:20px;padding:22px;background:linear-gradient(145deg,#211d3f,#11182a 74%);box-shadow:0 28px 90px #000a}\n.invite-inbox-icon{width:58px;height:58px;display:grid;place-items:center;margin-bottom:13px;border-radius:18px;background:#40336f;color:#d6caff;font-size:26px}\n.invite-inbox-card h2{margin:0 0 5px;font:700 21px \"Space Grotesk\"}\n.invite-inbox-card p{color:#b8c0d5;font-size:12px;line-height:1.7}\n.invite-inbox-detail{display:flex;flex-direction:column;gap:5px;margin:14px 0;padding:13px;border:1px solid #3a3a5c;border-radius:13px;background:#141a2c}\n.invite-inbox-detail strong{font-size:13px}\n.invite-inbox-detail small{font-size:11px;color:var(--muted)}\n.invite-inbox-actions{display:flex;gap:9px;margin-top:16px}\n.invite-inbox-actions button{flex:1;justify-content:center;min-height:43px}\n.invite-accept{background:linear-gradient(120deg,#28ae7b,#278c82);border:0;color:#fff}\n.invite-decline{background:#2a3045;border:1px solid #424d66;color:#e1e5f3}\n.invite-note{margin-top:10px;color:#8994ad;font-size:10px;text-align:center}\n@media(max-width:560px){\n  .developer-credit{font-size:9px;gap:4px 9px}\n  .invite-card{border-radius:16px;max-height:88vh}\n  .invite-card-head{padding:16px 16px 12px}\n  .invite-card-head h2{font-size:19px}\n  .invite-friend-list{padding:0 9px 10px}\n  .invite-friend{gap:8px;padding:9px 7px}\n  .invite-action{min-width:88px;padding:8px 9px;font-size:10px}\n  .invite-inbox-card{padding:18px}\n}\n\n/* First-class developer information */\n.about-page{max-width:840px;margin:0 auto;padding:clamp(8px,3vw,28px) 0 32px}\n.about-card{position:relative;overflow:hidden;margin-top:18px;padding:clamp(22px,5vw,48px);border:1px solid #4d4b82;border-radius:25px;background:radial-gradient(ellipse at 90% 0%,#5940a850,transparent 45%),linear-gradient(145deg,#171d35,#101827);box-shadow:0 20px 60px #0003}\n.about-mark{width:76px;height:76px;display:grid;place-items:center;margin-bottom:23px;border:1px solid #aa9aff66;border-radius:24px;background:linear-gradient(145deg,#9b7aff,#427fdb);color:white;font:700 34px \"Space Grotesk\";box-shadow:0 12px 35px #6f5bd744}\n.about-card h1{margin:7px 0 10px;font:700 clamp(34px,7vw,50px) \"Space Grotesk\";letter-spacing:-.05em}\n.about-lead{max-width:610px;margin:0;color:#dce2f4;font:600 clamp(16px,2vw,19px)/1.6 \"DM Sans\",sans-serif}\n.about-divider{width:64px;height:3px;margin:24px 0;border-radius:9px;background:linear-gradient(90deg,#9b7aff,#50b5d5)}\n.about-copy{max-width:650px;color:#aab5cb;font-size:14px;line-height:1.9}\n.about-youtube{margin-top:10px;text-decoration:none}\n.about-channel{margin-top:11px;color:#8795b4;font-size:11px}\n.about-footnote{margin:14px 4px 0;color:var(--muted);font-size:11px;line-height:1.7;text-align:center}\n\n/* Sender identity, sticker pack and conversation previews */\n.dm-bubble-sender{margin:0 0 4px;color:#9fd8c7;font-size:10px;font-weight:750;letter-spacing:.01em}\n.dm-bubble.mine .dm-bubble-sender{color:#b8eadb;text-align:right}\n.dm-bubble-text{white-space:pre-wrap}\n.dm-sticker-message{display:flex;align-items:center;flex-direction:column;gap:2px;padding:2px 5px 1px}\n.dm-sticker-message span{font-size:clamp(44px,7vw,68px);line-height:1.13;filter:drop-shadow(0 5px 7px #0004)}\n.dm-sticker-message small{color:#bcd7d1;font-size:10px;font-weight:650}\n.dm-bubble.is-sticker{min-width:110px;background:transparent;border-color:transparent;box-shadow:none;padding:3px 6px}\n.dm-bubble.mine.is-sticker{background:transparent;border-color:transparent}\n.dm-bubble.is-sticker .dm-bubble-meta{color:#9bb0b2}\n.dm-friend-tag{color:#8ea1aa!important}\n.dm-friend-info .dm-preview{max-width:100%;color:#bdcbd0;font-size:10px}\n\n.dm-unread-count{min-width:19px;height:19px;display:inline-grid;place-items:center;padding:0 5px;border-radius:50px;background:#19a878;color:#fff;font-size:10px;font-weight:800;line-height:1}\n.dm-read-tick{font-size:11px;letter-spacing:-2px;color:#9ad8cd}\n.dm-bubble.mine .dm-read-tick{color:#bcece0}\n.dm-friend-side{display:flex;align-self:stretch;flex:none;flex-direction:column;align-items:flex-end;justify-content:space-between;padding:3px 0}\n.dm-friend-side time{color:#7f969d;font-size:9px;white-space:nowrap}\n.dm-sticker-toggle{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid #40545d;border-radius:50%;background:#26353c;color:#d5e9e4;font-size:22px;cursor:pointer}\n.dm-sticker-toggle[aria-expanded=\"true\"]{border-color:#50b895;background:#183d34;color:#a8f2d5}\n.dm-sticker-panel{flex:none;max-height:270px;overflow:auto;padding:11px 13px 13px;border-top:1px solid #33464d;background:#16252b}\n.dm-sticker-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 9px}\n.dm-sticker-heading strong{color:#e6f1ef;font-size:12px}\n.dm-sticker-heading small{color:#8fa7a9;font-size:10px}\n.dm-sticker-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}\n.dm-sticker-option{min-width:0;min-height:74px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:7px 3px;border:1px solid #34474e;border-radius:12px;background:#202f35;color:#e7f2f0;cursor:pointer;transition:transform .14s,border-color .14s,background .14s}\n.dm-sticker-option:hover{transform:translateY(-2px);border-color:#56b89a;background:#28433e}\n.dm-sticker-option:disabled{opacity:.45;cursor:wait}\n.dm-sticker-option span{font-size:29px;line-height:1.1}\n.dm-sticker-option small{font-size:9px;color:#b6c7c8;white-space:nowrap}\n.dm-compose{gap:8px}\n.dm-header-actions{display:flex;align-items:center;gap:6px}\n.dm-search-panel{flex:none;padding:10px 13px;border-bottom:1px solid #2a3942;background:#16242a}\n.dm-search-form{display:flex;align-items:center;gap:7px}\n.dm-search-form input{flex:1;min-width:0;height:39px;padding:0 12px;border:1px solid #405159;border-radius:10px;background:#0c171c;color:#eef5f4;font-size:12px;outline:none}\n.dm-search-form input:focus{border-color:#65b99c;box-shadow:0 0 0 3px #65b99c22}\n.dm-search-form .btn{min-height:39px;padding:8px 11px}\n.dm-search-results{display:grid;gap:5px;max-height:190px;overflow:auto;margin-top:8px}\n.dm-search-result{display:flex;flex-direction:column;gap:4px;width:100%;padding:9px 11px;border:1px solid #30434a;border-radius:10px;background:#1c2d33;color:#e8f1f1;text-align:left}\n.dm-search-result:hover{border-color:#5baf92;background:#223b38}\n.dm-search-result strong{font-size:10px;color:#a9d8c8}\n.dm-search-result small{font-size:11px;color:#d7e1e1;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}\n.dm-search-empty{padding:8px 3px;color:#91a5aa;font-size:11px}\n.dm-search-hit{outline:2px solid #e6c86b;outline-offset:3px;box-shadow:0 0 0 6px #e6c86b20}\n.dm-reactions{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px}\n.dm-reaction,.dm-reaction-add{min-width:30px;min-height:27px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:3px 7px;border:1px solid #3a5057;border-radius:20px;background:#17272d;color:#e7f2ef;font-size:12px}\n.dm-reaction small{font-size:10px;color:#b9ccca}\n.dm-reaction.mine{border-color:#4caa8b;background:#194438;color:#b8f0da}\n.dm-reaction-add{min-width:27px;color:#a6bebc;background:#1a292e}\n.dm-reaction-picker{display:inline-flex;flex-wrap:wrap;gap:4px;padding:3px 5px;border:1px solid #344a50;border-radius:18px;background:#152329}\n.dm-reaction-picker button{width:29px;height:27px;min-height:27px;padding:0;border:0;border-radius:14px;background:transparent;color:#f2f6f5;font-size:15px}\n.dm-reaction-picker button:hover{background:#34534c}\n.dm-reaction:disabled,.dm-reaction-add:disabled,.dm-reaction-picker button:disabled{opacity:.45}\n@media(max-width:800px){\n  .dm-search-panel{padding:8px}\n  .dm-search-form{gap:5px}\n  .dm-search-form .btn{padding:7px 9px;font-size:11px}\n  .dm-search-results{max-height:160px}\n  .dm-reaction-picker{max-width:100%}\n}\n@media(max-width:800px){\n  .dm-sticker-panel{max-height:220px;padding:9px}\n  .dm-sticker-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n  .dm-sticker-option{min-height:66px}\n}\n@media(max-width:560px){\n  .dm-bubble-sender{font-size:10px}\n  .dm-sticker-message span{font-size:56px}\n  .dm-sticker-toggle{width:38px;height:38px}\n}\n\n:root{color-scheme:light;--bg:#f6f0e6;--panel:#fffaf2;--panel2:#f0e7d9;--line:#ded3c2;--text:#20362f;--muted:#718077;--purple:#1d493b;--blue:#447767;--green:#39865c;--red:#c95e42;--chat-self-bg:#f2c6b1;--chat-other-bg:#fffaf2;--chat-self-text:#503127;--chat-other-text:#263c34;--chat-bubble-border:#dfaa92}\nhtml,body{background:var(--bg);color:var(--text);font-family:\"DM Sans\",Arial,sans-serif}body{background:var(--bg)}\n.layout{grid-template-columns:258px minmax(0,1fr);background:var(--bg)}\n.sidebar{background:#173f34;color:#f8f4eb;border-right:0;padding:26px 17px;gap:25px;box-shadow:4px 0 22px #203b2c0d}\n.sidebar .brand{color:#fffaf2;font:700 20px \"Space Grotesk\",sans-serif}.sidebar .logo{background:#e7a078;color:#173f34;box-shadow:none;border-radius:10px}\n.side-label{color:#a8beb2;letter-spacing:.12em}.nav button,.friend-link{color:#dbe7dc;border-radius:11px;padding:13px 14px}\n.nav button.active,.nav button:hover,.friend-link:hover{background:#ffffff24;color:#fff}.nav button.active{box-shadow:inset 3px 0 #e8a17c}\n.side-user{background:#ffffff13;border:1px solid #ffffff26;color:#fff}.side-user small{color:#c6d5cb}\n.main{background:var(--bg);padding:26px clamp(16px,3vw,42px) 46px}.topbar{margin-bottom:25px}.topbar .eyebrow{color:#7c8d7f}.topbar .muted{color:#758278!important}\n.search,.field input,.field textarea,.field select{background:#fffdf8;border:1px solid #d6cbbb;color:#233b32;box-shadow:none}\n.search:focus,.field input:focus,.field textarea:focus,.field select:focus{border-color:#4e7b62;box-shadow:0 0 0 3px #4e7b621a}\n.field label{color:#52675b}.btn{background:#fffaf2;border:1px solid #d8cdbb;color:#274236;border-radius:10px;box-shadow:none}\n.btn:hover{border-color:#9b8e77;background:#fff}.btn.primary{background:#c85d42;border:1px solid #c85d42;color:#fffaf3;box-shadow:0 5px 13px #9e49321f}\n.btn.primary:hover{background:#b64e36;border-color:#b64e36}.btn.ghost{background:transparent;color:inherit}\n.btn.danger{background:#fff1e9;border-color:#e2b8a7;color:#a64530}\n.eyebrow{color:#738b78}.panel,.stat,.profile-stat,.person-card,.card{background:#fffaf2;border-color:var(--line);color:var(--text);box-shadow:0 4px 17px #55452e07}\n.panel h3,.section-head h2{color:#234638}.empty{border-color:#d8cdbb;color:#7a887d}.pill{background:#edf4eb;border-color:#d0dfd0;color:#3f7456}\n.presence{background:#9aa59d;margin-left:auto}.presence.online{background:#36a46b}.presence.away{background:#d6a04f}.presence.offline{background:#9aa59d}\n.person-card{display:flex;width:100%;text-align:left;gap:11px;cursor:pointer}.person-card-meta{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}.person-card-meta b{font-size:13px;color:#263c32}.person-card-meta small{color:#78847c;font-size:11px}.person-card .mini{background:#6e927b;color:white}\n.auth-overlay{background:#e9e1d3d9;backdrop-filter:blur(9px)}.auth-card{background:#fffaf2;border:1px solid #ded2bf;color:#263b32;box-shadow:0 25px 80px #5e4d3420}\n.auth-card .brand{color:#1e4939}.auth-card .logo{background:#1e4939;color:#fff}.auth-card h1{color:#214434}.auth-card>p,.note{color:#728076}.auth-card .eyebrow{color:#8b7a5b}\n.tabs{background:#eee6d8}.tabs button{color:#748077}.tabs button.active{background:#244b3b;color:white}\n.field input,.field textarea,.field select{border-radius:10px}.toast{background:#1c4939;border-color:#1c4939;color:#fff}\n.cover{background-color:#e7b68b;border-color:#d5c8b5}.profile{background:#fffaf2;border-color:#d8cdbb;color:#263b32}\n.profile-top .ident h1{color:#1c4939}.avatar-xl{border-color:#fffaf2}.bio,.muted{color:#708077}\n.profile-stat{background:#f7f1e6}.profile-stat strong{color:#244838}.profile-lower .panel{background:#fffaf2}.profile-lower .panel h3{color:#244838}\n.profile-lower b[style*=\"color:white\"]{color:#244838!important}\n.dashboard-page{max-width:1360px;margin:0 auto}.dashboard-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin:5px 0 21px}\n.dashboard-heading h1{margin:6px 0 5px;font:700 clamp(27px,3.2vw,39px) Georgia,serif;letter-spacing:-.035em;color:#1b4637}\n.dashboard-heading p{margin:0;color:#718077;font-size:13px;line-height:1.6}.dashboard-heading .eyebrow{color:#9a7951}\n.dashboard-hero{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:205px;overflow:hidden;border:1px solid #e6d6bd;border-radius:17px;background:#f0dfc3;padding:27px 34px;margin-bottom:14px}\n.dashboard-hero-copy{position:relative;z-index:1;max-width:660px}.dashboard-hero-copy .eyebrow{color:#a36345}\n.dashboard-hero h2{font:700 clamp(27px,3.5vw,42px) Georgia,serif;letter-spacing:-.035em;color:#1c4938;margin:9px 0}\n.dashboard-hero p{max-width:540px;color:#5c7065;font-size:14px;line-height:1.6;margin:0 0 18px}\n.dashboard-illustration{position:absolute;right:32px;top:0;width:270px;height:100%;pointer-events:none}\n.illustration-sun{position:absolute;width:170px;height:170px;border-radius:50%;background:#e6ad58;right:55px;top:12px}\n.illustration-screen{position:absolute;right:45px;bottom:22px;width:135px;height:83px;border:9px solid #1f4a3c;border-bottom-width:16px;border-radius:12px;background:#8db0a3;color:#f9f4e7;display:grid;place-items:center;font-size:33px;box-shadow:0 9px 0 #b86b4f}\n.illustration-popcorn{position:absolute;right:192px;bottom:25px;font-size:43px;filter:drop-shadow(0 5px 1px #75533422)}\n.illustration-leaf{position:absolute;right:6px;top:16px;color:#4f8563;font-size:44px}\n.dashboard-join{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 18px;margin-bottom:24px;background:#fffaf2;border:1px solid #ddd2c2;border-radius:13px}\n.dashboard-join>div:first-child strong,.dashboard-join>div:first-child small{display:block}.dashboard-join>div:first-child strong{font-size:13px;color:#254636}\n.dashboard-join>div:first-child small{font-size:11px;color:#839087;margin-top:3px}.dashboard-join-form{display:flex;gap:8px;width:min(100%,410px)}.dashboard-join-form input{min-width:0}\n.dashboard-columns{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:19px;align-items:start}.dashboard-main,.dashboard-rail{min-width:0}\n.dashboard-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:24px}\n.dashboard-stat{padding:13px 15px;background:#fffaf2;border:1px solid #e0d5c6;border-radius:12px}.dashboard-stat small{display:block;color:#7d8a80;font-size:11px}\n.dashboard-stat strong{display:block;margin-top:5px;font:700 23px \"Space Grotesk\";color:#1f4939}\n.dashboard-section{margin:0 0 25px}.dashboard-section-head,.dashboard-panel-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.dashboard-section-head .eyebrow{font-size:9px;color:#a47c4d}.dashboard-section-head h2{margin:3px 0 0;color:#214636;font:700 23px Georgia,serif}\n.text-link{border:0;background:transparent;color:#456d57;padding:8px 0;font-size:12px;font-weight:700}\n.dashboard-room-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.dashboard-room-grid .card{border:1px solid #ded2bf;background:#fffaf2;border-radius:13px}\n.dashboard-room-grid .thumb{height:124px;background:#d6e0d4}.dashboard-room-grid .thumb img{object-fit:cover}.dashboard-room-grid .thumb b{background:#1d4939;color:#fff;border:0}\n.dashboard-room-grid .card-info{padding:12px}.dashboard-room-grid .card-info strong{color:#243e33;font-size:13px}.dashboard-room-grid .meta-row{color:#7b867d}\n.dashboard-history{padding:10px 15px;background:#fffaf2}.dashboard-history>div{border-bottom:1px solid #eee5d8!important}.dashboard-history>div:last-child{border-bottom:0!important}.dashboard-history strong{color:#2b4438;font-size:12px}\n.dashboard-rail{display:grid;gap:13px}.dashboard-panel{background:#fffaf2;border:1px solid #ddd2c2;border-radius:14px;padding:15px}\n.dashboard-panel-head{margin-bottom:11px}.dashboard-panel-head h3{font:700 17px Georgia,serif;color:#214636;margin:0}\n.count-chip{display:grid;place-items:center;min-width:25px;height:25px;border-radius:30px;background:#e6efe5;color:#3e7955;font-size:11px;font-weight:700}\n.panel-icon{color:#c56849}.dashboard-friend-list,.dashboard-activity-list{display:grid;gap:3px}\n.dashboard-friend{border:0;border-bottom:1px solid #eee7dc;background:transparent;display:flex;align-items:center;gap:9px;padding:9px 0;text-align:left;color:#2c4337;cursor:pointer}\n.dashboard-friend:last-child{border-bottom:0}.dashboard-avatar{width:34px;height:34px;border-radius:50%;overflow:hidden;flex:none;display:grid;place-items:center;background:#759981;color:#fff;font-weight:700;font-size:12px}\n.dashboard-avatar img{width:100%;height:100%;object-fit:cover}.dashboard-friend-meta{min-width:0;flex:1}\n.dashboard-friend-meta strong,.dashboard-friend-meta small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dashboard-friend-meta strong{font-size:12px}.dashboard-friend-meta small{color:#859087;font-size:10px;margin-top:2px}.dashboard-friend .presence{width:8px;height:8px}\n.dashboard-panel-link{margin-top:9px;width:100%;padding:8px 0;border:0;border-top:1px solid #eee7dc;background:transparent;color:#54745e;text-align:left;font-size:11px;font-weight:700}\n.dashboard-activity{display:flex;gap:9px;align-items:flex-start;padding:9px 0;border:0;border-bottom:1px solid #eee7dc;background:transparent;text-align:left;cursor:pointer}\n.dashboard-activity:last-child{border-bottom:0}.dashboard-activity>span:last-child{min-width:0}\n.dashboard-activity strong,.dashboard-activity small,.dashboard-activity time{display:block}.dashboard-activity strong{color:#30483a;font-size:11px}\n.dashboard-activity small{color:#758278;font-size:10px;line-height:1.45;margin-top:3px}.dashboard-activity time{color:#9a9f96;font-size:9px;margin-top:4px}\n.activity-dot{width:8px;height:8px;border-radius:50%;flex:none;background:#c3b8a3;margin-top:4px}.activity-dot.live{background:#ce684b;box-shadow:0 0 0 3px #ce684b20}\n.dashboard-note{display:flex;gap:10px;background:#e5ecdf;border:1px solid #d0ddce;border-radius:13px;padding:14px;color:#355c45}\n.dashboard-note>span{font-size:21px}.dashboard-note strong{font:700 14px Georgia,serif}.dashboard-note p{font-size:11px;line-height:1.5;color:#718276;margin:5px 0 0}\n.empty.compact{padding:15px 8px;border:0;font-size:11px}\n.developer-page{max-width:1160px;margin:0 auto;color:#263b32}.developer-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 0 26px}\n.developer-heading .eyebrow{color:#9a7951}.developer-heading h1{font:700 clamp(30px,4vw,47px) Georgia,serif;letter-spacing:-.035em;color:#1d4939;max-width:720px;margin:7px 0}\n.developer-heading p{max-width:720px;color:#718077;font-size:14px;line-height:1.7;margin:0}\n.developer-monogram{width:130px;height:130px;flex:none;border-radius:50%;display:grid;place-items:center;position:relative;background:#244b3b;color:#fff4e4;font:700 52px Georgia,serif}\n.developer-monogram span{position:absolute;right:3px;bottom:4px;color:#e7a36f;font-size:30px}\n.developer-profile-card,.developer-card{background:#fffaf2;border:1px solid #ddd2c2;border-radius:15px;padding:21px;margin-bottom:14px}\n.developer-profile-top{display:flex;align-items:center;gap:15px}.developer-profile-top>div:nth-child(2){flex:1;min-width:0}\n.developer-avatar{width:58px;height:58px;border-radius:15px;display:grid;place-items:center;background:#214b3b;color:#fff;font:700 26px Georgia,serif}\n.developer-profile-top .eyebrow{color:#a17a4c}.developer-profile-top h2{font:700 24px Georgia,serif;color:#214636;margin:4px 0}\n.developer-profile-top p{color:#78867c;font-size:12px;margin:0}.developer-channel{border-top:1px solid #eee4d5;margin-top:15px;padding-top:12px;color:#819087;font-size:11px}\n.developer-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.developer-card .eyebrow{color:#9b7c50}\n.developer-card h2{font:700 23px Georgia,serif;color:#214636;margin:7px 0 12px}.developer-card p{color:#6d7c72;font-size:12px;line-height:1.75}\n.developer-card-icon{font-size:25px;color:#c7684b}.developer-principles,.developer-roadmap{list-style:none;margin:0;padding:0;display:grid;gap:12px}\n.developer-principles li{display:grid;gap:3px;border-bottom:1px solid #eee5d8;padding-bottom:10px}\n.developer-principles b,.developer-roadmap b{font-size:12px;color:#2b4437}.developer-principles span,.developer-roadmap small{color:#7a877e;font-size:11px;line-height:1.5}\n.developer-feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.developer-feature-grid article{padding:13px;border:1px solid #ece2d4;border-radius:11px;background:#fffdf8}\n.developer-feature-grid b{font-size:12px;color:#2d4b3b}.developer-feature-grid p{margin:6px 0 0;font-size:11px}\n.developer-roadmap li{display:grid;gap:4px;padding:10px 0;border-bottom:1px solid #eee5d8}\n.roadmap-status{width:max-content;padding:4px 7px;border-radius:20px;background:#f4ebdb;color:#956c39;font-size:9px;font-weight:700}\n.roadmap-status.progress{background:#e5efe4;color:#477354}.developer-thanks{background:#e9efe3}\n.developer-footer{display:grid;gap:5px;padding:18px 0 3px;color:#758278}.developer-footer strong{font:700 14px \"Space Grotesk\";color:#274a3a;letter-spacing:.08em}\n.developer-footer span{font-size:12px}.developer-footer small{font-size:10px}\n@media(max-width:1200px){.dashboard-columns{grid-template-columns:minmax(0,1fr) 280px}}\n@media(max-width:850px){.layout{grid-template-columns:minmax(0,1fr)}.sidebar{background:#173f34}.main{padding:18px 14px 35px}.dashboard-columns{grid-template-columns:1fr}.dashboard-rail{grid-template-columns:repeat(2,minmax(0,1fr))}.dashboard-note{grid-column:1/-1}.developer-grid{grid-template-columns:1fr}.developer-feature-grid{grid-template-columns:repeat(2,1fr)}}\n@media(max-width:600px){\n  .dashboard-heading{align-items:flex-start;flex-direction:column}.dashboard-heading .btn{width:100%;justify-content:center}\n  .dashboard-hero{min-height:225px;padding:21px 18px;align-items:flex-start}.dashboard-hero-copy{max-width:100%}\n  .dashboard-hero h2{font-size:29px;max-width:270px}.dashboard-hero p{font-size:12px;max-width:270px}\n  .dashboard-illustration{right:-57px;opacity:.52;width:200px}.dashboard-join{align-items:flex-start;flex-direction:column}\n  .dashboard-join-form{width:100%}.dashboard-stats{gap:6px}.dashboard-stat{padding:10px}.dashboard-stat strong{font-size:18px}.dashboard-stat small{font-size:9px}\n  .dashboard-room-grid{grid-template-columns:1fr}.dashboard-room-grid .thumb{height:150px}.dashboard-rail{grid-template-columns:1fr}\n  .developer-heading{align-items:flex-start}.developer-monogram{width:75px;height:75px;font-size:31px}\n  .developer-profile-top{align-items:flex-start;flex-wrap:wrap}.developer-profile-top .btn{width:100%;justify-content:center}\n  .developer-feature-grid{grid-template-columns:1fr}\n}\n\n.modal-close{position:absolute;right:20px;top:15px;border:0;background:transparent;color:#62756b;font-size:25px}\n.chat-theme-modal{position:relative;max-width:490px}.chat-theme-modal h2{color:#214636;font:700 26px Georgia,serif;margin:9px 0}\n.chat-theme-modal>p{color:#7a887e;font-size:12px;line-height:1.6;margin-bottom:16px}\n.chat-theme-options{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin:17px 0}\n.chat-theme-option{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;text-align:left;padding:12px;border:1px solid #ded3c3;border-radius:11px;background:#fffdf8;color:#344b3c}\n.chat-theme-option.selected{border:2px solid #4c7b5b;padding:11px;box-shadow:0 0 0 3px #4c7b5b13}\n.theme-preview{grid-column:1/-1;height:34px;display:flex;justify-content:flex-end;align-items:center;gap:5px}\n.theme-preview i{width:46%;height:25px;border:1px solid #d7ccbb;border-radius:8px}.chat-theme-option strong{font-size:12px}\n.room-prompt-list{display:grid;gap:7px;margin:16px 0}\n.room-prompt-list button{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:12px;border:1px solid #ded3c3;border-radius:10px;background:#fffdf8;color:#344b3c;text-align:left;font-size:12px}\n.room-prompt-list button:hover{border-color:#6d9575;background:#f4f7ef}\n.dm-header-actions{display:flex;gap:5px;flex-wrap:wrap}.dm-header-actions .btn{font-size:10px;padding:7px 9px}\n.dm-bubble{background:var(--chat-other-bg);border:1px solid var(--chat-bubble-border);color:var(--chat-other-text)}\n.dm-bubble.mine{background:var(--chat-self-bg);color:var(--chat-self-text);border-color:var(--chat-bubble-border)}\n.dm-bubble-text{color:inherit}\n@media(max-width:600px){.chat-theme-options{grid-template-columns:1fr 1fr}}\n\n.room-chat{background:#fffaf2;border-color:#d9cebd}\n.room-chat-header{display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap}\n.room-chat-tools{display:flex;gap:5px;flex-wrap:wrap}\n.room-chat-tools .btn{font-size:10px;padding:7px 9px;min-height:32px}\n.room-chat .stream{background:#f9f4eb}\n.msg-body{background:var(--chat-other-bg);border:1px solid var(--chat-bubble-border);border-radius:12px 12px 12px 4px;color:var(--chat-other-text)}\n.msg.own .msg-body{background:var(--chat-self-bg);color:var(--chat-self-text);border-radius:12px 12px 4px 12px}\n.msg-body p{color:inherit}.msg-meta b{color:#355443}.msg.own .msg-meta b{color:var(--chat-self-text)}\n.room-sticker-panel{padding:9px 11px;border-top:1px solid #e6ddcf;background:#fffaf2}\n.room-sticker-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}\n.room-sticker-option{border:1px solid #e4dacb;border-radius:9px;padding:7px 3px;background:#fffdf8;color:#304839;display:grid;justify-items:center;gap:3px}\n.room-sticker-option span{font-size:24px}.room-sticker-option small{font-size:9px}\n.room-sticker-render{display:grid;justify-items:center;padding:4px 2px;gap:2px}\n.room-sticker-render strong{font-size:37px;line-height:1.25}.room-sticker-render small{font-size:10px;color:inherit}\n.room-sticker-toggle{padding:7px 10px!important;min-width:39px;justify-content:center}\n@media(max-width:600px){.room-chat-header{align-items:flex-start}.room-chat-tools{width:100%}.room-chat-tools .btn{flex:1;justify-content:center}.room-sticker-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}\n\n.cover{background:linear-gradient(115deg,#214c3b,#9eb89d 78%)!important}\n.mini,.avatar-xl,.dm-friend-avatar,.dm-header-avatar{background:#6d9078;color:#fff}\n.profile-stat small{color:#829087}\n.profile-history .muted{color:#7a877e}\n.dashboard-stat{min-height:67px}\n\n.dm-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.dm-intro .btn{font-size:11px}\n\n/* Watch Together mobile polish: readable chat, consistent icons and modern type */\n:root{--wt-ink:#203a30;--wt-forest:#214b3b;--wt-sage:#78977e;--wt-paper:#fffaf2;--wt-paper-2:#f4ecdf;--wt-line:#e2d7c7;--wt-terra:#c85d42}\nhtml,body{font-family:\"Manrope\",system-ui,-apple-system,\"Segoe UI\",sans-serif}\nh1,h2,h3,.brand,.section-head h2,.dashboard-heading h1,.dashboard-section-head h2,.developer-heading h1,.developer-card h2,.auth-card h1{font-family:\"Plus Jakarta Sans\",\"Manrope\",system-ui,sans-serif}\nbutton,input,textarea,select{font-family:inherit}\n.dm-shell{border:1px solid #e0d4c3;background:var(--wt-paper);box-shadow:0 14px 40px #4e402514}\n.dm-sidebar{background:#fffaf2;border-right:1px solid #e8decf}\n.dm-sidebar-head{color:#284538}\n.dm-sidebar-head h2{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:17px;letter-spacing:-.025em}\n.dm-search-wrap{border:1px solid #e5dccd;background:#f8f4ec;border-radius:13px}\n.dm-search-wrap input{font-family:inherit;color:#30483b}\n.dm-friend{border-bottom:1px solid #f0e9df}\n.dm-friend.active{background:#edf4ec;border-color:#d8e5d5}\n.dm-friend-info strong{color:#2c493a}\n.dm-friend-info small{font-size:11px}\n.dm-friend-state.online{background:#39a96e}\n.dm-window{background:#f8f3e9}\n.dm-header{height:auto;min-height:72px;display:flex;align-items:center;gap:10px;padding:12px 14px;background:#f1e8da;border-bottom:1px solid #e4d8c8}\n.dm-header-person{flex:1;min-width:0}\n.dm-header-avatar{width:43px;height:43px;overflow:hidden;border:2px solid #fffaf2;border-radius:50%;box-shadow:0 2px 8px #304a3514}\n.dm-header-info strong{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:14px;line-height:1.25;color:#244437}\n.dm-header-info small{font-size:11px;line-height:1.35;color:#7b887e;overflow-wrap:anywhere}\n.dm-header-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex:none;min-width:0}\n.dm-header-actions .btn{display:grid;place-items:center;width:40px;height:40px;min-width:40px;min-height:40px;padding:0;border:1px solid #ded3c2;border-radius:12px;background:#fffaf2;color:#315343;box-shadow:0 2px 5px #51432d0a}\n.dm-header-actions .btn:hover{border-color:#8ba98b;background:#fff}\n.dm-header-actions svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.dm-stream{gap:10px;padding:22px clamp(12px,3vw,34px);background-color:#f4eee4;background-image:radial-gradient(circle at 17% 21%,#d8cbb74a 0 1px,transparent 1.5px),radial-gradient(circle at 82% 73%,#d8cbb740 0 1px,transparent 1.5px),linear-gradient(135deg,#f7f1e8,#f1eadf);background-size:38px 38px,46px 46px,auto}\n.dm-day{border:1px solid #e5dacb;background:#fffaf2;color:#7d877e;font-size:10px;box-shadow:none}\n.dm-bubble{width:fit-content;max-width:min(78%,620px);min-width:96px;padding:10px 13px 7px;border:1px solid #e4d8c8;border-radius:16px 16px 16px 5px;background:#fffdf9;color:#2b4035;box-shadow:0 2px 7px #584b3510;overflow:hidden}\n.dm-bubble.mine{border-color:#e8caa9;border-radius:16px 16px 5px 16px;background:#f7dfbd;color:#503b2d}\n.dm-bubble-sender{display:flex;align-items:center;gap:7px;margin:0 0 7px;color:#557b65;font-size:11px;font-weight:800;line-height:1.25;letter-spacing:0}\n.dm-bubble.mine .dm-bubble-sender{color:#805a43}\n.dm-sender-avatar{width:23px;height:23px;font-size:10px;background:#628c73;color:white}\n.dm-bubble-text{font-size:clamp(14px,1.7vw,15px);font-weight:500;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;color:inherit}\n.dm-bubble-meta{margin-top:7px;color:#8a9189;font-size:10px;line-height:1.2}\n.dm-bubble.mine .dm-bubble-meta{color:#8a6f5c}\n.dm-read-tick{color:#428b75!important;font-size:12px!important;font-weight:800}\n.dm-reactions{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin-top:8px}\n.dm-reaction,.dm-reaction-add{min-width:30px;min-height:29px;padding:3px 8px;border:1px solid #e2d8ca;border-radius:20px;background:#fffaf2;color:#3c5948;font-size:12px}\n.dm-reaction small{font-size:10px;color:#708076}\n.dm-reaction.mine{border-color:#91b49b;background:#eaf4e9;color:#315e43}\n.dm-reaction-add{width:31px;height:29px;min-width:31px;display:inline-grid;place-items:center;padding:0;background:#f5f0e7;color:#66806b;font-size:16px;line-height:1}\n.dm-reaction-picker{display:inline-flex;flex-wrap:wrap;gap:4px;padding:5px;border:1px solid #e2d8ca;border-radius:18px;background:#fffdf8;box-shadow:0 8px 20px #40352216}\n.dm-reaction-picker button{width:32px;height:32px;min-width:32px;min-height:32px;padding:0;border:0;border-radius:50%;background:transparent;color:#314c3d;font-size:16px}\n.dm-reaction-picker button:hover{background:#edf4ec}\n.dm-sticker-panel{max-height:245px;border-top:1px solid #e6dccd;background:#fffaf2}\n.dm-sticker-heading strong{color:#284838;font:700 13px \"Plus Jakarta Sans\",sans-serif}\n.dm-sticker-heading small{color:#879187;font-size:10px}\n.dm-sticker-option{border-color:#e4dacb;background:#fffdf8;color:#304839;border-radius:13px}\n.dm-sticker-option:hover{border-color:#83a58a;background:#eff5ed}\n.dm-sticker-option span{font-size:32px}\n.dm-sticker-option small{font-size:10px;color:#7c887f}\n.dm-compose{gap:9px;padding:11px 13px;background:#f1e8da;border-top:1px solid #e1d6c7}\n.dm-compose-field{gap:8px;padding:0 15px;border:1px solid #ddd2c2;border-radius:24px;background:#fffdf8;color:#6b8373;box-shadow:inset 0 1px 2px #55452e08}\n.dm-compose-field input{height:44px;font:500 14px \"Manrope\",sans-serif;color:#294436}\n.dm-compose-field input::placeholder{color:#9a9f96}\n.dm-sticker-toggle{width:42px;height:42px;min-width:42px;min-height:42px;border:1px solid #d8d1c3;border-radius:50%;background:#fffaf2;color:#476d55;font-size:21px;box-shadow:0 2px 5px #51432d0a}\n.dm-sticker-toggle[aria-expanded=true]{border-color:#81a18a;background:#e8f1e7;color:#315f43}\n.dm-send{width:44px;height:44px;min-width:44px;min-height:44px;border-radius:50%;background:#18886b;color:white;font-size:18px;box-shadow:0 5px 12px #1484632a}\n.dm-send:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px)}\n.dm-empty{background:#fffaf2;border-color:#e3dacd;color:#78867b;line-height:1.7}\n@media(max-width:800px){\n  .dm-shell{height:auto;min-height:0;max-height:none}\n  .dm-shell.is-chat-open .dm-window{height:calc(100dvh - 300px);min-height:420px;max-height:690px}\n  .dm-header{flex-wrap:wrap;gap:8px;padding:10px}\n  .dm-header-person{flex:1 1 160px;min-width:0}\n  .dm-header-actions{width:100%;justify-content:flex-end;gap:7px}\n  .dm-header-actions .btn{width:40px;height:38px;min-width:40px;min-height:38px}\n  .dm-stream{padding:16px 10px;gap:9px}\n  .dm-bubble{max-width:88%;min-width:0;padding:9px 11px 7px}\n  .dm-bubble-text{font-size:14px;line-height:1.52}\n  .dm-bubble-sender{font-size:10px}\n  .dm-sender-avatar{width:22px;height:22px}\n  .dm-compose{gap:7px;padding:9px}\n  .dm-compose-field{padding:0 12px}\n  .dm-compose-field input{height:42px;font-size:14px}\n  .dm-sticker-toggle,.dm-send{width:40px;height:40px;min-width:40px;min-height:40px}\n}\n@media(max-width:560px){\n  .dm-intro{align-items:flex-start}\n  .dm-intro h1{font-size:27px}\n  .dm-intro p{font-size:13px;line-height:1.45}\n  .dm-shell{border-radius:16px}\n  .dm-shell.is-chat-open .dm-window{height:calc(100dvh - 280px);min-height:390px;max-height:620px}\n  .dm-header-info strong{font-size:13px}\n  .dm-header-info small{font-size:10px}\n  .dm-header-actions{justify-content:flex-start}\n  .dm-header-actions .btn{width:38px;height:38px;min-width:38px;min-height:38px}\n  .dm-stream{min-height:0;max-height:none;padding:13px 9px}\n  .dm-bubble{max-width:90%;padding:8px 10px 6px;border-radius:14px 14px 14px 5px}\n  .dm-bubble.mine{border-radius:14px 14px 5px 14px}\n  .dm-bubble-text{font-size:14px;line-height:1.5}\n  .dm-bubble-meta{font-size:10px}\n  .dm-reaction-picker button{width:34px;height:34px;min-width:34px;min-height:34px}\n  .dm-sticker-panel{max-height:210px;padding:9px}\n  .dm-sticker-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}\n  .dm-sticker-option{min-height:66px;padding:6px 3px}\n  .dm-sticker-option span{font-size:30px}\n  .dm-compose{padding:8px;gap:6px}\n  .dm-compose-field input{height:40px;font-size:14px}\n}\n@media(prefers-reduced-motion:reduce){.dm-shell *{scroll-behavior:auto!important;transition:none!important}}\n\n/* Editorial dashboard, synchronized player surfaces and room mini-game */\n.ui-theme-toggle{width:42px;height:42px;min-width:42px;min-height:42px;display:grid;place-items:center;padding:0;border:1px solid #d9cfbf;background:#fffaf2;color:#315343;border-radius:13px}\n.ui-theme-toggle svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.dashboard-heading{position:relative;padding:4px 2px 2px}\n.dashboard-heading h1{font-size:clamp(29px,3.4vw,42px);letter-spacing:-.045em}\n.dashboard-hero{min-height:226px;border-radius:22px;border-color:#e1d0b8;background:radial-gradient(circle at 83% 25%,#f4cd8d 0 10%,transparent 10.5%),linear-gradient(112deg,#f0e0c5 0%,#f7e9d0 48%,#d9e5d6 100%);box-shadow:0 12px 28px #69543812}\n.dashboard-hero:before{content:\"\";position:absolute;inset:0;background:radial-gradient(circle at 75% 92%,#fff7e76b 0 2px,transparent 3px),radial-gradient(circle at 91% 15%,#ffffffa0 0 2px,transparent 3px);background-size:34px 34px,49px 49px;opacity:.8;pointer-events:none}\n.dashboard-hero .eyebrow{display:inline-flex;padding:6px 9px;border:1px solid #d7b88b;border-radius:30px;background:#fff7e7;color:#98613f;font-size:9px}\n.dashboard-hero h2{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:clamp(28px,3.5vw,43px);line-height:1.12;color:#1c4938}\n.dashboard-hero p{font-size:14px;color:#5a6d60}\n.dashboard-illustration{right:22px;width:285px;opacity:.95}\n.illustration-sun{width:185px;height:185px;right:50px;top:15px;background:linear-gradient(145deg,#f5cb76,#e8a760);box-shadow:inset -15px -12px 30px #bd764433}\n.illustration-screen{right:41px;bottom:20px;width:150px;height:94px;border-width:8px 8px 16px;border-color:#234b3b;background:linear-gradient(135deg,#80a994,#b5cbb0);font-size:35px;box-shadow:0 9px 0 #c26a50}\n.illustration-popcorn{right:192px;bottom:25px;font-size:49px}\n.illustration-leaf{right:7px;top:18px;color:#397456;font-size:48px}\n.dashboard-join{border-radius:15px;box-shadow:0 5px 15px #59462b0a}\n.dashboard-columns{gap:20px}\n.dashboard-section-head{align-items:flex-end;margin-bottom:13px}\n.dashboard-section-head h2{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:21px;letter-spacing:-.025em}\n.dashboard-room-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}\n.dashboard-room-grid .card{position:relative;min-width:0;overflow:hidden;border:1px solid #e1d6c7;border-radius:15px;background:#fffaf2;box-shadow:0 5px 16px #4d422c0a;transition:transform .18s,box-shadow .18s}\n.dashboard-room-grid .card:hover{transform:translateY(-3px);box-shadow:0 12px 24px #4d422c16}\n.dashboard-room-grid .card:first-child{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);min-height:178px}\n.dashboard-room-grid .card:first-child .thumb{height:100%;min-height:178px}\n.dashboard-room-grid .thumb{height:132px;position:relative}\n.dashboard-room-grid .thumb:after{content:\"\";position:absolute;inset:35% 0 0;background:linear-gradient(0deg,#12261f7d,transparent);pointer-events:none}\n.dashboard-room-grid .thumb img{transition:transform .35s}\n.dashboard-room-grid .card:hover .thumb img{transform:scale(1.045)}\n.dashboard-room-grid .thumb b{z-index:1;width:43px;height:43px;background:#214b3b;color:#fff;border:2px solid #ffffffc7;box-shadow:0 6px 15px #0003}\n.dashboard-room-grid .card:first-child .thumb:before{content:\"ROOM PILIHAN\";position:absolute;z-index:2;left:10px;top:10px;padding:5px 8px;border:1px solid #ffffff55;border-radius:30px;background:#214b3bcc;color:#fff;font-size:8px;font-weight:800;letter-spacing:.12em}\n.dashboard-room-grid .card-info{display:flex;flex-direction:column;justify-content:center;gap:8px;padding:15px}\n.dashboard-room-grid .card-info strong{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:15px;line-height:1.3}\n.dashboard-room-grid .meta-row{align-items:center;gap:6px;flex-wrap:wrap}\n.dashboard-room-grid .pill{background:#eef4eb;border-color:#dae6d6;color:#49704f}\n.dashboard-panel{border-radius:16px;box-shadow:0 6px 18px #54452d08}\n.dashboard-panel-head h3{font-family:\"Plus Jakarta Sans\",sans-serif;font-size:15px}\n.dashboard-stat,.dashboard-history{border-radius:14px;box-shadow:0 5px 15px #59462b08}\n.dashboard-note{border-radius:15px}\n.room-head{padding:2px 1px 12px;border-bottom:1px solid #e4dacb}\n.player-card{background:#fffaf2;border:1px solid #ded3c3;border-radius:18px;box-shadow:0 8px 24px #50412c0c}\n.player-frame{background:#e8e0d3}\n.player-caption{background:#fffaf2;color:#304b3b;border-top:1px solid #e6dccd}\n.player-caption b{color:#244638}\n.player-caption .muted{color:#7c887e!important}\n.watch-grid>section>.panel{background:#fffaf2;border-color:#e2d7c7;box-shadow:0 5px 16px #59462b08}\n.room-chat{background:#fffaf2;border-color:#ded3c3;box-shadow:0 8px 24px #50412c0c}\n.room-chat-header{background:#fffaf2;color:#25483a;border-bottom:1px solid #e7decf}\n.room-chat-header .muted{color:#7e8c80!important}\n.room-chat .stream{background-color:#f7f1e8;background-image:radial-gradient(circle at 20% 18%,#c9bba74a 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#c9bba740 0 1px,transparent 1.6px);background-size:38px 38px,46px 46px}\n.room-chat .compose{background:#f1e8da;border-top:1px solid #e4d9ca}\n.room-chat .compose input{background:#fffdf8;color:#294536;border-color:#ddd2c2}\n.room-chat .compose .btn.ghost{background:#fffaf2;color:#456b52;border-color:#ded3c2}\n.room-chat-tools .btn{border-radius:10px;background:#f8f3ea;color:#3d624b;border-color:#e2d8ca}\n@media(max-width:800px){\n  .dashboard-room-grid{grid-template-columns:1fr}\n  .dashboard-room-grid .card:first-child{grid-column:auto;grid-template-columns:1fr}\n  .dashboard-room-grid .card:first-child .thumb{height:170px;min-height:170px}\n  .dashboard-hero{min-height:220px}\n  .dashboard-illustration{right:-25px;opacity:.7}\n  .player-frame{min-height:0;aspect-ratio:16/9}\n  .room-chat{border-radius:15px;overflow:hidden}\n  .room-chat .stream{min-height:260px}\n}\n@media(max-width:560px){\n  .dashboard-hero{padding:20px 17px}\n  .dashboard-hero h2{font-size:28px;max-width:245px}\n  .dashboard-hero p{max-width:245px;font-size:12px}\n  .dashboard-illustration{right:-77px;opacity:.43}\n  .dashboard-room-grid .card:first-child .thumb{height:155px;min-height:155px}\n  .dashboard-room-grid .card-info{padding:13px}\n  .player-caption{padding:11px 12px}\n  .room-chat .stream{min-height:230px;max-height:360px}\n  .room-chat .compose{padding:8px;gap:6px}\n  .room-chat-tools{width:100%}\n  .room-chat-tools .btn{flex:1;justify-content:center}\n}\n.watch-bingo-modal{width:min(100%,560px);max-height:min(92vh,820px);overflow:auto}\n.watch-bingo-modal h2{margin:9px 0;font:800 25px \"Plus Jakarta Sans\",sans-serif;color:#234638}\n.watch-bingo-modal>p{color:#718077;font-size:12px;line-height:1.65}\n.bingo-status-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;margin:14px 0;border-radius:11px;background:#edf3e9;color:#365b43}\n.bingo-status-row strong{font-size:12px;white-space:nowrap}\n.bingo-status-row span{font-size:10px;text-align:right}\n.watch-bingo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.bingo-cell{min-height:92px;padding:9px 7px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px solid #e3d8c8;border-radius:12px;background:#fffdf8;color:#3c5143;text-align:center}\n.bingo-cell span{font-size:15px;color:#9e8b68}\n.bingo-cell strong{font-size:10px;line-height:1.4;font-weight:700}\n.bingo-cell.marked{border-color:#76a17b;background:#e8f2e6;color:#285b3d;box-shadow:inset 0 0 0 1px #76a17b}\n.bingo-cell.marked span{color:#27734a;font-weight:900}\n.bingo-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:14px}\n.bingo-footnote{display:block;margin-top:10px;color:#899288;font-size:10px;line-height:1.5}\n@media(max-width:480px){.watch-bingo-grid{gap:6px}.bingo-cell{min-height:82px;padding:7px 5px}.bingo-cell strong{font-size:9px}.bingo-status-row{align-items:flex-start;flex-direction:column}.bingo-status-row span{text-align:left}}\n:root[data-ui-theme=\"dark\"]{color-scheme:dark;--bg:#0d1713;--panel:#15221c;--panel2:#1c2c23;--line:#2a3e32;--text:#e8f0e8;--muted:#a2b2a5}\n:root[data-ui-theme=\"dark\"] body{background:#0d1713;color:#e8f0e8}\n:root[data-ui-theme=\"dark\"] .layout,:root[data-ui-theme=\"dark\"] .main,:root[data-ui-theme=\"dark\"] .content{background:#0d1713!important;color:#e8f0e8}\n:root[data-ui-theme=\"dark\"] .sidebar{background:#101d17;border-right:1px solid #293e32}\n:root[data-ui-theme=\"dark\"] .side-user{background:#1a2b21;border-color:#304738}\n:root[data-ui-theme=\"dark\"] .main .muted,:root[data-ui-theme=\"dark\"] .topbar .muted,:root[data-ui-theme=\"dark\"] .dashboard-heading p,:root[data-ui-theme=\"dark\"] .dashboard-stat small{color:#a2b2a5!important}\n:root[data-ui-theme=\"dark\"] .eyebrow{color:#a6bd9b}\n:root[data-ui-theme=\"dark\"] .ui-theme-toggle{background:#1b2b22;border-color:#3b5645;color:#f1d28c}\n:root[data-ui-theme=\"dark\"] .search,:root[data-ui-theme=\"dark\"] .field input,:root[data-ui-theme=\"dark\"] .field textarea,:root[data-ui-theme=\"dark\"] .field select{background:#15231b;border-color:#344c3b;color:#e8f0e8}\n:root[data-ui-theme=\"dark\"] .btn{background:#1b2c22;border-color:#3a5141;color:#e5efe4}\n:root[data-ui-theme=\"dark\"] .btn.primary{background:#c45d43;border-color:#c45d43;color:#fff7ef}\n:root[data-ui-theme=\"dark\"] .panel,:root[data-ui-theme=\"dark\"] .stat,:root[data-ui-theme=\"dark\"] .profile-stat,:root[data-ui-theme=\"dark\"] .person-card,:root[data-ui-theme=\"dark\"] .card,:root[data-ui-theme=\"dark\"] .dashboard-stat,:root[data-ui-theme=\"dark\"] .dashboard-panel,:root[data-ui-theme=\"dark\"] .dashboard-join,:root[data-ui-theme=\"dark\"] .dashboard-history,:root[data-ui-theme=\"dark\"] .profile{background:#15231b!important;border-color:#2e4638!important;color:#e5eee5!important;box-shadow:0 7px 22px #0003}\n:root[data-ui-theme=\"dark\"] .dashboard-heading h1,:root[data-ui-theme=\"dark\"] .dashboard-section-head h2,:root[data-ui-theme=\"dark\"] .dashboard-panel-head h3,:root[data-ui-theme=\"dark\"] .dashboard-stat strong,:root[data-ui-theme=\"dark\"] .dashboard-room-grid .card-info strong,:root[data-ui-theme=\"dark\"] .panel h3,:root[data-ui-theme=\"dark\"] .section-head h2{color:#dcebdd!important}\n:root[data-ui-theme=\"dark\"] .dashboard-room-grid .meta-row,:root[data-ui-theme=\"dark\"] .dashboard-friend-meta small,:root[data-ui-theme=\"dark\"] .dashboard-activity small{color:#a5b5a7}\n:root[data-ui-theme=\"dark\"] .dashboard-hero{background:radial-gradient(circle at 83% 25%,#7f6435 0 10%,transparent 10.5%),linear-gradient(112deg,#1d382a,#263c30 52%,#263c36);border-color:#3b5a43;box-shadow:0 12px 28px #0004}\n:root[data-ui-theme=\"dark\"] .dashboard-hero h2,:root[data-ui-theme=\"dark\"] .dashboard-hero p{color:#e9f2e7}\n:root[data-ui-theme=\"dark\"] .dashboard-hero .eyebrow{background:#243a2b;border-color:#4a674b;color:#e6bd78}\n:root[data-ui-theme=\"dark\"] .dashboard-join>div:first-child strong,:root[data-ui-theme=\"dark\"] .dashboard-history strong,:root[data-ui-theme=\"dark\"] .dashboard-friend,:root[data-ui-theme=\"dark\"] .dashboard-activity strong{color:#dcebdd!important}\n:root[data-ui-theme=\"dark\"] .dashboard-note{background:#1b3023;border-color:#35513a;color:#d4e7d1}\n:root[data-ui-theme=\"dark\"] .dashboard-note p{color:#a9bca9}\n:root[data-ui-theme=\"dark\"] .room-head{border-color:#2d4537}\n:root[data-ui-theme=\"dark\"] .player-card,:root[data-ui-theme=\"dark\"] .player-caption,:root[data-ui-theme=\"dark\"] .watch-grid>section>.panel{background:#15231b!important;border-color:#304638!important;color:#dfebdf}\n:root[data-ui-theme=\"dark\"] .player-caption b{color:#e0ece0}\n:root[data-ui-theme=\"dark\"] .player-frame{background:#101712}\n:root[data-ui-theme=\"dark\"] .room-chat{background:#15231b!important;border-color:#304638!important}\n:root[data-ui-theme=\"dark\"] .room-chat-header{background:#1a2a20;color:#e1ece1;border-color:#304638}\n:root[data-ui-theme=\"dark\"] .room-chat .stream{background-color:#111c16;background-image:radial-gradient(circle at 20% 18%,#47604a45 0 1px,transparent 1.6px),radial-gradient(circle at 80% 72%,#47604a35 0 1px,transparent 1.6px)}\n:root[data-ui-theme=\"dark\"] .room-chat .compose{background:#1a2a20;border-color:#304638}\n:root[data-ui-theme=\"dark\"] .room-chat .compose input{background:#101c16;border-color:#3a5141;color:#e3eee3}\n:root[data-ui-theme=\"dark\"] .room-chat-tools .btn,:root[data-ui-theme=\"dark\"] .room-chat .compose .btn.ghost{background:#203528;color:#e1ece1;border-color:#3b5645}\n:root[data-ui-theme=\"dark\"] .msg-body{background:#1e3024;border-color:#395644;color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .msg.own .msg-body{background:#31563c;border-color:#47734e;color:#f0f7ef}\n:root[data-ui-theme=\"dark\"] .msg-meta b{color:#d9ead7}\n:root[data-ui-theme=\"dark\"] .room-sticker-panel,:root[data-ui-theme=\"dark\"] .room-sticker-option{background:#203528;border-color:#3b5645;color:#e3eee3}\n:root[data-ui-theme=\"dark\"] .dm-shell,:root[data-ui-theme=\"dark\"] .dm-sidebar,:root[data-ui-theme=\"dark\"] .dm-window,:root[data-ui-theme=\"dark\"] .dm-header,:root[data-ui-theme=\"dark\"] .dm-compose,:root[data-ui-theme=\"dark\"] .dm-sticker-panel{background:#15231b;border-color:#304638;color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .dm-header-info strong,:root[data-ui-theme=\"dark\"] .dm-bubble-text,:root[data-ui-theme=\"dark\"] .dm-bubble{color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .dm-stream{background-color:#101b15;background-image:radial-gradient(circle at 17% 21%,#47604a40 0 1px,transparent 1.5px),radial-gradient(circle at 82% 73%,#47604a35 0 1px,transparent 1.5px)}\n:root[data-ui-theme=\"dark\"] .dm-friend.active,:root[data-ui-theme=\"dark\"] .dm-sticker-option,:root[data-ui-theme=\"dark\"] .dm-reaction-picker{background:#213629;border-color:#3b5645;color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .dm-friend-info strong,:root[data-ui-theme=\"dark\"] .dm-sticker-heading strong{color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .dm-bubble{background:#203027;border-color:#3e5746}\n:root[data-ui-theme=\"dark\"] .dm-bubble.mine{background:#31563c;border-color:#527357}\n:root[data-ui-theme=\"dark\"] .dm-bubble.mine .dm-bubble-sender,:root[data-ui-theme=\"dark\"] .dm-bubble-sender{color:#c6e2c7}\n:root[data-ui-theme=\"dark\"] .dm-bubble-meta,:root[data-ui-theme=\"dark\"] .dm-bubble.mine .dm-bubble-meta{color:#b6c9b8}\n:root[data-ui-theme=\"dark\"] .dm-compose-field{background:#101b15;border-color:#3a5141}\n:root[data-ui-theme=\"dark\"] .dm-compose-field input{color:#e9f2e9}\n:root[data-ui-theme=\"dark\"] .dm-send{background:#16866a}\n:root[data-ui-theme=\"dark\"] .auth-card,:root[data-ui-theme=\"dark\"] .chat-theme-option,:root[data-ui-theme=\"dark\"] .room-prompt-list button,:root[data-ui-theme=\"dark\"] .watch-bingo-modal{background:#15231b;border-color:#304638;color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .auth-card h1,:root[data-ui-theme=\"dark\"] .watch-bingo-modal h2{color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .auth-card>p,:root[data-ui-theme=\"dark\"] .note,:root[data-ui-theme=\"dark\"] .watch-bingo-modal>p{color:#a4b6a5}\n:root[data-ui-theme=\"dark\"] .tabs{background:#101b15}\n:root[data-ui-theme=\"dark\"] .tabs button{color:#a9b9aa}\n:root[data-ui-theme=\"dark\"] .field label{color:#c1d0c1}\n:root[data-ui-theme=\"dark\"] .toast{background:#1b3525;border-color:#365c40;color:#e2efe2}\n:root[data-ui-theme=\"dark\"] .profile-stat{background:#1b2c21}\n:root[data-ui-theme=\"dark\"] .developer-profile-card,:root[data-ui-theme=\"dark\"] .developer-card{background:#15231b;border-color:#304638;color:#e4eee3}\n:root[data-ui-theme=\"dark\"] .developer-heading h1,:root[data-ui-theme=\"dark\"] .developer-card h2,:root[data-ui-theme=\"dark\"] .developer-profile-top h2{color:#e0ece0}\n:root[data-ui-theme=\"dark\"] .developer-heading p,:root[data-ui-theme=\"dark\"] .developer-profile-top p{color:#a4b6a5}\n:root[data-ui-theme=\"dark\"] .developer-feature-grid article{background:#1b2c21;border-color:#304638}\n:root[data-ui-theme=\"dark\"] .developer-feature-grid b,:root[data-ui-theme=\"dark\"] .developer-principles b,:root[data-ui-theme=\"dark\"] .developer-roadmap b{color:#e0ece0}\n:root[data-ui-theme=\"dark\"] .developer-feature-grid p,:root[data-ui-theme=\"dark\"] .developer-principles span,:root[data-ui-theme=\"dark\"] .developer-roadmap small{color:#a4b6a5}\n:root[data-ui-theme=\"dark\"] .chat-theme-option.selected{border-color:#78a57a}\n:root[data-ui-theme=\"dark\"] .bingo-status-row{background:#203629;color:#d9ead7}\n:root[data-ui-theme=\"dark\"] .bingo-cell{background:#1b2c21;border-color:#3a5743;color:#dcebdd}\n:root[data-ui-theme=\"dark\"] .bingo-cell.marked{background:#274d32;border-color:#6ca777;color:#edfae9}\n:root[data-ui-theme=\"dark\"] .bingo-footnote{color:#a1b1a2}\n\n/* Mobile auth sheet: keep the login form stable when the Android keyboard opens */\n#auth.auth-overlay{overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;place-items:safe center}\n#auth .auth-card{flex:0 0 auto;margin:auto}\n@media(max-width:600px){\n  #auth.auth-overlay{padding: max(12px,env(safe-area-inset-top)) 12px calc(18px + env(safe-area-inset-bottom));}\n  #auth .auth-card{width:min(100%,450px);padding:22px 18px;border-radius:20px}\n  #auth .auth-card .brand{font-size:17px}\n  #auth .auth-card h1{font-size:25px;line-height:1.2;margin:14px 0 5px}\n  #auth .auth-card>p{font-size:13px;line-height:1.5;margin-bottom:14px}\n  #auth .tabs{margin:14px 0}\n  #auth .tabs button{min-height:42px}\n  #auth .form{gap:10px}\n  #auth .field input{min-height:47px;padding:12px;font-size:16px}\n  #auth .form>.btn{min-height:47px}\n}\n@media(max-width:850px) and (max-height:560px){\n  #auth.auth-overlay{place-items:start center;padding:8px 12px calc(12px + env(safe-area-inset-bottom))}\n  #auth .auth-card{padding:15px 16px 17px;border-radius:17px}\n  #auth .auth-card .eyebrow[style*=\"margin-top\"]{margin-top:12px!important}\n  #auth .auth-card h1{font-size:22px;margin:9px 0 4px}\n  #auth .auth-card>p{font-size:11px;line-height:1.4;margin-bottom:9px}\n  #auth .tabs{margin:9px 0}\n  #auth .tabs button{min-height:36px;padding:7px}\n  #auth .form{gap:7px}\n  #auth .field{gap:4px}\n  #auth .field label{font-size:11px}\n  #auth .field input{min-height:41px;padding:9px 11px;font-size:16px}\n  #auth .form>.btn{min-height:41px;padding:9px 12px!important}\n  #auth .auth-card>button[disabled]{min-height:38px;margin-top:8px!important}\n  #auth .note{font-size:10px;line-height:1.4;margin-top:8px}\n}\n\n/* DM message integrity: the scroll container scrolls; individual messages never collapse */\n.dm-stream{min-height:0;overflow-y:auto;overflow-x:hidden;align-items:stretch}\n.dm-stream>.dm-day{flex:0 0 auto;align-self:center}\n.dm-stream>.dm-bubble{flex:0 0 auto;min-height:max-content;height:auto;max-height:none;align-self:flex-start}\n.dm-stream>.dm-bubble.mine{align-self:flex-end}\n.dm-bubble-sender,.dm-bubble-text,.dm-bubble-meta,.dm-reactions{flex-shrink:0}\n</style></head><body>\n<div id=\"auth\" class=\"auth-overlay\"><div class=\"auth-card\"><div class=\"brand\"><span class=\"logo\">▶</span> Watch Together</div><div class=\"eyebrow\" style=\"margin-top:23px\">YOUR PEOPLE. YOUR PLAYLIST.</div><h1 id=\"authTitle\">Nonton bareng, lebih dekat.</h1><p id=\"authSub\">Buat room, undang teman, dan nikmati YouTube bersama.</p><div class=\"tabs\"><button id=\"tabLogin\" class=\"active\">Masuk</button><button id=\"tabRegister\">Buat akun</button></div><form id=\"authForm\" class=\"form\"><div id=\"displayField\" class=\"field hidden\"><label>Nama tampilan</label><input name=\"displayName\" maxlength=\"40\" placeholder=\"Nama yang dilihat teman\"></div><div id=\"usernameField\" class=\"field hidden\"><label>Username</label><input name=\"username\" maxlength=\"24\" pattern=\"[A-Za-z0-9_]{3,24}\" placeholder=\"contoh: narevv\"></div><div class=\"field\"><label>Email</label><input name=\"email\" type=\"email\" autocomplete=\"email\" autocapitalize=\"none\" spellcheck=\"false\" required placeholder=\"nama@email.com\"></div><div class=\"field\"><label>Password</label><input name=\"password\" type=\"password\" autocomplete=\"current-password\" required placeholder=\"Password akun kamu\"></div><button class=\"btn primary\" type=\"submit\" style=\"justify-content:center;padding:13px\">Lanjutkan →</button></form><button class=\"btn\" disabled style=\"width:100%;justify-content:center;margin-top:12px;opacity:.5\">◎ Google Login — belum dikonfigurasi</button><div class=\"note\">Gunakan password unik. Google OAuth, reset password, dan verifikasi email belum aktif.</div></div></div>\n<div class=\"layout\"><aside class=\"sidebar\" id=\"sidebar\"><div class=\"brand\"><span class=\"logo\">▶</span> Watch Together</div><div><div class=\"side-label\">MENU</div><nav class=\"nav\"><button data-screen=\"home\" class=\"active\">⌂ &nbsp; Beranda</button><button data-screen=\"friends\">♧ &nbsp; Teman</button><button data-screen=\"activity\">◷ &nbsp; Aktivitas teman</button><button data-screen=\"messages\">▤ &nbsp; Pesan pribadi</button><button data-screen=\"profile\">◎ &nbsp; Profil saya</button><button data-screen=\"about\">✦ &nbsp; Tentang developer</button></nav></div><div><div class=\"side-label\">TEMAN</div><div id=\"sideFriends\" class=\"muted\" style=\"font-size:12px;padding:8px\">Masuk untuk melihat daftar teman.</div></div><div class=\"side-user\"><div class=\"mini\" id=\"sideAvatar\">W</div><div class=\"meta\"><strong id=\"sideName\">Welcome</strong><small id=\"sideTag\">Belum masuk</small></div><button id=\"logout\" class=\"btn ghost\" style=\"padding:7px\">↗</button></div></aside>\n<main class=\"main\"><header class=\"topbar\"><div style=\"display:flex;align-items:center;gap:12px\"><button id=\"mobileMenu\" class=\"btn ghost mobile-menu\">☰</button><div><div class=\"eyebrow\">WATCH TOGETHER / SOCIAL WATCH PARTY</div><div class=\"muted\" style=\"font-size:11px;margin-top:3px\">Watch together, stay connected.</div></div></div><div style=\"display:flex;gap:9px;align-items:center\"><input id=\"quickSearch\" class=\"search\" style=\"width:210px\" placeholder=\"Cari teman / Friend Tag...\"><button id=\"uiThemeToggle\" class=\"btn ghost ui-theme-toggle\" type=\"button\" aria-label=\"Aktifkan mode gelap\" title=\"Aktifkan mode gelap\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z\"></path></svg></button><button id=\"inviteInbox\" class=\"btn ghost\" title=\"Undangan nobar\">✉ <span id=\"inviteBadge\" class=\"invite-badge hidden\">0</span></button><button id=\"topCreate\" class=\"btn primary\">＋ Buat room</button></div></header><div id=\"content\" class=\"content\"></div><div class=\"muted\" style=\"font-size:10px;text-align:center;margin-top:26px\">YouTube playback tunduk pada izin embed dan kondisi jaringan. Sinkronisasi realtime via WebSocket dengan polling sebagai cadangan.</div><div class=\"developer-credit\"><span>Dirancang dan dikembangkan dengan dedikasi oleh <strong>Narevv</strong>.</span><span>Setiap ruang yang dibangun adalah ajakan untuk berbagi cerita dan waktu bersama.</span><a href=\"https://www.youtube.com/@narevvsky\" target=\"_blank\" rel=\"noopener noreferrer\">Dukung developer · YouTube @narevvsky ↗</a></div></main></div><div id=\"toast\" class=\"toast hidden\"></div><div id=\"modal\"></div><div id=\"inviteLayer\"></div>\n<script>\nconst DM_STICKERS=[\n  {id:\"wave\",emoji:\"👋\",label:\"Halo!\"},\n  {id:\"laugh\",emoji:\"😂\",label:\"Ngakak\"},\n  {id:\"love\",emoji:\"🥰\",label:\"Sayang\"},\n  {id:\"heart\",emoji:\"❤️\",label:\"Love\"},\n  {id:\"cry\",emoji:\"😭\",label:\"Huhu\"},\n  {id:\"hug\",emoji:\"🫂\",label:\"Peluk\"},\n  {id:\"thanks\",emoji:\"🙏\",label:\"Makasih\"},\n  {id:\"fire\",emoji:\"🔥\",label:\"Mantap\"},\n  {id:\"clap\",emoji:\"👏\",label:\"Keren\"},\n  {id:\"party\",emoji:\"🎉\",label:\"Yeay!\"},\n  {id:\"cool\",emoji:\"😎\",label:\"Santai\"},\n  {id:\"think\",emoji:\"🤔\",label:\"Hmm...\"},\n  {id:\"shy\",emoji:\"🥹\",label:\"Terharu\"},\n  {id:\"sleepy\",emoji:\"😴\",label:\"Ngantuk\"},\n  {id:\"cat\",emoji:\"🐱\",label:\"Meow\"},\n  {id:\"popcorn\",emoji:\"🍿\",label:\"Nonton yuk\"},\n  {id:\"eyes\",emoji:\"👀\",label:\"Lihat nih\"},\n  {id:\"ok\",emoji:\"👌\",label:\"Oke\"}\n];\nconst DM_REACTIONS=[\"👍\",\"❤️\",\"😂\",\"🔥\",\"😮\",\"😢\",\"🎉\",\"👏\"];\nconst ROOM_STICKERS=[\n  {id:\"popcorn\",emoji:\"🍿\",label:\"Siap nonton\"},{id:\"laugh\",emoji:\"😂\",label:\"Ngakak\"},\n  {id:\"shock\",emoji:\"😱\",label:\"Plot twist!\"},{id:\"cry\",emoji:\"😭\",label:\"Ikut sedih\"},\n  {id:\"fire\",emoji:\"🔥\",label:\"Keren!\"},{id:\"bruh\",emoji:\"💀\",label:\"Bruh\"},\n  {id:\"love\",emoji:\"🫶\",label:\"Wholesome\"},{id:\"clap\",emoji:\"👏\",label:\"Salut\"},\n  {id:\"sleep\",emoji:\"😴\",label:\"Ngantuk\"},{id:\"clown\",emoji:\"🤡\",label:\"Kena prank\"}\n];\nconst CHAT_THEMES=[\n  {id:\"terracotta\",label:\"Terracotta\",mine:\"#f2c6b1\",other:\"#fffaf2\",mineText:\"#503127\",otherText:\"#263c34\",border:\"#dfaa92\"},\n  {id:\"sage\",label:\"Sage\",mine:\"#c9ddc9\",other:\"#fffdf4\",mineText:\"#20392d\",otherText:\"#263c34\",border:\"#b5cdb8\"},\n  {id:\"ocean\",label:\"Coastal\",mine:\"#c8dce0\",other:\"#fffaf0\",mineText:\"#173943\",otherText:\"#263c34\",border:\"#a9cbd0\"},\n  {id:\"honey\",label:\"Honey\",mine:\"#f1d9a7\",other:\"#fffaf2\",mineText:\"#513e1f\",otherText:\"#263c34\",border:\"#e1c17b\"}\n];\n\nfunction applyUiTheme(mode,save=true){\n  const selected=mode===\"dark\"?\"dark\":\"light\";\n  document.documentElement.dataset.uiTheme=selected;\n  document.documentElement.style.colorScheme=selected;\n  const button=$(\"#uiThemeToggle\");\n  if(button){\n    const dark=selected===\"dark\";\n    button.innerHTML=dark\n      ?'<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42\"></path></svg>'\n      :'<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z\"></path></svg>';\n    button.setAttribute(\"aria-label\",dark?\"Aktifkan mode terang\":\"Aktifkan mode gelap\");\n    button.title=dark?\"Aktifkan mode terang\":\"Aktifkan mode gelap\";\n  }\n  if(save){try{localStorage.setItem(\"wt_ui_theme\",selected)}catch{}}\n}\nconst BINGO_PROMPTS=[\n  \"Ada plot twist tak terduga\",\"Seseorang bilang: 'Aku tahu!'\",\"Tokoh bikin keputusan bodoh\",\n  \"Ada adegan yang bikin ngakak\",\"Kamu menebak ending dengan benar\",\"Muncul karakter favorit\",\n  \"Ada momen cringe\",\"Seseorang kirim emoji 😂\",\"Ada adegan yang bikin merinding\",\n  \"Kamu bilang: 'Jangan ke sana!'\",\"Musik jadi makin dramatis\",\"Ada dialog yang relate\",\n  \"Villain hampir menang\",\"Ada jumpscare / kejutan\",\"Kamu ingin pause buat bahas teori\",\n  \"Ada adegan slow motion\",\"Seseorang telat masuk room\",\"Ending bikin penasaran\"\n];\nfunction mixBingoPrompts(){\n  const items=[...BINGO_PROMPTS];\n  for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}\n  return items.slice(0,9);\n}\nfunction openWatchBingo(){\n  if(!S.room){notice(\"Bingo hanya bisa dimainkan di dalam room.\");return;}\n  const key=\"wt_bingo_\"+S.room.id;\n  let state=null;\n  try{state=JSON.parse(localStorage.getItem(key)||\"null\")}catch{}\n  if(!state||!Array.isArray(state.cells)||state.cells.length!==9||!Array.isArray(state.marked))state={cells:mixBingoPrompts(),marked:[],announced:false};\n  const close=()=>$(\"#modal\").innerHTML=\"\";\n  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  const hasBingo=()=>lines.some(line=>line.every(index=>state.marked.includes(index)));\n  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};\n  const draw=()=>{\n    const marked=new Set(state.marked);\n    $(\"#watchBingoGrid\").innerHTML=state.cells.map((cell,index)=>'<button type=\"button\" class=\"bingo-cell '+(marked.has(index)?\"marked\":\"\")+'\" data-bingo-cell=\"'+index+'\" aria-pressed=\"'+marked.has(index)+'\"><span>'+(marked.has(index)?\"✓\":\"✦\")+'</span><strong>'+esc(cell)+'</strong></button>').join(\"\");\n    $(\"#watchBingoCount\").textContent=state.marked.length+\"/9 kotak\";\n    $(\"#watchBingoStatus\").textContent=hasBingo()?\"BINGO! Kamu punya satu baris penuh 🎉\":\"Tandai kejadian saat muncul di tontonan.\";\n    $(\"#shareBingo\").disabled=state.marked.length===0;\n    $(\"#watchBingoGrid\").querySelectorAll(\"[data-bingo-cell]\").forEach(button=>button.onclick=()=>{\n      const index=Number(button.dataset.bingoCell);\n      state.marked=state.marked.includes(index)?state.marked.filter(x=>x!==index):[...state.marked,index];\n      if(hasBingo()&&!state.announced){state.announced=true;notice(\"BINGO NOBAR! Kamu berhasil bikin satu garis 🎉\");}\n      save();draw();\n    });\n  };\n  $(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"watchBingoOverlay\"><section class=\"auth-card watch-bingo-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"watchBingoTitle\"><button class=\"modal-close\" type=\"button\" id=\"closeWatchBingo\" aria-label=\"Tutup\">×</button><span class=\"eyebrow\">WATCH PARTY MINI GAME</span><h2 id=\"watchBingoTitle\">🎟️ Bingo Nobar</h2><p>Centang kejadian lucu atau dramatis saat kalian menonton. Kartu tersimpan di perangkat ini untuk room ini.</p><div class=\"bingo-status-row\"><strong id=\"watchBingoCount\">0/9 kotak</strong><span id=\"watchBingoStatus\">Tandai kejadian saat muncul di tontonan.</span></div><div id=\"watchBingoGrid\" class=\"watch-bingo-grid\"></div><div class=\"bingo-actions\"><button type=\"button\" class=\"btn\" id=\"shuffleBingo\">↻ Acak kartu</button><button type=\"button\" class=\"btn primary\" id=\"shareBingo\" disabled>Bagikan hasil ke chat ↗</button></div><small class=\"bingo-footnote\">Progress bersifat pribadi di perangkatmu. Hasil bisa kamu bagikan ke room.</small></section></div>';\n  $(\"#closeWatchBingo\").onclick=close;\n  $(\"#watchBingoOverlay\").addEventListener(\"click\",event=>{if(event.target.id===\"watchBingoOverlay\")close()});\n  $(\"#shuffleBingo\").onclick=()=>{state={cells:mixBingoPrompts(),marked:[],announced:false};save();draw();};\n  $(\"#shareBingo\").onclick=async()=>{\n    if(!state.marked.length)return;\n    const text=hasBingo()?\"🎟️ BINGO NOBAR! Aku berhasil menyelesaikan satu garis di room ini! 🎉\":\"🎟️ Progress Bingo Nobar: \"+state.marked.length+\"/9 kotak. Masih berburu kejadian berikutnya!\";\n    try{await api(\"/rooms/\"+S.room.id+\"/messages\",{method:\"POST\",body:JSON.stringify({body:text})});await roomMessages();close();}\n    catch(error){notice(error.message)}\n  };\n  draw();\n}\nfunction applyChatTheme(id,save=true){\n  const selected=CHAT_THEMES.find(theme=>theme.id===id)||CHAT_THEMES[0];\n  const root=document.documentElement;\n  root.style.setProperty(\"--chat-self-bg\",selected.mine);\n  root.style.setProperty(\"--chat-other-bg\",selected.other);\n  root.style.setProperty(\"--chat-self-text\",selected.mineText);\n  root.style.setProperty(\"--chat-other-text\",selected.otherText);\n  root.style.setProperty(\"--chat-bubble-border\",selected.border);\n  root.dataset.chatTheme=selected.id;\n  if(save){try{localStorage.setItem(\"wt_chat_theme\",selected.id)}catch{}}\n}\nfunction openChatThemePicker(){\n  const active=document.documentElement.dataset.chatTheme||\"terracotta\";\n  $(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"chatThemeOverlay\"><section class=\"auth-card chat-theme-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"chatThemeTitle\"><button class=\"modal-close\" type=\"button\" id=\"closeChatTheme\" aria-label=\"Tutup\">×</button><span class=\"eyebrow\">MAKE IT YOURS</span><h2 id=\"chatThemeTitle\">Atur tampilan chat</h2><p>Pilih warna bubble yang nyaman dibaca. Pengaturan ini disimpan di perangkat ini.</p><div class=\"chat-theme-options\">'+CHAT_THEMES.map(theme=>'<button type=\"button\" class=\"chat-theme-option '+(active===theme.id?\"selected\":\"\")+'\" data-chat-theme=\"'+theme.id+'\"><span class=\"theme-preview\"><i style=\"background:'+theme.other+'\"></i><i style=\"background:'+theme.mine+'\"></i></span><strong>'+theme.label+'</strong></button>').join(\"\")+'</div><button type=\"button\" class=\"btn\" id=\"closeChatThemeBottom\">Selesai</button></section></div>';\n  const close=()=>$(\"#modal\").innerHTML=\"\";\n  $(\"#closeChatTheme\").onclick=close;\n  $(\"#closeChatThemeBottom\").onclick=close;\n  $(\"#chatThemeOverlay\").addEventListener(\"click\",event=>{if(event.target.id===\"chatThemeOverlay\")close()});\n  $(\"#chatThemeOverlay\").querySelectorAll(\"[data-chat-theme]\").forEach(button=>button.onclick=()=>{\n    applyChatTheme(button.dataset.chatTheme);\n    $(\"#chatThemeOverlay\").querySelectorAll(\"[data-chat-theme]\").forEach(option=>option.classList.toggle(\"selected\",option===button));\n  });\n}\nfunction openRoomPrompts(){\n  const prompts=[\n    \"Prediksi ending film ini dalam satu kalimat?\",\n    \"Karakter mana yang paling kamu dukung sejauh ini?\",\n    \"Kasih rating tontonan ini dari 1 sampai 10.\",\n    \"Adegan paling tidak terduga menurutmu yang mana?\",\n    \"Kalau kamu jadi tokohnya, keputusan apa yang kamu ambil?\",\n    \"Pilih satu: nonton ulang atau cari tontonan baru?\"\n  ];\n  $(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"roomPromptOverlay\"><section class=\"auth-card chat-theme-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"roomPromptTitle\"><button class=\"modal-close\" type=\"button\" id=\"closeRoomPrompts\" aria-label=\"Tutup\">×</button><span class=\"eyebrow\">BREAK THE SILENCE</span><h2 id=\"roomPromptTitle\">Pemantik obrolan</h2><p>Pilih pertanyaan ringan lalu kirim ke room chat.</p><div class=\"room-prompt-list\">'+prompts.map((prompt,index)=>'<button type=\"button\" data-room-prompt=\"'+index+'\">'+esc(prompt)+' <span>＋</span></button>').join(\"\")+'</div></section></div>';\n  const close=()=>$(\"#modal\").innerHTML=\"\";\n  $(\"#closeRoomPrompts\").onclick=close;\n  $(\"#roomPromptOverlay\").addEventListener(\"click\",event=>{if(event.target.id===\"roomPromptOverlay\")close()});\n  $(\"#roomPromptOverlay\").querySelectorAll(\"[data-room-prompt]\").forEach(button=>button.onclick=()=>{\n    const input=$(\"#roomInput\");if(input){input.value=prompts[Number(button.dataset.roomPrompt)]||\"\";input.focus();}\n    close();\n  });\n}\nlet dmFocusMessageId=\"\",dmSearchOpen=false;\nconst API=\"/api\";const S={token:sessionStorage.getItem(\"wt_token\")||\"\",me:null,screen:\"home\",friends:[],peer:null,room:null,cursor:0,poll:null,memberPoll:null,dmPoll:null,player:null,playerLoadId:0,playerTimer:null,ready:false,syncing:false,roomSocket:null,roomSocketRetry:null,roomSocketPing:null,roomSocketAttempts:0,viewTag:null,presenceTimer:null,inviteTimer:null,friendRefreshTimer:null,activeInviteId:null,roomInviteTimer:null,roomInviteId:null,unreadSnapshot:null};\nconst $=s=>document.querySelector(s),esc=s=>String(s==null?\"\":s).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst initials=s=>(s||\"W\").trim().split(/\\s+/).slice(0,2).map(x=>x[0]).join(\"\").toUpperCase();\nconst duration=s=>{s=Math.max(0,+s||0);return s>=3600?Math.floor(s/3600)+\"j \"+Math.floor(s%3600/60)+\"m\":Math.floor(s/60)+\"m\"};\nfunction notice(t){const x=$(\"#toast\");x.textContent=t;x.classList.remove(\"hidden\");clearTimeout(notice.timer);notice.timer=setTimeout(()=>x.classList.add(\"hidden\"),3200)}\nasync function api(path,opt={}){const headers={...(opt.headers||{})};if(S.token)headers.Authorization=\"Bearer \"+S.token;if(opt.body)headers[\"Content-Type\"]=\"application/json\";const r=await fetch(API+path,{...opt,headers});let d={};try{d=await r.json()}catch{}if(r.status===401&&S.token){S.token=\"\";sessionStorage.removeItem(\"wt_token\");showAuth()}if(!r.ok)throw new Error(d.error||\"Request gagal (\"+r.status+\")\");return d}\nfunction showAuth(){$(\"#auth\").classList.remove(\"hidden\")}\nfunction authMode(reg){$(\"#tabLogin\").classList.toggle(\"active\",!reg);$(\"#tabRegister\").classList.toggle(\"active\",reg);$(\"#displayField\").classList.toggle(\"hidden\",!reg);$(\"#usernameField\").classList.toggle(\"hidden\",!reg);$(\"#authTitle\").textContent=reg?\"Mulai ruang nobarmu.\":\"Nonton bareng, lebih dekat.\";$(\"#authSub\").textContent=reg?\"Buat identitasmu dan temukan teman untuk menonton.\":\"Masuk dan lanjutkan sesi menonton bersama.\";$(\"#authForm\").dataset.mode=reg?\"register\":\"login\";const password=$(\"#authForm\").elements.namedItem(\"password\");password.minLength=reg?10:0;password.placeholder=reg?\"Minimal 10 karakter\":\"Password akun kamu\";password.autocomplete=reg?\"new-password\":\"current-password\"}\n$(\"#tabLogin\").onclick=()=>authMode(false);$(\"#tabRegister\").onclick=()=>authMode(true);authMode(false);\n$(\"#authForm\").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.currentTarget),reg=e.currentTarget.dataset.mode===\"register\",d={email:f.get(\"email\"),password:f.get(\"password\")};if(reg){d.username=f.get(\"username\");d.displayName=f.get(\"displayName\")}try{const r=await api(\"/auth/\"+(reg?\"register\":\"login\"),{method:\"POST\",body:JSON.stringify(d)});S.token=r.token;sessionStorage.setItem(\"wt_token\",S.token);$(\"#auth\").classList.add(\"hidden\");await boot();notice(\"Berhasil masuk.\")}catch(x){notice(x.message)}};\n$(\"#logout\").onclick=async()=>{stopSocialServices();try{await api(\"/auth/logout\",{method:\"POST\",body:\"{}\"})}catch{}S.token=\"\";S.me=null;sessionStorage.removeItem(\"wt_token\");$(\"#inviteLayer\").innerHTML=\"\";$(\"#modal\").innerHTML=\"\";showAuth()};\n$(\"#mobileMenu\").onclick=()=>$(\"#sidebar\").classList.toggle(\"open\");$(\"#topCreate\").onclick=createRoomDialog;$(\"#inviteInbox\").onclick=openInviteInbox;\n$(\"#uiThemeToggle\").onclick=()=>applyUiTheme(document.documentElement.dataset.uiTheme===\"dark\"?\"light\":\"dark\");\ndocument.querySelectorAll(\"[data-screen]\").forEach(b=>b.onclick=()=>go(b.dataset.screen));\n$(\"#quickSearch\").onkeydown=e=>{if(e.key===\"Enter\"){go(\"friends\");searchUser(e.target.value.trim())}};\nasync function boot(){\n  if(!S.token){showAuth();return}\n  try{\n    const r=await api(\"/me\");\n    S.me={...r.user,user_id:r.user.user_id||r.user.id,id:r.user.id||r.user.user_id};\n    $(\"#auth\").classList.add(\"hidden\");\n    $(\"#sideName\").textContent=S.me.display_name;\n    $(\"#sideTag\").textContent=S.me.friend_tag;\n    $(\"#sideAvatar\").innerHTML=S.me.avatar_url?'<img src=\"'+esc(S.me.avatar_url)+'\">':esc(initials(S.me.display_name));\n    const q=new URLSearchParams(location.search);\n    if(q.get(\"room\")){\n      setAppHistory(\"home\",null,null,true);\n      await joinRoom(q.get(\"room\"),q.get(\"invite\")||\"\",null,\"push\");\n    }else{\n      if(!history.state?.watchTogether)setAppHistory(\"home\",null,null,true);\n      else if(history.state.screen!==\"home\"&&!S.me)setAppHistory(\"home\",null,null,true);\n      render();\n    }\n    startSocialServices();\n    friends();\n  }catch(error){\n    stopSocialServices();\n    if(!S.token){showAuth();return}\n    $(\"#auth\").classList.add(\"hidden\");\n    if(S.me){render();notice(\"Koneksi terganggu. Sesi tetap disimpan; coba muat ulang jika data belum tampil.\");}\n    else showSessionRecovery(error);\n  }\n}\nasync function enableBrowserNotifications(){\n  if(!(\"Notification\" in window)||!(\"serviceWorker\" in navigator)){notice(\"Browser ini belum mendukung notifikasi Service Worker.\");return;}\n  if(!window.isSecureContext){notice(\"Notifikasi membutuhkan koneksi HTTPS.\");return;}\n  try{\n    const permission=await Notification.requestPermission();\n    if(permission!==\"granted\"){notice(\"Izin notifikasi belum diberikan. Badge pesan tetap tersedia di website.\");return;}\n    const registration=await navigator.serviceWorker.register(\"/sw.js\",{scope:\"/\"});\n    await navigator.serviceWorker.ready;\n    if(typeof registration.showNotification!==\"function\"){notice(\"Browser belum mendukung notifikasi persisten.\");return;}\n    const button=$(\"#enableBrowserNotifications\");\n    if(button)button.textContent=\"Notifikasi aktif\";\n    notice(\"Notifikasi pesan diaktifkan untuk sesi website ini.\");\n  }catch(error){notice(\"Notifikasi belum dapat diaktifkan. Periksa izin browser dan coba lagi.\")}\n}\nasync function showIncomingDmNotification(friend,count){\n  if(!friend||!count||!(\"Notification\" in window)||Notification.permission!==\"granted\"||!(\"serviceWorker\" in navigator))return;\n  try{\n    const registration=await navigator.serviceWorker.getRegistration(\"/\")||await navigator.serviceWorker.register(\"/sw.js\",{scope:\"/\"});\n    await registration.showNotification(\"Pesan baru dari \"+String(friend.display_name||\"teman\"),{\n      body:count===1?\"Mengirim pesan pribadi kepadamu.\":\"Mengirim \"+count+\" pesan pribadi kepadamu.\",\n      tag:\"wt-dm-\"+friend.user_id,\n      icon:friend.avatar_url||undefined,\n      data:{friendId:friend.user_id}\n    });\n  }catch(error){}\n}\nif(\"serviceWorker\" in navigator){\n  navigator.serviceWorker.addEventListener(\"message\",event=>{\n    if(event.data?.type===\"open-dm\"&&event.data.peerId){\n      S.peer=event.data.peerId;\n      go(\"messages\");\n    }\n  });\n}\nasync function friends(){\n  try{\n    S.friends=(await api(\"/friends\")).friends||[];\n    const unreadNow=Object.fromEntries(S.friends.map(friend=>[friend.user_id,Math.max(0,Number(friend.unread_count)||0)]));\n    if(S.unreadSnapshot&&document.visibilityState===\"hidden\"&&\"Notification\" in window&&Notification.permission===\"granted\"){\n      for(const friend of S.friends){\n        const previous=S.unreadSnapshot[friend.user_id]||0;\n        const current=unreadNow[friend.user_id]||0;\n        if(current>previous)void showIncomingDmNotification(friend,current-previous);\n      }\n    }\n    S.unreadSnapshot=unreadNow;\n    $(\"#sideFriends\").innerHTML=S.friends.slice(0,10).map(p=>'<button class=\"friend-link\" data-dm=\"'+esc(p.user_id)+'\"><span class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</span>'+esc(p.display_name)+'<span class=\"presence\" title=\"'+esc(p.presence)+'\" style=\"background:'+(p.presence===\"online\"?\"var(--green)\":p.presence===\"away\"?\"#d4a75b\":\"#606985\")+'\"></span></button>').join(\"\")||\"Belum ada teman.\";\n    $(\"#sideFriends\").querySelectorAll(\"[data-dm]\").forEach(b=>b.onclick=()=>{S.peer=b.dataset.dm;go(\"messages\")});\n    if(S.screen===\"messages\"){\n      if(S.peer)updateDMFriendBadges();\n      else messages();\n    }\n  }catch{}\n}\nfunction updateDMFriendBadges(){\n  $(\"#enableBrowserNotifications\").textContent=(\"Notification\" in window&&Notification.permission===\"granted\")?\"Notifikasi aktif\":\"Aktifkan notifikasi\";\n  $(\"#enableBrowserNotifications\").onclick=enableBrowserNotifications;\n  const list=$(\"#dmFriends\");if(!list)return;\n  for(const p of S.friends){\n    const row=Array.from(list.querySelectorAll(\"[data-peer]\")).find(x=>x.dataset.peer===p.user_id);\n    if(!row)continue;\n    const side=row.querySelector(\".dm-friend-side\");\n    if(!side)continue;\n    let badge=side.querySelector(\".dm-unread-count\");\n    const count=Math.max(0,Number(p.unread_count)||0);\n    if(count&&!badge){\n      badge=document.createElement(\"span\");badge.className=\"dm-unread-count\";\n      side.insertBefore(badge,side.querySelector(\".dm-friend-state\"));\n    }\n    if(badge){\n      if(!count){badge.remove();continue}\n      badge.textContent=count>99?\"99+\":String(count);\n      badge.setAttribute(\"aria-label\",count+\" pesan belum dibaca\");\n    }\n  }\n}\nfunction setAppHistory(screen,roomId=null,inviteToken=null,replace=false){\n  const state={watchTogether:true,screen,roomId:roomId||null,inviteToken:inviteToken||null};\n  const url=roomId?location.pathname+\"?room=\"+encodeURIComponent(roomId)+(inviteToken?\"&invite=\"+encodeURIComponent(inviteToken):\"\"):location.pathname;\n  if(replace)history.replaceState(state,\"\",url);\n  else history.pushState(state,\"\",url);\n}\nfunction go(screen,{historyMode=\"push\"}={}){\n  if(S.room&&screen!==\"room\")void leaveRoom({updateHistory:false});\n  S.screen=screen;\n  if(screen!==\"messages\")stopDm();\n  if(historyMode===\"push\"&&(!history.state?.watchTogether||history.state.screen!==screen||history.state.roomId))setAppHistory(screen);\n  else if(historyMode===\"replace\")setAppHistory(screen,null,null,true);\n  document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.toggle(\"active\",b.dataset.screen===screen));\n  $(\"#sidebar\").classList.remove(\"open\");\n  render();\n}\nasync function handleAppPopState(event){\n  const target=event.state?.watchTogether?event.state:null;\n  if(!target){\n    if(S.room)await leaveRoom({updateHistory:false});\n    return;\n  }\n  if(S.room&&S.room.id!==target.roomId)await leaveRoom({updateHistory:false});\n  if(target.screen===\"room\"&&target.roomId){\n    if(!S.room||S.room.id!==target.roomId)await joinRoom(target.roomId,target.inviteToken||\"\",null,\"none\");\n    else{S.screen=\"room\";renderRoom(S.room);}\n    return;\n  }\n  if(S.room)await leaveRoom({updateHistory:false});\n  S.screen=target.screen||\"home\";\n  if(S.screen===\"room\")S.screen=\"home\";\n  if(S.screen!==\"messages\")stopDm();\n  document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.toggle(\"active\",b.dataset.screen===S.screen));\n  render();\n}\nwindow.addEventListener(\"popstate\",handleAppPopState);\nfunction showSessionRecovery(error){\n  const message=error?.message||\"Koneksi ke server sedang terganggu.\";\n  $(\"#content\").innerHTML='<section class=\"panel session-recovery\"><div class=\"eyebrow\">SESI TETAP TERSIMPAN</div><h2 style=\"font:700 22px Space Grotesk;margin:8px 0\">Tidak bisa memuat halaman.</h2><p class=\"muted\" style=\"font-size:13px;line-height:1.65\">'+esc(message)+'</p><p class=\"muted\" style=\"font-size:12px\">Akunmu belum dikeluarkan. Periksa koneksi internet lalu coba lagi.</p><button class=\"btn primary\" id=\"retryBoot\">↻ Coba lagi</button></section>';\n  $(\"#retryBoot\").onclick=boot;\n}\nfunction render(){if(!S.me)return showAuth();if(S.screen===\"home\")home();if(S.screen===\"profile\")profile(S.me);if(S.screen===\"friends\")friendPage();if(S.screen===\"activity\")friendActivity();if(S.screen===\"messages\")messages();if(S.screen===\"about\")about()}\nfunction friendActivity(){\n  $(\"#content\").innerHTML='<section class=\"activity-page\"><div class=\"activity-intro\"><div><div class=\"eyebrow\">YOUR CIRCLE / WATCH ACTIVITY</div><h1>Aktivitas teman</h1><p>Lihat apa yang baru ditonton teman-temanmu. Panel ini hanya menampilkan satu aktivitas terbaru per teman dalam 7 hari terakhir.</p></div><button id=\"refreshActivity\" class=\"btn ghost\">↻ Segarkan</button></div><p class=\"activity-privacy\">Privasi tetap diutamakan: hanya teman yang mengizinkan riwayatnya dibagikan yang muncul. Aktivitas dari room privat tidak pernah ditampilkan di panel ini.</p><div id=\"friendActivityFeed\" class=\"activity-grid\"><div class=\"empty\">Memuat aktivitas teman...</div></div></section>';\n  $(\"#refreshActivity\").onclick=loadFriendActivity;\n  void loadFriendActivity();\n}\nasync function loadFriendActivity(){\n  const feed=$(\"#friendActivityFeed\");\n  if(!feed)return;\n  feed.innerHTML='<div class=\"empty\">Memuat aktivitas teman...</div>';\n  try{\n    const result=await api(\"/friends/activity?limit=24\");\n    const rows=Array.isArray(result.activities)?result.activities:[];\n    if(!rows.length){\n      feed.innerHTML='<div class=\"empty\">Belum ada aktivitas teman yang bisa dibagikan. Riwayat privat dan tontonan dari room private tidak ditampilkan.</div>';\n      return;\n    }\n    feed.innerHTML=rows.map(item=>{\n      const videoId=String(item.video_id||\"\");\n      if(!/^[A-Za-z0-9_-]{11}$/.test(videoId))return \"\";\n      const title=String(item.video_title||\"\").trim()||(\"Video YouTube · \"+videoId);\n      const active=item.activity_state===\"watching\";\n      const rawTime=String(item.ended_at||item.started_at||\"\");\n      const stamp=new Date(rawTime.includes(\"T\")?rawTime:rawTime.replace(\" \",\"T\")+\"Z\");\n      const when=Number.isNaN(stamp.getTime())?\"Waktu tidak tersedia\":stamp.toLocaleString(\"id-ID\",{day:\"2-digit\",month:\"short\",hour:\"2-digit\",minute:\"2-digit\"});\n      const avatar=item.avatar_url?'<img src=\"'+esc(item.avatar_url)+'\" alt=\"\">':esc(initials(item.display_name));\n      const thumbnail=\"https://i.ytimg.com/vi/\"+encodeURIComponent(videoId)+\"/hqdefault.jpg\";\n      return '<article class=\"activity-card\"><div class=\"activity-person-row\"><button type=\"button\" class=\"activity-person\" data-activity-profile=\"'+esc(item.friend_tag)+'\"><span class=\"activity-avatar\">'+avatar+'</span><span><strong>'+esc(item.display_name)+'</strong><small>'+esc(item.friend_tag)+'</small></span></button><span class=\"activity-status '+(active?\"watching\":\"\")+'\">'+(active?\"SEDANG MENONTON\":\"TERAKHIR MENONTON\")+'</span></div><a class=\"activity-video\" href=\"https://www.youtube.com/watch?v='+encodeURIComponent(videoId)+'\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"activity-thumb\"><img src=\"'+thumbnail+'\" alt=\"\" loading=\"lazy\"></span><span class=\"activity-details\"><strong class=\"activity-title\">'+esc(title)+'</strong><small class=\"activity-room\">'+esc(item.room_title||\"Room publik\")+'</small><span class=\"activity-meta\">'+esc(when)+' · '+(active?\"Berlangsung \"+esc(duration(item.duration_seconds)):\"Durasi \"+esc(duration(item.duration_seconds)))+'</span></span></a></article>';\n    }).join(\"\")||'<div class=\"empty\">Tidak ada aktivitas publik yang dapat ditampilkan saat ini.</div>';\n    feed.querySelectorAll(\"[data-activity-profile]\").forEach(button=>button.onclick=()=>viewProfile(button.dataset.activityProfile));\n  }catch(error){\n    feed.innerHTML='<div class=\"empty\">Gagal memuat aktivitas: '+esc(error.message)+'<br><button type=\"button\" class=\"btn ghost\" id=\"retryActivity\" style=\"margin-top:10px\">↻ Coba lagi</button></div>';\n    $(\"#retryActivity\")?.addEventListener(\"click\",loadFriendActivity);\n  }\n}\nfunction about(){\n  $(\"#content\").innerHTML='<section class=\"developer-page\">'+\n    '<header class=\"developer-heading\"><div><div class=\"eyebrow\">THE PEOPLE BEHIND THE ROOM</div><h1>Dibuat untuk momen yang dibagi bersama.</h1><p>Watch Together adalah proyek independen yang dikembangkan oleh Narevv untuk membuat pengalaman menonton jarak jauh terasa lebih dekat, akrab, dan menyenangkan.</p></div><div class=\"developer-monogram\">N<span>✦</span></div></header>'+\n    '<section class=\"developer-profile-card\"><div class=\"developer-profile-top\"><div class=\"developer-avatar\">N</div><div><span class=\"eyebrow\">DEVELOPER / CREATOR</span><h2>Narevv</h2><p>Perancang ide, pengembang, dan pengelola proyek Watch Together.</p></div><a class=\"btn primary\" href=\"https://www.youtube.com/@narevvsky\" target=\"_blank\" rel=\"noopener noreferrer\">▶ YouTube Narevv ↗</a></div><div class=\"developer-channel\">@narevvsky · Kanal YouTube resmi</div></section>'+\n    '<div class=\"developer-grid\"><section class=\"developer-card developer-purpose\"><span class=\"developer-card-icon\">✦</span><span class=\"eyebrow\">WHY THIS EXISTS</span><h2>Jarak seharusnya tidak menghalangi kebersamaan.</h2><p>Ide Watch Together sederhana: teman dapat berkumpul di satu ruang digital, memilih tontonan, berbicara, dan menciptakan momen bersama tanpa harus berada di lokasi yang sama.</p><p>Proyek ini tidak dibangun untuk mengejar banyaknya fitur semata. Fokusnya adalah membuat fitur inti—masuk akun, menemukan teman, mengirim pesan, dan menonton bersama—terasa jelas serta bisa diandalkan.</p></section>'+\n    '<section class=\"developer-card\"><span class=\"eyebrow\">DESIGN PRINCIPLES</span><h2>Prinsip pengembangan</h2><ul class=\"developer-principles\"><li><b>Utamakan fungsi.</b><span>Setiap tombol harus punya tujuan dan hasil yang jelas.</span></li><li><b>Privasi bukan dekorasi.</b><span>Profil, riwayat, dan aktivitas mengikuti pengaturan visibilitas.</span></li><li><b>Mobile-first.</b><span>Pengalaman harus nyaman dipakai dari layar ponsel.</span></li><li><b>Jujur soal status.</b><span>Fitur yang belum tersedia tidak akan ditampilkan seolah sudah bekerja.</span></li><li><b>Perbaikan berkelanjutan.</b><span>Bug dan masukan pengguna menjadi dasar pembaruan.</span></li></ul></section></div>'+\n    '<section class=\"developer-card developer-features\"><div class=\"developer-section-head\"><div><span class=\"eyebrow\">WHAT YOU CAN USE TODAY</span><h2>Fitur yang sudah tersedia</h2></div></div><div class=\"developer-feature-grid\"><article><b>01 · Watch room</b><p>Buat room publik atau privat, undang teman, dan tonton video YouTube bersama dengan sinkronisasi pemutar.</p></article><article><b>02 · Teman & Friend Tag</b><p>Temukan akun melalui Friend Tag, kelola permintaan pertemanan, dan lihat status online berdasarkan heartbeat sesi.</p></article><article><b>03 · Pesan pribadi</b><p>Chat dua akun, cari pesan, kirim stiker, gunakan reaksi emoji, atur warna bubble, dan lihat tanda pesan dibaca.</p></article><article><b>04 · Room chat</b><p>Berkomunikasi dengan peserta room, kirim stiker ekspresif, gunakan pemantik obrolan, dan pilih warna bubble. Pesan diperbarui melalui realtime dengan polling sebagai cadangan.</p></article><article><b>05 · Profil & riwayat</b><p>Atur nama, bio, avatar, cover, status, privasi profil, serta visibilitas riwayat menonton.</p></article><article><b>06 · Aktivitas sosial</b><p>Lihat aktivitas tontonan teman yang memilih membagikan riwayatnya. Room privat tidak ditampilkan di feed aktivitas publik.</p></article><article><b>07 · Notifikasi browser</b><p>Notifikasi pesan baru melalui Service Worker ketika tab masih berjalan di latar belakang. Push ketika browser ditutup masih membutuhkan layanan push server.</p></article></div></section>'+\n    '<section class=\"developer-grid\"><article class=\"developer-card\"><span class=\"eyebrow\">TRANSPARENCY</span><h2>Hal yang sedang dibangun</h2><p>Beberapa ide masih membutuhkan infrastruktur tambahan dan pengujian sebelum layak diaktifkan.</p><ul class=\"developer-roadmap\"><li><span class=\"roadmap-status planned\">Dalam rencana</span><b>Berbagi foto di chat</b><small>Membutuhkan penyimpanan file privat, validasi jenis file, dan batas ukuran.</small></li><li><span class=\"roadmap-status planned\">Dalam rencana</span><b>Web Push ketika browser ditutup</b><small>Notifikasi di latar belakang sudah memakai Service Worker. Agar pesan tetap masuk ketika situs ditutup, perlu subscription Push API, kunci VAPID, dan pengiriman push server.</small></li><li><span class=\"roadmap-status progress\">Sudah tersedia</span><b>Tampilan chat personal</b><small>Pilih palet Terracotta, Sage, Coastal, atau Honey. Pilihan tersimpan di perangkat ini.</small></li><li><span class=\"roadmap-status progress\">Sudah tersedia</span><b>Stiker dan pemantik obrolan</b><small>Gunakan stiker room dan pertanyaan ringan untuk memulai diskusi selama nobar.</small></li></ul></article><article class=\"developer-card developer-thanks\"><span class=\"eyebrow\">COMMUNITY</span><h2>Terima kasih sudah ikut membangun.</h2><p>Masukan dari pengguna dan teman yang mencoba website ini membantu menemukan masalah yang tidak selalu terlihat saat pengembangan sendiri.</p><p>Laporkan bug dengan menyertakan halaman, langkah yang dilakukan, dan hasil yang muncul. Jangan kirim kata sandi atau data pribadi.</p><a class=\"btn primary\" href=\"https://www.youtube.com/@narevvsky\" target=\"_blank\" rel=\"noopener noreferrer\">Ikuti Narevv di YouTube ↗</a></article></section>'+\n    '<footer class=\"developer-footer\"><strong>WATCH TOGETHER</strong><span>Dikembangkan dengan tujuan: membuat jarak terasa lebih dekat.</span><small>Creator & developer: Narevv · YouTube @narevvsky</small></footer></section>';\n}\nfunction home(){\n  const c=$(\"#content\");\n  c.innerHTML='<section class=\"dashboard-page\">'+\n    '<header class=\"dashboard-heading\"><div><div class=\"eyebrow\">WATCH TOGETHER · YOUR SPACE</div><h1>Halo, '+esc(S.me.display_name)+' 👋</h1><p>Rencanakan tontonan malam ini. Temanmu, room aktif, dan riwayat ada di satu tempat.</p></div><button id=\"myProfile\" class=\"btn\">Lihat profil ↗</button></header>'+\n    '<section class=\"dashboard-hero\"><div class=\"dashboard-hero-copy\"><span class=\"eyebrow\">A GOOD NIGHT STARTS HERE</span><h2>Malam ini, nonton bareng apa?</h2><p>Buat room sendiri, undang teman, atau gabung ke room yang sudah berjalan.</p><button id=\"heroCreate\" class=\"btn primary\">＋ Buat room</button></div><div class=\"dashboard-illustration\" aria-hidden=\"true\"><span class=\"illustration-sun\"></span><span class=\"illustration-screen\">▶</span><span class=\"illustration-popcorn\">🍿</span><span class=\"illustration-leaf\">✦</span></div></section>'+\n    '<section class=\"dashboard-join\"><div><strong>Punya kode room?</strong><small>Masukkan ID room publik untuk langsung bergabung.</small></div><div class=\"dashboard-join-form\"><input id=\"dashboardRoomCode\" class=\"search\" maxlength=\"80\" placeholder=\"Masukkan kode / ID room\" aria-label=\"Kode room\"><button id=\"dashboardJoin\" class=\"btn\">Gabung →</button></div></section>'+\n    '<div class=\"dashboard-columns\"><main class=\"dashboard-main\">'+\n      '<div class=\"dashboard-stats\" id=\"stats\"><article class=\"dashboard-stat\"><small>Sesi nobar</small><strong>—</strong></article><article class=\"dashboard-stat\"><small>Waktu bersama</small><strong>—</strong></article><article class=\"dashboard-stat\"><small>Teman</small><strong>'+S.friends.length+'</strong></article></div>'+\n      '<section class=\"dashboard-section\"><div class=\"dashboard-section-head\"><div><span class=\"eyebrow\">OPEN ROOMS</span><h2>Sedang berlangsung</h2></div><button id=\"refresh\" class=\"text-link\">Segarkan ↻</button></div><div id=\"rooms\" class=\"dashboard-room-grid\"><div class=\"empty\">Memuat room...</div></div></section>'+\n      '<section class=\"dashboard-section\"><div class=\"dashboard-section-head\"><div><span class=\"eyebrow\">YOUR WATCH JOURNEY</span><h2>Lanjutkan kebersamaan</h2></div><button id=\"historyLink\" class=\"text-link\">Lihat semua →</button></div><div class=\"dashboard-history panel\" id=\"history\">Memuat riwayat...</div></section>'+\n    '</main><aside class=\"dashboard-rail\">'+\n      '<section class=\"dashboard-panel\"><div class=\"dashboard-panel-head\"><h3>Teman online</h3><span id=\"onlineFriendCount\" class=\"count-chip\">0</span></div><div id=\"homeOnlineFriends\" class=\"dashboard-friend-list\"><div class=\"empty compact\">Memuat teman...</div></div><button id=\"allFriends\" class=\"dashboard-panel-link\">Lihat semua teman →</button></section>'+\n      '<section class=\"dashboard-panel\"><div class=\"dashboard-panel-head\"><h3>Aktivitas teman</h3><span class=\"panel-icon\">↗</span></div><div id=\"homeActivity\" class=\"dashboard-activity-list\"><div class=\"empty compact\">Memuat aktivitas...</div></div><button id=\"allActivity\" class=\"dashboard-panel-link\">Lihat aktivitas →</button></section>'+\n      '<section class=\"dashboard-note\"><span>✦</span><div><strong>Ruang kecil, momen besar.</strong><p>Jangan lupa ajak temanmu sebelum mulai menonton.</p></div></section>'+\n    '</aside></div></section>';\n  $(\"#myProfile\").onclick=()=>go(\"profile\");\n  $(\"#heroCreate\").onclick=createRoomDialog;\n  $(\"#refresh\").onclick=roomCards;\n  $(\"#historyLink\").onclick=()=>go(\"profile\");\n  $(\"#allFriends\").onclick=()=>go(\"friends\");\n  $(\"#allActivity\").onclick=()=>go(\"activity\");\n  $(\"#dashboardJoin\").onclick=()=>{const value=$(\"#dashboardRoomCode\").value.trim();if(!value)return notice(\"Masukkan ID room terlebih dahulu.\");joinRoom(value)};\n  $(\"#dashboardRoomCode\").onkeydown=e=>{if(e.key===\"Enter\")$(\"#dashboardJoin\").click()};\n  roomCards();loadStats();loadHomeSocial();\n}\nasync function loadHomeSocial(){\n  const friendsBox=$(\"#homeOnlineFriends\"),activityBox=$(\"#homeActivity\");\n  if(!friendsBox||!activityBox)return;\n  try{\n    const [friendData,activityData]=await Promise.all([api(\"/friends\"),api(\"/friends/activity?limit=4\")]);\n    const rows=Array.isArray(friendData.friends)?friendData.friends:[];\n    const online=rows.filter(p=>p.presence===\"online\");\n    $(\"#onlineFriendCount\").textContent=String(online.length);\n    friendsBox.innerHTML=online.length?online.slice(0,6).map(p=>'<button type=\"button\" class=\"dashboard-friend\" data-home-dm=\"'+esc(p.user_id)+'\"><span class=\"dashboard-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"dashboard-friend-meta\"><strong>'+esc(p.display_name)+'</strong><small>Online sekarang</small></span><i class=\"presence online\"></i></button>').join(\"\"):'<div class=\"empty compact\">Belum ada teman yang online. Kirim pesan saat mereka kembali.</div>';\n    friendsBox.querySelectorAll(\"[data-home-dm]\").forEach(b=>b.onclick=()=>{S.peer=b.dataset.homeDm;go(\"messages\")});\n    const activity=Array.isArray(activityData.activities)?activityData.activities:[];\n    activityBox.innerHTML=activity.length?activity.map(item=>{\n      const title=String(item.video_title||\"Tontonan baru\");\n      const active=item.activity_state===\"watching\";\n      const stamp=String(item.ended_at||item.started_at||\"\");\n      const date=new Date(stamp.includes(\"T\")?stamp:stamp.replace(\" \",\"T\")+\"Z\");\n      const when=Number.isNaN(date.getTime())?\"Baru-baru ini\":date.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",hour:\"2-digit\",minute:\"2-digit\"});\n      return '<button type=\"button\" class=\"dashboard-activity\" data-home-profile=\"'+esc(item.friend_tag)+'\"><span class=\"activity-dot '+(active?\"live\":\"\")+'\"></span><span><strong>'+esc(item.display_name)+'</strong><small>'+(active?\"sedang menonton \":\"terakhir menonton \")+esc(title)+'</small><time>'+esc(when)+'</time></span></button>';\n    }).join(\"\"):'<div class=\"empty compact\">Belum ada aktivitas teman yang dibagikan.</div>';\n    activityBox.querySelectorAll(\"[data-home-profile]\").forEach(b=>b.onclick=()=>viewProfile(b.dataset.homeProfile));\n  }catch(error){\n    friendsBox.innerHTML='<div class=\"empty compact\">Tidak dapat memuat status teman.</div>';\n    activityBox.innerHTML='<div class=\"empty compact\">Aktivitas belum dapat dimuat.</div>';\n  }\n}\nasync function roomCards(){try{const r=await api(\"/rooms\"),all=[...(r.myRooms||[]),...(r.publicRooms||[]).filter(x=>!(r.myRooms||[]).some(y=>y.id===x.id))];$(\"#rooms\").innerHTML=all.length?all.slice(0,9).map(x=>'<article class=\"card\" data-room=\"'+esc(x.id)+'\"><div class=\"thumb\"><img src=\"https://i.ytimg.com/vi/'+esc(x.video_id)+'/hqdefault.jpg\"><b>▶</b></div><div class=\"card-info\"><strong>'+esc(x.title)+'</strong><div class=\"meta-row\"><span>'+esc(x.host_name||\"Host\")+' · '+x.participant_count+' orang</span><span class=\"pill\">'+x.visibility+'</span></div></div></article>').join(\"\"):'<div class=\"empty\">Belum ada room. Buat yang pertama!</div>';$(\"#rooms\").querySelectorAll(\"[data-room]\").forEach(b=>b.onclick=()=>joinRoom(b.dataset.room))}catch(e){$(\"#rooms\").textContent=e.message}}\nasync function loadStats(){try{const [s,h]=await Promise.all([api(\"/stats\"),api(\"/history\")]);$(\"#stats\").innerHTML='<article class=\"dashboard-stat\"><small>Sesi nobar</small><strong>'+s.sessions+'</strong></article><article class=\"dashboard-stat\"><small>Waktu bersama</small><strong>'+duration(s.watchSeconds)+'</strong></article><article class=\"dashboard-stat\"><small>Teman</small><strong>'+s.friends+'</strong></article>';$(\"#history\").innerHTML=h.sessions.slice(0,5).map(x=>'<div style=\"display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line)\"><strong>'+esc(x.room_title)+'</strong><span class=\"pill\">'+duration(x.duration_seconds)+'</span></div>').join(\"\")||\"Belum ada riwayat.\"}catch{}}\nfunction profile(p){const own=p.user_id===S.me.user_id;$(\"#content\").innerHTML='<div class=\"welcome\"><div><div class=\"eyebrow\">IDENTITY / PROFILE</div><h1>'+(own?\"Profil kamu\":\"Profil pengguna\")+'</h1><p>Ruang personal yang menggambarkan identitas dan perjalanan nobarmu.</p></div></div><div class=\"cover\" id=\"cover\"></div><section class=\"profile\"><div class=\"profile-top\"><div class=\"avatar avatar-xl\" id=\"avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</div><div class=\"ident\"><h1>'+esc(p.display_name)+'</h1><div class=\"tag\">'+esc(p.friend_tag)+' · <span style=\"color:'+(p.presence===\"online\"?\"var(--green)\":\"var(--muted)\")+'\">● '+esc(p.presence)+'</span></div></div><div class=\"actions\">'+(own?'<button class=\"btn primary\" id=\"editProfile\">✎ Edit profil</button>':'<button class=\"btn\" id=\"addProfileFriend\">＋ Tambah teman</button><button class=\"btn ghost\" id=\"profileMessage\">✉ Pesan</button>')+'</div></div><p class=\"bio\">'+esc(p.bio||\"Belum ada bio. Tambahkan sedikit cerita tentang dirimu.\")+'</p><div class=\"profile-stats\" id=\"profileStats\"><div class=\"profile-stat\"><strong>—</strong><small>Sesi nobar</small></div><div class=\"profile-stat\"><strong>—</strong><small>Waktu bersama</small></div><div class=\"profile-stat\"><strong>—</strong><small>Teman</small></div></div></section><div class=\"profile-lower\"><section class=\"panel\"><h3>✦ Tentang pengguna</h3><div class=\"muted\" style=\"font-size:12px;line-height:1.9\">Username: <b style=\"color:white\">'+esc(p.username)+'</b><br>Friend Tag: <b style=\"color:white\">'+esc(p.friend_tag)+'</b><br>Privasi profil: <b style=\"color:white\">'+esc(p.profile_visibility)+'</b></div></section><section class=\"panel\"><h3>⌁ Watch history</h3><div id=\"profileHistory\" class=\"muted\" style=\"font-size:12px\">Riwayat mengikuti pengaturan privasi.</div></section></div>';\nif(p.cover_url)$(\"#cover\").style.backgroundImage='linear-gradient(0deg,#0f1425aa,transparent),url(\"'+p.cover_url+'\")';if(own){$(\"#editProfile\").onclick=()=>editProfile(p);ownStats()}else{$(\"#addProfileFriend\").onclick=()=>addFriend(p.friend_tag);$(\"#profileMessage\").onclick=()=>{S.peer=p.user_id;go(\"messages\")};if(S.viewData){profileStats(S.viewData)}}\n}\nasync function ownStats(){try{const [s,h]=await Promise.all([api(\"/stats\"),api(\"/history\")]);profileStats({stats:s,history:h.sessions})}catch{}}\nfunction profileStats(r){if(r.stats)$(\"#profileStats\").innerHTML='<div class=\"profile-stat\"><strong>'+r.stats.sessions+'</strong><small>Sesi nobar</small></div><div class=\"profile-stat\"><strong>'+duration(r.stats.watchSeconds)+'</strong><small>Waktu bersama</small></div><div class=\"profile-stat\"><strong>'+r.stats.friends+'</strong><small>Teman</small></div>';$(\"#profileHistory\").innerHTML=(r.history||[]).slice(0,5).map(x=>'<div style=\"padding:7px 0;border-bottom:1px solid var(--line)\">'+esc(x.room_title)+' <span style=\"float:right;color:#b9adff\">'+duration(x.duration_seconds)+'</span></div>').join(\"\")||\"Belum ada riwayat publik.\"}\nfunction editProfile(p){$(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"editOverlay\"><div class=\"auth-card\" style=\"width:min(100%,650px);max-height:92vh;overflow:auto\"><div class=\"eyebrow\">PERSONALIZE YOUR SPACE</div><h2 style=\"font:700 24px Space Grotesk;margin:7px 0 16px\">Edit profil</h2><form id=\"editForm\" class=\"edit-grid\"><div class=\"field wide\"><label>Nama tampilan</label><input name=\"displayName\" maxlength=\"40\" required value=\"'+esc(p.display_name)+'\"></div><div class=\"field wide\"><label>Bio</label><textarea name=\"bio\" maxlength=\"240\">'+esc(p.bio)+'</textarea></div><div class=\"field\"><label>Avatar URL</label><input name=\"avatarUrl\" type=\"url\" value=\"'+esc(p.avatar_url)+'\" placeholder=\"https://...\"></div><div class=\"field\"><label>Cover / Banner URL</label><input name=\"coverUrl\" type=\"url\" value=\"'+esc(p.cover_url)+'\" placeholder=\"https://...\"></div><div class=\"field\"><label>Status</label><select name=\"presence\"><option value=\"online\">Online</option><option value=\"away\">Away</option><option value=\"offline\">Offline</option></select></div><div class=\"field\"><label>Visibilitas profil</label><select name=\"profileVisibility\"><option value=\"public\">Publik</option><option value=\"friends\">Teman saja</option><option value=\"private\">Privat</option></select></div><div class=\"field wide\"><label>Visibilitas riwayat</label><select name=\"historyVisibility\"><option value=\"public\">Publik</option><option value=\"friends\">Teman saja</option><option value=\"private\">Privat</option></select></div><div class=\"wide\" style=\"display:flex;justify-content:flex-end;gap:8px\"><button type=\"button\" id=\"cancelEdit\" class=\"btn\">Batal</button><button class=\"btn primary\">Simpan perubahan</button></div></form><div class=\"note\">Upload file belum tersedia; saat ini gunakan URL gambar HTTPS yang didukung. Jangan masukkan data pribadi sensitif ke bio.</div></div></div>';const f=$(\"#editForm\");f.elements.presence.value=p.presence;f.elements.profileVisibility.value=p.profile_visibility;f.elements.historyVisibility.value=p.history_visibility;$(\"#cancelEdit\").onclick=()=>$(\"#modal\").innerHTML=\"\";f.onsubmit=async e=>{e.preventDefault();try{const r=await api(\"/profile\",{method:\"PATCH\",body:JSON.stringify(Object.fromEntries(new FormData(f).entries()))});S.me=r.user;$(\"#modal\").innerHTML=\"\";$(\"#sideName\").textContent=S.me.display_name;$(\"#sideTag\").textContent=S.me.friend_tag;profile(S.me);notice(\"Profil berhasil diperbarui.\")}catch(x){notice(x.message)}}}\nfunction friendPage(){const c=$(\"#content\");c.innerHTML='<div class=\"welcome\"><div><div class=\"eyebrow\">YOUR CIRCLE</div><h1>Teman & koneksi</h1><p>Temukan teman lewat Friend Tag unik mereka.</p></div></div><section class=\"panel\" style=\"margin-bottom:16px\"><h3>＋ Tambahkan teman</h3><div style=\"display:flex;gap:8px;max-width:560px\"><input id=\"friendTag\" class=\"search\" placeholder=\"contoh: narev#4821\"><button class=\"btn primary\" id=\"findFriend\">Cari</button></div><div id=\"searchResult\" style=\"margin-top:12px\"></div></section><div class=\"profile-lower\"><section class=\"panel\"><h3>Temanmu ('+S.friends.length+')</h3><div class=\"people\" id=\"people\">'+S.friends.map(personCard).join(\"\")+'</div></section><section class=\"panel\"><h3>Permintaan masuk</h3><div id=\"requests\">Memuat...</div></section></div>';$(\"#findFriend\").onclick=()=>searchUser($(\"#friendTag\").value.trim());$(\"#friendTag\").onkeydown=e=>{if(e.key===\"Enter\")searchUser(e.target.value.trim())};$(\"#people\").querySelectorAll(\"[data-tag]\").forEach(b=>b.onclick=()=>viewProfile(b.dataset.tag));requests()}\nfunction personCard(p){\n  const state=p.presence===\"online\"?\"online\":p.presence===\"away\"?\"away\":\"offline\";\n  const stateLabel=state===\"online\"?\"Online\":state===\"away\"?\"Sedang tidak aktif\":\"Offline\";\n  return '<button type=\"button\" class=\"person-card\" data-tag=\"'+esc(p.friend_tag)+'\"><span class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"person-card-meta\"><b>'+esc(p.display_name)+'</b><small>'+esc(p.friend_tag)+'</small></span><span class=\"presence '+state+'\" title=\"'+stateLabel+'\" aria-label=\"'+stateLabel+'\"></span></button>';\n}\n\nasync function searchUser(tag){if(!tag)return notice(\"Masukkan Friend Tag lengkap.\");try{const r=await api(\"/users/search?tag=\"+encodeURIComponent(tag));$(\"#searchResult\").innerHTML=r.users.length?r.users.map(p=>'<div class=\"person-card\"><div class=\"mini\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\">':esc(initials(p.display_name)))+'</div><div style=\"flex:1\"><b>'+esc(p.display_name)+'</b><small class=\"muted\" style=\"display:block\">'+esc(p.friend_tag)+'</small></div><button class=\"btn primary\" data-add=\"'+esc(p.friend_tag)+'\">＋ Tambah</button></div>').join(\"\"):\"<div class=muted>Friend Tag tidak ditemukan.</div>\";$(\"#searchResult\").querySelectorAll(\"[data-add]\").forEach(b=>b.onclick=()=>addFriend(b.dataset.add))}catch(e){notice(e.message)}}\nasync function addFriend(tag){try{await api(\"/friend-requests\",{method:\"POST\",body:JSON.stringify({friendTag:tag})});notice(\"Permintaan pertemanan dikirim.\")}catch(e){notice(e.message)}}\nasync function requests(){try{const r=await api(\"/friend-requests\");$(\"#requests\").innerHTML=r.requests.length?r.requests.map(p=>'<div class=\"person-card\" style=\"margin-bottom:8px\"><div class=\"mini\">'+esc(initials(p.display_name))+'</div><div style=\"flex:1\"><b>'+esc(p.display_name)+'</b><small class=\"muted\" style=\"display:block\">'+esc(p.friend_tag)+'</small></div><button class=\"btn primary\" data-accept=\"'+p.id+'\">✓</button></div>').join(\"\"):\"<span class=muted>Tidak ada permintaan baru.</span>\";$(\"#requests\").querySelectorAll(\"[data-accept]\").forEach(b=>b.onclick=async()=>{try{await api(\"/friend-requests/\"+b.dataset.accept+\"/accept\",{method:\"POST\",body:\"{}\"});await friends();go(\"friends\");notice(\"Teman ditambahkan.\")}catch(e){notice(e.message)}})}catch(e){$(\"#requests\").textContent=e.message}}\nasync function viewProfile(tag){try{const r=await api(\"/profiles/\"+encodeURIComponent(tag));S.viewData=r;S.viewTag=tag;S.screen=\"profile\";document.querySelectorAll(\"[data-screen]\").forEach(b=>b.classList.remove(\"active\"));profile(r.profile);profileStats(r)}catch(e){notice(e.message)}}\nfunction messages(){\n  stopDm();dmFocusMessageId=\"\";dmSearchOpen=false;\n  const c=$(\"#content\");\n  const selected=S.friends.find(p=>p.user_id===S.peer);\n  c.innerHTML='<div class=\"dm-page\"><section class=\"dm-intro\"><div><div class=\"eyebrow\">PRIVATE CONVERSATIONS</div><h1>Pesan</h1><p>Chat pribadi dengan teman-temanmu.</p></div><button id=\"enableBrowserNotifications\" type=\"button\" class=\"btn ghost\">Aktifkan notifikasi</button></section><div class=\"dm-shell '+(selected?\"is-chat-open\":\"\")+'\"><aside class=\"dm-sidebar\"><div class=\"dm-sidebar-head\"><div><div class=\"eyebrow\">YOUR CONTACTS</div><h2>Semua percakapan</h2></div><span class=\"dm-count\">'+S.friends.length+'</span></div><label class=\"dm-search-wrap\"><span>⌕</span><input id=\"dmFilter\" type=\"search\" placeholder=\"Cari teman...\" autocomplete=\"off\" aria-label=\"Cari teman untuk mengirim pesan\"></label><div class=\"dm-friend-list\" id=\"dmFriends\"></div></aside><section class=\"dm-window\"><header id=\"dmHeader\" class=\"dm-header\"><div class=\"dm-header-person\"><div class=\"dm-header-avatar\">✉</div><div class=\"dm-header-info\"><strong>Pilih teman</strong><small>Pilih kontak untuk memulai percakapan</small></div></div></header><section id=\"dmSearchPanel\" class=\"dm-search-panel hidden\"><form id=\"dmSearchForm\" class=\"dm-search-form\"><input id=\"dmMessageSearch\" type=\"search\" minlength=\"2\" maxlength=\"80\" autocomplete=\"off\" placeholder=\"Cari isi pesan (min. 2 karakter)...\" aria-label=\"Cari pesan dalam percakapan\"><button class=\"btn primary\" type=\"submit\">Cari</button><button class=\"btn ghost\" type=\"button\" id=\"dmSearchClose\" aria-label=\"Tutup pencarian\">×</button></form><div id=\"dmSearchResults\" class=\"dm-search-results\" aria-live=\"polite\"></div></section><div class=\"dm-stream\" id=\"dmStream\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\"><div class=\"dm-empty\">Pilih teman dari daftar untuk membuka percakapan.</div></div><div class=\"dm-sticker-panel hidden\" id=\"dmStickerPanel\" aria-label=\"Pilih stiker\"><div class=\"dm-sticker-heading\"><strong>Stiker</strong><small>Paket ekspresi · siap dikirim</small></div><div class=\"dm-sticker-grid\">'+DM_STICKERS.map(s=>'<button type=\"button\" class=\"dm-sticker-option\" data-sticker=\"'+esc(s.id)+'\" aria-label=\"'+esc(s.label)+'\"><span>'+s.emoji+'</span><small>'+esc(s.label)+'</small></button>').join(\"\")+'</div></div><form id=\"dmForm\" class=\"dm-compose\"><button type=\"button\" class=\"dm-sticker-toggle\" id=\"dmStickerToggle\" aria-label=\"Buka stiker\" aria-expanded=\"false\">☺</button><label class=\"dm-compose-field\"><input id=\"dmInput\" placeholder=\"Ketik pesan...\" maxlength=\"2000\" autocomplete=\"off\" disabled aria-label=\"Ketik pesan\"></label><button class=\"dm-send\" type=\"submit\" id=\"dmSend\" disabled aria-label=\"Kirim pesan\">➤</button></form></section></div></div>';\n  const list=$(\"#dmFriends\");\n  if(!S.friends.length)list.innerHTML='<div class=\"dm-no-friends\">Belum ada teman.<br>Tambahkan teman terlebih dahulu untuk mulai mengobrol.</div>';\n  else list.innerHTML=S.friends.map(p=>{\n    const last= p.last_message ? (String(p.last_message_sender_id)===String(S.me.user_id)?\"Kamu: \":\"\")+p.last_message : p.friend_tag;\n    const stamp=p.last_message_at?new Date(String(p.last_message_at).replace(\" \",\"T\")+\"Z\"):null;\n    const time=stamp&&!Number.isNaN(stamp.getTime())?stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"}):\"\";\n    const unread=Math.max(0,Number(p.unread_count)||0);\n    return '<button type=\"button\" data-peer=\"'+esc(p.user_id)+'\" class=\"dm-friend '+(S.peer===p.user_id?\"active\":\"\")+'\"><span class=\"dm-friend-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"dm-friend-info\"><strong>'+esc(p.display_name)+'</strong><small class=\"dm-friend-tag\">'+esc(p.friend_tag)+'</small><small class=\"dm-preview\">'+esc(last)+'</small></span><span class=\"dm-friend-side\"><time>'+esc(time)+'</time>'+(unread?'<span class=\"dm-unread-count\" aria-label=\"'+unread+' pesan belum dibaca\">'+(unread>99?\"99+\":unread)+'</span>':'')+'<i class=\"dm-friend-state '+(p.presence===\"online\"?\"online\":\"\")+'\" title=\"'+esc(p.presence)+'\"></i></span></button>';\n  }).join(\"\");\n  list.querySelectorAll(\"[data-peer]\").forEach(b=>b.onclick=()=>{dmFocusMessageId=\"\";dmSearchOpen=false;S.peer=b.dataset.peer;messages()});\n  $(\"#dmFilter\").oninput=e=>{\n    const query=e.target.value.trim().toLowerCase();\n    list.querySelectorAll(\"[data-peer]\").forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(query)});\n  };\n  $(\"#dmForm\").onsubmit=dmSend;\n  $(\"#dmStickerToggle\").onclick=()=>{\n    const panel=$(\"#dmStickerPanel\"),button=$(\"#dmStickerToggle\");\n    panel.classList.toggle(\"hidden\");\n    button.setAttribute(\"aria-expanded\",String(!panel.classList.contains(\"hidden\")));\n  };\n  $(\"#dmStickerPanel\").querySelectorAll(\"[data-sticker]\").forEach(b=>b.onclick=()=>dmSendSticker(b.dataset.sticker,b));\n  if(S.peer)dmLoad();\n}\nfunction listUnreadBadge(peerId){const row=Array.from(document.querySelectorAll(\"#dmFriends [data-peer]\")).find(x=>x.dataset.peer===peerId);return row?.querySelector(\".dm-unread-count\")||null}\nfunction stopDm(){clearInterval(S.dmPoll);S.dmPoll=null}\nasync function dmLoad(){\n  const aroundId=dmFocusMessageId;\n  const peerId=S.peer;\n  const p=S.friends.find(x=>x.user_id===peerId);\n  if(!p||S.screen!==\"messages\")return;\n  const stream=$(\"#dmStream\");\n  const input=$(\"#dmInput\");\n  const send=$(\"#dmSend\");\n  if(!stream||!input||!send)return;\n  const nearBottom=stream.scrollHeight-stream.scrollTop-stream.clientHeight<90;\n  $(\"#dmHeader\").innerHTML='<button type=\"button\" id=\"dmBack\" class=\"dm-back\" aria-label=\"Kembali ke daftar chat\">←</button><div class=\"dm-header-person\"><div class=\"dm-header-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</div><div class=\"dm-header-info\"><strong>'+esc(p.display_name)+'</strong><small>'+esc(p.friend_tag)+' · Percakapan pribadi</small></div></div><div class=\"dm-header-actions\"> <button type=\"button\" id=\"dmSearchToggle\" class=\"btn ghost\" aria-label=\"Cari pesan\" title=\"Cari pesan\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.8\" cy=\"10.8\" r=\"6.4\"></circle><path d=\"m16 16 4.4 4.4\"></path></svg></button> <button type=\"button\" id=\"dmThemeToggle\" class=\"btn ghost\" aria-label=\"Ubah warna chat\" title=\"Ubah warna chat\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3.5a8.5 8.5 0 1 0 0 17h1.2a2.1 2.1 0 0 0 1.4-3.7 1.5 1.5 0 0 1 1-2.6h1.1A4.8 4.8 0 0 0 21.5 9c0-3-4.2-5.5-9.5-5.5Z\"></path><path d=\"M7.5 10h.1M10.5 7.5h.1M15 8.5h.1M7.8 14.3h.1\"></path></svg></button> <button id=\"peerProfile\" class=\"btn ghost\" aria-label=\"Lihat profil teman\" title=\"Lihat profil teman\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"3.2\"></circle><path d=\"M5.5 20a6.5 6.5 0 0 1 13 0\"></path></svg></button> </div>';\n  $(\"#dmBack\").onclick=()=>{stopDm();S.peer=null;messages()};\n  $(\"#dmThemeToggle\").onclick=openChatThemePicker;\n  $(\"#peerProfile\").onclick=()=>{stopDm();viewProfile(p.friend_tag)};\n  $(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",String(dmSearchOpen));\n  $(\"#dmSearchToggle\").onclick=()=>{dmSearchOpen=!dmSearchOpen;const panel=$(\"#dmSearchPanel\"),button=$(\"#dmSearchToggle\");panel.classList.toggle(\"hidden\",!dmSearchOpen);button.setAttribute(\"aria-expanded\",String(dmSearchOpen));if(dmSearchOpen){$(\"#dmSearchResults\").textContent=\"Cari isi pesan dalam percakapan ini. Maksimal 50 hasil.\" ;$(\"#dmMessageSearch\").focus()}};\n  $(\"#dmSearchForm\").onsubmit=dmSearchSubmit;\n  $(\"#dmSearchClose\").onclick=()=>{dmSearchOpen=false;$(\"#dmSearchPanel\").classList.add(\"hidden\");$(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",\"false\")};\n  input.disabled=false;\n  send.disabled=false;\n  try{\n    const r=await api(\"/dm?with=\"+encodeURIComponent(peerId)+(aroundId?\"&around=\"+encodeURIComponent(aroundId):\"\"));\n    if(peerId!==S.peer||S.screen!==\"messages\")return;\n    const rows=r.messages||[];\n    if(Number(r.markedReadCount)>0){\n      p.unread_count=0;\n      const unreadBadge=listUnreadBadge(peerId);\n      if(unreadBadge)unreadBadge.remove();\n    }\n    let lastDay=\"\";\n    const content=rows.map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const valid=!Number.isNaN(stamp.getTime());\n      const dayKey=valid?stamp.toLocaleDateString(\"id-ID\"):\"\";\n      const dayLabel=valid?(stamp.toDateString()===new Date().toDateString()?\"Hari ini\":stamp.toDateString()===new Date(Date.now()-86400000).toDateString()?\"Kemarin\":stamp.toLocaleDateString(\"id-ID\",{day:\"numeric\",month:\"long\",year:\"numeric\"})):\"\";\n      const time=valid?stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"}):\"\";\n      const separator=dayKey&&dayKey!==lastDay?'<div class=\"dm-day\">'+esc(dayLabel)+'</div>':\"\";\n      if(dayKey)lastDay=dayKey;\n      const mine=String(m.sender_id)===String(S.me.user_id||S.me.id);\n      const senderName=mine?(S.me.display_name||\"Kamu\"):(m.display_name||p.display_name||\"Teman\");const sender=mine?\"Kamu · \"+senderName:senderName;const senderAvatar=mine?(S.me.avatar_url||\"\"):(m.avatar_url||p.avatar_url||\"\");\n      const sticker=String(m.message_type||\"text\")===\"sticker\"?DM_STICKERS.find(x=>x.id===m.sticker_id):null;\n      const body=sticker?'<div class=\"dm-sticker-message\" role=\"img\" aria-label=\"'+esc(sticker.label)+'\"><span>'+sticker.emoji+'</span><small>'+esc(sticker.label)+'</small></div>':'<div class=\"dm-bubble-text\">'+esc(m.body)+'</div>';\n      const reactions=(Array.isArray(m.reactions)?m.reactions:[]).filter(r=>DM_REACTIONS.includes(r.emoji));\n      const reactionChips=reactions.map(r=>'<button type=\"button\" class=\"dm-reaction '+(r.reacted?\"mine\":\"\")+'\" data-react-message=\"'+esc(m.id)+'\" data-react-emoji=\"'+esc(r.emoji)+'\" aria-pressed=\"'+(r.reacted?\"true\":\"false\")+'\"><span>'+esc(r.emoji)+'</span><small>'+Math.max(0,Number(r.count)||0)+'</small></button>').join(\"\");\n      const reactionChoices=DM_REACTIONS.map(emoji=>'<button type=\"button\" data-react-message=\"'+esc(m.id)+'\" data-react-emoji=\"'+esc(emoji)+'\" aria-label=\"Reaksi '+esc(emoji)+'\">'+esc(emoji)+'</button>').join(\"\");\n      const reactionBar='<div class=\"dm-reactions\">'+reactionChips+'<button type=\"button\" class=\"dm-reaction-add\" data-reaction-toggle=\"'+esc(m.id)+'\" aria-expanded=\"false\" aria-label=\"Tambahkan reaksi\" title=\"Tambahkan reaksi\">☺</button><span class=\"dm-reaction-picker hidden\" data-reaction-picker=\"'+esc(m.id)+'\">'+reactionChoices+'</span></div>';\n      return separator+'<article class=\"dm-bubble '+(mine?\"mine\":\"\")+(sticker?\" is-sticker\":\"\")+'\" data-message-id=\"'+esc(m.id)+'\"><div class=\"dm-bubble-sender\"><span class=\"dm-sender-avatar\">'+(senderAvatar?'<img src=\"'+esc(senderAvatar)+'\" alt=\"\">':esc(initials(senderName)))+'</span><span>'+esc(sender)+'</span></div>'+body+'<div class=\"dm-bubble-meta\"><time>'+esc(time)+'</time>'+(mine?'<span class=\"dm-read-tick\" aria-label=\"'+(m.read_at?\"Dibaca\":\"Terkirim\")+'\" title=\"'+(m.read_at?\"Sudah dibaca\":\"Terkirim\")+'\">'+(m.read_at?\"✓✓\":\"✓\")+'</span>':'')+'</div>'+reactionBar+'</article>';\n    }).join(\"\");\n    stream.innerHTML=content||'<div class=\"dm-empty\">Belum ada pesan di sini.<br>Kirim pesan atau stiker pertama untuk memulai percakapan. 👋</div>';\n    stream.querySelectorAll(\"[data-reaction-toggle]\").forEach(button=>button.onclick=()=>{\n      const messageId=button.dataset.reactionToggle;\n      const picker=Array.from(stream.querySelectorAll(\"[data-reaction-picker]\")).find(x=>x.dataset.reactionPicker===messageId);\n      if(!picker)return;\n      picker.classList.toggle(\"hidden\");\n      button.setAttribute(\"aria-expanded\",String(!picker.classList.contains(\"hidden\")));\n    });\n    stream.querySelectorAll(\"[data-react-message]\").forEach(button=>button.onclick=()=>dmReact(button.dataset.reactMessage,button.dataset.reactEmoji,button));\n    if(aroundId){\n      const target=Array.from(stream.querySelectorAll(\"[data-message-id]\")).find(x=>x.dataset.messageId===aroundId);\n      if(target){target.classList.add(\"dm-search-hit\");target.scrollIntoView({block:\"center\",behavior:\"smooth\"});}\n    }else if(nearBottom)stream.scrollTop=stream.scrollHeight;\n  }catch(e){notice(e.message)}\n  stopDm();\n  if(peerId===S.peer&&S.screen===\"messages\")S.dmPoll=setInterval(dmLoad,3500);\n}\nasync function dmSearchSubmit(e){\n  e.preventDefault();\n  const peerId=S.peer,query=$(\"#dmMessageSearch\").value.trim(),results=$(\"#dmSearchResults\");\n  if(!peerId)return;\n  if(query.length<2){results.innerHTML='<div class=\"dm-search-empty\">Masukkan minimal 2 karakter untuk mencari pesan.</div>';return;}\n  results.textContent=\"Mencari pesan...\";\n  try{\n    const r=await api(\"/dm/search?with=\"+encodeURIComponent(peerId)+\"&q=\"+encodeURIComponent(query));\n    if(peerId!==S.peer||S.screen!==\"messages\")return;\n    const rows=r.messages||[];\n    const peer=S.friends.find(x=>x.user_id===peerId);\n    results.innerHTML=rows.length?rows.map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const time=Number.isNaN(stamp.getTime())?\"\":stamp.toLocaleString(\"id-ID\",{day:\"2-digit\",month:\"short\",hour:\"2-digit\",minute:\"2-digit\"});\n      const sender=String(m.sender_id)===String(S.me.user_id||S.me.id)?\"Kamu\":(m.display_name||peer?.display_name||\"Teman\");\n      return '<button type=\"button\" class=\"dm-search-result\" data-dm-search-result=\"'+esc(m.id)+'\"><strong>'+esc(sender)+' · '+esc(time)+'</strong><small>'+esc(m.body)+'</small></button>';\n    }).join(\"\"):'<div class=\"dm-search-empty\">Tidak ada pesan yang cocok dalam percakapan ini.</div>';\n    results.querySelectorAll(\"[data-dm-search-result]\").forEach(button=>button.onclick=()=>{\n      dmFocusMessageId=button.dataset.dmSearchResult;\n      dmSearchOpen=false;\n      $(\"#dmSearchPanel\").classList.add(\"hidden\");\n      $(\"#dmSearchToggle\").setAttribute(\"aria-expanded\",\"false\");\n      dmLoad();\n    });\n  }catch(error){results.innerHTML='<div class=\"dm-search-empty\">'+esc(error.message)+'</div>'}\n}\nasync function dmReact(messageId,emoji,button){\n  if(!messageId||!DM_REACTIONS.includes(emoji)||button?.disabled)return;\n  if(button)button.disabled=true;\n  try{\n    await api(\"/dm/\"+encodeURIComponent(messageId)+\"/reactions\",{method:\"POST\",body:JSON.stringify({emoji})});\n    await dmLoad();\n  }catch(error){notice(error.message)}\n  finally{if(button?.isConnected)button.disabled=false;}\n}\nasync function dmSend(e){\n  e.preventDefault();\n  const input=$(\"#dmInput\"),send=$(\"#dmSend\"),body=input.value.trim(),peerId=S.peer;\n  if(!body||!peerId||send.disabled)return;\n  send.disabled=true;\n  try{\n    await api(\"/dm\",{method:\"POST\",body:JSON.stringify({to:peerId,type:\"text\",body})});\n    if(peerId===S.peer){input.value=\"\";dmFocusMessageId=\"\";await dmLoad();friends();}\n  }catch(e){notice(e.message)}\n  finally{if(send.isConnected)send.disabled=false;}\n}\nasync function dmSendSticker(stickerId,button){\n  const peerId=S.peer;\n  if(!peerId||!DM_STICKERS.some(x=>x.id===stickerId)||button?.disabled)return;\n  if(button)button.disabled=true;\n  try{\n    await api(\"/dm\",{method:\"POST\",body:JSON.stringify({to:peerId,type:\"sticker\",stickerId})});\n    if(peerId===S.peer){\n      dmFocusMessageId=\"\";\n      $(\"#dmStickerPanel\")?.classList.add(\"hidden\");\n      $(\"#dmStickerToggle\")?.setAttribute(\"aria-expanded\",\"false\");\n      await dmLoad();\n      friends();\n    }\n  }catch(e){notice(e.message)}\n  finally{if(button?.isConnected)button.disabled=false;}\n}\nasync function presenceHeartbeat(){\n  if(!S.token)return;\n  await api(\"/presence/heartbeat\",{method:\"POST\",body:\"{}\"});\n}\nfunction disconnectPresence(){\n  if(!S.token)return;\n  try{\n    fetch(API+\"/presence/disconnect\",{method:\"POST\",headers:{\"Authorization\":\"Bearer \"+S.token,\"Content-Type\":\"application/json\"},body:\"{}\",keepalive:true,credentials:\"omit\"}).catch(()=>{});\n  }catch{}\n}\nwindow.addEventListener(\"pagehide\",disconnectPresence);\nwindow.addEventListener(\"pageshow\",event=>{if(event.persisted&&S.token)presenceHeartbeat().catch(()=>{})});\nfunction resumePresence(){\n  if(!S.token||document.visibilityState===\"hidden\")return;\n  presenceHeartbeat().then(()=>friends()).catch(()=>{});\n}\ndocument.addEventListener(\"visibilitychange\",()=>{if(document.visibilityState===\"visible\")resumePresence()});\nwindow.addEventListener(\"online\",resumePresence);\nwindow.addEventListener(\"focus\",()=>{if(document.visibilityState===\"visible\")resumePresence()});\nfunction stopSocialServices(){\n  clearInterval(S.presenceTimer);clearInterval(S.inviteTimer);clearInterval(S.friendRefreshTimer);\n  clearInterval(S.roomInviteTimer);\n  S.presenceTimer=null;S.inviteTimer=null;S.friendRefreshTimer=null;S.roomInviteTimer=null;\n  S.activeInviteId=null;S.roomInviteId=null;\n  if($(\"#inviteLayer\"))$(\"#inviteLayer\").innerHTML=\"\";\n}\nfunction startSocialServices(){\n  stopSocialServices();\n  presenceHeartbeat().catch(()=>{});\n  S.presenceTimer=setInterval(()=>presenceHeartbeat().catch(()=>{}),15000);\n  S.inviteTimer=setInterval(pollRoomInvites,3000);\n  S.friendRefreshTimer=setInterval(()=>{if(S.token)friends()},15000);\n  pollRoomInvites();\n}\nasync function pollRoomInvites(){\n  if(!S.token||!S.me)return;\n  try{\n    const r=await api(\"/room-invites\");\n    const invites=r.invites||[];\n    const badge=$(\"#inviteBadge\");\n    if(badge){badge.textContent=String(invites.length);badge.classList.toggle(\"hidden\",!invites.length);}\n    if(S.activeInviteId){\n      const current=invites.find(x=>x.id===S.activeInviteId);\n      if(!current){S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";}\n      else return;\n    }\n    if(invites.length){\n      S.activeInviteId=invites[0].id;\n      renderIncomingRoomInvite(invites[0]);\n    }\n  }catch{}\n}\nfunction renderIncomingRoomInvite(invite){\n  $(\"#inviteLayer\").innerHTML='<div class=\"invite-inbox-overlay\"><section class=\"invite-inbox-card\"><div class=\"invite-inbox-icon\">▶</div><div class=\"eyebrow\">UNDANGAN NOBAR MASUK</div><h2>'+esc(invite.inviter_name)+' mengundangmu!</h2><p>Temanmu mengajakmu bergabung ke sesi menonton bersama.</p><div class=\"invite-inbox-detail\"><strong>'+esc(invite.room_title)+'</strong><small>Host: '+esc(invite.inviter_name)+' · '+esc(invite.inviter_tag)+'</small><small>'+((invite.video_kind===\"live\")?\"YouTube Live\":\"Video YouTube\")+' · Undangan berlaku sekitar 2 menit</small></div><div class=\"invite-inbox-actions\"><button id=\"declineRoomInvite\" class=\"btn invite-decline\">Tolak</button><button id=\"acceptRoomInvite\" class=\"btn invite-accept\">Terima & masuk ↗</button></div><div class=\"invite-note\">Undangan ini hanya bisa digunakan oleh akunmu.</div></section></div>';\n  $(\"#declineRoomInvite\").onclick=()=>respondToRoomInvite(invite,\"decline\");\n  $(\"#acceptRoomInvite\").onclick=()=>respondToRoomInvite(invite,\"accept\");\n}\nasync function respondToRoomInvite(invite,action){\n  const buttons=$(\"#inviteLayer\").querySelectorAll(\"button\");\n  buttons.forEach(b=>b.disabled=true);\n  try{\n    const r=await api(\"/room-invites/\"+encodeURIComponent(invite.id)+\"/respond\",{method:\"POST\",body:JSON.stringify({action})});\n    S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";\n    if(action===\"accept\"){\n      notice(\"Undangan diterima. Membuka room...\");\n      if(S.room&&S.room.id!==invite.room_id)await leaveRoom({updateHistory:false});\n      await joinRoom(r.roomId||invite.room_id);\n    }else notice(\"Undangan ditolak.\");\n    pollRoomInvites();\n  }catch(e){\n    buttons.forEach(b=>b.disabled=false);\n    notice(e.message);\n    S.activeInviteId=null;$(\"#inviteLayer\").innerHTML=\"\";\n    pollRoomInvites();\n  }\n}\nasync function openInviteInbox(){\n  try{\n    const r=await api(\"/room-invites\");\n    if(!r.invites?.length){notice(\"Belum ada undangan nobar yang menunggu.\");return;}\n    if(!S.activeInviteId){S.activeInviteId=r.invites[0].id;renderIncomingRoomInvite(r.invites[0]);}\n  }catch(e){notice(e.message)}\n}\nfunction closeRoomInviteDialog(){\n  clearInterval(S.roomInviteTimer);S.roomInviteTimer=null;S.roomInviteId=null;\n  $(\"#modal\").innerHTML=\"\";\n}\nfunction openRoomInviteDialog(roomId){\n  if(!S.room||S.room.id!==roomId)return;\n  closeRoomInviteDialog();\n  S.roomInviteId=roomId;\n  $(\"#modal\").innerHTML='<div class=\"invite-overlay\" id=\"roomInviteOverlay\"><section class=\"invite-card\"><header class=\"invite-card-head\"><div class=\"eyebrow\">SOCIAL WATCH PARTY</div><h2>Undang teman ke room</h2><p>Pilih teman yang sedang online. Undangan akan muncul langsung di website mereka, tanpa perlu membagikan tautan.</p></header><div class=\"invite-card-tools\"><input id=\"inviteFriendSearch\" class=\"search\" placeholder=\"Cari nama atau Friend Tag...\" autocomplete=\"off\"></div><div class=\"invite-online-summary\"><span id=\"inviteOnlineCount\">Memeriksa status teman...</span><span class=\"pill\">Aktif 2 menit</span></div><div class=\"invite-friend-list\" id=\"inviteFriendList\"><div class=\"empty\">Memuat teman...</div></div><footer class=\"invite-card-foot\"><small class=\"muted\">Teman akan mendapat pilihan Terima atau Tolak.</small><button type=\"button\" id=\"closeRoomInviteDialog\" class=\"btn ghost\">Tutup</button></footer></section></div>';\n  $(\"#closeRoomInviteDialog\").onclick=closeRoomInviteDialog;\n  $(\"#inviteFriendSearch\").oninput=filterInviteFriends;\n  refreshRoomInviteDialog(roomId);\n  S.roomInviteTimer=setInterval(()=>refreshRoomInviteDialog(roomId),4000);\n}\nfunction filterInviteFriends(){\n  const q=($(\"#inviteFriendSearch\")?.value||\"\").trim().toLowerCase();\n  $(\"#inviteFriendList\")?.querySelectorAll(\"[data-friend-row]\").forEach(row=>{row.hidden=!row.dataset.search.includes(q)});\n}\nasync function refreshRoomInviteDialog(roomId){\n  if(S.roomInviteId!==roomId||!$(\"#inviteFriendList\"))return;\n  const query=$(\"#inviteFriendSearch\")?.value||\"\";\n  try{\n    const [f,o]=await Promise.all([\n      api(\"/friends\"),\n      api(\"/room-invites/outgoing?roomId=\"+encodeURIComponent(roomId))\n    ]);\n    if(S.roomInviteId!==roomId||!$(\"#inviteFriendList\"))return;\n    S.friends=f.friends||[];\n    const sent=new Map((o.invites||[]).map(x=>[x.invitee_id,x]));\n    const online=S.friends.filter(x=>x.presence===\"online\").length;\n    $(\"#inviteOnlineCount\").textContent=online+\" teman sedang online · \"+S.friends.length+\" total teman\";\n    $(\"#inviteFriendList\").innerHTML=S.friends.length?S.friends.map(p=>{\n      const old=sent.get(p.user_id);\n      let label=\"Undang\",disabled=false,kind=\"\";\n      if(old?.status===\"pending\"){label=\"Menunggu\";disabled=true;kind=\"sent\"}\n      else if(old?.status===\"accepted\"){label=\"Sudah bergabung\";disabled=true;kind=\"accepted\"}\n      else if(p.presence!==\"online\"){label=p.presence===\"away\"?\"Sedang tidak aktif\":\"Offline\";disabled=true}\n      const onlineLabel=p.presence===\"online\"?\"Online sekarang\":p.presence===\"away\"?\"Sedang tidak aktif\":\"Offline\";\n      const search=(p.display_name+\" \"+p.friend_tag).toLowerCase();\n      return '<div class=\"invite-friend\" data-friend-row data-search=\"'+esc(search)+'\"><span class=\"invite-avatar\">'+(p.avatar_url?'<img src=\"'+esc(p.avatar_url)+'\" alt=\"\">':esc(initials(p.display_name)))+'</span><span class=\"invite-friend-info\"><strong>'+esc(p.display_name)+'</strong><small><i class=\"invite-online-dot '+(p.presence===\"online\"?\"online\":\"\")+'\"></i>'+esc(p.friend_tag)+' · '+onlineLabel+'</small></span><button type=\"button\" class=\"btn invite-action '+kind+'\" data-invite-friend=\"'+esc(p.user_id)+'\" '+(disabled?\"disabled\":\"\")+'>'+label+'</button></div>';\n    }).join(\"\"):'<div class=\"dm-no-friends\">Kamu belum memiliki teman.<br>Tambahkan teman terlebih dahulu untuk mengundang mereka.</div>';\n    $(\"#inviteFriendList\").querySelectorAll(\"[data-invite-friend]\").forEach(button=>{\n      button.onclick=()=>sendRoomInvite(roomId,button.dataset.inviteFriend,button);\n    });\n    $(\"#inviteFriendSearch\").value=query;\n    filterInviteFriends();\n  }catch(e){if($(\"#inviteFriendList\"))$(\"#inviteFriendList\").innerHTML='<div class=\"empty\">'+esc(e.message)+'</div>'}\n}\nasync function sendRoomInvite(roomId,inviteeId,button){\n  if(!button||button.disabled)return;\n  button.disabled=true;button.textContent=\"Mengirim...\";\n  try{\n    const r=await api(\"/room-invites\",{method:\"POST\",body:JSON.stringify({roomId,inviteeId})});\n    notice(r.alreadyPending?\"Undangan masih menunggu jawaban.\":\"Undangan berhasil dikirim.\");\n    await refreshRoomInviteDialog(roomId);\n  }catch(e){\n    notice(e.message);\n    await refreshRoomInviteDialog(roomId);\n  }\n}\nfunction createRoomDialog(){$(\"#modal\").innerHTML='<div class=\"auth-overlay\" id=\"createOverlay\"><div class=\"auth-card\"><div class=\"eyebrow\">CREATE YOUR SPACE</div><h2 style=\"font:700 24px Space Grotesk\">Buat watch party</h2><form id=\"createForm\" class=\"form\"><div class=\"field\"><label>Nama room</label><input name=\"title\" maxlength=\"80\" placeholder=\"Movie night bareng teman\"></div><div class=\"field\"><label>Link YouTube / YouTube Live</label><input name=\"videoUrl\" type=\"url\" required placeholder=\"https://youtu.be/...\"></div><div class=\"field\"><label>Jenis tontonan</label><select name=\"videoKind\"><option value=\"auto\">Deteksi otomatis</option><option value=\"video\">Video biasa</option><option value=\"live\">YouTube Live / Siaran langsung</option></select><small class=\"muted\">Pilih YouTube Live bila link memakai format watch?v= tetapi sumbernya sedang live.</small></div><div class=\"field\"><label>Privasi</label><select name=\"visibility\"><option value=\"public\">Public — dapat ditemukan orang lain</option><option value=\"private\">Private — hanya melalui undangan</option></select></div><button class=\"btn primary\">Buat room ↗</button><button type=\"button\" class=\"btn ghost\" id=\"cancelCreate\">Batal</button></form><div class=\"note\">Sebagian video melarang embedding atau membutuhkan login di YouTube.</div></div></div>';$(\"#cancelCreate\").onclick=()=>$(\"#modal\").innerHTML=\"\";$(\"#createForm\").onsubmit=async e=>{e.preventDefault();try{const r=await api(\"/rooms\",{method:\"POST\",body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget).entries()))});$(\"#modal\").innerHTML=\"\";await joinRoom(r.room.id,\"\",r.inviteToken)}catch(x){notice(x.message)}}}\nasync function joinRoom(id,invite=\"\",newToken=null,historyMode=\"push\"){\n  try{\n    if(invite)await api(\"/rooms/\"+id+\"/join\",{method:\"POST\",body:JSON.stringify({inviteToken:invite})});\n    const r=await api(\"/rooms/\"+id);\n    stopRoom();S.room=r.room;S.room.inviteToken=newToken||invite;\n    S.cursor=Math.max(0,...(r.events||[]).map(x=>x.id));S.screen=\"room\";\n    renderRoom(S.room);\n    if(historyMode===\"push\")setAppHistory(\"room\",id,S.room.visibility===\"private\"?S.room.inviteToken:null);\n    else if(historyMode===\"replace\")setAppHistory(\"room\",id,S.room.visibility===\"private\"?S.room.inviteToken:null,true);\n    pollRoom();\n  }catch(e){notice(e.message)}\n}\nfunction renderRoom(r){\n  const host=r.ownerId===S.me.user_id;\n  $(\"#content\").innerHTML='<div class=\"room-head\"><div><button id=\"back\" class=\"btn ghost\">← Kembali</button><div class=\"eyebrow\" style=\"margin-top:12px\">WATCH ROOM / '+r.visibility.toUpperCase()+'</div><h1>'+esc(r.title)+'</h1><div class=\"room-sub\" id=\"memberCount\">YouTube · Memuat peserta</div></div><div class=\"room-actions\"><button id=\"inviteFriends\" class=\"btn primary\">＋ Undang teman online</button><button id=\"share\" class=\"btn ghost\">↗ Salin link alternatif</button>'+(host?'<button id=\"closeRoom\" class=\"btn danger\">Tutup room</button>':'<button id=\"leave\" class=\"btn danger\">Keluar</button>')+'</div></div><div class=\"watch-grid\"><section><div class=\"player-card\"><div class=\"player-frame\"><div id=\"yt-player\"></div></div><div class=\"player-caption\"><div><b id=\"videoCaption\">YouTube</b><div class=\"muted\" style=\"font-size:11px;margin-top:4px\">Kontrol pemutar mengikuti host. Sedikit perbedaan posisi dapat terjadi karena jaringan.</div></div><div style=\"display:flex;align-items:center;gap:7px;flex-wrap:wrap\"><span id=\"syncStatus\" class=\"pill\">● Menyambungkan</span><a id=\"ytFallback\" class=\"pill hidden\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Buka di YouTube ↗</a></div></div></div><div class=\"panel\" style=\"margin-top:13px\"><h3>Yang sedang menonton</h3><div id=\"memberNames\" class=\"muted\" style=\"font-size:12px\">Memuat peserta...</div></div></section><aside class=\"room-chat\"><header class=\"room-chat-header\"><div><h3 style=\"margin:0\">Room chat <span class=\"pill\" style=\"float:right\">LIVE FEED</span></h3><small id=\"roomRealtimeStatus\" class=\"muted\">Menghubungkan realtime · cadangan polling aktif</small></div><div class=\"room-chat-tools\"><button type=\"button\" id=\"roomPromptToggle\" class=\"btn ghost\" title=\"Pemantik obrolan\">✦ Ide chat</button><button type=\"button\" id=\"roomBingoToggle\" class=\"btn ghost\" title=\"Mainkan Bingo Nobar\">🎟️ Bingo</button><button type=\"button\" id=\"roomThemeToggle\" class=\"btn ghost\">Warna chat</button></div></header><div class=\"stream\" id=\"roomStream\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\"></div><div class=\"room-sticker-panel hidden\" id=\"roomStickerPanel\" aria-label=\"Pilih stiker room\"><div class=\"room-sticker-grid\">'+ROOM_STICKERS.map(s=>'<button type=\"button\" class=\"room-sticker-option\" data-room-sticker=\"'+esc(s.id)+'\"><span>'+s.emoji+'</span><small>'+esc(s.label)+'</small></button>').join(\"\")+'</div></div><form id=\"roomForm\" class=\"compose\"><button type=\"button\" id=\"roomStickerToggle\" class=\"btn ghost room-sticker-toggle\" aria-label=\"Buka stiker\">☺</button><input id=\"roomInput\" class=\"search\" placeholder=\"Tulis pesan...\" maxlength=\"1000\" aria-label=\"Tulis pesan ke room\"><button type=\"submit\" class=\"btn primary\" aria-label=\"Kirim pesan\">➤</button></form></aside></div>';\n  $(\"#back\").onclick=()=>{if(history.state?.watchTogether&&history.state.screen===\"room\")history.back();else void leaveRoom()};\n  $(\"#inviteFriends\")?.addEventListener(\"click\",()=>openRoomInviteDialog(r.id));\n  $(\"#share\").onclick=()=>{const link=location.origin+location.pathname+\"?room=\"+r.id+(r.visibility===\"private\"&&S.room.inviteToken?\"&invite=\"+S.room.inviteToken:\"\");navigator.clipboard?.writeText(link).then(()=>notice(\"Tautan room disalin.\")).catch(()=>prompt(\"Salin link:\",link))};\n  $(\"#closeRoom\")?.addEventListener(\"click\",closeRoom);\n  $(\"#leave\")?.addEventListener(\"click\",leaveRoom);\n  $(\"#roomForm\").onsubmit=sendRoom;\n  $(\"#roomStickerToggle\").onclick=()=>{\n    const panel=$(\"#roomStickerPanel\");panel.classList.toggle(\"hidden\");\n    $(\"#roomStickerToggle\").setAttribute(\"aria-expanded\",String(!panel.classList.contains(\"hidden\")));\n  };\n  $(\"#roomStickerPanel\").querySelectorAll(\"[data-room-sticker]\").forEach(button=>button.onclick=()=>sendRoomSticker(button.dataset.roomSticker));\n  $(\"#roomThemeToggle\").onclick=openChatThemePicker;\n  $(\"#roomPromptToggle\").onclick=openRoomPrompts;\n  $(\"#roomBingoToggle\").onclick=openWatchBingo;\n  player(r.videoId);\n}\nfunction player(videoId){\n  const loadId=++S.playerLoadId;\n  clearTimeout(S.playerTimer);\n  const isCurrent=()=>loadId===S.playerLoadId;\n  const showFallback=message=>{\n    if(!isCurrent())return;\n    $(\"#syncStatus\").textContent=\"⚠ \"+message;\n    const link=$(\"#ytFallback\");\n    if(link){link.href=\"https://www.youtube.com/watch?v=\"+encodeURIComponent(videoId);link.classList.remove(\"hidden\");}\n  };\n  S.playerTimer=setTimeout(()=>{if(isCurrent()&&!S.ready)showFallback(\"YouTube belum merespons\");},15000);\n  const ready=()=>{\n    if(!isCurrent())return;\n    if(!window.YT?.Player){clearTimeout(S.playerTimer);S.playerTimer=null;showFallback(\"API YouTube gagal dimuat\");return;}\n    S.player=new YT.Player(\"yt-player\",{videoId,playerVars:{autoplay:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,origin:location.origin},events:{\n      onReady:()=>{\n        if(!isCurrent())return;\n        clearTimeout(S.playerTimer);S.playerTimer=null;\n        S.ready=true;\n        $(\"#videoCaption\").textContent=\"YouTube · \"+videoId;\n        $(\"#syncStatus\").textContent=\"● Pemutar siap · tekan play\";\n        $(\"#ytFallback\").classList.add(\"hidden\");\n        if(S.room&&S.room.ownerId!==S.me.user_id)sync({state:S.room.playbackState,seconds:S.room.playbackSeconds},S.room.playbackUpdatedAt);\n        if(S.room&&S.room.ownerId===S.me.user_id){\n          clearInterval(S.hostBeat);\n          S.hostBeat=setInterval(()=>{\n            if(!isCurrent()||!S.room||!S.ready||!S.player||S.room.ownerId!==S.me.user_id)return;\n            try{\n              if(S.player.getPlayerState()===YT.PlayerState.PLAYING){\n                const seconds=S.room.videoKind===\"live\"?0:(S.player.getCurrentTime()||0);\n                api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"playing\",seconds})}).catch(()=>{});\n              }\n            }catch{}\n          },10000);\n        }\n      },\n      onStateChange:e=>{\n        if(!isCurrent()||S.syncing||!S.room)return;\n        const isLive=S.room.videoKind===\"live\";\n        if(isLive&&e.data===YT.PlayerState.ENDED){\n          showLiveReconnect(\"Sinyal Live terputus sementara. Room tetap aktif.\");\n          if(S.room.ownerId===S.me.user_id)api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"buffering\",seconds:0})}).catch(()=>{});\n          return;\n        }\n        if(S.room.ownerId!==S.me.user_id)return;\n        let state=\"paused\";\n        if(e.data===YT.PlayerState.PLAYING)state=\"playing\";\n        else if(e.data===YT.PlayerState.BUFFERING)state=\"buffering\";\n        else if(e.data!==YT.PlayerState.PAUSED&&e.data!==YT.PlayerState.ENDED)return;\n        const seconds=isLive?0:(S.player.getCurrentTime()||0);\n        api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state,seconds})}).catch(()=>{});\n      },\n      onError:e=>{\n        if(!isCurrent())return;\n        clearTimeout(S.playerTimer);S.playerTimer=null;\n        if(S.room?.videoKind===\"live\"){\n          showLiveReconnect(\"Sinyal Live perlu disambungkan ulang (kode \"+e.data+\").\");\n          if(S.room.ownerId===S.me.user_id)api(\"/rooms/\"+S.room.id+\"/playback\",{method:\"POST\",body:JSON.stringify({state:\"buffering\",seconds:0})}).catch(()=>{});\n        }else showFallback(\"Embed tidak tersedia (kode \"+e.data+\")\");\n        notice(S.room?.videoKind===\"live\"?\"Koneksi Live terputus. Coba sambungkan ulang tanpa keluar dari room.\":\"YouTube tidak dapat memutar video ini. Coba buka langsung di YouTube.\");\n      }\n    }});\n  };\n  if(window.YT?.Player)ready();\n  else{\n    window.onYouTubeIframeAPIReady=ready;\n    let script=document.querySelector(\"[data-yt-api]\");\n    if(!script){\n      script=document.createElement(\"script\");\n      script.src=\"https://www.youtube.com/iframe_api\";\n      script.dataset.ytApi=\"1\";\n      document.head.appendChild(script);\n    }\n    script.onerror=()=>{if(!isCurrent())return;clearTimeout(S.playerTimer);S.playerTimer=null;showFallback(\"API YouTube gagal dimuat\");};\n  }\n}\nfunction showLiveReconnect(message){\n  const status=$(\"#syncStatus\");\n  if(!status)return;\n  status.innerHTML='<span>⚠ '+esc(message)+'</span> <button type=\"button\" id=\"retryLivePlayback\" class=\"btn ghost\" style=\"padding:5px 9px;font-size:10px\">↻ Coba sambungkan Live</button>';\n  const link=$(\"#ytFallback\");\n  if(link&&S.room){link.href=\"https://www.youtube.com/watch?v=\"+encodeURIComponent(S.room.videoId);link.classList.remove(\"hidden\");}\n  $(\"#retryLivePlayback\").onclick=retryLivePlayback;\n}\nfunction retryLivePlayback(){\n  if(!S.room||S.room.videoKind!==\"live\")return;\n  const videoId=S.room.videoId;\n  clearInterval(S.hostBeat);S.hostBeat=null;\n  const old=S.player;S.player=null;S.ready=false;S.syncing=false;\n  if(old){try{old.destroy()}catch{}}\n  const frame=$(\"#yt-player\");\n  if(frame)frame.innerHTML=\"\";\n  const status=$(\"#syncStatus\");\n  if(status)status.textContent=\"● Menyambungkan ulang Live...\";\n  $(\"#ytFallback\")?.classList.add(\"hidden\");\n  player(videoId);\n}\nasync function sendRoom(e){\n  e.preventDefault();\n  const input=$(\"#roomInput\"),send=$(\"#roomForm button\"),body=input?.value.trim();\n  if(!body||!S.room||send?.disabled)return;\n  send.disabled=true;\n  try{\n    await api(\"/rooms/\"+S.room.id+\"/messages\",{method:\"POST\",body:JSON.stringify({body})});\n    if(input.value.trim()===body)input.value=\"\";\n    await roomMessages();\n  }catch(error){\n    notice(error.message);\n  }finally{\n    if(send?.isConnected)send.disabled=false;\n  }\n}\nasync function sendRoomSticker(stickerId){\n  const sticker=ROOM_STICKERS.find(item=>item.id===stickerId);\n  if(!sticker||!S.room)return;\n  try{\n    await api(\"/rooms/\"+S.room.id+\"/messages\",{method:\"POST\",body:JSON.stringify({body:sticker.emoji+\" \"+sticker.label})});\n    $(\"#roomStickerPanel\")?.classList.add(\"hidden\");\n    $(\"#roomStickerToggle\")?.setAttribute(\"aria-expanded\",\"false\");\n    await roomMessages();\n  }catch(error){notice(error.message)}\n}\nasync function roomMessages(){\n  if(!S.room)return;\n  try{\n    const stream=$(\"#roomStream\");\n    if(!stream)return;\n    const nearBottom=stream.scrollHeight-stream.scrollTop-stream.clientHeight<90;\n    const r=await api(\"/rooms/\"+S.room.id+\"/messages\");\n    stream.innerHTML=(r.messages||[]).map(m=>{\n      const stamp=new Date(String(m.created_at||\"\").replace(\" \",\"T\")+\"Z\");\n      const time=Number.isNaN(stamp.getTime())?\"\":stamp.toLocaleTimeString(\"id-ID\",{hour:\"2-digit\",minute:\"2-digit\"});\n      const mine=String(m.user_id)===String(S.me.user_id||S.me.id);\n      const body=String(m.body||\"\");\n      const sticker=ROOM_STICKERS.find(item=>body===item.emoji+\" \"+item.label);\n      const rendered=sticker?'<div class=\"room-sticker-render\" role=\"img\" aria-label=\"'+esc(sticker.label)+'\"><strong>'+sticker.emoji+'</strong><small>'+esc(sticker.label)+'</small></div>':'<p>'+esc(body)+'</p>';\n      return '<div class=\"msg '+(mine?\"own\":\"\")+'\" data-message-id=\"'+esc(m.id)+'\"><div class=\"mini\">'+(m.avatar_url?'<img src=\"'+esc(m.avatar_url)+'\" alt=\"\">':esc(initials(m.display_name)))+'</div><div class=\"msg-body\"><div class=\"msg-meta\"><b>'+esc(m.display_name)+'</b><time>'+esc(time)+'</time></div>'+rendered+'</div></div>';\n    }).join(\"\")||'<div class=\"muted\">Belum ada pesan. Katakan halo 👋</div>';\n    if(nearBottom)stream.scrollTop=stream.scrollHeight;\n  }catch{}\n}\nasync function members(){if(!S.room)return;try{const r=await api(\"/rooms/\"+S.room.id+\"/state\");$(\"#memberCount\").textContent=(r.members||[]).length+\" peserta · YouTube\";$(\"#memberNames\").textContent=(r.members||[]).map(x=>x.display_name+(x.role===\"host\"?\" · Host\":\"\")).join(\" · \")}catch{}}\nfunction applyRoomEvent(event){\n  if(!S.room)return;\n  const type=event.eventType||event.event_type;\n  let payload=event.payload||{};\n  if(typeof payload===\"string\"){try{payload=JSON.parse(payload)}catch{payload={}}}\n  const createdAt=event.createdAt||event.created_at||null;\n  if(type===\"playback.changed\"&&S.room.ownerId!==S.me.user_id)sync(payload,createdAt);\n  if(type===\"message.created\")roomMessages();\n  if(type===\"member.joined\"||type===\"member.left\")members();\n  if(type===\"room.closed\"){notice(\"Host menutup room.\");void leaveRoom();}\n}\nasync function pollRoomEvents(){\n  if(!S.room)return;\n  try{\n    const r=await api(\"/rooms/\"+S.room.id+\"/events?after=\"+S.cursor);\n    for(const event of r.events||[]){S.cursor=Math.max(S.cursor,event.id);applyRoomEvent(event);}\n  }catch{}\n}\nfunction setRoomPollInterval(ms){\n  clearInterval(S.poll);S.poll=null;\n  if(S.room)S.poll=setInterval(pollRoomEvents,ms);\n}\nfunction setMemberPollInterval(ms){\n  clearInterval(S.memberPoll);S.memberPoll=null;\n  if(S.room)S.memberPoll=setInterval(members,ms);\n}\nfunction connectRoomSocket(){\n  if(!S.room||!S.token||typeof WebSocket===\"undefined\")return;\n  clearTimeout(S.roomSocketRetry);S.roomSocketRetry=null;\n  const roomId=S.room.id;\n  if(S.roomSocket&&(S.roomSocket.readyState===WebSocket.OPEN||S.roomSocket.readyState===WebSocket.CONNECTING))return;\n  const endpoint=new URL(API+\"/rooms/\"+encodeURIComponent(roomId)+\"/socket\",location.origin);\n  endpoint.protocol=endpoint.protocol===\"https:\"?\"wss:\":\"ws:\";\n  let socket;\n  try{socket=new WebSocket(endpoint.toString(),[\"wt.v1\",\"bearer.\"+S.token]);}\n  catch{setRoomPollInterval(1600);setMemberPollInterval(5000);S.roomSocketRetry=setTimeout(connectRoomSocket,5000);return;}\n  S.roomSocket=socket;\n  socket.onopen=()=>{\n    if(S.room?.id!==roomId||S.roomSocket!==socket){socket.close();return;}\n    if(socket.protocol!==\"wt.v1\"){socket.close(1002,\"Protokol realtime tidak cocok\");return;}\n    S.roomSocketAttempts=0;\n    const status=$(\"#roomRealtimeStatus\");if(status)status.textContent=\"● Terhubung realtime · polling cadangan aktif\";\n    setRoomPollInterval(10000);\n    setMemberPollInterval(15000);\n    void pollRoomEvents();\n    clearInterval(S.roomSocketPing);\n    S.roomSocketPing=setInterval(()=>{if(socket.readyState===WebSocket.OPEN)try{socket.send(JSON.stringify({type:\"ping\",at:Date.now()}))}catch{}},25000);\n  };\n  socket.onmessage=event=>{\n    if(S.room?.id!==roomId||S.roomSocket!==socket)return;\n    try{const data=JSON.parse(event.data);if(data.eventType!==\"pong\")applyRoomEvent(data)}catch{}\n  };\n  socket.onerror=()=>{try{socket.close()}catch{}};\n  socket.onclose=()=>{\n    if(S.roomSocket===socket)S.roomSocket=null;\n    clearInterval(S.roomSocketPing);S.roomSocketPing=null;\n    if(S.room?.id!==roomId)return;\n    const status=$(\"#roomRealtimeStatus\");if(status)status.textContent=\"○ Realtime terputus · polling otomatis mengambil alih\";\n    setRoomPollInterval(1600);\n    setMemberPollInterval(5000);\n    const delay=Math.min(15000,1000*Math.pow(2,Math.min(S.roomSocketAttempts++,4)));\n    S.roomSocketRetry=setTimeout(()=>connectRoomSocket(),delay);\n  };\n}\nfunction pollRoom(){\n  clearInterval(S.poll);clearInterval(S.memberPoll);\n  roomMessages();members();\n  setRoomPollInterval(1600);setMemberPollInterval(5000);\n  connectRoomSocket();\n}\nfunction playbackTargetSeconds(seconds,state,createdAt){\n  let target=Math.max(0,Number(seconds)||0);\n  if(state!==\"playing\"||!createdAt)return target;\n  const value=String(createdAt).includes(\"T\")?String(createdAt):String(createdAt).replace(\" \",\"T\")+\"Z\";\n  const timestamp=Date.parse(value);\n  if(Number.isFinite(timestamp))target+=Math.max(0,(Date.now()-timestamp)/1000);\n  return target;\n}\nfunction sync(p,createdAt=null){\n  if(!S.ready||!S.player)return;\n  const isLive=S.room?.videoKind===\"live\";\n  const target=isLive?0:playbackTargetSeconds(p.seconds,p.state,createdAt);\n  S.syncing=true;\n  try{\n    if(!isLive&&Math.abs((S.player.getCurrentTime()||0)-target)>2.5)S.player.seekTo(target,true);\n    if(p.state===\"playing\")S.player.playVideo();\n    else if(p.state===\"paused\")S.player.pauseVideo();\n    if(isLive)$(\"#syncStatus\").textContent=p.state===\"buffering\"?\"● Menunggu sinyal Live\":\"● Mengikuti host · Live tanpa seek\";\n    else $(\"#syncStatus\").textContent=\"● Mengikuti host\";\n  }catch{}\n  setTimeout(()=>S.syncing=false,1300);\n}\nfunction stopRoom(){S.playerLoadId++;clearTimeout(S.playerTimer);S.playerTimer=null;clearInterval(S.poll);clearInterval(S.memberPoll);clearInterval(S.hostBeat);clearTimeout(S.roomSocketRetry);clearInterval(S.roomSocketPing);S.poll=null;S.memberPoll=null;S.hostBeat=null;S.roomSocketRetry=null;S.roomSocketPing=null;if(S.roomSocket){try{S.roomSocket.close(1000,\"Keluar dari room\")}catch{}S.roomSocket=null;}if(S.player){try{S.player.destroy()}catch{}S.player=null;}S.ready=false;S.syncing=false;}\nasync function leaveRoom({updateHistory=true}={}){\n  if(!S.room)return;\n  const id=S.room.id;\n  stopRoom();\n  S.room=null;\n  try{await api(\"/rooms/\"+id+\"/leave\",{method:\"POST\",body:\"{}\"})}catch{}\n  if(updateHistory){\n    setAppHistory(\"home\",null,null,true);\n    S.screen=\"home\";\n    render();\n  }\n}\nasync function closeRoom(){\n  if(!confirm(\"Tutup room untuk semua peserta?\"))return;\n  try{\n    await api(\"/rooms/\"+S.room.id+\"/close\",{method:\"POST\",body:\"{}\"});\n    notice(\"Room ditutup.\");\n    await leaveRoom({updateHistory:false});\n    go(\"home\",{historyMode:\"replace\"});\n  }catch(e){notice(e.message)}\n}\ntry{applyUiTheme(localStorage.getItem(\"wt_ui_theme\")||\"light\",false)}catch{applyUiTheme(\"light\",false)}\ntry{applyChatTheme(localStorage.getItem(\"wt_chat_theme\")||\"terracotta\",false)}catch{applyChatTheme(\"terracotta\",false)}\nboot();\n</script></body></html>";
const CORS_ORIGINS = new Set([
  "https://6b2ba8f5b019f3d01327a7bc--watch-together-nl4j.netlify.app",
  "https://watch-together-nl4j.netlify.app",
  "https://watch-together-api.nexus-tav-online.workers.dev",
  "https://av-online.workers.dev",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);
const SESSION_DAYS = 30;
const encoder = new TextEncoder();
let googleJwksMemo = null;
let googleJwksMemoUntil = 0;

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

function fromBase64Url(value) {
  const normalized=String(value||"").replace(/-/g,"+").replace(/_/g,"/");
  const padded=normalized.padEnd(Math.ceil(normalized.length/4)*4,"=");
  return fromBase64(padded);
}
function decodeBase64UrlJson(value) {
  return JSON.parse(new TextDecoder().decode(fromBase64Url(value)));
}
function requestCookie(request,name) {
  const raw=request.headers.get("Cookie")||"";
  for(const part of raw.split(";")){
    const index=part.indexOf("=");
    if(index<0)continue;
    if(part.slice(0,index).trim()===name)return part.slice(index+1).trim();
  }
  return "";
}
function googleNonceCookie(value,maxAge=300) {
  return "wt_google_nonce="+(value||"")+"; Path=/; Max-Age="+maxAge+"; HttpOnly; Secure; SameSite=Lax";
}
async function googleSigningKey(kid) {
  const now=Date.now();
  if(!googleJwksMemo||googleJwksMemoUntil<=now){
    const result=await fetch("https://www.googleapis.com/oauth2/v3/certs",{headers:{Accept:"application/json"}});
    if(!result.ok)throw new Error("Google signing keys unavailable");
    const data=await result.json();
    if(!Array.isArray(data.keys))throw new Error("Invalid Google signing-key response");
    const cacheControl=result.headers.get("Cache-Control")||"";
    const maxAge=Number(cacheControl.match(/max-age=(\\d+)/i)?.[1]||3600);
    googleJwksMemo=data.keys;
    googleJwksMemoUntil=now+Math.max(60,Math.min(86400,maxAge))*1000;
  }
  let jwk=googleJwksMemo.find(item=>item.kid===kid&&item.kty==="RSA"&&(!item.alg||item.alg==="RS256"));
  if(!jwk){
    googleJwksMemo=null;
    googleJwksMemoUntil=0;
    const result=await fetch("https://www.googleapis.com/oauth2/v3/certs",{headers:{Accept:"application/json"}});
    if(!result.ok)throw new Error("Google signing keys unavailable");
    const data=await result.json();
    googleJwksMemo=Array.isArray(data.keys)?data.keys:[];
    const cacheControl=result.headers.get("Cache-Control")||"";
    const maxAge=Number(cacheControl.match(/max-age=(\\d+)/i)?.[1]||3600);
    googleJwksMemoUntil=Date.now()+Math.max(60,Math.min(86400,maxAge))*1000;
    jwk=googleJwksMemo.find(item=>item.kid===kid&&item.kty==="RSA"&&(!item.alg||item.alg==="RS256"));
  }
  if(!jwk)throw new Error("Google signing key not found");
  return crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
}
async function verifyGoogleIdToken(credential,env,expectedNonce) {
  if(typeof credential!=="string"||credential.length<100||credential.length>12000)return null;
  const pieces=credential.split(".");
  if(pieces.length!==3)return null;
  let header,payload;
  try{
    header=decodeBase64UrlJson(pieces[0]);
    payload=decodeBase64UrlJson(pieces[1]);
  }catch{return null;}
  if(header.alg!=="RS256"||typeof header.kid!=="string")return null;
  const now=Math.floor(Date.now()/1000);
  const clientId=String(env.GOOGLE_CLIENT_ID||"").trim();
  if(!clientId||payload.aud!==clientId)return null;
  if(payload.iss!=="accounts.google.com"&&payload.iss!=="https://accounts.google.com")return null;
  if(typeof payload.exp!=="number"||payload.exp<=now)return null;
  if(typeof payload.iat!=="number"||payload.iat>now+60)return null;
  if(payload.nbf!==undefined&&(typeof payload.nbf!=="number"||payload.nbf>now+60))return null;
  if(payload.azp&&payload.azp!==clientId)return null;
  if(typeof expectedNonce!=="string"||!expectedNonce||payload.nonce!==expectedNonce)return null;
  if(typeof payload.sub!=="string"||!payload.sub||payload.sub.length>255)return null;
  if(!validEmail(payload.email)||payload.email_verified!==true)return null;
  try{
    const key=await googleSigningKey(header.kid);
    const valid=await crypto.subtle.verify(
      {name:"RSASSA-PKCS1-v1_5"},
      key,
      fromBase64Url(pieces[2]),
      encoder.encode(pieces[0]+"."+pieces[1])
    );
    return valid?payload:null;
  }catch(error){
    console.warn("google_id_token_verification_failed",error instanceof Error?error.message:"unknown");
    return null;
  }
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

let googleJwksCache=null;
let googleJwksExpiresAt=0;
let googleJwksPending=null;

function decodeJwtPart(value){
  if(typeof value!=="string"||!/^[A-Za-z0-9_-]+$/.test(value))throw new Error("Malformed token");
  const base64=value.replace(/-/g,"+").replace(/_/g,"/");
  const padded=base64+"=".repeat((4-base64.length%4)%4);
  return Uint8Array.from(atob(padded),character=>character.charCodeAt(0));
}
function decodeJwtJson(value){
  return JSON.parse(new TextDecoder().decode(decodeJwtPart(value)));
}
async function getGoogleSigningKeys(){
  if(googleJwksCache&&Date.now()<googleJwksExpiresAt)return googleJwksCache;
  if(googleJwksPending)return googleJwksPending;
  googleJwksPending=(async()=>{
    const result=await fetch("https://www.googleapis.com/oauth2/v3/certs",{
      headers:{Accept:"application/json"}
    });
    if(!result.ok)throw new Error("Google signing keys unavailable");
    const payload=await result.json();
    if(!Array.isArray(payload.keys)||!payload.keys.length)throw new Error("Google signing keys unavailable");
    const cacheControl=result.headers.get("Cache-Control")||"";
    const maxAge=Number(cacheControl.match(/max-age=(\d+)/i)?.[1]||3600);
    googleJwksCache=payload.keys;
    googleJwksExpiresAt=Date.now()+Math.max(60,Math.min(maxAge,21600))*1000;
    return googleJwksCache;
  })();
  try{return await googleJwksPending}
  finally{googleJwksPending=null}
}
async function verifyGoogleIdToken(credential,clientId){
  if(typeof credential!=="string"||credential.length<100||credential.length>16384)throw new Error("Invalid Google credential");
  if(typeof clientId!=="string"||!clientId.endsWith(".apps.googleusercontent.com"))throw new Error("Google Client ID is not configured");
  const parts=credential.split(".");
  if(parts.length!==3)throw new Error("Malformed Google credential");
  const header=decodeJwtJson(parts[0]);
  const claims=decodeJwtJson(parts[1]);
  if(header.alg!=="RS256"||typeof header.kid!=="string")throw new Error("Unsupported Google token algorithm");
  const keys=await getGoogleSigningKeys();
  let jwk=keys.find(key=>key.kid===header.kid&&key.kty==="RSA"&&(!key.alg||key.alg==="RS256"));
  if(!jwk){
    googleJwksCache=null;
    googleJwksExpiresAt=0;
    const refreshed=await getGoogleSigningKeys();
    jwk=refreshed.find(key=>key.kid===header.kid&&key.kty==="RSA"&&(!key.alg||key.alg==="RS256"));
  }
  if(!jwk)throw new Error("Unknown Google signing key");
  const publicKey=await crypto.subtle.importKey(
    "jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]
  );
  const validSignature=await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",publicKey,decodeJwtPart(parts[2]),encoder.encode(parts[0]+"."+parts[1])
  );
  if(!validSignature)throw new Error("Invalid Google token signature");
  const now=Math.floor(Date.now()/1000);
  const audiences=Array.isArray(claims.aud)?claims.aud:[claims.aud];
  if(!audiences.includes(clientId))throw new Error("Google token audience mismatch");
  if(claims.azp&&claims.azp!==clientId)throw new Error("Google authorized party mismatch");
  if(!["accounts.google.com","https://accounts.google.com"].includes(claims.iss))throw new Error("Google token issuer mismatch");
  if(!Number.isFinite(Number(claims.exp))||Number(claims.exp)<=now)throw new Error("Google token expired");
  if(claims.nbf&&Number(claims.nbf)>now+60)throw new Error("Google token not active");
  if(claims.iat&&Number(claims.iat)>now+300)throw new Error("Google token issued in the future");
  if(typeof claims.sub!=="string"||claims.sub.length<3||claims.sub.length>255)throw new Error("Invalid Google subject");
  if(!(claims.email_verified===true||claims.email_verified==="true")||!validEmail(claims.email))throw new Error("Google email is not verified");
  return {
    sub:claims.sub,
    email:claims.email.trim().toLowerCase(),
    name:cleanText(claims.name,80)||cleanText(claims.given_name,40),
    picture:isSafeImageUrl(claims.picture)?cleanText(claims.picture,500):""
  };
}
async function attachGoogleIdentity(env,userId,identity){
  const current=await env.DB.prepare("SELECT provider_user_id FROM oauth_accounts WHERE user_id=? AND provider='google'").bind(userId).first();
  if(current&&current.provider_user_id!==identity.sub)throw new Error("Akun ini sudah terhubung ke akun Google lain.");
  const bySubject=await env.DB.prepare("SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?").bind(identity.sub).first();
  if(bySubject&&bySubject.user_id!==userId)throw new Error("Akun Google ini sudah terhubung ke akun Watch Together lain.");
  if(!current){
    try{
      await env.DB.prepare("INSERT INTO oauth_accounts(id,user_id,provider,provider_user_id,email) VALUES(?,?,'google',?,?)")
        .bind(crypto.randomUUID(),userId,identity.sub,identity.email).run();
    }catch(error){
      const raced=await env.DB.prepare("SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?").bind(identity.sub).first();
      if(!raced||raced.user_id!==userId)throw error;
    }
  }
  await env.DB.prepare("UPDATE oauth_accounts SET email=? WHERE provider='google' AND provider_user_id=?")
    .bind(identity.email,identity.sub).run();
  if(identity.picture){
    await env.DB.prepare("UPDATE profiles SET avatar_url=CASE WHEN avatar_url='' THEN ? ELSE avatar_url END,updated_at=CURRENT_TIMESTAMP WHERE user_id=?")
      .bind(identity.picture,userId).run();
  }
  return userId;
}
async function resolveGoogleUser(env,identity){
  const bySubject=await env.DB.prepare("SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?").bind(identity.sub).first();
  if(bySubject)return bySubject.user_id;
  const byEmail=await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(identity.email).first();
  if(byEmail)return attachGoogleIdentity(env,byEmail.id,identity);

  const emailStem=identity.email.split("@")[0].toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,18);
  const stem=/^[a-z0-9_]{3,18}$/.test(emailStem)?emailStem:"viewer";
  const credentials=await newPasswordHash("google-only:"+randomHex(32));
  for(let attempt=0;attempt<8;attempt++){
    const id=crypto.randomUUID();
    const username=(stem.slice(0,18)+"_"+randomHex(2)).slice(0,24);
    const digits=(crypto.getRandomValues(new Uint16Array(1))[0]%10000).toString().padStart(4,"0");
    const friendTag=username+"#"+digits;
    try{
      await env.DB.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)")
        .bind(id,identity.email,credentials.salt,credentials.hash).run();
      await env.DB.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name,avatar_url,presence) VALUES(?,?,?,?,?,'online')")
        .bind(id,username,friendTag,identity.name||username,identity.picture).run();
      await env.DB.prepare("INSERT INTO oauth_accounts(id,user_id,provider,provider_user_id,email) VALUES(?,?,'google',?,?)")
        .bind(crypto.randomUUID(),id,identity.sub,identity.email).run();
      return id;
    }catch(error){
      await env.DB.prepare("DELETE FROM users WHERE id=?").bind(id).run();
      const concurrentIdentity=await env.DB.prepare("SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?").bind(identity.sub).first();
      if(concurrentIdentity)return concurrentIdentity.user_id;
      const concurrentEmail=await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(identity.email).first();
      if(concurrentEmail)return attachGoogleIdentity(env,concurrentEmail.id,identity);
      if(attempt===7)throw error;
    }
  }
  throw new Error("Could not create Google account");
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
    AND (
      NOT EXISTS (
        SELECT 1 FROM room_members rm
        WHERE rm.room_id=watch_sessions.room_id
          AND rm.user_id=watch_sessions.user_id
          AND rm.left_at IS NULL
      )
      OR NOT EXISTS (
        SELECT 1 FROM rooms r
        WHERE r.id=watch_sessions.room_id AND r.closed_at IS NULL
      )
      OR NOT EXISTS (
        SELECT 1 FROM sessions s
        WHERE s.user_id=? AND unixepoch(s.expires_at)>unixepoch('now')
          AND s.last_seen_at>=datetime('now','-10 minutes')
      )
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

  if(path==="/api/auth/config"&&request.method==="GET"){
    const clientId=typeof env.GOOGLE_CLIENT_ID==="string"?env.GOOGLE_CLIENT_ID.trim():"";
    return response({googleEnabled:clientId.endsWith(".apps.googleusercontent.com"),googleClientId:clientId.endsWith(".apps.googleusercontent.com")?clientId:null});
  }

  if(path==="/api/auth/google"&&request.method==="POST"){
    const clientId=typeof env.GOOGLE_CLIENT_ID==="string"?env.GOOGLE_CLIENT_ID.trim():"";
    if(!clientId.endsWith(".apps.googleusercontent.com"))return fail("Google Login belum dikonfigurasi oleh pengelola situs.",503);
    const clientIp=request.headers.get("CF-Connecting-IP")||"unknown";
    const bucket=await sha256("google-login:"+clientIp);
    const current=await authLimitStatus(env.DB,bucket);
    if(!current.allowed)return response({error:"Terlalu banyak percobaan Google Login. Coba lagi beberapa saat."},429,{"Retry-After":String(Math.max(1,current.retryAfterSeconds))});
    const attempt=await consumeAuthLimit(env.DB,bucket,12,900);
    if(!attempt.allowed)return response({error:"Batas percobaan Google Login tercapai. Coba lagi nanti."},429,{"Retry-After":String(Math.max(1,attempt.retryAfterSeconds))});
    const data=await body(request);
    if(!data||typeof data.credential!=="string")return fail("Token Google tidak ditemukan.");
    let identity;
    try{identity=await verifyGoogleIdToken(data.credential,clientId);}
    catch(error){return fail("Token Google tidak valid atau sudah kedaluwarsa. Silakan coba lagi.",401);}
    const accountBucket=await sha256("google-account:"+identity.sub);
    const accountStatus=await authLimitStatus(env.DB,accountBucket);
    if(!accountStatus.allowed)return response({error:"Terlalu banyak percobaan untuk akun ini. Coba lagi nanti."},429,{"Retry-After":String(Math.max(1,accountStatus.retryAfterSeconds))});
    await consumeAuthLimit(env.DB,accountBucket,20,900);
    const userId=await resolveGoogleUser(env,identity);
    await env.DB.prepare("UPDATE profiles SET presence='online',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(userId).run();
    const session=await issueSession(userId,env);
    const profile=await env.DB.prepare("SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?").bind(userId).first();
    return response({user:profile,...session});
  }
  
  if (path === "/api/auth/google/nonce" && request.method === "GET") {
    if (!env.GOOGLE_CLIENT_ID) return response({enabled:false,error:"Google Login belum dikonfigurasi."},503);
    const nonce=randomHex(24);
    return response({enabled:true,nonce},200,{"Set-Cookie":googleNonceCookie(nonce),"Cache-Control":"no-store"});
  }

  if (path === "/api/auth/google" && request.method === "POST") {
    const clearCookie=googleNonceCookie("",0);
    if (!env.GOOGLE_CLIENT_ID) return response({error:"Google Login belum dikonfigurasi."},503,{"Set-Cookie":clearCookie});
    const data=await body(request);
    const expectedNonce=requestCookie(request,"wt_google_nonce");
    if (!data||typeof data.credential!=="string"||!expectedNonce) {
      return response({error:"Sesi Google tidak valid. Silakan ulangi proses login."},400,{"Set-Cookie":clearCookie});
    }
    const clientIp=request.headers.get("CF-Connecting-IP")||"unknown";
    const googleBucket=await sha256("google-login:"+clientIp);
    const googleStatus=await authLimitStatus(env.DB,googleBucket);
    if(!googleStatus.allowed){
      return response({error:"Terlalu banyak percobaan Google Login. Coba lagi nanti."},429,{
        "Retry-After":String(Math.max(1,googleStatus.retryAfterSeconds)),
        "Set-Cookie":clearCookie
      });
    }
    const googleAttempt=await consumeAuthLimit(env.DB,googleBucket,12,900);
    if(!googleAttempt.allowed){
      return response({error:"Batas Google Login tercapai. Coba lagi 15 menit lagi."},429,{
        "Retry-After":String(Math.max(1,googleAttempt.retryAfterSeconds)),
        "Set-Cookie":clearCookie
      });
    }
    const claims=await verifyGoogleIdToken(data.credential,env,expectedNonce);
    if(!claims)return response({error:"Token Google tidak valid atau sudah kedaluwarsa. Silakan coba lagi."},401,{"Set-Cookie":clearCookie});

    const email=claims.email.trim().toLowerCase();
    let userId=null;
    const linked=await env.DB.prepare(
      "SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?"
    ).bind(claims.sub).first();
    if(linked){
      userId=linked.user_id;
    }else{
      const existing=await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
      if(existing){
        userId=existing.id;
        try{
          await env.DB.prepare(
            "INSERT INTO oauth_accounts(id,user_id,provider,provider_user_id,email) VALUES(?,?,'google',?,?)"
          ).bind(crypto.randomUUID(),userId,claims.sub,email).run();
        }catch(error){
          const raced=await env.DB.prepare(
            "SELECT user_id FROM oauth_accounts WHERE provider='google' AND provider_user_id=?"
          ).bind(claims.sub).first();
          if(!raced||raced.user_id!==userId)throw error;
        }
      }else{
        const credentials=await newPasswordHash(randomHex(48));
        const localPart=email.split("@")[0];
        let base=localPart.toLowerCase().replace(/[^a-z0-9_]/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").slice(0,15);
        if(base.length<3)base="watcher";
        let created=false;
        for(let attempt=0;attempt<8&&!created;attempt++){
          const suffix=(crypto.getRandomValues(new Uint16Array(1))[0]%10000).toString().padStart(4,"0");
          const username=(base.slice(0,19)+"_"+suffix).slice(0,24);
          const tag=username+"#"+(crypto.getRandomValues(new Uint16Array(1))[0]%10000).toString().padStart(4,"0");
          const duplicate=await env.DB.prepare("SELECT 1 FROM profiles WHERE username=? OR friend_tag=?").bind(username,tag).first();
          if(duplicate)continue;
          const id=crypto.randomUUID();
          const displayName=cleanText(claims.name,40)||username;
          const avatarUrl=isSafeImageUrl(claims.picture)?cleanText(claims.picture,600):"";
          try{
            await env.DB.batch([
              env.DB.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)").bind(id,email,credentials.salt,credentials.hash),
              env.DB.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name,avatar_url,presence) VALUES(?,?,?,?,?,'online')").bind(id,username,tag,displayName,avatarUrl),
              env.DB.prepare("INSERT INTO oauth_accounts(id,user_id,provider,provider_user_id,email) VALUES(?,?,'google',?,?)").bind(crypto.randomUUID(),id,claims.sub,email)
            ]);
            userId=id;
            created=true;
          }catch(error){
            const race=await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
            if(race){userId=race.id;created=true;break;}
            if(attempt===7)throw error;
          }
        }
        if(!userId)return response({error:"Akun Google belum dapat dibuat. Coba lagi."},503,{"Set-Cookie":clearCookie});
      }
    }
    await env.DB.prepare("UPDATE profiles SET presence='online',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(userId).run();
    const session=await issueSession(userId,env);
    const profile=await env.DB.prepare(
      "SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,presence,profile_visibility,history_visibility FROM profiles WHERE user_id=?"
    ).bind(userId).first();
    if(!profile)return response({error:"Profil akun tidak ditemukan."},500,{"Set-Cookie":clearCookie});
    return response({user:profile,...session,provider:"google"},200,{"Set-Cookie":clearCookie});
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
    const target = await env.DB.prepare(`SELECT user_id,username,friend_tag,display_name,bio,avatar_url,cover_url,
      CASE WHEN presence='offline' THEN 'offline'
        WHEN EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=profiles.user_id
          AND unixepoch(s.expires_at)>unixepoch('now')
          AND s.last_seen_at>=datetime('now','-30 seconds')) THEN presence
        ELSE 'offline' END AS presence,
      profile_visibility,history_visibility
      FROM profiles WHERE friend_tag=? COLLATE NOCASE`).bind(tag).first();
    if (!target) return fail("Profil tidak ditemukan.",404);
    const areFriends = target.user_id === user.id || await isFriend(env,user.id,target.user_id);
    if (target.profile_visibility === "private" && !areFriends) return fail("Profil ini bersifat privat.",403);
    if (target.profile_visibility === "friends" && !areFriends) return fail("Profil ini hanya dapat dilihat teman.",403);
    const canSeeHistory = target.user_id === user.id || target.history_visibility === "public" || (target.history_visibility === "friends" && areFriends);
    if (!canSeeHistory) return response({profile:target,stats:null,history:[]});
    const isOwnProfile=target.user_id===user.id;
    await finalizeStaleWatchSessions(env.DB,target.user_id);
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

const SERVICE_WORKER_JS = "self.addEventListener(\"install\",event=>event.waitUntil(self.skipWaiting()));\nself.addEventListener(\"activate\",event=>event.waitUntil(self.clients.claim()));\nself.addEventListener(\"notificationclick\",event=>{\n  const friendId=event.notification?.data?.friendId||null;\n  event.notification?.close();\n  event.waitUntil((async()=>{\n    const clientsList=await self.clients.matchAll({type:\"window\",includeUncontrolled:true});\n    for(const client of clientsList){\n      if(friendId)client.postMessage({type:\"open-dm\",peerId:friendId});\n      if(\"focus\" in client)return client.focus();\n    }\n    return self.clients.openWindow(\"/\");\n  })());\n});\nself.addEventListener(\"push\",event=>{\n  let payload={title:\"Watch Together\",body:\"Ada kabar baru dari temanmu.\"};\n  try{if(event.data)payload={...payload,...event.data.json()}}catch{}\n  event.waitUntil(self.registration.showNotification(payload.title||\"Watch Together\",{\n    body:payload.body||\"Ada kabar baru dari temanmu.\",\n    tag:payload.tag||\"wt-push\",\n    data:payload.data||{}\n  }));\n});\n";

export default {
  async fetch(request, env) {
    const corsHeaders = cors(request);
    const origin = request.headers.get("Origin");
    const pathname = new URL(request.url).pathname;
    if (request.method === "GET" && pathname === "/sw.js") {
      return new Response(SERVICE_WORKER_JS,{status:200,headers:{
        "content-type":"application/javascript; charset=utf-8",
        "cache-control":"no-cache",
        "service-worker-allowed":"/",
        "x-content-type-options":"nosniff"
      }});
    }
    if (request.method === "GET" && (pathname === "/" || pathname === "/app")) {
      const headers = new Headers({
        "content-type":"text/html; charset=utf-8",
        "cache-control":"no-store",
        "x-content-type-options":"nosniff",
        "referrer-policy":"strict-origin-when-cross-origin",
        "cross-origin-opener-policy":"same-origin-allow-popups",
        "permissions-policy":"camera=(), microphone=(), geolocation=()",
        ...corsHeaders
      });
      const googleClientId=String(env.GOOGLE_CLIENT_ID||"").trim();
      const safeGoogleClientId=/^[0-9]+-[A-Za-z0-9_-]+\\.apps\\.googleusercontent\\.com$/.test(googleClientId)?googleClientId:"";
      const html=APP_HTML.replace("__GOOGLE_CLIENT_ID__",safeGoogleClientId);
      return new Response(html,{status:200,headers});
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

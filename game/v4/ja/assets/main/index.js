System.register("chunks:///_virtual/AmmoQueue.ts",["./rollupPluginModLoBabelHelpers.js","cc","./GameState.ts"],(function(n){var e,u,l;return{setters:[function(n){e=n.createForOfIteratorHelperLoose},function(n){u=n.cclegacy},function(n){l=n.colOf}],execute:function(){u._RF.push({},"7d17a537iw/sizrkrNLZApT","AmmoQueue",void 0);n("AmmoQueue",function(){function n(){}return n.visible=function(n){for(var e,u,o,r=null==(e=n.plan)?void 0:e.params,t=null!=(u=null==r?void 0:r.visibleRows)?u:3,i=null!=(o=null==r?void 0:r.cols)?o:5,s=[],c=function(e){var u=n.queue.filter((function(u){return l(u,n.queue,t)===e}));u.sort((function(n,e){return("number"==typeof n.slot?n.slot:n.shots)-("number"==typeof e.slot?e.slot:e.shots)})),s.push.apply(s,u)},a=0;a<i;a++)c(a);return s},n.canClick=function(e,u){var o,r,t,i=null==(o=e.plan)?void 0:o.params,s=null!=(r=null==i?void 0:i.visibleRows)?r:3,c=null!=(t=null==i?void 0:i.cols)?t:5,a=l(u,e.queue,s);if(a<0||a>=c)return!1;var f=n.visible(e).filter((function(n){return l(n,e.queue,s)===a}));if(!f.length)return!1;var v=f[f.length-1];return v.id===u.id&&(v.bubble<0||!n.hasAnyClickableExceptLocked(e))},n.hasAnyClickableExceptLocked=function(e){for(var u,o,r,t,i=null==(u=e.plan)?void 0:u.params,s=null!=(o=null==i?void 0:i.visibleRows)?o:3,c=null!=(r=null==i?void 0:i.cols)?r:5,a=function(u){var o=n.visible(e).filter((function(n){return l(n,e.queue,s)===u}));return o.length?o[o.length-1].bubble<0?{v:!0}:void 0:0},f=0;f<c;f++)if(0!==(t=a(f))&&t)return t.v;return!1},n.hasPlayableMove=function(e){return!!e.queue.some((function(u){return n.canClick(e,u)}))&&e.slots.some((function(n){return n.unlocked&&!n.ball}))},n.shuffle=function(n){var u=n.columns;if(u&&0!==u.length){for(var l,o=e(u);!(l=o()).done;)for(var r=l.value,t=r.length-1;t>0;t--){var i=Math.floor(Math.random()*(t+1)),s=[r[i],r[t]];r[t]=s[0],r[i]=s[1]}n.syncDerived()}},n.frontColors=function(e,u){return void 0===u&&(u=5),n.visible(e).slice(0,u).map((function(n){return n.hidden?"?":n.color}))},n}());u._RF.pop()}}}));

System.register("chunks:///_virtual/ArtAssets.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;}],execute:function(){

/**
 * 专业美术贴图集中加载器。
 * 所有 PNG 放 assets/resources/ui，构建后自动进 resources bundle。
 * 工程导入器把 PNG 归类为 Texture2D（不是 SpriteFrame），因此这里加载纹理后
 * 在运行时构造 SpriteFrame —— 与引擎 SpriteFrame.createWithImage 的行为一致。
 */
const cc_1 = __req("cc");
const FILES = [
    'candy_tile', 'face_atlas', 'ammo_token', 'bg_gradient', 'home_bg',
    'boost_speed', 'boost_plus', 'boost_finger', 'boost_shuffle',
    // AI 生成的 3D 果冻图标（替换原先手绘几何图形）
    'icon_gear', 'icon_droplet', 'icon_play', 'icon_lock',
    'icon_cat', 'icon_pig', 'icon_elephant', 'icon_octopus', 'icon_frog',
    // v7.1：即梦全量素材第二批（炮位/弹仓/子弹/拖尾/金币/弹窗/按钮皮肤）
    'slot_rail', 'ammo_rack', 'bullet_skin', 'bullet_trail', 'icon_coin',
    'panel_fail', 'panel_win', 'panel_card', 'btn_skin',
];
const frames = new Map();
const textures = new Map();
const listeners = [];
let started = false;
class ArtAssets {
    /** 启动加载；每张贴图就绪后触发回调，UI 可先出图再补齐，不阻塞启动 */
    static loadAll(onReady) {
        if (onReady)
            listeners.push(onReady);
        if (started)
            return;
        started = true;
        // v7.2 全局只读 texture getter：供 ShootingSystem 等不能新增依赖的模块取纹理
        globalThis.__pbTexture = (name) => { var _a; return (_a = textures.get(name)) !== null && _a !== void 0 ? _a : null; };
        // 只读诊断：暴露每张贴图加载状态，供 Creator 预览/真机排查资源缺失
        globalThis.__pbArt = () => FILES.map(n => ({
            name: n,
            loaded: frames.has(n),
            path: `ui/${n}/texture`,
        }));
        for (const name of FILES) {
            cc_1.resources.load(`ui/${name}/texture`, cc_1.Texture2D, (err, tex) => {
                if (err || !tex) {
                    console.warn(`[Art] 贴图加载失败 ui/${name}/texture`, err);
                    return;
                }
                const sf = new cc_1.SpriteFrame();
                sf.texture = tex; // _refreshTexture 自动把 rect/originalSize 设为整张图
                textures.set(name, tex);
                frames.set(name, sf);
                listeners.slice().forEach(cb => cb());
            });
        }
    }
    static frame(name) {
        var _a;
        return (_a = frames.get(name)) !== null && _a !== void 0 ? _a : null;
    }
    /** v7.2：按名字取已加载纹理（子弹皮/拖尾等 3D 材质用） */
    static texture(name) {
        var _a;
        return (_a = textures.get(name)) !== null && _a !== void 0 ? _a : null;
    }
    /** 糖果方块 3D 材质用的纹理（左半圆角糖面 + 右半五官图案的分区图） */
    static candyTexture() {
        var _a;
        // 方块表面必须用近乎纯白的果冻贴图 candy_tile，顶点色才能透出糖果色。
        // face_atlas 是透明背景的表情贴片（眼睛+嘴巴），采样到透明区会把顶点色乘成黑色，
        // 导致方块全黑（黑底黄网格）。它只作保留资源，不再用作方块主体贴图。
        return (_a = textures.get('candy_tile')) !== null && _a !== void 0 ? _a : null;
    }
    /** 3D 场景背后的渐变背景纹理 */
    static backgroundTexture() {
        var _a;
        return (_a = textures.get('bg_gradient')) !== null && _a !== void 0 ? _a : null;
    }
    /** 首页 3D 大黄鸡的蓝天草地背景纹理 */
    static homeBackgroundTexture() {
        var _a;
        return (_a = textures.get('home_bg')) !== null && _a !== void 0 ? _a : null;
    }
    static get loadedCount() { return frames.size; }
}
ArtAssets = ArtAssets;
n("ArtAssets",ArtAssets);}}}));System.register("chunks:///_virtual/AudioManager.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(o){var t,s,i,e,l,u;return{setters:[function(o){t=o.createForOfIteratorHelperLoose,s=o.createClass},function(o){i=o.cclegacy,e=o.AudioSource,l=o.resources,u=o.AudioClip}],execute:function(){i._RF.push({},"567dcrqG1NOyoms/j1jqA5m","AudioManager",void 0);var n=["bgm","click","load","shoot","hit","combo","unlock","win","fail","waveclear"];o("AudioManager",function(){function o(o){var t;this.source=void 0,this.clips=new Map,this.loaded=!1,this.muted=!1,this.lastPlay=new Map,this.MIN_GAP={hit:.045,shoot:.05,combo:.12,click:.03},this.VOLUME={bgm:.42,hit:.55,shoot:.4,combo:.7},this.sfxPool=[],this.sfxCursor=0,this.source=null!=(t=o.getComponent(e))?t:o.addComponent(e),this.source.loop=!1,this.source.playOnAwake=!1,this.loadAll()}var i=o.prototype;return i.loadAll=function(){for(var o=this,t=n.length,s=function(){var s=e[i];l.load("audio/"+s,u,(function(i,e){!i&&e&&o.clips.set(s,e),0==--t&&(o.loaded=!0,console.log("[Audio] 已加载 "+o.clips.size+"/"+n.length+" 音频剪辑"),o.playBGM())}))},i=0,e=n;i<e.length;i++)s()},i.setMuted=function(o){this.muted=o,o?this.source.stop():this.playBGM(),this.updateBgmVolume()},i.updateBgmVolume=function(){var o,t;this.source.playing&&"bgm"===(null==(o=this.source.clip)?void 0:o.name)&&(this.source.volume=this.muted?0:null!=(t=this.VOLUME.bgm)?t:.5)},i.playBGM=function(){var o;if(!this.muted){var t=this.clips.get("bgm");t&&(this.source.playing&&this.source.clip===t||(this.source.clip=t,this.source.loop=!0,this.source.volume=null!=(o=this.VOLUME.bgm)?o:.5,this.source.play(),console.log("[Audio] BGM 播放")))}},i.play=function(o,t){var s,i,e;if(void 0===t&&(t=1),!this.muted&&this.loaded){var l=this.clips.get(o);if(l){var u=Date.now()/1e3,n=null!=(s=this.MIN_GAP[o])?s:0;if(!(n>0&&u-(null!=(i=this.lastPlay.get(o))?i:0)<n)){this.lastPlay.set(o,u);var r=this.nextSfxSource();r&&(r.clip=l,r.loop=!1,r.volume=(null!=(e=this.VOLUME[o])?e:.7)*t,r.play())}}}},i.nextSfxSource=function(){if(0===this.sfxPool.length)for(var o=this.source.node,t=0;t<4;t++){var s=o.addComponent(e);s.playOnAwake=!1,s.loop=!1,this.sfxPool.push(s)}var i=this.sfxPool[this.sfxCursor%this.sfxPool.length];return this.sfxCursor++,null!=i?i:null},i.stopAll=function(){this.source.stop();for(var o,s=t(this.sfxPool);!(o=s()).done;){o.value.stop()}},s(o,[{key:"isLoaded",get:function(){return this.loaded}},{key:"isMuted",get:function(){return this.muted}}]),o}());i._RF.pop()}}}));

System.register("chunks:///_virtual/Backdrop.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts"],(function(e){var t,i,r,n,s,o,a,d,l,u;return{setters:[function(e){t=e.createClass},function(e){i=e.cclegacy,r=e.Node,n=e.Layers,s=e.MeshRenderer,o=e.utils,a=e.Vec3,d=e.Material,l=e.Color},function(e){u=e.ArtAssets}],execute:function(){i._RF.push({},"f97d26+aGpOtIbjmutvdEe9","Backdrop",void 0);e("Backdrop",function(){function e(e){this.node=void 0,this.renderer=void 0,this.material=null,this.applied=!1,this.node=new r("Backdrop"),this.node.layer=n.Enum.DEFAULT,e.addChild(this.node),this.node.setPosition(0,0,-6),this.renderer=this.node.addComponent(s);var t=9.5,i=[-t/2,-9.5,0,t/2,-9.5,0,t/2,9.5,0,-t/2,9.5,0],u=o.createMesh({positions:i,normals:[0,0,1,0,0,1,0,0,1,0,0,1],uvs:[0,0,1,0,1,1,0,1],indices:[0,1,2,0,2,3],minPosition:new a(-100,-100,-100),maxPosition:new a(100,100,100)});this.renderer.mesh=u;var c=new d;c.initialize({effectName:"builtin-unlit",defines:{USE_TEXTURE:!0}}),c.setProperty("mainColor",new l(255,255,255,255)),this.renderer.setMaterial(c,0),this.material=c}var i=e.prototype;return i.applyArt=function(){var e;if(!this.applied){var t=u.backgroundTexture();t&&(this.applied=!0,null==(e=this.material)||e.setProperty("mainTexture",t))}},i.destroy=function(){var e,t;null==(e=this.renderer.mesh)||e.destroy(),null==(t=this.material)||t.destroy(),this.node.destroy()},t(e,[{key:"root",get:function(){return this.node}}]),e}());i._RF.pop()}}}));

System.register("chunks:///_virtual/BoostManager.ts",["./rollupPluginModLoBabelHelpers.js","cc","./AmmoQueue.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"AmmoQueue":2};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;}],execute:function(){

/**
 * 道具与广告增益（规格书 2.4 / 3 破局手段，全部激励视频，禁止插屏）
 */
const AmmoQueue_1 = __req("../ammo/AmmoQueue");
class BoostManager {
    constructor() {
        this.extraUntil = 0;
    }
    /** 速度×2：15 秒射速翻倍 */
    speed2x(state) {
        state.speedBoostUntil = state.elapsed + 15;
    }
    /** 加槽位：20 秒临时解锁上方两个广告炮位 */
    addSlot(state) {
        state.extraSlotsUnlocked = true;
        this.extraUntil = state.elapsed + 20;
        state.slots[5].unlocked = true;
        state.slots[6].unlocked = true;
    }
    /** 任意指：直接把指定球装入炮位 */
    anyPick(state, slotIndex, ballId) {
        return state.loadBallById(slotIndex, ballId);
    }
    /** 随机排：只重排可见窗口 */
    shuffle(state) { AmmoQueue_1.AmmoQueue.shuffle(state); }
    /** 看广告永久解锁本关上方两个广告炮位 */
    unlockSlots(state) {
        state.extraSlotsUnlocked = true;
        state.slots[5].unlocked = true;
        state.slots[6].unlocked = true;
    }
    /** Unblock：移除一个卡死炮位里的球（看广告） */
    unblock(state, slotIndex) {
        const slot = state.slots[slotIndex];
        if (slot === null || slot === void 0 ? void 0 : slot.ball) {
            slot.ball = null;
            slot.blocked = false;
            return true;
        }
        return false;
    }
    /** v3.0 失败复活（冻结文档 §5.5，方案 A 卡死球代消）：
     *  看激励视频 → 选一个卡死炮位 → 该球发数 N 代消 N 个同色方块（球/方块各减 N，守恒保持）。
     *  每关最多 3 次；用满返回 false，由上层弹「重开本关」。 */
    revive(state) {
        var _a;
        if (state.phase !== 'failed')
            return false;
        if (!state.canRevive())
            return false;
        const slot = (_a = state.slots.find(s => s.unlocked && s.ball)) !== null && _a !== void 0 ? _a : state.slots.find(s => s.ball);
        if (!slot || !slot.ball)
            return false;
        state.phase = 'playing';
        state.stallTimer = 0;
        state.discardBallAndVoxels(slot.index);
        for (const s of state.slots)
            s.blocked = false;
        return true;
    }
    tick(state) {
        if (this.extraUntil > 0 && state.elapsed >= this.extraUntil) {
            this.extraUntil = 0;
            state.slots[5].unlocked = false;
            state.slots[6].unlocked = false;
        }
    }
}
BoostManager = BoostManager;
n("BoostManager",BoostManager);}}}));System.register("chunks:///_virtual/consentGate.ts",["cc","./L10n.ts"],(function(n){var e,t,o,i,d,l,a,r,s,c,u,C,g,m,f,h;return{setters:[function(n){e=n.cclegacy,t=n.sys,o=n.director,i=n.Director,d=n.Canvas,l=n.Node,a=n.UITransform,r=n.BlockInputEvents,s=n.UIOpacity,c=n.Widget,u=n.Graphics,C=n.Color,g=n.Label,m=n.Mask,f=n.LabelOutline},function(n){h=n.T}],execute:function(){n("applyLayerRecursive",y),e._RF.push({},"146cfQc79j7Jfh3MW1GUQc6","consentGate",void 0);var p="pixelblast_privacy_consent_v1",v=n("UI_LAYER_FALLBACK",33554432),_=h.privacyText,w=h.termsText;function y(n,e){n&&n.isValid&&(n.layer=e,n.children.forEach((function(n){return y(n,e)})))}var b=n("ConsentGate",function(){function n(){}return n.isAgreed=function(){if(null===n._agreed)try{n._agreed="1"===t.localStorage.getItem(p)}catch(e){n._agreed=!1}return n._agreed},n.agree=function(){n._agreed=!0;try{t.localStorage.setItem(p,"1")}catch(n){}n.dismiss();var e=n._agreeCbs;n._agreeCbs=[],e.forEach((function(n){try{n()}catch(n){}}))},n.onAgreed=function(e){n.isAgreed()?e():n._agreeCbs.push(e)},n.bootstrap=function(){if(!n._booted){n._booted=!0;try{o.on(i.EVENT_AFTER_SCENE_LAUNCH,(function(){return n.ensure()}))}catch(n){}n.ensure(),setTimeout((function(){return n.ensure()}),800),setTimeout((function(){return n.ensure()}),2500)}},n.ensure=function(){if(n.isAgreed())n._modal&&n._modal.isValid&&n._modal.destroy();else{var e=o.getScene();if(e&&(n._mountedScene!==e.name||!n._modal||!n._modal.isValid)){var t=n.findHost(e);t&&n.mount(t,e.name)}}},n.findHost=function(n){try{var e=n.getComponentInChildren(d);if(e&&e.node&&e.node.isValid)return e.node;var t=n.getChildByName("Canvas");if(t)return t}catch(n){}return null},n.dismiss=function(){n._modal&&n._modal.isValid&&n._modal.destroy(),n._mountedScene=""},n.mount=function(e,t){n._modal&&n._modal.isValid&&n._modal.destroy();var o=e.layer||v,i=new l("ConsentGateRoot");i.addComponent(a),i.addComponent(r),i.addComponent(s);var d=i.addComponent(c);d.isAlignLeft=!0,d.isAlignRight=!0,d.isAlignTop=!0,d.isAlignBottom=!0,d.left=0,d.right=0,d.top=0,d.bottom=0;var m=i.addComponent(u);m.fillColor=new C(0,0,0,160),m.rect(-1e3,-1100,2e3,2200),m.fill();var f=new l("Panel");f.addComponent(a).setContentSize(400,820);var p=f.addComponent(u);p.fillColor=new C(255,255,255,255),p.roundRect(-200,-410,400,820,24),p.fill(),f.addComponent(s),i.addChild(f),n.addLabel(f,h.consentTitle,0,350,28,new C(31,56,100,255),null,700,380),n.addLabel(f,h.consentBody,0,168,17,new C(70,70,80,255),null,400,360);var b=n.addLink(f,h.consentPolicy,0,12,(function(){return n.openPolicy(h.consentPolicy,_,o)})),S=n.addLink(f,h.consentTerms,0,-34,(function(){return n.openPolicy(h.consentTerms,w,o)}));b.setSiblingIndex(f.children.length-1),S.setSiblingIndex(f.children.length-1);var A=n.addLabel(f,"",0,-92,15,new C(200,40,40,255),null,400,360);n.addButton(f,h.consentNotNow,-96,-250,176,78,new C(255,255,255,255),new C(170,170,175,255),new C(120,120,125,255),(function(){A.getComponent(g).string=h.consentNotNowHint})),n.addButton(f,h.consentAgree,96,-250,176,78,new C(34,181,115,255),new C(20,120,78,255),new C(255,255,255,255),(function(){return n.agree()})),i.setSiblingIndex(e.children.length-1),e.addChild(i),y(i,o),i.setSiblingIndex(e.children.length-1),n._modal=i,n._mountedScene=t,console.log("[ConsentGate] modal mounted on",t,"layer",o)},n.openPolicy=function(e,t,i){var d=o.getScene(),f=d?n.findHost(d):null;if(f){var h=new l("PolicyViewer");h.addComponent(a),h.addComponent(r),h.addComponent(s);var p=h.addComponent(c);p.isAlignLeft=!0,p.isAlignRight=!0,p.isAlignTop=!0,p.isAlignBottom=!0,p.left=0,p.right=0,p.top=0,p.bottom=0;var v=h.addComponent(u);v.fillColor=new C(244,246,250,255),v.rect(-1e3,-1100,2e3,2200),v.fill(),n.addLabel(h,e,0,560,30,new C(31,56,100,255),null,700);var _=new l("Close");_.addComponent(a).setContentSize(88,88);var w=_.addComponent(u);w.fillColor=new C(31,56,100,255),w.circle(0,0,34),w.fill(),n.addLabel(_,"X",0,0,30,new C(255,255,255,255),null,700),_.on(l.EventType.TOUCH_END,(function(){return h.destroy()})),h.addChild(_),_.setPosition(280,560,0);var b=new l("View");b.addComponent(a).setContentSize(620,1020),b.addComponent(m),b.setPosition(0,-20,0),h.addChild(b);var S=new l("Content"),A=S.addComponent(a);A.setContentSize(600,100);var E=new l("lb"),T=E.addComponent(a);T.setContentSize(600,100);var L=E.addComponent(g);L.string=t,L.fontSize=20,L.lineHeight=30,L.color=new C(50,50,58,255),L.horizontalAlign=g.HorizontalAlign.LEFT,L.verticalAlign=g.VerticalAlign.TOP,L.overflow=g.Overflow.NONE,S.addChild(E),S.setPosition(0,480,0),b.addChild(S);var z=0,P=function(){var n=A.height;z=n>1020?-(n-1020):0,S.position.y>0&&S.setPosition(0,0,0),S.position.y<z&&S.setPosition(0,z,0)};b.on(l.EventType.TOUCH_MOVE,(function(n){var e=n.getDelta().y,t=S.position.y+e;t>0&&(t=0),t<z&&(t=z),S.setPosition(0,t,0)}),b),b.scheduleOnce((function(){T.height=L.contentSize.height,A.height=Math.max(L.contentSize.height,100),P()}),.05),b.scheduleOnce(P,.3),h.setSiblingIndex(f.children.length-1),f.addChild(h),y(h,i),h.setSiblingIndex(f.children.length-1),console.log("[ConsentGate] policy viewer:",e)}},n.addLabel=function(n,e,t,o,i,d,r,s,c){var u=new l("lb"),m=u.addComponent(a),h=u.addComponent(g);if(h.string=e,h.fontSize=i,h.lineHeight=Math.round(1.45*i),h.isBold=(s||400)>=700,h.color=d||new C(51,51,51,255),r){var p=u.addComponent(f);p.color=r,p.width=2.5}return h.horizontalAlign=g.HorizontalAlign.CENTER,h.verticalAlign=g.VerticalAlign.CENTER,c&&(m.setContentSize(c,Math.round(1.45*i*12)),h.overflow=g.Overflow.RESIZE_HEIGHT),u.setPosition(t,o,0),n.addChild(u),u},n.addLink=function(e,t,o,i,d){var r=n.addLabel(e,t,o,i,22,new C(46,117,182,255),null,700);r.addComponent(a).setContentSize(360,52);var s=new l("u");s.addComponent(a).setContentSize(300,4);var c=s.addComponent(u);return c.fillColor=new C(46,117,182,255),c.rect(-150,0,300,4),c.fill(),s.setPosition(0,-18,0),r.addChild(s),r.on(l.EventType.TOUCH_END,d),r},n.addButton=function(e,t,o,i,d,r,c,C,g,m){var f=new l("btn_"+t);f.addComponent(a).setContentSize(d,r);var h=f.addComponent(u);h.fillColor=c,h.strokeColor=C,h.lineWidth=3,h.roundRect(-d/2,-r/2,d,r,16),h.fill(),h.stroke();var p=d<200?22:26;return n.addLabel(f,t,0,0,p,g,null,700,d-16),f.addComponent(s),f.on(l.EventType.TOUCH_END,m),e.addChild(f),f.setPosition(o,i,0),f},n}());b._agreed=null,b._booted=!1,b._modal=null,b._mountedScene="",b._agreeCbs=[],e._RF.pop()}}}));

System.register("chunks:///_virtual/Constants.ts",["cc","./L10n.ts"],(function(e){var t,n;return{setters:[function(e){t=e.cclegacy},function(e){n=e.T}],execute:function(){e({colorIndex:function(e){return a.findIndex((function(t){return t.key===e}))},colorOf:function(e){return a.find((function(t){return t.key===e}))},hexToRGB:function(e){var t=e.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]},shade:function(e,t){return e.map((function(e){var n=t>=0?e+(255-e)*t:e*(1+t);return Math.max(0,Math.min(255,Math.round(n)))}))}}),t._RF.push({},"b4f84pwtfFOUUldz31NnsZv","Constants",void 0);e("DESIGN",{WIDTH:432,HEIGHT:960,SAFE_TOP:48,SAFE_BOTTOM:24}),e("MAX_LEVEL",600);var a=e("PALETTE",[{key:"R",hex:"#FF5C7A",name:n.paletteNames[0]},{key:"O",hex:"#FF9A3C",name:n.paletteNames[1]},{key:"Y",hex:"#FFD84D",name:n.paletteNames[2]},{key:"G",hex:"#4FD98C",name:n.paletteNames[3]},{key:"C",hex:"#36D6D0",name:n.paletteNames[4]},{key:"B",hex:"#4DA8FF",name:n.paletteNames[5]},{key:"P",hex:"#B57BFF",name:n.paletteNames[6]},{key:"W",hex:"#F2F5FF",name:n.paletteNames[7]},{key:"K",hex:"#2B2F45",name:n.paletteNames[8]},{key:"N",hex:"#4C8CE8",name:n.paletteNames[9]}]);e("COLOR_KEYS",a.map((function(e){return e.key})));e("LAYOUT",{FIGURE_CENTER_Y:676,FIGURE_RADIUS:172,CANNON_Y:300,CANNON_RADIUS:27,SLOT_XS:[56,136,216,296,376],AD_SLOT_XS:[116,316],AD_CANNON_Y:370,FREE_SLOTS:[0,1,2,3,4],AMMO_TOP_Y:222,AMMO_ROW_H:54,AMMO_CELL:62,AMMO_COLS:5,HUD_Y:908,BOOST_Y:40,BOOST_LABELS:n.boostLabels}),e("WORLD",{FIGURE_CENTER:[0,1.2,0],CELL:.14,CAMERA_POS:[0,0,24],CAMERA_FOV:34,CANNON_Y:-2.76,CANNON_XS:[-2.44,-1.22,0,1.22,2.44],AD_CANNON_Y:-2.16,AD_CANNON_XS:[-1.53,1.53],BULLET_SPEED:26,AUTO_SPIN:9,FIGURE_SPIN:16}),e("TIMING",{SHOT_INTERVAL:.1,SHOT_INTERVAL_FAST:.055,COMBO_FREEZE:1.1,COMBO_RESET:2.4,FAIL_GRACE:12,WAVE_PAUSE:.9,REVIVE_SECONDS:25}),e("PLATFORM_IDS",{GAME_ID:"7706834048378816530",REWARDED_PLACEMENT_ID:"ad7710126469795645461"});t._RF.pop()}}}));

System.register("chunks:///_virtual/GameController3D.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts","./Backdrop.ts","./HomeBackdrop.ts","./AudioManager.ts","./AmmoQueue.ts","./BoostManager.ts","./ShootingSystem.ts","./LevelGenerator.ts","./PlatformBridge.ts","./GameHUD.ts","./Screens.ts","./UIKit.ts","./VoxelFigure.ts","./HomeFigure.ts","./Constants.ts","./L10n.ts","./GameState.ts","./PlayerProfile.ts"],(function(t){var e,o,i,s,n,a,r,l,u,h,c,d,f,p,v,g,m,w,k,y,b,S,A,T,C,R,B,I,L,P,D;return{setters:[function(t){e=t.inheritsLoose,o=t.createForOfIteratorHelperLoose,i=t.extends},function(t){s=t.cclegacy,n=t._decorator,a=t.director,r=t.Node,l=t.Layers,u=t.Camera,h=t.Color,c=t.Component},function(t){d=t.ArtAssets},function(t){f=t.Backdrop},function(t){p=t.HomeBackdrop},function(t){v=t.AudioManager},function(t){g=t.AmmoQueue},function(t){m=t.BoostManager},function(t){w=t.ShootingSystem},function(t){k=t.LevelGenerator},function(t){y=t.PlatformBridge},function(t){b=t.GameHUD},function(t){S=t.Screens},function(t){A=t.makeNode},function(t){T=t.VoxelFigure},function(t){C=t.HomeFigure},function(t){R=t.WORLD,B=t.DESIGN,I=t.MAX_LEVEL},function(t){L=t.T},function(t){P=t.GameState},function(t){D=t.PlayerProfile}],execute:function(){var U;s._RF.push({},"fd31fII+SOEtMBNBArPPVhV","GameController3D",void 0);var x=n.ccclass;t("GameController3D",x("GameController3D")(U=function(t){function s(){for(var e,o=arguments.length,i=new Array(o),s=0;s<o;s++)i[s]=arguments[s];return(e=t.call.apply(t,[this].concat(i))||this).state=new P,e.generator=new k,e.boosts=new m,e.figure=void 0,e.backdrop=void 0,e.homeFigure=void 0,e.homeBackdrop=void 0,e.shooting=void 0,e.hud=void 0,e.screens=void 0,e.levelNo=1,e.hudTimer=0,e.tutorialTimer=0,e.failedShown=!1,e.wonShown=!1,e.audio=void 0,e.lastComboTier=0,e.profile=new D,e}e(s,t);var n=s.prototype;return n.onLoad=function(){var t=this,e=a.getScene();if(e){var s=new r("MainCamera");s.setPosition(R.CAMERA_POS[0],R.CAMERA_POS[1],R.CAMERA_POS[2]),s.layer=l.Enum.DEFAULT,e.addChild(s);var n=s.addComponent(u);n.projection=u.ProjectionType.PERSPECTIVE,n.fov=R.CAMERA_FOV,n.near=.1,n.far=200,n.priority=0,n.visibility=l.Enum.DEFAULT,n.clearFlags=7,n.clearColor=new h(108,96,148,255);var c=A(e,"WorldRoot",0,0,100,100);c.layer=l.Enum.DEFAULT,this.backdrop=new f(c),this.figure=new T(c),this.homeBackdrop=new p(c),this.homeFigure=new C(c,1),this.shooting=new w(c),this.audio=new v(this),this.shooting.onShoot=function(){return t.audio.play("shoot")},this.shooting.onHit=function(e){t.audio.play("hit");var o=Math.floor(e/25);o>t.lastComboTier&&(t.lastComboTier=o,t.audio.play("combo")),e>0&&e%5==0&&t.profile.reportCombo(e)};var m=e.getChildByName("Canvas");this.hud=new b(m),this.hud.onAmmoClick=function(e){return t.onAmmo(t.hud.ballIdAt(e,t.state))},this.hud.onSlotTap=function(e){return t.onSlotTap(e)},this.hud.onBoost=function(e){return t.onBoost(e)},this.hud.onFreeSpin=function(){return t.onFreeSpin()},this.screens=new S(m),this.screens.onStart=function(){t.audio.play("click"),t.audio.playBGM(),t.startRun()},this.screens.onRevive=function(){return t.revive()},this.screens.onRestart=function(){return t.startLevel(t.levelNo)},this.screens.onNext=function(){return t.startLevel(t.levelNo+1)},this.screens.onCatalog=function(){return t.startRun()},this.screens.onRank=function(){t.audio.play("click");var e=t.profile.data;t.screens.setRankText(L.rankLines({unlockedLevel:e.unlockedLevel,totalLevelsCleared:e.totalLevelsCleared,bestCombo:e.bestCombo,totalBlocks:e.totalBlocks,coins:e.coins,shapes:e.collectedShapes.length,signInDays:e.signIn.streak})),t.screens.showRank()},this.screens.onSettings=function(){t.audio.play("click"),t.screens.showSettings()},this.screens.onToggleSound=function(){return t.audio.setMuted(!t.audio.isMuted)},this.screens.onReward=function(){t.audio.play("click"),t.openRewardCenter()},this.screens.onSignIn=function(e){return t.doSignIn(e)},this.screens.onClaimAll=function(e){return t.doClaimAll(e)},this.screens.onBuyRevive=function(){return t.doBuyRevive()};var k=A(m,"DragLayer",0,230,B.WIDTH,300);k.on(r.EventType.TOUCH_START,(function(){t.figure.freeSpinUnlocked&&(t.figure.dragging=!0)}),k),k.on(r.EventType.TOUCH_MOVE,(function(e){if(t.figure.freeSpinUnlocked){var o=e.getDelta();t.figure.drag(o.x,o.y)}}),k),k.on(r.EventType.TOUCH_END,(function(){t.figure.dragging=!1}),k),k.on(r.EventType.TOUCH_CANCEL,(function(){t.figure.dragging=!1}),k),y.bootstrap(),this.profile.markPlay(),this.hud.root.active=!1,this.screens.showHome(),this.refreshProfileUI();var I=this.profile.checkReturnGift();I&&this.screens.showReturnGift(I.days,I.coins),this.showWorldHome(!0);try{var P,D;/[?&]autostart=1/.test(null!=(P=null==(D=globalThis.location)?void 0:D.href)?P:"")&&(this.audio.playBGM(),this.startRun())}catch(t){}d.loadAll((function(){var e,o,i,s,n,a;null==(e=t.backdrop)||e.applyArt(),null==(o=t.figure)||o.renderer.applyArt(),null==(i=t.homeBackdrop)||i.applyArt(),null==(s=t.homeFigure)||s.applyArt(),null==(n=t.screens)||n.applyArt(),null==(a=t.hud)||a.applyArt()}));try{globalThis.__pb={snapshot:function(){return t.state.snapshot()},slotBlocked:function(){return t.state.slots.map((function(t){var e,o,i,s;return{color:null!=(e=null==(o=t.ball)?void 0:o.color)?e:null,shots:null!=(i=null==(s=t.ball)?void 0:s.shots)?i:0,unlocked:t.unlocked,blocked:t.blocked}}))},boost:function(){var e;return{speedUntil:t.state.speedBoostUntil,elapsed:t.state.elapsed,speedActive:t.state.elapsed<t.state.speedBoostUntil,phase:t.state.phase,consentAgreed:null!=(e=globalThis.__consentAgreed)?e:null}},audio:function(){var e,o,i,s,n,a;return{loaded:null!=(e=null==(o=t.audio)?void 0:o.isLoaded)&&e,muted:null!=(i=null==(s=t.audio)?void 0:s.isMuted)&&i,clipCount:null!=(n=null==(a=t.audio)||null==(a=a.clips)?void 0:a.size)?n:-1}},conservation:function(){var e=t.state,i={},s={},n={},a={};if(e.plan)for(var r,l=o(null!=(u=e.plan.waves[e.waveIndex])?u:[]);!(r=l()).done;){var u,h,c=r.value;i[c.color]=(null!=(h=i[c.color])?h:0)+1}for(var d,f=o(e.voxels);!(d=f()).done;){var p,v=d.value;v.alive&&(s[v.color]=(null!=(p=s[v.color])?p:0)+1)}for(var g,m=o(e.queue);!(g=m()).done;){var w,k=g.value;n[k.color]=(null!=(w=n[k.color])?w:0)+k.shots}for(var y,b=o(e.slots);!(y=b()).done;){var S,A=y.value;A.ball&&(n[A.ball.color]=(null!=(S=n[A.ball.color])?S:0)+A.ball.shots)}for(var T=0,C=Object.keys(i);T<C.length;T++){var R,B=C[T];a[B]=null!=(R=e.consumed[B])?R:0}var I=Object.keys(i);return{remaining:e.remaining,wave:e.waveIndex+1,perColor:I.map((function(t){var e,o,r,l,u,h=(null!=(e=a[t])?e:0)+(null!=(o=n[t])?o:0);return{c:t,init:i[t],consumed:null!=(r=a[t])?r:0,voxel:null!=(l=s[t])?l:0,ammo:null!=(u=n[t])?u:0,total:h,ok:h===i[t]}}))}},clickableBalls:function(){return t.state.queue.slice(0,10).map((function(e,o){return{i:o,id:e.id,color:e.color,shots:e.shots,clickable:g.canClick(t.state,e)}}))},ammoGrid:function(){for(var e,o,i=g.visible(t.state),s=null!=(e=null==(o=t.state.plan)?void 0:o.params.cols)?e:5,n={},a=function(e){n[e]=i.filter((function(t){return t.col===e})).map((function(e){return{id:e.id,color:e.color,shots:e.shots,clickable:g.canClick(t.state,e)}}))},r=0;r<s;r++)a(r);return n},frozenAmmo:function(){return t.state.frozenAmmoViolations()},refillLog:function(){return t.state.refillLogSnapshot()},yaw:function(){var e,o;return null!=(e=null==(o=t.figure)?void 0:o.yaw)?e:0},openReward:function(e){t.syncRewardData(),t.screens.openReward(null!=e?e:"signin")},profile:function(){return i({},t.profile.data)},freeSpin:function(){var e,o,i,s;return{unlocked:null!=(e=null==(o=t.figure)?void 0:o.freeSpinUnlocked)&&e,cell:null!=(i=null==(s=t.figure)?void 0:s.renderer.cell)?i:0}}}}catch(t){}}},n.showWorldHome=function(t){if(this.homeFigure&&(this.homeFigure.root.active=t),this.homeBackdrop&&(this.homeBackdrop.root.active=t),this.backdrop&&(this.backdrop.root.active=!t),this.figure&&(this.figure.root.active=!t),!t){var e,o=null==(e=a.getScene())||null==(e=e.getChildByName("MainCamera"))?void 0:e.getComponent(u);o&&(o.clearColor=new h(108,96,148,255))}},n.update=function(t){var e,o=Math.min(.05,t);if(null!=(e=this.homeFigure)&&e.root.active&&this.homeFigure.update(o),this.figure.update(o,this.state),this.shooting.update(o,this.state,this.figure),this.boosts.tick(this.state),this.state.tick(o),this.hud.tickToast(o),"tutorial"===this.state.phase&&(this.tutorialTimer+=o,this.tutorialTimer>3.2&&(this.state.phase="playing")),"playing"===this.state.phase&&this.state.isWaveClear){var i=this.state.plan;this.state.waveIndex+1<i.waves.length?(this.audio.play("waveclear"),this.state.loadWave(this.state.waveIndex+1),this.figure.setVoxels(this.state.voxels),this.shooting.clear()):this.state.phase="won"}if("failed"!==this.state.phase||this.failedShown||(this.failedShown=!0,this.audio.play("fail"),this.screens.showFailed(L.failInfoDefault)),"won"===this.state.phase&&!this.wonShown){var s;this.wonShown=!0,this.audio.play("win");var n=this.state.comboPeak,a=this.state.plan,r=a.waves.reduce((function(t,e){return t+e.length}),0),l=null!=(s=a.shape)?s:"chick",u=this.profile.onLevelCleared(this.levelNo,l,n,r);this.state.coins=this.profile.data.coins,this.refreshProfileUI();var h=this.profile.data.totalLevelsCleared%5==0?L.milestone:"";this.screens.showWon(L.winInfo(n,u,h))}this.hudTimer+=o,this.hudTimer>=.05&&(this.hudTimer=0,this.hud.refresh(this.state))},n.startRun=function(){var t=Math.max(1,Math.min(I,this.profile.data.unlockedLevel));try{var e,o,i=/[?&]level=(\d+)/.exec(null!=(e=null==(o=globalThis.location)?void 0:o.href)?e:"");i&&(t=Math.max(1,Math.min(I,parseInt(i[1],10))))}catch(t){}this.startLevel(t)},n.startLevel=function(t){var e;this.levelNo=t;var o=this.generator.generate(t);this.state.loadLevel(o),this.state.coins=this.profile.data.coins,this.lastComboTier=0,this.showWorldHome(!1),this.figure.setVoxels(this.state.voxels),this.figure.refreshVisibility(this.state),this.figure.freeSpinUnlocked=!1,this.figure.dragging=!1,this.hud.setFreeSpin(!1),this.shooting.clear(),this.tutorialTimer=0,this.failedShown=!1,this.wonShown=!1,this.screens.hideAll(),this.showWorldHome(!1),this.hud.root.active=!0,this.hud.setTutorial(null!=(e=o.tutorial)?e:""),this.hud.refresh(this.state);var i=this.state.conservation();i.ok||console.warn("[守恒异常]",i.detail);var s=o.waves.map((function(t){return t.length})).join("/");console.log("[关卡 "+t+"] 可打块="+this.state.remaining+" 波次方块="+s+" 弹药="+this.state.queue.length+" 波次="+o.waves.length)},n.onAmmo=function(t){if("tutorial"===this.state.phase&&(this.state.phase="playing"),"playing"===this.state.phase&&null!=t){var e=this.state.queue.find((function(e){return e.id===t}));if(e&&g.canClick(this.state,e)){var o=this.state.slots.findIndex((function(t){return t.unlocked&&!t.ball}));if(!(o<0))this.state.loadChosenBall(o,t)&&this.audio.play("load"),this.hud.refresh(this.state)}}},n.onSlotTap=function(t){var e=this;if("tutorial"===this.state.phase&&(this.state.phase="playing"),"playing"===this.state.phase){var o=this.state.slots[t];if(o)if(o.unlocked){if(!o.ball)this.state.loadBall(t)&&this.audio.play("load"),this.hud.refresh(this.state)}else this.withAd((function(){return e.boosts.unlockSlots(e.state)}))}},n.withAd=function(t,e){var o=this;void 0===e&&(e=L.boostPick),this.hud.showToast(L.adPrompt,1.2),y.reviveWithAd((function(){t(),o.audio.play("unlock"),o.hud.showToast(L.adDone(e),1.6),o.hud.refresh(o.state)}),(function(){o.hud.showToast(L.adIncomplete,1.8)}))},n.onFreeSpin=function(){var t=this;this.audio.play("click"),this.figure.freeSpinUnlocked?this.hud.showToast(L.spinUnlocked,1.4):"home"!==this.state.phase?this.withAd((function(){t.figure.freeSpinUnlocked=!0,t.hud.setFreeSpin(!0)}),L.freeSpin):this.hud.showToast(L.needStart,1.4)},n.onBoost=function(t){var e=this;if(this.audio.play("click"),"playing"===this.state.phase)switch(t){case 0:this.withAd((function(){return e.boosts.speed2x(e.state)}),L.boostSpeed);break;case 1:this.withAd((function(){return e.boosts.addSlot(e.state)}),L.boostSlot);break;case 2:this.withAd((function(){var t=e.state.slots.findIndex((function(t){return t.unlocked&&!t.ball})),o=e.state.queue.find((function(t){return t.bubble<0}));t>=0&&o&&e.boosts.anyPick(e.state,t,o.id)}),L.boostPick);break;case 3:this.withAd((function(){return e.boosts.shuffle(e.state)}),L.boostShuffle)}else this.hud.showToast(L.needStart,1.4)},n.revive=function(){var t=this,e=function(){t.boosts.revive(t.state)&&(t.failedShown=!1,t.screens.hideAll(),t.refreshProfileUI())};this.profile.useRevive()?(this.audio.play("unlock"),this.hud.showToast(L.reviveCouponUsed,1.6),e()):this.withAd(e,L.revive)},n.openRewardCenter=function(){this.syncRewardData(),this.screens.openReward("signin")},n.syncRewardData=function(){var t=this.profile,e={signedToday:t.signedToday(),streak:t.data.signIn.streak,nextReward:t.nextSignInReward(),tasks:t.taskState(),shapes:t.data.collectedShapes,totalShapes:10,coins:t.data.coins,revives:t.data.freeRevives};this.screens.setRewardData(e)},n.refreshProfileUI=function(){this.screens.refreshProfile(this.profile.data.coins,this.profile.data.unlockedLevel,this.profile.data.freeRevives),this.syncRewardData()},n.doSignIn=function(t){var e=this,o=function(){var o=e.profile.signIn(t);o?(e.audio.play("unlock"),e.hud.showToast(L.signinDone(o.coins,o.coupon),2),e.state.coins=e.profile.data.coins,e.refreshProfileUI()):e.hud.showToast(L.signinAlreadyToday,1.4)};t?this.withAd(o,L.signinDouble):o()},n.doClaimAll=function(t){var e=this,o=function(){var o=e.profile.claimAllReadyTasks(t);o<=0?e.hud.showToast(L.taskNone,1.4):(e.audio.play("unlock"),e.hud.showToast(L.taskDone(o),1.8),e.state.coins=e.profile.data.coins,e.refreshProfileUI())};t?this.withAd(o,L.taskDouble):o()},n.doBuyRevive=function(){this.profile.buyRevive()?(this.audio.play("unlock"),this.hud.showToast(L.buyReviveDone,1.6),this.state.coins=this.profile.data.coins,this.refreshProfileUI()):this.hud.showToast(L.coinsNotEnough,1.6)},s}(c))||U);s._RF.pop()}}}));

System.register("chunks:///_virtual/GameHUD.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts","./Constants.ts","./L10n.ts","./AmmoQueue.ts","./UIKit.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"ArtAssets":2,"Constants":3,"L10n":4,"AmmoQueue":5,"UIKit":6};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;},function(m){__mods[3]=m;},function(m){__mods[4]=m;},function(m){__mods[5]=m;},function(m){__mods[6]=m;}],execute:function(){

/** 竖屏 HUD：顶部资源 / 5 炮位 / 弹药队列 / 四道具（代码创建，无图集） */
const cc_1 = __req("cc");
const ArtAssets_1 = __req("../art/ArtAssets");
const Constants_1 = __req("../core/Constants");
const L10n_1 = __req("../core/L10n");
const AmmoQueue_1 = __req("../ammo/AmmoQueue");
const UIKit_1 = __req("./UIKit");
// v7.2 即梦炮位托盘：slot_rail 含 5 个深紫圆槽，图 1200×514、5 圆心约 x=224/412/600/788/976。
// 缩放 80/188≈0.4255 后圆心间距=80，正好对准游戏 5 炮位 x=[56,136,216,296,376]（中心 216）。
const SLOT_RAIL_SCALE = 0.4255;
const SLOT_RAIL_W = 1200 * SLOT_RAIL_SCALE; // ≈511
const SLOT_RAIL_H = 514 * SLOT_RAIL_SCALE; // ≈219
const WHITE = (0, UIKit_1.col)('#FFFFFF');
const MUTED = (0, UIKit_1.col)('#B9C6E8');
// v4.1 弹药库局部布局：行高 66（原 54），顶排 238（原 222）。
// 糖球缩到 56/52，球间露 ~14px 给连接弹连线；3 排 238/172/106，
// 顶 263 < 炮位底 268，底 81 > 道具顶 76，不碰上下相邻元素。
const AMMO_TOP_Y = 238;
const AMMO_ROW_H = 66;
class GameHUD {
    /** 专业美术贴图子节点；先于文字创建，保证数字压在图案上面 */
    makeFace(parent, size) {
        const n = (0, UIKit_1.makeNode)(parent, 'ArtFace', 0, 0, size, size);
        const s = n.addComponent(cc_1.Sprite);
        s.type = cc_1.Sprite.Type.SIMPLE;
        s.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
        n.active = false;
        return s;
    }
    /** AI 图标 Sprite：挂在独立子节点，记录手绘兜底节点供贴图就绪后清除 */
    addIcon(parent, name, size, handDrawn) {
        const n = (0, UIKit_1.makeNode)(parent, 'Icon_' + name, 0, 0, size, size);
        const s = n.addComponent(cc_1.Sprite);
        s.type = cc_1.Sprite.Type.SIMPLE;
        s.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
        s.color = new cc_1.Color(255, 255, 255, 0); // 贴图未就绪前透明，避免白块
        this.artIcons.push({ sprite: s, name, handDrawn });
        return s;
    }
    constructor(parent) {
        var _a;
        this.slots = [];
        this.balls = [];
        /** 弹药节点池按球 id 固定绑定：重排时同一颗球换位置，而不是节点突然换成另一颗球的颜色/数字 */
        this.ballKeys = [];
        this.slotKeys = [];
        this.cols = 5;
        this.rows = 4;
        this.linkGraphics = null;
        this.toastTimer = 0;
        this.boostFaces = [];
        /** AI 生成图标：需要异步换图的 Sprite 都登记在这里，applyArt 统一套 frame */
        this.artIcons = [];
        /** 即梦炮位托盘 Sprite（5 圆槽连成一条），就绪后铺在 5 基础炮位底层 */
        this.slotRailSprite = null;
        /** 即梦弹仓底图 Sprite（5 列圆架），就绪后铺在弹药球底层 */
        this.ammoRackSprite = null;
        // Canvas 子节点原点在中心；把根节点移到左下角，内部即可用 0..432 / 0..960 绝对坐标
        this.root = (0, UIKit_1.makeNode)(parent, 'HUD', -Constants_1.DESIGN.WIDTH / 2, -Constants_1.DESIGN.HEIGHT / 2, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        // 像素云装饰已并入 AI 背景贴图（顶/底边缘），UI 层不再叠加半透明云块，
        // 避免云块盖在鲸鱼方块上造成"模糊压住方块"的观感。
        // 顶栏：参考图布局 —— 齿轮 + 水滴剩余数 / 动物图鉴行 / 关卡黑标 / 免广告标签
        const bar = (0, UIKit_1.makeNode)(this.root, 'TopBar', 216, Constants_1.LAYOUT.HUD_Y, 420, 100);
        // 设置齿轮（左上）：AI 果冻齿轮图标，手绘兜底
        const gear = (0, UIKit_1.makeNode)(bar, 'Gear', -178, 24, 44, 44);
        (0, UIKit_1.drawGear)(gear, 15, (0, UIKit_1.col)('#F2F5FF', 235));
        this.addIcon(gear, 'icon_gear', 42, gear);
        // 设置齿轮点击反馈：打开设置面板（音效开关/条款）。此前只画不绑，点了没反应。
        gear.on(cc_1.Node.EventType.TOUCH_END, () => { var _a; return (_a = this.onSettings) === null || _a === void 0 ? void 0 : _a.call(this); }, gear);
        // 水滴 + 剩余数量（参考图带水滴图标的胶囊）
        const remainTag = (0, UIKit_1.makeNode)(bar, 'RemainTag', -84, 24, 132, 40);
        (0, UIKit_1.fillRoundRect)(remainTag, 132, 40, 12, (0, UIKit_1.col)('#F2F5FF', 235), (0, UIKit_1.col)('#8FC4FF', 120));
        const drop = (0, UIKit_1.makeNode)(remainTag, 'Drop', -48, 0, 22, 24);
        (0, UIKit_1.drawDroplet)(drop, 18, (0, UIKit_1.col)('#FF6B81'));
        this.addIcon(drop, 'icon_droplet', 24, drop);
        this.remainLabel = (0, UIKit_1.makeLabel)(remainTag, 'Remain', '2182', 19, (0, UIKit_1.col)('#2A2F42'), 12, 0, 88, 32);
        // 动物图鉴行（中间 5 个 AI 果冻动物头像，替换原手绘几何图形）
        const animalNames = ['icon_cat', 'icon_pig', 'icon_elephant', 'icon_octopus', 'icon_frog'];
        const catIcons = ['#FF9A3C', '#FF5C7A', '#4DA8FF', '#B57BFF', '#4FD98C'];
        for (let i = 0; i < 5; i++) {
            const ic = (0, UIKit_1.makeNode)(bar, 'CatIcon' + i, 8 + i * 36, 24, 34, 34);
            (0, UIKit_1.drawAnimalIcon)(ic, 32, catIcons[i], i % 4);
            this.addIcon(ic, animalNames[i], 36, ic);
        }
        // 免广告标签（右上，参考图红色小卡）
        const noAd = (0, UIKit_1.makeNode)(bar, 'NoAd', 156, 24, 74, 40);
        (0, UIKit_1.fillRoundRect)(noAd, 74, 40, 10, (0, UIKit_1.col)('#FF5C7A', 240), (0, UIKit_1.col)('#FFD0D8', 160));
        (0, UIKit_1.makeLabel)(noAd, 'NoAdTxt', L10n_1.T.noAd, 13, WHITE, 0, 6, 68, 20);
        (0, UIKit_1.makeLabel)(noAd, 'NoAdSub', L10n_1.T.noAdSub, 10, (0, UIKit_1.col)('#FFE4EA'), 0, -10, 68, 16);
        // 顶栏第二行：返回首页 + 关卡 + 连击，统一深蓝胶囊风格，避免文字截断与样式杂乱
        // 返回首页：圆形深蓝底 + 白色房子图标（去掉长文字，解决日文被截断的丑陋观感）
        const homeBtn = (0, UIKit_1.makeNode)(bar, 'HomeBtn', -182, -20, 40, 40);
        (0, UIKit_1.fillCircle)(homeBtn, 19, (0, UIKit_1.col)('#2E6FC4', 235), (0, UIKit_1.col)('#FFFFFF', 200), 2);
        const homeIcon = (0, UIKit_1.makeNode)(homeBtn, 'HomeIcon', 0, 0, 22, 22);
        const hg = (0, UIKit_1.graphicsOf)(homeIcon);
        hg.fillColor = WHITE;
        hg.moveTo(-10, 0);
        hg.lineTo(0, 9);
        hg.lineTo(10, 0);
        hg.close();
        hg.fill(); // 屋顶
        hg.rect(-7, -9, 14, 9);
        hg.fill(); // 房身
        homeBtn.on(cc_1.Node.EventType.TOUCH_END, () => { var _a; return (_a = this.onHome) === null || _a === void 0 ? void 0 : _a.call(this); }, homeBtn);
        // 关卡胶囊：深蓝底 + 白字
        const lvTag = (0, UIKit_1.makeNode)(bar, 'LvTag', -112, -20, 92, 38);
        (0, UIKit_1.fillRoundRect)(lvTag, 92, 38, 12, (0, UIKit_1.col)('#2E6FC4', 235), (0, UIKit_1.col)('#FFFFFF', 200));
        this.lvLabel = (0, UIKit_1.makeLabel)(lvTag, 'Lv', L10n_1.T.level(1), 16, WHITE, 0, 0, 86, 28);
        // 连击胶囊：统一深蓝底 + 橙色字
        const comboTag = (0, UIKit_1.makeNode)(bar, 'ComboTag', 60, -20, 120, 38);
        (0, UIKit_1.fillRoundRect)(comboTag, 120, 38, 12, (0, UIKit_1.col)('#2E6FC4', 235), (0, UIKit_1.col)('#FFFFFF', 200));
        this.comboLabel = (0, UIKit_1.makeLabel)(comboTag, 'Combo', L10n_1.T.combo(0), 17, (0, UIKit_1.col)('#FFD166'), 0, 0, 112, 28);
        // 状态胶囊可点：弹当前值提示，避免看起来像按钮却没反应
        lvTag.on(cc_1.Node.EventType.TOUCH_END, () => this.showToast(this.lvLabel.string), lvTag);
        comboTag.on(cc_1.Node.EventType.TOUCH_END, () => this.showToast(this.comboLabel.string), comboTag);
        this.coinLabel = (0, UIKit_1.makeLabel)(bar, 'Coin', '', 1, WHITE, 200, 0, 1, 1); // 参考图无金币，隐藏
        this.coinLabel.node.active = false;
        // 教学提示独立成条：放在造型下缘与炮位之间，不再压在炮位/弹药上
        const tutorialBg = (0, UIKit_1.makeNode)(this.root, 'TutorialBg', 216, 740, 360, 34);
        (0, UIKit_1.fillRoundRect)(tutorialBg, 360, 34, 12, (0, UIKit_1.col)('#2A2F42', 165), (0, UIKit_1.col)('#FFFFFF', 75));
        this.tutorialBg = tutorialBg;
        this.tutorialLabel = (0, UIKit_1.makeLabel)(tutorialBg, 'Tutorial', '', 13, (0, UIKit_1.col)('#FFF1D6'), 0, 0, 340, 30);
        // 教程文案长短不一（长的超 30 字），NONE 不换行会溢出成重影；SHRINK 自动缩字号适配单行条
        this.tutorialLabel.overflow = cc_1.Label.Overflow.SHRINK;
        tutorialBg.active = false;
        // v7.2 即梦炮位托盘：5 个深紫圆槽连成一条胶囊，铺在 5 基础炮位最底层。
        // 先于炮位创建 → 渲染层级在球下方；贴图就绪后 applyArt 里显形。
        const railNode = (0, UIKit_1.makeNode)(this.root, 'SlotRail', 216, Constants_1.LAYOUT.CANNON_Y, SLOT_RAIL_W, SLOT_RAIL_H);
        const railSprite = railNode.addComponent(cc_1.Sprite);
        railSprite.type = cc_1.Sprite.Type.SIMPLE;
        railSprite.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
        railNode.active = false;
        this.slotRailSprite = railSprite;
        // 7 炮位：0-4 基础行（全部免费），5-6 上方广告行（看广告解锁）
        // 参考视频同款：每个炮位是一个深紫灰圆形凹槽；装弹后彩色软糖球嵌进槽里、数字压球心；
        // 未解锁的广告位是黑色圆形按钮 + 白色播放图标 + "解锁"字。
        for (let i = 0; i < 7; i++) {
            const ad = i >= 5;
            const x = ad ? Constants_1.LAYOUT.AD_SLOT_XS[i - 5] : Constants_1.LAYOUT.SLOT_XS[i];
            const y = ad ? Constants_1.LAYOUT.AD_CANNON_Y : Constants_1.LAYOUT.CANNON_Y;
            const n = (0, UIKit_1.makeNode)(this.root, 'Slot' + i, x, y, 72, 96);
            // 凹槽底（常驻，最底层）：基础 5 位交给即梦托盘 SlotRail 的圆槽，
            // 这里不再画矢量圆洞以免盖住贴图；广告位 5/6 不在托盘上，保留矢量圆洞。
            const well = (0, UIKit_1.makeNode)(n, 'Well', 0, 0, 64, 64);
            if (ad)
                (0, UIKit_1.drawSlotWell)(well, 30);
            // 装弹糖果球：专用纯 Graphics 节点，位于凹槽(Well)之后、数字之前。
            // 用纯 Node 而非 Sprite —— 无贴图的 Sprite 会渲染白块盖住矢量球。
            const ballArt = (0, UIKit_1.makeNode)(n, 'BallArt', 0, 0, 60, 60);
            const face = this.makeFace(n, 58);
            face.node.active = false; // 保留字段兼容，实际不用 Sprite
            const label = (0, UIKit_1.makeLabel)(n, 'Num', '', 22, WHITE, 0, 0, 52, 34, (0, UIKit_1.col)('#243050'), 3);
            // 未解锁广告位：金色加号圆钮（参考图同款解锁键，替代旧的黑色播放键）
            const lockBadge = (0, UIKit_1.makeNode)(n, 'LockBadge', 0, 0, 64, 64);
            (0, UIKit_1.drawUnlockBadge)(lockBadge, 29);
            const tip = (0, UIKit_1.makeLabel)(n, 'Tip', '', 11, (0, UIKit_1.col)('#FFFFFF'), 0, -42, 76, 18, (0, UIKit_1.col)('#243050'), 2);
            n.on(cc_1.Node.EventType.TOUCH_END, () => {
                var _a;
                // 点炮位即可把队首弹药装进这个槽（参考图直觉操作）
                (_a = this.onSlotTap) === null || _a === void 0 ? void 0 : _a.call(this, i);
            }, n);
            this.slots.push({ root: n, label, tip, lockBadge, face, ballArt, well, key: '' });
        }
        // v7.2 即梦弹仓底图：5 列圆架，铺在弹药球最底层。
        // 图 600×800（5 列圆心间距~83，前3排 y≈214/298/382）；缩放 62/83≈0.747 对齐 5 列，
        // 纵向 66/84≈0.786 对齐 3 排；节点中心 (216, 92)。先于球创建 → 层级在球下方。
        // 裁掉第 4 排后只留顶部 3 排（图高 430），节点高 = 430*0.786≈338；
        // 第 1 排圆心在图高中心 → 节点中心 y 对准第 1 排 238。
        const rackNode = (0, UIKit_1.makeNode)(this.root, 'AmmoRack', 216, 238, 448, 338);
        const rackSprite = rackNode.addComponent(cc_1.Sprite);
        rackSprite.type = cc_1.Sprite.Type.SIMPLE;
        rackSprite.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
        rackNode.active = false;
        this.ammoRackSprite = rackSprite;
        // 弹药球池：最多 6 列 × 4 排
        // v4.1：球从 66 缩到 56/52，行高 54→66，球间露出 ~14px 给连接弹连线。
        for (let i = 0; i < 24; i++) {
            const n = (0, UIKit_1.makeNode)(this.root, 'Ball' + i, 0, 0, 60, 60);
            // 糖果球画在专用纯 Graphics 子节点（参照炮位 ballArt 的成功做法，避免 root 动态 Graphics 不渲染）
            const ballArt = (0, UIKit_1.makeNode)(n, 'BallArt', 0, 0, 56, 56);
            ballArt.addComponent(cc_1.Graphics);
            const face = this.makeFace(n, 54);
            // 参考图：白字深描边压在糖块中心偏上，底部留给微笑弧线
            const label = (0, UIKit_1.makeLabel)(n, 'Num', '', 20, WHITE, 0, 2, 48, 28, (0, UIKit_1.col)('#1E3A52'), 3);
            // v5.0：气泡锁机制已取消，去掉锁标记 Label 与点锁球 toast；顶球点击直通装填。
            const idx = i;
            n.on(cc_1.Node.EventType.TOUCH_END, () => {
                if (!this.onAmmoClick || !n.active)
                    return;
                this.onAmmoClick(idx);
            }, n);
            this.balls.push({ root: n, label, face, ballArt, key: '' });
        }
        // 连接弹连线层：v4.1 移到弹药球【之后】创建 → 渲染层级在球上方。
        // 线段两端按球半高裁剪，只画球边缘之间的空隙，不会盖住球心和数字。
        const linkNode = (0, UIKit_1.makeNode)(this.root, 'LinkLines', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        this.linkGraphics = (_a = linkNode.getComponent(cc_1.Graphics)) !== null && _a !== void 0 ? _a : linkNode.addComponent(cc_1.Graphics);
        // v4.5：按王总要求移除可点提示箭头（▼），弹药库上方不再显示任何图标。
        // 自由旋转按钮（造型右下方空白处，避免压住鲸鱼尾鳍）：白色圆底播放图标 + 黄字，需看广告解锁
        const spin = (0, UIKit_1.makeNode)(this.root, 'FreeSpin', 366, 446, 96, 56);
        const spinIcon = (0, UIKit_1.makeNode)(spin, 'SpinIcon', -18, 8, 36, 36);
        (0, UIKit_1.fillCircle)(spinIcon, 17, (0, UIKit_1.col)('#FFFFFF', 245), (0, UIKit_1.col)('#C9BEDC', 230), 3);
        this.addIcon(spinIcon, 'icon_play', 30);
        this.freeSpinLabel = (0, UIKit_1.makeLabel)(spin, 'SpinTxt', L10n_1.T.freeSpin, 12, (0, UIKit_1.col)('#FFE9A8'), 6, -14, 84, 18, (0, UIKit_1.col)('#2A2F42'), 3);
        this.freeSpinNode = spin;
        spin.on(cc_1.Node.EventType.TOUCH_END, () => { var _a; return (_a = this.onFreeSpin) === null || _a === void 0 ? void 0 : _a.call(this); }, spin);
        // 四道具（参考图同款：圆形彩色图标 + 下方小字 + 红点角标）
        const boostColors = ['#FF9A3C', '#4DA8FF', '#B57BFF', '#4FD98C'];
        for (let i = 0; i < 4; i++) {
            const x = 62 + i * 103;
            const btn = (0, UIKit_1.makeNode)(this.root, 'Boost' + i, x, Constants_1.LAYOUT.BOOST_Y + 4, 62, 62);
            // 统一底圈：独立节点常驻，保证 4 个道具背景一致（贴图加载后不被清掉）
            const base = (0, UIKit_1.makeNode)(btn, 'BoostBase' + i, 0, 0, 58, 58);
            (0, UIKit_1.fillCircle)(base, 27, (0, UIKit_1.col)(boostColors[i], 235), (0, UIKit_1.col)('#FFFFFF', 210), 3);
            // 专业图标贴图（就绪前用代码绘制兜底）；先建 face 保证角标在上面
            const bface = this.makeFace(btn, 52);
            this.boostFaces.push(bface);
            (0, UIKit_1.drawBoostIcon)(btn, 25, i, boostColors[i]);
            const badge = (0, UIKit_1.makeNode)(btn, 'Badge' + i, 21, 21, 16, 16);
            (0, UIKit_1.fillCircle)(badge, 8, (0, UIKit_1.col)('#FF4D5E'), (0, UIKit_1.col)('#FFFFFF', 200), 2);
            (0, UIKit_1.makeLabel)(badge, 'BadgeNum', '1', 10, WHITE, 0, 0, 14, 14);
            (0, UIKit_1.makeLabel)(this.root, 'BoostTxt' + i, Constants_1.LAYOUT.BOOST_LABELS[i], 10, WHITE, x, Constants_1.LAYOUT.BOOST_Y - 30, 86, 16, (0, UIKit_1.col)('#2A2F42'), 2);
            btn.on(cc_1.Node.EventType.TOUCH_END, () => { var _a; return (_a = this.onBoost) === null || _a === void 0 ? void 0 : _a.call(this, i); }, btn);
        }
        // 中央反馈提示（道具生效 / 广告未完成），默认隐藏
        // v4.6：移到 440（3D 造型与炮位之间），避开教程条(740)与弹药库(238)，提示不再被压住
        const toastBg = (0, UIKit_1.makeNode)(this.root, 'ToastBg', 216, 440, 300, 60);
        (0, UIKit_1.fillRoundRect)(toastBg, 300, 60, 16, (0, UIKit_1.col)('#2A2F42', 235), (0, UIKit_1.col)('#FFE9A8', 180));
        this.toastLabel = (0, UIKit_1.makeLabel)(toastBg, 'Toast', '', 17, (0, UIKit_1.col)('#FFE9A8'), 0, 0, 288, 44, (0, UIKit_1.col)('#2A2F42'), 2);
        toastBg.active = false;
        this.toastBg = toastBg;
    }
    /** 专业美术贴图异步就绪后切换：清掉代码兜底绘制，改成带 tinted Sprite 的弹药牌 */
    applyArt() {
        // v3.1 只读诊断：HUD 自挂屏幕坐标接口，供端到端验证贴顶渲染 + 补球是否显示。
        globalThis.__pbAmmoScreen = () => this.ammoScreen();
        // v7.2 即梦炮位托盘：贴图就绪后显形，5 圆槽对准 5 基础炮位
        const railSf = ArtAssets_1.ArtAssets.frame('slot_rail');
        if (railSf && this.slotRailSprite) {
            this.slotRailSprite.spriteFrame = railSf;
            this.slotRailSprite.node.active = true;
        }
        // v7.2 即梦弹仓底图：贴图就绪后显形，5 列圆架对准弹药库。
        // 原图 4 排，第 4 排会压到道具栏 → clone SpriteFrame 用 rect 只取顶部 3 排（y=0..430）。
        const rackSf = ArtAssets_1.ArtAssets.frame('ammo_rack');
        if (rackSf && this.ammoRackSprite) {
            const cropped = rackSf.clone();
            cropped.setRect(0, 0, 600, 430);
            this.ammoRackSprite.spriteFrame = cropped;
            this.ammoRackSprite.node.active = true;
        }
        // AI 生成图标：套 frame、恢复不透明，并清掉同节点/父节点的手绘兜底
        for (const { sprite, name, handDrawn } of this.artIcons) {
            const sf = ArtAssets_1.ArtAssets.frame(name);
            if (!sf)
                continue;
            sprite.spriteFrame = sf;
            sprite.color = new cc_1.Color(255, 255, 255, 255);
            // 只清记录的手绘兜底节点（该节点有 Graphics），不动 Sprite 子节点
            if (handDrawn)
                (0, UIKit_1.graphicsOf)(handDrawn).clear();
        }
        // 弹药球改用矢量「扁平糖果笑脸块」精确复刻参考实拍：纯色+白描边+耳尖+微笑弧线。
        // 不再套 ammo_token 玻璃贴图 —— 那套是黑豆眼水珠，和参考的扁平卡通完全两个方向，
        // 且整张 tint 会把描边/眉眼一起染色，做不出白色轮廓。不加载贴图即走 fillAmmoFace 矢量路径。
        const names = ['boost_speed', 'boost_plus', 'boost_finger', 'boost_shuffle'];
        this.boostFaces.forEach((f, i) => {
            const sf = ArtAssets_1.ArtAssets.frame(names[i]);
            if (!sf)
                return;
            f.spriteFrame = sf;
            f.node.active = true;
            // 不再 clear 父节点的 drawBoostIcon 兜底：统一底圈 BoostBase 常驻，
            // 4 个道具背景一致；贴图只负责图标主体。
            const parent = f.node.parent;
            if (parent) {
                const g = (0, UIKit_1.graphicsOf)(parent);
                if (g)
                    g.clear();
            }
        });
    }
    /** 屏幕中央短暂提示 */
    showToast(text, seconds = 1.6) {
        this.toastLabel.string = text;
        this.toastBg.active = true;
        this.toastTimer = seconds;
    }
    tickToast(dt) {
        if (this.toastTimer <= 0)
            return;
        this.toastTimer -= dt;
        if (this.toastTimer <= 0)
            this.toastBg.active = false;
    }
    setTutorial(text) {
        this.tutorialLabel.string = text;
        this.tutorialBg.active = !!text;
    }
    /** 自由旋转按钮状态：未解锁灰暗+提示看广告，解锁后亮起+显示"已解锁" */
    setFreeSpin(unlocked) {
        if (!this.freeSpinNode || !this.freeSpinLabel)
            return;
        this.freeSpinLabel.string = unlocked ? L10n_1.T.unlocked : L10n_1.T.freeSpin;
        this.freeSpinLabel.color = unlocked ? (0, UIKit_1.col)('#7CFFB0') : (0, UIKit_1.col)('#FFE9A8');
        const icon = this.freeSpinNode.getChildByName('SpinIcon');
        if (icon)
            icon.setScale(unlocked ? 1 : 0.8, unlocked ? 1 : 0.8, 1);
    }
    refresh(state) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        this.lvLabel.string = L10n_1.T.level((_b = (_a = state.plan) === null || _a === void 0 ? void 0 : _a.levelNo) !== null && _b !== void 0 ? _b : 1);
        this.remainLabel.string = L10n_1.T.remain(state.remaining);
        this.comboLabel.string = L10n_1.T.combo(state.combo);
        this.coinLabel.string = L10n_1.T.coinsSpaced(state.coins);
        for (let i = 0; i < this.slots.length; i++) {
            const v = this.slots[i];
            const s = state.slots[i];
            if (!s)
                continue;
            // 区分两种状态（用户反馈：被挡住的炮位变灰会让人误以为"没方块了"）：
            //   colorGone = 该色方块真的打光了 → 变灰 + 换球提示
            //   blocked   = 该色方块还在，只是转到背面被挡 → 保持本色 + 转动提示，绝不变灰
            const colorGone = !!s.ball && !state.hasColor(s.ball.color);
            const grey = colorGone;
            const key = `${(_d = (_c = s.ball) === null || _c === void 0 ? void 0 : _c.color) !== null && _d !== void 0 ? _d : '-'}|${(_f = (_e = s.ball) === null || _e === void 0 ? void 0 : _e.shots) !== null && _f !== void 0 ? _f : 0}|${s.unlocked}|${grey}|${s.blocked}`;
            if (key !== v.key) {
                v.key = key;
                if (s.ball) {
                    // 装弹：矢量糖果笑脸块嵌进圆形凹槽，数字压球心
                    // 画在 root（纯 Node）上，不画在 face(Sprite) 上 —— 无 spriteFrame 的 Sprite
                    // 会渲染成白色矩形盖住矢量球，看起来像黑洞。
                    // 被挡住(blocked)也用本色，只有真没方块(colorGone)才变灰
                    const c = grey ? (0, UIKit_1.col)('#8A93AD') : (0, UIKit_1.col)((0, Constants_1.colorOf)(s.ball.color).hex);
                    v.ballArt.active = true;
                    (0, UIKit_1.fillAmmoFace)(v.ballArt, 58, c, false);
                    v.label.color = grey ? MUTED : WHITE;
                    v.label.string = String(s.ball.shots);
                }
                else {
                    // 空炮位：露出凹槽底（drawSlotWell 常驻），不放球
                    v.ballArt.active = false;
                    (0, UIKit_1.graphicsOf)(v.ballArt).clear();
                    v.label.string = '';
                }
                v.tip.string = !s.unlocked ? L10n_1.T.unlock
                    : colorGone ? L10n_1.T.colorGone
                        : (s.blocked ? L10n_1.T.blocked : '');
                // 未解锁广告位：黑色圆按钮盖住凹槽；解锁后露出凹槽可装弹
                v.lockBadge.active = !s.unlocked;
                v.well.active = true;
            }
        }
        // shots<=0 是空弹占位，不显示、不参与点击（参考图里没有这种块）
        const visible = AmmoQueue_1.AmmoQueue.visible(state).filter(b => b.shots > 0);
        this.cols = (_h = (_g = state.plan) === null || _g === void 0 ? void 0 : _g.params.cols) !== null && _h !== void 0 ? _h : 5;
        this.rows = (_k = (_j = state.plan) === null || _j === void 0 ? void 0 : _j.params.visibleRows) !== null && _k !== void 0 ? _k : 3;
        // 关键修复1：列归属取球自带的 col（AmmoQueue.visible 已按列分组、列内升序返回），
        // 不再用物理下标 floor(i/rows) —— 否则取弹 splice 串位会把别的列的球画到这一列。
        // 关键修复2：节点池按球 id 固定绑定。旧实现把 visible[i] 画到节点 i，
        // 列内一旦重排，同一个节点就突然换成另一颗球的颜色/数字，看上去像“子弹乱跳”。
        const colGroups = new Map();
        for (const b of visible) {
            const c = (_l = b.col) !== null && _l !== void 0 ? _l : 0;
            if (!colGroups.has(c))
                colGroups.set(c, []);
            colGroups.get(c).push(b);
        }
        const colOfIndex = new Map(); // 球 id → 该球列内序号（0=底）
        for (const arr of colGroups.values())
            arr.forEach((b, idx) => colOfIndex.set(b.id, idx));
        // v3.1 修复「补进来的球不显示」：每帧重建槽位映射。
        // 先保留本帧仍存在球的旧槽（节点按 id 复用，避免换层串色），再给新球分配空槽。
        // 旧实现用跨帧 idToView + nextFree，会被僵尸映射（旧球已取走但映射还在）抢占同一槽，
        // 后写覆盖先写 → 新球节点丢失 = 用户看到的空格/补不上去。
        const usedViews = new Set();
        const idToView = new Map();
        for (const b of visible) {
            const key = String(b.id);
            for (let i = 0; i < this.balls.length; i++) {
                if (!usedViews.has(i) && this.ballKeys[i] === key) {
                    idToView.set(b.id, i);
                    usedViews.add(i);
                    break;
                }
            }
        }
        let nextFree = 0;
        for (const b of visible) {
            if (idToView.has(b.id))
                continue;
            while (nextFree < this.balls.length && usedViews.has(nextFree))
                nextFree++;
            idToView.set(b.id, nextFree);
            usedViews.add(nextFree);
            nextFree++;
        }
        for (let i = 0; i < this.balls.length; i++) {
            if (!usedViews.has(i)) {
                this.balls[i].root.active = false;
                this.ballKeys[i] = '';
            }
        }
        const viewOf = (b) => { var _a; return (_a = idToView.get(b.id)) !== null && _a !== void 0 ? _a : 0; };
        for (const b of visible) {
            const vi = viewOf(b);
            const v = this.balls[vi];
            this.ballKeys[vi] = String(b.id);
            v.root.active = true;
            // v3.1 贴顶渲染（用户 2026-11-29 口径）：
            //   「横排第一排可点击，后面不能点；点掉竖列第一颗，整列其余球向上移一格，
            //    最后一个到第一排，依次类推」。所以每列球必须【贴着顶部】堆：
            //   可点顶球永远在屏幕最上排（row=rows-1），空位沉在列底部。
            // 旧实现「贴底」row=slot 让球沉在下面、可点球掉到最底排，等于把上移效果关掉了。
            const colIdx = (_m = b.col) !== null && _m !== void 0 ? _m : 0;
            const count = (_p = (_o = colGroups.get(colIdx)) === null || _o === void 0 ? void 0 : _o.length) !== null && _p !== void 0 ? _p : 1; // 该列实际球数
            const posInCol = (_q = colOfIndex.get(b.id)) !== null && _q !== void 0 ? _q : 0; // 列内序号（0=底 … count-1=顶/可点）
            const rowInCol = (this.rows - count) + posInCol; // 贴顶：空位沉底、球堆在上
            // 节点按球 id 固定绑定，同一颗球换层时仍是同一个节点；直接写坐标，避免旧引擎 tween position 不生效。
            v.root.setPosition(216 + (colIdx - (this.cols - 1) / 2) * Constants_1.LAYOUT.AMMO_CELL, AMMO_TOP_Y - (this.rows - 1) * AMMO_ROW_H + rowInCol * AMMO_ROW_H, 0);
            const isFrontBall = posInCol === count - 1; // 本列最顶那颗可点装炮（与 canClick 一致）
            const isFront = isFrontBall; // 每列顶部都是可点球，统一大尺寸高亮
            const base = b.hidden ? (0, UIKit_1.col)('#6E7798') : (0, UIKit_1.col)((0, Constants_1.colorOf)(b.color).hex);
            // 对齐参考实拍：弹药球是明亮的糖果色。后排只轻微压暗(88%)做前后层次。
            const c = isFrontBall ? base : new cc_1.Color(Math.round(base.r * 0.88), Math.round(base.g * 0.88), Math.round(base.b * 0.90), 255);
            // 无条件重绘：key 缓存曾在节点池复用时漏刷（球位置变但 key 相同 → 糖果球不画，只剩数字）。
            // 弹药窗口仅 15 颗，每帧重绘开销可接受，换取渲染绝对正确。
            v.label.string = b.hidden ? '?' : String(b.shots);
            v.label.color = WHITE;
            v.face.node.active = false;
            v.ballArt.active = true;
            (0, UIKit_1.fillAmmoFace)(v.ballArt, isFront ? 56 : 52, c, isFront);
        }
        this.drawLinks(visible);
    }
    /** 连接弹：同组球之间画浅色连线（参考图同款） */
    drawLinks(visible) {
        var _a, _b;
        const g = this.linkGraphics;
        if (!g)
            return;
        g.clear();
        // 每列球数与列内序号（与主渲染一致，按球自带 col）
        const colGroups = new Map();
        for (const b of visible) {
            const c = (_a = b.col) !== null && _a !== void 0 ? _a : 0;
            if (!colGroups.has(c))
                colGroups.set(c, []);
            colGroups.get(c).push(b);
        }
        const posOf = (b) => {
            var _a;
            const colIdx = (_a = b.col) !== null && _a !== void 0 ? _a : 0;
            const arr = colGroups.get(colIdx);
            const count = arr.length;
            const posInCol = arr.indexOf(b);
            const rowInCol = (this.rows - count) + posInCol; // v3.1 贴顶，与主渲染一致
            return {
                x: 216 + (colIdx - (this.cols - 1) / 2) * Constants_1.LAYOUT.AMMO_CELL,
                y: AMMO_TOP_Y - (this.rows - 1) * AMMO_ROW_H + rowInCol * AMMO_ROW_H,
            };
        };
        // v4.4：按 linkGroup 分组，从列顶锚点向同伴画实线；竖/横/斜三种网格相邻都支持。
        // 链身用旋转四边形实心填充（Graphics.stroke 在此动态层不渲染），保证是连续实线。
        const linkGroups = new Map();
        for (const b of visible) {
            if (b.linkGroup <= 0)
                continue;
            if (!linkGroups.has(b.linkGroup))
                linkGroups.set(b.linkGroup, []);
            linkGroups.get(b.linkGroup).push(b);
        }
        const outer = (0, UIKit_1.col)('#5FE0FF', 105), inner = (0, UIKit_1.col)('#00C8FF', 255);
        for (const members of linkGroups.values()) {
            // 3 球组只从列顶锚点连出 (size-1) 条线，不画同伴之间的线，避免三角形乱线。
            const anchor = (_b = members.find(b => Math.abs(posOf(b).y - AMMO_TOP_Y) < 2)) !== null && _b !== void 0 ? _b : members[0];
            for (const mate of members) {
                if (mate === anchor)
                    continue;
                {
                    const p1 = posOf(anchor), p2 = posOf(mate);
                    const dxAbs = Math.abs(p1.x - p2.x), dyAbs = Math.abs(p1.y - p2.y);
                    const dc = Math.round(dxAbs / Constants_1.LAYOUT.AMMO_CELL);
                    const dr = Math.round(dyAbs / AMMO_ROW_H);
                    // 只连网格相邻：竖(0,1) / 横(1,0) / 斜(1,1)；不跨更远，避免误连。
                    const adjacent = (dc === 0 && dr === 1) || (dc === 1 && dr === 0) || (dc === 1 && dr === 1);
                    if (!adjacent)
                        continue;
                    const vertical = dc === 0 && dr === 1;
                    const dx = p2.x - p1.x, dy = p2.y - p1.y;
                    const len = Math.hypot(dx, dy);
                    const ux = dx / len, uy = dy / len;
                    const px = -uy, py = ux; // 线段法向，用来撑开实线宽度
                    const inset = vertical ? 22 : 26; // 竖球半高~25、横/斜球半宽~26
                    const ax = p1.x + ux * inset, ay = p1.y + uy * inset;
                    const bx = p2.x - ux * inset, by = p2.y - uy * inset;
                    // 旋转四边形 = 任意方向的连续实线（Graphics.stroke 在此层不渲染，只能用 fill）
                    const band = (half, c) => {
                        g.fillColor = c;
                        g.moveTo(ax + px * half, ay + py * half);
                        g.lineTo(bx + px * half, by + py * half);
                        g.lineTo(bx - px * half, by - py * half);
                        g.lineTo(ax - px * half, ay - py * half);
                        g.close();
                        g.fill();
                    };
                    band(8, outer); // 半透明外发光
                    band(4, inner); // 高饱和青内芯
                }
            }
        }
    }
    /** 点击弹药 UI 节点序号 → 取该节点当前绑定的球 id（按 id 固定绑定，不随列内重排串位） */
    ballIdAt(index, _state) {
        const k = this.ballKeys[index];
        return k ? Number(k) : null;
    }
    /** 只读诊断：每颗可见球节点的实际屏幕 Y（验证贴顶渲染、补球是否显示）。 */
    ammoScreen() {
        const out = [];
        for (let i = 0; i < this.balls.length; i++) {
            const k = this.ballKeys[i];
            if (!k)
                continue;
            const node = this.balls[i].root;
            if (node.active)
                out.push({ id: Number(k), y: node.y, active: true });
        }
        return out;
    }
    flashCombo(combo) {
        this.comboLabel.string = L10n_1.T.combo(combo);
        this.comboLabel.color = combo > 100 ? (0, UIKit_1.col)('#FF5C7A') : (0, UIKit_1.col)('#FF9A3C');
    }
}
GameHUD = GameHUD;
n("GameHUD",GameHUD);}}}));System.register("chunks:///_virtual/GameState.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Constants.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"Constants":2};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;}],execute:function(){

colOf = colOf;
/**
 * 单一数据源：关卡运行时状态（v4.0 多波守恒队列）
 *
 * v4.0 增量（docs/设计变更冻结-v4.0-难度机制恢复.md）：
 *   plan.waveQueues[w] = 每波独立守恒队列；loadWave(w) 从它建窗，切波整库换新。
 *   连接弹同组球一起入库；惊喜蛋升到列顶才显现；复活次数每关 3 次（不随波重置）。
 *   v3.0 的三条底线不动：守恒 / 单波内数字零变化 / 可见窗满格。
 *
 * v3.0 数据模型（唯一真相，冻结文档 docs/设计变更冻结-v3.0-守恒队列.md）：
 *   plan.queue = 一维预排守恒队列，每颗球自带 shots（剩余发射次数），
 *                Σshots(色c) == 该色方块数 M_c（严格守恒，开局定死）。
 *   reserve    = 队列深处尚未显露的球（只读、不可点、不重算）。
 *   columns[c] = 第 c 列可见窗（[0]=底 … [n-1]=顶/可点），最多 visibleRows 颗。
 *   queue      = 投影镜像 = columns 列优先铺开 + reserve(col=-1)，供 HUD/AmmoQueue/审计读。
 *
 *   取球唯一原子操作 takeBall(id)：该列移除 → 同列其余球上移一格 → reserve.shift() 补底
 *   → reproject()。球对象携带自己的 shots 一起移动，**库内数字全程零变化**。
 *   只有炮位 fireAt 命中同色可见块才 shots--（这是唯一的数字变化，且同步消一块）。
 *
 *   失败 = 5 炮位全卡死、无空位、持续 FAIL_GRACE 秒；
 *   复活 = 卡死球代消 N 块（球发数与方块各减 N，守恒保持），每关最多 3 次。
 *
 * 本文件不依赖 cc，可在 Node 里被仿真器直接跑。
 */
const Constants_1 = __req("./Constants");
/** 兼容导出：HUD/AmmoQueue 用 colOf 取列号；reserve 球 col=-1 被 visible() 过滤。 */
function colOf(b, queue, rows) {
    if (typeof b.col === 'number')
        return b.col;
    const i = queue.indexOf(b);
    return i < 0 ? -1 : Math.floor(i / rows);
}
const emptyCounts = () => {
    const o = {};
    for (const k of Constants_1.COLOR_KEYS)
        o[k] = 0;
    return o;
};
class GameState {
    constructor() {
        this.plan = null;
        this.voxels = [];
        this.counts = emptyCounts();
        this.consumed = emptyCounts();
        /** 投影镜像：columns 列优先 + reserve(col=-1)。HUD / AmmoQueue / 审计脚本都读它。 */
        this.queue = [];
        /** 可见窗：columns[c][0]=底 … [n-1]=顶（可点）。真相 = plan.queue 的顺序。 */
        this.columns = [];
        /** 队列深处未显露的球：只减不增、不可点；取球时从队首补入可见窗。 */
        this.reserve = [];
        this.slots = [];
        this.waveIndex = 0;
        this.remaining = 0;
        this.initialRemaining = 0;
        this.combo = 0;
        this.comboTimer = 0;
        this.comboPeak = 0;
        this.coins = 0;
        this.stallTimer = 0;
        this.elapsed = 0;
        this.extraSlotsUnlocked = false;
        this.speedBoostUntil = 0;
        this.phase = 'home';
        /** 每关广告复活次数（冻结文档 §5.5.3，上限 3） */
        this.reviveUsed = 0;
        this.reviveLimit = 3;
        this.visibleIds = new Set();
        this.slots = this.makeSlots();
    }
    makeSlots() {
        return [0, 1, 2, 3, 4, 5, 6].map(i => ({
            index: i, ball: null, unlocked: i < 5,
            blocked: false, cooldown: 0,
        }));
    }
    loadLevel(plan) {
        this.plan = plan;
        this.waveIndex = 0;
        this.consumed = emptyCounts();
        this.slots = this.makeSlots();
        this.combo = 0;
        this.comboPeak = 0;
        this.comboTimer = 0;
        this.stallTimer = 0;
        this.elapsed = 0;
        this.extraSlotsUnlocked = false;
        this.speedBoostUntil = 0;
        this.reviveUsed = 0;
        this.phase = plan.tutorial ? 'tutorial' : 'playing';
        this.loadWave(0);
    }
    /**
     * v4.0：从 plan.waveQueues[index] 建可见窗。
     * 每波一套独立守恒队列，切波整库换新是预期机制（不是单波内的「乱跳」）。
     * 单波内 takeBall 仍只移窗口、数字零变化——这条底线不动。
     */
    loadWave(index) {
        var _a, _b, _c, _d;
        if (!this.plan)
            return;
        const specs = this.plan.waves[index];
        if (!specs)
            return;
        this.waveIndex = index;
        const rows = (_a = this.plan.params.visibleRows) !== null && _a !== void 0 ? _a : 3;
        const cols = (_b = this.plan.params.cols) !== null && _b !== void 0 ? _b : 5;
        const source = (_d = (_c = this.plan.waveQueues) === null || _c === void 0 ? void 0 : _c[index]) !== null && _d !== void 0 ? _d : this.plan.queue;
        const balls = source.map(b => (Object.assign({}, b)));
        this.reserve = balls.slice(rows * cols);
        this.columns = [];
        let k = 0;
        for (let c = 0; c < cols; c++) {
            const stack = [];
            for (let r = 0; r < rows && k < rows * cols && k < balls.length; r++) {
                stack.push(balls[k++]);
            }
            this.columns.push(stack);
        }
        this.reproject();
        // 切波清空炮位（上一波残留球不跨波，否则会打破本波守恒）
        for (const s of this.slots) {
            s.ball = null;
            s.blocked = false;
            s.cooldown = 0;
        }
        this.voxels = specs.map((s, i) => {
            var _a;
            return ({
                id: i + 1, x: s.x, y: s.y, z: s.z, color: s.color, alive: true,
                feature: s.feature, eyeId: s.eyeId, core: (_a = s.core) !== null && _a !== void 0 ? _a : false,
            });
        });
        this.counts = emptyCounts();
        for (const v of this.voxels)
            this.counts[v.color]++;
        // v4.0：consumed 也是「每波独立」，否则跨波累计会让 HUD 的整关守恒自检误报
        this.consumed = emptyCounts();
        this.remaining = this.voxels.length;
        if (index === 0)
            this.initialRemaining = this.remaining;
        this.visibleIds.clear();
        this.combo = 0;
        this.comboTimer = 0;
        this.stallTimer = 0;
        // 复活次数是「每关 3 次」，不能随波重置（v3.0 单波时无感，多波必须修）
        for (const s of this.slots)
            s.blocked = false;
        this.revealTopHidden();
    }
    /** v4.0 惊喜蛋：球进入可见窗【最上排】才显现，深处的 hidden 保持 '?'。 */
    revealTopHidden() {
        for (const stack of this.columns) {
            const top = stack[stack.length - 1];
            if (top && top.hidden)
                top.hidden = false;
        }
    }
    /**
     * 投影：columns 列优先铺开（写 col/slot），reserve 全部 col=-1。
     * 这是 HUD/AmmoQueue 唯一读取的镜像；改完 columns/reserve 必须调它。
     */
    reproject() {
        const out = [];
        for (let c = 0; c < this.columns.length; c++) {
            const stack = this.columns[c];
            for (let r = 0; r < stack.length; r++) {
                stack[r].col = c;
                stack[r].slot = r;
                out.push(stack[r]);
            }
        }
        for (const b of this.reserve) {
            b.col = -1;
            b.slot = -1;
            out.push(b);
        }
        this.queue = out;
        // v4.0：任何列结构变化后，只有升到列顶的惊喜蛋才解除隐藏
        this.revealTopHidden();
    }
    /** 兼容旧调用（AmmoQueue.shuffle 会调）：投影本身即真相，无需重算数字。 */
    syncDerived() { this.reproject(); }
    /**
     * 取球唯一原子操作（v3.0）：
     *   从所在列移除该球 → 同列其余球上移一格 → reserve.shift() 补到该列【底部】
     *   → reproject() 刷新可见窗。
     * 球对象自带 shots 一起移动，**这里没有任何数字计算**。
     */
    takeBall(ball) {
        for (let c = 0; c < this.columns.length; c++) {
            const stack = this.columns[c];
            const idx = stack.indexOf(ball);
            if (idx < 0)
                continue;
            stack.splice(idx, 1);
            const refill = this.reserve.shift();
            if (refill)
                stack.unshift(refill);
            this.reproject();
            return ball;
        }
        return null;
    }
    get isWaveClear() { return this.remaining <= 0; }
    get isLevelClear() { return !!this.plan && this.waveIndex >= this.plan.waves.length - 1 && this.isWaveClear; }
    voxelById(id) { return this.voxels.find(v => v.id === id && v.alive); }
    hasColor(color) { return this.counts[color] > 0; }
    /** 全盘所有列顶球是否都带气泡锁（无任何可点球，死锁） */
    allColumnTopsLocked() {
        let anyTop = false;
        for (const stack of this.columns) {
            if (!stack.length)
                continue;
            anyTop = true;
            if (stack[stack.length - 1].bubble < 0)
                return false;
        }
        return anyTop;
    }
    unlockAllBubbles() {
        for (const stack of this.columns)
            for (const b of stack)
                if (b.bubble > 0)
                    b.bubble = -1;
        for (const b of this.reserve)
            if (b.bubble > 0)
                b.bubble = -1;
    }
    /** 把「可点顶球中列号最小」的一颗装入指定炮位 */
    loadBall(slotIndex) {
        const slot = this.slots[slotIndex];
        if (!slot || !slot.unlocked || slot.ball)
            return null;
        if (this.allColumnTopsLocked())
            this.unlockAllBubbles();
        let front = null;
        for (const stack of this.columns) {
            if (!stack.length)
                continue;
            const top = stack[stack.length - 1];
            if (top.bubble >= 0)
                continue;
            if (!front)
                front = top;
        }
        if (!front)
            return null;
        return this.commitLoad(slot, front);
    }
    /**
     * 玩家点某颗可见球 → 装进空炮位。
     * v4.0 连接弹：同组球一起进入连续空炮位；空位不足则整组不可点（不破坏守恒）。
     */
    loadChosenBall(slotIndex, ballId) {
        var _a;
        const slot = this.slots[slotIndex];
        if (!slot || !slot.unlocked || slot.ball)
            return null;
        const ball = this.queue.find(b => b.id === ballId);
        if (!ball || ((_a = ball.col) !== null && _a !== void 0 ? _a : -1) < 0)
            return null; // reserve 球不可点
        if (ball.bubble >= 0) {
            if (!this.allColumnTopsLocked())
                return null;
            this.unlockAllBubbles();
        }
        if (ball.linkGroup > 0) {
            const group = this.queue.filter(b => { var _a; return b.linkGroup === ball.linkGroup && ((_a = b.col) !== null && _a !== void 0 ? _a : -1) >= 0; });
            const free = [];
            for (let i = slotIndex; i < this.slots.length && free.length < group.length; i++) {
                const s = this.slots[i];
                if (s.unlocked && !s.ball)
                    free.push(s);
            }
            // 补给不足时不能整组取：每取一颗只补一颗，reserve 不够会让列出现永久空格。
            // 退化为单球入库（同组另一颗留在库里后续再取），既守住「不空」也不卡死。
            if (free.length < group.length || this.reserve.length < group.length) {
                return this.commitLoad(slot, ball);
            }
            const taken = [];
            for (const gb of group) {
                const t = this.takeBall(gb);
                if (!t)
                    break;
                taken.push(t);
            }
            // 理论上不会发生；一旦发生把已取球退回 reserve，绝不留守恒缺口
            if (taken.length !== group.length) {
                for (const t of taken)
                    this.reserve.push(t);
                this.reproject();
                return null;
            }
            for (let i = 0; i < taken.length; i++) {
                const s = free[i];
                s.ball = taken[i];
                s.blocked = false;
                s.cooldown = 0;
            }
            this.decrementBubbles();
            this.tryMergeSlots();
            return ball;
        }
        return this.commitLoad(slot, ball);
    }
    /** 任意指道具：取指定可见球（无视队列位置） */
    loadBallById(slotIndex, ballId) {
        var _a;
        const slot = this.slots[slotIndex];
        if (!slot || !slot.unlocked || slot.ball)
            return null;
        const ball = this.queue.find(b => b.id === ballId);
        if (!ball || ((_a = ball.col) !== null && _a !== void 0 ? _a : -1) < 0)
            return null;
        return this.commitLoad(slot, ball);
    }
    commitLoad(slot, ball) {
        const taken = this.takeBall(ball);
        if (!taken)
            return null;
        slot.ball = taken;
        slot.blocked = false;
        slot.cooldown = 0;
        this.decrementBubbles();
        this.tryMergeSlots();
        return taken;
    }
    /**
     * v4.6：三同色合并。5 个炮位里凑齐 3 颗同色球 → 合成 1 颗（发数相加），空出 2 格。
     * 守恒：Σ炮位发数不变（shot 相加），方块不变 → conservation 零影响。
     * 炮位球不在库内，合并不会破坏 frozenAmmoViolations 的「库内数字零变化」基线。
     */
    tryMergeSlots() {
        var _a;
        if (!((_a = this.plan) === null || _a === void 0 ? void 0 : _a.params.tripleMerge))
            return 0;
        let merged = 0;
        // 按颜色收集有球的炮位；每满 3 颗合成 1 颗（优先保留最早被引擎持有的那颗 id）
        for (const c of Constants_1.COLOR_KEYS) {
            const group = this.slots.filter(s => s.ball && s.ball.color === c && !s.blocked);
            if (group.length < 3)
                continue;
            const keep = group[0];
            const extra = group.slice(1, 3);
            let shots = keep.ball.shots;
            for (const s of extra) {
                shots += s.ball.shots;
                s.ball = null;
                s.blocked = false;
                s.cooldown = 0;
            }
            keep.ball = Object.assign(Object.assign({}, keep.ball), { shots });
            keep.blocked = false;
            merged++;
        }
        return merged;
    }
    decrementBubbles() {
        for (const stack of this.columns)
            for (const b of stack) {
                if (b.bubble > 0) {
                    b.bubble--;
                    if (b.bubble === 0)
                        b.bubble = -1;
                }
            }
        for (const b of this.reserve) {
            if (b.bubble > 0) {
                b.bubble--;
                if (b.bubble === 0)
                    b.bubble = -1;
            }
        }
    }
    /**
     * Unblock：卡球退回 reserve 队尾（球不消失，守恒保持）。
     * 旧 v0.4 直接丢弃球导致发数少于方块，v3.0 禁止。
     */
    returnBallToSupply(slotIndex) {
        const slot = this.slots[slotIndex];
        if (!slot || !slot.ball)
            return false;
        this.reserve.push(slot.ball);
        slot.ball = null;
        slot.blocked = false;
        slot.cooldown = 0;
        this.reproject();
        return true;
    }
    trySwapBlockedSlot(slotIndex, _visibleTargetIds) {
        return this.returnBallToSupply(slotIndex);
    }
    /** 是否还能广告复活（冻结文档 §5.5.3：每关最多 3 次） */
    canRevive() { return this.reviveUsed < this.reviveLimit; }
    /**
     * 复活（方案 A · 卡死球代消）：清该炮位球，按该球剩余发数 N 消掉 N 个同色方块。
     * 守恒证明：球发数 -N、方块 -N，Σqueue+Σslots == Σcounts 两边同步减 N，等式不变。
     * 边界：方块不足 N 时只消实际存在数量，差额作废不进队列。
     */
    discardBallAndVoxels(slotIndex) {
        const slot = this.slots[slotIndex];
        if (!slot || !slot.ball)
            return false;
        if (!this.canRevive())
            return false;
        const ball = slot.ball;
        this.reviveUsed++;
        slot.ball = null;
        slot.blocked = false;
        slot.cooldown = 0;
        const candidates = this.voxels
            .filter(v => v.alive && v.color === ball.color)
            .sort((a, b) => {
            const av = this.visibleIds.has(a.id) ? 0 : 1;
            const bv = this.visibleIds.has(b.id) ? 0 : 1;
            return av - bv;
        });
        let need = Math.max(0, ball.shots);
        for (const v of candidates) {
            if (need <= 0)
                break;
            v.alive = false;
            this.visibleIds.delete(v.id);
            this.counts[v.color]--;
            this.consumed[v.color]++;
            this.remaining--;
            need--;
        }
        // 球被核销（不回 reserve、不延长队列），方块同步减；差额作废
        return true;
    }
    /** 炮位发射一发：命中同色可见块。返回被消方块，null = 卡死/无目标 */
    fireAt(slotIndex, targetId) {
        const slot = this.slots[slotIndex];
        if (!slot || !slot.ball)
            return null;
        const ball = slot.ball;
        if (ball.shots <= 0 || !this.hasColor(ball.color))
            return null;
        let target;
        if (targetId != null) {
            target = this.voxels.find(v => v.id === targetId && v.alive && v.color === ball.color);
        }
        if (!target) {
            target = this.voxels.find(v => v.alive && v.color === ball.color && this.visibleIds.has(v.id));
        }
        if (!target) {
            slot.blocked = true;
            return null;
        }
        target.alive = false;
        this.visibleIds.delete(target.id);
        this.counts[target.color]--;
        this.consumed[target.color]++;
        this.remaining--;
        ball.shots--;
        slot.blocked = false;
        this.registerHit();
        if (ball.shots <= 0) {
            slot.ball = null;
            slot.cooldown = 0;
        }
        return target;
    }
    registerHit() {
        this.combo++;
        this.comboPeak = Math.max(this.comboPeak, this.combo);
        this.comboTimer = 0;
    }
    tick(dt) {
        this.elapsed += dt;
        if (this.phase !== 'playing')
            return;
        this.comboTimer += dt;
        if (this.combo > 0 && this.comboTimer > Constants_1.TIMING.COMBO_RESET)
            this.combo = 0;
        const active = this.slots.some(s => s.unlocked && s.ball && !s.blocked);
        const hasFreeSlot = this.slots.some(s => s.unlocked && !s.ball);
        if (!active && !hasFreeSlot) {
            this.stallTimer += dt;
            if (this.stallTimer >= Constants_1.TIMING.FAIL_GRACE)
                this.phase = 'failed';
        }
        else {
            this.stallTimer = 0;
        }
    }
    get comboSpeedMultiplier() {
        return 1 + Math.min(2, Math.floor(this.combo / 25) * 0.35);
    }
    /** v3.0：可见窗满格、投影一致、库内球数字零变化、排数<=10。 */
    frozenAmmoViolations() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        const bad = [];
        const rows = (_b = (_a = this.plan) === null || _a === void 0 ? void 0 : _a.params.visibleRows) !== null && _b !== void 0 ? _b : 3;
        const cols = (_d = (_c = this.plan) === null || _c === void 0 ? void 0 : _c.params.cols) !== null && _d !== void 0 ? _d : 5;
        for (let c = 0; c < this.columns.length; c++) {
            const stack = this.columns[c];
            if (stack.length > rows)
                bad.push(`列${c} 超容 ${stack.length}/${rows}`);
            for (let r = 0; r < stack.length; r++) {
                if (stack[r].col !== c || stack[r].slot !== r) {
                    bad.push(`列${c} 槽${r} 投影错位 col=${stack[r].col} slot=${stack[r].slot}`);
                }
            }
        }
        for (const b of this.reserve)
            if (b.col !== -1)
                bad.push(`reserve 球${b.id} col=${b.col} 应为 -1`);
        // 数字零变化：库内（含 reserve）每颗球的 shots 必须与开局预排表一致
        const original = new Map();
        // v4.0：按波取预排表（多波时每波球 id 独立，必须拿当前波的基线校验）
        const source = (_j = (_g = (_f = (_e = this.plan) === null || _e === void 0 ? void 0 : _e.waveQueues) === null || _f === void 0 ? void 0 : _f[this.waveIndex]) !== null && _g !== void 0 ? _g : (_h = this.plan) === null || _h === void 0 ? void 0 : _h.queue) !== null && _j !== void 0 ? _j : [];
        for (const b of source)
            original.set(b.id, b.shots);
        for (const b of this.queue) {
            const o = original.get(b.id);
            if (o != null && b.shots !== o)
                bad.push(`球${b.id} 库内数字 ${b.shots}!=预排 ${o}`);
        }
        const totalRows = this.columns.length ? Math.ceil(this.queue.length / cols) : 0;
        if (totalRows > 10)
            bad.push(`队列排数 ${totalRows}>10`);
        return bad;
    }
    /** v3.0 守恒校验：Σ(可见库+reserve+炮位) 每色发数 == 该色剩余方块数。 */
    conservation() {
        const ammo = emptyCounts();
        for (const b of this.queue)
            ammo[b.color] += b.shots;
        for (const s of this.slots)
            if (s.ball)
                ammo[s.ball.color] += s.ball.shots;
        const bad = [];
        for (const c of Constants_1.COLOR_KEYS) {
            if (ammo[c] !== this.counts[c])
                bad.push(`${c}: 弹药${ammo[c]}!=方块${this.counts[c]}`);
        }
        return bad.length
            ? { ok: false, detail: bad.join('; ') }
            : { ok: true, detail: '每色弹药发数 == 该色剩余方块数' };
    }
    /** 补位轨迹（兼容诊断接口）：v3.0 返回可见窗快照，无补位球生成。 */
    refillLogSnapshot() {
        return this.columns.map((stack, c) => {
            var _a, _b;
            return ({
                col: c,
                balls: stack.map(b => `${b.color[0]}${b.shots}`),
                full: stack.length === ((_b = (_a = this.plan) === null || _a === void 0 ? void 0 : _a.params.visibleRows) !== null && _b !== void 0 ? _b : 3),
            });
        });
    }
    snapshot() {
        var _a, _b, _c, _d, _e, _f;
        return {
            level: (_b = (_a = this.plan) === null || _a === void 0 ? void 0 : _a.levelNo) !== null && _b !== void 0 ? _b : 0,
            wave: this.waveIndex + 1,
            waves: (_d = (_c = this.plan) === null || _c === void 0 ? void 0 : _c.waves.length) !== null && _d !== void 0 ? _d : 0,
            remaining: this.remaining,
            initial: this.initialRemaining,
            combo: this.combo,
            coins: this.coins,
            phase: this.phase,
            queueRows: Math.ceil(this.queue.length / ((_f = (_e = this.plan) === null || _e === void 0 ? void 0 : _e.params.cols) !== null && _f !== void 0 ? _f : 5)),
            reserve: this.reserve.length,
            reviveUsed: this.reviveUsed,
            reviveLimit: this.reviveLimit,
            queue: this.queue.map(b => ({ color: b.color, shots: b.shots, bubble: b.bubble, hidden: b.hidden, link: b.linkGroup, col: b.col })),
            slots: this.slots.map(s => { var _a, _b, _c, _d; return ({ color: (_b = (_a = s.ball) === null || _a === void 0 ? void 0 : _a.color) !== null && _b !== void 0 ? _b : null, shots: (_d = (_c = s.ball) === null || _c === void 0 ? void 0 : _c.shots) !== null && _d !== void 0 ? _d : 0, unlocked: s.unlocked, blocked: s.blocked }); }),
        };
    }
}
GameState = GameState;
n("GameState",GameState);n("colOf",colOf);}}}));System.register("chunks:///_virtual/HomeBackdrop.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts"],(function(e){var t,i,r,s,o,n,a,d,l,h;return{setters:[function(e){t=e.createClass},function(e){i=e.cclegacy,r=e.Node,s=e.Layers,o=e.utils,n=e.Vec3,a=e.MeshRenderer,d=e.Material,l=e.Color},function(e){h=e.ArtAssets}],execute:function(){i._RF.push({},"2c0e3ljGAFLQJaRd7gLroOq","HomeBackdrop",void 0);e("HomeBackdrop",function(){function e(e){this.node=void 0,this.renderer=void 0,this.material=void 0,this.applied=!1,this.node=new r("HomeBackdrop"),this.node.layer=s.Enum.DEFAULT,e.addChild(this.node),this.node.setPosition(0,0,-7);var t=[-15,-22,0,15,-22,0,15,22,0,-15,22,0],i=o.createMesh({positions:t,normals:[0,0,1,0,0,1,0,0,1,0,0,1],uvs:[0,1,1,1,1,0,0,0],indices:[0,1,2,0,2,3],minPosition:new n(-100,-100,-100),maxPosition:new n(100,100,100)});this.renderer=this.node.addComponent(a),this.renderer.mesh=i,this.material=new d,this.material.initialize({effectName:"builtin-unlit",defines:{USE_TEXTURE:!0}}),this.material.setProperty("mainColor",new l(255,255,255,255)),this.renderer.setMaterial(this.material,0)}var i=e.prototype;return i.applyArt=function(){if(!this.applied){var e=h.homeBackgroundTexture();e&&(this.applied=!0,this.material.setProperty("mainTexture",e))}},i.destroy=function(){var e;null==(e=this.renderer.mesh)||e.destroy(),this.material.destroy(),this.node.destroy()},t(e,[{key:"root",get:function(){return this.node}}]),e}());i._RF.pop()}}}));

System.register("chunks:///_virtual/HomeFigure.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Shapes.ts","./VoxelRenderer.ts"],(function(t){var e,r,o,i,s,n,a;return{setters:[function(t){e=t.createForOfIteratorHelperLoose},function(t){r=t.cclegacy,o=t.Vec3,i=t.Node,s=t.Layers},function(t){n=t.generateShape},function(t){a=t.VoxelRenderer}],execute:function(){r._RF.push({},"a71a4BGPK1L04htuRtRX6j+","HomeFigure",void 0);t("HomeFigure",function(){function t(t,r){void 0===r&&(r=1),this.root=void 0,this.renderer=void 0,this.t=0,this.baseY=void 0,this.root=new i("HomeFigure"),this.baseY=r,this.root.setPosition(0,r,0),this.root.layer=s.Enum.DEFAULT,t.addChild(this.root),this.renderer=new a(this.root);for(var o,h=n("chick",1400).map((function(t,e){var r="Y";return"beak"===t.part||"foot"===t.part?r="O":0===t.part.indexOf("eye")&&(r="K"),{id:e+1,x:t.x,y:t.y,z:t.z,color:r,alive:!0,core:!0}})),u=1/0,c=-1/0,d=1/0,l=-1/0,p=1/0,f=-1/0,m=e(h);!(o=m()).done;){var v=o.value;u=Math.min(u,v.x),c=Math.max(c,v.x),d=Math.min(d,v.y),l=Math.max(l,v.y),p=Math.min(p,v.z),f=Math.max(f,v.z)}var y=Math.max(c-u,l-d,f-p,1);this.renderer.cell=4.6/y,this.renderer.setVoxels(h)}var r=t.prototype;return r.update=function(t){this.t+=t;var e=1+.018*Math.sin(1.6*this.t);this.root.setScale(e,e,e),this.root.setRotationFromEuler(new o(-6,12*Math.sin(.7*this.t),0)),this.root.setPosition(0,this.baseY+.05*Math.sin(1.6*this.t),0),this.renderer.update(t)},r.applyArt=function(){this.renderer.applyArt()},r.destroy=function(){this.renderer.destroy(),this.root.destroy()},t}());r._RF.pop()}}}));

System.register("chunks:///_virtual/L10n.ts",["cc"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"cc":0};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;}],execute:function(){/**
 * 多语言文案表 —— 构建期锁定语言，产出三个独立包（zh / ja / id）。
 *
 * 设计要点：
 * - 三种语言各一张完整表，key 必须一一对应；缺 key 会触发类型检查。
 * - 语言双通道：web 三语包由 rebuild-bundle-v10.mjs 构建期替换 BUILD_LANG；
 *   TikTok 三区包由 adapt-tiktok.mjs 在 game.js 注入 __PB_REGION__ 运行时覆盖。
 *   两者都在模块加载期确定 LANG，Constants.ts 的 PALETTE / BOOST_LABELS、
 *   PlayerProfile.ts 的 DAILY_TASK_DEFS 等静态文案也能正确锁定语言。
 * - 兜底语言为日语（DICTS[LANG] ?? JA），沿用上架日本区的默认口径。
 * - 注释与 console 调试日志不在此列；玩家可见文本全部走这里。
 */
var _a;


/** 日语 —— 与 v7.2 单语版逐字一致 */
const JA = {
    // ===== 通用 =====
    level: (n) => `ステージ${n}`,
    levelPlain: (n) => `第${n}ステージ`,
    coins: (n) => `コイン${n}`,
    coinsSpaced: (n) => `コイン ${n}`,
    combo: (n) => `コンボx${n}`,
    remain: (n) => `残り${n}`,
    close: '閉じる',
    soundOn: '🔊 サウンド：オン',
    soundOff: '🔇 サウンド：オフ',
    // ===== 首页 =====
    gameTitle: 'ピクセルブラスト',
    gameSub: 'キャンディを回して同色を消す',
    start: 'ゲーム開始',
    dailyReward: 'デイリー報酬',
    ranking: 'ランキング',
    catalog: '図鑑',
    settings: '設定',
    share: 'シェア',
    sidebar: 'サイドバー',
    addDesktop: 'ホームに追加',
    backHome: 'ホームへ戻る',
    // 平台入口点击即时反馈（审核硬要求：可见 + 可访问 + 响应迅速）
    sidebarToast: 'サイドバーを開いています…',
    sidebarOk: 'サイドバーを開きました',
    sidebarFail: 'サイドバーを開けませんでした、もう一度お試しください',
    desktopToast: 'ホーム画面に追加しています…',
    desktopOk: 'ホーム画面に追加しました',
    desktopFail: '追加できませんでした、もう一度お試しください',
    shareToast: 'シェアを開いています…',
    // ===== 失败 / 胜利 =====
    failTitle: '行き詰まった！',
    failInfoDefault: 'キャノンがすべて塞がりました。物体を回すか動画を見て復活しよう',
    revive: '動画を見て復活',
    restart: 'やり直す',
    winTitle: 'クリア！',
    winInfo: (peak, earned, milestone) => `最高コンボ x${peak} · コイン +${earned}${milestone}`,
    milestone: '\nマイルストーン報酬！',
    nextLevel: '次のステージ',
    replay: 'もう一度',
    // ===== 排行榜 =====
    rankNoRecord: '記録がまだありません。さっそく挑戦しよう！',
    rankTitle: 'マイ記録',
    rankLines: (p) => [
        `最高ステージ  ${p.unlockedLevel}ステージ\n`,
        `累計クリア  ${p.totalLevelsCleared}回\n`,
        `最高コンボ  x${p.bestCombo}\n`,
        `累計消去  ${p.totalBlocks}個\n`,
        `コイン総数  ${p.coins}\n`,
        `図鑑コレクション  ${p.shapes}/10\n`,
        `連続ログイン  ${p.signInDays}日`,
    ].join(''),
    // ===== 设置 =====
    settingsBody: '遊び方：下のカラーボールをタップしてキャノンに装填\n' +
        '自動で同色を攻撃 · 物体を回して色を探す\n' +
        '動画を見てキャノンとアイテムを解放\n' +
        '\nバージョン 3D · 第13版',
    // ===== HUD 顶栏 / 炮位 / 弹药 =====
    noAd: '広告なし',
    noAdSub: '設定へ',
    unlock: '解放',
    unlocked: '解放済み',
    freeSpin: '回転（指でドラッグ）',
    colorGone: 'この色は終了 · 球を替えて',
    blocked: '物体を回してこの色を探す',
    bubbleLock: (n) => `ロック${n}`,
    // ===== 道具 / 广告 =====
    boostLabels: ['スピード×2', 'キャノン追加', '任意選択', '並べ替え'],
    boostSpeed: 'スピード×2',
    boostSlot: 'キャノン追加',
    boostPick: '任意選択',
    boostShuffle: '並べ替え',
    adPrompt: '動画を見ると利用できます',
    adDone: (label) => `${label} が有効になりました！`,
    adIncomplete: '動画を最後まで見ないと報酬がもらえません',
    spinUnlocked: '指でドラッグすればいつでも回転できます（無料）',
    needStart: 'ゲーム開始後に利用できます',
    reviveCouponUsed: '復活券を使用 · 広告なし',
    // ===== 奖励中心 =====
    rewardSignin: 'ログイン',
    rewardTasks: 'クエスト',
    rewardSigninBtn: '報酬を受け取る',
    rewardDouble: '動画を見て2倍受け取る',
    rewardBuyRevive: 'コイン100で復活券を獲得',
    rewardClaimReady: (n) => `${n}件のクエストを受け取る`,
    rewardNoClaim: '受け取れるクエストがありません',
    rewardSignedToday: '本日はログイン済み',
    rewardSigninGet: (n) => `ログインしてコイン${n}を獲得`,
    rewardSigninBody: (streak, signed, next, coins, revives) => {
        const head = `連続ログイン ${streak} / 7日\n\n`;
        const table = '1日目 50 · 2日目 60 · 3日目 80\n' +
            '4日目 100 · 5日目 120\n' +
            '6日目 150 · 7日目 200 +復活券\n\n';
        const today = signed ? '✓ 本日はログイン済み、また明日' : `本日の報酬 コイン${next}`;
        return head + table + today + `\n\nコイン ${coins}  ·  復活券 ${revives}`;
    },
    rewardTaskBodyHeader: 'デイリークエスト · コイン獲得（○進行中 ★受取可 ✓完了）\n\n',
    rewardTaskLine: (mark, label, progress, target, reward) => `${mark} ${label}\n   ${progress}/${target} · +${reward}コイン\n`,
    shapeNames: {
        chick: 'ヒヨコ', heart: 'ハート', cat: 'ネコ', flower: 'お花', whale: 'クジラ',
        octopus: 'タコ', penguin: 'ペンギン', dino: '恐竜', fox: 'キツネ', star: '星',
    },
    rewardCatalogBody: (count, total, names, owned) => {
        let s = `コレクション ${count} / ${total}\n\n`;
        for (const k of Object.keys(names))
            s += owned.includes(k) ? `★ ${names[k]}\n` : `○ ???\n`;
        return s;
    },
    // ===== 回归礼包 =====
    returnGift: (days, coins) => `${days}日ぶりですね\n復帰記念にコイン${coins}をプレゼント\nさっそく続きを遊ぼう！`,
    returnCollect: 'コインを受け取る',
    returnTitle: 'おかえりなさい！',
    // ===== 签到 / 任务 / 兑换（Controller toast） =====
    signinAlreadyToday: '本日はログイン済みです',
    signinDone: (coins, coupon) => `ログイン +${coins}コイン${coupon ? ' · 復活券プレゼント' : ''}`,
    signinDouble: 'ログイン2倍',
    taskNone: '受け取れるクエストがありません',
    taskDone: (coins) => `クエスト報酬 +${coins}コイン`,
    taskDouble: '報酬2倍',
    buyReviveDone: '復活券を交換しました',
    coinsNotEnough: 'コインが足りません（100必要）',
    // 单语版此处重复定义 revive 并覆盖上方「動画を見て復活」，保持运行时最终值一致
    revive: '復活',
    // ===== 每日任务标签 =====
    taskLabels: ['ブロックを300個消す', 'ステージを1つクリア', 'x8コンボを出す'],
    // ===== 教程 =====
    tutorials: [
        '前列のカラーボールをタップ → キャノンに装填 → 自動で同色を攻撃',
        '物体をドラッグして隠れた色を探し、離すと自動回転に戻る',
        '前列のボールはいつでもタップしてキャノンに装填できる',
        '隣り合う同色同数字の球3つが自動で1つに合体',
        '光る線でつながった球はまとめて装填されます',
    ],
    // ===== 调色板名称 =====
    paletteNames: ['ベリー', 'オレンジ', 'レモン', 'ミント', 'ターコイズ', 'スカイ', 'ラベンダー', 'ホワイト', 'ブラック', 'ディープブルー'],
    // ===== 隐私同意弹窗 =====
    consentTitle: 'プライバシーと利用規約',
    consentBody: 'ゲームを安全に楽しんでいただくため、開始前にご同意をお願いします：\n\n' +
        '• ゲームの運営のため、端末情報とプレイデータを収集します\n' +
        '• リワード動画広告が表示されます\n' +
        '• プレイの進行状況は端末内に保存されます\n\n' +
        '下のリンクから全文をご確認ください：',
    consentPolicy: 'プライバシーポリシー',
    consentTerms: '利用規約',
    consentNotNow: '今はしない',
    consentNotNowHint: 'プレイするにはご同意が必要です。',
    consentAgree: '同意してプレイ',
    privacyText: `プライバシーポリシー — ピクセルブラスト
施行日：2026年11月20日

Grand Vision Heavy Industry Limited（以下「当社」）は、TikTokプラットフォーム上でミニゲーム「ピクセルブラスト」を運営しています。

1. 収集する情報
ゲームの利用にあたり、以下の情報を処理する場合があります：(a) 機種、OS、画面サイズ、言語などの端末情報；(b) ステージ、スコア、進行状況などのプレイデータ；(c) 広告の操作履歴やプラットフォームが提供する広告識別子などの広告データ；(d) アカウントまたはネットワークから推定されるおおよその地域。

2. 情報の利用目的
上記の情報は、ゲームの運営、ゲーム内報酬の付与、広告の表示、不正防止、および gameplay 体験の改善のためにのみ使用します。

3. 第三者による処理
本ゲームはTikTokプラットフォーム上で動作します。広告の配信と計測は、プラットフォームおよびその広告パートナーが各社のプライバシーポリシーに従って行います。

4. 保存
ゲームの進行状況と設定は、お客様の端末内および／またはTikTokアカウント領域に保存されます。

5. 選択
ゲームの利用を停止しショートカットを削除することで、いつでも同意を取り消せます。広告のパーソナライズ設定はTikTokの設定から変更できます。

6. お問い合わせ
Grand Vision Heavy Industry Limited
中国香港特別行政区九龍広東道西33号中国香港シティ2棟8階602室
Email: zhiyi32191848@gmail.com`,
    termsText: `利用規約 — ピクセルブラスト
施行日：2026年11月20日

1. プレイの許諾
Grand Vision Heavy Industry Limitedは、TikTokプラットフォーム内でミニゲーム「ピクセルブラスト」を、個人の非営利な娯楽目的に限り、限定的・非独占・取消可能な形でプレイする権利を付与します。

2. ゲーム内アイテム
ゲーム内通貨およびアイテムはゲーム内でのみ使用でき、現実的な価値を持たず、ゲームバランスの調整のため変更される場合があります。

3. 広告
本ゲームは広告により支援されています。ご同意いただくことで広告が表示されることを承諾したものとみなされます。報酬を選択して受け取る場合を除き、広告との関与は任意です。

4. 適正な利用
チート、自動化、バグの悪用、サービスや他プレイヤーへの妨害を行わないでください。不正な行為に対しては利用を制限する場合があります。

5. 免責
本ゲームは「現状のまま」提供され、いかなる保証も行いません。法律で許容される最大限の範囲で、本ゲームの利用から生じる間接損害について当社は責任を負いません。

6. 準拠法
本規約は中国香港特別行政区の法律に準拠します。

7. お問い合わせ
Email: zhiyi32191848@gmail.com`,
};
/** 简体中文 */
const ZH = {
    // ===== 通用 =====
    level: (n) => `第${n}关`,
    levelPlain: (n) => `第 ${n} 关`,
    coins: (n) => `金币${n}`,
    coinsSpaced: (n) => `金币 ${n}`,
    combo: (n) => `连击x${n}`,
    remain: (n) => `剩余${n}`,
    close: '关闭',
    soundOn: '🔊 音效：开',
    soundOff: '🔇 音效：关',
    // ===== 首页 =====
    gameTitle: 'Pixel Blast',
    gameSub: '转动糖果，消除同色',
    start: '开始游戏',
    dailyReward: '每日奖励',
    ranking: '排行榜',
    catalog: '图鉴',
    settings: '设置',
    share: '分享',
    sidebar: '侧边栏',
    addDesktop: '添加到桌面',
    backHome: '返回首页',
    sidebarToast: '正在打开侧边栏…',
    sidebarOk: '已打开侧边栏',
    sidebarFail: '侧边栏打开失败，请再试一次',
    desktopToast: '正在添加到桌面…',
    desktopOk: '已添加到桌面',
    desktopFail: '添加失败，请再试一次',
    shareToast: '正在打开分享…',
    // ===== 失败 / 胜利 =====
    failTitle: '卡住了！',
    failInfoDefault: '所有炮位都被占满了。转动物体或看视频复活吧',
    revive: '看视频复活',
    restart: '重新开始',
    winTitle: '通关！',
    winInfo: (peak, earned, milestone) => `最高连击 x${peak} · 金币 +${earned}${milestone}`,
    milestone: '\n里程碑奖励！',
    nextLevel: '下一关',
    replay: '再玩一次',
    // ===== 排行榜 =====
    rankNoRecord: '还没有记录，快来挑战吧！',
    rankTitle: '我的记录',
    rankLines: (p) => [
        `最高关卡  ${p.unlockedLevel}关\n`,
        `累计通关  ${p.totalLevelsCleared}次\n`,
        `最高连击  x${p.bestCombo}\n`,
        `累计消除  ${p.totalBlocks}个\n`,
        `金币总数  ${p.coins}\n`,
        `图鉴收集  ${p.shapes}/10\n`,
        `连续登录  ${p.signInDays}天`,
    ].join(''),
    // ===== 设置 =====
    settingsBody: '玩法：点击下方的彩色球装填到炮位\n' +
        '自动攻击同色 · 转动物体寻找颜色\n' +
        '看视频解锁炮位和道具\n' +
        '\n3D 版本 · 第13版',
    // ===== HUD 顶栏 / 炮位 / 弹药 =====
    noAd: '免广告',
    noAdSub: '前往设置',
    unlock: '解锁',
    unlocked: '已解锁',
    freeSpin: '旋转（手指拖动）',
    colorGone: '此色已耗尽 · 换个球',
    blocked: '转动物体寻找这个颜色',
    bubbleLock: (n) => `锁定${n}`,
    // ===== 道具 / 广告 =====
    boostLabels: ['双倍速', '增加炮位', '任意选择', '重新排列'],
    boostSpeed: '双倍速',
    boostSlot: '增加炮位',
    boostPick: '任意选择',
    boostShuffle: '重新排列',
    adPrompt: '看视频后可使用',
    adDone: (label) => `${label} 已生效！`,
    adIncomplete: '视频要看完才能获得奖励',
    spinUnlocked: '手指拖动即可随时旋转（免费）',
    needStart: '开始游戏后可使用',
    reviveCouponUsed: '使用复活券 · 免广告',
    // ===== 奖励中心 =====
    rewardSignin: '签到',
    rewardTasks: '任务',
    rewardSigninBtn: '领取奖励',
    rewardDouble: '看视频领取双倍',
    rewardBuyRevive: '用100金币兑换复活券',
    rewardClaimReady: (n) => `领取 ${n} 个任务奖励`,
    rewardNoClaim: '没有可领取的任务',
    rewardSignedToday: '今日已签到',
    rewardSigninGet: (n) => `签到获得金币${n}`,
    rewardSigninBody: (streak, signed, next, coins, revives) => {
        const head = `连续登录 ${streak} / 7天\n\n`;
        const table = '第1天 50 · 第2天 60 · 第3天 80\n' +
            '第4天 100 · 第5天 120\n' +
            '第6天 150 · 第7天 200 +复活券\n\n';
        const today = signed ? '✓ 今日已签到，明天再来' : `今日奖励 金币${next}`;
        return head + table + today + `\n\n金币 ${coins}  ·  复活券 ${revives}`;
    },
    rewardTaskBodyHeader: '每日任务 · 赚金币（○进行中 ★可领取 ✓已完成）\n\n',
    rewardTaskLine: (mark, label, progress, target, reward) => `${mark} ${label}\n   ${progress}/${target} · +${reward}金币\n`,
    shapeNames: {
        chick: '小鸡', heart: '爱心', cat: '小猫', flower: '花朵', whale: '鲸鱼',
        octopus: '章鱼', penguin: '企鹅', dino: '恐龙', fox: '狐狸', star: '星星',
    },
    rewardCatalogBody: (count, total, names, owned) => {
        let s = `图鉴收集 ${count} / ${total}\n\n`;
        for (const k of Object.keys(names))
            s += owned.includes(k) ? `★ ${names[k]}\n` : `○ ???\n`;
        return s;
    },
    // ===== 回归礼包 =====
    returnGift: (days, coins) => `${days}天没来了\n送您${coins}金币作为回归礼物\n快来继续玩吧！`,
    returnCollect: '领取金币',
    returnTitle: '欢迎回来！',
    // ===== 签到 / 任务 / 兑换（Controller toast） =====
    signinAlreadyToday: '今日已签到',
    signinDone: (coins, coupon) => `签到 +${coins}金币${coupon ? ' · 赠送复活券' : ''}`,
    signinDouble: '签到双倍',
    taskNone: '没有可领取的任务',
    taskDone: (coins) => `任务奖励 +${coins}金币`,
    taskDouble: '奖励双倍',
    buyReviveDone: '已兑换复活券',
    coinsNotEnough: '金币不足（需要100）',
    revive: '复活',
    // ===== 每日任务标签 =====
    taskLabels: ['消除300个方块', '通关1关', '达成x8连击'],
    // ===== 教程 =====
    tutorials: [
        '点击前排彩球 → 装填到炮位 → 自动攻击同色',
        '拖动物体寻找隐藏的颜色，松开后恢复自动旋转',
        '前排的球随时可以点击装填到炮位',
        '相邻的同色同数字球，3个会自动合并成1个',
        '发光线条连接的球会一起装填',
    ],
    // ===== 调色板名称 =====
    paletteNames: ['莓红', '橙色', '柠檬黄', '薄荷绿', '青绿', '天蓝', '薰衣草紫', '白色', '黑色', '深蓝'],
    // ===== 隐私同意弹窗 =====
    consentTitle: '隐私政策与服务条款',
    consentBody: '为保护您的游戏体验，开始前请先同意：\n\n' +
        '• 为运营游戏，我们会收集设备信息与游戏数据\n' +
        '• 游戏中会展示激励视频广告\n' +
        '• 游戏进度保存在您的设备本地\n\n' +
        '点击下方链接查看完整内容：',
    consentPolicy: '隐私政策',
    consentTerms: '服务条款',
    consentNotNow: '暂不同意',
    consentNotNowHint: '需要同意后才能开始游戏。',
    consentAgree: '同意并开始',
    privacyText: `隐私政策 — Pixel Blast
生效日期：2026年11月20日

Grand Vision Heavy Industry Limited（以下简称"本公司"）在 TikTok 平台运营小游戏「Pixel Blast」。

1. 收集的信息
在使用游戏时，我们可能会处理以下信息：(a) 机型、操作系统、屏幕尺寸、语言等设备信息；(b) 关卡、分数、进度等游戏数据；(c) 广告操作记录、平台提供的广告标识符等广告数据；(d) 从账号或网络推断的大致地区。

2. 信息使用目的
上述信息仅用于游戏运营、发放游戏内奖励、展示广告、防止作弊以及改善游戏体验。

3. 第三方处理
本游戏在 TikTok 平台运行。广告投放与衡量由平台及其广告合作伙伴依照各自的隐私政策执行。

4. 存储
游戏进度与设置保存在您的设备本地和／或 TikTok 账号空间内。

5. 选择
您可以随时停止使用游戏并删除快捷方式，以撤回同意。广告个性化设置可在 TikTok 设置中更改。

6. 联系我们
Grand Vision Heavy Industry Limited
中国香港特别行政区九龙广东道西33号中国香港城2栋8楼602室
Email: zhiyi32191848@gmail.com`,
    termsText: `服务条款 — Pixel Blast
生效日期：2026年11月20日

1. 游玩许可
Grand Vision Heavy Industry Limited 在 TikTok 平台内授予您仅限个人非商业娱乐目的、有限、非独占、可撤销的游戏游玩权。

2. 游戏内物品
游戏内货币与物品仅限游戏内使用，不具有现实价值，可能因游戏平衡调整而变更。

3. 广告
本游戏由广告支持。您同意即视为您认可广告展示。除主动选择并领取奖励外，与广告的互动均为自愿。

4. 规范使用
请勿作弊、自动化操作、利用漏洞或干扰服务及其他玩家。对违规行为我们可能限制您的使用。

5. 免责
本游戏按「现状」提供，不作任何保证。在法律允许的最大范围内，本公司对因使用本游戏产生的间接损失不承担责任。

6. 适用法律
本条款适用中国香港特别行政区法律。

7. 联系我们
Email: zhiyi32191848@gmail.com`,
};
/** Bahasa Indonesia */
const ID = {
    // ===== 通用 =====
    level: (n) => `Level ${n}`,
    levelPlain: (n) => `Level ke-${n}`,
    coins: (n) => `Koin ${n}`,
    coinsSpaced: (n) => `Koin ${n}`,
    combo: (n) => `Kombo x${n}`,
    remain: (n) => `Sisa ${n}`,
    close: 'Tutup',
    soundOn: '🔊 Suara: Aktif',
    soundOff: '🔇 Suara: Nonaktif',
    // ===== 首页 =====
    gameTitle: 'Ledakan Piksel',
    gameSub: 'Putar permen dan hapus warna yang sama',
    start: 'Mulai Game',
    dailyReward: 'Hadiah Harian',
    ranking: 'Peringkat',
    catalog: 'Koleksi',
    settings: 'Pengaturan',
    share: 'Bagikan',
    sidebar: 'Sidebar',
    addDesktop: 'Tambah ke Layar',
    backHome: 'Kembali',
    sidebarToast: 'Membuka sidebar…',
    sidebarOk: 'Sidebar terbuka',
    sidebarFail: 'Gagal membuka sidebar, coba lagi',
    desktopToast: 'Menambahkan ke layar utama…',
    desktopOk: 'Ditambahkan ke layar utama',
    desktopFail: 'Gagal menambahkan, coba lagi',
    shareToast: 'Membuka bagikan…',
    // ===== 失败 / 胜利 =====
    failTitle: 'Terjebak!',
    failInfoDefault: 'Semua slot meriam penuh. Putar objek atau tonton video untuk bangkit kembali',
    revive: 'Tonton video untuk bangkit',
    restart: 'Mulai Ulang',
    winTitle: 'Berhasil!',
    winInfo: (peak, earned, milestone) => `Kombo tertinggi x${peak} · Koin +${earned}${milestone}`,
    milestone: '\nHadiah pencapaian!',
    nextLevel: 'Level Berikutnya',
    replay: 'Main Lagi',
    // ===== 排行榜 =====
    rankNoRecord: 'Belum ada rekor. Ayo coba sekarang!',
    rankTitle: 'Rekor Saya',
    rankLines: (p) => [
        `Level tertinggi  ${p.unlockedLevel}\n`,
        `Total berhasil  ${p.totalLevelsCleared}x\n`,
        `Kombo tertinggi  x${p.bestCombo}\n`,
        `Total blok dihapus  ${p.totalBlocks}\n`,
        `Total koin  ${p.coins}\n`,
        `Koleksi  ${p.shapes}/10\n`,
        `Login berturut-turut  ${p.signInDays} hari`,
    ].join(''),
    // ===== 设置 =====
    settingsBody: 'Cara main: Ketuk bola warna di bawah untuk memuat ke meriam\n' +
        'Serangan otomatis ke warna yang sama · Putar objek untuk mencari warna\n' +
        'Tonton video untuk membuka meriam dan item\n' +
        '\nVersi 3D · Edisi ke-13',
    // ===== HUD 顶栏 / 炮位 / 弹药 =====
    noAd: 'Tanpa Iklan',
    noAdSub: 'Ke Pengaturan',
    unlock: 'Buka',
    unlocked: 'Sudah terbuka',
    freeSpin: 'Putar (geser dengan jari)',
    colorGone: 'Warna ini habis · Ganti bola',
    blocked: 'Putar objek untuk cari warna ini',
    bubbleLock: (n) => `Kunci ${n}`,
    // ===== 道具 / 广告 =====
    boostLabels: ['Kecepatan×2', 'Tambah Meriam', 'Pilih Bebas', 'Acak Ulang'],
    boostSpeed: 'Kecepatan×2',
    boostSlot: 'Tambah Meriam',
    boostPick: 'Pilih Bebas',
    boostShuffle: 'Acak Ulang',
    adPrompt: 'Tonton video untuk menggunakan',
    adDone: (label) => `${label} sudah aktif!`,
    adIncomplete: 'Tonton sampai selesai untuk mendapat hadiah',
    spinUnlocked: 'Geser dengan jari untuk memutar kapan saja (gratis)',
    needStart: 'Dapat digunakan setelah game dimulai',
    reviveCouponUsed: 'Pakai kupon bangkit · Tanpa iklan',
    // ===== 奖励中心 =====
    rewardSignin: 'Check-in',
    rewardTasks: 'Misi',
    rewardSigninBtn: 'Ambil Hadiah',
    rewardDouble: 'Tonton video untuk hadiah 2x',
    rewardBuyRevive: 'Tukar 100 koin untuk kupon bangkit',
    rewardClaimReady: (n) => `Ambil ${n} hadiah misi`,
    rewardNoClaim: 'Tidak ada hadiah yang bisa diambil',
    rewardSignedToday: 'Sudah check-in hari ini',
    rewardSigninGet: (n) => `Check-in dapat ${n} koin`,
    rewardSigninBody: (streak, signed, next, coins, revives) => {
        const head = `Login berturut-turut ${streak} / 7 hari\n\n`;
        const table = 'Hari 1: 50 · Hari 2: 60 · Hari 3: 80\n' +
            'Hari 4: 100 · Hari 5: 120\n' +
            'Hari 6: 150 · Hari 7: 200 + kupon bangkit\n\n';
        const today = signed ? '✓ Sudah check-in hari ini, sampai besok' : `Hadiah hari ini ${next} koin`;
        return head + table + today + `\n\nKoin ${coins}  ·  Kupon bangkit ${revives}`;
    },
    rewardTaskBodyHeader: 'Misi harian · Dapat koin (○ Berjalan ★ Bisa diambil ✓ Selesai)\n\n',
    rewardTaskLine: (mark, label, progress, target, reward) => `${mark} ${label}\n   ${progress}/${target} · +${reward} koin\n`,
    shapeNames: {
        chick: 'Ayam Kecil', heart: 'Hati', cat: 'Kucing', flower: 'Bunga', whale: 'Ikan Paus',
        octopus: 'Gurita', penguin: 'Penguin', dino: 'Dinosaur', fox: 'Rubah', star: 'Bintang',
    },
    rewardCatalogBody: (count, total, names, owned) => {
        let s = `Koleksi ${count} / ${total}\n\n`;
        for (const k of Object.keys(names))
            s += owned.includes(k) ? `★ ${names[k]}\n` : `○ ???\n`;
        return s;
    },
    // ===== 回归礼包 =====
    returnGift: (days, coins) => `${days} hari tidak main\n${coins} koin hadiah kembali\nAyo lanjut bermain!`,
    returnCollect: 'Ambil Koin',
    returnTitle: 'Selamat Datang Kembali!',
    // ===== 签到 / 任务 / 兑换（Controller toast） =====
    signinAlreadyToday: 'Sudah check-in hari ini',
    signinDone: (coins, coupon) => `Check-in +${coins} koin${coupon ? ' · Bonus kupon bangkit' : ''}`,
    signinDouble: 'Check-in 2x',
    taskNone: 'Tidak ada hadiah yang bisa diambil',
    taskDone: (coins) => `Hadiah misi +${coins} koin`,
    taskDouble: 'Hadiah 2x',
    buyReviveDone: 'Kupon bangkit berhasil ditukar',
    coinsNotEnough: 'Koin tidak cukup (butuh 100)',
    revive: 'Bangkit',
    // ===== 每日任务标签 =====
    taskLabels: ['Hapus 300 blok', 'Selesaikan 1 level', 'Capai kombo x8'],
    // ===== 教程 =====
    tutorials: [
        'Ketuk bola depan → Muat ke meriam → Serangan otomatis warna sama',
        'Geser objek untuk cari warna tersembunyi, lepas untuk putar otomatis lagi',
        'Bola di depan bisa diketuk dan dimuat kapan saja',
        '3 bola warna dan angka sama yang berdekatan otomatis gabung jadi 1',
        'Bola yang terhubung garis bercahaya akan dimuat bersamaan',
    ],
    // ===== 调色板名称 =====
    paletteNames: ['Merah', 'Oranye', 'Kuning', 'Mint', 'Turquoise', 'Biru Langit', 'Lavender', 'Putih', 'Hitam', 'Biru Tua'],
    // ===== 隐私同意弹窗 =====
    consentTitle: 'Kebijakan Privasi & Ketentuan',
    consentBody: 'Demi kenyamanan bermain, mohon setuju sebelum memulai:\n\n' +
        '• Kami mengumpulkan info perangkat dan data bermain untuk mengoperasikan game\n' +
        '• Iklan video hadiah akan ditampilkan\n' +
        '• Progres tersimpan di perangkat Anda\n\n' +
        'Lihat selengkapnya melalui tautan di bawah:',
    consentPolicy: 'Kebijakan Privasi',
    consentTerms: 'Ketentuan Penggunaan',
    consentNotNow: 'Nanti Saja',
    consentNotNowHint: 'Anda harus menyetujui untuk bermain.',
    consentAgree: 'Setuju & Main',
    privacyText: `Kebijakan Privasi — Ledakan Piksel
Berlaku sejak: 20 November 2026

Grand Vision Heavy Industry Limited ("Perusahaan") mengoperasikan game mini "Ledakan Piksel" di platform TikTok.

1. Informasi yang Dikumpulkan
Saat menggunakan game, kami dapat memproses: (a) informasi perangkat seperti model, sistem operasi, ukuran layar, dan bahasa; (b) data bermain seperti level, skor, dan progres; (c) data iklan seperti riwayat interaksi iklan dan pengenal iklan yang disediakan platform; (d) perkiraan wilayah yang diperoleh dari akun atau jaringan.

2. Tujuan Penggunaan
Informasi di atas hanya digunakan untuk mengoperasikan game, memberikan hadiah dalam game, menampilkan iklan, mencegah kecurangan, dan meningkatkan pengalaman bermain.

3. Pemrosesan Pihak Ketiga
Game ini berjalan di platform TikTok. Penayangan dan pengukuran iklan dilakukan oleh platform dan mitra iklannya sesuai kebijakan privasi masing-masing.

4. Penyimpanan
Progres dan pengaturan disimpan di perangkat Anda dan/atau area akun TikTok.

5. Pilihan Anda
Anda dapat mencabut persetujuan kapan saja dengan berhenti menggunakan game dan menghapus pintasan. Pengaturan iklan personal dapat diubah melalui pengaturan TikTok.

6. Hubungi Kami
Grand Vision Heavy Industry Limited
Room 602, Lantai 8, Bangunan 2, City One, No. 33 Canton Road Barat, Kowloon, Daerah Administratif Khusus Hong Kong, Tiongkok
Email: zhiyi32191848@gmail.com`,
    termsText: `Ketentuan Penggunaan — Ledakan Piksel
Berlaku sejak: 20 November 2026

1. Izin Bermain
Grand Vision Heavy Industry Limited memberikan izin bermain game mini "Ledakan Piksel" di platform TikTok secara terbatas, tidak eksklusif, dan dapat dicabut, hanya untuk hiburan pribadi non-komersial.

2. Item dalam Game
Mata uang dan item dalam game hanya digunakan di dalam game, tidak memiliki nilai finansial nyata, dan dapat diubah untuk menyesuaikan keseimbangan game.

3. Iklan
Game ini didukung oleh iklan. Dengan menyetujui, Anda dianggap menerima penayangan iklan. Selain saat Anda secara sukarela memilih dan mengambil hadiah, interaksi dengan iklan bersifat opsional.

4. Penggunaan yang Sesuai
Jangan melakukan kecurangan, otomatisasi, penyalahgunaan bug, atau mengganggu layanan dan pemain lain. Kami dapat membatasi penggunaan Anda atas pelanggaran.

5. Penafian
Game disediakan "sebagaimana adanya" tanpa jaminan apa pun. Sejauh diizinkan oleh hukum, Perusahaan tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan game.

6. Hukum yang Berlaku
Ketentuan ini tunduk pada hukum Daerah Administratif Khusus Hong Kong, Tiongkok.

7. Hubungi Kami
Email: zhiyi32191848@gmail.com`,
};
const DICTS = { zh: ZH, ja: JA, id: ID };
/** 构建期锁定值：web 三语包由 rebuild-bundle-v10.mjs --lang 替换本行。 */
const BUILD_LANG = 'ja'; // __PB_LANG_PLACEHOLDER__
/**
 * 运行时语言：TikTok 三区包由 adapt-tiktok.mjs 在 game.js 头部注入 __PB_REGION__，
 * 覆盖构建期值；web 包无注入，沿用 BUILD_LANG。未知值回落日语。
 */
function resolveLang() {
    try {
        const g = (typeof globalThis !== 'undefined') ? globalThis
            : (typeof GameGlobal !== 'undefined' ? GameGlobal : null);
        const r = g && g.__PB_REGION__;
        if (r === 'zh' || r === 'ja' || r === 'id')
            return r;
    }
    catch (e) { /* 无全局访问权限时忽略 */ }
    return BUILD_LANG;
}
LANG = resolveLang();
/** 兜底日语：未知语言代码时不会崩，回到日本区默认口径。 */
T = (_a = DICTS[LANG]) !== null && _a !== void 0 ? _a : JA;
/** 运行时语言探针：供自动化验证读取实际生效语种，不参与游戏逻辑。 */
globalThis.__pbLang = {
    code: LANG,
    start: T.start,
    title: T.gameTitle,
    settings: T.settings,
    consent: T.consentTitle,
};
n("T",T);n("LANG",LANG);}}}));System.register("chunks:///_virtual/LevelGenerator.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Constants.ts","./L10n.ts","./Shapes.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"Constants":2,"L10n":3,"Shapes":4};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;},function(m){__mods[3]=m;},function(m){__mods[4]=m;}],execute:function(){

/**
 * 关卡生成器（规格书 4.2：前 5 关手工教学，第 5 关后全随机）
 * 随机仅在"视频实证锚定的区间"内取值，且满足 3.1 守恒等式。
 */
const Constants_1 = __req("../core/Constants");
const L10n_1 = __req("../core/L10n");
const Shapes_1 = __req("./Shapes");
/**
 * 造型主题调色板：鲸鱼必须自带蓝/白/黑/粉，否则一眼不像。
 * 自定义关卡用调色板前缀（R/O/Y/G/C/B/P/W/K/N），取指定色数。
 */
function paletteFor(shape, colors) {
    // 每个造型有专属主题色：主体色必须出现，黑白眼/白腹等特征色也要在调色板里。
    // 旧实现除了鲸鱼/小鸡/企鹅/章鱼都用通用色序，导致随机造型像彩色马赛克。
    // 顺序 = 渐变优先级：深→主→浅→白，再补五官/点缀色。
    // 取前 colors 个，保证低色数关也有完整深浅渐变（不是随机杂色）。
    const wanted = {
        whale: ['N', 'B', 'W', 'K', 'R', 'P'],
        chick: ['O', 'Y', 'W', 'K', 'R', 'P', 'B'],
        penguin: ['K', 'B', 'C', 'W', 'O', 'R', 'P'],
        octopus: ['P', 'B', 'C', 'W', 'K', 'R', 'G'],
        heart: ['R', 'P', 'W', 'O', 'K', 'C'],
        cat: ['O', 'R', 'Y', 'W', 'K', 'P', 'B'],
        flower: ['R', 'P', 'G', 'Y', 'W', 'O'],
        dino: ['G', 'Y', 'W', 'O', 'K', 'B'],
        fox: ['O', 'R', 'Y', 'W', 'K', 'B'],
        star: ['Y', 'O', 'R', 'W', 'P', 'C'],
        rabbit: ['W', 'P', 'K', 'O', 'B', 'R'],
        bear: ['O', 'Y', 'W', 'K', 'P', 'B'],
        frog: ['G', 'W', 'K', 'R', 'C', 'Y'],
        panda: ['W', 'K', 'C', 'G', 'Y', 'B'],
        dog: ['O', 'Y', 'W', 'K', 'B', 'P'],
        lion: ['Y', 'O', 'W', 'K', 'R', 'P'],
        elephant: ['C', 'B', 'N', 'W', 'K', 'P'],
        turtle: ['G', 'Y', 'N', 'W', 'K', 'B'],
        owl: ['O', 'W', 'Y', 'K', 'R', 'B'],
        bee: ['Y', 'K', 'W', 'O', 'P', 'B'],
        butterfly: ['P', 'R', 'W', 'K', 'Y', 'B'],
        mushroom: ['R', 'W', 'K', 'P', 'Y', 'G'],
        apple: ['R', 'G', 'W', 'K', 'Y', 'P'],
        strawberry: ['R', 'G', 'Y', 'W', 'K', 'P'],
        moon: ['Y', 'W', 'K', 'O', 'P', 'C'],
        rocket: ['W', 'R', 'C', 'O', 'K', 'B'],
        fish: ['B', 'C', 'N', 'W', 'K', 'O'],
        crab: ['R', 'O', 'W', 'K', 'Y', 'P'],
        crown: ['Y', 'R', 'B', 'W', 'K', 'P'],
        cactus: ['G', 'P', 'W', 'K', 'Y', 'B'],
    };
    const arr = wanted[shape];
    // 至少 4 色保证渐变（深/主/浅/白），v4.0 上限放宽到 8 色：
    // 造型主题色不够时从全局调色板补足，否则高关名义 8 色实际只有 6 色。
    const out = arr.slice(0, Math.max(4, Math.min(colors, arr.length)));
    for (const c of Constants_1.COLOR_KEYS) {
        if (out.length >= Math.min(colors, Constants_1.COLOR_KEYS.length))
            break;
        if (!out.includes(c))
            out.push(c);
    }
    return out;
}
function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const voxelKey3 = (x, y, z) => ((x + 512) * 1024 + (y + 512)) * 1024 + (z + 512);
const TUTORIALS = L10n_1.T.tutorials;
/**
 * v6.0 骨头4：前 5 关教学期重排（诊断报告"同类前15关基本无难度"）。
 * 旧版关1=480→关5=1650 且关5 同时塞 4 机制，新手没建立"点哪颗打哪块"就被机制轰炸。
 * 新版：每关只教一件事、块数平缓爬升、机制逐个投放，惊喜蛋与 3 层延后到随机机制期。
 * 第 6 关起由 randomParams 接管（t=0 起步，surprise/link/merge 随关号逐个出现），不会断档。
 */
const FIXED = [
    // 关1：只教"点球装弹→自动打同色"，无机制、单层、3 色
    { shape: 'chick', firstWave: 480, colors: 3, layers: 1, splitStyle: 'even', visibleRows: 3, cols: 5, waves: 1, tutorial: TUTORIALS[0] },
    // 关2：只教"拖动找色"（已免费，随时可拖）
    { shape: 'heart', firstWave: 600, colors: 3, layers: 1, splitStyle: 'even', visibleRows: 3, cols: 5, waves: 1, tutorial: TUTORIALS[1] },
    // 关3：只教"顶球随时可点"，无惊喜蛋
    { shape: 'cat', firstWave: 900, colors: 3, layers: 1, splitStyle: 'even', visibleRows: 3, cols: 5, waves: 1, tutorial: TUTORIALS[2] },
    // 关4：只教"三同色合并"，不叠连接弹
    { shape: 'flower', firstWave: 1200, colors: 3, layers: 2, splitStyle: 'even', visibleRows: 3, cols: 5, tripleMerge: true, waves: 1, tutorial: TUTORIALS[3] },
    // 关5：只教"连接弹"，不叠三合并/惊喜蛋/3层
    { shape: 'whale', firstWave: 1250, colors: 4, layers: 2, splitStyle: 'even', visibleRows: 3, cols: 5, linkCount: 2, waves: 1, tutorial: TUTORIALS[4] },
];
class LevelGenerator {
    constructor(baseSeed = 20261120) { this.baseSeed = baseSeed; }
    generate(levelNo) {
        var _a;
        const rng = mulberry32(this.baseSeed + levelNo * 7919);
        const params = levelNo <= 5 ? this.fixedParams(levelNo) : this.randomParams(rng, levelNo);
        // v4.0：恢复波次。每波独立造型 + 独立守恒队列；切波整库换新是预期机制。
        // 底线不动：单波内 takeBall 只移窗口、库内数字零变化。
        const shape = levelNo <= 5 ? FIXED[levelNo - 1].shape : this.shapeFor(levelNo);
        let firstWave = levelNo <= 5 ? FIXED[levelNo - 1].firstWave : ri(rng, 1750, 2030);
        // 61+ 不堆颜色/机制（已封顶），靠体素总量小幅增长让后期压力分真实爬坡
        if (levelNo > 60) {
            const u = Math.min(1, (levelNo - 60) / 540);
            firstWave = Math.round(firstWave * (1 + u * 0.18));
        }
        // 整关总量锚定视频实测 1800~2030；切成几块逐波略增，不把总量叠到 6000+
        const perWave = Math.round(firstWave / params.waves);
        const waves = [];
        const waveQueues = [];
        for (let w = 0; w < params.waves; w++) {
            // 后续波换造型：同一关连切三遍同一只动物太单调；第 1 波沿用主造型保证图鉴归属
            const waveShape = w === 0 ? shape : this.shapeFor(levelNo + w * 97);
            const target = Math.max(120, Math.round(perWave * (0.9 + w * 0.1)));
            const specs = this.buildWave(waveShape, target, params, rng);
            waves.push(specs);
            const counts = emptyCounts();
            for (const v of specs)
                counts[v.color]++;
            waveQueues.push(this.buildConservationQueue(counts, params, rng));
        }
        const queue = (_a = waveQueues[0]) !== null && _a !== void 0 ? _a : [];
        const queueRows = Math.max(1, ...waveQueues.map(q => { var _a; return Math.ceil(q.length / ((_a = params.cols) !== null && _a !== void 0 ? _a : 5)); }));
        return { levelNo, seed: this.baseSeed + levelNo * 7919, waves, queue, waveQueues, queueRows, params, shape, tutorial: params.tutorial };
    }
    /**
     * v4.0 守恒队列：每色按 splitStyle 拆球 → 按 colorScatter 交错铺序 → 落机制标记。
     * 守恒：Σshots(色c) == counts[c]；交错只改球序，不改每色球数与发数。
     * 排数硬上限 10：球数超 10*C 时从最多球的色里合并，发数并入不丢失。
     */
    buildConservationQueue(counts, p, r) {
        var _a, _b, _c;
        const cols = (_a = p.cols) !== null && _a !== void 0 ? _a : 5;
        const colors = Constants_1.COLOR_KEYS.filter(c => counts[c] > 0);
        const buckets = new Map();
        for (const c of colors)
            buckets.set(c, splitShotsByStyle(counts[c], p.splitStyle, r));
        const ballCount = () => [...buckets.values()].reduce((a, b) => a + b.length, 0);
        // 可见窗保底：每波球数必须 >= rows*cols，否则列里会出现空槽（HUD 空格）。
        // 做法是拆大球（一分为二，发数严格守恒），不造新发数、不破坏守恒。
        const rows = (_b = p.visibleRows) !== null && _b !== void 0 ? _b : 3;
        const minBalls = rows * cols + 2; // +2 给连接弹整组入库留补给余量
        let guardMin = 0;
        while (ballCount() < minBalls && guardMin++ < 10000) {
            let target = null;
            let maxShot = 1;
            for (const c of colors) {
                for (const s of buckets.get(c))
                    if (s > maxShot) {
                        maxShot = s;
                        target = c;
                    }
            }
            if (!target)
                break;
            const arr = buckets.get(target);
            let mi = 0;
            for (let i = 1; i < arr.length; i++)
                if (arr[i] > arr[mi])
                    mi = i;
            const big = arr[mi];
            if (big < 2)
                break;
            const half = Math.floor(big / 2);
            arr[mi] = half;
            arr.push(big - half);
        }
        // 排数上限保护：每次从球数最多的色里合并掉一颗（发数并入该色最小球）
        const hardCap = 10 * cols;
        let guard = 0;
        while (ballCount() > hardCap && guard++ < 10000) {
            let target = null;
            for (const c of colors) {
                const n = buckets.get(c).length;
                if (n > 1 && (target == null || n > buckets.get(target).length))
                    target = c;
            }
            if (!target)
                break;
            const arr = buckets.get(target);
            let li = 0;
            for (let k = 1; k < arr.length - 1; k++)
                if (arr[k] < arr[li])
                    li = k;
            const last = arr.pop();
            arr[li] += last;
        }
        // 颜色交错：轮转取色。scatter=1 → 完全交错(相邻同色率≈0)；scatter=0 → 完全聚块。
        // 桶内发数降序不变，只是取球顺序变了，守恒与「库内数字零变化」都不受影响。
        const scatter = Math.max(0, Math.min(1, (_c = p.colorScatter) !== null && _c !== void 0 ? _c : 0));
        const order = colors.slice().sort((a, b) => counts[b] - counts[a]);
        const queue = [];
        let id = 1;
        let bi = 0;
        let streak = 0;
        for (;;) {
            let any = false;
            for (const c of order)
                if (buckets.get(c).length > 0) {
                    any = true;
                    break;
                }
            if (!any)
                break;
            if (buckets.get(order[bi]).length === 0) {
                let k = 1;
                while (k <= order.length && buckets.get(order[(bi + k) % order.length]).length === 0)
                    k++;
                bi = (bi + k) % order.length;
                streak = 0;
            }
            if (streak >= 1 && r() < scatter) {
                let k = 1;
                while (k < order.length && buckets.get(order[(bi + k) % order.length]).length === 0)
                    k++;
                if (k < order.length) {
                    bi = (bi + k) % order.length;
                    streak = 0;
                }
            }
            const c = order[bi];
            const shots = buckets.get(c).shift();
            queue.push({ id: id++, color: c, shots, bubble: -1, hidden: false, linkGroup: 0 });
            streak++;
        }
        this.applyMechanics(queue, p, r);
        return queue;
    }
    /**
     * v4.0 机制球落地：气泡锁 / 连接弹 / 惊喜蛋。
     * 只写标记（bubble / linkGroup / hidden），不改颜色与发数 → 守恒零影响。
     */
    applyMechanics(queue, p, r) {
        var _a, _b, _c, _d;
        const rows = (_a = p.visibleRows) !== null && _a !== void 0 ? _a : 3;
        const cols = (_b = p.cols) !== null && _b !== void 0 ? _b : 5;
        const visibleCount = Math.min(queue.length, rows * cols);
        const shapes = (_c = p.linkShapes) !== null && _c !== void 0 ? _c : ['v'];
        const size = Math.max(2, (_d = p.linkSize) !== null && _d !== void 0 ? _d : 2);
        // 按列顶锚点分桶：每个锚点最多放一组，避免随机候选互相抢球导致组数不足。
        const byAnchor = new Map();
        for (let c = 0; c < cols; c++) {
            const anchor = (c + 1) * rows - 1; // 本列顶球
            if (anchor >= visibleCount)
                continue;
            const mates = [];
            if (shapes.includes('v') && anchor - 1 >= c * rows)
                mates.push({ idx: anchor - 1, kind: 'v' });
            if (shapes.includes('h')) {
                for (const nc of [c - 1, c + 1]) {
                    const nt = (nc + 1) * rows - 1;
                    if (nc >= 0 && nc < cols && nt < visibleCount)
                        mates.push({ idx: nt, kind: 'h' });
                }
            }
            if (shapes.includes('d')) {
                for (const nc of [c - 1, c + 1]) {
                    const nd = (nc + 1) * rows - 2;
                    if (nc >= 0 && nc < cols && nd >= nc * rows && nd < visibleCount)
                        mates.push({ idx: nd, kind: 'd' });
                }
            }
            if (mates.length < size - 1)
                continue;
            const bucket = [];
            if (size === 2) {
                for (const m of mates)
                    bucket.push([anchor, m.idx]);
            }
            else {
                for (let i = 0; i < mates.length; i++) {
                    for (let j = i + 1; j < mates.length; j++)
                        bucket.push([anchor, mates[i].idx, mates[j].idx]);
                }
            }
            byAnchor.set(anchor, bucket);
        }
        const anchors = [...byAnchor.keys()];
        this.shuffleInPlace(anchors, r);
        const linkSet = new Set();
        let group = 1;
        let placed = 0;
        for (const anchor of anchors) {
            if (placed >= p.linkCount)
                break;
            const bucket = byAnchor.get(anchor);
            this.shuffleInPlace(bucket, r);
            for (const members of bucket) {
                if (members.some(i => linkSet.has(i) || queue[i].linkGroup > 0))
                    continue;
                const g = group++;
                for (const i of members) {
                    queue[i].linkGroup = g;
                    linkSet.add(i);
                }
                placed++;
                break; // 该锚点已用，换下一个
            }
        }
        // v5.0：气泡锁机制已彻底取消（王总 2026-11-29 口径）。所有球 bubble 恒为 -1，
        // 顶球开局即可点，不再有「点其它球 N 次解锁」。连接弹/惊喜蛋/波次不受影响。
        // 3) 惊喜蛋：优先队列深处；队列本身不足一排时退到可见窗底部非列顶球，
        //    保证 61 关这类 big 风格短队列也能有真实隐藏标记（升到顶才显现）。
        const deep = [];
        for (let i = visibleCount; i < queue.length; i++)
            deep.push(i);
        if (deep.length < p.surpriseCount) {
            for (let i = visibleCount - 1; i >= 0; i--) {
                if ((i + 1) % rows === 0 || linkSet.has(i))
                    continue;
                deep.push(i);
            }
        }
        this.shuffleInPlace(deep, r);
        for (let i = 0; i < Math.min(p.surpriseCount, deep.length); i++) {
            queue[deep[i]].hidden = true;
        }
    }
    shuffleInPlace(arr, r) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(r() * (i + 1));
            const t = arr[i];
            arr[i] = arr[j];
            arr[j] = t;
        }
    }
    /**
     * 30 种造型按「轮」确定性洗牌：同一轮内不重复，相邻轮顺序不同。
     * 600 关 ≈ 20 轮，玩家不会在短期内反复看到同一造型；同一关每次进入造型一致。
     */
    shapeFor(levelNo) {
        const ordinal = levelNo - 6;
        const cycle = Math.floor(ordinal / Shapes_1.SHAPES.length);
        const pos = ordinal % Shapes_1.SHAPES.length;
        const r = mulberry32(this.baseSeed + cycle * 104729 + 17);
        const order = Shapes_1.SHAPES.slice();
        for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(r() * (i + 1));
            const tmp = order[i];
            order[i] = order[j];
            order[j] = tmp;
        }
        return order[pos];
    }
    fixedParams(levelNo) {
        var _a, _b, _c, _d, _e;
        const f = FIXED[levelNo - 1];
        return {
            colors: f.colors, gridSize: 0, layers: f.layers, splitStyle: f.splitStyle,
            visibleRows: f.visibleRows, cols: f.cols,
            bubbleCount: (_a = f.bubbleCount) !== null && _a !== void 0 ? _a : 0, bubbleN: (_b = f.bubbleN) !== null && _b !== void 0 ? _b : 0,
            surpriseCount: (_c = f.surpriseCount) !== null && _c !== void 0 ? _c : 0, linkCount: (_d = f.linkCount) !== null && _d !== void 0 ? _d : 0,
            // 教学关只出最直观的竖向 2 球连接
            linkSize: 2, linkShapes: ['v'],
            iceCount: 0, giantCount: 0,
            tripleMerge: (_e = f.tripleMerge) !== null && _e !== void 0 ? _e : false, waves: f.waves, colorScatter: 0.08, tutorial: f.tutorial,
        };
    }
    randomParams(r, levelNo) {
        // v8.1 难度提速：旧曲线 /54 让前 15 关 colors=4/waves=1/layers=2 几乎不变，
        // 玩家十几关不会卡死 → 从不触发失败复活广告（变现钩子失效）。新曲线 /34 让压力在
        // 20 关内爬到中档，早期就可能出现卡位，复活/道具广告才有触发场景。
        const t = Math.min(1, Math.max(0, (levelNo - 6) / 34));
        const jit = () => r() < 0.5 ? 0 : 1; // 小幅抖动 0/1，避免完全确定但不成段跳变
        // 颜色：4（≈关卡5）→ 8，单调；抖动后再 clamp
        const colors = Math.min(8, 4 + Math.floor(t * 4) + (t > 0.3 && t < 0.9 ? jit() : 0));
        // 颜色交错度：6 关 0.22（教学聚块）→ 40 关 0.88（高难打散），起步更高
        let colorScatter = 0.22 + t * 0.66;
        // v6.0 骨头2：波次 1→2→3 只由关号决定（t 单调），主题不再改波数。
        // 旧实现 link/surprise 主题在高关 waves-1、waves 主题 waves+1 → 同关号随机抽主题
        // 会在 2/3 波间跳，压力分锯齿、玩家体感"忽难忽易"。现波数恒定单调，主题只调机制密度。
        let waves = t < 0.18 ? 1 : (t < 0.55 ? 2 : 3);
        // v5.0：气泡锁已取消，恒 0（所有球开局可点）
        const bubbleCount = 0;
        // 惊喜蛋：早期 0-1 → 后期 3；同上
        let surpriseCount = Math.min(3, Math.floor(t * 3) + (t > 0.6 ? jit() : 0));
        // 连接弹：早期 0 → 后期 4
        let linkCount = Math.min(4, Math.floor(t * 4));
        let tripleMerge = t >= 0.25;
        // v3.0 拆分风格：低难 big（大数字少颗、队列短）→ 中 even → 高 small（小数字多颗、队列长）
        let splitStyle = t < 0.3 ? 'big' : (t < 0.7 ? 'even' : 'small');
        // 机制主题轮换：每关在难度档位内换一个玩法重心。60 关后 t 封顶，主题仍持续轮换。
        // 后期各机制已封顶，主题除了此消彼长还调颜色数/波次/气泡强度，保证各主题辨识度。
        const pool = t < 0.25 ? LevelGenerator.THEMES_EARLY
            : (t < 0.6 ? LevelGenerator.THEMES_MID : LevelGenerator.THEMES_LATE);
        const theme = pick(r, pool);
        let themedColors = colors;
        const bubbleN = 0; // v5.0：气泡锁取消
        switch (theme) {
            case 'bubble':
                surpriseCount = Math.min(3, surpriseCount + 1);
                themedColors = Math.max(4, colors - 1);
                colorScatter -= 0.08;
                break; // 原气泡主题改为惊喜蛋主题
            case 'link':
                linkCount = Math.min(4, linkCount + 2);
                colorScatter += 0.05;
                break;
            case 'surprise':
                surpriseCount = Math.min(3, surpriseCount + 2);
                linkCount = Math.max(0, linkCount - 1);
                colorScatter -= 0.05;
                break;
            case 'merge':
                tripleMerge = true;
                splitStyle = 'big';
                themedColors = Math.max(4, colors - 1);
                colorScatter -= 0.15;
                break;
            case 'waves':
                linkCount = Math.max(0, linkCount - 1);
                splitStyle = t >= 0.6 ? 'small' : splitStyle;
                colorScatter += 0.08;
                break;
            case 'balanced': break;
        }
        // 600 关曲线：第 60 关达到原难度上限后，不堆体素总量（守恒安全），
        // 改为按 u(0→1) 缓慢加强机制密度 + 30 种造型轮换 + 主题继续轮换，保证 61-600 关持续有变化。
        if (levelNo > 60) {
            const u = Math.min(1, (levelNo - 60) / 540);
            linkCount = Math.min(4, linkCount + (u >= 0.4 ? 1 : 0));
            surpriseCount = Math.min(3, surpriseCount + (u >= 0.6 ? 1 : 0));
            if (u >= 0.5)
                splitStyle = 'small';
            // v6.0 骨头2：61+ 波次恒 3（只增不减，取 t 封顶值），不再 2/3 轮换。
            // 旧实现 levelNo%3 造成压力分在 11.2~13.7 锯齿，玩家体感"忽难忽易"。
            // 后期变化交给机制密度/交错度/30造型轮换，波数这条轴保持单调。
            waves = 3;
            colorScatter = 0.85 + Math.min(0.1, u * 0.1) + ((levelNo % 2) ? 0.02 : -0.01);
        }
        // v4.4：3 球组占位翻倍，4 组 ×3 = 12 颗会挤掉气泡锁的落点；
        // 组数上限降到 3（3×3=9 标记），保证机制球都能落地且不卡死。
        const linkSize = (levelNo >= 361 ? 3 : (levelNo >= 121 && levelNo % 3 === 0 ? 3 : 2));
        if (linkSize === 3)
            linkCount = Math.min(linkCount, 3);
        return {
            colors: themedColors,
            gridSize: 0,
            layers: t < 0.25 ? 2 : (t < 0.6 ? 3 : 4), // 2→3→4 单调，比旧曲线更早进入多层
            splitStyle,
            visibleRows: 3, // 参考图固定 3 排；4 排在下移后的布局里会撞道具栏
            cols: 5, // 参考图固定 5 列
            bubbleCount,
            bubbleN, // 3→6，气泡锁专题拉到 5+
            surpriseCount,
            linkCount,
            // v4.4 连接形态按难度分档：
            //   6-30 只竖2球 → 31-120 竖/横2球 → 121-360 竖/横/斜2球（每3关混1关3球）→ 361+ 竖/横/斜3球
            linkSize,
            linkShapes: levelNo < 31 ? ['v'] : (levelNo < 121 ? ['v', 'h'] : ['v', 'h', 'd']),
            iceCount: t > 0.7 ? Math.floor((t - 0.7) * 8) : 0,
            giantCount: t > 0.8 ? Math.floor((t - 0.8) * 6) : 0,
            tripleMerge,
            waves,
            colorScatter: Math.max(0, Math.min(1, colorScatter)),
        };
    }
    /**
     * 造型 = 「外壳（按部位同色）」+「内核（颜色打乱）」+「五官特征块」，三者都可打、都发对应弹药。
     * - 外壳 cover：几何最外表面一层，按动物部位上"一样的颜色"（黑眼/橙喙/白腹/主色身体…），
     *   表面一眼是可辨认的可爱动物。同部位所有块同色，方便玩家规划。
     * - 内核 core：被完全包围的内部方块，从本关调色板里随机打乱颜色 → 表面看不到，打穿外壳后颜色杂乱，
     *   逼玩家反复转动找色，难度显著提升（用户 2026-11-24 难度方案）。
     * - 五官特征块（眼/鼻/鳍/喙/腹等）：固定识别色，永远在表面。
     * 关键：用六邻域剥离求几何内外，表面一层永远可辨认，内部乱色只在打穿后暴露。
     * 守恒：所有方块颜色都取自 palette（黑眼 K 也在调色板内），waveCounts 统计全部 specs → 弹药守恒不变。
     */
    buildWave(shape, target, p, r) {
        var _a;
        const raw = (0, Shapes_1.generateShape)(shape, target);
        const palette = paletteFor(shape, p.colors);
        const mainColor = (_a = (0, Shapes_1.bodyColor)(shape, palette)) !== null && _a !== void 0 ? _a : palette[0];
        // 五官特征块：固定识别色（眼/鼻/鳍/喙/腹/耳/花瓣等），永远留在表面、不参与内核打乱。
        const featureIdx = new Set();
        raw.forEach((v, i) => { if (!!(0, Shapes_1.partColor)(v.part, palette, shape) || v.part.indexOf('eye') === 0)
            featureIdx.add(i); });
        // 几何剥离求真正内外：六邻域任一方向空 = 表面块。只剥最外一层做外壳（部位同色），
        // 被完全包围的才是内核（打乱）。旧版按"距质心"切分会把头/身正面的可见块误判成内核，
        // 导致乱色漏到表面（用户反馈"表面颜色乱"）——剥离法保证表面干净、只打穿后露乱色。
        const coverSet = this.outerShell(raw);
        // 第一遍：确定所有「表面块」（五官 + 外壳）的颜色，收集可见色集合。
        // 关键修复（弹尽方块剩）：内核随机色若用了表面完全没有的颜色（如母鸡关的 P/B/C），
        // 这些色块被外壳 100% 包裹，任何视角都打不到；弹药却按守恒含这些色的球，
        // 玩家只能点每列顶球（无选色权），顶球是被埋色时装进炮位就永久卡死。
        // 解法：内核色只能从「表面已经可见的颜色」里选，保证每色弹药都有可见目标。
        const surfaceColorOf = (i) => {
            const v = raw[i];
            const fixed = (0, Shapes_1.partColor)(v.part, palette, shape);
            if (fixed)
                return fixed;
            if (featureIdx.has(i))
                return (0, Shapes_1.surfacePartColor)(shape, v.part, palette, mainColor);
            if (coverSet.has(i))
                return (0, Shapes_1.surfacePartColor)(shape, v.part, palette, mainColor);
            return null; // 内核
        };
        const visibleColors = new Set();
        for (let i = 0; i < raw.length; i++) {
            const c = surfaceColorOf(i);
            if (c)
                visibleColors.add(c);
        }
        // 随机关补色：熊猫/蝴蝶等造型表面天然只有 2-3 色，600 关会显得单调。
        // 从外壳普通块里均匀挑少量重涂为缺失色（不动五官与白腹），保证每色都有可见目标。
        // 教学关（前 5 关）不补色，保持原有手感。
        const overrideColor = new Map();
        const wantedColors = Math.min(p.colors, palette.length);
        if (!p.tutorial && visibleColors.size < wantedColors) {
            const missing = palette.filter(c => !visibleColors.has(c));
            const candidates = [];
            for (let i = 0; i < raw.length; i++) {
                if (featureIdx.has(i) || !coverSet.has(i))
                    continue;
                const part = raw[i].part;
                if (part === 'eyeWhite' || part === 'belly')
                    continue;
                candidates.push(i);
            }
            // v4.0：高关要真实出现 8 色，补色数由目标色数决定（旧写死 3 导致名义 8 实际 6）
            const need = Math.min(missing.length, wantedColors - visibleColors.size);
            const quota = Math.max(3, Math.floor(candidates.length * 0.05));
            const stride = Math.max(1, Math.floor(candidates.length / Math.max(1, quota)));
            for (let k = 0; k < need && candidates.length >= 4; k++) {
                const c = missing[k];
                for (let q = 0; q < quota; q++) {
                    const idx = candidates[(k * 7 + q * stride) % candidates.length];
                    overrideColor.set(idx, c);
                }
                visibleColors.add(c);
            }
        }
        // 只使用真实存在于外壳/五官的颜色；不能强行 add K/W —— 若造型无对应部位，
        // 强行加入会让内核生成该色块但表面没有可见块，反而制造"打不到的色"。
        const corePalette = Array.from(visibleColors);
        const specs = raw.map((v, i) => {
            var _a;
            const fixed = (0, Shapes_1.partColor)(v.part, palette, shape);
            const isFeature = featureIdx.has(i);
            const isCore = !isFeature && !coverSet.has(i);
            // 三类上色：五官固定色 → 外壳按部位同色 → 内核从「可见色集合」随机打乱
            const color = (_a = overrideColor.get(i)) !== null && _a !== void 0 ? _a : (fixed !== null && fixed !== void 0 ? fixed : (isCore ? pick(r, corePalette) : (0, Shapes_1.surfacePartColor)(shape, v.part, palette, mainColor)));
            const isEye = v.part.indexOf('eye') === 0;
            return Object.assign({ x: v.x, y: v.y, z: v.z, color, core: isCore }, (isEye ? { feature: 'eye', eyeId: v.part } : {}));
        });
        // 兜底：保证可见色集合里每种色都至少出现；内核随机漏色补到内核块上（守恒安全）
        this.ensurePaletteColors(specs, corePalette, r);
        return specs;
    }
    /**
     * 几何外壳 = 六邻域未被完全包围的方块（剥一层）。用占用集合作 O(n) 判定，
     * 不依赖质心 → 头/身正面的可见块一定算外壳，乱色不会漏到表面。
     */
    outerShell(raw) {
        const occ = new Set();
        for (const v of raw)
            occ.add(voxelKey3(v.x, v.y, v.z));
        const shell = new Set();
        const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
        for (let i = 0; i < raw.length; i++) {
            const v = raw[i];
            for (const d of dirs) {
                if (!occ.has(voxelKey3(v.x + d[0], v.y + d[1], v.z + d[2]))) {
                    shell.add(i);
                    break;
                }
            }
        }
        return shell;
    }
    /** 兜底：保证调色板每种色都至少出现一次；只在内核块上重涂，不破坏外壳部位配色 */
    ensurePaletteColors(specs, palette, r) {
        var _a, _b, _c;
        const counts = new Map();
        palette.forEach(c => counts.set(c, 0));
        for (const v of specs)
            counts.set(v.color, ((_a = counts.get(v.color)) !== null && _a !== void 0 ? _a : 0) + 1);
        const inner = specs.filter(v => v.core);
        for (const c of palette) {
            if (((_b = counts.get(c)) !== null && _b !== void 0 ? _b : 0) > 0)
                continue;
            // 从内核里挑一个"出现次数最多"的色块改成缺失色，避免重复覆盖同一种色
            let donor = null, donorN = 1;
            for (const v of inner) {
                const n = (_c = counts.get(v.color)) !== null && _c !== void 0 ? _c : 0;
                if (n > donorN) {
                    donorN = n;
                    donor = v;
                }
            }
            if (!donor)
                break;
            counts.set(donor.color, donorN - 1);
            donor.color = c;
            counts.set(c, 1);
        }
    }
}
LevelGenerator = LevelGenerator;
/**
 * 按参考视频难度曲线：确定性单调爬坡 + 小幅抖动，不再在宽区间随机跳变。
 * 旧版 ri(r,a,b) 让第13关和第56关都随机到单发100、色数忽高忽低，压力分剧烈波动。
 * 现在每个参数都由进度 t(0→1) 驱动一个明确的目标值，只叠加 ±1 的轻微抖动：
 *   早期(6-15)  ≈ 关卡5锚点(4色/1波/少机制) → 中期(16-40) 逐步引入波次/气泡/连接
 *   → 后期(41-60) 封顶在视频上限(6色/3波/单发≤60)，全程平滑无断层。
 */
/**
 * 机制主题：在难度档位内改变每关的玩法重心，让 60 关后不再是同一套参数反复。
 * - 早期只放简单机制（三合一/惊喜蛋），中期加连接弹/气泡锁，后期全开放含多波。
 * - 主题只调各机制的「此消彼长」，不改方块总量与弹药拆分 → 守恒、颜色可见性、可通关性安全。
 * - 由关卡号派生 RNG，确定性：同一关每次进入主题一致（存档/重试/排行榜公平）。
 */
LevelGenerator.THEMES_EARLY = ['balanced', 'merge', 'surprise'];
LevelGenerator.THEMES_MID = ['balanced', 'merge', 'surprise', 'link', 'bubble'];
LevelGenerator.THEMES_LATE = ['balanced', 'merge', 'surprise', 'link', 'bubble', 'waves'];
function emptyCounts() {
    const o = {};
    for (const c of Constants_1.COLOR_KEYS)
        o[c] = 0;
    return o;
}
/**
 * v3.0 按拆分风格把该色方块数 M_c 拆成若干球，Σshots == total（严格守恒）。
 * 风格决定每球发数分布（规格书 4.2 主轴② + 冻结文档 §4.1）：
 *   big    → 40~80 发/颗，球少、队列短、教学期手感
 *   even   → 20~40 发/颗，中等
 *   small  → 8~20 发/颗，混 1/3/9 惊喜蛋，球多、队列长、上移感强
 * 硬约束：每球 >=1、单球 <=80、总和严格不变；rng 只做轻微抖动，顺序仍确定可规划。
 */
function splitShotsByStyle(total, style, r) {
    if (total <= 0)
        return [];
    const lo = style === 'big' ? 40 : (style === 'small' ? 8 : 20);
    const hi = style === 'big' ? 80 : (style === 'small' ? 20 : 40);
    // 基准球数：让平均发数落在档位区间中部，再按 total 夹紧
    const target = (lo + hi) / 2;
    let n = Math.max(1, Math.round(total / target));
    n = Math.max(1, Math.min(n, Math.max(1, Math.ceil(total / lo)))); // 每颗不超过 hi
    n = Math.min(n, total); // 每颗至少 1
    const base = Math.floor(total / n);
    const rem = total % n;
    const out = [];
    for (let i = 0; i < n; i++)
        out.push(base + (i < rem ? 1 : 0));
    // 档内轻微抖动：同色球大小可悬殊（用户 19:31 口径），但守恒零误差
    if (style === 'big' && n > 1) {
        // 一颗大球 + 小球（如 55+5），从末位往首位挪
        let need = Math.min(80, base * 2) - out[0];
        for (let i = n - 1; i >= 1 && need > 0; i--) {
            const take = Math.min(need, out[i] - 1);
            if (take <= 0)
                continue;
            out[i] -= take;
            need -= take;
        }
        out[0] += Math.min(80, base * 2) - out[0] - need;
    }
    else if (style === 'small' && n > 2) {
        // 惊喜蛋：少量 1/3/9 小球，差额摊给其他球
        const eggs = Math.min(3, Math.floor(n / 6));
        for (let k = 0; k < eggs; k++) {
            const idx = n - 1 - k;
            const val = [1, 3, 9][k % 3];
            if (out[idx] <= val)
                continue;
            let need = out[idx] - val;
            for (let i = 0; i < idx && need > 0; i++) {
                const cap = 80 - out[i];
                const take = Math.min(need, cap);
                if (take <= 0)
                    continue;
                out[i] += take;
                need -= take;
            }
            if (need === 0)
                out[idx] = val;
        }
    }
    // 兜底：>80 的球拆给最小球（防抖动溢出），总和守恒
    let guard = 0;
    while (guard++ < 500) {
        let hi = 0, lo = 0;
        for (let i = 1; i < out.length; i++) {
            if (out[i] > out[hi])
                hi = i;
            if (out[i] < out[lo])
                lo = i;
        }
        if (out[hi] <= 80 || hi === lo || out.length < 2)
            break;
        const move = Math.min(out[hi] - 80, 80 - out[lo]);
        out[hi] -= move;
        out[lo] += move;
    }
    return out.filter(s => s > 0);
}
n("LevelGenerator",LevelGenerator);}}}));System.register("chunks:///_virtual/main",["./AmmoQueue.ts","./ArtAssets.ts","./Backdrop.ts","./HomeBackdrop.ts","./AudioManager.ts","./BoostManager.ts","./ShootingSystem.ts","./Constants.ts","./GameController3D.ts","./GameState.ts","./L10n.ts","./PlayerProfile.ts","./LevelGenerator.ts","./Shapes.ts","./PlatformBridge.ts","./consentGate.ts","./ttAdapter.ts","./GameHUD.ts","./Screens.ts","./UIKit.ts","./HomeFigure.ts","./Visibility.ts","./VoxelFigure.ts","./VoxelRenderer.ts"],(function(){return{setters:[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],execute:function(){}}}));

System.register("chunks:///_virtual/PlatformBridge.ts",["cc","./ttAdapter.ts","./consentGate.ts"],(function(t){var n,o,e;return{setters:[function(t){n=t.cclegacy},function(t){o=t.ttAdapter},function(t){e=t.ConsentGate}],execute:function(){n._RF.push({},"c2b6eoZAnhS2S8kuPrs6f7q","PlatformBridge",void 0),t("PlatformBridge",function(){function t(){}return t.bootstrap=function(){t._inited||(t._inited=!0,e.bootstrap(),o.silentLogin((function(t,n){!t&&n&&o.log("PixelBlast silent login ok")})),o.setupCopyUrl(),console.log("[PlatformBridge] booted on "+o.platformName))},t.reviveWithAd=function(t,n){o.showRewardVideoAd((function(e){null===e?(o.log("revive reward granted"),t()):n&&n()}))},t.addShortcut=function(t){o.addShortcut(t)},t.openSidebarEntrance=function(t){o.startEntranceMission(t)},t.onShow=function(t){o.onShow(t)},t.claimShortcutReward=function(t){o.getShortcutMissionReward(t)},t.claimEntranceReward=function(t){o.getEntranceMissionReward(t)},t.share=function(){o.share()},t}())._inited=!1,n._RF.pop()}}}));

System.register("chunks:///_virtual/PlayerProfile.ts",["./rollupPluginModLoBabelHelpers.js","cc","./L10n.ts"],(function(a){var t,e,s,i;return{setters:[function(a){t=a.extends},function(a){e=a.cclegacy,s=a.sys},function(a){i=a.T}],execute:function(){e._RF.push({},"1eee4aNlY5PJIPIcHBBGetj","PlayerProfile",void 0);var r="pixelblast_profile_v1",n=a("DAILY_TASK_DEFS",[{id:"blocks",label:i.taskLabels[0],target:300,reward:50},{id:"levels",label:i.taskLabels[1],target:1,reward:40},{id:"combo",label:i.taskLabels[2],target:8,reward:40}]),l=[50,60,80,100,120,150,200];function d(){var a=new Date,t=(""+(a.getMonth()+1)).padStart(2,"0"),e=(""+a.getDate()).padStart(2,"0");return a.getFullYear()+"-"+t+"-"+e}function o(a,t){if(!a)return 999;var e=Date.parse(a+"T00:00:00"),s=Date.parse(t+"T00:00:00");return isNaN(e)||isNaN(s)?999:Math.round((s-e)/864e5)}function c(){return{day:d(),progress:{},claimed:{}}}function h(){return{unlockedLevel:1,coins:0,totalBlocks:0,bestCombo:0,totalLevelsCleared:0,collectedShapes:[],lastPlayDay:d(),freeRevives:0,signIn:{lastDay:"",streak:0,totalDays:0},daily:c()}}a("PlayerProfile",function(){function a(){this.data=void 0,this.data=this.load(),this.rollDaily()}var e=a.prototype;return e.load=function(){try{var a=s.localStorage.getItem(r);if(!a)return h();var e=JSON.parse(a),i=h();return t({},i,e,{signIn:t({},i.signIn,e.signIn||{}),daily:t({},i.daily,e.daily||{}),collectedShapes:Array.isArray(e.collectedShapes)?e.collectedShapes:[]})}catch(a){return h()}},e.save=function(){try{s.localStorage.setItem(r,JSON.stringify(this.data))}catch(a){}},e.rollDaily=function(){this.data.daily.day!==d()&&(this.data.daily=c())},e.markPlay=function(){this.data.lastPlayDay=d(),this.save()},e.checkReturnGift=function(){var a=o(this.data.lastPlayDay,d());if(a<2)return null;var t=Math.min(a,7),e=30*t;return this.data.coins+=e,this.data.lastPlayDay=d(),this.save(),{days:t,coins:e}},e.signedToday=function(){return this.data.signIn.lastDay===d()},e.nextSignInReward=function(){var a=this.signedToday()?this.data.signIn.streak:this.data.signIn.streak+1;return l[Math.min(a,7)-1]},e.signIn=function(a){if(this.signedToday())return null;var t=1===o(this.data.signIn.lastDay,d())?Math.min(7,this.data.signIn.streak+1):1;this.data.signIn={lastDay:d(),streak:t,totalDays:this.data.signIn.totalDays+1};var e=l[t-1]*(a?2:1);this.data.coins+=e;var s=7===t;return s&&(this.data.freeRevives+=a?2:1),this.save(),{coins:e,streak:t,coupon:s}},e.addProgress=function(a,t){var e;this.rollDaily();var s=n.find((function(t){return t.id===a}));if(!s)return null;var i=null!=(e=this.data.daily.progress[a])?e:0,r=Math.min(s.target,i+t);return this.data.daily.progress[a]=r,this.save(),r>=s.target&&!this.data.daily.claimed[a]?s:null},e.taskState=function(){var a=this;return this.rollDaily(),n.map((function(t){var e;return{def:t,progress:null!=(e=a.data.daily.progress[t.id])?e:0,claimed:!!a.data.daily.claimed[t.id]}}))},e.claimTask=function(a,t){var e;this.rollDaily();var s=n.find((function(t){return t.id===a}));if(!s||this.data.daily.claimed[a])return null;if((null!=(e=this.data.daily.progress[a])?e:0)<s.target)return null;this.data.daily.claimed[a]=!0;var i=s.reward*(t?2:1);return this.data.coins+=i,this.save(),i},e.claimAllReadyTasks=function(a){this.rollDaily();for(var t=0,e=0,s=n;e<s.length;e++){var i,r=s[e];this.data.daily.claimed[r.id]||((null!=(i=this.data.daily.progress[r.id])?i:0)<r.target||(this.data.daily.claimed[r.id]=!0,t+=r.reward*(a?2:1)))}return t>0&&(this.data.coins+=t,this.save()),t},e.onLevelCleared=function(a,t,e,s){this.data.unlockedLevel=Math.max(this.data.unlockedLevel,a+1),this.data.bestCombo=Math.max(this.data.bestCombo,e),this.data.totalBlocks+=s,this.addProgress("blocks",s),this.data.totalLevelsCleared+=1,this.data.collectedShapes.includes(t)||this.data.collectedShapes.push(t);var i=50;return i+=this.data.totalLevelsCleared%5==0?100:0,this.data.coins+=i,this.addProgress("levels",1),this.save(),i},e.addBlocks=function(a){this.data.totalBlocks+=a;this.addProgress("blocks",a);this.save()},e.reportCombo=function(a){this.data.bestCombo=Math.max(this.data.bestCombo,a),this.addProgress("combo",a),this.save()},e.buyRevive=function(){return!(this.data.coins<100)&&(this.data.coins-=100,this.data.freeRevives+=1,this.save(),!0)},e.useRevive=function(){return!(this.data.freeRevives<=0)&&(this.data.freeRevives-=1,this.save(),!0)},a}());e._RF.pop()}}}));

System.register("chunks:///_virtual/Screens.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts","./Constants.ts","./L10n.ts","./UIKit.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"ArtAssets":2,"Constants":3,"L10n":4,"UIKit":5};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;},function(m){__mods[3]=m;},function(m){__mods[4]=m;},function(m){__mods[5]=m;}],execute:function(){

/** 首页 / 失败复活 / 胜利结算 / 排行榜 / 设置（规格书 4.4 流程） */
const cc_1 = __req("cc");
const ArtAssets_1 = __req("../art/ArtAssets");
const Constants_1 = __req("../core/Constants");
const L10n_1 = __req("../core/L10n");
const UIKit_1 = __req("./UIKit");
/** 在 Graphics 上画一个实心小圆点（平台分享图标用） */
function fillCircleDot(g, x, y, r) {
    g.circle(x, y, r);
    g.fill();
}
class Screens {
    /** 登记一个要套即梦皮肤的面板：贴图就绪后在其底层加 Sprite，并清掉手绘底板 */
    addSkin(node, name, handDrawn) {
        this.skins.push({ node, name, handDrawn });
    }
    addIcon(parent, name, size, x = 0, y = 0, handDrawn) {
        const n = (0, UIKit_1.makeNode)(parent, 'Icon_' + name, x, y, size, size);
        const s = n.addComponent(cc_1.Sprite);
        s.type = cc_1.Sprite.Type.SIMPLE;
        s.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
        s.color = new cc_1.Color(255, 255, 255, 0);
        this.artIcons.push({ sprite: s, name, handDrawn });
        return s;
    }
    /** AI 图标贴图就绪后切换：套 frame + 恢复不透明 + 清手绘兜底 */
    applyArt() {
        for (const { sprite, name, handDrawn } of this.artIcons) {
            const sf = ArtAssets_1.ArtAssets.frame(name);
            if (!sf)
                continue;
            sprite.spriteFrame = sf;
            sprite.color = new cc_1.Color(255, 255, 255, 255);
            if (handDrawn)
                (0, UIKit_1.graphicsOf)(handDrawn).clear();
        }
        // v7.2 即梦弹窗皮肤：贴图就绪后铺到面板最底层，清掉代码手绘底板
        for (const { node, name, handDrawn } of this.skins) {
            const sf = ArtAssets_1.ArtAssets.frame(name);
            if (!sf)
                continue;
            const size = node.getComponent(cc_1.UITransform);
            if (!size)
                continue;
            const skinNode = (0, UIKit_1.makeNode)(node, 'Skin_' + name, 0, 0, size.contentSize.width, size.contentSize.height);
            const sp = skinNode.addComponent(cc_1.Sprite);
            sp.type = cc_1.Sprite.Type.SIMPLE;
            sp.sizeMode = cc_1.Sprite.SizeMode.CUSTOM;
            sp.spriteFrame = sf;
            skinNode.setSiblingIndex(0); // 移到最底，文字/按钮浮在皮肤上
            if (handDrawn)
                (0, UIKit_1.graphicsOf)(handDrawn).clear();
        }
    }
    constructor(parent) {
        this.isSoundOn = true;
        this.modalKind = null;
        this.rewardTab = 'signin';
        this.toastTimer = 0;
        /** AI 图标：{sprite, name, handDrawn?}，applyArt 统一套 frame */
        this.artIcons = [];
        /** v7.2 即梦弹窗皮肤：{节点, 贴图名, 手绘底板}；applyArt 贴图就绪后铺皮肤、清手绘 */
        this.skins = [];
        this.rankText = '';
        /** 渲染奖励中心当前页签。数据由 controller 通过 setRewardData 注入 */
        this.rewardData = { signedToday: false, streak: 0, nextReward: 50, tasks: [], shapes: [], totalShapes: 10, coins: 0, revives: 0 };
        this.root = (0, UIKit_1.makeNode)(parent, 'Screens', -Constants_1.DESIGN.WIDTH / 2, -Constants_1.DESIGN.HEIGHT / 2, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        // 首页：3D 大黄鸡由世界层 HomeFigure 渲染，UI 层只放悬浮标题与按钮，让蓝天草地透出来
        this.home = (0, UIKit_1.makeNode)(this.root, 'Home', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        // 顶部标题（悬浮在天空上，白色描边保证亮背景可读）
        // 下移 38px 避开 TikTok 胶囊/状态栏安全区，避免文字贴顶出屏
        (0, UIKit_1.makeLabel)(this.home, 'Title', L10n_1.T.gameTitle, 52, (0, UIKit_1.col)('#FFFFFF'), 216, 820, 380, 84, (0, UIKit_1.col)('#3A7BD5'), 8);
        (0, UIKit_1.makeLabel)(this.home, 'Sub', L10n_1.T.gameSub, 19, (0, UIKit_1.col)('#FFFFFF'), 216, 768, 340, 40, (0, UIKit_1.col)('#3A7BD5'), 5);
        // 开始游戏大按钮（视频同款蓝色胶囊）+ 关卡胶囊
        // 三个按钮纵向各留 14px 间距，避免视觉与点击热区重叠（原 Start[259,341] 与 LevelCap[232,272] 重叠 13px）
        (0, UIKit_1.makeButton)(this.home, 'Start', L10n_1.T.start, 216, 300, 268, 82, () => { var _a; return (_a = this.onStart) === null || _a === void 0 ? void 0 : _a.call(this); }, '#3A9BFF');
        const lvCap = (0, UIKit_1.makeNode)(this.home, 'LevelCap', 216, 225, 200, 40);
        (0, UIKit_1.fillRoundRect)(lvCap, 200, 40, 20, (0, UIKit_1.col)('#FFFFFF', 230), (0, UIKit_1.col)('#BFE0FF', 200));
        const lvCapTxt = (0, UIKit_1.makeLabel)(lvCap, 'LvCapTxt', L10n_1.T.level(1), 16, (0, UIKit_1.col)('#2E6FC4'), 0, 0, 180, 32);
        void lvCapTxt; // 关卡文字由 refreshProfile 更新
        // 金币胶囊（留存经济展示）：让玩家看到自己的积累，形成"赚金币"动机
        const coinCap = (0, UIKit_1.makeNode)(this.home, 'CoinCap', 216, 171, 200, 40);
        (0, UIKit_1.fillRoundRect)(coinCap, 200, 40, 20, (0, UIKit_1.col)('#FFF3D6', 240), (0, UIKit_1.col)('#FFD98A', 220));
        // v7.2 即梦金币图标：胶囊左侧
        this.addIcon(coinCap, 'icon_coin', 30, -72, 0);
        this.coinLabel = (0, UIKit_1.makeLabel)(coinCap, 'CoinTxt', L10n_1.T.coinsSpaced(0), 16, (0, UIKit_1.col)('#C98A16'), 22, 0, 150, 32);
        // 右侧竖排入口：奖励中心 / 排行榜 / 图鉴。图标无彩色底板，直接贴在场景上
        // 文字用白色 + 深蓝描边，保证在蓝天/草地上都清晰
        this.makeEntry(this.home, 'Reward', 'icon_frog', L10n_1.T.dailyReward, 366, 620, () => { var _a; return (_a = this.onReward) === null || _a === void 0 ? void 0 : _a.call(this); });
        this.makeEntry(this.home, 'Rank', 'icon_octopus', L10n_1.T.ranking, 366, 556, () => { var _a; return (_a = this.onRank) === null || _a === void 0 ? void 0 : _a.call(this); });
        this.makeEntry(this.home, 'Catalog', 'icon_cat', L10n_1.T.catalog, 366, 492, () => this.openReward('catalog'));
        // 左侧设置齿轮：AI 果冻齿轮图标，绑定设置面板
        const gear = (0, UIKit_1.makeNode)(this.home, 'HomeGear', 44, 824, 56, 56);
        (0, UIKit_1.drawGear)(gear, 20, (0, UIKit_1.col)('#FFFFFF', 235));
        this.addIcon(gear, 'icon_gear', 50, 0, 0, gear);
        gear.on(cc_1.Node.EventType.TOUCH_END, () => { var _a; return (_a = this.onSettings) === null || _a === void 0 ? void 0 : _a.call(this); }, gear);
        // TikTok 首页三入口（官方：加桌面+侧边栏必接，分享为增长能力）
        // 底部横排，位于金币胶囊(y=171)下方。用统一几何图标，与右侧 AI 动物头像区分。
        this.makePlatformEntry(this.home, 'Share', 0, L10n_1.T.share, 70, () => { var _a; return (_a = this.onShare) === null || _a === void 0 ? void 0 : _a.call(this); });
        this.makePlatformEntry(this.home, 'Sidebar', 1, L10n_1.T.sidebar, 216, () => { var _a; return (_a = this.onSidebar) === null || _a === void 0 ? void 0 : _a.call(this); });
        this.makePlatformEntry(this.home, 'AddDesktop', 2, L10n_1.T.addDesktop, 362, () => { var _a; return (_a = this.onAddDesktop) === null || _a === void 0 ? void 0 : _a.call(this); });
        // 首页 Toast：平台入口点击后立即反馈（放大到 360×72、字号 19，保证录屏可见）
        const toastBg = (0, UIKit_1.makeNode)(this.home, 'HomePlatformToast', 216, 268, 360, 72);
        (0, UIKit_1.fillRoundRect)(toastBg, 360, 72, 18, (0, UIKit_1.col)('#2A2F42', 240), (0, UIKit_1.col)('#FFE9A8', 220));
        this.toastLabel = (0, UIKit_1.makeLabel)(toastBg, 'HomePlatformToastTxt', '', 19, (0, UIKit_1.col)('#FFE9A8'), 0, 0, 340, 56, (0, UIKit_1.col)('#2A2F42'), 2);
        toastBg.active = false;
        this.toastBg = toastBg;
        // 失败：视频复活（轻惩罚）
        this.failed = (0, UIKit_1.makeNode)(this.root, 'Failed', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        const fp = (0, UIKit_1.makeNode)(this.failed, 'FailPanel', 216, 500, 380, 400);
        (0, UIKit_1.fillRoundRect)(fp, 380, 400, 26, (0, UIKit_1.col)('#FFF3F5', 250), (0, UIKit_1.col)('#FFB3C7', 200));
        this.addSkin(fp, 'panel_fail', fp);
        (0, UIKit_1.makeLabel)(fp, 'FailTitle', L10n_1.T.failTitle, 30, (0, UIKit_1.col)('#FF6F9C'), 0, 116, 340, 50, (0, UIKit_1.col)('#FFFFFF'), 4);
        this.failLabel = (0, UIKit_1.makeLabel)(fp, 'FailInfo', '', 17, (0, UIKit_1.col)('#9B7286'), 0, 60, 330, 40);
        (0, UIKit_1.makeButton)(fp, 'Revive', L10n_1.T.revive, 0, -10, 240, 56, () => { var _a; return (_a = this.onRevive) === null || _a === void 0 ? void 0 : _a.call(this); }, '#4FD98C');
        (0, UIKit_1.makeButton)(fp, 'Restart', L10n_1.T.restart, 0, -86, 200, 48, () => { var _a; return (_a = this.onRestart) === null || _a === void 0 ? void 0 : _a.call(this); }, '#6E8AD0');
        // 胜利结算
        this.won = (0, UIKit_1.makeNode)(this.root, 'Won', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        const wp = (0, UIKit_1.makeNode)(this.won, 'WinPanel', 216, 500, 380, 420);
        (0, UIKit_1.fillRoundRect)(wp, 380, 420, 26, (0, UIKit_1.col)('#F0FCF6', 250), (0, UIKit_1.col)('#8CE8C4', 200));
        this.addSkin(wp, 'panel_win', wp);
        (0, UIKit_1.makeLabel)(wp, 'WinTitle', L10n_1.T.winTitle, 38, (0, UIKit_1.col)('#27B98A'), 0, 132, 340, 60, (0, UIKit_1.col)('#FFFFFF'), 4);
        this.wonLabel = (0, UIKit_1.makeLabel)(wp, 'WinInfo', '', 16, (0, UIKit_1.col)('#5E8A7B'), 0, 78, 344, 72);
        // 结算文字（最高コンボ/コイン/マイルストーン報酬）最长可达 35 字符，NONE 不换行会撑出面板边缘。
        // 改为按框宽自动换行并撑高，两行显示在标题与按钮之间。
        this.wonLabel.lineHeight = 24;
        this.wonLabel.overflow = cc_1.Label.Overflow.RESIZE_HEIGHT;
        (0, UIKit_1.makeButton)(wp, 'Next', L10n_1.T.nextLevel, 0, -6, 240, 58, () => { var _a; return (_a = this.onNext) === null || _a === void 0 ? void 0 : _a.call(this); }, '#4DA8FF');
        (0, UIKit_1.makeButton)(wp, 'Replay', L10n_1.T.replay, 0, -86, 200, 48, () => { var _a; return (_a = this.onRestart) === null || _a === void 0 ? void 0 : _a.call(this); }, '#B57BFF');
        // 排行榜 / 设置弹窗：半透明遮罩 + 卡片，点遮罩/关闭按钮收起
        this.modal = (0, UIKit_1.makeNode)(this.root, 'Modal', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        const shade = (0, UIKit_1.makeNode)(this.modal, 'Shade', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        (0, UIKit_1.fillRoundRect)(shade, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT, 0, (0, UIKit_1.col)('#1B2340', 190));
        shade.on(cc_1.Node.EventType.TOUCH_END, () => this.hideModal(), shade);
        const card = (0, UIKit_1.makeNode)(this.modal, 'Card', 216, 500, 380, 470);
        (0, UIKit_1.fillRoundRect)(card, 380, 470, 28, (0, UIKit_1.col)('#FFFDF7', 252), (0, UIKit_1.col)('#FFD98A', 210));
        this.addSkin(card, 'panel_card', card);
        this.modalTitle = (0, UIKit_1.makeLabel)(card, 'ModalTitle', L10n_1.T.ranking, 30, (0, UIKit_1.col)('#FF8A3C'), 0, 182, 340, 52, (0, UIKit_1.col)('#FFFFFF'), 4);
        this.modalBody = (0, UIKit_1.makeLabel)(card, 'ModalBody', '', 18, (0, UIKit_1.col)('#5A5470'), 0, 20, 330, 250);
        this.modalBody.lineHeight = 34;
        this.soundBtnLabel = (0, UIKit_1.makeLabel)(card, 'SoundLbl', L10n_1.T.soundOn, 17, (0, UIKit_1.col)('#3A7BD5'), 0, -150, 240, 40, (0, UIKit_1.col)('#FFFFFF'), 2);
        const soundBtn = (0, UIKit_1.makeNode)(card, 'SoundBtn', 0, -150, 240, 44);
        soundBtn.on(cc_1.Node.EventType.TOUCH_END, () => {
            var _a;
            this.isSoundOn = !this.isSoundOn;
            this.soundBtnLabel.string = this.isSoundOn ? L10n_1.T.soundOn : L10n_1.T.soundOff;
            (_a = this.onToggleSound) === null || _a === void 0 ? void 0 : _a.call(this);
        }, soundBtn);
        const closeBtn = (0, UIKit_1.makeButton)(card, 'Close', L10n_1.T.close, 0, -204, 180, 46, () => this.hideModal(), '#B57BFF');
        void closeBtn;
        this.modal.active = false;
        this.buildRewardPanel();
        this.buildReturnPanel();
        this.hideAll();
    }
    /** 奖励中心面板：三个页签（签到/任务/图鉴）+ 看广告翻倍/兑换按钮 */
    buildRewardPanel() {
        this.rewardPanel = (0, UIKit_1.makeNode)(this.root, 'RewardPanel', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        const shade = (0, UIKit_1.makeNode)(this.rewardPanel, 'RShade', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        (0, UIKit_1.fillRoundRect)(shade, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT, 0, (0, UIKit_1.col)('#1B2340', 200));
        shade.on(cc_1.Node.EventType.TOUCH_END, () => this.rewardPanel.active = false, shade);
        const card = (0, UIKit_1.makeNode)(this.rewardPanel, 'RCard', 216, 500, 400, 620);
        (0, UIKit_1.fillRoundRect)(card, 400, 620, 28, (0, UIKit_1.col)('#FFFDF7', 254), (0, UIKit_1.col)('#FFD98A', 220));
        this.addSkin(card, 'panel_card', card);
        (0, UIKit_1.makeLabel)(card, 'RTitle', L10n_1.T.dailyReward, 30, (0, UIKit_1.col)('#FF8A3C'), 0, 272, 360, 52, (0, UIKit_1.col)('#FFFFFF'), 4);
        // 三个页签按钮
        this.rewardTabBar = (0, UIKit_1.makeNode)(card, 'TabBar', 0, 220, 360, 46);
        const tabs = [
            { key: 'signin', text: L10n_1.T.rewardSignin, x: -120 },
            { key: 'tasks', text: L10n_1.T.rewardTasks, x: 0 },
            { key: 'catalog', text: L10n_1.T.catalog, x: 120 },
        ];
        for (const t of tabs) {
            const b = (0, UIKit_1.makeButton)(this.rewardTabBar, 'Tab_' + t.key, t.text, t.x, 0, 108, 44, () => {
                this.rewardTab = t.key;
                this.refreshReward();
            }, '#FFB14A');
            void b;
        }
        this.rewardBody = (0, UIKit_1.makeLabel)(card, 'RBody', '', 17, (0, UIKit_1.col)('#5A5470'), 0, 10, 366, 300);
        this.rewardBody.lineHeight = 30;
        // 签到主按钮（普通领 / 看广告翻倍），签到页显示
        this.signinBtn = (0, UIKit_1.makeButton)(card, 'SignInBtn', L10n_1.T.rewardSigninBtn, 0, -156, 300, 54, () => {
            var _a, _b;
            if (this.rewardTab === 'signin')
                (_a = this.onSignIn) === null || _a === void 0 ? void 0 : _a.call(this, false);
            else
                (_b = this.onClaimAll) === null || _b === void 0 ? void 0 : _b.call(this, false);
        }, '#4FD98C');
        // makeButton 层级：按钮节点 → 'SignInBtnText' 节点 → 'SignInBtnLabel' 节点(挂 Label)
        this.signinBtnLabel = this.signinBtn.getChildByName('SignInBtnText')
            .getChildByName('SignInBtnLabel').getComponent(cc_1.Label);
        this.doubleBtn = (0, UIKit_1.makeButton)(card, 'SignInDouble', L10n_1.T.rewardDouble, 0, -214, 300, 48, () => {
            var _a, _b;
            if (this.rewardTab === 'signin')
                (_a = this.onSignIn) === null || _a === void 0 ? void 0 : _a.call(this, true);
            else
                (_b = this.onClaimAll) === null || _b === void 0 ? void 0 : _b.call(this, true);
        }, '#FFB14A');
        const buy = (0, UIKit_1.makeButton)(card, 'BuyRevive', L10n_1.T.rewardBuyRevive, 0, -268, 300, 44, () => { var _a; return (_a = this.onBuyRevive) === null || _a === void 0 ? void 0 : _a.call(this); }, '#B57BFF');
        void buy;
        (0, UIKit_1.makeButton)(card, 'RClose', L10n_1.T.close, 0, -316, 160, 40, () => this.rewardPanel.active = false, '#9AA6C8');
        this.rewardPanel.active = false;
    }
    /** 回归礼包弹窗（离开>=2天回来弹出） */
    buildReturnPanel() {
        this.returnPanel = (0, UIKit_1.makeNode)(this.root, 'ReturnPanel', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        const shade = (0, UIKit_1.makeNode)(this.returnPanel, 'RetShade', 0, 0, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT);
        (0, UIKit_1.fillRoundRect)(shade, Constants_1.DESIGN.WIDTH, Constants_1.DESIGN.HEIGHT, 0, (0, UIKit_1.col)('#1B2340', 200));
        const card = (0, UIKit_1.makeNode)(this.returnPanel, 'RetCard', 216, 500, 380, 340);
        (0, UIKit_1.fillRoundRect)(card, 380, 340, 28, (0, UIKit_1.col)('#FFF6E8', 254), (0, UIKit_1.col)('#FFD98A', 220));
        this.addSkin(card, 'panel_card', card);
        (0, UIKit_1.makeLabel)(card, 'RetTitle', L10n_1.T.returnTitle, 32, (0, UIKit_1.col)('#FF8A3C'), 0, 116, 340, 56, (0, UIKit_1.col)('#FFFFFF'), 4);
        this.returnLabel = (0, UIKit_1.makeLabel)(card, 'RetInfo', '', 20, (0, UIKit_1.col)('#7A6A52'), 0, 40, 330, 90);
        (0, UIKit_1.makeButton)(card, 'RetOk', L10n_1.T.returnCollect, 0, -72, 240, 56, () => this.returnPanel.active = false, '#4FD98C');
        this.returnPanel.active = false;
    }
    /** 透明底入口：图标 + 白色描边文字，直接贴场景，无彩色胶囊背景 */
    makeEntry(parent, name, iconName, text, x, y, cb) {
        const n = (0, UIKit_1.makeNode)(parent, name, x, y, 128, 52);
        this.addIcon(n, iconName, 48, -38, 0);
        (0, UIKit_1.makeLabel)(n, name + 'Text', text, 17, (0, UIKit_1.col)('#FFFFFF'), 14, 0, 86, 30, (0, UIKit_1.col)('#2A5A8C'), 4);
        n.on(cc_1.Node.EventType.TOUCH_END, () => cb(), n);
    }
    /**
     * 平台入口专用图标（分享/侧边栏/加桌面）：统一深蓝圆底 + 白色几何符号，
     * 与右侧竖排的 AI 果冻动物头像明显区分，避免"上下图标一模一样"。
     * kind: 0=分享(箭头) 1=侧边栏回访(礼物盒，审核员认这个) 2=加桌面(手机+加号)
     * 放大到半径 27（原 21），满足审核"图标 ≥76×76、语义一眼可辨"。
     */
    drawPlatformIcon(n, kind) {
        const g = (0, UIKit_1.graphicsOf)(n);
        (0, UIKit_1.fillCircle)(n, 27, (0, UIKit_1.col)('#2E6FC4', 235), (0, UIKit_1.col)('#FFFFFF', 220), 2.5);
        g.fillColor = (0, UIKit_1.col)('#FFFFFF');
        g.lineWidth = 3;
        g.strokeColor = (0, UIKit_1.col)('#FFFFFF');
        if (kind === 0) { // 分享：三点 + 连线箭头（向右上）
            fillCircleDot(g, -12, 4, 4.2);
            fillCircleDot(g, 10, 13, 4.2);
            fillCircleDot(g, 10, -10, 4.2);
            g.moveTo(-8, 3);
            g.lineTo(8, 12);
            g.moveTo(-8, 5);
            g.lineTo(8, -9);
            g.stroke();
        }
        else if (kind === 1) {
            // 侧边栏回访：礼物盒（官方复盘审核员圈的就是礼物盒图标）
            // 盒盖 + 盒身 + 竖丝带 + 顶部蝴蝶结
            g.rect(-14, -2, 28, 7);
            g.fill(); // 盒盖
            g.rect(-12, -15, 24, 12);
            g.stroke(); // 盒身轮廓
            g.rect(-2.5, -15, 5, 20);
            g.fill(); // 竖丝带
            // 蝴蝶结：左右两个三角（显式 lineTo 回起点闭合；禁用 closePath——Cocos 3.8 Graphics 无此方法）
            g.moveTo(0, 5);
            g.lineTo(-16, 15);
            g.lineTo(-16, -3);
            g.lineTo(0, 5);
            g.fill();
            g.moveTo(0, 5);
            g.lineTo(16, 15);
            g.lineTo(16, -3);
            g.lineTo(0, 5);
            g.fill();
        }
        else { // 加桌面：圆角手机 + 右上加号
            g.rect(-12, -17, 20, 32);
            g.stroke();
            g.rect(-7, -14, 10, 2.5);
            g.fill();
            g.moveTo(12, 4);
            g.lineTo(12, 16);
            g.moveTo(6, 10);
            g.lineTo(18, 10);
            g.stroke();
        }
    }
    /** 底部平台入口：上图标 + 下文字，三个入口横向均匀分布，不重叠 */
    makePlatformEntry(parent, name, kind, text, x, cb) {
        const n = (0, UIKit_1.makeNode)(parent, name, x, 118, 120, 112);
        const ic = (0, UIKit_1.makeNode)(n, name + 'Icon', 0, 16, 76, 76);
        this.drawPlatformIcon(ic, kind);
        (0, UIKit_1.makeLabel)(n, name + 'Text', text, 16, (0, UIKit_1.col)('#FFFFFF'), 0, -36, 116, 34, (0, UIKit_1.col)('#2A5A8C'), 4);
        n.on(cc_1.Node.EventType.TOUCH_END, () => cb(), n);
    }
    /** 首页平台入口点击反馈；传 null 自动隐藏 */
    showHomeToast(text, seconds = 1.6) {
        if (!this.toastBg)
            return;
        this.toastLabel.string = text;
        this.toastBg.active = true;
        this.toastTimer = seconds;
    }
    tickHomeToast(dt) {
        if (this.toastTimer <= 0)
            return;
        this.toastTimer -= dt;
        if (this.toastTimer <= 0 && this.toastBg)
            this.toastBg.active = false;
    }
    showModal(kind) {
        this.modalKind = kind;
        this.modal.active = true;
        if (kind === 'rank') {
            this.modalTitle.string = L10n_1.T.rankTitle;
            this.modalBody.string = this.rankText || L10n_1.T.rankNoRecord;
        }
        else {
            this.modalTitle.string = L10n_1.T.settings;
            this.modalBody.string = L10n_1.T.settingsBody;
        }
    }
    hideModal() {
        this.modalKind = null;
        this.modal.active = false;
    }
    setRankText(s) { this.rankText = s; }
    showRank() { this.showModal('rank'); }
    showSettings() { this.showModal('settings'); }
    /** 首页金币/关卡徽标刷新（传入已格式化好的字符串，避免 UI 层依赖档案实现） */
    refreshProfile(coins, level, revives) {
        var _a, _b;
        this.coinLabel.string = L10n_1.T.coinsSpaced(coins);
        const lv = (_b = (_a = this.home.getChildByName('LevelCap')) === null || _a === void 0 ? void 0 : _a.getChildByName('LvCapTxt')) === null || _b === void 0 ? void 0 : _b.getComponent(cc_1.Label);
        if (lv)
            lv.string = L10n_1.T.level(level);
        void revives;
    }
    /** 打开奖励中心指定页签 */
    openReward(tab = 'signin') {
        this.rewardTab = tab;
        this.refreshReward();
        this.rewardPanel.active = true;
    }
    setRewardData(d) { this.rewardData = d; if (this.rewardPanel.active)
        this.refreshReward(); }
    refreshReward() {
        var _a;
        const d = this.rewardData;
        // 页签高亮：当前页签按钮字变深棕，其余白色（Label 在孙节点 nameText/nameLabel 上）
        for (const c of this.rewardTabBar.children) {
            const textNode = c.getChildByName(c.name + 'Text');
            const lab = (_a = textNode === null || textNode === void 0 ? void 0 : textNode.getChildByName(c.name + 'Label')) === null || _a === void 0 ? void 0 : _a.getComponent(cc_1.Label);
            if (lab)
                lab.color = c.name === 'Tab_' + this.rewardTab ? (0, UIKit_1.col)('#8A4A12') : (0, UIKit_1.col)('#FFFFFF');
        }
        // 签到/任务页显示领奖按钮，图鉴页隐藏
        const actionVisible = this.rewardTab !== 'catalog';
        this.signinBtn.active = actionVisible;
        this.doubleBtn.active = actionVisible;
        if (this.rewardTab === 'tasks') {
            const ready = d.tasks.filter(t => !t.claimed && t.progress >= t.def.target).length;
            this.signinBtnLabel.string = ready > 0 ? L10n_1.T.rewardClaimReady(ready) : L10n_1.T.rewardNoClaim;
        }
        else {
            this.signinBtnLabel.string = d.signedToday ? L10n_1.T.rewardSignedToday : L10n_1.T.rewardSigninGet(d.nextReward);
        }
        if (this.rewardTab === 'signin') {
            this.rewardBody.string = L10n_1.T.rewardSigninBody(d.streak, d.signedToday, d.nextReward, d.coins, d.revives);
        }
        else if (this.rewardTab === 'tasks') {
            let s = L10n_1.T.rewardTaskBodyHeader;
            for (const t of d.tasks) {
                const mark = t.claimed ? '✓' : (t.progress >= t.def.target ? '★' : '○');
                s += L10n_1.T.rewardTaskLine(mark, t.def.label, t.progress, t.def.target, t.def.reward);
            }
            this.rewardBody.string = s;
        }
        else {
            const names = Object.assign({}, L10n_1.T.shapeNames);
            this.rewardBody.string = L10n_1.T.rewardCatalogBody(d.shapes.length, d.totalShapes, names, d.shapes);
        }
    }
    /** 显示回归礼包弹窗 */
    showReturnGift(days, coins) {
        this.returnLabel.string = L10n_1.T.returnGift(days, coins);
        this.returnPanel.active = true;
    }
    hideAll() {
        this.home.active = false;
        this.failed.active = false;
        this.won.active = false;
        this.modal.active = false;
        this.rewardPanel.active = false;
        this.returnPanel.active = false;
        this.modalKind = null;
    }
    showHome() { this.hideAll(); this.home.active = true; }
    showFailed(info) { this.hideAll(); this.failLabel.string = info; this.failed.active = true; }
    showWon(info) { this.hideAll(); this.wonLabel.string = info; this.won.active = true; }
}
Screens = Screens;
n("Screens",Screens);}}}));System.register("chunks:///_virtual/Shapes.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(r){var a,e;return{setters:[function(r){a=r.createForOfIteratorHelperLoose},function(r){e=r.cclegacy}],execute:function(){r({bodyColor:function(r,e){for(var o,t=a({whale:["B","C"],chick:["Y","O"],heart:["R","P"],octopus:["P","B"],cat:["O","R"],penguin:["K","B"],flower:["G","Y"],dino:["G","Y"],fox:["O","R"],star:["Y","O"],rabbit:["W","P"],bear:["O","R"],frog:["G","C"],panda:["W","C"],dog:["O","Y"],lion:["Y","O"],elephant:["C","B"],turtle:["G","Y"],owl:["O","R"],bee:["Y","O"],butterfly:["P","R"],mushroom:["R","P"],apple:["R","P"],strawberry:["R","P"],moon:["Y","O"],rocket:["W","C"],fish:["B","C"],crab:["R","O"],crown:["Y","O"],cactus:["G","Y"]}[r]);!(o=t()).done;){var f=o.value;if(e.indexOf(f)>=0)return f}return null},generateShape:function(r,e){var f=function(r){var e=[];switch(r){case"chick":o(e,5.4,4.4,4.4,0,-1,0,"body"),o(e,4,3.9,3.9,0,4.5,0,"head"),t(e,-1,1,2,3,4,6,"beak");for(var f=0,n=[-3,2];f<n.length;f++)for(var v=n[f],h=v;h<=v+1;h++)for(var y=4;y<=5;y++)for(var l=4;l<=5;l++)e.push({x:h,y:y,z:l,part:v<0?"eyeL":"eyeR"});o(e,1.8,2.2,2.6,-5.6,-1,0,"wing"),o(e,1.8,2.2,2.6,5.6,-1,0,"wing"),o(e,1.8,1,1.8,-2.2,-6,1.5,"foot"),o(e,1.8,1,1.8,2.2,-6,1.5,"foot");break;case"whale":for(var s=function(r,a,o,t){for(var f=Math.floor(a-o);f<=Math.ceil(a+o);f++)for(var n=-Math.ceil(t);n<=Math.ceil(t);n++){var v=(f-a)/o,h=n/t;if(v*v+h*h<=1.02){var y=f<a-.42*o;e.push({x:r,y:f,z:n,part:y?"belly":"body"})}}},p=-16;p<=-9;p++){var u=(p+16)/7,b=Math.sqrt(Math.max(.06,1-(u-.42)*(u-.42)*1.9));s(p,.4,6.6*b,7*b)}for(var i=-8;i<=6;i++){var d=(i+8)/14;s(i,.4-.5*d,6.5-3.2*d,6.9-3.6*d)}for(var c=7;c<=12;c++){var g=(c-7)/5;s(c,-.1,3.2-2.1*g,3.3-2.3*g)}for(var R=12;R<=18;R++)for(var K=(R-12)/6,M=1+4.2*K,x=-5;x<=8;x++)for(var W=-6;W<=6;W++)if(!(Math.abs(W)>M)){var O=Math.abs(x-(2+2.6*K))<=1.3+.5*K,w=Math.abs(x-(-.5-.4*K))<=1.2+.5*K;(O||w)&&e.push({x:R,y:x,z:W,part:"fin"})}for(var L=-6;L<=-1;L++)for(var m=-5;m<=-2;m++){for(var k=5;k<=9;k++)Math.pow(L+3.5,2)/12+Math.pow(m+3.5,2)/4+Math.pow(k-7,2)/6<=1&&e.push({x:L,y:m,z:k,part:"fin"});for(var z=-9;z<=-5;z++)Math.pow(L+3.5,2)/12+Math.pow(m+3.5,2)/4+Math.pow(z+7,2)/6<=1&&e.push({x:L,y:m,z:z,part:"fin"})}for(var Y=-13;Y<=-12;Y++)for(var P=2;P<=3;P++)e.push({x:Y,y:P,z:7,part:"eyeF"}),e.push({x:Y,y:P,z:-7,part:"eyeB"});for(var G=-17;G<=-16;G++)for(var C=-2;C<=0;C++)for(var B=-1;B<=1;B++)e.push({x:G,y:C,z:B,part:"nose"});break;case"heart":for(var I=4.6,N=-8;N<=8;N++)for(var S=-8;S<=8;S++){var q=N/I,F=(S+1)/I;if(Math.pow(q*q+F*F-1,3)-q*q*F*F*F<=0)for(var E=Math.max(0,1-(N*N+(S+1)*(S+1))/70),H=1+Math.round(2.4*E),_=-H;_<=H;_++)e.push({x:N,y:S,z:_,part:"body"})}for(var A=0,j=[-3,3];A<j.length;A++)for(var J=j[A],D=J;D<=J+1;D++)for(var Q=1;Q<=2;Q++)for(var T=3;T<=4;T++)e.push({x:D,y:Q,z:T,part:J<0?"eyeL":"eyeR"});break;case"octopus":o(e,5.4,4.8,5.2,0,3,0,"head");for(var U=0;U<8;U++)for(var V=U*Math.PI/4,X=0,Z=-1,$=0,rr=0;rr<8;rr++){var ar=1.8+.42*rr+(rr>=5?.5*(rr-4):0),er=Math.round(Math.cos(V)*ar),or=-1-rr+(rr>=6?1:0),tr=Math.round(Math.sin(V)*ar),fr=rr<3?1:0;t(e,Math.min(X,er)-fr,Math.max(X,er)+fr,Math.min(Z,or)-1,Math.max(Z,or),Math.min($,tr)-fr,Math.max($,tr)+fr,"arm"),X=er,Z=or,$=tr}for(var nr=0,vr=[-3,2];nr<vr.length;nr++)for(var hr=vr[nr],yr=hr;yr<=hr+1;yr++)for(var lr=2;lr<=3;lr++)for(var sr=5;sr<=6;sr++)e.push({x:yr,y:lr,z:sr,part:hr<0?"eyeL":"eyeR"});break;case"cat":o(e,5,4.4,4,0,3,0,"head"),o(e,4.2,4.4,3.6,0,-4,0,"body");for(var pr=0,ur=[-3,3];pr<ur.length;pr++)for(var br=ur[pr],ir=0;ir<4;ir++)for(var dr=6+ir,cr=2-ir,gr=br-cr;gr<=br+cr;gr++)for(var Rr=-1;Rr<=1;Rr++)e.push({x:gr,y:dr,z:Rr,part:"ear"});for(var Kr=0;Kr<7;Kr++){var Mr=5+Math.round(2*Math.sin(.5*Kr)),xr=-4+Kr,Wr=-2;t(e,Mr-1,Mr+1,xr,xr+1,Wr-1,Wr+1,"tail")}for(var Or=0,wr=[-3,2];Or<wr.length;Or++)for(var Lr=wr[Or],mr=Lr;mr<=Lr+1;mr++)for(var kr=2;kr<=3;kr++)for(var zr=4;zr<=5;zr++)e.push({x:mr,y:kr,z:zr,part:Lr<0?"eyeL":"eyeR"});break;case"penguin":o(e,5,5.6,4.2,0,-1,0,"body"),o(e,3.4,4.2,1.8,0,-1,3.2,"belly"),o(e,3.4,3.2,3.2,0,5,0,"head"),t(e,-1,1,3,4,3,5,"beak"),o(e,1.6,2.8,1.2,-5.2,-1,0,"wing"),o(e,1.6,2.8,1.2,5.2,-1,0,"wing");for(var Yr=0,Pr=[-2,1];Yr<Pr.length;Yr++)for(var Gr=Pr[Yr],Cr=Gr;Cr<=Gr+1;Cr++)for(var Br=5;Br<=6;Br++)for(var Ir=3;Ir<=4;Ir++)e.push({x:Cr,y:Br,z:Ir,part:Gr<0?"eyeL":"eyeR"});break;case"flower":for(var Nr=0,Sr=2,qr=0;qr<6;qr++){var Fr=qr*Math.PI/3+Math.PI/6;o(e,3.2,3.2,2.2,Nr+Math.round(4.2*Math.cos(Fr)),Sr+Math.round(4.2*Math.sin(Fr)),0,"petal")}o(e,3,3,2.4,Nr,Sr,1,"core"),t(e,-1,1,-5,-1,-1,1,"stem"),o(e,2,1.2,1,-2.6,-3,0,"petal"),o(e,2,1.2,1,2.6,-3,0,"petal");for(var Er=0,Hr=[-2,1];Er<Hr.length;Er++)for(var _r=Hr[Er],Ar=Nr+_r;Ar<=Nr+_r+1;Ar++)for(var jr=Sr;jr<=Sr+1;jr++)for(var Jr=3;Jr<=4;Jr++)e.push({x:Ar,y:jr,z:Jr,part:_r<0?"eyeL":"eyeR"});break;case"dino":o(e,5,4.6,4,0,-1,0,"body"),o(e,4.2,3.8,3.4,0,4,1,"head");for(var Dr=0;Dr<6;Dr++)for(var Qr=6-Dr,Tr=2-Math.floor(Dr/2),Ur=2-Math.floor(Dr/2),Vr=0;Vr<=Tr;Vr++)t(e,-(Tr-Vr),Tr-Vr,Qr+Vr,Qr+Vr,Ur,Ur,"fin");for(var Xr=0;Xr<5;Xr++)t(e,5+Xr,6+Xr-Math.floor(Xr/2),-1,1,-1,1,"tail");o(e,1.8,1.4,1.6,-2.6,-6,1.5,"leg"),o(e,1.8,1.4,1.6,2.6,-6,1.5,"leg");for(var Zr=0,$r=[-2,2];Zr<$r.length;Zr++)for(var ra=$r[Zr],aa=ra-1;aa<=ra;aa++)for(var ea=4;ea<=5;ea++)for(var oa=4;oa<=5;oa++)e.push({x:aa,y:ea,z:oa,part:ra<0?"eyeL":"eyeR"});break;case"fox":o(e,4.8,4.2,3.8,0,3,0,"head");for(var ta=0,fa=[-3,3];ta<fa.length;ta++)for(var na=fa[ta],va=0;va<5;va++)for(var ha=6+va,ya=2-Math.floor(.6*va),la=na-ya;la<=na+ya;la++)for(var sa=-1;sa<=1;sa++)e.push({x:la,y:ha,z:sa,part:"ear"});o(e,1.8,1.6,1.8,0,1,3.4,"snout"),o(e,3.8,4,3.2,0,-4,0,"body");for(var pa=0;pa<7;pa++){var ua=-5-Math.round(.5*pa);o(e,1.4,1.4,1.4,ua,-5+pa,-2,"fin")}for(var ba=0,ia=[-3,2];ba<ia.length;ba++)for(var da=ia[ba],ca=da;ca<=da+1;ca++)for(var ga=3;ga<=4;ga++)for(var Ra=4;Ra<=5;Ra++)e.push({x:ca,y:ga,z:Ra,part:da<0?"eyeL":"eyeR"});break;case"star":for(var Ka=-8;Ka<=9;Ka++)for(var Ma=-9;Ma<=9;Ma++){var xa=Math.sqrt(Ma*Ma+Ka*Ka),Wa=Math.atan2(Ka,Ma)-Math.PI/2,Oa=Math.cos(5*Wa);if(xa<=4+4.4*Math.pow((Oa+1)/2,1.6))for(var wa=1+Math.round(2.2*Math.max(0,1-xa/9)),La=-wa;La<=wa;La++)e.push({x:Ma,y:Ka,z:La,part:"body"})}for(var ma=0,ka=[-2,1];ma<ka.length;ma++)for(var za=ka[ma],Ya=za;Ya<=za+1;Ya++)for(var Pa=0;Pa<=1;Pa++)for(var Ga=3;Ga<=4;Ga++)e.push({x:Ya,y:Pa,z:Ga,part:za<0?"eyeL":"eyeR"});break;case"rabbit":o(e,4.4,4.2,4,0,-2,0,"body"),o(e,3.8,3.6,3.6,0,3.5,0,"head");for(var Ca=0,Ba=[-2,2];Ca<Ba.length;Ca++){var Ia=Ba[Ca];t(e,Ia-1,Ia+1,6,12,-1,1,"ear"),t(e,Ia-1,Ia+1,8,12,2,2,"earInner")}o(e,1.2,1,1.2,0,3,3.8,"nose"),o(e,1.4,1.4,1.4,0,-6,2,"tail");for(var Na=0,Sa=[-2,1];Na<Sa.length;Na++)for(var qa=Sa[Na],Fa=qa;Fa<=qa+1;Fa++)for(var Ea=4;Ea<=5;Ea++)for(var Ha=3;Ha<=4;Ha++)e.push({x:Fa,y:Ea,z:Ha,part:qa<0?"eyeL":"eyeR"});break;case"bear":o(e,5,4.8,4.2,0,-2,0,"body"),o(e,4.2,3.8,3.8,0,4,0,"head");for(var _a=0,Aa=[-3,3];_a<Aa.length;_a++){var ja=Aa[_a];o(e,1.6,1.6,1.4,ja,7,0,"ear")}o(e,2,1.6,1.6,0,3,3.6,"snout"),o(e,.9,.7,.7,0,3.5,5,"nose");for(var Ja=0,Da=[-2,1];Ja<Da.length;Ja++)for(var Qa=Da[Ja],Ta=Qa;Ta<=Qa+1;Ta++)for(var Ua=5;Ua<=6;Ua++)for(var Va=3;Va<=4;Va++)e.push({x:Ta,y:Ua,z:Va,part:Qa<0?"eyeL":"eyeR"});break;case"frog":o(e,5.2,4,4.2,0,-2,0,"body"),o(e,3.6,2.4,2.8,0,-3,3,"belly");for(var Xa=0,Za=[-3,3];Xa<Za.length;Xa++){var $a=Za[Xa];o(e,2,2,2,$a,4,1.5,"eyeWhite"),o(e,1,1,1,$a,4,3.2,$a<0?"eyeL":"eyeR")}t(e,-2,2,0,0,4,5,"mouth");for(var re=0,ae=[-5,5];re<ae.length;re++)for(var ee=ae[re],oe=0,te=[-2,2];oe<te.length;oe++){var fe=te[oe];o(e,1.4,1,1.4,ee,-6,fe,"leg")}break;case"panda":o(e,5,4.6,4,0,-2,0,"body"),o(e,4.2,3.8,3.6,0,4,0,"head");for(var ne=0,ve=[-3,3];ne<ve.length;ne++){var he=ve[ne];o(e,1.5,1.5,1.3,he,7,0,"ear")}for(var ye=0,le=[-2,2];ye<le.length;ye++){var se=le[ye];o(e,1.6,1.4,1,se,4,3.2,"patch"),o(e,.9,.9,.8,se,4,4.2,se<0?"eyeL":"eyeR")}o(e,1,.8,.8,0,2,3.8,"nose");for(var pe=0,ue=[-4,4];pe<ue.length;pe++){var be=ue[pe];o(e,1.6,2.2,1.6,be,-3,0,"limb")}for(var ie=0,de=[-2,2];ie<de.length;ie++){var ce=de[ie];o(e,1.6,1.4,1.6,ce,-6,1,"limb")}break;case"dog":o(e,4.8,4.4,4,0,-2,0,"body"),o(e,4.2,3.8,3.6,0,4,0,"head");for(var ge=0,Re=[-4,4];ge<Re.length;ge++){var Ke=Re[ge];o(e,1.4,2.6,1.4,Ke,4,0,"ear")}o(e,2,1.6,1.8,0,2,3.4,"snout"),o(e,1,.8,.8,0,2.5,5,"nose");for(var Me=0,xe=[-2,1];Me<xe.length;Me++)for(var We=xe[Me],Oe=We;Oe<=We+1;Oe++)for(var we=4;we<=5;we++)for(var Le=3;Le<=4;Le++)e.push({x:Oe,y:we,z:Le,part:We<0?"eyeL":"eyeR"});for(var me=0;me<5;me++)t(e,4+me,5+me,me,1+me,-1,1,"tail");break;case"lion":o(e,4.6,4.2,4,0,-2,0,"body"),o(e,5.4,5,4.6,0,4,0,"mane"),o(e,3.6,3.4,3.4,0,4,1,"head");for(var ke=0,ze=[-3,3];ke<ze.length;ke++){var Ye=ze[ke];o(e,1.3,1.3,1.2,Ye,8,0,"ear")}o(e,2,1.6,1.6,0,2,4.2,"snout"),o(e,.9,.7,.7,0,2.5,5.6,"nose");for(var Pe=0,Ge=[-2,1];Pe<Ge.length;Pe++)for(var Ce=Ge[Pe],Be=Ce;Be<=Ce+1;Be++)for(var Ie=5;Ie<=6;Ie++)for(var Ne=4;Ne<=5;Ne++)e.push({x:Be,y:Ie,z:Ne,part:Ce<0?"eyeL":"eyeR"});for(var Se=0;Se<5;Se++)t(e,-5-Se,-4-Se,Se,1+Se,-1,1,"tail");o(e,1.5,1.5,1.5,-10,4,0,"mane");break;case"elephant":o(e,5.4,4.6,4.4,0,-2,0,"body"),o(e,4.4,4,4,0,4,0,"head");for(var qe=0,Fe=[-5,5];qe<Fe.length;qe++){var Ee=Fe[qe];o(e,2,2.8,1.2,Ee,4,0,"ear")}for(var He=0;He<7;He++)t(e,-1,1,2-He,3-He,4,6,"trunk");for(var _e=0,Ae=[-2,2];_e<Ae.length;_e++){var je=Ae[_e];t(e,je,je,0,1,5,6,"tusk")}for(var Je=0,De=[-3,2];Je<De.length;Je++)for(var Qe=De[Je],Te=Qe;Te<=Qe+1;Te++)for(var Ue=5;Ue<=6;Ue++)for(var Ve=3;Ve<=4;Ve++)e.push({x:Te,y:Ue,z:Ve,part:Qe<0?"eyeL":"eyeR"});break;case"turtle":o(e,5.6,3.4,5,0,-1,0,"shell"),o(e,4.2,1.6,3.8,0,-4,0,"belly");for(var Xe=0,Ze=[[0,0],[-3,0],[3,0],[0,-3],[0,3]];Xe<Ze.length;Xe++){var $e=Ze[Xe];o(e,1.2,.8,1.2,$e[0],2,$e[1],"pattern")}o(e,2.2,1.8,2,0,0,6.2,"head");for(var ro=0,ao=[-1,1];ro<ao.length;ro++)for(var eo=ao[ro],oo=0;oo<=1;oo++)for(var to=7;to<=8;to++)e.push({x:eo,y:oo,z:to,part:eo<0?"eyeL":"eyeR"});for(var fo=0,no=[-5,5];fo<no.length;fo++)for(var vo=no[fo],ho=0,yo=[-3,3];ho<yo.length;ho++){var lo=yo[ho];o(e,1.4,1.2,1.4,vo,-3,lo,"leg")}break;case"owl":o(e,4.6,5,4,0,-1,0,"body"),o(e,4,3.6,3.6,0,4,0,"head");for(var so=0,po=[-2,2];so<po.length;so++){var uo=po[so];o(e,1.8,1.8,1,uo,4,3.2,"face"),o(e,.9,.9,.8,uo,4,4.2,uo<0?"eyeL":"eyeR")}t(e,-1,1,1,3,4,6,"beak");for(var bo=0,io=[-5,5];bo<io.length;bo++){var co=io[bo];o(e,1.2,2.6,1.2,co,-1,0,"wing")}for(var go=0,Ro=[-3,3];go<Ro.length;go++){var Ko=Ro[go];t(e,Ko-1,Ko+1,7,8,-1,1,"ear")}break;case"bee":o(e,3.4,4.4,3.2,0,-1,0,"body");for(var Mo=0,xo=[-3,0,3];Mo<xo.length;Mo++)for(var Wo=xo[Mo],Oo=-4;Oo<=4;Oo++)for(var wo=-4;wo<=4;wo++){var Lo=Oo/3.4,mo=wo/3.2;Lo*Lo+mo*mo<=1.02&&e.push({x:Oo,y:Wo,z:wo,part:"stripe"})}for(var ko=0,zo=[-1,1];ko<zo.length;ko++){var Yo=zo[ko];o(e,2.8,1.6,1,3*Yo,2,0,"wing")}for(var Po=0,Go=[-2,1];Po<Go.length;Po++)for(var Co=Go[Po],Bo=Co;Bo<=Co+1;Bo++)for(var Io=2;Io<=3;Io++)for(var No=3;No<=4;No++)e.push({x:Bo,y:Io,z:No,part:Co<0?"eyeL":"eyeR"});for(var So=0,qo=[-1,1];So<qo.length;So++){var Fo=qo[So];t(e,Fo,Fo,4,6,0,0,"antenna")}break;case"butterfly":o(e,1.4,4.6,1.4,0,0,0,"body");for(var Eo=0,Ho=[-1,1];Eo<Ho.length;Eo++){var _o=Ho[Eo];o(e,4.2,3.4,1.4,4*_o,3,0,"wing"),o(e,3.4,2.6,1.2,3*_o,-3,0,"wing")}for(var Ao=0,jo=[-1,1];Ao<jo.length;Ao++){var Jo=jo[Ao];t(e,Jo,Jo,4,7,0,0,"antenna")}for(var Do=0,Qo=[-1,1];Do<Qo.length;Do++)for(var To=Qo[Do],Uo=3;Uo<=4;Uo++)for(var Vo=1;Vo<=2;Vo++)e.push({x:To,y:Uo,z:Vo,part:To<0?"eyeL":"eyeR"});break;case"mushroom":o(e,2.4,4.2,2.4,0,-3,0,"stem"),o(e,6,3.2,5.6,0,3,0,"cap");for(var Xo=0,Zo=[[-3,0],[3,0],[0,-3],[0,3],[0,0]];Xo<Zo.length;Xo++){var $o=Zo[Xo];o(e,1.1,.8,1.1,$o[0],5.5,$o[1],"spot")}for(var rt=0,at=[-1,1];rt<at.length;rt++)for(var et=at[rt],ot=-2;ot<=-1;ot++)for(var tt=2;tt<=3;tt++)e.push({x:et,y:ot,z:tt,part:et<0?"eyeL":"eyeR"});break;case"apple":o(e,4,4,3.8,-1.8,0,0,"body"),o(e,4,4,3.8,1.8,0,0,"body"),o(e,2.2,1.6,2,0,4.2,0,"body"),t(e,-1,1,5,7,0,0,"stem"),o(e,2,1,1.2,2.5,6,0,"leaf");for(var ft=0,nt=[-2,1];ft<nt.length;ft++)for(var vt=nt[ft],ht=vt;ht<=vt+1;ht++)for(var yt=0;yt<=1;yt++)for(var lt=3;lt<=4;lt++)e.push({x:ht,y:yt,z:lt,part:vt<0?"eyeL":"eyeR"});break;case"strawberry":o(e,4.4,5,4,0,-1,0,"body");for(var st=-7;st<=-5;st++)for(var pt=-2;pt<=2;pt++)for(var ut=-2;ut<=2;ut++)pt*pt+ut*ut<=4&&e.push({x:pt,y:st,z:ut,part:"body"});for(var bt=0,it=[-3,0,3];bt<it.length;bt++){var dt=it[bt];o(e,1.6,.8,1.2,dt,4,1,"leaf")}for(var ct=0,gt=[-2,0,2];ct<gt.length;ct++)for(var Rt=gt[ct],Kt=0,Mt=[-2,0,2];Kt<Mt.length;Kt++){var xt=Mt[Kt];e.push({x:Rt,y:xt,z:4,part:"seed"})}for(var Wt=0,Ot=[-2,1];Wt<Ot.length;Wt++)for(var wt=Ot[Wt],Lt=wt;Lt<=wt+1;Lt++)for(var mt=1;mt<=2;mt++)for(var kt=4;kt<=5;kt++)e.push({x:Lt,y:mt,z:kt,part:wt<0?"eyeL":"eyeR"});break;case"moon":for(var zt=-8;zt<=8;zt++)for(var Yt=-8;Yt<=8;Yt++){var Pt=Math.sqrt(Yt*Yt+zt*zt),Gt=Math.sqrt((Yt-3.2)*(Yt-3.2)+(zt-1.5)*(zt-1.5));if(Pt<=8&&Gt>=6.6)for(var Ct=-2;Ct<=2;Ct++)e.push({x:Yt,y:zt,z:Ct,part:"body"})}for(var Bt=0,It=[[5,5],[6,-4]];Bt<It.length;Bt++)for(var Nt=It[Bt],St=-1;St<=1;St++)for(var qt=-1;qt<=1;qt++)Math.abs(St)+Math.abs(qt)<=1&&e.push({x:Nt[0]+St,y:Nt[1]+qt,z:3,part:"star"});for(var Ft=0,Et=[-4,-3];Ft<Et.length;Ft++)for(var Ht=Et[Ft],_t=-1;_t<=0;_t++)for(var At=2;At<=3;At++)e.push({x:Ht,y:_t,z:At,part:-4===Ht?"eyeL":"eyeR"});break;case"rocket":o(e,2.6,5.4,2.6,0,0,0,"body");for(var jt=0;jt<4;jt++)for(var Jt=2.6-.6*jt,Dt=-3;Dt<=3;Dt++)for(var Qt=-3;Qt<=3;Qt++)Dt*Dt+Qt*Qt<=Jt*Jt&&e.push({x:Dt,y:5+jt,z:Qt,part:"nose"});o(e,1.4,1.4,1,0,1,2.4,"window");for(var Tt=0,Ut=[-1,1];Tt<Ut.length;Tt++){var Vt=Ut[Tt];t(e,Vt<0?-5:3,Vt<0?-3:5,-5,-1,-1,1,"fin")}for(var Xt=0;Xt<4;Xt++)o(e,1.8-.3*Xt,.9,1.8-.3*Xt,0,-6-Xt,0,"flame");for(var Zt=0,$t=[-2,1];Zt<$t.length;Zt++)for(var rf=$t[Zt],af=rf;af<=rf+1;af++)for(var ef=3;ef<=4;ef++)for(var of=2;of<=3;of++)e.push({x:af,y:ef,z:of,part:rf<0?"eyeL":"eyeR"});break;case"fish":o(e,5,3.4,3.2,0,0,0,"body"),o(e,3.6,1.8,2.4,0,-2,1.2,"belly");for(var tf=5;tf<=9;tf++)for(var ff=1+.9*(tf-5),nf=-Math.ceil(ff);nf<=Math.ceil(ff);nf++)for(var vf=-1;vf<=1;vf++)e.push({x:tf,y:nf,z:vf,part:"tail"});for(var hf=3;hf<=6;hf++)for(var yf=-2;yf<=3;yf++)for(var lf=-1;lf<=1;lf++)(yf>=-1||hf<=4)&&e.push({x:yf,y:hf,z:lf,part:"fin"});for(var sf=0,pf=[-3,2];sf<pf.length;sf++)for(var uf=pf[sf],bf=uf;bf<=uf+1;bf++)for(var df=0;df<=1;df++)for(var cf=3;cf<=4;cf++)e.push({x:bf,y:df,z:cf,part:uf<0?"eyeL":"eyeR"});o(e,.8,.8,.8,-5,4,2,"bubble");break;case"crab":o(e,5,2.8,4,0,0,0,"body");for(var gf=0,Rf=[-7,7];gf<Rf.length;gf++){var Kf=Rf[gf];o(e,2,1.6,2,Kf,1,2,"claw")}for(var Mf=0,xf=[-5,5];Mf<xf.length;Mf++)for(var Wf=xf[Mf],Of=0;Of<3;Of++)o(e,1,.7,1,Wf+(Wf<0?-Of:Of),-3-Of,1,"leg");for(var wf=0,Lf=[-2,2];wf<Lf.length;wf++){var mf=Lf[wf];t(e,mf,mf,2,4,3,3,"leg"),e.push({x:mf,y:5,z:3,part:mf<0?"eyeL":"eyeR"})}break;case"crown":for(var kf=-3;kf<=0;kf++)for(var zf=-6;zf<=6;zf++)for(var Yf=-4;Yf<=4;Yf++){var Pf=Math.sqrt(zf*zf/36+Yf*Yf/16);Pf<=1.05&&Pf>=.45&&e.push({x:zf,y:kf,z:Yf,part:"body"})}for(var Gf=0,Cf=[-5,-2,1,4];Gf<Cf.length;Gf++)for(var Bf=Cf[Gf],If=1;If<=4;If++){var Nf=If-1;t(e,Bf-Nf,Bf+Nf,If,If,-2,2,"body")}for(var Sf=0,qf=[[-3,0],[0,0],[3,0]];Sf<qf.length;Sf++){var Ff=qf[Sf];e.push({x:Ff[0],y:Ff[1],z:4,part:0===Ff[0]?"gemB":"gemR"})}break;case"cactus":o(e,2.8,5.6,2.8,0,-1,0,"body"),o(e,1.6,1.6,1.6,-3.8,0,0,"arm"),t(e,-4,-3,0,3,-1,1,"arm"),o(e,1.6,1.6,1.6,3.8,-2,0,"arm"),t(e,3,4,-2,1,-1,1,"arm"),o(e,1.8,1.2,1.8,0,5,0,"flower");for(var Ef=0,Hf=[-2,2];Ef<Hf.length;Ef++)for(var _f=Hf[Ef],Af=0,jf=[-2,0,2];Af<jf.length;Af++){var Jf=jf[Af];e.push({x:_f,y:Jf,z:3,part:"spike"})}for(var Df=0,Qf=[-1,1];Df<Qf.length;Df++)for(var Tf=Qf[Df],Uf=3;Uf<=4;Uf++)for(var Vf=2;Vf<=3;Vf++)e.push({x:Tf,y:Uf,z:Vf,part:Tf<0?"eyeL":"eyeR"})}return function(r){for(var e,o=new Map,t=a(r);!(e=t()).done;){var f=e.value;o.set(f.x+","+f.y+","+f.z,f)}var n=[];return o.forEach((function(r){return n.push(r)})),n}(e)}(r);if(!f.length)return[];for(var n=Math.cbrt(e/f.length),v=new Map,h=0,y=f;h<y.length;h++)for(var l=y[h],s=Math.floor(l.x*n),p=Math.max(s,Math.floor((l.x+1)*n-1)),u=Math.floor(l.y*n),b=Math.max(u,Math.floor((l.y+1)*n-1)),i=Math.floor(l.z*n),d=Math.max(i,Math.floor((l.z+1)*n-1)),c=s;c<=p;c++)for(var g=u;g<=b;g++)for(var R=i;R<=d;R++)v.set(c+","+g+","+R,{x:c,y:g,z:R,part:l.part});var K=[];return v.forEach((function(r){return K.push(r)})),K},gradientColor:function(r,e,o,t,f){var v,h,y,l=null!=(v=null!=(h=n[r])?h:n.star)?v:["Y"],s=t>o?(e-o)/(t-o):.5,p=Math.round((1-s)*(l.length-1));p=Math.max(0,Math.min(l.length-1,p));var u=l[p];if(f.indexOf(u)>=0)return u;for(var b,i=a(l);!(b=i()).done;){var d=b.value;if(f.indexOf(d)>=0)return d}return null!=(y=f[0])?y:"Y"},partColor:function(r,a,e){var o=function(r){return a.indexOf(r)>=0};if("eyeWhite"===r)return o("W")?"W":null;if(0===r.indexOf("eye"))return"K";if("beak"===r&&o("O"))return"O";var t=void 0===e||"cat"===e||"fox"===e||"panda"===e||"owl"===e;if("ear"===r&&t&&o("K"))return"K";if("petal"===r)return o("R")?"R":o("P")?"P":o("O")?"O":null;if("core"===r)return o("Y")?"Y":o("O")?"O":null;if("belly"===r&&o("W"))return"W";var f=void 0===e||"whale"===e;return"fin"===r&&f&&o("N")?"N":"nose"===r&&f&&o("R")?"R":null},surfacePartColor:function(r,a,e,o){var t;if("eyeWhite"===a)return e.indexOf("W")>=0?"W":o;if(0===a.indexOf("eye"))return"K";if("belly"===a)return"W";var n=null==(t=f[r])?void 0:t[a];return n&&e.indexOf(n)>=0?n:o}}),e._RF.push({},"7ab4b+CJOWk7w/an9MkA79h","Shapes",void 0);r("SHAPES",["chick","whale","heart","octopus","cat","penguin","flower","dino","fox","star","rabbit","bear","frog","panda","dog","lion","elephant","turtle","owl","bee","butterfly","mushroom","apple","strawberry","moon","rocket","fish","crab","crown","cactus"]);function o(r,a,e,o,t,f,n,v){for(var h=Math.ceil(a),y=Math.ceil(e),l=Math.ceil(o),s=Math.floor(t-h),p=Math.ceil(t+h),u=Math.floor(f-y),b=Math.ceil(f+y),i=Math.floor(n-l),d=Math.ceil(n+l),c=s;c<=p;c++)for(var g=u;g<=b;g++)for(var R=i;R<=d;R++){var K=(c-t)/a,M=(g-f)/e,x=(R-n)/o;K*K+M*M+x*x<=1&&r.push({x:c,y:g,z:R,part:v})}}function t(r,a,e,o,t,f,n,v){for(var h=a;h<=e;h++)for(var y=o;y<=t;y++)for(var l=f;l<=n;l++)r.push({x:h,y:y,z:l,part:v})}var f={whale:{body:"B",head:"B",belly:"W",fin:"N",nose:"R",eyeF:"K",eyeB:"K"},chick:{body:"Y",head:"Y",beak:"O",wing:"O",foot:"O",eyeL:"K",eyeR:"K"},heart:{body:"R",eyeL:"K",eyeR:"K"},octopus:{head:"P",arm:"P",eyeL:"K",eyeR:"K"},cat:{head:"O",body:"O",ear:"K",tail:"Y",eyeL:"K",eyeR:"K"},penguin:{body:"K",head:"K",belly:"W",beak:"O",wing:"K",eyeL:"K",eyeR:"K"},flower:{petal:"R",core:"Y",stem:"G",eyeL:"K",eyeR:"K"},dino:{body:"G",head:"G",fin:"Y",tail:"G",leg:"O",eyeL:"K",eyeR:"K"},fox:{head:"O",body:"O",ear:"K",snout:"W",fin:"R",eyeL:"K",eyeR:"K"},star:{body:"Y",eyeL:"K",eyeR:"K"},rabbit:{body:"W",head:"W",ear:"W",earInner:"P",nose:"P",tail:"W",eyeL:"K",eyeR:"K"},bear:{body:"O",head:"O",ear:"O",snout:"Y",nose:"K",eyeL:"K",eyeR:"K"},frog:{body:"G",belly:"W",eyeWhite:"W",mouth:"R",leg:"G",eyeL:"K",eyeR:"K"},panda:{body:"W",head:"W",ear:"K",patch:"K",limb:"K",nose:"K",eyeL:"K",eyeR:"K"},dog:{body:"O",head:"O",ear:"R",snout:"Y",nose:"K",tail:"O",eyeL:"K",eyeR:"K"},lion:{body:"Y",head:"Y",mane:"O",ear:"O",snout:"W",nose:"K",tail:"Y",eyeL:"K",eyeR:"K"},elephant:{body:"C",head:"C",ear:"C",trunk:"C",tusk:"W",eyeL:"K",eyeR:"K"},turtle:{shell:"G",belly:"Y",pattern:"N",head:"G",leg:"G",eyeL:"K",eyeR:"K"},owl:{body:"O",head:"O",face:"W",wing:"R",eyeL:"K",eyeR:"K"},bee:{body:"Y",stripe:"K",wing:"W",antenna:"K",eyeL:"K",eyeR:"K"},butterfly:{body:"K",wing:"P",antenna:"K",eyeL:"K",eyeR:"K"},mushroom:{stem:"W",cap:"R",spot:"W",eyeL:"K",eyeR:"K"},apple:{body:"R",stem:"K",leaf:"G",eyeL:"K",eyeR:"K"},strawberry:{body:"R",leaf:"G",seed:"Y",eyeL:"K",eyeR:"K"},moon:{body:"Y",star:"W",eyeL:"K",eyeR:"K"},rocket:{body:"W",nose:"R",window:"C",fin:"R",flame:"O",eyeL:"K",eyeR:"K"},fish:{body:"B",belly:"W",tail:"C",fin:"C",bubble:"W",eyeL:"K",eyeR:"K"},crab:{body:"R",claw:"R",leg:"O",eyeL:"K",eyeR:"K"},crown:{body:"Y",gemR:"R",gemB:"B"},cactus:{body:"G",arm:"G",flower:"P",spike:"W",eyeL:"K",eyeR:"K"}};var n={whale:["N","B","B","W"],chick:["O","Y","Y","W"],penguin:["K","B","C","W"],octopus:["P","B","C","W"],heart:["R","P","P","W"],cat:["O","R","Y","W"],flower:["R","P","G","Y"],dino:["G","G","Y","W"],fox:["O","R","Y","W"],star:["Y","O","R","W"],rabbit:["P","W","W","W"],bear:["O","O","Y","W"],frog:["G","G","W","W"],panda:["K","W","W","W"],dog:["O","O","Y","W"],lion:["O","Y","Y","W"],elephant:["N","C","C","W"],turtle:["G","G","Y","W"],owl:["O","O","Y","W"],bee:["Y","Y","O","W"],butterfly:["P","P","R","W"],mushroom:["R","R","W","W"],apple:["R","R","Y","W"],strawberry:["R","R","Y","W"],moon:["Y","Y","O","W"],rocket:["R","W","W","O"],fish:["N","B","B","W"],crab:["R","R","O","W"],crown:["Y","Y","O","W"],cactus:["G","G","Y","W"]};e._RF.pop()}}}));

System.register("chunks:///_virtual/ShootingSystem.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Constants.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"Constants":2};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;}],execute:function(){

/**
 * 炮位自动射击：锁定可见同色块 → 发射子弹 → 命中时消除 1 块（数字守恒由 GameState 保证）。
 */
const cc_1 = __req("cc");
const Constants_1 = __req("../core/Constants");
const bulletMats = new Map();
/** v7.2 子弹皮/拖尾贴图材质（灰度贴图 × mainColor 染成弹色），按 颜色+贴图 缓存 */
const skinMats = new Map();
function bulletMaterial(color) {
    let mat = bulletMats.get(color);
    if (!mat) {
        mat = new cc_1.Material();
        mat.initialize({ effectName: 'builtin-unlit' });
        const [r, g, b] = (0, Constants_1.hexToRGB)((0, Constants_1.colorOf)(color).hex);
        mat.setProperty('mainColor', new cc_1.Color(r, g, b, 255));
        bulletMats.set(color, mat);
    }
    return mat;
}
/** 贴即梦灰度图（bullet_skin / bullet_trail）的材质：纹理 × mainColor 染色 */
function texturedMaterial(tex, color, alpha) {
    const key = `${tex.uuid}|${color}|${alpha}`;
    let mat = skinMats.get(key);
    if (!mat) {
        const [r, g, b] = (0, Constants_1.hexToRGB)((0, Constants_1.colorOf)(color).hex);
        mat = new cc_1.Material();
        mat.initialize({ effectName: 'builtin-unlit', defines: { USE_TEXTURE: true } });
        mat.setProperty('mainTexture', tex);
        mat.setProperty('mainColor', new cc_1.Color(r, g, b, alpha));
        skinMats.set(key, mat);
    }
    return mat;
}
class ShootingSystem {
    constructor(parent) {
        this.bullets = [];
        this.sparks = [];
        this.reserved = new Set();
        this.parent = parent;
        this.bulletMesh = cc_1.utils.createMesh({
            positions: [
                -.16, -.16, -.16, .16, -.16, -.16, .16, .16, -.16, -.16, .16, -.16,
                -.16, -.16, .16, .16, -.16, .16, .16, .16, .16, -.16, .16, .16,
            ],
            indices: [
                0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6,
                0, 4, 5, 0, 5, 1, 3, 2, 6, 3, 6, 7,
                0, 3, 7, 0, 7, 4, 1, 5, 6, 1, 6, 2,
            ],
        });
        // v7.2 拖尾 Quad：局部 +X 为飞行方向，宽 0.9、高 0.34，UV 覆盖整张 bullet_trail。
        // 用 4 顶点 2 三角形，uv 让圆头(图左)在尾部、尖端(图右)朝子弹方向。
        this.quadMesh = cc_1.utils.createMesh({
            positions: [0, -.26, 0, 0, .26, 0, 1.4, .26, 0, 1.4, -.26, 0],
            normals: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
            uvs: [0, 0, 0, 1, 1, 1, 1, 0],
            indices: [0, 1, 2, 0, 2, 3],
        });
    }
    update(dt, state, figure) {
        var _a;
        const fast = state.elapsed < state.speedBoostUntil;
        const interval = (fast ? Constants_1.TIMING.SHOT_INTERVAL_FAST : Constants_1.TIMING.SHOT_INTERVAL) / state.comboSpeedMultiplier;
        if (state.phase === 'playing') {
            for (const slot of state.slots) {
                if (!slot.unlocked || !slot.ball)
                    continue;
                slot.cooldown -= dt;
                if (slot.cooldown > 0)
                    continue;
                // 严格可见目标：被其它颜色块挡住的同色块不可打，必须先打掉外层让它露出来。
                const target = figure.pickTarget(state, slot.ball.color, this.reserved);
                if (!target) {
                    slot.blocked = true;
                    continue;
                }
                slot.blocked = false;
                slot.cooldown = interval;
                this.reserved.add(target.id);
                (_a = this.onShoot) === null || _a === void 0 ? void 0 : _a.call(this);
                this.spawn(state, slot.index, target.id, figure, slot.ball.color);
            }
        }
        this.advanceBullets(dt, state, figure);
        this.advanceSparks(dt);
    }
    /** 命中碎屑：参考图的“打中一块炸开一团彩色碎片”，十几片高速四散 + 重力下落 */
    emitSparks(at, color) {
        const count = 14;
        for (let i = 0; i < count; i++) {
            const node = new cc_1.Node('Spark');
            node.layer = cc_1.Layers.Enum.DEFAULT;
            this.parent.addChild(node);
            const renderer = node.addComponent(cc_1.MeshRenderer);
            renderer.mesh = this.bulletMesh;
            // 每片随机取本块色或白/黄亮片（前 4 片白+黄强调命中，落在配色 10% 强调档）
            renderer.setMaterial(bulletMaterial(i < 2 ? 'W' : (i < 4 ? 'Y' : color)), 0);
            const sc = 0.28 + (i % 4) * 0.09;
            node.setScale(sc, sc, sc);
            node.setPosition(at);
            const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
            const spd = 1.4 + Math.random() * 2.2;
            const life = 0.42 + Math.random() * 0.18;
            this.sparks.push({
                node,
                vel: new cc_1.Vec3(Math.cos(a) * spd, Math.sin(a) * spd + 1.2, (Math.random() - 0.5) * 1.6),
                life, maxLife: life,
            });
        }
    }
    advanceSparks(dt) {
        for (let i = this.sparks.length - 1; i >= 0; i--) {
            const s = this.sparks[i];
            s.life -= dt;
            if (s.life <= 0) {
                s.node.destroy();
                this.sparks.splice(i, 1);
                continue;
            }
            const p = s.node.position;
            s.vel.y -= 4.5 * dt;
            s.node.setPosition(p.x + s.vel.x * dt, p.y + s.vel.y * dt, p.z + s.vel.z * dt);
            const k = s.life / s.maxLife;
            s.node.setScale(k * 0.5, k * 0.5, k * 0.5);
        }
    }
    advanceBullets(dt, state, figure) {
        var _a, _b, _c, _d;
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const b = this.bullets[i];
            b.t += dt;
            const k = Math.min(1, b.t / b.duration);
            const e = k * k * (3 - 2 * k);
            const px = b.from.x + (b.to.x - b.from.x) * e;
            const py = b.from.y + (b.to.y - b.from.y) * e;
            const pz = b.from.z + (b.to.z - b.from.z) * e;
            b.node.setPosition(px, py, pz);
            // 拖尾跟随：面片圆头(局部原点)贴在子弹后方，随进度缩短，命中时收尽
            if (b.trail) {
                b.trail.setPosition(px, py, pz);
                const shrink = Math.max(0.2, 1 - k * 0.8);
                b.trail.setScale(shrink, 1, 1);
            }
            if (k >= 1) {
                this.reserved.delete(b.targetId);
                if (state.phase === 'playing') {
                    state.fireAt(b.slotIndex, b.targetId);
                    figure.renderer.markDirty();
                    figure.refreshVisibility(state);
                    this.emitSparks(b.to, (_c = (_b = (_a = state.slots[b.slotIndex]) === null || _a === void 0 ? void 0 : _a.ball) === null || _b === void 0 ? void 0 : _b.color) !== null && _c !== void 0 ? _c : 'W');
                    (_d = this.onHit) === null || _d === void 0 ? void 0 : _d.call(this, state.combo);
                }
                b.node.destroy();
                if (b.trail)
                    b.trail.destroy();
                this.bullets.splice(i, 1);
            }
        }
    }
    spawn(state, slotIndex, targetId, figure, color) {
        var _a, _b, _c, _d, _e, _f;
        const voxel = state.voxelById(targetId);
        if (!voxel) {
            this.reserved.delete(targetId);
            return;
        }
        const node = new cc_1.Node('Bullet');
        node.layer = cc_1.Layers.Enum.DEFAULT;
        this.parent.addChild(node);
        const renderer = node.addComponent(cc_1.MeshRenderer);
        renderer.mesh = this.bulletMesh;
        // v7.2 子弹套即梦灰度皮贴图（就绪才用，否则纯色兜底）
        const skinTex = (_c = (_b = (_a = globalThis).__pbTexture) === null || _b === void 0 ? void 0 : _b.call(_a, 'bullet_skin')) !== null && _c !== void 0 ? _c : null;
        const skinMat = skinTex ? texturedMaterial(skinTex, color, 255) : null;
        renderer.setMaterial(skinMat !== null && skinMat !== void 0 ? skinMat : bulletMaterial(color), 0);
        // 7 炮位：0-4 基础行；5-6 上方广告行，起点用各自坐标
        const ad = slotIndex >= 5;
        const ax = ad ? Constants_1.WORLD.AD_CANNON_XS[slotIndex - 5] : Constants_1.WORLD.CANNON_XS[slotIndex];
        const ay = ad ? Constants_1.WORLD.AD_CANNON_Y : Constants_1.WORLD.CANNON_Y;
        const from = new cc_1.Vec3(ax, ay, 4.2);
        const to = new cc_1.Vec3();
        figure.worldPosition(voxel, to);
        node.setPosition(from);
        const dir = new cc_1.Vec3(to.x - from.x, to.y - from.y, to.z - from.z);
        // v7.2 拖尾面片：贴 bullet_trail 灰度图，圆头在炮位、尖端朝子弹，随子弹一起移动
        let trail = null;
        const trailTex = (_f = (_e = (_d = globalThis).__pbTexture) === null || _e === void 0 ? void 0 : _e.call(_d, 'bullet_trail')) !== null && _f !== void 0 ? _f : null;
        if (trailTex) {
            trail = new cc_1.Node('Trail');
            trail.layer = cc_1.Layers.Enum.DEFAULT;
            this.parent.addChild(trail);
            const tr = trail.addComponent(cc_1.MeshRenderer);
            tr.mesh = this.quadMesh;
            const tm = texturedMaterial(trailTex, color, 255);
            tr.setMaterial(tm !== null && tm !== void 0 ? tm : bulletMaterial(color), 0);
            // quad 局部 +X 为飞行方向 → 绕 Z 旋转到 dir 的 XY 角度
            const angle = Math.atan2(dir.y, dir.x) * 180 / Math.PI;
            trail.setRotationFromEuler(0, 0, angle);
            trail.setPosition(from);
        }
        this.bullets.push({
            node, trail, from, to, t: 0,
            duration: Math.max(0.16, Math.min(0.34, cc_1.Vec3.distance(from, to) / Constants_1.WORLD.BULLET_SPEED)),
            slotIndex, targetId,
        });
    }
    clear() {
        for (const b of this.bullets) {
            b.node.destroy();
            if (b.trail)
                b.trail.destroy();
        }
        for (const s of this.sparks)
            s.node.destroy();
        this.bullets.length = 0;
        this.sparks.length = 0;
        this.reserved.clear();
    }
}
ShootingSystem = ShootingSystem;
n("ShootingSystem",ShootingSystem);}}}));System.register("chunks:///_virtual/ttAdapter.ts",["./rollupPluginModLoBabelHelpers.js","cc","./consentGate.ts"],(function(t){var e,o,n;return{setters:[function(t){e=t.createClass},function(t){o=t.cclegacy},function(t){n=t.ConsentGate}],execute:function(){o._RF.push({},"dfb34m4Y9IzJbpMgM+v0HD8","ttAdapter",void 0);var i="YOUR_TIKTOK_REWARDED_PLACEMENT_ID";t("ttAdapter",function(){function t(){}return t.log=function(t){try{var e=this.api;e&&"function"==typeof e.log&&e.log(t)}catch(t){}},t.canUse=function(t){var e=this.api;if(!e)return!1;try{e.canIUse&&!e.canIUse(t)&&console.log("[ttAdapter] canIUse('"+t+"')=false, try anyway")}catch(t){}return"function"==typeof e[t]},t.silentLogin=function(t){if("undefined"!=typeof tt&&tt&&"function"==typeof tt.login)tt.login({success:function(e){return t&&t(null,e&&e.code?e.code:null)},fail:function(e){return t&&t(e||"login_fail",null)},complete:function(){}});else{var e=this.api;if(!e||"function"!=typeof e.login)return console.log("[ttAdapter] skip silent login on "+this.platformName),void(t&&t(null,null));e.login({success:function(e){var o=e&&e.code?e.code:null;console.log("[ttAdapter] silent login ok, code received"),t&&t(null,o)},fail:function(e){console.error("[ttAdapter] silent login fail",e),t&&t(e||"login_fail",null)},complete:function(){}})}},t.onShow=function(t){var e=this.api;if(e&&"function"==typeof e.onShow)try{e.onShow((function(){return t()}))}catch(t){}},t.showRewardVideoAd=function(t){if(!n.isAgreed())return n.ensure(),void(t&&t("fail"));if(0===i.indexOf("YOUR_"))return console.log("[ttAdapter] simulate rewarded video on "+this.platformName),void this.simulate(t,null);if("undefined"!=typeof tt&&tt&&"function"==typeof tt.createRewardedVideoAd)try{return void this.playAd(tt.createRewardedVideoAd({adUnitId:i}),t)}catch(e){return console.error("[ttAdapter] rewarded video exception",e),void t("fail")}var e=this.api;if(!e||"function"!=typeof e.createRewardedVideoAd)return console.log("[ttAdapter] simulate rewarded video on "+this.platformName),void this.simulate(t,null);try{this.playAd(e.createRewardedVideoAd({adUnitId:i}),t)}catch(e){console.error("[ttAdapter] rewarded video exception",e),t("fail")}},t.playAd=function(t,e){var o=function o(i){t.offClose&&t.offClose(o),t.offError&&t.offError(n),e(i&&i.isEnded?null:"close")},n=function n(i){t.offClose&&t.offClose(o),t.offError&&t.offError(n),console.error("[ttAdapter] rewarded ad error",i),e("fail")};t.onClose(o),t.onError(n),t.show().catch((function(){"function"==typeof t.load?t.load().then((function(){return t.show()})).catch((function(){return e("fail")})):e("fail")}))},t.addShortcut=function(t){if("undefined"!=typeof tt&&tt&&"function"==typeof tt.addShortcut)tt.addShortcut({success:function(){console.log("[ttAdapter] shortcut added"),t&&t(!0)},fail:function(e){console.log("[ttAdapter] shortcut declined/failed",e),t&&t(!1)},complete:function(){}});else{var e=this.api;if(!this.canUse("addShortcut"))return console.log("[ttAdapter] addShortcut unavailable on "+this.platformName),void(t&&t(!1));e.addShortcut({success:function(){console.log("[ttAdapter] shortcut added"),t&&t(!0)},fail:function(e){console.log("[ttAdapter] shortcut declined/failed",e),t&&t(!1)},complete:function(){}})}},t.getShortcutMissionReward=function(t){var e=this.api;this.canUse("getShortcutMissionReward")?e.getShortcutMissionReward({success:function(e){return t&&t(!(!e||!e.canReceiveReward))},fail:function(){return t&&t(!1)},complete:function(){}}):t&&t(!1)},t.startEntranceMission=function(t){if("undefined"!=typeof tt&&tt&&"function"==typeof tt.startEntranceMission)tt.startEntranceMission({success:function(){console.log("[ttAdapter] jumped to profile sidebar"),t&&t(!0)},fail:function(){return t&&t(!1)},complete:function(){}});else{var e=this.api;if(!this.canUse("startEntranceMission"))return console.log("[ttAdapter] startEntranceMission unavailable on "+this.platformName),void(t&&t(!1));e.startEntranceMission({success:function(){console.log("[ttAdapter] jumped to profile sidebar"),t&&t(!0)},fail:function(){t&&t(!1)},complete:function(){}})}},t.getEntranceMissionReward=function(t){var e=this.api;this.canUse("getEntranceMissionReward")?e.getEntranceMissionReward({success:function(e){return t&&t(!(!e||!e.canReceiveReward))},fail:function(){return t&&t(!1)},complete:function(){}}):t&&t(!1)},t.share=function(t){if("undefined"!=typeof tt&&tt&&"function"==typeof tt.shareAppMessage)try{return void tt.shareAppMessage({query:"from=game_share",success:function(){console.log("[ttAdapter] share ok"),t&&t(!0)},fail:function(e){console.log("[ttAdapter] share fail",e),t&&t(!1)},complete:function(){}})}catch(e){return console.error("[ttAdapter] share exception",e),void(t&&t(!1))}var e=this.api;if(!e||"function"!=typeof e.shareAppMessage)return console.log("[ttAdapter] shareAppMessage unavailable on "+this.platformName),void(t&&t(!1));try{e.shareAppMessage({query:"from=game_share",success:function(){console.log("[ttAdapter] share ok"),t&&t(!0)},fail:function(e){console.log("[ttAdapter] share fail",e),t&&t(!1)},complete:function(){}})}catch(e){console.error("[ttAdapter] share exception",e),t&&t(!1)}},t.shareToStory=function(t){var e=this.api;if(!e||"function"!=typeof e.shareToStory)return console.log("[ttAdapter] shareToStory unavailable on "+this.platformName),void(t&&t(!1));try{e.shareToStory({title:"Pixel Blast",desc:"Can you beat my score? Tap to play!",query:"from=story_share",success:function(){console.log("[ttAdapter] shareToStory ok"),t&&t(!0)},fail:function(e){console.log("[ttAdapter] shareToStory fail",e),t&&t(!1)},complete:function(){}})}catch(e){console.error("[ttAdapter] shareToStory exception",e),t&&t(!1)}},t.setupCopyUrl=function(){var t=this.api;if(t&&"function"==typeof t.onCopyUrl)try{t.onCopyUrl((function(){return{title:"Pixel Blast",desc:"Can you beat my score? Tap to play!",query:"from=copy_url"}}))}catch(t){}},t.simulate=function(t,e){setTimeout((function(){return t&&t(e)}),1200)},e(t,null,[{key:"api",get:function(){return"undefined"!=typeof TTMinis&&TTMinis.game?TTMinis.game:"undefined"!=typeof wx?wx:null}},{key:"platformName",get:function(){return"undefined"!=typeof TTMinis&&TTMinis.game?"tiktok":"undefined"!=typeof wx?"wechat":"browser"}},{key:"isMiniGameRuntime",get:function(){return null!==this.api}},{key:"rawApi",get:function(){return this.api}}]),t}());o._RF.pop()}}}));

System.register("chunks:///_virtual/UIKit.ts",["cc","./Constants.ts"],(function(o){var l,i,e,r,t,n,a,c;return{setters:[function(o){l=o.cclegacy,i=o.Color,e=o.Node,r=o.Layers,t=o.UITransform,n=o.Label,a=o.Graphics},function(o){c=o.hexToRGB}],execute:function(){function F(o,l){void 0===l&&(l=255);var e=c(o),r=e[0],t=e[1],n=e[2];return new i(r,t,n,l)}function f(o,l,i,n,a,c){var F=new e(l);F.layer=r.Enum.UI_2D;var f=F.addComponent(t);return f.setContentSize(a,c),f.setAnchorPoint(.5,.5),F.setPosition(i,n,0),o.addChild(F),F}function u(o,l,i,e,r,t,a,c,F,u,v){void 0===c&&(c=120),void 0===F&&(F=40),void 0===v&&(v=2);var d=f(o,l,t,a,c,F).addComponent(n);return d.string=i,d.fontSize=e,d.lineHeight=e+2,d.color=r,d.overflow=0,d.isBold=!0,u&&(d.outlineColor=u,d.outlineWidth=v,d.enableOutline=!0),d}function v(o){var l;return null!=(l=o.getComponent(a))?l:o.addComponent(a)}function d(o,l,i,e,r,t){var n=v(o);n.clear(),n.fillColor=r,n.roundRect(-l/2,-i/2,l,i,e),n.fill(),t&&(n.strokeColor=t,n.lineWidth=2,n.roundRect(-l/2,-i/2,l,i,e),n.stroke())}o({col:F,drawAnimalIcon:function(o,l,i,e){var r=v(o);r.clear();var t=l/2;r.fillColor=F(i),r.roundRect(-t,-t,l,l,.22*l),r.fill(),r.strokeColor=F("#FFFFFF",130),r.lineWidth=2,r.roundRect(-t,-t,l,l,.22*l),r.stroke(),r.fillColor=F("#FFFFFF",220),0===e?(r.circle(.5*-t,.5*t,.26*t),r.fill(),r.circle(.5*t,.5*t,.26*t),r.fill()):1===e?(r.moveTo(.72*-t,.24*t),r.lineTo(.5*-t,.8*t),r.lineTo(.2*-t,.3*t),r.close(),r.fill(),r.moveTo(.72*t,.24*t),r.lineTo(.5*t,.8*t),r.lineTo(.2*t,.3*t),r.close(),r.fill()):2===e?(r.roundRect(.5*-t,.1*t,.28*t,.9*t,.12*t),r.fill(),r.roundRect(.22*t,.1*t,.28*t,.9*t,.12*t),r.fill()):(r.circle(0,.35*t,.55*t),r.fill());r.fillColor=F("#FFFFFF",235),r.circle(0,.05*-t,.5*t),r.fill(),r.fillColor=F("#2B2F45"),r.circle(.2*-t,0,.09*t),r.fill(),r.circle(.2*t,0,.09*t),r.fill(),r.strokeColor=F("#2B2F45"),r.lineWidth=1.5,r.arc(0,.12*-t,.16*t,.15*Math.PI,.85*Math.PI,!1),r.stroke()},drawBoostIcon:function(o,l,i,e){var r=v(o);r.clear();var t=F(e);r.fillColor=t,r.circle(0,0,l),r.fill(),r.strokeColor=F("#FFFFFF",150),r.lineWidth=2.5,r.circle(0,0,l),r.stroke(),r.fillColor=F("#FFFFFF",55),r.arc(0,0,.78*l,.55*Math.PI,1.45*Math.PI,!1),r.lineTo(0,0),r.close(),r.fill();var n=F("#FFFFFF");r.strokeColor=n,r.fillColor=n,r.lineWidth=Math.max(3,.16*l);var a=.5*l;0===i?(r.moveTo(.35*a,.72*l),r.lineTo(.5*-a,.12*a),r.lineTo(.05*a,.12*a),r.lineTo(.35*-a,.72*-l),r.lineTo(.6*a,.08*-a),r.lineTo(.05*a,.08*-a),r.close(),r.fill()):1===i?(r.moveTo(-a,0),r.lineTo(a,0),r.moveTo(0,-a),r.lineTo(0,a),r.stroke()):2===i?(r.fillColor=n,r.circle(.25*-a,.35*a,.28*a),r.fill(),r.lineWidth=Math.max(2.5,.13*l),r.moveTo(.25*-a,.2*a),r.quadraticCurveTo(.15*a,.15*-a,.55*a,.55*-a),r.stroke()):(r.lineWidth=Math.max(2.5,.13*l),r.moveTo(-a,.5*-a),r.lineTo(a,.5*a),r.moveTo(-a,.5*a),r.lineTo(a,.5*-a),r.stroke(),r.fillColor=n,r.circle(a,.5*a,.22*a),r.fill(),r.circle(a,.5*-a,.22*a),r.fill())},drawDroplet:function(o,l,i){var e=v(o);e.clear(),e.fillColor=i,e.moveTo(0,.5*l),e.quadraticCurveTo(.45*l,0,.28*l,.22*-l),e.quadraticCurveTo(0,.5*-l,.28*-l,.22*-l),e.quadraticCurveTo(.45*-l,0,0,.5*l),e.fill(),e.fillColor=F("#FFFFFF",140),e.circle(.08*-l,.05*-l,.07*l),e.fill()},drawGear:function(o,l,i){var e=v(o);e.clear(),e.fillColor=i;for(var r=l,t=.74*l,n=0;n<8;n++){var a=n/8*Math.PI*2,c=(n+.5)/8*Math.PI*2,f=(n+1)/8*Math.PI*2;e.moveTo(Math.cos(a)*t,Math.sin(a)*t),e.lineTo(Math.cos(a+.12)*r,Math.sin(a+.12)*r),e.lineTo(Math.cos(c)*r,Math.sin(c)*r),e.lineTo(Math.cos(c+.12)*t,Math.sin(c+.12)*t),e.lineTo(Math.cos(f)*t,Math.sin(f)*t),e.fill()}e.fillColor=F("#FFFFFF",220),e.circle(0,0,.34*l),e.fill()},drawSlotWell:function(o,l,i){void 0===i&&(i=!1);var e=v(o);e.clear(),e.fillColor=F(i?"#3E3A56":"#4A4568"),e.circle(0,0,l),e.fill(),e.fillColor=F(i?"#34304B":"#3D3857"),e.circle(0,0,.92*l),e.fill(),e.fillColor=F(i?"#2B2740":"#302B47"),e.circle(0,0,.8*l),e.fill(),e.fillColor=F("#242037"),e.circle(0,0,.68*l),e.fill(),e.strokeColor=F("#9A90C0",i?30:62),e.lineWidth=2,e.arc(0,0,.88*l,.15*Math.PI,.85*Math.PI,!1),e.stroke()},drawUnlockBadge:function(o,l){var i=v(o);i.clear();var e=l;i.fillColor=F("#15151C"),i.circle(0,0,e),i.fill(),i.strokeColor=F("#FFFFFF",80),i.lineWidth=1.8,i.circle(0,0,e),i.stroke(),i.fillColor=F("#FFFFFF");var r=.44*e;i.moveTo(.55*-r,-r),i.lineTo(.95*r,0),i.lineTo(.55*-r,r),i.close(),i.fill()},fillAmmoFace:function(o,l,e,r){void 0===r&&(r=!1);var t=v(o);t.clear();var n=.86*l,a=.82*l,c=.24*l,f=-n/2,u=n/2,d=a/2,T=-a/2,s=function(){t.moveTo(f+c,d),t.lineTo(u-c,d),t.quadraticCurveTo(u,d,u,d-c),t.lineTo(u,T+c),t.quadraticCurveTo(u,T,u-c,T),t.lineTo(f+c,T),t.quadraticCurveTo(f,T,f,T+c),t.lineTo(f,d-c),t.quadraticCurveTo(f,d,f+c,d),t.close()};t.fillColor=e,s(),t.fill();var C=.32*n,h=d-.01*l,m=.075*l,M=.085*l;t.fillColor=e,t.moveTo(f+C-M,h+.02*l),t.quadraticCurveTo(f+C-.5*M,h+m,f+C,h+.85*m),t.quadraticCurveTo(f+C+.6*M,h+.6*m,f+C+M,h-.1*m),t.close(),t.fill(),t.moveTo(u-C-M,h-.1*m),t.quadraticCurveTo(u-C-.6*M,h+.6*m,u-C,h+.85*m),t.quadraticCurveTo(u-C+.5*M,h+m,u-C+M,h+.02*l),t.close(),t.fill(),t.strokeColor=F(r?"#FFF4D6":"#FFFFFF"),t.lineWidth=.075*l,t.lineJoin=t.lineCap="round",s(),t.stroke(),t.lineWidth=.055*l,t.moveTo(f+C-M,h+.02*l),t.quadraticCurveTo(f+C-.5*M,h+m,f+C,h+.85*m),t.quadraticCurveTo(f+C+.6*M,h+.6*m,f+C+M,h-.1*m),t.stroke(),t.moveTo(u-C-M,h-.1*m),t.quadraticCurveTo(u-C-.6*M,h+.6*m,u-C,h+.85*m),t.quadraticCurveTo(u-C+.5*M,h+m,u-C+M,h+.02*l),t.stroke(),t.strokeColor=new i(Math.max(0,Math.round(.45*e.r)),Math.max(0,Math.round(.45*e.g)),Math.max(0,Math.round(.45*e.b)),220),t.lineWidth=.05*l;var k=T+.2*l;t.moveTo(.17*-n,k+.06*l),t.quadraticCurveTo(0,k-.1*l,.17*n,k+.06*l),t.stroke(),t.fillColor=F("#FFFFFF",46),t.moveTo(f+c,d-.09*l),t.lineTo(u-c,d-.09*l),t.lineTo(u-1.6*c,d-.17*l),t.lineTo(f+1.6*c,d-.17*l),t.close(),t.fill()},fillCircle:function(o,l,i,e,r){void 0===r&&(r=2);var t=v(o);t.clear(),t.fillColor=i,t.circle(0,0,l),t.fill(),e&&(t.strokeColor=e,t.lineWidth=r,t.circle(0,0,l),t.stroke())},fillRoundRect:d,graphicsOf:v,makeButton:function(o,l,i,r,t,n,a,c,v){void 0===v&&(v="#4DA8FF");var T=f(o,l,r,t,n,a);return d(T,n,a,Math.min(14,a/2),F(v),F("#FFFFFF",90)),u(f(T,l+"Text",0,0,n,a),l+"Label",i,Math.min(18,.42*a),F("#FFFFFF"),0,0,n,a),T.on(e.EventType.TOUCH_END,(function(){return c()}),T),T},makeLabel:u,makeNode:f,show:function(o,l){o.active=l}}),l._RF.push({},"7d1b3SM/lxaU15RvVEjfDSW","UIKit",void 0),l._RF.pop()}}}));

System.register("chunks:///_virtual/Visibility.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(t){var a,e;return{setters:[function(t){a=t.createForOfIteratorHelperLoose},function(t){e=t.cclegacy}],execute:function(){function r(t,a,e){return 1024*(1024*(t+512)+(a+512))+(e+512)}t("voxelKey",r),e._RF.push({},"31394V2GeSZ2bErGa9A+CSK","Visibility",void 0);t("Visibility",function(){function t(){}return t.compute=function(e,i,n){void 0===n&&(n=40);for(var o,u=new Set,c=8,s=a(e);!(o=s()).done;){var l=o.value;l.alive&&(u.add(r(l.x,l.y,l.z)),c=Math.max(c,Math.abs(l.x),Math.abs(l.y),Math.abs(l.z)))}for(var h,d=new Set,f=Math.min(n,2*c+2),v=a(e);!(h=v()).done;){var y=h.value;y.alive&&(t.isOccluded(y.x,y.y,y.z,i,u,f)||d.add(y.id))}return d},t.isOccluded=function(t,a,e,i,n,o){for(var u=i.x>0?1:i.x<0?-1:0,c=i.y>0?1:i.y<0?-1:0,s=i.z>0?1:i.z<0?-1:0,l=u?Math.abs(1/i.x):1/0,h=c?Math.abs(1/i.y):1/0,d=s?Math.abs(1/i.z):1/0,f=u?.5*l:1/0,v=c?.5*h:1/0,y=s?.5*d:1/0,M=t,b=a,x=e,z=0;z<o;z++)if(f<=v&&f<=y?(M+=u,f+=l):v<=y?(b+=c,v+=h):(x+=s,y+=d),n.has(r(M,b,x)))return!0;return!1},t.worldToLocalDir=function(t,a,e){var r=-a*Math.PI/180,i=-e*Math.PI/180,n=Math.cos(r),o=Math.sin(r),u=Math.cos(i),c=Math.sin(i),s=t.x,l=t.y*u-t.z*c,h=t.y*c+t.z*u;return{x:s*n+h*o,y:l,z:-s*o+h*n}},t}());e._RF.pop()}}}));

System.register("chunks:///_virtual/VoxelFigure.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Constants.ts","./Visibility.ts","./VoxelRenderer.ts"],(function(n){var __mods={};function __req(s){var k=s.split("/").pop().replace(/\.ts$/,"");var map={"rollupPluginModLoBabelHelpers.js":0,"cc":1,"Constants":2,"Visibility":3,"VoxelRenderer":4};return __mods[map[k]];}return{setters:[function(m){__mods[0]=m;},function(m){__mods[1]=m;},function(m){__mods[2]=m;},function(m){__mods[3]=m;},function(m){__mods[4]=m;}],execute:function(){

/**
 * 体素造型：自动缓慢自转 + 手指 360° 拖动接管 + 可见性刷新 + 同色目标选择。
 */
const cc_1 = __req("cc");
const Constants_1 = __req("../core/Constants");
const Visibility_1 = __req("./Visibility");
const VoxelRenderer_1 = __req("./VoxelRenderer");
class VoxelFigure {
    get freeSpinUnlocked() { return this._freeSpinUnlocked; }
    set freeSpinUnlocked(_v) { }
    constructor(parent) {
        this.yaw = -24; // 绕竖轴 3/4 视角，露出白腹与侧面
        this.pitch = -14; // 略微俯视
        this.roll = -22; // 绕视线轴倾斜：头左下、尾右上（参考图同款斜置）
        this.dragging = false;
        this.autoSpin = true;
        /**
         * v6.0 骨头1+5：自由旋转免费开放。
         * 旧实现锁在广告后、每关重置，但自转一圈 22.5 秒 > 判负窗口 12 秒 →
         * 免费玩家看漏背面必输。现改为恒 true：拖动直接生效；Controller 的
         * `freeSpinUnlocked = false`（每关重置）与 onFreeSpin 广告入口读到的也是 true，
         * 于是点旋转按钮只提示"已可拖动"、不再弹广告（广告钩子降级为增强项，不再卖基础操作）。
         * 用 getter/setter 忽略外部赋值，避免改 @ccclass 的 GameController3D（整块替换会丢元数据）。
         */
        this._freeSpinUnlocked = true;
        this.visTimer = 0;
        this.spinT = 0;
        /**
         * 横向长条造型（鲸鱼）= round：绕竖轴整圈转，两面都有眼，侧面也认得出。
         * 正面萌宠造型（小鸡/花/猫等）= 只在 +Z 面有五官，整圈转会变成一面纯色墙、五官消失。
         * 这类做 ±38° 往来摆动（始终露正面五官）+ 轻微上下浮动，视觉上一直在动但认得出是谁。
         */
        this.round = false;
        this.baseYaw = 0;
        this.euler = new cc_1.Vec3();
        this.invRot = new cc_1.Quat();
        this.viewDir = new cc_1.Vec3();
        this.root = new cc_1.Node('VoxelFigure');
        this.root.setPosition(Constants_1.WORLD.FIGURE_CENTER[0], Constants_1.WORLD.FIGURE_CENTER[1], Constants_1.WORLD.FIGURE_CENTER[2]);
        this.root.layer = cc_1.Layers.Enum.DEFAULT;
        parent.addChild(this.root);
        this.renderer = new VoxelRenderer_1.VoxelRenderer(this.root);
        this.applyRotation();
    }
    setVoxels(voxels) {
        // 自适应 cell：最长轴映射到约 5.4 世界单位（相机可见宽约 8.25 → 占屏 ~65%，贴近参考实拍）。
        // 用户 2026-11-24 发参考视频实拍要求完全对齐：鲸鱼恢复较大体量、斜 3/4 躺姿。
        if (voxels.length) {
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
            for (const v of voxels) {
                minX = Math.min(minX, v.x);
                maxX = Math.max(maxX, v.x);
                minY = Math.min(minY, v.y);
                maxY = Math.max(maxY, v.y);
                minZ = Math.min(minZ, v.z);
                maxZ = Math.max(maxZ, v.z);
            }
            const sx = maxX - minX, sy = maxY - minY, sz = maxZ - minZ;
            const span = Math.max(sx, sy, sz, 1);
            this.renderer.cell = Math.min(0.42, 5.4 / span);
            // 横向长条=鲸鱼：整圈转 + 斜 3/4 露白腹（两面都有眼，侧面也认得出）
            this.round = sx > sy * 1.4 && sx > sz * 1.4;
            if (this.round) {
                this.yaw = -24;
                this.pitch = -14;
                this.roll = -22;
            }
            else {
                // 正面萌宠：五官在 +Z，正面朝相机，只做小幅摆动
                this.yaw = 0;
                this.pitch = -8;
                this.roll = 0;
                this.baseYaw = 0;
            }
            this.spinT = 0;
        }
        this.renderer.setVoxels(voxels);
    }
    update(dt, state) {
        if (this.autoSpin && !this.dragging) {
            // 用户规则：不要左右摆动，统一顺时针整圈转动（所有造型一致）。
            // 绕竖轴 yaw 递增 = 从镜头看顺时针；pitch 固定轻微俯视，不再上下浮动。
            // v6.0 骨头1：卡死判负计时一旦启动（stallTimer>0），说明当前可见面找不到任何
            // 可打同色块。此时把自转加速 3 倍（22.5s→7.5s 一圈），让背面目标在 12s 判负
            // 窗口内转出来被 pickTarget 找到，避免"看漏背面就输"。stallTimer 归零后恢复常速。
            const stalled = state.stallTimer > 0;
            const spin = Constants_1.WORLD.FIGURE_SPIN * (stalled ? 3 : 1);
            this.yaw += spin * dt;
            if (this.yaw > 360)
                this.yaw -= 360;
            this.spinT += dt;
        }
        this.applyRotation();
        this.renderer.update(dt);
        // 可见性是全场最重的计算：自转每帧只变 0.15°，没必要每帧重算
        this.visTimer += dt;
        if (this.visTimer >= 0.12 || this.dragging) {
            this.visTimer = 0;
            this.refreshVisibility(state);
        }
    }
    applyRotation() {
        this.euler.set(this.pitch, this.yaw, this.roll);
        this.root.setRotationFromEuler(this.euler);
    }
    /** 拖动临时接管旋转；松手后恢复自转（无暂停开关，规格书 2.1） */
    drag(dx, dy) {
        this.yaw += dx * 0.45;
        this.pitch = Math.max(-80, Math.min(80, this.pitch + dy * 0.45));
        if (!this.round)
            this.baseYaw = this.yaw; // 萌宠松手后从玩家放的位置继续摆动
        this.applyRotation();
    }
    refreshVisibility(state) {
        if (!state.voxels.length)
            return;
        // 用节点真实的四元数逆变换视线方向，自动涵盖 yaw/pitch/roll 与引擎欧拉角顺序。
        // 旧写法只按 yaw/pitch 手算，鲸鱼带 roll=-22 时可见集合与画面不一致 →
        // 玩家看到同色块却打不到。这里从渲染用的同一个旋转取值，判定与画面严格一致。
        cc_1.Quat.invert(this.invRot, this.root.rotation);
        this.viewDir.set(0, -0.124, 0.992);
        cc_1.Vec3.transformQuat(this.viewDir, this.viewDir, this.invRot);
        state.visibleIds = Visibility_1.Visibility.compute(state.voxels, {
            x: this.viewDir.x, y: this.viewDir.y, z: this.viewDir.z,
        });
    }
    /**
     * 最外层 + 离炮位最近：可见同色块中，y 小 / z 大 / 靠近中轴者优先。
     * exclude = 已被其它炮位锁定（子弹在途）的块 id：必须跳过，否则多个同色炮位
     * 会抢同一块 → 第二个始终被 reserved 挡成 blocked（用户反馈"同色只能上一个"）。
     */
    pickTarget(state, color, exclude) {
        let best = null;
        let bestD = Infinity;
        for (const v of state.voxels) {
            if (!v.alive || v.color !== color || !state.visibleIds.has(v.id))
                continue;
            if (exclude && exclude.has(v.id))
                continue;
            const d = Math.pow((v.y + 14), 2) + Math.pow((v.z - 14), 2) * 0.7 + Math.pow(v.x, 2) * 0.25;
            if (d < bestD) {
                bestD = d;
                best = v;
            }
        }
        return best;
    }
    /** 体素局部坐标 → 世界坐标（子弹目标点），与渲染使用同一个自适应 cell */
    worldPosition(v, out) {
        const cell = this.renderer.cell;
        out.set(v.x * cell, v.y * cell, v.z * cell);
        cc_1.Vec3.transformQuat(out, out, this.root.worldRotation);
        out.add(this.root.worldPosition);
        return out;
    }
    destroy() { this.renderer.destroy(); this.root.destroy(); }
}
VoxelFigure = VoxelFigure;
n("VoxelFigure",VoxelFigure);}}}));System.register("chunks:///_virtual/VoxelRenderer.ts",["./rollupPluginModLoBabelHelpers.js","cc","./ArtAssets.ts","./Constants.ts","./Visibility.ts"],(function(e){var t,i,r,n,s,o,a,h,l,u,d,c,p,f,m;return{setters:[function(e){t=e.createForOfIteratorHelperLoose,i=e.createClass},function(e){r=e.cclegacy,n=e.Material,s=e.Color,o=e.utils,a=e.Vec3,h=e.Node,l=e.Layers,u=e.MeshRenderer},function(e){d=e.ArtAssets},function(e){c=e.hexToRGB,p=e.colorOf,f=e.shade},function(e){m=e.voxelKey}],execute:function(){r._RF.push({},"e3612mqFiE72YV/4AKLgwI7","VoxelRenderer",void 0);var v=[{n:[1,0,0],light:.78,corners:[[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5],[.5,-.5,.5]]},{n:[-1,0,0],light:.52,corners:[[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5],[-.5,-.5,-.5]]},{n:[0,1,0],light:1.22,corners:[[-.5,.5,-.5],[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5]]},{n:[0,-1,0],light:.38,corners:[[-.5,-.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5]]},{n:[0,0,1],light:1.02,corners:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],light:.66,corners:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}];e("VoxelRenderer",function(){function e(e){this.renderer=void 0,this.material=null,this.mesh=null,this.voxels=[],this.dirty=!1,this.timer=0,this.node=void 0,this.cell=.14,this.artApplied=!1,this.node=new h("VoxelMesh"),this.node.layer=l.Enum.DEFAULT,e.addChild(this.node),this.renderer=this.node.addComponent(u),this.initMaterial(null)}var r=e.prototype;return r.initMaterial=function(e){var t=this.material,i=new n;e?(i.initialize({effectName:"builtin-unlit",defines:{USE_VERTEX_COLOR:!0,USE_TEXTURE:!0}}),i.setProperty("mainTexture",e)):i.initialize({effectName:"builtin-unlit",defines:{USE_VERTEX_COLOR:!0}}),i.setProperty("mainColor",new s(255,255,255,255)),this.renderer.setMaterial(i,0),this.material=i,t&&t!==i&&t.destroy()},r.applyArt=function(){if(!this.artApplied){var e=d.candyTexture();e&&(this.artApplied=!0,this.initMaterial(e),this.markDirty(),this.rebuild())}},r.setVoxels=function(e){this.voxels=e,this.markDirty(),this.rebuild()},r.markDirty=function(){this.dirty=!0},r.update=function(e){this.dirty&&(this.timer+=e,this.timer<1/8||(this.timer=0,this.rebuild()))},r.rebuild=function(){if(this.dirty=!1,this.voxels.length){for(var e,i=[],r=[],n=[],s=[],h=[],l=this.cell,u=l*(this.artApplied?.99:.94),d=[.4,.76,.51],y=0,x=function(e,t,o,a,l,c,p){var m=0!==e.n[0]?1:0,v=0!==e.n[1]||0!==e.n[0]?2:1,x=0===m?[1,0,0]:1===m?[0,1,0]:[0,0,1],M=0===v?[1,0,0]:1===v?[0,1,0]:[0,0,1],g=.14,A=d[0],E=d[1],R=d[2]+1,V=Math.hypot(A,E,R)||1,w=f(a,e.light-1+o),b=function(t,o){var a=o?.8:1,h=[t[0]*a+e.n[0]*(o?g:0),t[1]*a+e.n[1]*(o?g:0),t[2]*a+e.n[2]*(o?g:0)],f=e.n[0],b=e.n[1],C=e.n[2];if(!o){var T=.86;f+=x[0]*t[m]*T+M[0]*t[v]*T,b+=x[1]*t[m]*T+M[1]*t[v]*T,C+=x[2]*t[m]*T+M[2]*t[v]*T;var _=Math.hypot(f,b,C)||1;f/=_,b/=_,C/=_}var L=.93+.35*Math.max(0,f*d[0]+b*d[1]+C*d[2])+.32*Math.pow(Math.max(0,(f*A+b*E+C*R)/V),16);return i.push(l+h[0]*u,c+h[1]*u,p+h[2]*u),r.push(f,b,C),n.push(Math.min(1,w[0]*L/255),Math.min(1,w[1]*L/255),Math.min(1,w[2]*L/255),1),s.push(.25,o?.5:.12),y++},C=t.map((function(e){return b(e,!1)})),T=t.map((function(e){return b(e,!0)}));h.push(T[0],T[1],T[2],T[0],T[2],T[3]);for(var _=0;_<4;_++){var L=(_+1)%4;h.push(C[_],C[L],T[L],C[_],T[L],T[_])}},M=new Set,g=t(this.voxels);!(e=g()).done;){var A=e.value;A.alive&&M.add(m(A.x,A.y,A.z))}for(var E,R=new Map,V=t(this.voxels);!(E=V()).done;){var w=E.value;if(w.alive){if(this.artApplied&&"eye"===w.feature&&w.eyeId){var b=R.get(w.eyeId);b?b.push(w):R.set(w.eyeId,[w])}for(var C=c(p(w.color).hex),T=w.x*l,_=w.y*l,L=w.z*l,O=0;O<v.length;O++){var k=v[O],z=k.n;M.has(m(w.x+z[0],w.y+z[1],w.z+z[2]))||x(k,k.corners,0,C,T,_,L)}}}this.artApplied;var F=o.createMesh({positions:i,normals:r,colors:n,uvs:s,indices:h,minPosition:new a(-100,-100,-100),maxPosition:new a(100,100,100)});this.renderer.mesh=F,this.mesh&&this.mesh!==F&&this.mesh.destroy(),this.mesh=F}},r.destroy=function(){var e,t;null==(e=this.mesh)||e.destroy(),null==(t=this.material)||t.destroy(),this.node.destroy()},i(e,[{key:"root",get:function(){return this.node}}]),e}());r._RF.pop()}}}));

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});
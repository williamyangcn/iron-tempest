var ironEngine=(()=>{var sf=Object.defineProperty;var E1=Object.getOwnPropertyDescriptor;var A1=Object.getOwnPropertyNames;var C1=Object.prototype.hasOwnProperty;var Uc=(s,t)=>()=>(s&&(t=s(s=0)),t);var to=(s,t)=>{for(var e in t)sf(s,e,{get:t[e],enumerable:!0})},R1=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of A1(t))!C1.call(s,i)&&i!==e&&sf(s,i,{get:()=>t[i],enumerable:!(n=E1(t,i))||n.enumerable});return s};var I1=s=>R1(sf({},"__esModule",{value:!0}),s);var Hg={};to(Hg,{default:()=>QM});var QM,Gg=Uc(()=>{QM=window.ironPack.image("metal_plate.webp")});var Wg={};to(Wg,{default:()=>t3});var t3,Xg=Uc(()=>{t3=window.ironPack.image("rusty_metal_02.webp")});var qg={};to(qg,{default:()=>e3});var e3,Yg=Uc(()=>{e3=window.ironPack.image("armor-wear.webp")});var Zg={};to(Zg,{default:()=>n3});var n3,$g=Uc(()=>{n3=window.ironPack.image("stowage.webp")});var M3={};to(M3,{createView:()=>y3});var As={};to(As,{ACESFilmicToneMapping:()=>Wl,AddEquation:()=>xs,AddOperation:()=>wd,AdditiveAnimationBlendMode:()=>zu,AdditiveBlending:()=>ui,AgXToneMapping:()=>Rd,AlphaFormat:()=>Nu,AlwaysCompare:()=>Yd,AlwaysDepth:()=>Ol,AlwaysStencilFunc:()=>wh,AmbientLight:()=>Tl,AnimationAction:()=>Nl,AnimationClip:()=>js,AnimationLoader:()=>Hh,AnimationMixer:()=>tu,AnimationObjectGroup:()=>Qh,AnimationUtils:()=>Vh,ArcCurve:()=>Ka,ArrayCamera:()=>Dl,ArrowHelper:()=>bu,AttachedBindMode:()=>bh,Audio:()=>Ul,AudioAnalyser:()=>jh,AudioContext:()=>$o,AudioListener:()=>Jh,AudioLoader:()=>Zh,AxesHelper:()=>wu,BackSide:()=>vn,BasicDepthPacking:()=>Od,BasicShadowMap:()=>Hm,BatchedMesh:()=>Wa,Bone:()=>Uo,BooleanKeyframeTrack:()=>$i,Box2:()=>hu,Box3:()=>hn,Box3Helper:()=>Mu,BoxGeometry:()=>Je,BoxHelper:()=>yu,BufferAttribute:()=>Ee,BufferGeometry:()=>me,BufferGeometryLoader:()=>Pl,ByteType:()=>Du,Cache:()=>Ci,Camera:()=>Er,CameraHelper:()=>vu,CanvasTexture:()=>Yi,CapsuleGeometry:()=>Za,CatmullRomCurve3:()=>Dr,CineonToneMapping:()=>Ad,CircleGeometry:()=>$a,ClampToEdgeWrapping:()=>li,Clock:()=>Ll,Color:()=>Gt,ColorKeyframeTrack:()=>Yo,ColorManagement:()=>Pe,CompressedArrayTexture:()=>Oh,CompressedCubeTexture:()=>zh,CompressedTexture:()=>Rr,CompressedTextureLoader:()=>Gh,ConeGeometry:()=>Zi,ConstantAlphaFactor:()=>Md,ConstantColorFactor:()=>vd,Controls:()=>Eu,CubeCamera:()=>Ba,CubeReflectionMapping:()=>es,CubeRefractionMapping:()=>Ts,CubeTexture:()=>Ws,CubeTextureLoader:()=>Wh,CubeUVReflectionMapping:()=>Br,CubicBezierCurve:()=>Bo,CubicBezierCurve3:()=>ja,CubicInterpolant:()=>yl,CullFaceBack:()=>Cu,CullFaceFront:()=>id,CullFaceFrontBack:()=>Vm,CullFaceNone:()=>nd,Curve:()=>ei,CurvePath:()=>tl,CustomBlending:()=>rd,CustomToneMapping:()=>Cd,CylinderGeometry:()=>qn,Cylindrical:()=>lu,Data3DTexture:()=>wr,DataArrayTexture:()=>br,DataTexture:()=>Tn,DataTextureLoader:()=>Xh,DataUtils:()=>Ah,DecrementStencilOp:()=>Qm,DecrementWrapStencilOp:()=>e0,DefaultLoadingManager:()=>ep,DepthFormat:()=>yr,DepthStencilFormat:()=>Vr,DepthTexture:()=>qs,DetachedBindMode:()=>Pd,DirectionalLight:()=>ji,DirectionalLightHelper:()=>_u,DiscreteInterpolant:()=>Ml,DodecahedronGeometry:()=>Ir,DoubleSide:()=>Rn,DstAlphaFactor:()=>pd,DstColorFactor:()=>gd,DynamicCopyUsage:()=>m0,DynamicDrawUsage:()=>Ec,DynamicReadUsage:()=>f0,EdgesGeometry:()=>Ja,EllipseCurve:()=>Pr,EqualCompare:()=>Gd,EqualDepth:()=>kl,EqualStencilFunc:()=>r0,EquirectangularReflectionMapping:()=>er,EquirectangularRefractionMapping:()=>jo,Euler:()=>un,EventDispatcher:()=>hi,ExternalTexture:()=>No,ExtrudeGeometry:()=>sl,FileLoader:()=>xi,Float16BufferAttribute:()=>Lh,Float32BufferAttribute:()=>ae,FloatType:()=>Xn,Fog:()=>za,FogExp2:()=>Cr,FramebufferTexture:()=>Bh,FrontSide:()=>Xi,Frustum:()=>Ms,FrustumArray:()=>Ga,GLBufferAttribute:()=>ru,GLSL1:()=>x0,GLSL3:()=>Vu,GreaterCompare:()=>Wd,GreaterDepth:()=>Hl,GreaterEqualCompare:()=>qd,GreaterEqualDepth:()=>Vl,GreaterEqualStencilFunc:()=>c0,GreaterStencilFunc:()=>a0,GridHelper:()=>gu,Group:()=>en,HalfFloatType:()=>ns,HemisphereLight:()=>ws,HemisphereLightHelper:()=>mu,IcosahedronGeometry:()=>Fr,ImageBitmapLoader:()=>Yh,ImageLoader:()=>Ki,ImageUtils:()=>Na,IncrementStencilOp:()=>jm,IncrementWrapStencilOp:()=>t0,InstancedBufferAttribute:()=>zn,InstancedBufferGeometry:()=>Il,InstancedInterleavedBuffer:()=>su,InstancedMesh:()=>En,Int16BufferAttribute:()=>Ph,Int32BufferAttribute:()=>Dh,Int8BufferAttribute:()=>Ch,IntType:()=>ql,InterleavedBuffer:()=>Xs,InterleavedBufferAttribute:()=>vs,Interpolant:()=>Zs,InterpolateDiscrete:()=>To,InterpolateLinear:()=>Fa,InterpolateSmooth:()=>Ra,InterpolationSamplingMode:()=>y0,InterpolationSamplingType:()=>v0,InvertStencilOp:()=>n0,KeepStencilOp:()=>zs,KeyframeTrack:()=>Yn,LOD:()=>ka,LatheGeometry:()=>rl,Layers:()=>Tr,LessCompare:()=>Hd,LessDepth:()=>zl,LessEqualCompare:()=>ku,LessEqualDepth:()=>Hs,LessEqualStencilFunc:()=>o0,LessStencilFunc:()=>s0,Light:()=>Li,LightProbe:()=>Cl,Line:()=>Pi,Line3:()=>uu,LineBasicMaterial:()=>Ke,LineCurve:()=>Oo,LineCurve3:()=>Qa,LineDashedMaterial:()=>vl,LineLoop:()=>Xa,LineSegments:()=>An,LinearFilter:()=>Ge,LinearInterpolant:()=>qo,LinearMipMapLinearFilter:()=>qm,LinearMipMapNearestFilter:()=>Xm,LinearMipmapLinearFilter:()=>fi,LinearMipmapNearestFilter:()=>Qo,LinearSRGBColorSpace:()=>Gs,LinearToneMapping:()=>Td,LinearTransfer:()=>Ao,Loader:()=>Cn,LoaderUtils:()=>Zo,LoadingManager:()=>Qs,LoopOnce:()=>Dd,LoopPingPong:()=>Ud,LoopRepeat:()=>Ld,MOUSE:()=>zm,Material:()=>fn,MaterialLoader:()=>Rl,MathUtils:()=>ii,Matrix2:()=>cu,Matrix3:()=>ye,Matrix4:()=>fe,MaxEquation:()=>cd,Mesh:()=>De,MeshBasicMaterial:()=>Ue,MeshDepthMaterial:()=>Wo,MeshDistanceMaterial:()=>Xo,MeshLambertMaterial:()=>Ys,MeshMatcapMaterial:()=>_l,MeshNormalMaterial:()=>xl,MeshPhongMaterial:()=>ml,MeshPhysicalMaterial:()=>pl,MeshStandardMaterial:()=>Le,MeshToonMaterial:()=>gl,MinEquation:()=>ld,MirroredRepeatWrapping:()=>wo,MixOperation:()=>bd,MultiplyBlending:()=>Iu,MultiplyOperation:()=>Ko,NearestFilter:()=>xn,NearestMipMapLinearFilter:()=>Wm,NearestMipMapNearestFilter:()=>Gm,NearestMipmapLinearFilter:()=>Or,NearestMipmapNearestFilter:()=>Pu,NeutralToneMapping:()=>Id,NeverCompare:()=>Vd,NeverDepth:()=>Bl,NeverStencilFunc:()=>i0,NoBlending:()=>Qi,NoColorSpace:()=>vi,NoToneMapping:()=>ts,NormalAnimationBlendMode:()=>Tc,NormalBlending:()=>Ri,NotEqualCompare:()=>Xd,NotEqualDepth:()=>Gl,NotEqualStencilFunc:()=>l0,NumberKeyframeTrack:()=>$s,Object3D:()=>we,ObjectLoader:()=>qh,ObjectSpaceNormalMap:()=>kd,OctahedronGeometry:()=>Go,OneFactor:()=>ud,OneMinusConstantAlphaFactor:()=>Sd,OneMinusConstantColorFactor:()=>yd,OneMinusDstAlphaFactor:()=>md,OneMinusDstColorFactor:()=>xd,OneMinusSrcAlphaFactor:()=>Ua,OneMinusSrcColorFactor:()=>dd,OrthographicCamera:()=>Ui,PCFShadowMap:()=>tr,PCFSoftShadowMap:()=>sd,PMREMGenerator:()=>Cc,Path:()=>Lr,PerspectiveCamera:()=>Xe,Plane:()=>Ti,PlaneGeometry:()=>We,PlaneHelper:()=>Su,PointLight:()=>Zn,PointLightHelper:()=>pu,Points:()=>qa,PointsMaterial:()=>Fo,PolarGridHelper:()=>xu,PolyhedronGeometry:()=>Ss,PositionalAudio:()=>Kh,PropertyBinding:()=>Be,PropertyMixer:()=>Fl,QuadraticBezierCurve:()=>zo,QuadraticBezierCurve3:()=>ko,Quaternion:()=>cn,QuaternionKeyframeTrack:()=>Js,QuaternionLinearInterpolant:()=>Sl,RED_GREEN_RGTC2_Format:()=>bc,RED_RGTC1_Format:()=>Mc,REVISION:()=>ed,RGBADepthPacking:()=>zd,RGBAFormat:()=>On,RGBAIntegerFormat:()=>Jl,RGBA_ASTC_10x10_Format:()=>mc,RGBA_ASTC_10x5_Format:()=>fc,RGBA_ASTC_10x6_Format:()=>dc,RGBA_ASTC_10x8_Format:()=>pc,RGBA_ASTC_12x10_Format:()=>gc,RGBA_ASTC_12x12_Format:()=>xc,RGBA_ASTC_4x4_Format:()=>sc,RGBA_ASTC_5x4_Format:()=>rc,RGBA_ASTC_5x5_Format:()=>oc,RGBA_ASTC_6x5_Format:()=>ac,RGBA_ASTC_6x6_Format:()=>lc,RGBA_ASTC_8x5_Format:()=>cc,RGBA_ASTC_8x6_Format:()=>hc,RGBA_ASTC_8x8_Format:()=>uc,RGBA_BPTC_Format:()=>_c,RGBA_ETC2_EAC_Format:()=>ic,RGBA_PVRTC_2BPPV1_Format:()=>tc,RGBA_PVRTC_4BPPV1_Format:()=>Ql,RGBA_S3TC_DXT1_Format:()=>na,RGBA_S3TC_DXT3_Format:()=>ia,RGBA_S3TC_DXT5_Format:()=>sa,RGBDepthPacking:()=>Zm,RGBFormat:()=>Bu,RGBIntegerFormat:()=>Ym,RGB_BPTC_SIGNED_Format:()=>vc,RGB_BPTC_UNSIGNED_Format:()=>yc,RGB_ETC1_Format:()=>ec,RGB_ETC2_Format:()=>nc,RGB_PVRTC_2BPPV1_Format:()=>jl,RGB_PVRTC_4BPPV1_Format:()=>Kl,RGB_S3TC_DXT1_Format:()=>ea,RGDepthPacking:()=>$m,RGFormat:()=>Ou,RGIntegerFormat:()=>$l,RawShaderMaterial:()=>dl,Ray:()=>_s,Raycaster:()=>Jo,RectAreaLight:()=>El,RedFormat:()=>Hr,RedIntegerFormat:()=>ta,ReinhardToneMapping:()=>Ed,RenderTarget:()=>Po,RenderTarget3D:()=>eu,RepeatWrapping:()=>Bn,ReplaceStencilOp:()=>Km,ReverseSubtractEquation:()=>ad,RingGeometry:()=>ol,SIGNED_RED_GREEN_RGTC2_Format:()=>wc,SIGNED_RED_RGTC1_Format:()=>Sc,SRGBColorSpace:()=>Ve,SRGBTransfer:()=>Oe,Scene:()=>Ii,ShaderChunk:()=>xe,ShaderLib:()=>Ni,ShaderMaterial:()=>Ye,ShadowMaterial:()=>fl,Shape:()=>Wi,ShapeGeometry:()=>al,ShapePath:()=>Tu,ShapeUtils:()=>gi,ShortType:()=>Lu,Skeleton:()=>Ha,SkeletonHelper:()=>du,SkinnedMesh:()=>Va,Source:()=>Ai,Sphere:()=>on,SphereGeometry:()=>bs,Spherical:()=>au,SphericalHarmonics3:()=>Al,SplineCurve:()=>Vo,SpotLight:()=>wl,SpotLightHelper:()=>fu,Sprite:()=>ys,SpriteMaterial:()=>qi,SrcAlphaFactor:()=>La,SrcAlphaSaturateFactor:()=>_d,SrcColorFactor:()=>fd,StaticCopyUsage:()=>p0,StaticDrawUsage:()=>Co,StaticReadUsage:()=>u0,StereoCamera:()=>$h,StreamCopyUsage:()=>g0,StreamDrawUsage:()=>h0,StreamReadUsage:()=>d0,StringKeyframeTrack:()=>Ji,SubtractEquation:()=>od,SubtractiveBlending:()=>Ru,TOUCH:()=>km,TangentSpaceNormalMap:()=>Es,TetrahedronGeometry:()=>ll,Texture:()=>nn,TextureLoader:()=>Di,TextureUtils:()=>Au,Timer:()=>ou,TimestampQuery:()=>_0,TorusGeometry:()=>Nr,TorusKnotGeometry:()=>cl,Triangle:()=>Ei,TriangleFanDrawMode:()=>Bd,TriangleStripDrawMode:()=>Nd,TrianglesDrawMode:()=>Fd,TubeGeometry:()=>hl,UVMapping:()=>Xl,Uint16BufferAttribute:()=>Do,Uint32BufferAttribute:()=>Lo,Uint8BufferAttribute:()=>Rh,Uint8ClampedBufferAttribute:()=>Ih,Uniform:()=>nu,UniformsGroup:()=>iu,UniformsLib:()=>oe,UniformsUtils:()=>jd,UnsignedByteType:()=>ni,UnsignedInt101111Type:()=>Fu,UnsignedInt248Type:()=>kr,UnsignedInt5999Type:()=>Uu,UnsignedIntType:()=>_i,UnsignedShort4444Type:()=>Yl,UnsignedShort5551Type:()=>Zl,UnsignedShortType:()=>zr,VSMShadowMap:()=>Fi,Vector2:()=>Ot,Vector3:()=>L,Vector4:()=>Ae,VectorKeyframeTrack:()=>Ks,VideoFrameTexture:()=>Nh,VideoTexture:()=>Ya,WebGL3DRenderTarget:()=>Eh,WebGLArrayRenderTarget:()=>Th,WebGLCoordinateSystem:()=>ti,WebGLCubeRenderTarget:()=>Oa,WebGLRenderTarget:()=>_n,WebGLRenderer:()=>Rc,WebGLUtils:()=>rg,WebGPUCoordinateSystem:()=>Mr,WebXRController:()=>Ar,WireframeGeometry:()=>ul,WrapAroundEnding:()=>Eo,ZeroCurvatureEnding:()=>ks,ZeroFactor:()=>hd,ZeroSlopeEnding:()=>Vs,ZeroStencilOp:()=>Jm,createCanvasElement:()=>Jd});var ed="180",zm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},km={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,Cu=1,id=2,Vm=3,Hm=0,tr=1,sd=2,Fi=3,Xi=0,vn=1,Rn=2,Qi=0,Ri=1,ui=2,Ru=3,Iu=4,rd=5,xs=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,fd=202,dd=203,La=204,Ua=205,pd=206,md=207,gd=208,xd=209,_d=210,vd=211,yd=212,Md=213,Sd=214,Bl=0,Ol=1,zl=2,Hs=3,kl=4,Vl=5,Hl=6,Gl=7,Ko=0,bd=1,wd=2,ts=0,Td=1,Ed=2,Ad=3,Wl=4,Cd=5,Rd=6,Id=7,bh="attached",Pd="detached",Xl=300,es=301,Ts=302,er=303,jo=304,Br=306,Bn=1e3,li=1001,wo=1002,xn=1003,Pu=1004,Gm=1004,Or=1005,Wm=1005,Ge=1006,Qo=1007,Xm=1007,fi=1008,qm=1008,ni=1009,Du=1010,Lu=1011,zr=1012,ql=1013,_i=1014,Xn=1015,ns=1016,Yl=1017,Zl=1018,kr=1020,Uu=35902,Fu=35899,Nu=1021,Bu=1022,On=1023,yr=1026,Vr=1027,Hr=1028,ta=1029,Ou=1030,$l=1031,Ym=1032,Jl=1033,ea=33776,na=33777,ia=33778,sa=33779,Kl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,vc=36494,yc=36495,Mc=36283,Sc=36284,bc=36285,wc=36286,Dd=2200,Ld=2201,Ud=2202,To=2300,Fa=2301,Ra=2302,ks=2400,Vs=2401,Eo=2402,Tc=2500,zu=2501,Fd=0,Nd=1,Bd=2,Od=3200,zd=3201,Zm=3202,$m=3203,Es=0,kd=1,vi="",Ve="srgb",Gs="srgb-linear",Ao="linear",Oe="srgb",Jm=0,zs=7680,Km=7681,jm=7682,Qm=7683,t0=34055,e0=34056,n0=5386,i0=512,s0=513,r0=514,o0=515,a0=516,l0=517,c0=518,wh=519,Vd=512,Hd=513,Gd=514,ku=515,Wd=516,Xd=517,qd=518,Yd=519,Co=35044,Ec=35048,h0=35040,u0=35045,f0=35049,d0=35041,p0=35046,m0=35050,g0=35042,x0="100",Vu="300 es",ti=2e3,Mr=2001,_0={COMPUTE:"compute",RENDER:"render"},v0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},y0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,vr=Math.PI/180,Sr=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Zd(s,t){return(s%t+t)%t}function P1(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function D1(s,t,e){return s!==t?(e-s)/(t-s):0}function Ia(s,t,e){return(1-e)*s+e*t}function L1(s,t,e,n){return Ia(s,t,1-Math.exp(-e*n))}function U1(s,t=1){return t-Math.abs(Zd(s,t*2)-t)}function F1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function N1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function B1(s,t){return s+Math.floor(Math.random()*(t-s+1))}function O1(s,t){return s+Math.random()*(t-s)}function z1(s){return s*(.5-Math.random())}function k1(s){s!==void 0&&(Dp=s);let t=Dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V1(s){return s*vr}function H1(s){return s*Sr}function G1(s){return(s&s-1)===0&&s!==0}function W1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function X1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function q1(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ii={DEG2RAD:vr,RAD2DEG:Sr,generateUUID:ci,clamp:ge,euclideanModulo:Zd,mapLinear:P1,inverseLerp:D1,lerp:Ia,damp:L1,pingpong:U1,smoothstep:F1,smootherstep:N1,randInt:B1,randFloat:O1,randFloatSpread:z1,seededRandom:k1,degToRad:V1,radToDeg:H1,isPowerOfTwo:G1,ceilPowerOfTwo:W1,floorPowerOfTwo:X1,setQuaternionFromProperEuler:q1,normalize:be,denormalize:Wn},Ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==h||c!==f||u!==p){let m=1-a,g=l*h+c*f+u*p+d*x,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,g*_);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let y=a*_;if(l=l*m+h*y,c=c*m+f*y,u=u*m+p*y,d=d*m+x*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rf.copy(this).projectOnVector(t),this.sub(rf)}reflect(t){return this.sub(rf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rf=new L,Lp=new cn,ye=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],v=i[4],y=i[7],w=i[2],T=i[5],E=i[8];return r[0]=o*x+a*_+l*w,r[3]=o*m+a*v+l*T,r[6]=o*g+a*y+l*E,r[1]=c*x+u*_+d*w,r[4]=c*m+u*v+d*T,r[7]=c*g+u*y+d*E,r[2]=h*x+f*_+p*w,r[5]=h*m+f*v+p*T,r[8]=h*g+f*y+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(of.makeScale(t,e)),this}rotate(t){return this.premultiply(of.makeRotation(-t)),this}translate(t,e){return this.premultiply(of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},of=new ye;function $d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Y1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function So(s,t){return new Y1[s](t)}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jd(){let s=Ro("canvas");return s.style.display="block",s}var Up={};function Io(s){s in Up||(Up[s]=!0,console.warn(s))}function M0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fp=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z1(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(i.r=bo(i.r),i.g=bo(i.g),i.b=bo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?Ao:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gs]:{primaries:t,whitePoint:n,transfer:Ao,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}var Pe=Z1();function gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eo,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{eo===void 0&&(eo=Ro("canvas")),eo.width=t.width,eo.height=t.height;let i=eo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$1=0,Ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(af(i[o].image)):r.push(af(i[o]))}else r=af(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function af(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var J1=0,lf=new L,nn=class s extends hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=li,i=li,r=Ge,o=fi,a=On,l=ni,c=s.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=ci(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Xl;nn.DEFAULT_ANISOTROPY=1;var Ae=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,w=(g+1)/2,T=(u+h)/4,E=(d+x)/4,I=(p+m)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=E/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=I/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new nn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ai(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Th=class extends _n{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new br(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},wr=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eh=class extends _n{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new wr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},hn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fc.copy(n.boundingBox)),Fc.applyMatrix4(t.matrixWorld),this.union(Fc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),Nc.subVectors(this.max,ma),no.subVectors(t.a,ma),io.subVectors(t.b,ma),so.subVectors(t.c,ma),Ds.subVectors(io,no),Ls.subVectors(so,io),or.subVectors(no,so);let e=[0,-Ds.z,Ds.y,0,-Ls.z,Ls.y,0,-or.z,or.y,Ds.z,0,-Ds.x,Ls.z,0,-Ls.x,or.z,0,-or.x,-Ds.y,Ds.x,0,-Ls.y,Ls.x,0,-or.y,or.x,0];return!cf(e,no,io,so,Nc)||(e=[1,0,0,0,1,0,0,0,1],!cf(e,no,io,so,Nc))?!1:(Bc.crossVectors(Ds,Ls),e=[Bc.x,Bc.y,Bc.z],cf(e,no,io,so,Nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,Fc=new hn,no=new L,io=new L,so=new L,Ds=new L,Ls=new L,or=new L,ma=new L,Nc=new L,Bc=new L,ar=new L;function cf(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ar.fromArray(s,r);let a=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var K1=new hn,ga=new L,hf=new L,on=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):K1.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ga,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(hf)),this.expandByPoint(ga.copy(t.center).sub(hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hs=new L,uf=new L,Oc=new L,Us=new L,ff=new L,zc=new L,df=new L,_s=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uf.copy(t).add(e).multiplyScalar(.5),Oc.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(uf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oc),a=Us.dot(this.direction),l=-Us.dot(Oc),c=Us.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uf).addScaledVector(Oc,h),f}intersectSphere(t,e){hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),i=hs.dot(hs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,i,r){ff.subVectors(e,t),zc.subVectors(n,t),df.crossVectors(ff,zc);let o=this.direction.dot(df),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,t);let l=a*this.direction.dot(zc.crossVectors(Us,zc));if(l<0)return null;let c=a*this.direction.dot(ff.cross(Us));if(c<0||l+c>o)return null;let u=-a*Us.dot(df);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class s{constructor(t,e,n,i,r,o,a,l,c,u,d,h,f,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,d,h,f,p,x,m)}set(t,e,n,i,r,o,a,l,c,u,d,h,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ro.setFromMatrixColumn(t,0).length(),r=1/ro.setFromMatrixColumn(t,1).length(),o=1/ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j1,t,Q1)}lookAt(t,e,n){let i=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Fs.crossVectors(n,oi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Fs.crossVectors(n,oi)),Fs.normalize(),kc.crossVectors(oi,Fs),i[0]=Fs.x,i[4]=kc.x,i[8]=oi.x,i[1]=Fs.y,i[5]=kc.y,i[9]=oi.y,i[2]=Fs.z,i[6]=kc.z,i[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],y=n[11],w=n[15],T=i[0],E=i[4],I=i[8],M=i[12],S=i[1],D=i[5],H=i[9],W=i[13],tt=i[2],xt=i[6],ot=i[10],At=i[14],nt=i[3],Y=i[7],lt=i[11],Bt=i[15];return r[0]=o*T+a*S+l*tt+c*nt,r[4]=o*E+a*D+l*xt+c*Y,r[8]=o*I+a*H+l*ot+c*lt,r[12]=o*M+a*W+l*At+c*Bt,r[1]=u*T+d*S+h*tt+f*nt,r[5]=u*E+d*D+h*xt+f*Y,r[9]=u*I+d*H+h*ot+f*lt,r[13]=u*M+d*W+h*At+f*Bt,r[2]=p*T+x*S+m*tt+g*nt,r[6]=p*E+x*D+m*xt+g*Y,r[10]=p*I+x*H+m*ot+g*lt,r[14]=p*M+x*W+m*At+g*Bt,r[3]=_*T+v*S+y*tt+w*nt,r[7]=_*E+v*D+y*xt+w*Y,r[11]=_*I+v*H+y*ot+w*lt,r[15]=_*M+v*W+y*At+w*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*d-i*c*d-r*a*h+n*c*h+i*a*f-n*l*f)+x*(+e*l*f-e*c*h+r*o*h-i*o*f+i*c*u-r*l*u)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+g*(-i*a*u-e*l*d+e*a*h+i*o*d-n*o*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=d*m*c-x*h*c+x*l*f-a*m*f-d*l*g+a*h*g,v=p*h*c-u*m*c-p*l*f+o*m*f+u*l*g-o*h*g,y=u*x*c-p*d*c+p*a*f-o*x*f-u*a*g+o*d*g,w=p*d*l-u*x*l-p*a*h+o*x*h+u*a*m-o*d*m,T=e*_+n*v+i*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=_*E,t[1]=(x*h*r-d*m*r-x*i*f+n*m*f+d*i*g-n*h*g)*E,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*g+n*l*g)*E,t[3]=(d*l*r-a*h*r-d*i*c+n*h*c+a*i*f-n*l*f)*E,t[4]=v*E,t[5]=(u*m*r-p*h*r+p*i*f-e*m*f-u*i*g+e*h*g)*E,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*g-e*l*g)*E,t[7]=(o*h*r-u*l*r+u*i*c-e*h*c-o*i*f+e*l*f)*E,t[8]=y*E,t[9]=(p*d*r-u*x*r-p*n*f+e*x*f+u*n*g-e*d*g)*E,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*g+e*a*g)*E,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*f-e*a*f)*E,t[12]=w*E,t[13]=(u*x*i-p*d*i+p*n*h-e*x*h-u*n*m+e*d*m)*E,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*h+e*a*h)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,_=l*c,v=l*u,y=l*d,w=n.x,T=n.y,E=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+y)*w,i[2]=(p-v)*w,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(h+g))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(p+v)*E,i[9]=(m-_)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ro.set(i[0],i[1],i[2]).length(),o=ro.set(i[4],i[5],i[6]).length(),a=ro.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bi.copy(this);let c=1/r,u=1/o,d=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ti,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ti)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ti)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ro=new L,bi=new fe,j1=new L(0,0,0),Q1=new L(1,1,1),Fs=new L,kc=new L,oi=new L,Bp=new fe,Op=new cn,un=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Op.setFromEuler(this),this.setFromQuaternion(Op,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tx=0,zp=new L,oo=new cn,us=new fe,Vc=new L,xa=new L,ex=new L,nx=new cn,kp=new L(1,0,0),Vp=new L(0,1,0),Hp=new L(0,0,1),Gp={type:"added"},ix={type:"removed"},ao={type:"childadded",child:null},pf={type:"childremoved",child:null},we=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new un,n=new cn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new ye}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(kp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Hp,t)}translateOnAxis(t,e){return zp.copy(t).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vc.copy(t):Vc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(xa,Vc,this.up):us.lookAt(Vc,xa,this.up),this.quaternion.setFromRotationMatrix(us),i&&(us.extractRotation(i.matrixWorld),oo.setFromRotationMatrix(us),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gp),ao.child=t,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ix),pf.child=t,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gp),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};we.DEFAULT_UP=new L(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new L,fs=new L,mf=new L,ds=new L,lo=new L,co=new L,Wp=new L,gf=new L,xf=new L,_f=new L,vf=new Ae,yf=new Ae,Mf=new Ae,Ei=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wi.subVectors(t,e),i.cross(wi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wi.subVectors(i,e),fs.subVectors(n,e),mf.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(fs),l=wi.dot(mf),c=fs.dot(fs),u=fs.dot(mf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return vf.setScalar(0),yf.setScalar(0),Mf.setScalar(0),vf.fromBufferAttribute(t,e),yf.fromBufferAttribute(t,n),Mf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(vf,r.x),o.addScaledVector(yf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(t,e,n,i){return wi.subVectors(n,e),fs.subVectors(t,e),wi.cross(fs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),wi.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;lo.subVectors(i,n),co.subVectors(r,n),gf.subVectors(t,n);let l=lo.dot(gf),c=co.dot(gf);if(l<=0&&c<=0)return e.copy(n);xf.subVectors(t,i);let u=lo.dot(xf),d=co.dot(xf);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(lo,o);_f.subVectors(t,r);let f=lo.dot(_f),p=co.dot(_f);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(co,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Wp.subVectors(r,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(Wp,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(lo,o).addScaledVector(co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function Sf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Pe.workingColorSpace){if(t=Zd(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sf(o,r,t+1/3),this.g=Sf(o,r,t),this.b=Sf(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=S0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Pe.workingToColorSpace(Fn.copy(this),t),Math.round(ge(Fn.r*255,0,255))*65536+Math.round(ge(Fn.g*255,0,255))*256+Math.round(ge(Fn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,r=Fn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Ve){Pe.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(Hc);let n=Ia(Ns.h,Hc.h,e),i=Ia(Ns.s,Hc.s,e),r=Ia(Ns.l,Hc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Gt;Gt.NAMES=S0;var sx=0,fn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ri,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ua,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ms=rx();function rx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Qn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ge(s,-65504,65504),ms.floatView[0]=s;let t=ms.uint32View[0],e=t>>23&511;return ms.baseTable[e]+((t&8388607)>>ms.shiftTable[e])}function Aa(s){let t=s>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[t]+(s&1023)]+ms.exponentTable[t],ms.floatView[0]}var Ah=class{static toHalfFloat(t){return Qn(t)}static fromHalfFloat(t){return Aa(t)}},rn=new L,Gc=new Ot,ox=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ox++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Co,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gc.fromBufferAttribute(this,e),Gc.applyMatrix3(t),this.setXY(e,Gc.x,Gc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Co&&(t.usage=this.usage),t}},Ch=class extends Ee{constructor(t,e,n){super(new Int8Array(t),e,n)}},Rh=class extends Ee{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Ih=class extends Ee{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Ph=class extends Ee{constructor(t,e,n){super(new Int16Array(t),e,n)}},Do=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Dh=class extends Ee{constructor(t,e,n){super(new Int32Array(t),e,n)}},Lo=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Lh=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Aa(this.array[t*this.itemSize]);return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=Qn(e),this}getY(t){let e=Aa(this.array[t*this.itemSize+1]);return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=Qn(e),this}getZ(t){let e=Aa(this.array[t*this.itemSize+2]);return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=Qn(e),this}getW(t){let e=Aa(this.array[t*this.itemSize+3]);return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=Qn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=Qn(e),this.array[t+1]=Qn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=Qn(e),this.array[t+1]=Qn(n),this.array[t+2]=Qn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.array[t+0]=Qn(e),this.array[t+1]=Qn(n),this.array[t+2]=Qn(i),this.array[t+3]=Qn(r),this}},ae=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},ax=0,mi=new fe,bf=new we,ho=new L,ai=new hn,_a=new hn,gn=new L,me=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Lo:Do)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return bf.lookAt(t),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ai.min,_a.min),ai.expandByPoint(gn),gn.addVectors(ai.max,_a.max),ai.expandByPoint(gn)):(ai.expandByPoint(_a.min),ai.expandByPoint(_a.max))}ai.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(t,c),gn.add(ho)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let c=new L,u=new L,d=new L,h=new Ot,f=new Ot,p=new Ot,x=new L,m=new L;function g(I,M,S){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(D),a[I].add(x),a[M].add(x),a[S].add(x),l[I].add(m),l[M].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,M=_.length;I<M;++I){let S=_[I],D=S.start,H=S.count;for(let W=D,tt=D+H;W<tt;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let v=new L,y=new L,w=new L,T=new L;function E(I){w.fromBufferAttribute(i,I),T.copy(w);let M=a[I];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let D=y.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,D)}for(let I=0,M=_.length;I<M;++I){let S=_[I],D=S.start,H=S.count;for(let W=D,tt=D+H;W<tt;W+=3)E(t.getX(W+0)),E(t.getX(W+1)),E(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Ee(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new fe,lr=new _s,Wc=new on,qp=new L,Xc=new L,qc=new L,Yc=new L,wf=new L,Zc=new L,Yp=new L,$c=new L,De=class extends we{constructor(t=new me,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Zc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(wf.fromBufferAttribute(d,t),o?Zc.addScaledVector(wf,u):Zc.addScaledVector(wf.sub(e),u))}e.add(Zc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Wc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Wc,qp)===null||lr.origin.distanceToSquared(qp)>(t.far-t.near)**2))&&(Xp.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let T=a.getX(y),E=a.getX(y+1),I=a.getX(y+2);i=Jc(this,g,t,n,c,u,d,T,E,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=Jc(this,o,t,n,c,u,d,_,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let T=y,E=y+1,I=y+2;i=Jc(this,g,t,n,c,u,d,T,E,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,y=m+2;i=Jc(this,o,t,n,c,u,d,_,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function lx(s,t,e,n,i,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Xi,a),l===null)return null;$c.copy(a),$c.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($c);return c<e.near||c>e.far?null:{distance:c,point:$c.clone(),object:s}}function Jc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Xc),s.getVertexPosition(l,qc),s.getVertexPosition(c,Yc);let u=lx(s,t,e,n,Xc,qc,Yc,Yp);if(u){let d=new L;Ei.getBarycoord(Yp,Xc,qc,Yc,d),i&&(u.uv=Ei.getInterpolatedAttribute(i,a,l,c,d,new Ot)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,a,l,c,d,new Ot)),o&&(u.normal=Ei.getInterpolatedAttribute(o,a,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new L,materialIndex:0};Ei.getNormal(Xc,qc,Yc,h.normal),u.face=h,u.barycoord=d}return u}var Je=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function p(x,m,g,_,v,y,w,T,E,I,M){let S=y/E,D=w/I,H=y/2,W=w/2,tt=T/2,xt=E+1,ot=I+1,At=0,nt=0,Y=new L;for(let lt=0;lt<ot;lt++){let Bt=lt*D-W;for(let kt=0;kt<xt;kt++){let ie=kt*S-H;Y[x]=ie*_,Y[m]=Bt*v,Y[g]=tt,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(kt/E),d.push(1-lt/I),At+=1}}for(let lt=0;lt<I;lt++)for(let Bt=0;Bt<E;Bt++){let kt=h+Bt+xt*lt,ie=h+Bt+xt*(lt+1),Kt=h+(Bt+1)+xt*(lt+1),Vt=h+(Bt+1)+xt*lt;l.push(kt,ie,Vt),l.push(ie,Kt,Vt),nt+=6}a.addGroup(f,nt,M),f+=nt,h+=At}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=Gr(s[e]);for(let i in n)t[i]=n[i]}return t}function cx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var jd={clone:Gr,merge:kn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Er=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new L,Zp=new Ot,$p=new Ot,Xe=class extends Er{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,Zp,$p),e.subVectors($p,Zp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},uo=-90,fo=1,Ba=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(uo,fo,t,e);i.layers=this.layers,this.add(i);let r=new Xe(uo,fo,t,e);r.layers=this.layers,this.add(r);let o=new Xe(uo,fo,t,e);o.layers=this.layers,this.add(o);let a=new Xe(uo,fo,t,e);a.layers=this.layers,this.add(a);let l=new Xe(uo,fo,t,e);l.layers=this.layers,this.add(l);let c=new Xe(uo,fo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ws=class extends nn{constructor(t=[],e=es,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Je(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Qi});r.uniforms.tEquirect.value=e;let o=new De(i,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Ge),new Ba(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},en=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},za=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Co,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new L,vs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qi=class extends fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},po,va=new L,mo=new L,go=new L,xo=new Ot,ya=new Ot,b0=new fe,Kc=new L,Ma=new L,jc=new L,Jp=new Ot,Tf=new Ot,Kp=new Ot,ys=class extends we{constructor(t=new qi){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(e,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new vs(n,3,0,!1)),po.setAttribute("uv",new vs(n,2,3,!1))}this.geometry=po,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),b0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Qc(Kc.set(-.5,-.5,0),go,o,mo,i,r),Qc(Ma.set(.5,-.5,0),go,o,mo,i,r),Qc(jc.set(.5,.5,0),go,o,mo,i,r),Jp.set(0,0),Tf.set(1,0),Kp.set(1,1);let a=t.ray.intersectTriangle(Kc,Ma,jc,!1,va);if(a===null&&(Qc(Ma.set(-.5,.5,0),go,o,mo,i,r),Tf.set(0,1),a=t.ray.intersectTriangle(Kc,jc,Ma,!1,va),a===null))return;let l=t.ray.origin.distanceTo(va);l<t.near||l>t.far||e.push({distance:l,point:va.clone(),uv:Ei.getInterpolation(va,Kc,Ma,jc,Jp,Tf,Kp,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Qc(s,t,e,n,i,r){xo.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ya.x=r*xo.x-i*xo.y,ya.y=i*xo.x+r*xo.y):ya.copy(xo),s.copy(t),s.x+=ya.x,s.y+=ya.y,s.applyMatrix4(b0)}var th=new L,jp=new L,ka=class extends we{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){th.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(th);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){th.setFromMatrixPosition(t.matrixWorld),jp.setFromMatrixPosition(this.matrixWorld);let n=th.distanceTo(jp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Qp=new L,tm=new Ae,em=new Ae,dx=new L,nm=new fe,eh=new L,Ef=new on,im=new fe,Af=new _s,Va=class extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bh,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eh),this.boundingBox.expandByPoint(eh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eh),this.boundingSphere.expandByPoint(eh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ef.copy(this.boundingSphere),Ef.applyMatrix4(i),t.ray.intersectsSphere(Ef)!==!1&&(im.copy(i).invert(),Af.copy(t.ray).applyMatrix4(im),!(this.boundingBox!==null&&Af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Af)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;tm.fromBufferAttribute(i.attributes.skinIndex,t),em.fromBufferAttribute(i.attributes.skinWeight,t),Qp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=em.getComponent(r);if(o!==0){let a=tm.getComponent(r);nm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(dx.copy(Qp).applyMatrix4(nm),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Uo=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tn=class extends nn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=xn,u=xn,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sm=new fe,px=new fe,Ha=class s{constructor(t=[],e=[]){this.uuid=ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:px;sm.multiplyMatrices(a,e[r]),sm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Tn(e,t,t,On,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Uo),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},zn=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_o=new fe,rm=new fe,nh=[],om=new hn,mx=new fe,Sa=new De,ba=new on,En=class extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_o),om.copy(t.boundingBox).applyMatrix4(_o),this.boundingBox.union(om)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_o),ba.copy(t.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_o),rm.multiplyMatrices(n,_o),Sa.matrixWorld=rm,Sa.raycast(t,nh);for(let o=0,a=nh.length;o<a;o++){let l=nh[o];l.instanceId=r,l.object=this,e.push(l)}nh.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(i*this.count),i,this.count,Hr,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cf=new L,gx=new L,xx=new ye,Ti=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cf.subVectors(n,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xx.getNormalMatrix(t),i=this.coplanarPoint(Cf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new on,_x=new Ot(.5,.5),ih=new L,Ms=class{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,f-u,g-p,w-_).normalize(),i[1].setComponents(c+o,f+u,g+p,w+_).normalize(),i[2].setComponents(c+a,f+d,g+x,w+v).normalize(),i[3].setComponents(c-a,f-d,g-x,w-v).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-h,g-m,w-y).normalize(),e===ti)i[5].setComponents(c+l,f+h,g+m,w+y).normalize();else if(e===Mr)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=_x.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ih.x=i.normal.x>0?t.max.x:t.min.x,ih.y=i.normal.y>0?t.max.y:t.min.y,ih.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ih)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new fe,Gi=new Ms,Ga=class s{constructor(){this.coordinateSystem=ti}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Gi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Gi.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Gi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Gi.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Gi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Gi.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Gi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Gi.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Gi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Gi.containsPoint(t))return!0}return!1}clone(){return new s}};function Rf(s,t){return s-t}function vx(s,t){return s.z-t.z}function yx(s,t){return t.z-s.z}var Gf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},jn=new fe,Mx=new Gt(1,1,1),am=new Ms,Sx=new Ga,sh=new hn,hr=new on,wa=new L,lm=new L,bx=new L,If=new Gf,Nn=new De,rh=[];function wx(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ur(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Wa=class extends De{constructor(t,e,n=e*2,i){super(new me,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Tn(e,t,t,On,Xn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Tn(e,t,t,ta,_i);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Tn(e,t,t,On,Xn);n.colorSpace=Pe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),d=new Ee(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Ee(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingBoxAt(r,sh).applyMatrix4(jn),t.union(sh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingSphereAt(r,hr).applyMatrix4(jn),t.union(hr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Rf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;jn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Mx.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Rf),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let d=e.getAttribute(u),h=n.getAttribute(u);wx(d,h,l);let f=d.itemSize;for(let p=d.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let h=0;h<o.count;h++)r.setX(u+h,l+o.getX(h));for(let h=o.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,p=f.array,x=t-d;for(let m=u;m<u+h;m++)p[m]=p[m]+x;f.array.copyWithin(e,u,u+h),f.addUpdateRange(e,h),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let p=h[f],{array:x,itemSize:m}=p;x.copyWithin(t*m,u*m,(u+d)*m),p.addUpdateRange(t*m,d*m)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new hn,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(wa.fromBufferAttribute(a,u))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new on;this.getBoundingBoxAt(t,sh),sh.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;o&&(d=o.getX(d)),wa.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(wa))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Rf);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);ur(this._multiDrawCounts,i),ur(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ur(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ur(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ur(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new me,this._initializeGeometry(r));let o=this.geometry;r.index&&ur(r.index.array,o.index.array);for(let a in r.attributes)ur(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Nn.material=this.material,Nn.geometry.index=o.index,Nn.geometry.attributes=o.attributes,Nn.geometry.boundingBox===null&&(Nn.geometry.boundingBox=new hn),Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new on);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=i[c];Nn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Nn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Nn.geometry.boundingBox),this.getBoundingSphereAt(c,Nn.geometry.boundingSphere),Nn.raycast(t,rh);for(let d=0,h=rh.length;d<h;d++){let f=rh[d];f.object=this,f.batchId=a,e.push(f)}rh.length=0}Nn.material=null,Nn.geometry.index=null,Nn.geometry.attributes={},Nn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,h=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data,x=n.isArrayCamera?Sx:am;h&&!n.isArrayCamera&&(jn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),am.setFromProjectionMatrix(jn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){jn.copy(this.matrixWorld).invert(),wa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(jn),lm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(jn);for(let v=0,y=l.length;v<y;v++)if(l[v].visible&&l[v].active){let w=l[v].geometryIndex;this.getMatrixAt(v,jn),this.getBoundingSphereAt(w,hr).applyMatrix4(jn);let T=!1;if(h&&(T=!x.intersectsSphere(hr,n)),!T){let E=d[w],I=bx.subVectors(hr.center,wa).dot(lm);If.push(E.start,E.count,I,v)}}let g=If.list,_=this.customSort;_===null?g.sort(r.transparent?yx:vx):_.call(this,g,n);for(let v=0,y=g.length;v<y;v++){let w=g[v];c[m]=w.start*a,u[m]=w.count,p[m]=w.index,m++}If.reset()}else for(let g=0,_=l.length;g<_;g++)if(l[g].visible&&l[g].active){let v=l[g].geometryIndex,y=!1;if(h&&(this.getMatrixAt(g,jn),this.getBoundingSphereAt(v,hr).applyMatrix4(jn),y=!x.intersectsSphere(hr,n)),!y){let w=d[v];c[m]=w.start*a,u[m]=w.count,p[m]=g,m++}}f.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},Ke=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uh=new L,Fh=new L,cm=new fe,Ta=new _s,oh=new on,Pf=new L,hm=new L,Pi=class extends we{constructor(t=new me,e=new Ke){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Uh.fromBufferAttribute(e,i-1),Fh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Uh.distanceTo(Fh);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oh.copy(n.boundingSphere),oh.applyMatrix4(i),oh.radius+=r,t.ray.intersectsSphere(oh)===!1)return;cm.copy(i).invert(),Ta.copy(t.ray).applyMatrix4(cm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),v=ah(this,t,Ta,l,g,_,x);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=ah(this,t,Ta,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=ah(this,t,Ta,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ah(this,t,Ta,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ah(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Uh.fromBufferAttribute(a,i),Fh.fromBufferAttribute(a,r),e.distanceSqToSegment(Uh,Fh,Pf,hm)>n)return;Pf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pf);if(!(c<t.near||c>t.far))return{distance:c,point:hm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var um=new L,fm=new L,An=class extends Pi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)um.fromBufferAttribute(e,i),fm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+um.distanceTo(fm);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xa=class extends Pi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Fo=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dm=new fe,Wf=new _s,lh=new on,ch=new L,qa=class extends we{constructor(t=new me,e=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(i),lh.radius+=r,t.ray.intersectsSphere(lh)===!1)return;dm.copy(i).invert(),Wf.copy(t.ray).applyMatrix4(dm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,x=f;p<x;p++){let m=c.getX(p);ch.fromBufferAttribute(d,m),pm(ch,m,l,i,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,x=f;p<x;p++)ch.fromBufferAttribute(d,p),pm(ch,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pm(s,t,e,n,i,r,o){let a=Wf.distanceSqToPoint(s);if(a<e){let l=new L;Wf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ya=class extends nn{constructor(t,e,n,i,r=Ge,o=Ge,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Nh=class extends Ya{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Bh=class extends nn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=xn,this.minFilter=xn,this.generateMipmaps=!1,this.needsUpdate=!0}},Rr=class extends nn{constructor(t,e,n,i,r,o,a,l,c,u,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Oh=class extends Rr{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=li,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},zh=class extends Rr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,es),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Yi=class extends nn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends nn{constructor(t,e,n=_i,i,r,o,a=xn,l=xn,c,u=yr,d=1){if(u!==yr&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ai(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},No=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Za=class s extends me{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=n*2+r,x=i+1,m=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,w=0,T=0;if(_<=n){let M=_/n,S=M*Math.PI/2;y=-u-t*Math.cos(S),w=t*Math.sin(S),T=-t*Math.cos(S),v=M*d}else if(_<=n+r){let M=(_-n)/r;y=-u+M*e,w=t,T=0,v=d+M*h}else{let M=(_-n-r)/n,S=M*Math.PI/2;y=u+t*Math.sin(S),w=t*Math.cos(S),T=t*Math.sin(S),v=d+h+M*d}let E=Math.max(0,Math.min(1,v/f)),I=0;_===0?I=.5/i:_===p&&(I=-.5/i);for(let M=0;M<=i;M++){let S=M/i,D=S*Math.PI*2,H=Math.sin(D),W=Math.cos(D);g.x=-w*W,g.y=y,g.z=w*H,a.push(g.x,g.y,g.z),m.set(-w*W,T,w*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+I,E)}if(_>0){let M=(_-1)*x;for(let S=0;S<i;S++){let D=M+S,H=M+S+1,W=_*x+S,tt=_*x+S+1;o.push(D,H,W),o.push(H,tt,W)}}}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$a=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function _(){let y=new L,w=new L,T=0,E=(e-t)/n;for(let I=0;I<=r;I++){let M=[],S=I/r,D=S*(e-t)+t;for(let H=0;H<=i;H++){let W=H/i,tt=W*l+a,xt=Math.sin(tt),ot=Math.cos(tt);w.x=D*xt,w.y=-S*n+m,w.z=D*ot,d.push(w.x,w.y,w.z),y.set(xt,E,ot).normalize(),h.push(y.x,y.y,y.z),f.push(W,1-S),M.push(p++)}x.push(M)}for(let I=0;I<i;I++)for(let M=0;M<r;M++){let S=x[M][I],D=x[M+1][I],H=x[M+1][I+1],W=x[M][I+1];(t>0||M!==0)&&(u.push(S,D,W),T+=3),(e>0||M!==r-1)&&(u.push(D,H,W),T+=3)}c.addGroup(g,T,0),g+=T}function v(y){let w=p,T=new Ot,E=new L,I=0,M=y===!0?t:e,S=y===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,m*S,0),h.push(0,S,0),f.push(.5,.5),p++;let D=p;for(let H=0;H<=i;H++){let tt=H/i*l+a,xt=Math.cos(tt),ot=Math.sin(tt);E.x=M*ot,E.y=m*S,E.z=M*xt,d.push(E.x,E.y,E.z),h.push(0,S,0),T.x=xt*.5+.5,T.y=ot*.5*S+.5,f.push(T.x,T.y),p++}for(let H=0;H<i;H++){let W=w+H,tt=D+H;y===!0?u.push(tt,tt+1,W):u.push(tt+1,tt,W),I+=3}c.addGroup(g,I,y===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class s extends qn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class s extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new L,y=new L,w=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],y),f(e[T+2],w),l(v,y,w,_)}function l(_,v,y,w){let T=w+1,E=[];for(let I=0;I<=T;I++){E[I]=[];let M=_.clone().lerp(y,I/T),S=v.clone().lerp(y,I/T),D=T-I;for(let H=0;H<=D;H++)H===0&&I===T?E[I][H]=M:E[I][H]=M.clone().lerp(S,H/D)}for(let I=0;I<T;I++)for(let M=0;M<2*(T-I)-1;M++){let S=Math.floor(M/2);M%2===0?(h(E[I][S+1]),h(E[I+1][S]),h(E[I][S])):(h(E[I][S+1]),h(E[I+1][S+1]),h(E[I+1][S]))}}function c(_){let v=new L;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let _=new L;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(y,1-w)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],w=o[_+4],T=Math.max(v,y,w),E=Math.min(v,y,w);T>.9&&E<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new L,v=new L,y=new L,w=new L,T=new Ot,E=new Ot,I=new Ot;for(let M=0,S=0;M<r.length;M+=9,S+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),w.copy(_).add(v).add(y).divideScalar(3);let D=m(w);x(T,S+0,_,D),x(E,S+2,v,D),x(I,S+4,y,D)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ir=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},hh=new L,uh=new L,Df=new L,fh=new Ei,Ja=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(vr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=fh;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),fh.getNormal(Df),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=d[_],w=d[v],T=fh[u[_]],E=fh[u[v]],I=`${y}_${w}`,M=`${w}_${y}`;M in h&&h[M]?(Df.dot(h[M].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),h[M]=null):I in h||(h[I]={index0:c[_],index1:c[v],normal:Df.clone()})}}for(let p in h)if(h[p]){let{index0:x,index1:m}=h[p];hh.fromBufferAttribute(a,x),uh.fromBufferAttribute(a,m),f.push(hh.x,hh.y,hh.z),f.push(uh.x,uh.y,uh.z)}this.setAttribute("position",new ae(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new fe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ge(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends ei{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends Pr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qd(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var dh=new L,Lf=new Qd,Uf=new Qd,Ff=new Qd,Dr=class extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(dh.subVectors(i[0],i[1]).add(i[0]),c=dh);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(dh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Lf.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,x,m),Uf.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,x,m),Ff.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Uf.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ff.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Lf.calc(l),Uf.calc(l),Ff.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mm(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Tx(s,t){let e=1-s;return e*e*t}function Ex(s,t){return 2*(1-s)*s*t}function Ax(s,t){return s*s*t}function Pa(s,t,e,n){return Tx(s,t)+Ex(s,e)+Ax(s,n)}function Cx(s,t){let e=1-s;return e*e*e*t}function Rx(s,t){let e=1-s;return 3*e*e*s*t}function Ix(s,t){return 3*(1-s)*s*s*t}function Px(s,t){return s*s*s*t}function Da(s,t,e,n,i){return Cx(s,t)+Rx(s,e)+Ix(s,n)+Px(s,i)}var Bo=class extends ei{constructor(t=new Ot,e=new Ot,n=new Ot,i=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(t,i.x,r.x,o.x,a.x),Da(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends ei{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(t,i.x,r.x,o.x,a.x),Da(t,i.y,r.y,o.y,a.y),Da(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends ei{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ei{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Pa(t,i.x,r.x,o.x),Pa(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Pa(t,i.x,r.x,o.x),Pa(t,i.y,r.y,o.y),Pa(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(mm(a,l.x,c.x,u.x,d.x),mm(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ot().fromArray(i))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Dr,CubicBezierCurve:Bo,CubicBezierCurve3:ja,EllipseCurve:Pr,LineCurve:Oo,LineCurve3:Qa,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Vo}),tl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new kh[i.type]().fromJSON(i))}return this}},Lr=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oo(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new zo(this.currentPoint.clone(),new Ot(t,e),new Ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Bo(this.currentPoint.clone(),new Ot(t,e),new Ot(n,i),new Ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Pr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends Lr{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Lr().fromJSON(i))}return this}};function Dx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=w0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bx(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=e;h<i;h+=e){let f=s[h],p=s[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return el(r,o,e,a,l,c,0),o}function w0(s,t,e,n,i){let r;if(i===Zx(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=gm(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gm(o/n|0,s[o],s[o+1],r);return r&&Ho(r,r.next)&&(il(r),r=r.next),r}function Ur(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ho(e,e.next)||qe(e.prev,e,e.next)===0)){if(il(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function el(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Hx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ux(s,n,i,r):Lx(s)){t.push(l.i,s.i,c.i),il(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Fx(Ur(s),t),el(s,t,e,n,i,r,2)):o===2&&Nx(s,t,e,n,i,r):el(Ur(s),t,e,n,i,r,1);break}}}function Lx(s){let t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Ca(i,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ux(s,t,e,n){let i=s.prev,r=s,o=s.next;if(qe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),x=Math.max(a,l,c),m=Math.max(u,d,h),g=Xf(f,p,t,e,n),_=Xf(x,m,t,e,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Ca(a,u,l,d,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Ca(a,u,l,d,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Ca(a,u,l,d,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Ca(a,u,l,d,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fx(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ho(n,i)&&E0(n,e,e.next,i)&&nl(n,i)&&nl(i,n)&&(t.push(n.i,e.i,i.i),il(e),il(e.next),e=s=i),e=e.next}while(e!==s);return Ur(e)}function Nx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xx(o,a)){let l=A0(o,a);o=Ur(o,o.next),l=Ur(l,l.next),el(o,t,e,n,i,r,0),el(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bx(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=w0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Wx(c))}i.sort(Ox);for(let r=0;r<i.length;r++)e=zx(i[r],e);return e}function Ox(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function zx(s,t){let e=kx(s,t);if(!e)return t;let n=A0(e,s);return Ur(n,n.next),Ur(e,e.next)}function kx(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ho(s,e))return e;do{if(Ho(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&T0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);nl(e,s)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Vx(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Vx(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function Hx(s,t,e,n){let i=s;do i.z===0&&(i.z=Xf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gx(i)}function Gx(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Xf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Wx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function T0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ca(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&T0(s,t,e,n,i,r,o,a)}function Xx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!qx(s,t)&&(nl(s,t)&&nl(t,s)&&Yx(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||Ho(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ho(s,t){return s.x===t.x&&s.y===t.y}function E0(s,t,e,n){let i=mh(qe(s,t,e)),r=mh(qe(s,t,n)),o=mh(qe(e,n,s)),a=mh(qe(e,n,t));return!!(i!==r&&o!==a||i===0&&ph(s,e,t)||r===0&&ph(s,n,t)||o===0&&ph(e,s,n)||a===0&&ph(e,t,n))}function ph(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function mh(s){return s>0?1:s<0?-1:0}function qx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&E0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function nl(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function Yx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function A0(s,t){let e=qf(s.i,s.x,s.y),n=qf(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gm(s,t,e,n){let i=qf(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function il(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qf(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Yf=class{static triangulate(t,e,n=2){return Dx(t,e,n)}},gi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];xm(t),_m(n,t);let o=t.length;e.forEach(xm);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,_m(n,e[l]);let a=Yf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _m(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var sl=class s extends me{constructor(t=new Wi([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:$x,v,y=!1,w,T,E,I;g&&(v=g.getSpacedPoints(u),y=!0,h=!1,w=g.computeFrenetFrames(u,!1),T=new L,E=new L,I=new L),h||(m=0,f=0,p=0,x=0);let M=a.extractPoints(c),S=M.shape,D=M.holes;if(!gi.isClockWise(S)){S=S.reverse();for(let ft=0,vt=D.length;ft<vt;ft++){let yt=D[ft];gi.isClockWise(yt)&&(D[ft]=yt.reverse())}}function W(ft){let yt=10000000000000001e-36,it=ft[0];for(let Tt=1;Tt<=ft.length;Tt++){let V=Tt%ft.length,K=ft[V],bt=K.x-it.x,It=K.y-it.y,A=bt*bt+It*It,b=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(it.x),Math.abs(it.y)),q=yt*b*b;if(A<=q){ft.splice(V,1),Tt--;continue}it=K}}W(S),D.forEach(W);let tt=D.length,xt=S;for(let ft=0;ft<tt;ft++){let vt=D[ft];S=S.concat(vt)}function ot(ft,vt,yt){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(vt,yt)}let At=S.length;function nt(ft,vt,yt){let it,Tt,V,K=ft.x-vt.x,bt=ft.y-vt.y,It=yt.x-ft.x,A=yt.y-ft.y,b=K*K+bt*bt,q=K*A-bt*It;if(Math.abs(q)>Number.EPSILON){let k=Math.sqrt(b),B=Math.sqrt(It*It+A*A),X=vt.x-bt/k,z=vt.y+K/k,G=yt.x-A/B,dt=yt.y+It/B,gt=((G-X)*A-(dt-z)*It)/(K*A-bt*It);it=X+K*gt-ft.x,Tt=z+bt*gt-ft.y;let Mt=it*it+Tt*Tt;if(Mt<=2)return new Ot(it,Tt);V=Math.sqrt(Mt/2)}else{let k=!1;K>Number.EPSILON?It>Number.EPSILON&&(k=!0):K<-Number.EPSILON?It<-Number.EPSILON&&(k=!0):Math.sign(bt)===Math.sign(A)&&(k=!0),k?(it=-bt,Tt=K,V=Math.sqrt(b)):(it=K,Tt=bt,V=Math.sqrt(b/2))}return new Ot(it/V,Tt/V)}let Y=[];for(let ft=0,vt=xt.length,yt=vt-1,it=ft+1;ft<vt;ft++,yt++,it++)yt===vt&&(yt=0),it===vt&&(it=0),Y[ft]=nt(xt[ft],xt[yt],xt[it]);let lt=[],Bt,kt=Y.concat();for(let ft=0,vt=tt;ft<vt;ft++){let yt=D[ft];Bt=[];for(let it=0,Tt=yt.length,V=Tt-1,K=it+1;it<Tt;it++,V++,K++)V===Tt&&(V=0),K===Tt&&(K=0),Bt[it]=nt(yt[it],yt[V],yt[K]);lt.push(Bt),kt=kt.concat(Bt)}let ie;if(m===0)ie=gi.triangulateShape(xt,D);else{let ft=[],vt=[];for(let yt=0;yt<m;yt++){let it=yt/m,Tt=f*Math.cos(it*Math.PI/2),V=p*Math.sin(it*Math.PI/2)+x;for(let K=0,bt=xt.length;K<bt;K++){let It=ot(xt[K],Y[K],V);$(It.x,It.y,-Tt),it===0&&ft.push(It)}for(let K=0,bt=tt;K<bt;K++){let It=D[K];Bt=lt[K];let A=[];for(let b=0,q=It.length;b<q;b++){let k=ot(It[b],Bt[b],V);$(k.x,k.y,-Tt),it===0&&A.push(k)}it===0&&vt.push(A)}}ie=gi.triangulateShape(ft,vt)}let Kt=ie.length,Vt=p+x;for(let ft=0;ft<At;ft++){let vt=h?ot(S[ft],kt[ft],Vt):S[ft];y?(E.copy(w.normals[0]).multiplyScalar(vt.x),T.copy(w.binormals[0]).multiplyScalar(vt.y),I.copy(v[0]).add(E).add(T),$(I.x,I.y,I.z)):$(vt.x,vt.y,0)}for(let ft=1;ft<=u;ft++)for(let vt=0;vt<At;vt++){let yt=h?ot(S[vt],kt[vt],Vt):S[vt];y?(E.copy(w.normals[ft]).multiplyScalar(yt.x),T.copy(w.binormals[ft]).multiplyScalar(yt.y),I.copy(v[ft]).add(E).add(T),$(I.x,I.y,I.z)):$(yt.x,yt.y,d/u*ft)}for(let ft=m-1;ft>=0;ft--){let vt=ft/m,yt=f*Math.cos(vt*Math.PI/2),it=p*Math.sin(vt*Math.PI/2)+x;for(let Tt=0,V=xt.length;Tt<V;Tt++){let K=ot(xt[Tt],Y[Tt],it);$(K.x,K.y,d+yt)}for(let Tt=0,V=D.length;Tt<V;Tt++){let K=D[Tt];Bt=lt[Tt];for(let bt=0,It=K.length;bt<It;bt++){let A=ot(K[bt],Bt[bt],it);y?$(A.x,A.y+v[u-1].y,v[u-1].x+yt):$(A.x,A.y,d+yt)}}}mt(),Z();function mt(){let ft=i.length/3;if(h){let vt=0,yt=At*vt;for(let it=0;it<Kt;it++){let Tt=ie[it];_t(Tt[2]+yt,Tt[1]+yt,Tt[0]+yt)}vt=u+m*2,yt=At*vt;for(let it=0;it<Kt;it++){let Tt=ie[it];_t(Tt[0]+yt,Tt[1]+yt,Tt[2]+yt)}}else{for(let vt=0;vt<Kt;vt++){let yt=ie[vt];_t(yt[2],yt[1],yt[0])}for(let vt=0;vt<Kt;vt++){let yt=ie[vt];_t(yt[0]+At*u,yt[1]+At*u,yt[2]+At*u)}}n.addGroup(ft,i.length/3-ft,0)}function Z(){let ft=i.length/3,vt=0;et(xt,vt),vt+=xt.length;for(let yt=0,it=D.length;yt<it;yt++){let Tt=D[yt];et(Tt,vt),vt+=Tt.length}n.addGroup(ft,i.length/3-ft,1)}function et(ft,vt){let yt=ft.length;for(;--yt>=0;){let it=yt,Tt=yt-1;Tt<0&&(Tt=ft.length-1);for(let V=0,K=u+m*2;V<K;V++){let bt=At*V,It=At*(V+1),A=vt+it+bt,b=vt+Tt+bt,q=vt+Tt+It,k=vt+it+It;st(A,b,q,k)}}}function $(ft,vt,yt){l.push(ft),l.push(vt),l.push(yt)}function _t(ft,vt,yt){Et(ft),Et(vt),Et(yt);let it=i.length/3,Tt=_.generateTopUV(n,i,it-3,it-2,it-1);F(Tt[0]),F(Tt[1]),F(Tt[2])}function st(ft,vt,yt,it){Et(ft),Et(vt),Et(it),Et(vt),Et(yt),Et(it);let Tt=i.length/3,V=_.generateSideWallUV(n,i,Tt-6,Tt-3,Tt-2,Tt-1);F(V[0]),F(V[1]),F(V[3]),F(V[1]),F(V[2]),F(V[3])}function Et(ft){i.push(l[ft*3+0]),i.push(l[ft*3+1]),i.push(l[ft*3+2])}function F(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new kh[i.type]().fromJSON(i)),new s(n,t.options)}},$x={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Ot(r,o),new Ot(a,l),new Ot(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ot(o,1-l),new Ot(c,1-d),new Ot(h,1-p),new Ot(x,1-g)]:[new Ot(a,1-l),new Ot(u,1-d),new Ot(f,1-p),new Ot(m,1-g)]}};function Jx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class s extends Ss{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},rl=class s extends me{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ge(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new L,h=new Ot,f=new L,p=new L,x=new L,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let v=n+_*u*i,y=Math.sin(v),w=Math.cos(v);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*w,o.push(d.x,d.y,d.z),h.x=_/e,h.y=T/(t.length-1),a.push(h.x,h.y);let E=l[3*T+0]*y,I=l[3*T+1],M=l[3*T+0]*w;c.push(E,I,M)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,w=y,T=y+t.length,E=y+t.length+1,I=y+1;r.push(w,T,I),r.push(E,I,T)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Go=class s extends Ss{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},We=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*h-o;for(let v=0;v<c;v++){let y=v*d-r;p.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),T=_+1+c*g;f.push(v,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ol=class s extends me{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=t,h=(e-t)/i,f=new L,p=new Ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,v=_,y=_+n+1,w=_+n+2,T=_+1;a.push(v,y,T),a.push(y,w,T)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},al=class s extends me{constructor(t=new Wi([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(i,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function c(u){let d=i.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];gi.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=gi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],v=_[0]+d,y=_[1]+d,w=_[2]+d;n.push(v,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Kx(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Kx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var bs=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new L,h=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let T=w/e;d.x=-t*Math.cos(i+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+T*r)*Math.sin(o+v*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(T+y,1-v),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=u[g][_+1],y=u[g][_],w=u[g+1][_],T=u[g+1][_+1];(g!==0||o>0)&&f.push(v,y,T),(g!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ll=class s extends Ss{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Nr=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new L,d=new L,h=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},cl=class s extends me{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],d=new L,h=new L,f=new L,p=new L,x=new L,m=new L,g=new L;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;_(y,r,o,t,f),_(y+.01,r,o,t,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=i;++w){let T=w/i*Math.PI*2,E=-e*Math.cos(T),I=e*Math.sin(T);d.x=f.x+(E*g.x+I*x.x),d.y=f.y+(E*g.y+I*x.y),d.z=f.z+(E*g.z+I*x.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(v/n),u.push(w/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let w=(i+1)*(v-1)+(y-1),T=(i+1)*v+(y-1),E=(i+1)*v+y,I=(i+1)*(v-1)+y;a.push(w,T,I),a.push(T,E,I)}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(u,2));function _(v,y,w,T,E){let I=Math.cos(v),M=Math.sin(v),S=w/y*v,D=Math.cos(S);E.x=T*(2+D)*.5*I,E.y=T*(2+D)*M*.5,E.z=T*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},hl=class s extends me{constructor(t=new ko(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Ot,u=new L,d=[],h=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),g()}function m(v){u=t.getPointAt(v/e,u);let y=o.normals[v],w=o.binormals[v];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,I=Math.sin(E),M=-Math.cos(E);l.x=M*y.x+I*w.x,l.y=M*y.y+I*w.y,l.z=M*y.z+I*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=i;y++){let w=(i+1)*(v-1)+(y-1),T=(i+1)*v+(y-1),E=(i+1)*v+y,I=(i+1)*(v-1)+y;p.push(w,T,I),p.push(T,E,I)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=i;y++)c.x=v/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new kh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ul=class extends me{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new L,r=new L;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,x=h+f;p<x;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),_=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,_),vm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),vm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ae(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vm(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var ym=Object.freeze({__proto__:null,BoxGeometry:Je,CapsuleGeometry:Za,CircleGeometry:$a,ConeGeometry:Zi,CylinderGeometry:qn,DodecahedronGeometry:Ir,EdgesGeometry:Ja,ExtrudeGeometry:sl,IcosahedronGeometry:Fr,LatheGeometry:rl,OctahedronGeometry:Go,PlaneGeometry:We,PolyhedronGeometry:Ss,RingGeometry:ol,ShapeGeometry:al,SphereGeometry:bs,TetrahedronGeometry:ll,TorusGeometry:Nr,TorusKnotGeometry:cl,TubeGeometry:hl,WireframeGeometry:ul}),fl=class extends fn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},dl=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends Le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ml=class extends fn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gl=class extends fn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xl=class extends fn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Ys=class extends fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_l=class extends fn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Ke{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function _r(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function C0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function R0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Zf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function tp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function jx(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){d.push(c.times[f]);for(let x=0;x<u;++x)h.push(c.values[f*u+x])}}d.length!==0&&(c.times=_r(d,c.times.constructor),c.values=_r(h,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Qx(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let p=a.times.length-1,x;if(r<=a.times[0]){let g=u,_=d-u;x=a.values.slice(g,_)}else if(r>=a.times[p]){let g=p*d+u,_=g+d-u;x=a.values.slice(g,_)}else{let g=a.createInterpolant(),_=u,v=d-u;g.evaluate(r),x=g.resultBuffer.slice(_,v)}l==="quaternion"&&new cn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let _=g*f+h;if(l==="quaternion")cn.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let v=f-h*2;for(let y=0;y<v;++y)c.values[_+y]-=x[y]}}}return s.blendMode=zu,s}var Vh=class{static convertArray(t,e){return _r(t,e)}static isTypedArray(t){return C0(t)}static getKeyframeOrder(t){return R0(t)}static sortedArray(t,e,n){return Zf(t,e,n)}static flattenJSON(t,e,n,i){tp(t,e,n,i)}static subclip(t,e,n,i,r=30){return jx(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return Qx(t,e,n,i)}},Zs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Zs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vs:r=t,a=2*e-n;break;case Eo:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vs:o=t,l=2*n-e;break;case Eo:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+_*o[c+w]+v*o[l+w]+y*o[d+w];return r}},qo=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Ml=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&C0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Fa;var $i=class extends Yn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=To;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};Yo.prototype.ValueTypeName="color";var $s=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};$s.prototype.ValueTypeName="number";var Sl=class extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Js=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=To;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Yn{constructor(t,e,n,i){super(t,e,n,i)}};Ks.prototype.ValueTypeName="vector";var js=class{constructor(t="",e=-1,n=[],i=Tc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(e_(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=R0(l);l=Zf(l,1,u),c=Zf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $s(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,p,x){if(f.length!==0){let m=[],g=[];tp(f,m,g,p),m.length!==0&&x.push(new d(h,m,g))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let x=0;x<h[p].morphTargets.length;x++)f[h[p].morphTargets[x]]=-1;for(let x in f){let m=[],g=[];for(let _=0;_!==h[p].morphTargets.length;++_){let v=h[p];m.push(v.time),g.push(v.morphTarget===x?1:0)}i.push(new $s(".morphTargetInfluence["+x+"]",m,g))}l=f.length*o}else{let f=".bones["+e[d].name+"]";n(Ks,f+".position",h,"pos",i),n(Js,f+".quaternion",h,"rot",i),n(Ks,f+".scale",h,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function t_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return Yo;case"quaternion":return Js;case"bool":case"boolean":return $i;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function e_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=t_(s.type);if(s.times===void 0){let e=[],n=[];tp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ci={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qs=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ep=new Qs,Cn=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},$f=class extends Error{constructor(t,e){super(t),this.response=e}},xi=class extends Cn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ci.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ps[t]!==void 0){ps[t].push({onLoad:e,onProgress:n,onError:i});return}ps[t]=[],ps[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ps[t],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,x=0,m=new ReadableStream({start(g){_();function _(){d.read().then(({done:v,value:y})=>{if(v)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let T=0,E=u.length;T<E;T++){let I=u[T];I.onProgress&&I.onProgress(w)}g.enqueue(y),_()}},v=>{g.error(v)})}}});return new Response(m)}else throw new $f(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ci.add(`file:${t}`,c);let u=ps[t];delete ps[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ps[t];if(u===void 0)throw this.manager.itemError(t),c;delete ps[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Hh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new xi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=js.parse(t[n]);e.push(i)}return e}},Gh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new Rr,l=new xi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(d){l.load(t[d],function(h){let f=r.parse(h,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=Ge),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let d=0,h=t.length;d<h;++d)u(d);else l.load(t,function(d){let h=r.parse(d,!0);if(h.isCubemap){let f=h.mipmaps.length/h.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let x=0;x<h.mipmapCount;x++)o[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+x]),o[p].format=h.format,o[p].width=h.width,o[p].height=h.height}a.image=o}else a.image.width=h.width,a.image.height=h.height,a.mipmaps=h.mipmaps;h.mipmapCount===1&&(a.minFilter=Ge),a.format=h.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},vo=new WeakMap,Ki=class extends Cn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ci.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=vo.get(o);d===void 0&&(d=[],vo.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Ro("img");function l(){u(),e&&e(this);let d=vo.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}vo.delete(this),r.manager.itemEnd(t)}function c(d){u(),i&&i(d),Ci.remove(`image:${t}`);let h=vo.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}vo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},Wh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new Ws;r.colorSpace=Ve;let o=new Ki(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Xh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Tn,a=new xi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:li,o.wrapT=c.wrapT!==void 0?c.wrapT:li,o.magFilter=c.magFilter!==void 0?c.magFilter:Ge,o.minFilter=c.minFilter!==void 0?c.minFilter:Ge,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=fi),c.mipmapCount===1&&(o.minFilter=Ge),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},Di=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=new nn,o=new Ki(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Li=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ws=class extends Li{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nf=new fe,Mm=new L,Sm=new L,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),Sm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sm),e.updateMatrixWorld(),Nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jf=class extends bl{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Sr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wl=class extends Li{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},bm=new fe,Ea=new L,Bf=new L,Kf=class extends bl{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ea),Bf.copy(n.position),Bf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bf),n.updateMatrixWorld(),i.makeTranslation(-Ea.x,-Ea.y,-Ea.z),bm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bm,n.coordinateSystem,n.reversedDepth)}},Zn=class extends Li{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ui=class extends Er{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jf=class extends bl{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Li{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Tl=class extends Li{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},El=class extends Li{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Al=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new L)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Cl=class extends Li{constructor(t=new Al,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Rl=class s extends Cn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new xi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Gt().setHex(o.value);break;case"v2":i.uniforms[r].value=new Ot().fromArray(o.value);break;case"v3":i.uniforms[r].value=new L().fromArray(o.value);break;case"v4":i.uniforms[r].value=new Ae().fromArray(o.value);break;case"m3":i.uniforms[r].value=new ye().fromArray(o.value);break;case"m4":i.uniforms[r].value=new fe().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Ot().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:fl,SpriteMaterial:qi,RawShaderMaterial:dl,ShaderMaterial:Ye,PointsMaterial:Fo,MeshPhysicalMaterial:pl,MeshStandardMaterial:Le,MeshPhongMaterial:ml,MeshToonMaterial:gl,MeshNormalMaterial:xl,MeshLambertMaterial:Ys,MeshDepthMaterial:Wo,MeshDistanceMaterial:Xo,MeshBasicMaterial:Ue,MeshMatcapMaterial:_l,LineDashedMaterial:vl,LineBasicMaterial:Ke,Material:fn};return new e[t]}},Zo=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Il=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Pl=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new xi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),_=So(m.type,g),v=new Xs(_,m.stride);return v.uuid=m.uuid,e[p]=v,v}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let o=t.isInstancedBufferGeometry?new Il:new me,a=t.data.index;if(a!==void 0){let f=So(a.type,a.array);o.setIndex(new Ee(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new vs(m,p.itemSize,p.offset,p.normalized)}else{let m=So(p.type,p.array),g=p.isInstancedBufferAttribute?zn:Ee;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(f,x)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let _=p[m],v;if(_.isInterleavedBufferAttribute){let y=i(t.data,_.data);v=new vs(y,_.itemSize,_.offset,_.normalized)}else{let y=So(_.type,_.array);v=new Ee(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[f]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let x=d[f];o.addGroup(x.start,x.count,x.materialIndex)}let h=t.data.boundingSphere;return h!==void 0&&(o.boundingSphere=new on().fromJSON(h)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},qh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?Zo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new xi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+t+".",d.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Zo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new xi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),u=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),e!==void 0){let d=!1;for(let h in o)if(o[h].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Wi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Ha().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Pl;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in ym?a=ym[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Rl;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=js.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(u)}else return l.data?{data:So(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Qs(e);r=new Ki(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=t.length;c<u;c++){let d=t[c],h=d.url;if(Array.isArray(h)){let f=[];for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new Tn(g.data,g.width,g.height)))}i[d.uuid]=new Ai(f)}else{let f=a(d.url);i[d.uuid]=new Ai(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:So(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new Ki(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new Tn(p.data,p.width,p.height)))}n[l.uuid]=new Ai(u)}else{let u=await r(l.url);n[l.uuid]=new Ai(u)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,u;Array.isArray(c)?(u=new Ws,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new Tn:u=new nn,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,n_)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],wm),u.wrapT=n(a.wrap[1],wm)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Tm)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Tm)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(t,e,n,i,r){let o;function a(h){return e[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",h),e[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let f=[];for(let p=0,x=h.length;p<x;p++){let m=h[p];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",h),n[h]}}function c(h){return i[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",h),i[h]}let u,d;switch(t.type){case"Scene":o=new Ii,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new Gt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new za(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Cr(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Xe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new Ui(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Tl(t.color,t.intensity);break;case"DirectionalLight":o=new ji(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Zn(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new El(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new wl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new ws(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new Cl().fromJSON(t);break;case"SkinnedMesh":u=a(t.geometry),d=l(t.material),o=new Va(u,d),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":u=a(t.geometry),d=l(t.material),o=new De(u,d);break;case"InstancedMesh":u=a(t.geometry),d=l(t.material);let h=t.count,f=t.instanceMatrix,p=t.instanceColor;o=new En(u,d,h),o.instanceMatrix=new zn(new Float32Array(f.array),16),p!==void 0&&(o.instanceColor=new zn(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":u=a(t.geometry),d=l(t.material),o=new Wa(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),o.geometry=u,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(x=>{let m=null,g=null;return x.boundingBox!==void 0&&(m=new hn().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(g=new on().fromJSON(x.boundingSphere)),{...x,boundingBox:m,boundingSphere:g}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t._availableInstanceIds,o._availableGeometryIds=t._availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new on().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new hn().fromJSON(t.boundingBox));break;case"LOD":o=new ka;break;case"Line":o=new Pi(a(t.geometry),l(t.material));break;case"LineLoop":o=new Xa(a(t.geometry),l(t.material));break;case"LineSegments":o=new An(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new qa(a(t.geometry),l(t.material));break;case"Sprite":o=new ys(l(t.material));break;case"Group":o=new en;break;case"Bone":o=new Uo;break;default:o=new we}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let h=t.children;for(let f=0;f<h.length;f++)o.add(this.parseObject(h[f],e,n,i,r))}if(t.animations!==void 0){let h=t.animations;for(let f=0;f<h.length;f++){let p=h[f];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let h=t.levels;for(let f=0;f<h.length;f++){let p=h[f],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new we}})}},n_={UVMapping:Xl,CubeReflectionMapping:es,CubeRefractionMapping:Ts,EquirectangularReflectionMapping:er,EquirectangularRefractionMapping:jo,CubeUVReflectionMapping:Br},wm={RepeatWrapping:Bn,ClampToEdgeWrapping:li,MirroredRepeatWrapping:wo},Tm={NearestFilter:xn,NearestMipmapNearestFilter:Pu,NearestMipmapLinearFilter:Or,LinearFilter:Ge,LinearMipmapNearestFilter:Qo,LinearMipmapLinearFilter:fi},Of=new WeakMap,Yh=class extends Cn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ci.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(Of.has(o)===!0)i&&i(Of.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Of.set(l,c),Ci.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ci.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gh,$o=class{static getContext(){return gh===void 0&&(gh=new(window.AudioContext||window.webkitAudioContext)),gh}static setContext(t){gh=t}},Zh=class extends Cn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new xi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);$o.getContext().decodeAudioData(c,function(d){e(d)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},Em=new fe,Am=new fe,fr=new fe,$h=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Xe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Xe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,fr.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(vr*e.fov*.5)/e.zoom,a,l;Am.elements[12]=-i,Em.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,fr.elements[0]=2*e.near/(l-a),fr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(fr),a=-o*e.aspect-r,l=o*e.aspect-r,fr.elements[0]=2*e.near/(l-a),fr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(fr)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Am),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Em)}},Dl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Ll=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},dr=new L,zf=new cn,i_=new L,pr=new L,mr=new L,Jh=class extends we{constructor(){super(),this.type="AudioListener",this.context=$o.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Ll}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(dr,zf,i_),pr.set(0,0,-1).applyQuaternion(zf),mr.set(0,1,0).applyQuaternion(zf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(dr.x,n),e.positionY.linearRampToValueAtTime(dr.y,n),e.positionZ.linearRampToValueAtTime(dr.z,n),e.forwardX.linearRampToValueAtTime(pr.x,n),e.forwardY.linearRampToValueAtTime(pr.y,n),e.forwardZ.linearRampToValueAtTime(pr.z,n),e.upX.linearRampToValueAtTime(mr.x,n),e.upY.linearRampToValueAtTime(mr.y,n),e.upZ.linearRampToValueAtTime(mr.z,n)}else e.setPosition(dr.x,dr.y,dr.z),e.setOrientation(pr.x,pr.y,pr.z,mr.x,mr.y,mr.z)}},Ul=class extends we{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},gr=new L,Cm=new cn,s_=new L,xr=new L,Kh=class extends Ul{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(gr,Cm,s_),xr.set(0,0,1).applyQuaternion(Cm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(gr.x,n),e.positionY.linearRampToValueAtTime(gr.y,n),e.positionZ.linearRampToValueAtTime(gr.z,n),e.orientationX.linearRampToValueAtTime(xr.x,n),e.orientationY.linearRampToValueAtTime(xr.y,n),e.orientationZ.linearRampToValueAtTime(xr.z,n)}else e.setPosition(gr.x,gr.y,gr.z),e.setOrientation(xr.x,xr.y,xr.z)}},jh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Fl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){cn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;cn.multiplyQuaternionsFlat(t,o,t,e,t,n),cn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},np="\\[\\]\\.:\\/",r_=new RegExp("["+np+"]","g"),ip="[^"+np+"]",o_="[^"+np.replace("\\.","")+"]",a_=/((?:WC+[\/:])*)/.source.replace("WC",ip),l_=/(WCOD+)?/.source.replace("WCOD",o_),c_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ip),h_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ip),u_=new RegExp("^"+a_+l_+c_+h_+"$"),f_=["material","materials","bones","map"],Qf=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r_,"")}static parseTrackName(t){let e=u_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);f_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Qf;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let u=0,d=arguments.length;u!==d;++u){let h=arguments[u],f=h.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(h);for(let x=0,m=o;x!==m;++x)r[x].push(new Be(h,n[x],i[x]))}else if(p<c){a=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[f]=x,t[x]=h;for(let g=0,_=o;g!==_;++g){let v=r[g],y=v[x],w=v[p];v[p]=y,w===void 0&&(w=new Be(h,n[g],i[g])),v[x]=w}}else t[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,u=e[c];if(u!==void 0&&u>=r){let d=r++,h=t[d];e[h.uuid]=u,t[u]=h,e[c]=d,t[d]=l;for(let f=0,p=i;f!==p;++f){let x=n[f],m=x[d],g=x[u];x[u]=m,x[d]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],u=c.uuid,d=e[u];if(d!==void 0)if(delete e[u],d<r){let h=--r,f=t[h],p=--o,x=t[p];e[f.uuid]=d,t[d]=f,e[x.uuid]=h,t[h]=x,t.pop();for(let m=0,g=i;m!==g;++m){let _=n[m],v=_[h],y=_[p];_[d]=v,_[h]=y,_.pop()}}else{let h=--o,f=t[h];h>0&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[d]=m[h],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,d=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(d);for(let h=u,f=l.length;h!==f;++h){let p=l[h];d[h]=new Be(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Nl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:ks,endingEnd:ks};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zu:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Tc:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===Ud;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Dd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Vs,i.endingEnd=Vs):(t?i.endingStart=this.zeroSlopeAtStart?Vs:ks:i.endingStart=Eo,e?i.endingEnd=this.zeroSlopeAtEnd?Vs:ks:i.endingEnd=Eo)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},d_=new Float32Array(1),tu=class extends hi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==r;++d){let h=i[d],f=h.name,p=u[f];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=e&&e._propertyBindings[d].binding.parsedPath;p=new Fl(Be.create(n,f,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete d[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new qo(new Float32Array(2),new Float32Array(2),1,d_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?js.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Tc),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Nl(this,o,e,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?js.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},eu=class extends Po{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new wr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},nu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},p_=0,iu=class extends hi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:p_++}),this.name="",this.usage=Co,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},su=class extends Xs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},ru=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Rm=new fe,Jo=class{constructor(t,e,n=0,i=1/0){this.ray=new _s(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(t,e=!0,n=[]){return td(t,this,n,e),n.sort(Im),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)td(t[i],this,n,e);return n.sort(Im),n}};function Im(s,t){return s.distance-t.distance}function td(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)td(r[o],t,e,!0)}}var ou=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=m_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function m_(){this._document.hidden===!1&&this.reset()}var au=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},lu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},cu=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Pm=new Ot,hu=class{constructor(t=new Ot(1/0,1/0),e=new Ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dm=new L,xh=new L,yo=new L,Mo=new L,kf=new L,g_=new L,x_=new L,uu=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Dm.subVectors(t,this.start),xh.subVectors(this.end,this.start);let n=xh.dot(xh),r=xh.dot(Dm)/n;return e&&(r=ge(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=g_,n=x_){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;yo.subVectors(c,a),Mo.subVectors(u,l),kf.subVectors(a,l);let d=yo.dot(yo),h=Mo.dot(Mo),f=Mo.dot(kf);if(d<=i&&h<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(d<=i)r=0,o=f/h,o=ge(o,0,1);else{let p=yo.dot(kf);if(h<=i)o=0,r=ge(-p/d,0,1);else{let x=yo.dot(Mo),m=d*h-x*x;m!==0?r=ge((x*f-p*h)/m,0,1):r=0,o=(x*r+f)/h,o<0?(o=0,r=ge(-p/d,0,1)):o>1&&(o=1,r=ge((x-p)/d,0,1))}}return e.copy(a).add(yo.multiplyScalar(r)),n.copy(l).add(Mo.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Lm=new L,fu=class extends we{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new me,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,u=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new ae(i,3));let r=new Ke({fog:!1,toneMapped:!1});this.cone=new An(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Lm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Lm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Os=new L,_h=new fe,Vf=new fe,du=class extends An{constructor(t){let e=I0(t),n=new me,i=[],r=[];for(let c=0;c<e.length;c++){let u=e[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ae(i,3)),n.setAttribute("color",new ae(r,3));let o=new Ke({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new Gt(255),l=new Gt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Vf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(_h.multiplyMatrices(Vf,a.matrixWorld),Os.setFromMatrixPosition(_h),i.setXYZ(o,Os.x,Os.y,Os.z),_h.multiplyMatrices(Vf,a.parent.matrixWorld),Os.setFromMatrixPosition(_h),i.setXYZ(o+1,Os.x,Os.y,Os.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function I0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...I0(s.children[e]));return t}var pu=class extends De{constructor(t,e,n){let i=new bs(e,4,2),r=new Ue({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},__=new L,Um=new Gt,Fm=new Gt,mu=class extends we{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Go(e);i.rotateY(Math.PI*.5),this.material=new Ue({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Ee(o,3)),this.add(new De(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Um.copy(this.light.color),Fm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Um:Fm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(__.setFromMatrixPosition(this.light.matrixWorld).negate())}},gu=class extends An{constructor(t=10,e=10,n=4473924,i=8947848){n=new Gt(n),i=new Gt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let h=0,f=0,p=-a;h<=e;h++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=h===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new me;u.setAttribute("position",new ae(l,3)),u.setAttribute("color",new ae(c,3));let d=new Ke({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},xu=class extends An{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new Gt(r),o=new Gt(o);let a=[],l=[];if(e>1)for(let d=0;d<e;d++){let h=d/e*(Math.PI*2),f=Math.sin(h)*t,p=Math.cos(h)*t;a.push(0,0,0),a.push(f,0,p);let x=d&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let h=d&1?r:o,f=t-t/n*d;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;a.push(m,0,g),l.push(h.r,h.g,h.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,a.push(m,0,g),l.push(h.r,h.g,h.b)}}let c=new me;c.setAttribute("position",new ae(a,3)),c.setAttribute("color",new ae(l,3));let u=new Ke({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Nm=new L,vh=new L,Bm=new L,_u=class extends we{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new me;i.setAttribute("position",new ae([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Ke({fog:!1,toneMapped:!1});this.lightPlane=new Pi(i,r),this.add(this.lightPlane),i=new me,i.setAttribute("position",new ae([0,0,0,0,0,1],3)),this.targetLine=new Pi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Nm.setFromMatrixPosition(this.light.matrixWorld),vh.setFromMatrixPosition(this.light.target.matrixWorld),Bm.subVectors(vh,Nm),this.lightPlane.lookAt(vh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(vh),this.targetLine.scale.z=Bm.length()}},yh=new L,$e=new Er,vu=class extends An{constructor(t){let e=new me,n=new Ke({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new ae(i,3)),e.setAttribute("color",new ae(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Gt(16755200),u=new Gt(16711680),d=new Gt(43775),h=new Gt(16777215),f=new Gt(3355443);this.setColors(c,u,d,h,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if($e.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===ti)r=-1,o=1;else if(this.camera.coordinateSystem===Mr)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);tn("c",e,t,$e,0,0,r),tn("t",e,t,$e,0,0,o),tn("n1",e,t,$e,-n,-i,r),tn("n2",e,t,$e,n,-i,r),tn("n3",e,t,$e,-n,i,r),tn("n4",e,t,$e,n,i,r),tn("f1",e,t,$e,-n,-i,o),tn("f2",e,t,$e,n,-i,o),tn("f3",e,t,$e,-n,i,o),tn("f4",e,t,$e,n,i,o),tn("u1",e,t,$e,n*.7,i*1.1,r),tn("u2",e,t,$e,-n*.7,i*1.1,r),tn("u3",e,t,$e,0,i*2,r),tn("cf1",e,t,$e,-n,0,o),tn("cf2",e,t,$e,n,0,o),tn("cf3",e,t,$e,0,-i,o),tn("cf4",e,t,$e,0,i,o),tn("cn1",e,t,$e,-n,0,r),tn("cn2",e,t,$e,n,0,r),tn("cn3",e,t,$e,0,-i,r),tn("cn4",e,t,$e,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function tn(s,t,e,n,i,r,o){yh.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,u=a.length;c<u;c++)l.setXYZ(a[c],yh.x,yh.y,yh.z)}}var Mh=new hn,yu=class extends An{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new me;r.setIndex(new Ee(n,1)),r.setAttribute("position",new Ee(i,3)),super(r,new Ke({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Mh.setFromObject(this.object),Mh.isEmpty())return;let t=Mh.min,e=Mh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Mu=class extends An{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new me;r.setIndex(new Ee(n,1)),r.setAttribute("position",new ae(i,3)),super(r,new Ke({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Su=class extends Pi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new me;o.setAttribute("position",new ae(r,3)),o.computeBoundingSphere(),super(o,new Ke({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new me;l.setAttribute("position",new ae(a,3)),l.computeBoundingSphere(),this.add(new De(l,new Ue({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Om=new L,Sh,Hf,bu=class extends we{constructor(t=new L(0,0,1),e=new L(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Sh===void 0&&(Sh=new me,Sh.setAttribute("position",new ae([0,0,0,0,1,0],3)),Hf=new Zi(.5,1,5,1),Hf.translate(0,-.5,0)),this.position.copy(e),this.line=new Pi(Sh,new Ke({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new De(Hf,new Ue({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Om.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Om,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},wu=class extends An{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new me;i.setAttribute("position",new ae(e,3)),i.setAttribute("color",new ae(n,3));let r=new Ke({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Gt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Tu=class{constructor(){this.type="ShapePath",this.color=new Gt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Lr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(g){let _=[];for(let v=0,y=g.length;v<y;v++){let w=g[v],T=new Wi;T.curves=w.curves,_.push(T)}return _}function n(g,_){let v=_.length,y=!1;for(let w=v-1,T=0;T<v;w=T++){let E=_[w],I=_[T],M=I.x-E.x,S=I.y-E.y;if(Math.abs(S)>Number.EPSILON){if(S<0&&(E=_[T],M=-M,I=_[w],S=-S),g.y<E.y||g.y>I.y)continue;if(g.y===E.y){if(g.x===E.x)return!0}else{let D=S*(g.x-E.x)-M*(g.y-E.y);if(D===0)return!0;if(D<0)continue;y=!y}}else{if(g.y!==E.y)continue;if(I.x<=g.x&&g.x<=E.x||E.x<=g.x&&g.x<=I.x)return!0}}return y}let i=gi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Wi,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=t?!u:u;let d=[],h=[],f=[],p=0,x;h[p]=void 0,f[p]=[];for(let g=0,_=r.length;g<_;g++)a=r[g],x=a.getPoints(),o=i(x),o=t?!o:o,o?(!u&&h[p]&&p++,h[p]={s:new Wi,p:x},h[p].s.curves=a.curves,u&&p++,f[p]=[]):f[p].push({h:a,p:x[0]});if(!h[0])return e(r);if(h.length>1){let g=!1,_=0;for(let v=0,y=h.length;v<y;v++)d[v]=[];for(let v=0,y=h.length;v<y;v++){let w=f[v];for(let T=0;T<w.length;T++){let E=w[T],I=!0;for(let M=0;M<h.length;M++)n(E.p,h[M].p)&&(v!==M&&_++,I?(I=!1,d[M].push(E)):g=!0);I&&d[v].push(E)}}_>0&&g===!1&&(f=d)}let m;for(let g=0,_=h.length;g<_;g++){l=h[g].s,c.push(l),m=f[g];for(let v=0,y=m.length;v<y;v++)l.holes.push(m[v].h)}return c}},Eu=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function v_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function y_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function M_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Hu(s,t,e,n){let i=S_(n);switch(e){case Nu:return s*t;case Hr:return s*t/i.components*i.byteLength;case ta:return s*t/i.components*i.byteLength;case Ou:return s*t*2/i.components*i.byteLength;case $l:return s*t*2/i.components*i.byteLength;case Bu:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case Jl:return s*t*4/i.components*i.byteLength;case ea:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(s,16)*Math.max(t,8)/4;case Kl:case Ql:return Math.max(s,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bc:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S_(s){switch(s){case ni:case Du:return{byteLength:1,components:1};case zr:case Lu:case ns:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case _i:case ql:case Xn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Au=class{static contain(t,e){return v_(t,e)}static cover(t,e){return y_(t,e)}static fill(t){return M_(t)}static getByteLength(t,e,n,i){return Hu(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tg(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function b_(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,P_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,O_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Y_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Z_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_v=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ly=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_y=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Iy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Py=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ny=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$y=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,e2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:w_,alphahash_pars_fragment:T_,alphamap_fragment:E_,alphamap_pars_fragment:A_,alphatest_fragment:C_,alphatest_pars_fragment:R_,aomap_fragment:I_,aomap_pars_fragment:P_,batching_pars_vertex:D_,batching_vertex:L_,begin_vertex:U_,beginnormal_vertex:F_,bsdfs:N_,iridescence_fragment:B_,bumpmap_pars_fragment:O_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:k_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:H_,color_fragment:G_,color_pars_fragment:W_,color_pars_vertex:X_,color_vertex:q_,common:Y_,cube_uv_reflection_fragment:Z_,defaultnormal_vertex:$_,displacementmap_pars_vertex:J_,displacementmap_vertex:K_,emissivemap_fragment:j_,emissivemap_pars_fragment:Q_,colorspace_fragment:tv,colorspace_pars_fragment:ev,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:hv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:fv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:xv,lights_toon_pars_fragment:_v,lights_phong_fragment:vv,lights_phong_pars_fragment:yv,lights_physical_fragment:Mv,lights_physical_pars_fragment:Sv,lights_fragment_begin:bv,lights_fragment_maps:wv,lights_fragment_end:Tv,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Iv,map_pars_fragment:Pv,map_particle_fragment:Dv,map_particle_pars_fragment:Lv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Nv,morphcolor_vertex:Bv,morphnormal_vertex:Ov,morphtarget_pars_vertex:zv,morphtarget_vertex:kv,normal_fragment_begin:Vv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Wv,normal_vertex:Xv,normalmap_pars_fragment:qv,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:Zv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Jv,opaque_fragment:Kv,packing:jv,premultiplied_alpha_fragment:Qv,project_vertex:ty,dithering_fragment:ey,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:oy,shadowmap_vertex:ay,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:_y,uv_pars_fragment:vy,uv_pars_vertex:yy,uv_vertex:My,worldpos_vertex:Sy,background_vert:by,background_frag:wy,backgroundCube_vert:Ty,backgroundCube_frag:Ey,cube_vert:Ay,cube_frag:Cy,depth_vert:Ry,depth_frag:Iy,distanceRGBA_vert:Py,distanceRGBA_frag:Dy,equirect_vert:Ly,equirect_frag:Uy,linedashed_vert:Fy,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:Oy,meshlambert_vert:zy,meshlambert_frag:ky,meshmatcap_vert:Vy,meshmatcap_frag:Hy,meshnormal_vert:Gy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:Zy,meshtoon_vert:$y,meshtoon_frag:Jy,points_vert:Ky,points_frag:jy,shadow_vert:Qy,shadow_frag:t2,sprite_vert:e2,sprite_frag:n2},oe={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ni={basic:{uniforms:kn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:kn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Gt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:kn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:kn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:kn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Gt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:kn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:kn([oe.points,oe.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:kn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:kn([oe.common,oe.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:kn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:kn([oe.sprite,oe.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:kn([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:kn([oe.lights,oe.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ni.physical={uniforms:kn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Gu={r:0,b:0,g:0},Wr=new un,i2=new fe;function s2(s,t,e,n,i,r,o){let a=new Gt(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,w=p(v);w===null?g(a,l):w&&w.isColor&&(g(w,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===Br)?(u===void 0&&(u=new De(new Je(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Gr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Wr.copy(y.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(Wr)),u.material.toneMapped=Pe.getTransfer(w.colorSpace)!==Oe,(d!==w||h!==w.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=w,h=w.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new De(new We(2,2),new Ye({name:"BackgroundMaterial",uniforms:Gr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(w.colorSpace)!==Oe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,h=w.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(Gu,Kd(s)),n.buffers.color.setClear(Gu.r,Gu.g,Gu.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:_}}function r2(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(S,D,H,W,tt){let xt=!1,ot=d(W,H,D);r!==ot&&(r=ot,c(r.object)),xt=f(S,W,H,tt),xt&&p(S,W,H,tt),tt!==null&&t.update(tt,s.ELEMENT_ARRAY_BUFFER),(xt||o)&&(o=!1,y(S,D,H,W),tt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function d(S,D,H){let W=H.wireframe===!0,tt=n[S.id];tt===void 0&&(tt={},n[S.id]=tt);let xt=tt[D.id];xt===void 0&&(xt={},tt[D.id]=xt);let ot=xt[W];return ot===void 0&&(ot=h(l()),xt[W]=ot),ot}function h(S){let D=[],H=[],W=[];for(let tt=0;tt<e;tt++)D[tt]=0,H[tt]=0,W[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:W,object:S,attributes:{},index:null}}function f(S,D,H,W){let tt=r.attributes,xt=D.attributes,ot=0,At=H.getAttributes();for(let nt in At)if(At[nt].location>=0){let lt=tt[nt],Bt=xt[nt];if(Bt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(Bt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(Bt=S.instanceColor)),lt===void 0||lt.attribute!==Bt||Bt&&lt.data!==Bt.data)return!0;ot++}return r.attributesNum!==ot||r.index!==W}function p(S,D,H,W){let tt={},xt=D.attributes,ot=0,At=H.getAttributes();for(let nt in At)if(At[nt].location>=0){let lt=xt[nt];lt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let Bt={};Bt.attribute=lt,lt&&lt.data&&(Bt.data=lt.data),tt[nt]=Bt,ot++}r.attributes=tt,r.attributesNum=ot,r.index=W}function x(){let S=r.newAttributes;for(let D=0,H=S.length;D<H;D++)S[D]=0}function m(S){g(S,0)}function g(S,D){let H=r.newAttributes,W=r.enabledAttributes,tt=r.attributeDivisors;H[S]=1,W[S]===0&&(s.enableVertexAttribArray(S),W[S]=1),tt[S]!==D&&(s.vertexAttribDivisor(S,D),tt[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let H=0,W=D.length;H<W;H++)D[H]!==S[H]&&(s.disableVertexAttribArray(H),D[H]=0)}function v(S,D,H,W,tt,xt,ot){ot===!0?s.vertexAttribIPointer(S,D,H,tt,xt):s.vertexAttribPointer(S,D,H,W,tt,xt)}function y(S,D,H,W){x();let tt=W.attributes,xt=H.getAttributes(),ot=D.defaultAttributeValues;for(let At in xt){let nt=xt[At];if(nt.location>=0){let Y=tt[At];if(Y===void 0&&(At==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),At==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let lt=Y.normalized,Bt=Y.itemSize,kt=t.get(Y);if(kt===void 0)continue;let ie=kt.buffer,Kt=kt.type,Vt=kt.bytesPerElement,mt=Kt===s.INT||Kt===s.UNSIGNED_INT||Y.gpuType===ql;if(Y.isInterleavedBufferAttribute){let Z=Y.data,et=Z.stride,$=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<nt.locationSize;_t++)g(nt.location+_t,Z.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<nt.locationSize;_t++)m(nt.location+_t);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let _t=0;_t<nt.locationSize;_t++)v(nt.location+_t,Bt/nt.locationSize,Kt,lt,et*Vt,($+Bt/nt.locationSize*_t)*Vt,mt)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<nt.locationSize;Z++)g(nt.location+Z,Y.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<nt.locationSize;Z++)m(nt.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Z=0;Z<nt.locationSize;Z++)v(nt.location+Z,Bt/nt.locationSize,Kt,lt,Bt*Vt,Bt/nt.locationSize*Z*Vt,mt)}}else if(ot!==void 0){let lt=ot[At];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(nt.location,lt);break;case 3:s.vertexAttrib3fv(nt.location,lt);break;case 4:s.vertexAttrib4fv(nt.location,lt);break;default:s.vertexAttrib1fv(nt.location,lt)}}}}_()}function w(){I();for(let S in n){let D=n[S];for(let H in D){let W=D[H];for(let tt in W)u(W[tt].object),delete W[tt];delete D[H]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let H in D){let W=D[H];for(let tt in W)u(W[tt].object),delete W[tt];delete D[H]}delete n[S.id]}function E(S){for(let D in n){let H=n[D];if(H[S.id]===void 0)continue;let W=H[S.id];for(let tt in W)u(W[tt].object),delete W[tt];delete H[S.id]}}function I(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function o2(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let p=0;p<d;p++)f+=u[p];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*h[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function a2(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==On&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ni&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Xn&&!I)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function l2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ti,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,v=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,v,f);for(let w=0;w!==v;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function c2(s){let t=new WeakMap;function e(o,a){return a===er?o.mapping=es:a===jo&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===er||a===jo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oa(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oa=4,P0=[.125,.215,.35,.446,.526,.582],Yr=20,sp=new Ui,D0=new Gt,rp=null,op=0,ap=0,lp=!1,qr=(1+Math.sqrt(5))/2,ra=1/qr,L0=[new L(-qr,ra,0),new L(qr,ra,0),new L(-ra,0,qr),new L(ra,0,qr),new L(0,qr,-ra),new L(0,qr,ra),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],h2=new L,Cc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=h2}=r;rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rp,op,ap),this._renderer.xr.enabled=lp,t.scissorTest=!1,Wu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:ns,format:On,colorSpace:Gs,depthBuffer:!1},i=U0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u2(r)),this._blurMaterial=f2(r,t,e)}return i}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,sp)}_sceneToCubeUV(t,e,n,i,r){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(D0),d.toneMapping=ts,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new Ue({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new De(new Je,x),g=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,g=!0):(x.color.copy(D0),g=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;Wu(i,y*w,v>2?w:0,w,w),d.setRenderTarget(i),g&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===es||t.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,sp)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=L0[(i-r-1)%L0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new De(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yr-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):Yr;m>Yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yr}`);let g=[],_=0;for(let E=0;E<Yr;++E){let I=E/x,M=Math.exp(-I*I/2);g.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<g.length;E++)g[E]=g[E]/_;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-oa?i-v+oa:0),T=4*(this._cubeSize-y);Wu(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(d,sp)}};function u2(s){let t=[],e=[],n=[],i=s,r=s-oa+1+P0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-oa?l=P0[o-s+oa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,x=3,m=2,g=1,_=new Float32Array(x*p*f),v=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,I=T>2?0:-1,M=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];_.set(M,x*p*T),v.set(h,m*p*T);let S=[T,T,T,T,T,T];y.set(S,g*p*T)}let w=new me;w.setAttribute("position",new Ee(_,x)),w.setAttribute("uv",new Ee(v,m)),w.setAttribute("faceIndex",new Ee(y,g)),t.push(w),i>oa&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function U0(s,t,e){let n=new _n(s,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wu(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function f2(s,t,e){let n=new Float32Array(Yr),i=new L(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function F0(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function N0(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function _p(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function d2(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===er||l===jo,u=l===es||l===Ts;if(c||u){let d=t.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Cc(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Cc(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p2(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m2(s,t,e,n){let i={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],T=_[v+1],E=_[v+2];h.push(w,T,T,E,E,w)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,T=v+1,E=v+2;h.push(w,T,T,E,E,w)}}else return;let m=new($d(h)?Lo:Do)(h,1);m.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function g2(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function d(h,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)c(h[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=f[_]*x[_];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function x2(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _2(s,t,e){let n=new WeakMap,i=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*d),E=new br(T,y,w,d);E.type=Xn,E.needsUpdate=!0;let I=v*4;for(let S=0;S<d;S++){let D=m[S],H=g[S],W=_[S],tt=y*w*4*S;for(let xt=0;xt<D.count;xt++){let ot=xt*I;f===!0&&(i.fromBufferAttribute(D,xt),T[tt+ot+0]=i.x,T[tt+ot+1]=i.y,T[tt+ot+2]=i.z,T[tt+ot+3]=0),p===!0&&(i.fromBufferAttribute(H,xt),T[tt+ot+4]=i.x,T[tt+ot+5]=i.y,T[tt+ot+6]=i.z,T[tt+ot+7]=0),x===!0&&(i.fromBufferAttribute(W,xt),T[tt+ot+8]=i.x,T[tt+ot+9]=i.y,T[tt+ot+10]=i.z,T[tt+ot+11]=W.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new Ot(y,w)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function v2(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var eg=new nn,B0=new qs(1,1),ng=new br,ig=new wr,sg=new Ws,O0=[],z0=[],k0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function la(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=O0[i];if(r===void 0&&(r=new Float32Array(i),O0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function dn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qu(s,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function y2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function M2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;s.uniform2fv(this.addr,t),pn(e,t)}}function S2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;s.uniform3fv(this.addr,t),pn(e,t)}}function b2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;s.uniform4fv(this.addr,t),pn(e,t)}}function w2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;H0.set(n),s.uniformMatrix2fv(this.addr,!1,H0),pn(e,n)}}function T2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;V0.set(n),s.uniformMatrix3fv(this.addr,!1,V0),pn(e,n)}}function E2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;k0.set(n),s.uniformMatrix4fv(this.addr,!1,k0),pn(e,n)}}function A2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function C2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;s.uniform2iv(this.addr,t),pn(e,t)}}function R2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;s.uniform3iv(this.addr,t),pn(e,t)}}function I2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;s.uniform4iv(this.addr,t),pn(e,t)}}function P2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function D2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;s.uniform2uiv(this.addr,t),pn(e,t)}}function L2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;s.uniform3uiv(this.addr,t),pn(e,t)}}function U2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;s.uniform4uiv(this.addr,t),pn(e,t)}}function F2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(B0.compareFunction=ku,r=B0):r=eg,e.setTexture2D(t||r,i)}function N2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ig,i)}function B2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sg,i)}function O2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ng,i)}function z2(s){switch(s){case 5126:return y2;case 35664:return M2;case 35665:return S2;case 35666:return b2;case 35674:return w2;case 35675:return T2;case 35676:return E2;case 5124:case 35670:return A2;case 35667:case 35671:return C2;case 35668:case 35672:return R2;case 35669:case 35673:return I2;case 5125:return P2;case 36294:return D2;case 36295:return L2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return O2}}function k2(s,t){s.uniform1fv(this.addr,t)}function V2(s,t){let e=la(t,this.size,2);s.uniform2fv(this.addr,e)}function H2(s,t){let e=la(t,this.size,3);s.uniform3fv(this.addr,e)}function G2(s,t){let e=la(t,this.size,4);s.uniform4fv(this.addr,e)}function W2(s,t){let e=la(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function X2(s,t){let e=la(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function q2(s,t){let e=la(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Y2(s,t){s.uniform1iv(this.addr,t)}function Z2(s,t){s.uniform2iv(this.addr,t)}function $2(s,t){s.uniform3iv(this.addr,t)}function J2(s,t){s.uniform4iv(this.addr,t)}function K2(s,t){s.uniform1uiv(this.addr,t)}function j2(s,t){s.uniform2uiv(this.addr,t)}function Q2(s,t){s.uniform3uiv(this.addr,t)}function tM(s,t){s.uniform4uiv(this.addr,t)}function eM(s,t,e){let n=this.cache,i=t.length,r=qu(e,i);dn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||eg,r[o])}function nM(s,t,e){let n=this.cache,i=t.length,r=qu(e,i);dn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ig,r[o])}function iM(s,t,e){let n=this.cache,i=t.length,r=qu(e,i);dn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||sg,r[o])}function sM(s,t,e){let n=this.cache,i=t.length,r=qu(e,i);dn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ng,r[o])}function rM(s){switch(s){case 5126:return k2;case 35664:return V2;case 35665:return H2;case 35666:return G2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return $2;case 35669:case 35673:return J2;case 5125:return K2;case 36294:return j2;case 36295:return Q2;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var hp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z2(e.type)}},up=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rM(e.type)}},fp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},cp=/(\w+)(\])?(\[|\.)?/g;function G0(s,t){s.seq.push(t),s.map[t.id]=t}function oM(s,t,e){let n=s.name,i=n.length;for(cp.lastIndex=0;;){let r=cp.exec(n),o=cp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){G0(e,c===void 0?new hp(a,s,t):new up(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new fp(a),G0(e,d)),e=d}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);oM(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function W0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var aM=37297,lM=0;function cM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var X0=new ye;function hM(s){Pe._getMatrix(X0,Pe.workingColorSpace,s);let t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(s)){case Ao:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function q0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cM(s.getShaderSource(t),a)}else return r}function uM(s,t){let e=hM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fM(s,t){let e;switch(t){case Td:e="Linear";break;case Ed:e="Reinhard";break;case Ad:e="Cineon";break;case Wl:e="ACESFilmic";break;case Rd:e="AgX";break;case Id:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xu=new L;function dM(){Pe.getLuminanceCoefficients(Xu);let s=Xu.x.toFixed(4),t=Xu.y.toFixed(4),e=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function mM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ac(s){return s!==""}function Y0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Z0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(s){return s.replace(xM,vM)}var _M=new Map;function vM(s,t){let e=xe[t];if(e===void 0){let n=_M.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dp(e)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(s){return s.replace(yM,MM)}function MM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function J0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function SM(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tr?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function bM(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case Ts:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wM(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function TM(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ko:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function EM(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function AM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=SM(e),c=bM(e),u=wM(e),d=TM(e),h=EM(e),f=pM(e),p=mM(r),x=i.createProgram(),m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ac).join(`
`),g.length>0&&(g+=`
`)):(m=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),g=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?xe.tonemapping_pars_fragment:"",e.toneMapping!==ts?fM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,uM("linearToOutputTexel",e.outputColorSpace),dM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),o=dp(o),o=Y0(o,e),o=Z0(o,e),a=dp(a),a=Y0(a,e),a=Z0(a,e),o=$0(o),a=$0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+m+o,y=_+g+a,w=W0(i,i.VERTEX_SHADER,v),T=W0(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(D){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(x)||"",W=i.getShaderInfoLog(w)||"",tt=i.getShaderInfoLog(T)||"",xt=H.trim(),ot=W.trim(),At=tt.trim(),nt=!0,Y=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(nt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,T);else{let lt=q0(i,w,"vertex"),Bt=q0(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+xt+`
`+lt+`
`+Bt)}else xt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",xt):(ot===""||At==="")&&(Y=!1);Y&&(D.diagnostics={runnable:nt,programLog:xt,vertexShader:{log:ot,prefix:m},fragmentShader:{log:At,prefix:g}})}i.deleteShader(w),i.deleteShader(T),I=new aa(i,x),M=gM(i,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,aM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var CM=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mp(t),e.set(t,n)),n}},mp=class{constructor(t){this.id=CM++,this.code=t,this.usedTimes=0}};function RM(s,t,e,n,i,r,o){let a=new Tr,l=new pp,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,D,H,W){let tt=H.fog,xt=W.geometry,ot=M.isMeshStandardMaterial?H.environment:null,At=(M.isMeshStandardMaterial?e:t).get(M.envMap||ot),nt=At&&At.mapping===Br?At.image.height:null,Y=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let lt=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Bt=lt!==void 0?lt.length:0,kt=0;xt.morphAttributes.position!==void 0&&(kt=1),xt.morphAttributes.normal!==void 0&&(kt=2),xt.morphAttributes.color!==void 0&&(kt=3);let ie,Kt,Vt,mt;if(Y){let _e=Ni[Y];ie=_e.vertexShader,Kt=_e.fragmentShader}else ie=M.vertexShader,Kt=M.fragmentShader,l.update(M),Vt=l.getVertexShaderID(M),mt=l.getFragmentShaderID(M);let Z=s.getRenderTarget(),et=s.state.buffers.depth.getReversed(),$=W.isInstancedMesh===!0,_t=W.isBatchedMesh===!0,st=!!M.map,Et=!!M.matcap,F=!!At,ft=!!M.aoMap,vt=!!M.lightMap,yt=!!M.bumpMap,it=!!M.normalMap,Tt=!!M.displacementMap,V=!!M.emissiveMap,K=!!M.metalnessMap,bt=!!M.roughnessMap,It=M.anisotropy>0,A=M.clearcoat>0,b=M.dispersion>0,q=M.iridescence>0,k=M.sheen>0,B=M.transmission>0,X=It&&!!M.anisotropyMap,z=A&&!!M.clearcoatMap,G=A&&!!M.clearcoatNormalMap,dt=A&&!!M.clearcoatRoughnessMap,gt=q&&!!M.iridescenceMap,Mt=q&&!!M.iridescenceThicknessMap,Nt=k&&!!M.sheenColorMap,Qt=k&&!!M.sheenRoughnessMap,jt=!!M.specularMap,qt=!!M.specularColorMap,le=!!M.specularIntensityMap,J=B&&!!M.transmissionMap,Ft=B&&!!M.thicknessMap,Wt=!!M.gradientMap,$t=!!M.alphaMap,zt=M.alphaTest>0,Ct=!!M.alphaHash,re=!!M.extensions,Zt=ts;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Zt=s.toneMapping);let pe={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:Kt,defines:M.defines,customVertexShaderID:Vt,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:_t,batchingColor:_t&&W._colorsTexture!==null,instancing:$,instancingColor:$&&W.instanceColor!==null,instancingMorph:$&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Gs,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Et,envMap:F,envMapMode:F&&At.mapping,envMapCubeUVHeight:nt,aoMap:ft,lightMap:vt,bumpMap:yt,normalMap:it,displacementMap:h&&Tt,emissiveMap:V,normalMapObjectSpace:it&&M.normalMapType===kd,normalMapTangentSpace:it&&M.normalMapType===Es,metalnessMap:K,roughnessMap:bt,anisotropy:It,anisotropyMap:X,clearcoat:A,clearcoatMap:z,clearcoatNormalMap:G,clearcoatRoughnessMap:dt,dispersion:b,iridescence:q,iridescenceMap:gt,iridescenceThicknessMap:Mt,sheen:k,sheenColorMap:Nt,sheenRoughnessMap:Qt,specularMap:jt,specularColorMap:qt,specularIntensityMap:le,transmission:B,transmissionMap:J,thicknessMap:Ft,gradientMap:Wt,opaque:M.transparent===!1&&M.blending===Ri&&M.alphaToCoverage===!1,alphaMap:$t,alphaTest:zt,alphaHash:Ct,combine:M.combine,mapUv:st&&x(M.map.channel),aoMapUv:ft&&x(M.aoMap.channel),lightMapUv:vt&&x(M.lightMap.channel),bumpMapUv:yt&&x(M.bumpMap.channel),normalMapUv:it&&x(M.normalMap.channel),displacementMapUv:Tt&&x(M.displacementMap.channel),emissiveMapUv:V&&x(M.emissiveMap.channel),metalnessMapUv:K&&x(M.metalnessMap.channel),roughnessMapUv:bt&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:z&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:G&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(M.sheenRoughnessMap.channel),specularMapUv:jt&&x(M.specularMap.channel),specularColorMapUv:qt&&x(M.specularColorMap.channel),specularIntensityMapUv:le&&x(M.specularIntensityMap.channel),transmissionMapUv:J&&x(M.transmissionMap.channel),thicknessMapUv:Ft&&x(M.thicknessMap.channel),alphaMapUv:$t&&x(M.alphaMap.channel),vertexTangents:!!xt.attributes.tangent&&(it||It),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!xt.attributes.uv&&(st||$t),fog:!!tt,useFog:M.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:et,skinning:W.isSkinnedMesh===!0,morphTargets:xt.morphAttributes.position!==void 0,morphNormals:xt.morphAttributes.normal!==void 0,morphColors:xt.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&Pe.getTransfer(M.map.colorSpace)===Oe,decodeVideoTextureEmissive:V&&M.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(M.emissiveMap.colorSpace)===Oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rn,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&M.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function g(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(_(S,M),v(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let S=p[M.type],D;if(S){let H=Ni[S];D=jd.clone(H.uniforms)}else D=M.uniforms;return D}function w(M,S){let D;for(let H=0,W=u.length;H<W;H++){let tt=u[H];if(tt.cacheKey===S){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new AM(s,S,M,r),u.push(D)),D}function T(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:I}}function IM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function PM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function K0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function j0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,f,p,x,m){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:m},s[t]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=f,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=x,g.group=m),t++,g}function a(d,h,f,p,x,m){let g=o(d,h,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(d,h,f,p,x,m){let g=o(d,h,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,h){e.length>1&&e.sort(d||PM),n.length>1&&n.sort(h||K0),i.length>1&&i.sort(h||K0)}function u(){for(let d=t,h=s.length;d<h;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function DM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new j0,s.set(n,[o])):i>=r.length?(o=new j0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function LM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function UM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var FM=0;function NM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function BM(s){let t=new LM,e=UM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new fe,o=new fe;function a(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,v=0,y=0,w=0,T=0,E=0;c.sort(NM);for(let M=0,S=c.length;M<S;M++){let D=c[M],H=D.color,W=D.intensity,tt=D.distance,xt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*W,d+=H.g*W,h+=H.b*W;else if(D.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(D.sh.coefficients[ot],W);E++}else if(D.isDirectionalLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let At=D.shadow,nt=e.get(D);nt.shadowIntensity=At.intensity,nt.shadowBias=At.bias,nt.shadowNormalBias=At.normalBias,nt.shadowRadius=At.radius,nt.shadowMapSize=At.mapSize,n.directionalShadow[f]=nt,n.directionalShadowMap[f]=xt,n.directionalShadowMatrix[f]=D.shadow.matrix,_++}n.directional[f]=ot,f++}else if(D.isSpotLight){let ot=t.get(D);ot.position.setFromMatrixPosition(D.matrixWorld),ot.color.copy(H).multiplyScalar(W),ot.distance=tt,ot.coneCos=Math.cos(D.angle),ot.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ot.decay=D.decay,n.spot[x]=ot;let At=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,At.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=At.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=At.intensity,nt.shadowBias=At.bias,nt.shadowNormalBias=At.normalBias,nt.shadowRadius=At.radius,nt.shadowMapSize=At.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=xt,y++}x++}else if(D.isRectAreaLight){let ot=t.get(D);ot.color.copy(H).multiplyScalar(W),ot.halfWidth.set(D.width*.5,0,0),ot.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=ot,m++}else if(D.isPointLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),ot.distance=D.distance,ot.decay=D.decay,D.castShadow){let At=D.shadow,nt=e.get(D);nt.shadowIntensity=At.intensity,nt.shadowBias=At.bias,nt.shadowNormalBias=At.normalBias,nt.shadowRadius=At.radius,nt.shadowMapSize=At.mapSize,nt.shadowCameraNear=At.camera.near,nt.shadowCameraFar=At.camera.far,n.pointShadow[p]=nt,n.pointShadowMap[p]=xt,n.pointShadowMatrix[p]=D.shadow.matrix,v++}n.point[p]=ot,p++}else if(D.isHemisphereLight){let ot=t.get(D);ot.skyColor.copy(D.color).multiplyScalar(W),ot.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[g]=ot,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==g||I.numDirectionalShadows!==_||I.numPointShadows!==v||I.numSpotShadows!==y||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=f,I.pointLength=p,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=g,I.numDirectionalShadows=_,I.numPointShadows=v,I.numSpotShadows=y,I.numSpotMaps=w,I.numLightProbes=E,n.version=FM++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let v=c[g];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Q0(s){let t=new BM(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function OM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Q0(s),t.set(i,[a])):r>=o.length?(a=new Q0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function VM(s,t,e){let n=new Ms,i=new Ot,r=new Ot,o=new Ae,a=new Wo({depthPacking:zd}),l=new Xo,c={},u=e.maxTextureSize,d={[Xi]:vn,[vn]:Xi,[Rn]:Rn},h=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:zM,fragmentShader:kM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let g=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Qi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=g!==Fi&&this.type===Fi,tt=g===Fi&&this.type!==Fi;for(let xt=0,ot=T.length;xt<ot;xt++){let At=T[xt],nt=At.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",At,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;i.copy(nt.mapSize);let Y=nt.getFrameExtents();if(i.multiply(Y),r.copy(nt.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Y.x),i.x=r.x*Y.x,nt.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Y.y),i.y=r.y*Y.y,nt.mapSize.y=r.y)),nt.map===null||W===!0||tt===!0){let Bt=this.type!==Fi?{minFilter:xn,magFilter:xn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new _n(i.x,i.y,Bt),nt.map.texture.name=At.name+".shadowMap",nt.camera.updateProjectionMatrix()}s.setRenderTarget(nt.map),s.clear();let lt=nt.getViewportCount();for(let Bt=0;Bt<lt;Bt++){let kt=nt.getViewport(Bt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),H.viewport(o),nt.updateMatrices(At,Bt),n=nt.getFrustum(),y(E,I,nt.camera,At,this.type)}nt.isPointLightShadow!==!0&&this.type===Fi&&_(nt,I),nt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(M,S,D)};function _(T,E){let I=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _n(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,I,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,I,f,x,null)}function v(T,E,I,M){let S=null,D=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let H=S.uuid,W=E.uuid,tt=c[H];tt===void 0&&(tt={},c[H]=tt);let xt=tt[W];xt===void 0&&(xt=S.clone(),tt[W]=xt,E.addEventListener("dispose",w)),S=xt}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Fi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=s.properties.get(S);H.light=I}return S}function y(T,E,I,M,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Fi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let W=t.update(T),tt=T.material;if(Array.isArray(tt)){let xt=W.groups;for(let ot=0,At=xt.length;ot<At;ot++){let nt=xt[ot],Y=tt[nt.materialIndex];if(Y&&Y.visible){let lt=v(T,Y,M,S);T.onBeforeShadow(s,T,E,I,W,lt,nt),s.renderBufferDirect(I,null,W,lt,T,nt),T.onAfterShadow(s,T,E,I,W,lt,nt)}}}else if(tt.visible){let xt=v(T,tt,M,S);T.onBeforeShadow(s,T,E,I,W,xt,null),s.renderBufferDirect(I,null,W,xt,T,null),T.onAfterShadow(s,T,E,I,W,xt,null)}}let H=T.children;for(let W=0,tt=H.length;W<tt;W++)y(H[W],E,I,M,S)}function w(T){T.target.removeEventListener("dispose",w);for(let I in c){let M=c[I],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var HM={[Bl]:Ol,[zl]:Hl,[kl]:Gl,[Hs]:Vl,[Ol]:Bl,[Hl]:zl,[Gl]:kl,[Vl]:Hs};function GM(s,t){function e(){let J=!1,Ft=new Ae,Wt=null,$t=new Ae(0,0,0,0);return{setMask:function(zt){Wt!==zt&&!J&&(s.colorMask(zt,zt,zt,zt),Wt=zt)},setLocked:function(zt){J=zt},setClear:function(zt,Ct,re,Zt,pe){pe===!0&&(zt*=Zt,Ct*=Zt,re*=Zt),Ft.set(zt,Ct,re,Zt),$t.equals(Ft)===!1&&(s.clearColor(zt,Ct,re,Zt),$t.copy(Ft))},reset:function(){J=!1,Wt=null,$t.set(-1,0,0,0)}}}function n(){let J=!1,Ft=!1,Wt=null,$t=null,zt=null;return{setReversed:function(Ct){if(Ft!==Ct){let re=t.get("EXT_clip_control");Ct?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Ft=Ct;let Zt=zt;zt=null,this.setClear(Zt)}},getReversed:function(){return Ft},setTest:function(Ct){Ct?Z(s.DEPTH_TEST):et(s.DEPTH_TEST)},setMask:function(Ct){Wt!==Ct&&!J&&(s.depthMask(Ct),Wt=Ct)},setFunc:function(Ct){if(Ft&&(Ct=HM[Ct]),$t!==Ct){switch(Ct){case Bl:s.depthFunc(s.NEVER);break;case Ol:s.depthFunc(s.ALWAYS);break;case zl:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case kl:s.depthFunc(s.EQUAL);break;case Vl:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case Gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$t=Ct}},setLocked:function(Ct){J=Ct},setClear:function(Ct){zt!==Ct&&(Ft&&(Ct=1-Ct),s.clearDepth(Ct),zt=Ct)},reset:function(){J=!1,Wt=null,$t=null,zt=null,Ft=!1}}}function i(){let J=!1,Ft=null,Wt=null,$t=null,zt=null,Ct=null,re=null,Zt=null,pe=null;return{setTest:function(_e){J||(_e?Z(s.STENCIL_TEST):et(s.STENCIL_TEST))},setMask:function(_e){Ft!==_e&&!J&&(s.stencilMask(_e),Ft=_e)},setFunc:function(_e,Ze,yn){(Wt!==_e||$t!==Ze||zt!==yn)&&(s.stencilFunc(_e,Ze,yn),Wt=_e,$t=Ze,zt=yn)},setOp:function(_e,Ze,yn){(Ct!==_e||re!==Ze||Zt!==yn)&&(s.stencilOp(_e,Ze,yn),Ct=_e,re=Ze,Zt=yn)},setLocked:function(_e){J=_e},setClear:function(_e){pe!==_e&&(s.clearStencil(_e),pe=_e)},reset:function(){J=!1,Ft=null,Wt=null,$t=null,zt=null,Ct=null,re=null,Zt=null,pe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,T=null,E=new Gt(0,0,0),I=0,M=!1,S=null,D=null,H=null,W=null,tt=null,xt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,At=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(At=parseFloat(/^WebGL (\d)/.exec(nt)[1]),ot=At>=1):nt.indexOf("OpenGL ES")!==-1&&(At=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),ot=At>=2);let Y=null,lt={},Bt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ie=new Ae().fromArray(Bt),Kt=new Ae().fromArray(kt);function Vt(J,Ft,Wt,$t){let zt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(J,Ct),s.texParameteri(J,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(J,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<Wt;re++)J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?s.texImage3D(Ft,0,s.RGBA,1,1,$t,0,s.RGBA,s.UNSIGNED_BYTE,zt):s.texImage2D(Ft+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,zt);return Ct}let mt={};mt[s.TEXTURE_2D]=Vt(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=Vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=Vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=Vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Hs),yt(!1),it(Cu),Z(s.CULL_FACE),ft(Qi);function Z(J){u[J]!==!0&&(s.enable(J),u[J]=!0)}function et(J){u[J]!==!1&&(s.disable(J),u[J]=!1)}function $(J,Ft){return d[J]!==Ft?(s.bindFramebuffer(J,Ft),d[J]=Ft,J===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Ft),J===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Ft),!0):!1}function _t(J,Ft){let Wt=f,$t=!1;if(J){Wt=h.get(Ft),Wt===void 0&&(Wt=[],h.set(Ft,Wt));let zt=J.textures;if(Wt.length!==zt.length||Wt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,re=zt.length;Ct<re;Ct++)Wt[Ct]=s.COLOR_ATTACHMENT0+Ct;Wt.length=zt.length,$t=!0}}else Wt[0]!==s.BACK&&(Wt[0]=s.BACK,$t=!0);$t&&s.drawBuffers(Wt)}function st(J){return p!==J?(s.useProgram(J),p=J,!0):!1}let Et={[xs]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Et[ld]=s.MIN,Et[cd]=s.MAX;let F={[hd]:s.ZERO,[ud]:s.ONE,[fd]:s.SRC_COLOR,[La]:s.SRC_ALPHA,[_d]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[dd]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[xd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[vd]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[Md]:s.CONSTANT_ALPHA,[Sd]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(J,Ft,Wt,$t,zt,Ct,re,Zt,pe,_e){if(J===Qi){x===!0&&(et(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),J!==rd){if(J!==m||_e!==M){if((g!==xs||y!==xs)&&(s.blendEquation(s.FUNC_ADD),g=xs,y=xs),_e)switch(J){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ui:s.blendFunc(s.ONE,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Iu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}_=null,v=null,w=null,T=null,E.set(0,0,0),I=0,m=J,M=_e}return}zt=zt||Ft,Ct=Ct||Wt,re=re||$t,(Ft!==g||zt!==y)&&(s.blendEquationSeparate(Et[Ft],Et[zt]),g=Ft,y=zt),(Wt!==_||$t!==v||Ct!==w||re!==T)&&(s.blendFuncSeparate(F[Wt],F[$t],F[Ct],F[re]),_=Wt,v=$t,w=Ct,T=re),(Zt.equals(E)===!1||pe!==I)&&(s.blendColor(Zt.r,Zt.g,Zt.b,pe),E.copy(Zt),I=pe),m=J,M=!1}function vt(J,Ft){J.side===Rn?et(s.CULL_FACE):Z(s.CULL_FACE);let Wt=J.side===vn;Ft&&(Wt=!Wt),yt(Wt),J.blending===Ri&&J.transparent===!1?ft(Qi):ft(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let $t=J.stencilWrite;a.setTest($t),$t&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),V(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):et(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(J){S!==J&&(J?s.frontFace(s.CW):s.frontFace(s.CCW),S=J)}function it(J){J!==nd?(Z(s.CULL_FACE),J!==D&&(J===Cu?s.cullFace(s.BACK):J===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):et(s.CULL_FACE),D=J}function Tt(J){J!==H&&(ot&&s.lineWidth(J),H=J)}function V(J,Ft,Wt){J?(Z(s.POLYGON_OFFSET_FILL),(W!==Ft||tt!==Wt)&&(s.polygonOffset(Ft,Wt),W=Ft,tt=Wt)):et(s.POLYGON_OFFSET_FILL)}function K(J){J?Z(s.SCISSOR_TEST):et(s.SCISSOR_TEST)}function bt(J){J===void 0&&(J=s.TEXTURE0+xt-1),Y!==J&&(s.activeTexture(J),Y=J)}function It(J,Ft,Wt){Wt===void 0&&(Y===null?Wt=s.TEXTURE0+xt-1:Wt=Y);let $t=lt[Wt];$t===void 0&&($t={type:void 0,texture:void 0},lt[Wt]=$t),($t.type!==J||$t.texture!==Ft)&&(Y!==Wt&&(s.activeTexture(Wt),Y=Wt),s.bindTexture(J,Ft||mt[J]),$t.type=J,$t.texture=Ft)}function A(){let J=lt[Y];J!==void 0&&J.type!==void 0&&(s.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function k(){try{s.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function B(){try{s.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function z(){try{s.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function G(){try{s.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function dt(){try{s.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function gt(){try{s.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Mt(){try{s.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Nt(J){ie.equals(J)===!1&&(s.scissor(J.x,J.y,J.z,J.w),ie.copy(J))}function Qt(J){Kt.equals(J)===!1&&(s.viewport(J.x,J.y,J.z,J.w),Kt.copy(J))}function jt(J,Ft){let Wt=c.get(Ft);Wt===void 0&&(Wt=new WeakMap,c.set(Ft,Wt));let $t=Wt.get(J);$t===void 0&&($t=s.getUniformBlockIndex(Ft,J.name),Wt.set(J,$t))}function qt(J,Ft){let $t=c.get(Ft).get(J);l.get(Ft)!==$t&&(s.uniformBlockBinding(Ft,$t,J.__bindingPointIndex),l.set(Ft,$t))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Y=null,lt={},d={},h=new WeakMap,f=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,T=null,E=new Gt(0,0,0),I=0,M=!1,S=null,D=null,H=null,W=null,tt=null,ie.set(0,0,s.canvas.width,s.canvas.height),Kt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:et,bindFramebuffer:$,drawBuffers:_t,useProgram:st,setBlending:ft,setMaterial:vt,setFlipSided:yt,setCullFace:it,setLineWidth:Tt,setPolygonOffset:V,setScissorTest:K,activeTexture:bt,bindTexture:It,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:q,texImage2D:gt,texImage3D:Mt,updateUBOMapping:jt,uniformBlockBinding:qt,texStorage2D:G,texStorage3D:dt,texSubImage2D:k,texSubImage3D:B,compressedTexSubImage2D:X,compressedTexSubImage3D:z,scissor:Nt,viewport:Qt,reset:le}}function WM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return f?new OffscreenCanvas(A,b):Ro("canvas")}function x(A,b,q){let k=1,B=It(A);if((B.width>q||B.height>q)&&(k=q/Math.max(B.width,B.height)),k<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(k*B.width),z=Math.floor(k*B.height);d===void 0&&(d=p(X,z));let G=b?p(X,z):d;return G.width=X,G.height=z,G.getContext("2d").drawImage(A,0,0,X,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+X+"x"+z+")."),G}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),A;return A}function m(A){return A.generateMipmaps}function g(A){s.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,b,q,k,B=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=b;if(b===s.RED&&(q===s.FLOAT&&(X=s.R32F),q===s.HALF_FLOAT&&(X=s.R16F),q===s.UNSIGNED_BYTE&&(X=s.R8)),b===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.R8UI),q===s.UNSIGNED_SHORT&&(X=s.R16UI),q===s.UNSIGNED_INT&&(X=s.R32UI),q===s.BYTE&&(X=s.R8I),q===s.SHORT&&(X=s.R16I),q===s.INT&&(X=s.R32I)),b===s.RG&&(q===s.FLOAT&&(X=s.RG32F),q===s.HALF_FLOAT&&(X=s.RG16F),q===s.UNSIGNED_BYTE&&(X=s.RG8)),b===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RG8UI),q===s.UNSIGNED_SHORT&&(X=s.RG16UI),q===s.UNSIGNED_INT&&(X=s.RG32UI),q===s.BYTE&&(X=s.RG8I),q===s.SHORT&&(X=s.RG16I),q===s.INT&&(X=s.RG32I)),b===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RGB8UI),q===s.UNSIGNED_SHORT&&(X=s.RGB16UI),q===s.UNSIGNED_INT&&(X=s.RGB32UI),q===s.BYTE&&(X=s.RGB8I),q===s.SHORT&&(X=s.RGB16I),q===s.INT&&(X=s.RGB32I)),b===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),q===s.UNSIGNED_INT&&(X=s.RGBA32UI),q===s.BYTE&&(X=s.RGBA8I),q===s.SHORT&&(X=s.RGBA16I),q===s.INT&&(X=s.RGBA32I)),b===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),b===s.RGBA){let z=B?Ao:Pe.getTransfer(k);q===s.FLOAT&&(X=s.RGBA32F),q===s.HALF_FLOAT&&(X=s.RGBA16F),q===s.UNSIGNED_BYTE&&(X=z===Oe?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(A,b){let q;return A?b===null||b===_i||b===kr?q=s.DEPTH24_STENCIL8:b===Xn?q=s.DEPTH32F_STENCIL8:b===zr&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===kr?q=s.DEPTH_COMPONENT24:b===Xn?q=s.DEPTH_COMPONENT32F:b===zr&&(q=s.DEPTH_COMPONENT16),q}function w(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&u.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),S(b)}function I(A){let b=n.get(A);if(b.__webglInit===void 0)return;let q=A.source,k=h.get(q);if(k){let B=k[b.__cacheKey];B.usedTimes--,B.usedTimes===0&&M(A),Object.keys(k).length===0&&h.delete(q)}n.remove(A)}function M(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let q=A.source,k=h.get(q);delete k[b.__cacheKey],o.memory.textures--}function S(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(b.__webglFramebuffer[k]))for(let B=0;B<b.__webglFramebuffer[k].length;B++)s.deleteFramebuffer(b.__webglFramebuffer[k][B]);else s.deleteFramebuffer(b.__webglFramebuffer[k]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[k])}else{if(Array.isArray(b.__webglFramebuffer))for(let k=0;k<b.__webglFramebuffer.length;k++)s.deleteFramebuffer(b.__webglFramebuffer[k]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let k=0;k<b.__webglColorRenderbuffer.length;k++)b.__webglColorRenderbuffer[k]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[k]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let q=A.textures;for(let k=0,B=q.length;k<B;k++){let X=n.get(q[k]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(q[k])}n.remove(A)}let D=0;function H(){D=0}function W(){let A=D;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),D+=1,A}function tt(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function xt(A,b){let q=n.get(A);if(A.isVideoTexture&&K(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let k=A.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(q,A,b);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+b)}function ot(A,b){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){mt(q,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+b)}function At(A,b){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){mt(q,A,b);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+b)}function nt(A,b){let q=n.get(A);if(A.version>0&&q.__version!==A.version){Z(q,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+b)}let Y={[Bn]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},lt={[xn]:s.NEAREST,[Pu]:s.NEAREST_MIPMAP_NEAREST,[Or]:s.NEAREST_MIPMAP_LINEAR,[Ge]:s.LINEAR,[Qo]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},Bt={[Vd]:s.NEVER,[Yd]:s.ALWAYS,[Hd]:s.LESS,[ku]:s.LEQUAL,[Gd]:s.EQUAL,[qd]:s.GEQUAL,[Wd]:s.GREATER,[Xd]:s.NOTEQUAL};function kt(A,b){if(b.type===Xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ge||b.magFilter===Qo||b.magFilter===Or||b.magFilter===fi||b.minFilter===Ge||b.minFilter===Qo||b.minFilter===Or||b.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Y[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Y[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Y[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,lt[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==Or&&b.minFilter!==fi||b.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ie(A,b){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let k=b.source,B=h.get(k);B===void 0&&(B={},h.set(k,B));let X=tt(b);if(X!==A.__cacheKey){B[X]===void 0&&(B[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),B[X].usedTimes++;let z=B[A.__cacheKey];z!==void 0&&(B[A.__cacheKey].usedTimes--,z.usedTimes===0&&M(b)),A.__cacheKey=X,A.__webglTexture=B[X].texture}return q}function Kt(A,b,q){return Math.floor(Math.floor(A/q)/b)}function Vt(A,b,q,k){let X=A.updateRanges;if(X.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,q,k,b.data);else{X.sort((Mt,Nt)=>Mt.start-Nt.start);let z=0;for(let Mt=1;Mt<X.length;Mt++){let Nt=X[z],Qt=X[Mt],jt=Nt.start+Nt.count,qt=Kt(Qt.start,b.width,4),le=Kt(Nt.start,b.width,4);Qt.start<=jt+1&&qt===le&&Kt(Qt.start+Qt.count-1,b.width,4)===qt?Nt.count=Math.max(Nt.count,Qt.start+Qt.count-Nt.start):(++z,X[z]=Qt)}X.length=z+1;let G=s.getParameter(s.UNPACK_ROW_LENGTH),dt=s.getParameter(s.UNPACK_SKIP_PIXELS),gt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Mt=0,Nt=X.length;Mt<Nt;Mt++){let Qt=X[Mt],jt=Math.floor(Qt.start/4),qt=Math.ceil(Qt.count/4),le=jt%b.width,J=Math.floor(jt/b.width),Ft=qt,Wt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,le),s.pixelStorei(s.UNPACK_SKIP_ROWS,J),e.texSubImage2D(s.TEXTURE_2D,0,le,J,Ft,Wt,q,k,b.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,G),s.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),s.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function mt(A,b,q){let k=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(k=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(k=s.TEXTURE_3D);let B=ie(A,b),X=b.source;e.bindTexture(k,A.__webglTexture,s.TEXTURE0+q);let z=n.get(X);if(X.version!==z.__version||B===!0){e.activeTexture(s.TEXTURE0+q);let G=Pe.getPrimaries(Pe.workingColorSpace),dt=b.colorSpace===vi?null:Pe.getPrimaries(b.colorSpace),gt=b.colorSpace===vi||G===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Mt=x(b.image,!1,i.maxTextureSize);Mt=bt(b,Mt);let Nt=r.convert(b.format,b.colorSpace),Qt=r.convert(b.type),jt=v(b.internalFormat,Nt,Qt,b.colorSpace,b.isVideoTexture);kt(k,b);let qt,le=b.mipmaps,J=b.isVideoTexture!==!0,Ft=z.__version===void 0||B===!0,Wt=X.dataReady,$t=w(b,Mt);if(b.isDepthTexture)jt=y(b.format===Vr,b.type),Ft&&(J?e.texStorage2D(s.TEXTURE_2D,1,jt,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,jt,Mt.width,Mt.height,0,Nt,Qt,null));else if(b.isDataTexture)if(le.length>0){J&&Ft&&e.texStorage2D(s.TEXTURE_2D,$t,jt,le[0].width,le[0].height);for(let zt=0,Ct=le.length;zt<Ct;zt++)qt=le[zt],J?Wt&&e.texSubImage2D(s.TEXTURE_2D,zt,0,0,qt.width,qt.height,Nt,Qt,qt.data):e.texImage2D(s.TEXTURE_2D,zt,jt,qt.width,qt.height,0,Nt,Qt,qt.data);b.generateMipmaps=!1}else J?(Ft&&e.texStorage2D(s.TEXTURE_2D,$t,jt,Mt.width,Mt.height),Wt&&Vt(b,Mt,Nt,Qt)):e.texImage2D(s.TEXTURE_2D,0,jt,Mt.width,Mt.height,0,Nt,Qt,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){J&&Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,jt,le[0].width,le[0].height,Mt.depth);for(let zt=0,Ct=le.length;zt<Ct;zt++)if(qt=le[zt],b.format!==On)if(Nt!==null)if(J){if(Wt)if(b.layerUpdates.size>0){let re=Hu(qt.width,qt.height,b.format,b.type);for(let Zt of b.layerUpdates){let pe=qt.data.subarray(Zt*re/qt.data.BYTES_PER_ELEMENT,(Zt+1)*re/qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,zt,0,0,Zt,qt.width,qt.height,1,Nt,pe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,zt,0,0,0,qt.width,qt.height,Mt.depth,Nt,qt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,zt,jt,qt.width,qt.height,Mt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,zt,0,0,0,qt.width,qt.height,Mt.depth,Nt,Qt,qt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,zt,jt,qt.width,qt.height,Mt.depth,0,Nt,Qt,qt.data)}else{J&&Ft&&e.texStorage2D(s.TEXTURE_2D,$t,jt,le[0].width,le[0].height);for(let zt=0,Ct=le.length;zt<Ct;zt++)qt=le[zt],b.format!==On?Nt!==null?J?Wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,zt,0,0,qt.width,qt.height,Nt,qt.data):e.compressedTexImage2D(s.TEXTURE_2D,zt,jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Wt&&e.texSubImage2D(s.TEXTURE_2D,zt,0,0,qt.width,qt.height,Nt,Qt,qt.data):e.texImage2D(s.TEXTURE_2D,zt,jt,qt.width,qt.height,0,Nt,Qt,qt.data)}else if(b.isDataArrayTexture)if(J){if(Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,jt,Mt.width,Mt.height,Mt.depth),Wt)if(b.layerUpdates.size>0){let zt=Hu(Mt.width,Mt.height,b.format,b.type);for(let Ct of b.layerUpdates){let re=Mt.data.subarray(Ct*zt/Mt.data.BYTES_PER_ELEMENT,(Ct+1)*zt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,Mt.width,Mt.height,1,Nt,Qt,re)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,Qt,Mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,jt,Mt.width,Mt.height,Mt.depth,0,Nt,Qt,Mt.data);else if(b.isData3DTexture)J?(Ft&&e.texStorage3D(s.TEXTURE_3D,$t,jt,Mt.width,Mt.height,Mt.depth),Wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,Qt,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,jt,Mt.width,Mt.height,Mt.depth,0,Nt,Qt,Mt.data);else if(b.isFramebufferTexture){if(Ft)if(J)e.texStorage2D(s.TEXTURE_2D,$t,jt,Mt.width,Mt.height);else{let zt=Mt.width,Ct=Mt.height;for(let re=0;re<$t;re++)e.texImage2D(s.TEXTURE_2D,re,jt,zt,Ct,0,Nt,Qt,null),zt>>=1,Ct>>=1}}else if(le.length>0){if(J&&Ft){let zt=It(le[0]);e.texStorage2D(s.TEXTURE_2D,$t,jt,zt.width,zt.height)}for(let zt=0,Ct=le.length;zt<Ct;zt++)qt=le[zt],J?Wt&&e.texSubImage2D(s.TEXTURE_2D,zt,0,0,Nt,Qt,qt):e.texImage2D(s.TEXTURE_2D,zt,jt,Nt,Qt,qt);b.generateMipmaps=!1}else if(J){if(Ft){let zt=It(Mt);e.texStorage2D(s.TEXTURE_2D,$t,jt,zt.width,zt.height)}Wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,Qt,Mt)}else e.texImage2D(s.TEXTURE_2D,0,jt,Nt,Qt,Mt);m(b)&&g(k),z.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Z(A,b,q){if(b.image.length!==6)return;let k=ie(A,b),B=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+q);let X=n.get(B);if(B.version!==X.__version||k===!0){e.activeTexture(s.TEXTURE0+q);let z=Pe.getPrimaries(Pe.workingColorSpace),G=b.colorSpace===vi?null:Pe.getPrimaries(b.colorSpace),dt=b.colorSpace===vi||z===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,Nt=[];for(let Ct=0;Ct<6;Ct++)!gt&&!Mt?Nt[Ct]=x(b.image[Ct],!0,i.maxCubemapSize):Nt[Ct]=Mt?b.image[Ct].image:b.image[Ct],Nt[Ct]=bt(b,Nt[Ct]);let Qt=Nt[0],jt=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),le=v(b.internalFormat,jt,qt,b.colorSpace),J=b.isVideoTexture!==!0,Ft=X.__version===void 0||k===!0,Wt=B.dataReady,$t=w(b,Qt);kt(s.TEXTURE_CUBE_MAP,b);let zt;if(gt){J&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,le,Qt.width,Qt.height);for(let Ct=0;Ct<6;Ct++){zt=Nt[Ct].mipmaps;for(let re=0;re<zt.length;re++){let Zt=zt[re];b.format!==On?jt!==null?J?Wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,Zt.width,Zt.height,jt,Zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,le,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,Zt.width,Zt.height,jt,qt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,le,Zt.width,Zt.height,0,jt,qt,Zt.data)}}}else{if(zt=b.mipmaps,J&&Ft){zt.length>0&&$t++;let Ct=It(Nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,le,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Mt){J?Wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Nt[Ct].width,Nt[Ct].height,jt,qt,Nt[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,le,Nt[Ct].width,Nt[Ct].height,0,jt,qt,Nt[Ct].data);for(let re=0;re<zt.length;re++){let pe=zt[re].image[Ct].image;J?Wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,pe.width,pe.height,jt,qt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,le,pe.width,pe.height,0,jt,qt,pe.data)}}else{J?Wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,jt,qt,Nt[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,le,jt,qt,Nt[Ct]);for(let re=0;re<zt.length;re++){let Zt=zt[re];J?Wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,jt,qt,Zt.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,le,jt,qt,Zt.image[Ct])}}}m(b)&&g(s.TEXTURE_CUBE_MAP),X.__version=B.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function et(A,b,q,k,B,X){let z=r.convert(q.format,q.colorSpace),G=r.convert(q.type),dt=v(q.internalFormat,z,G,q.colorSpace),gt=n.get(b),Mt=n.get(q);if(Mt.__renderTarget=b,!gt.__hasExternalTextures){let Nt=Math.max(1,b.width>>X),Qt=Math.max(1,b.height>>X);B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?e.texImage3D(B,X,dt,Nt,Qt,b.depth,0,z,G,null):e.texImage2D(B,X,dt,Nt,Qt,0,z,G,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),V(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,k,B,Mt.__webglTexture,0,Tt(b)):(B===s.TEXTURE_2D||B>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,k,B,Mt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(A,b,q){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let k=b.depthTexture,B=k&&k.isDepthTexture?k.type:null,X=y(b.stencilBuffer,B),z=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=Tt(b);V(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,X,b.width,b.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,G,X,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,X,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,A)}else{let k=b.textures;for(let B=0;B<k.length;B++){let X=k[B],z=r.convert(X.format,X.colorSpace),G=r.convert(X.type),dt=v(X.internalFormat,z,G,X.colorSpace),gt=Tt(b);q&&V(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,dt,b.width,b.height):V(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(b.depthTexture);k.__renderTarget=b,(!k.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),xt(b.depthTexture,0);let B=k.__webglTexture,X=Tt(b);if(b.depthTexture.format===yr)V(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,B,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,B,0);else if(b.depthTexture.format===Vr)V(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,B,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function st(A){let b=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let k=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),k){let B=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,k.removeEventListener("dispose",B)};k.addEventListener("dispose",B),b.__depthDisposeCallback=B}b.__boundDepthTexture=k}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let k=A.texture.mipmaps;k&&k.length>0?_t(b.__webglFramebuffer[0],A):_t(b.__webglFramebuffer,A)}else if(q){b.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[k]),b.__webglDepthbuffer[k]===void 0)b.__webglDepthbuffer[k]=s.createRenderbuffer(),$(b.__webglDepthbuffer[k],A,!1);else{let B=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[k];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,X)}}else{let k=A.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$(b.__webglDepthbuffer,A,!1);else{let B=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,X)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(A,b,q){let k=n.get(A);b!==void 0&&et(k.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&st(A)}function F(A){let b=A.texture,q=n.get(A),k=n.get(b);A.addEventListener("dispose",E);let B=A.textures,X=A.isWebGLCubeRenderTarget===!0,z=B.length>1;if(z||(k.__webglTexture===void 0&&(k.__webglTexture=s.createTexture()),k.__version=b.version,o.memory.textures++),X){q.__webglFramebuffer=[];for(let G=0;G<6;G++)if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[G]=[];for(let dt=0;dt<b.mipmaps.length;dt++)q.__webglFramebuffer[G][dt]=s.createFramebuffer()}else q.__webglFramebuffer[G]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let G=0;G<b.mipmaps.length;G++)q.__webglFramebuffer[G]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(z)for(let G=0,dt=B.length;G<dt;G++){let gt=n.get(B[G]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&V(A)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let G=0;G<B.length;G++){let dt=B[G];q.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[G]);let gt=r.convert(dt.format,dt.colorSpace),Mt=r.convert(dt.type),Nt=v(dt.internalFormat,gt,Mt,dt.colorSpace,A.isXRRenderTarget===!0),Qt=Tt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,q.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),$(q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture),kt(s.TEXTURE_CUBE_MAP,b);for(let G=0;G<6;G++)if(b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)et(q.__webglFramebuffer[G][dt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,dt);else et(q.__webglFramebuffer[G],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(b)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(z){for(let G=0,dt=B.length;G<dt;G++){let gt=B[G],Mt=n.get(gt),Nt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Nt,Mt.__webglTexture),kt(Nt,gt),et(q.__webglFramebuffer,A,gt,s.COLOR_ATTACHMENT0+G,Nt,0),m(gt)&&g(Nt)}e.unbindTexture()}else{let G=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(G=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,k.__webglTexture),kt(G,b),b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)et(q.__webglFramebuffer[dt],A,b,s.COLOR_ATTACHMENT0,G,dt);else et(q.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,G,0);m(b)&&g(G),e.unbindTexture()}A.depthBuffer&&st(A)}function ft(A){let b=A.textures;for(let q=0,k=b.length;q<k;q++){let B=b[q];if(m(B)){let X=_(A),z=n.get(B).__webglTexture;e.bindTexture(X,z),g(X),e.unbindTexture()}}}let vt=[],yt=[];function it(A){if(A.samples>0){if(V(A)===!1){let b=A.textures,q=A.width,k=A.height,B=s.COLOR_BUFFER_BIT,X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=n.get(A),G=b.length>1;if(G)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let dt=A.texture.mipmaps;dt&&dt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(B|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(B|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);let Mt=n.get(b[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,q,k,0,0,q,k,B,s.NEAREST),l===!0&&(vt.length=0,yt.length=0,vt.push(s.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(vt.push(X),yt.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,yt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);let Mt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Tt(A){return Math.min(i.maxSamples,A.samples)}function V(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function K(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function bt(A,b){let q=A.colorSpace,k=A.format,B=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Gs&&q!==vi&&(Pe.getTransfer(q)===Oe?(k!==On||B!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),b}function It(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=xt,this.setTexture2DArray=ot,this.setTexture3D=At,this.setTextureCube=nt,this.rebindTextures=Et,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=et,this.useMultisampledRTT=V}function rg(s,t){function e(n,i=vi){let r,o=Pe.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===Yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return s.BYTE;if(n===Lu)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===ql)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===ns)return s.HALF_FLOAT;if(n===Nu)return s.ALPHA;if(n===Bu)return s.RGB;if(n===On)return s.RGBA;if(n===yr)return s.DEPTH_COMPONENT;if(n===Vr)return s.DEPTH_STENCIL;if(n===Hr)return s.RED;if(n===ta)return s.RED_INTEGER;if(n===Ou)return s.RG;if(n===$l)return s.RG_INTEGER;if(n===Jl)return s.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends hi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new gp,g={},_=e.getContextAttributes(),v=null,y=null,w=[],T=[],E=new Ot,I=null,M=new Xe;M.viewport=new Ae;let S=new Xe;S.viewport=new Ae;let D=[M,S],H=new Dl,W=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let Z=w[mt];return Z===void 0&&(Z=new Ar,w[mt]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(mt){let Z=w[mt];return Z===void 0&&(Z=new Ar,w[mt]=Z),Z.getGripSpace()},this.getHand=function(mt){let Z=w[mt];return Z===void 0&&(Z=new Ar,w[mt]=Z),Z.getHandSpace()};function xt(mt){let Z=T.indexOf(mt.inputSource);if(Z===-1)return;let et=w[Z];et!==void 0&&(et.update(mt.inputSource,mt.frame,c||o),et.dispatchEvent({type:mt.type,data:mt.inputSource}))}function ot(){i.removeEventListener("select",xt),i.removeEventListener("selectstart",xt),i.removeEventListener("selectend",xt),i.removeEventListener("squeeze",xt),i.removeEventListener("squeezestart",xt),i.removeEventListener("squeezeend",xt),i.removeEventListener("end",ot),i.removeEventListener("inputsourceschange",At);for(let mt=0;mt<w.length;mt++){let Z=T[mt];Z!==null&&(T[mt]=null,w[mt].disconnect(Z))}W=null,tt=null,m.reset();for(let mt in g)delete g[mt];t.setRenderTarget(v),f=null,h=null,d=null,i=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){a=mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(mt){c=mt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(mt){if(i=mt,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",xt),i.addEventListener("selectstart",xt),i.addEventListener("selectend",xt),i.addEventListener("squeeze",xt),i.addEventListener("squeezestart",xt),i.addEventListener("squeezeend",xt),i.addEventListener("end",ot),i.addEventListener("inputsourceschange",At),_.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,$=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?Vr:yr,$=_.stencil?kr:_i);let st={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(st),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new _n(h.textureWidth,h.textureHeight,{format:On,type:ni,depthTexture:new qs(h.textureWidth,h.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _n(f.framebufferWidth,f.framebufferHeight,{format:On,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function At(mt){for(let Z=0;Z<mt.removed.length;Z++){let et=mt.removed[Z],$=T.indexOf(et);$>=0&&(T[$]=null,w[$].disconnect(et))}for(let Z=0;Z<mt.added.length;Z++){let et=mt.added[Z],$=T.indexOf(et);if($===-1){for(let st=0;st<w.length;st++)if(st>=T.length){T.push(et),$=st;break}else if(T[st]===null){T[st]=et,$=st;break}if($===-1)break}let _t=w[$];_t&&_t.connect(et)}}let nt=new L,Y=new L;function lt(mt,Z,et){nt.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(et.matrixWorld);let $=nt.distanceTo(Y),_t=Z.projectionMatrix.elements,st=et.projectionMatrix.elements,Et=_t[14]/(_t[10]-1),F=_t[14]/(_t[10]+1),ft=(_t[9]+1)/_t[5],vt=(_t[9]-1)/_t[5],yt=(_t[8]-1)/_t[0],it=(st[8]+1)/st[0],Tt=Et*yt,V=Et*it,K=$/(-yt+it),bt=K*-yt;if(Z.matrixWorld.decompose(mt.position,mt.quaternion,mt.scale),mt.translateX(bt),mt.translateZ(K),mt.matrixWorld.compose(mt.position,mt.quaternion,mt.scale),mt.matrixWorldInverse.copy(mt.matrixWorld).invert(),_t[10]===-1)mt.projectionMatrix.copy(Z.projectionMatrix),mt.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let It=Et+K,A=F+K,b=Tt-bt,q=V+($-bt),k=ft*F/A*It,B=vt*F/A*It;mt.projectionMatrix.makePerspective(b,q,k,B,It,A),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert()}}function Bt(mt,Z){Z===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(Z.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(i===null)return;let Z=mt.near,et=mt.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(et=m.depthFar)),H.near=S.near=M.near=Z,H.far=S.far=M.far=et,(W!==H.near||tt!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,tt=H.far),H.layers.mask=mt.layers.mask|6,M.layers.mask=H.layers.mask&3,S.layers.mask=H.layers.mask&5;let $=mt.parent,_t=H.cameras;Bt(H,$);for(let st=0;st<_t.length;st++)Bt(_t[st],$);_t.length===2?lt(H,M,S):H.projectionMatrix.copy(M.projectionMatrix),kt(mt,H,$)};function kt(mt,Z,et){et===null?mt.matrix.copy(Z.matrixWorld):(mt.matrix.copy(et.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(Z.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(Z.projectionMatrix),mt.projectionMatrixInverse.copy(Z.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=Sr*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(mt){l=mt,h!==null&&(h.fixedFoveation=mt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=mt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(mt){return g[mt]};let ie=null;function Kt(mt,Z){if(u=Z.getViewerPose(c||o),p=Z,u!==null){let et=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let $=!1;et.length!==H.cameras.length&&(H.cameras.length=0,$=!0);for(let F=0;F<et.length;F++){let ft=et[F],vt=null;if(f!==null)vt=f.getViewport(ft);else{let it=d.getViewSubImage(h,ft);vt=it.viewport,F===0&&(t.setRenderTargetTextures(y,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(y))}let yt=D[F];yt===void 0&&(yt=new Xe,yt.layers.enable(F),yt.viewport=new Ae,D[F]=yt),yt.matrix.fromArray(ft.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(ft.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(vt.x,vt.y,vt.width,vt.height),F===0&&(H.matrix.copy(yt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),$===!0&&H.cameras.push(yt)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let F=d.getDepthInformation(et[0]);F&&F.isValid&&F.texture&&m.init(F,i.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let F=0;F<et.length;F++){let ft=et[F].camera;if(ft){let vt=g[ft];vt||(vt=new No,g[ft]=vt);let yt=d.getCameraImage(ft);vt.sourceTexture=yt}}}}for(let et=0;et<w.length;et++){let $=T[et],_t=w[et];$!==null&&_t!==void 0&&_t.update($,Z,c||o)}ie&&ie(mt,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Vt=new tg;Vt.setAnimationLoop(Kt),this.setAnimationLoop=function(mt){ie=mt},this.dispose=function(){}}},Xr=new un,YM=new fe;function ZM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Xr.copy(y),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Xr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $M(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=i[_.id];y===void 0&&(p(_),y=u(_),i[_.id]=y,_.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(_,w);let T=t.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function u(_){let v=d();_.__bindingPointIndex=v;let y=s.createBuffer(),w=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let I=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,S=I.length;M<S;M++){let D=I[M];if(f(D,T,M,w)===!0){let H=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],tt=0;for(let xt=0;xt<W.length;xt++){let ot=W[xt],At=x(ot);typeof ot=="number"||typeof ot=="boolean"?(D.__data[0]=ot,s.bufferSubData(s.UNIFORM_BUFFER,H+tt,D.__data)):ot.isMatrix3?(D.__data[0]=ot.elements[0],D.__data[1]=ot.elements[1],D.__data[2]=ot.elements[2],D.__data[3]=0,D.__data[4]=ot.elements[3],D.__data[5]=ot.elements[4],D.__data[6]=ot.elements[5],D.__data[7]=0,D.__data[8]=ot.elements[6],D.__data[9]=ot.elements[7],D.__data[10]=ot.elements[8],D.__data[11]=0):(ot.toArray(D.__data,tt),tt+=At.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,w){let T=_.value,E=v+"_"+y;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let I=w[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function p(_){let v=_.uniforms,y=0,w=16;for(let E=0,I=v.length;E<I;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,D=M.length;S<D;S++){let H=M[S],W=Array.isArray(H.value)?H.value:[H.value];for(let tt=0,xt=W.length;tt<xt;tt++){let ot=W[tt],At=x(ot),nt=y%w,Y=nt%At.boundary,lt=nt+Y;y+=Y,lt!==0&&w-lt<At.storage&&(y+=w-lt),H.__data=new Float32Array(At.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=At.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Rc=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ve;let T=0,E=0,I=null,M=-1,S=null,D=new Ae,H=new Ae,W=null,tt=new Gt(0),xt=0,ot=e.width,At=e.height,nt=1,Y=null,lt=null,Bt=new Ae(0,0,ot,At),kt=new Ae(0,0,ot,At),ie=!1,Kt=new Ms,Vt=!1,mt=!1,Z=new fe,et=new L,$=new Ae,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Et(){return I===null?nt:1}let F=n;function ft(R,at){return e.getContext(R,at)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",zt,!1),F===null){let at="webgl2";if(F=ft(at,R),F===null)throw ft(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let vt,yt,it,Tt,V,K,bt,It,A,b,q,k,B,X,z,G,dt,gt,Mt,Nt,Qt,jt,qt,le;function J(){vt=new p2(F),vt.init(),jt=new rg(F,vt),yt=new a2(F,vt,t,jt),it=new GM(F,vt),yt.reversedDepthBuffer&&h&&it.buffers.depth.setReversed(!0),Tt=new x2(F),V=new IM,K=new WM(F,vt,it,V,yt,jt,Tt),bt=new c2(y),It=new d2(y),A=new b_(F),qt=new r2(F,A),b=new m2(F,A,Tt,qt),q=new v2(F,b,A,Tt),Mt=new _2(F,yt,K),G=new l2(V),k=new RM(y,bt,It,vt,yt,qt,G),B=new ZM(y,V),X=new DM,z=new OM(vt),gt=new s2(y,bt,It,it,q,f,l),dt=new VM(y,q,yt),le=new $M(F,Tt,yt,it),Nt=new o2(F,vt,Tt),Qt=new g2(F,vt,Tt),Tt.programs=k.programs,y.capabilities=yt,y.extensions=vt,y.properties=V,y.renderLists=X,y.shadowMap=dt,y.state=it,y.info=Tt}J();let Ft=new xp(y,F);this.xr=Ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(R){R!==void 0&&(nt=R,this.setSize(ot,At,!1))},this.getSize=function(R){return R.set(ot,At)},this.setSize=function(R,at,wt=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=R,At=at,e.width=Math.floor(R*nt),e.height=Math.floor(at*nt),wt===!0&&(e.style.width=R+"px",e.style.height=at+"px"),this.setViewport(0,0,R,at)},this.getDrawingBufferSize=function(R){return R.set(ot*nt,At*nt).floor()},this.setDrawingBufferSize=function(R,at,wt){ot=R,At=at,nt=wt,e.width=Math.floor(R*wt),e.height=Math.floor(at*wt),this.setViewport(0,0,R,at)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,at,wt,ct){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,at,wt,ct),it.viewport(D.copy(Bt).multiplyScalar(nt).round())},this.getScissor=function(R){return R.copy(kt)},this.setScissor=function(R,at,wt,ct){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,at,wt,ct),it.scissor(H.copy(kt).multiplyScalar(nt).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){it.setScissorTest(ie=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(R=!0,at=!0,wt=!0){let ct=0;if(R){let ht=!1;if(I!==null){let Ht=I.texture.format;ht=Ht===Jl||Ht===$l||Ht===ta}if(ht){let Ht=I.texture.type,se=Ht===ni||Ht===_i||Ht===zr||Ht===kr||Ht===Yl||Ht===Zl,Pt=gt.getClearColor(),Dt=gt.getClearAlpha(),ne=Pt.r,Jt=Pt.g,he=Pt.b;se?(p[0]=ne,p[1]=Jt,p[2]=he,p[3]=Dt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=ne,x[1]=Jt,x[2]=he,x[3]=Dt,F.clearBufferiv(F.COLOR,0,x))}else ct|=F.COLOR_BUFFER_BIT}at&&(ct|=F.DEPTH_BUFFER_BIT),wt&&(ct|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),gt.dispose(),X.dispose(),z.dispose(),V.dispose(),bt.dispose(),It.dispose(),q.dispose(),qt.dispose(),le.dispose(),k.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",yn),Ft.removeEventListener("sessionend",di),mn.stop()};function Wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Tt.autoReset,at=dt.enabled,wt=dt.autoUpdate,ct=dt.needsUpdate,ht=dt.type;J(),Tt.autoReset=R,dt.enabled=at,dt.autoUpdate=wt,dt.needsUpdate=ct,dt.type=ht}function zt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ct(R){let at=R.target;at.removeEventListener("dispose",Ct),re(at)}function re(R){Zt(R),V.remove(R)}function Zt(R){let at=V.get(R).programs;at!==void 0&&(at.forEach(function(wt){k.releaseProgram(wt)}),R.isShaderMaterial&&k.releaseShaderCache(R))}this.renderBufferDirect=function(R,at,wt,ct,ht,Ht){at===null&&(at=_t);let se=ht.isMesh&&ht.matrixWorld.determinant()<0,Pt=ir(R,at,wt,ct,ht);it.setMaterial(ct,se);let Dt=wt.index,ne=1;if(ct.wireframe===!0){if(Dt=b.getWireframeAttribute(wt),Dt===void 0)return;ne=2}let Jt=wt.drawRange,he=wt.attributes.position,Me=Jt.start*ne,Fe=(Jt.start+Jt.count)*ne;Ht!==null&&(Me=Math.max(Me,Ht.start*ne),Fe=Math.min(Fe,(Ht.start+Ht.count)*ne)),Dt!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,Dt.count)):he!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,he.count));let ke=Fe-Me;if(ke<0||ke===1/0)return;qt.setup(ht,ct,Pt,wt,Dt);let j,Te=Nt;if(Dt!==null&&(j=A.get(Dt),Te=Qt,Te.setIndex(j)),ht.isMesh)ct.wireframe===!0?(it.setLineWidth(ct.wireframeLinewidth*Et()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(ht.isLine){let ue=ct.linewidth;ue===void 0&&(ue=1),it.setLineWidth(ue*Et()),ht.isLineSegments?Te.setMode(F.LINES):ht.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else ht.isPoints?Te.setMode(F.POINTS):ht.isSprite&&Te.setMode(F.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)Io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Te.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let ue=ht._multiDrawStarts,ze=ht._multiDrawCounts,Re=ht._multiDrawCount,Dn=Dt?A.get(Dt).bytesPerElement:1,as=V.get(ct).currentProgram.getUniforms();for(let Mn=0;Mn<Re;Mn++)as.setValue(F,"_gl_DrawID",Mn),Te.render(ue[Mn]/Dn,ze[Mn])}else if(ht.isInstancedMesh)Te.renderInstances(Me,ke,ht.count);else if(wt.isInstancedBufferGeometry){let ue=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,ze=Math.min(wt.instanceCount,ue);Te.renderInstances(Me,ke,ze)}else Te.render(Me,ke)};function pe(R,at,wt){R.transparent===!0&&R.side===Rn&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,Rs(R,at,wt),R.side=Xi,R.needsUpdate=!0,Rs(R,at,wt),R.side=Rn):Rs(R,at,wt)}this.compile=function(R,at,wt=null){wt===null&&(wt=R),g=z.get(wt),g.init(at),v.push(g),wt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(at.layers)&&(g.pushLight(ht),ht.castShadow&&g.pushShadow(ht))}),R!==wt&&R.traverseVisible(function(ht){ht.isLight&&ht.layers.test(at.layers)&&(g.pushLight(ht),ht.castShadow&&g.pushShadow(ht))}),g.setupLights();let ct=new Set;return R.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ht=ht.material;if(Ht)if(Array.isArray(Ht))for(let se=0;se<Ht.length;se++){let Pt=Ht[se];pe(Pt,wt,ht),ct.add(Pt)}else pe(Ht,wt,ht),ct.add(Ht)}),g=v.pop(),ct},this.compileAsync=function(R,at,wt=null){let ct=this.compile(R,at,wt);return new Promise(ht=>{function Ht(){if(ct.forEach(function(se){V.get(se).currentProgram.isReady()&&ct.delete(se)}),ct.size===0){ht(R);return}setTimeout(Ht,10)}vt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let _e=null;function Ze(R){_e&&_e(R)}function yn(){mn.stop()}function di(){mn.start()}let mn=new tg;mn.setAnimationLoop(Ze),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(R){_e=R,Ft.setAnimationLoop(R),R===null?mn.stop():mn.start()},Ft.addEventListener("sessionstart",yn),Ft.addEventListener("sessionend",di),this.render=function(R,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(at),at=Ft.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,at,I),g=z.get(R,v.length),g.init(at),v.push(g),Z.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Kt.setFromProjectionMatrix(Z,ti,at.reversedDepth),mt=this.localClippingEnabled,Vt=G.init(this.clippingPlanes,mt),m=X.get(R,_.length),m.init(),_.push(m),Ft.enabled===!0&&Ft.isPresenting===!0){let Ht=y.xr.getDepthSensingMesh();Ht!==null&&$n(Ht,at,-1/0,y.sortObjects)}$n(R,at,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Y,lt),st=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,st&&gt.addToRenderList(m,R),this.info.render.frame++,Vt===!0&&G.beginShadows();let wt=g.state.shadowsArray;dt.render(wt,R,at),Vt===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,ht=m.transmissive;if(g.setupLights(),at.isArrayCamera){let Ht=at.cameras;if(ht.length>0)for(let se=0,Pt=Ht.length;se<Pt;se++){let Dt=Ht[se];Qe(ct,ht,R,Dt)}st&&gt.render(R);for(let se=0,Pt=Ht.length;se<Pt;se++){let Dt=Ht[se];In(m,R,Dt,Dt.viewport)}}else ht.length>0&&Qe(ct,ht,R,at),st&&gt.render(R),In(m,R,at);I!==null&&E===0&&(K.updateMultisampleRenderTarget(I),K.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(y,R,at),qt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],Vt===!0&&G.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function $n(R,at,wt,ct){if(R.visible===!1)return;if(R.layers.test(at.layers)){if(R.isGroup)wt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(at);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Kt.intersectsSprite(R)){ct&&$.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);let se=q.update(R),Pt=R.material;Pt.visible&&m.push(R,se,Pt,wt,$.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Kt.intersectsObject(R))){let se=q.update(R),Pt=R.material;if(ct&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$.copy(R.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),$.copy(se.boundingSphere.center)),$.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Pt)){let Dt=se.groups;for(let ne=0,Jt=Dt.length;ne<Jt;ne++){let he=Dt[ne],Me=Pt[he.materialIndex];Me&&Me.visible&&m.push(R,se,Me,wt,$.z,he)}}else Pt.visible&&m.push(R,se,Pt,wt,$.z,null)}}let Ht=R.children;for(let se=0,Pt=Ht.length;se<Pt;se++)$n(Ht[se],at,wt,ct)}function In(R,at,wt,ct){let ht=R.opaque,Ht=R.transmissive,se=R.transparent;g.setupLightsView(wt),Vt===!0&&G.setGlobalState(y.clippingPlanes,wt),ct&&it.viewport(D.copy(ct)),ht.length>0&&ss(ht,at,wt),Ht.length>0&&ss(Ht,at,wt),se.length>0&&ss(se,at,wt),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Qe(R,at,wt,ct){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ct.id]===void 0&&(g.state.transmissionRenderTarget[ct.id]=new _n(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ns:ni,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));let Ht=g.state.transmissionRenderTarget[ct.id],se=ct.viewport||D;Ht.setSize(se.z*y.transmissionResolutionScale,se.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Dt=y.getActiveCubeFace(),ne=y.getActiveMipmapLevel();y.setRenderTarget(Ht),y.getClearColor(tt),xt=y.getClearAlpha(),xt<1&&y.setClearColor(16777215,.5),y.clear(),st&&gt.render(wt);let Jt=y.toneMapping;y.toneMapping=ts;let he=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),g.setupLightsView(ct),Vt===!0&&G.setGlobalState(y.clippingPlanes,ct),ss(R,wt,ct),K.updateMultisampleRenderTarget(Ht),K.updateRenderTargetMipmap(Ht),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Fe=0,ke=at.length;Fe<ke;Fe++){let j=at[Fe],Te=j.object,ue=j.geometry,ze=j.material,Re=j.group;if(ze.side===Rn&&Te.layers.test(ct.layers)){let Dn=ze.side;ze.side=vn,ze.needsUpdate=!0,pi(Te,wt,ct,ue,ze,Re),ze.side=Dn,ze.needsUpdate=!0,Me=!0}}Me===!0&&(K.updateMultisampleRenderTarget(Ht),K.updateRenderTargetMipmap(Ht))}y.setRenderTarget(Pt,Dt,ne),y.setClearColor(tt,xt),he!==void 0&&(ct.viewport=he),y.toneMapping=Jt}function ss(R,at,wt){let ct=at.isScene===!0?at.overrideMaterial:null;for(let ht=0,Ht=R.length;ht<Ht;ht++){let se=R[ht],Pt=se.object,Dt=se.geometry,ne=se.group,Jt=se.material;Jt.allowOverride===!0&&ct!==null&&(Jt=ct),Pt.layers.test(wt.layers)&&pi(Pt,at,wt,Dt,Jt,ne)}}function pi(R,at,wt,ct,ht,Ht){R.onBeforeRender(y,at,wt,ct,ht,Ht),R.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ht.onBeforeRender(y,at,wt,ct,R,Ht),ht.transparent===!0&&ht.side===Rn&&ht.forceSinglePass===!1?(ht.side=vn,ht.needsUpdate=!0,y.renderBufferDirect(wt,at,ct,ht,R,Ht),ht.side=Xi,ht.needsUpdate=!0,y.renderBufferDirect(wt,at,ct,ht,R,Ht),ht.side=Rn):y.renderBufferDirect(wt,at,ct,ht,R,Ht),R.onAfterRender(y,at,wt,ct,ht,Ht)}function Rs(R,at,wt){at.isScene!==!0&&(at=_t);let ct=V.get(R),ht=g.state.lights,Ht=g.state.shadowsArray,se=ht.state.version,Pt=k.getParameters(R,ht.state,Ht,at,wt),Dt=k.getProgramCacheKey(Pt),ne=ct.programs;ct.environment=R.isMeshStandardMaterial?at.environment:null,ct.fog=at.fog,ct.envMap=(R.isMeshStandardMaterial?It:bt).get(R.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&R.envMap===null?at.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",Ct),ne=new Map,ct.programs=ne);let Jt=ne.get(Dt);if(Jt!==void 0){if(ct.currentProgram===Jt&&ct.lightsStateVersion===se)return rs(R,Pt),Jt}else Pt.uniforms=k.getUniforms(R),R.onBeforeCompile(Pt,y),Jt=k.acquireProgram(Pt,Dt),ne.set(Dt,Jt),ct.uniforms=Pt.uniforms;let he=ct.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(he.clippingPlanes=G.uniform),rs(R,Pt),ct.needsLights=Jr(R),ct.lightsStateVersion=se,ct.needsLights&&(he.ambientLightColor.value=ht.state.ambient,he.lightProbe.value=ht.state.probe,he.directionalLights.value=ht.state.directional,he.directionalLightShadows.value=ht.state.directionalShadow,he.spotLights.value=ht.state.spot,he.spotLightShadows.value=ht.state.spotShadow,he.rectAreaLights.value=ht.state.rectArea,he.ltc_1.value=ht.state.rectAreaLTC1,he.ltc_2.value=ht.state.rectAreaLTC2,he.pointLights.value=ht.state.point,he.pointLightShadows.value=ht.state.pointShadow,he.hemisphereLights.value=ht.state.hemi,he.directionalShadowMap.value=ht.state.directionalShadowMap,he.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,he.spotShadowMap.value=ht.state.spotShadowMap,he.spotLightMatrix.value=ht.state.spotLightMatrix,he.spotLightMap.value=ht.state.spotLightMap,he.pointShadowMap.value=ht.state.pointShadowMap,he.pointShadowMatrix.value=ht.state.pointShadowMatrix),ct.currentProgram=Jt,ct.uniformsList=null,Jt}function Pn(R){if(R.uniformsList===null){let at=R.currentProgram.getUniforms();R.uniformsList=aa.seqWithValue(at.seq,R.uniforms)}return R.uniformsList}function rs(R,at){let wt=V.get(R);wt.outputColorSpace=at.outputColorSpace,wt.batching=at.batching,wt.batchingColor=at.batchingColor,wt.instancing=at.instancing,wt.instancingColor=at.instancingColor,wt.instancingMorph=at.instancingMorph,wt.skinning=at.skinning,wt.morphTargets=at.morphTargets,wt.morphNormals=at.morphNormals,wt.morphColors=at.morphColors,wt.morphTargetsCount=at.morphTargetsCount,wt.numClippingPlanes=at.numClippingPlanes,wt.numIntersection=at.numClipIntersection,wt.vertexAlphas=at.vertexAlphas,wt.vertexTangents=at.vertexTangents,wt.toneMapping=at.toneMapping}function ir(R,at,wt,ct,ht){at.isScene!==!0&&(at=_t),K.resetTextureUnits();let Ht=at.fog,se=ct.isMeshStandardMaterial?at.environment:null,Pt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gs,Dt=(ct.isMeshStandardMaterial?It:bt).get(ct.envMap||se),ne=ct.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Jt=!!wt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),he=!!wt.morphAttributes.position,Me=!!wt.morphAttributes.normal,Fe=!!wt.morphAttributes.color,ke=ts;ct.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ke=y.toneMapping);let j=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,Te=j!==void 0?j.length:0,ue=V.get(ct),ze=g.state.lights;if(Vt===!0&&(mt===!0||R!==S)){let Sn=R===S&&ct.id===M;G.setState(ct,R,Sn)}let Re=!1;ct.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==ze.state.version||ue.outputColorSpace!==Pt||ht.isBatchedMesh&&ue.batching===!1||!ht.isBatchedMesh&&ue.batching===!0||ht.isBatchedMesh&&ue.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&ue.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&ue.instancing===!1||!ht.isInstancedMesh&&ue.instancing===!0||ht.isSkinnedMesh&&ue.skinning===!1||!ht.isSkinnedMesh&&ue.skinning===!0||ht.isInstancedMesh&&ue.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ue.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&ue.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&ue.instancingMorph===!1&&ht.morphTexture!==null||ue.envMap!==Dt||ct.fog===!0&&ue.fog!==Ht||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==G.numPlanes||ue.numIntersection!==G.numIntersection)||ue.vertexAlphas!==ne||ue.vertexTangents!==Jt||ue.morphTargets!==he||ue.morphNormals!==Me||ue.morphColors!==Fe||ue.toneMapping!==ke||ue.morphTargetsCount!==Te)&&(Re=!0):(Re=!0,ue.__version=ct.version);let Dn=ue.currentProgram;Re===!0&&(Dn=Rs(ct,at,ht));let as=!1,Mn=!1,ls=!1,He=Dn.getUniforms(),Vn=ue.uniforms;if(it.useProgram(Dn.program)&&(as=!0,Mn=!0,ls=!0),ct.id!==M&&(M=ct.id,Mn=!0),as||S!==R){it.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(F,"projectionMatrix",R.projectionMatrix),He.setValue(F,"viewMatrix",R.matrixWorldInverse);let Ln=He.map.cameraPosition;Ln!==void 0&&Ln.setValue(F,et.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&He.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&He.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Mn=!0,ls=!0)}if(ht.isSkinnedMesh){He.setOptional(F,ht,"bindMatrix"),He.setOptional(F,ht,"bindMatrixInverse");let Sn=ht.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),He.setValue(F,"boneTexture",Sn.boneTexture,K))}ht.isBatchedMesh&&(He.setOptional(F,ht,"batchingTexture"),He.setValue(F,"batchingTexture",ht._matricesTexture,K),He.setOptional(F,ht,"batchingIdTexture"),He.setValue(F,"batchingIdTexture",ht._indirectTexture,K),He.setOptional(F,ht,"batchingColorTexture"),ht._colorsTexture!==null&&He.setValue(F,"batchingColorTexture",ht._colorsTexture,K));let Jn=wt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Mt.update(ht,wt,Dn),(Mn||ue.receiveShadow!==ht.receiveShadow)&&(ue.receiveShadow=ht.receiveShadow,He.setValue(F,"receiveShadow",ht.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Vn.envMap.value=Dt,Vn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&at.environment!==null&&(Vn.envMapIntensity.value=at.environmentIntensity),Mn&&(He.setValue(F,"toneMappingExposure",y.toneMappingExposure),ue.needsLights&&yi(Vn,ls),Ht&&ct.fog===!0&&B.refreshFogUniforms(Vn,Ht),B.refreshMaterialUniforms(Vn,ct,nt,At,g.state.transmissionRenderTarget[R.id]),aa.upload(F,Pn(ue),Vn,K)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(aa.upload(F,Pn(ue),Vn,K),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&He.setValue(F,"center",ht.center),He.setValue(F,"modelViewMatrix",ht.modelViewMatrix),He.setValue(F,"normalMatrix",ht.normalMatrix),He.setValue(F,"modelMatrix",ht.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let Sn=ct.uniformsGroups;for(let Ln=0,ua=Sn.length;Ln<ua;Ln++){let ki=Sn[Ln];le.update(ki,Dn),le.bind(ki,Dn)}}return Dn}function yi(R,at){R.ambientLightColor.needsUpdate=at,R.lightProbe.needsUpdate=at,R.directionalLights.needsUpdate=at,R.directionalLightShadows.needsUpdate=at,R.pointLights.needsUpdate=at,R.pointLightShadows.needsUpdate=at,R.spotLights.needsUpdate=at,R.spotLightShadows.needsUpdate=at,R.rectAreaLights.needsUpdate=at,R.hemisphereLights.needsUpdate=at}function Jr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,at,wt){let ct=V.get(R);ct.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),V.get(R.texture).__webglTexture=at,V.get(R.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:wt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,at){let wt=V.get(R);wt.__webglFramebuffer=at,wt.__useDefaultFramebuffer=at===void 0};let zi=F.createFramebuffer();this.setRenderTarget=function(R,at=0,wt=0){I=R,T=at,E=wt;let ct=!0,ht=null,Ht=!1,se=!1;if(R){let Dt=V.get(R);if(Dt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(F.FRAMEBUFFER,null),ct=!1;else if(Dt.__webglFramebuffer===void 0)K.setupRenderTarget(R);else if(Dt.__hasExternalTextures)K.rebindTextures(R,V.get(R.texture).__webglTexture,V.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(Dt.__boundDepthTexture!==he){if(he!==null&&V.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(R)}}let ne=R.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(se=!0);let Jt=V.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[at])?ht=Jt[at][wt]:ht=Jt[at],Ht=!0):R.samples>0&&K.useMultisampledRTT(R)===!1?ht=V.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?ht=Jt[wt]:ht=Jt,D.copy(R.viewport),H.copy(R.scissor),W=R.scissorTest}else D.copy(Bt).multiplyScalar(nt).floor(),H.copy(kt).multiplyScalar(nt).floor(),W=ie;if(wt!==0&&(ht=zi),it.bindFramebuffer(F.FRAMEBUFFER,ht)&&ct&&it.drawBuffers(R,ht),it.viewport(D),it.scissor(H),it.setScissorTest(W),Ht){let Dt=V.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt.__webglTexture,wt)}else if(se){let Dt=at;for(let ne=0;ne<R.textures.length;ne++){let Jt=V.get(R.textures[ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ne,Jt.__webglTexture,wt,Dt)}}else if(R!==null&&wt!==0){let Dt=V.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,wt)}M=-1},this.readRenderTargetPixels=function(R,at,wt,ct,ht,Ht,se,Pt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&se!==void 0&&(Dt=Dt[se]),Dt){it.bindFramebuffer(F.FRAMEBUFFER,Dt);try{let ne=R.textures[Pt],Jt=ne.format,he=ne.type;if(!yt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=R.width-ct&&wt>=0&&wt<=R.height-ht&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt),F.readPixels(at,wt,ct,ht,jt.convert(Jt),jt.convert(he),Ht))}finally{let ne=I!==null?V.get(I).__webglFramebuffer:null;it.bindFramebuffer(F.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,at,wt,ct,ht,Ht,se,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&se!==void 0&&(Dt=Dt[se]),Dt)if(at>=0&&at<=R.width-ct&&wt>=0&&wt<=R.height-ht){it.bindFramebuffer(F.FRAMEBUFFER,Dt);let ne=R.textures[Pt],Jt=ne.format,he=ne.type;if(!yt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,Ht.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt),F.readPixels(at,wt,ct,ht,jt.convert(Jt),jt.convert(he),0);let Fe=I!==null?V.get(I).__webglFramebuffer:null;it.bindFramebuffer(F.FRAMEBUFFER,Fe);let ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await M0(F,ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ht),F.deleteBuffer(Me),F.deleteSync(ke),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,at=null,wt=0){let ct=Math.pow(2,-wt),ht=Math.floor(R.image.width*ct),Ht=Math.floor(R.image.height*ct),se=at!==null?at.x:0,Pt=at!==null?at.y:0;K.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,wt,0,0,se,Pt,ht,Ht),it.unbindTexture()};let os=F.createFramebuffer(),Ku=F.createFramebuffer();this.copyTextureToTexture=function(R,at,wt=null,ct=null,ht=0,Ht=null){Ht===null&&(ht!==0?(Io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ht=ht,ht=0):Ht=0);let se,Pt,Dt,ne,Jt,he,Me,Fe,ke,j=R.isCompressedTexture?R.mipmaps[Ht]:R.image;if(wt!==null)se=wt.max.x-wt.min.x,Pt=wt.max.y-wt.min.y,Dt=wt.isBox3?wt.max.z-wt.min.z:1,ne=wt.min.x,Jt=wt.min.y,he=wt.isBox3?wt.min.z:0;else{let Jn=Math.pow(2,-ht);se=Math.floor(j.width*Jn),Pt=Math.floor(j.height*Jn),R.isDataArrayTexture?Dt=j.depth:R.isData3DTexture?Dt=Math.floor(j.depth*Jn):Dt=1,ne=0,Jt=0,he=0}ct!==null?(Me=ct.x,Fe=ct.y,ke=ct.z):(Me=0,Fe=0,ke=0);let Te=jt.convert(at.format),ue=jt.convert(at.type),ze;at.isData3DTexture?(K.setTexture3D(at,0),ze=F.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(K.setTexture2DArray(at,0),ze=F.TEXTURE_2D_ARRAY):(K.setTexture2D(at,0),ze=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,at.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,at.unpackAlignment);let Re=F.getParameter(F.UNPACK_ROW_LENGTH),Dn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),as=F.getParameter(F.UNPACK_SKIP_PIXELS),Mn=F.getParameter(F.UNPACK_SKIP_ROWS),ls=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,j.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,j.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ne),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let He=R.isDataArrayTexture||R.isData3DTexture,Vn=at.isDataArrayTexture||at.isData3DTexture;if(R.isDepthTexture){let Jn=V.get(R),Sn=V.get(at),Ln=V.get(Jn.__renderTarget),ua=V.get(Sn.__renderTarget);it.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let ki=0;ki<Dt;ki++)He&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(R).__webglTexture,ht,he+ki),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(at).__webglTexture,Ht,ke+ki)),F.blitFramebuffer(ne,Jt,se,Pt,Me,Fe,se,Pt,F.DEPTH_BUFFER_BIT,F.NEAREST);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ht!==0||R.isRenderTargetTexture||V.has(R)){let Jn=V.get(R),Sn=V.get(at);it.bindFramebuffer(F.READ_FRAMEBUFFER,os),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ku);for(let Ln=0;Ln<Dt;Ln++)He?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jn.__webglTexture,ht,he+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jn.__webglTexture,ht),Vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,Ht,ke+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,Ht),ht!==0?F.blitFramebuffer(ne,Jt,se,Pt,Me,Fe,se,Pt,F.COLOR_BUFFER_BIT,F.NEAREST):Vn?F.copyTexSubImage3D(ze,Ht,Me,Fe,ke+Ln,ne,Jt,se,Pt):F.copyTexSubImage2D(ze,Ht,Me,Fe,ne,Jt,se,Pt);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(ze,Ht,Me,Fe,ke,se,Pt,Dt,Te,ue,j.data):at.isCompressedArrayTexture?F.compressedTexSubImage3D(ze,Ht,Me,Fe,ke,se,Pt,Dt,Te,j.data):F.texSubImage3D(ze,Ht,Me,Fe,ke,se,Pt,Dt,Te,ue,j):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ht,Me,Fe,se,Pt,Te,ue,j.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ht,Me,Fe,j.width,j.height,Te,j.data):F.texSubImage2D(F.TEXTURE_2D,Ht,Me,Fe,se,Pt,Te,ue,j);F.pixelStorei(F.UNPACK_ROW_LENGTH,Re),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,as),F.pixelStorei(F.UNPACK_SKIP_ROWS,Mn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ls),Ht===0&&at.generateMipmaps&&F.generateMipmap(ze),it.unbindTexture()},this.initRenderTarget=function(R){V.get(R).__webglFramebuffer===void 0&&K.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?K.setTextureCube(R,0):R.isData3DTexture?K.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?K.setTexture2DArray(R,0):K.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,it.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};function Ic(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new me,c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=og(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let p=og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function og(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let x=u.getComponent(h,p);a.setComponent(h+d,p,x)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var C3=Math.PI/10;var ag=window.ironPack.image("asphalt_02_nor_gl_1k.webp");var lg=window.ironPack.image("coast_sand_03_nor_gl_1k.webp");var cg=window.ironPack.image("forest_ground_04_nor_gl_1k.webp");var hg=window.ironPack.image("snow_01_nor_gl_1k.webp");var ug=window.ironPack.image("nightfall.webp");var fg=window.ironPack.image("haboob.webp");var dg=window.ironPack.image("borealis.webp");var pg=window.ironPack.image("goldwood.webp");function Zr(s){return 1+(Math.round((s-431)/269)%5+5)%5}var JM={port:["thunder",-43,-112],city:["blast",34,-102],dunes:["gust",-103,-37],snow:["avalanche",-54,-108],forest:["canopy",-96,-29],foundry:["pour",-41,-98.5],tunnel:["power",11,1]};function vp(s,t,e){let n=Zr(t),[i,r,o]=JM[s],a=3.8+t%29*.102,l=17.8+t%47*.25,c=Math.max(0,Math.floor((e-a)/l)),u=e-a-c*l,d=Math.imul(t+c*181,2654435761)>>>0;return{stage:n,kind:i,cycle:c,age:u,x:r,z:o,power:Math.min(1,.74+d/4294967296*.24+(n===5?.12:0))}}var mg={port:[3755874,794165,10536950,11129343,4475732,.0062],city:[5852238,1383986,16757107,12177386,5394001,.0069],dunes:[12025936,7623740,16760182,16767149,13934432,.0085],snow:[4745335,597036,9555679,10608365,10468048,.0067],forest:[10783326,7362375,16758617,16769193,7692357,.008],foundry:[5847865,2431018,16747079,12499920,6441796,.0069],tunnel:[3219755,1512219,16352107,11058896,6312273,.008]};function gg({root:s,theme:t,seed:e,high:n,key:i,hemi:r,sky:o,halo:a,noise:l,landmark:c,emergency:u}){let d=Zr(e),h=d===5,f=t==="port",p=t==="city",x=t==="snow",m=t==="forest",g=t==="dunes",_=t==="foundry",v=t==="tunnel",y=vp(t,e,0),w=i.intensity,T=r.intensity,E=i.color.clone(),I=new we,M={value:0},S=e;function D(){return S=Math.imul(S,1664525)+1013904223>>>0,S/4294967296}let H=new Ue({transparent:!0,map:a,depthWrite:!1,fog:!1,color:f?11386312:p?9734780:x?13360618:g?14131808:m?11977128:v?7439767:10057063});H.onBeforeCompile=Kt=>{Kt.uniforms.vaporTime=M,Kt.uniforms.turbidity={value:l},Kt.vertexShader=`varying float rangeFade;
`+Kt.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=viewMatrix*instanceMatrix[3];
      rangeFade=smoothstep(5.,23.,-mvPosition.z);
      mvPosition.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      gl_Position=projectionMatrix*mvPosition;
    `),Kt.fragmentShader=`uniform float vaporTime;uniform sampler2D turbidity;varying float rangeFade;
`+Kt.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float plume=texture2D(turbidity,vMapUv*vec2(1.27,.47)-vec2(vaporTime*.056,0.)).r;
      diffuseColor.a*=rangeFade*smoothstep(.18,.71,plume);
    `)};let W=n?33:16,tt=new En(new We,H,W);tt.name="weather-"+y.kind,tt.frustumCulled=!1,s.add(tt);let xt=Array.from({length:W},()=>[D()*182-91,D()*177-89,D(),D()]),ot=f?new en:null;if(ot){let Vt=function(et,$,_t,st,Et,F){for(let ft=0;ft<Et;ft++){let vt=et+_t+(D()-.5)*3.7,yt=$-st/Et;Kt.push(et,$,0,vt,yt,0),F&&(ft===4||ft===11||ft===15)&&Vt(vt,yt,D()<.5?-1.56:1.56,13,9,!1),et=vt,$=yt}},Kt=[];Vt(0,83,.29,82,29,!0);let mt=new me;mt.setAttribute("position",new ae(Kt,3));let Z=new An(mt,new Ke({color:new Gt(5,7,10),transparent:!0,fog:!1,depthWrite:!1}));ot.add(Z),ot.position.set(y.x,0,y.z),ot.visible=!1,s.add(ot)}let At=_||m?new En(new Je,new Ue({color:_?new Gt(4.8,1.16,.13):11437118}),n?127:46):null;At&&(At.frustumCulled=!1,s.add(At));let nt=_?s.getObjectByName("landmark-foundry"):null,Y=p||_?new Zn(16741426,0,54,1.45):null;Y&&(Y.position.set(y.x,18,y.z),s.add(Y));let lt=Y?new En(new Zi(.5,1,6),new Ue({color:new Gt(3.6,.94,.14),transparent:!0,depthWrite:!1,blending:ui,fog:!1}),n?39:17):null;lt&&(lt.frustumCulled=!1,s.add(lt));let Bt=new Gt(12312575),kt=new Gt(1,.038,.009),ie=v?u.map(Kt=>Kt.color.clone()):[];return Kt=>{let Vt=vp(t,e,Kt),mt=Vt.age,Z=f?.075:p?.18:.92,et=f?.32:p?1.2:3.2,$=mt<0?0:Vt.power*Math.min(1,mt/Z)*Math.exp(-Math.max(0,mt-Z)/et),_t=f?$:0;if(M.value=Kt,o.material.uniforms.eventPower.value=$,i.intensity=w*(1+_t*2.15+(p?.49:_?.66:v?-.38:m?.19:-.13)*$),i.color.copy(E),f&&i.color.lerp(Bt,_t),r.intensity=T*(1+_t*1.6+(v?-.24:0)*$),ot&&(ot.visible=mt>=0&&mt<.54,ot.children[0].material.opacity=Math.min(1,_t*1.62),ot.rotation.y=Math.sin(Vt.cycle*2.6)*.45),Y){let st=_&&h?.46+.12*Math.sin(Kt*2.6)+.57*$:$;if(Y.intensity=(h?245:56)+st*1550,lt.visible=st>.012,lt.visible){lt.material.opacity=.84*Math.sqrt(st);for(let Et=0;Et<lt.count;Et++){let F=(Kt*(p?.74:.57)+Et*.618)%1,ft=Et*2.4,vt=(2.5+F*8)*Math.sin(ft*3.1),yt=(_?12:6)+st*(p?28:21);I.position.set(Vt.x+vt*Math.cos(ft)+F*4,4+yt*F,Vt.z+vt*Math.sin(ft)),I.rotation.set(.17*Math.sin(ft),ft,-.18+.25*Math.cos(ft));let it=(1-F)*(.86+st*2.86)+.02;I.scale.set(it,it*(3+Math.cos(ft)),it),I.updateMatrix(),lt.setMatrixAt(Et,I.matrix)}lt.instanceMatrix.needsUpdate=!0}}if(v)for(let st=0;st<u.length;st++){let Et=Math.max(0,mt-st*.24),F=mt<0?0:Math.min(1,Et*4)*Math.exp(-Math.max(0,Et-1.6)*1.2);u[st].color.copy(ie[st]).lerp(kt,F)}I.rotation.set(0,0,0),H.opacity=(v?.067:m?.19:f?.18:.13)*(h?1.23:1)+$*(x||g?.28:.088);for(let st=0;st<W;st++){let[Et,F,ft,vt]=xt[st],yt=st<W*.32,it=(Et+91+Kt*(.46+1.23*vt))%182-91,Tt=.14+ft*(m?3.71:1.29),V=F,K=13+21*ft,bt=1.6+3.26*vt;if(yt){let It=Math.max(0,Math.min(mt/8,1)),A=Math.sin(It*Math.PI);it=Vt.x+(ft-.5)*56+(g||m?It*139:It*13),V=Vt.z+(vt-.5)*58+(x?It*43:0),Tt=p||_?11+It*36:x?5+(1-It)*18:1.52+2*vt,K=(12+25*vt)*A,bt=(p||x||_?26:6)*A}I.position.set(it,Tt,V),I.scale.set(Math.max(.001,K),Math.max(.001,bt),1),I.updateMatrix(),tt.setMatrixAt(st,I.matrix)}if(tt.instanceMatrix.needsUpdate=!0,At){At.visible=!nt||nt.visible;for(let st=0;st<At.count;st++){let Et=(Kt*(_?.74:.164)+st*.618)%1,F=st*2.4;if(_){let ft=(1.5+3*$)*Et;I.position.set(nt.position.x-10+Math.cos(F)*ft,12.44+(5+5*$)*Et-9*Et*Et,nt.position.z+2.75+Math.sin(F)*ft),I.scale.set(.036,.14+.2*Et,.038)}else I.position.set((st*17.31+Kt*1.21+Math.sin(Kt+st)*.72+4*$)%118-59,12*(1-Et),st*13.3%117-56),I.scale.set(.081,.037,.15).multiplyScalar(1+$*.8);I.rotation.set(F+Kt,F,Math.sin(F)*Et),I.updateMatrix(),At.setMatrixAt(st,I.matrix)}At.instanceMatrix.needsUpdate=!0}c?.event?.($)}}var xg=window.ironPack.image("stormfront.webp");function _g({root:s,theme:t,grid:e,cell:n,high:i,region:r,plateMap:o,standard:a,lamp:l,glow:c,cube:u,pole:d,upright:h}){let f=Math.PI,p=e.length,x={port:[27,9],city:[-36,9],dunes:[12,-18],forest:[36,9],snow:[-36,0],foundry:[36,0]},m=new en,g=[],_=new Map,v=new Set;s.add(m),m.name="landmark-"+t;function y(Z,et,$){let _t=1/0,st;for(let Et=0;Et<p;Et++)for(let F=0;F<p;F++){let ft=e[Et][F];if(ft!=="S"&&ft!=="B")continue;let vt=(F-(p-1)/2)*n,yt=(Et-(p-1)/2)*n;if($&&Math.hypot(vt-$.x,yt-$.z)<17)continue;let it=Math.hypot(vt-Z,yt-et)+(ft==="B"?9:0)+(Math.abs(vt)<5?15:0);it<_t&&(_t=it,st={x:vt,z:yt,r:Et,c:F,type:ft})}if(st?.type==="B"){let Et=st.x>0?0:1;v.add((st.r*p+st.c)*4+Et),st.x+=(Et?.25:-.25)*n,st.z-=.25*n}return st}let w=t==="tunnel"?{x:11,z:1}:y(...x[t]);if(!w)return;let{x:T,z:E}=w;m.position.set(T,0,E);let I=1647659,M=3555401,S=7683370,D=12024113,H=6767915,W=new Le({map:o,bumpMap:o,bumpScale:.074,roughness:.68,metalness:.12}),tt=new Map,xt=new L(0,1,0),ot=new we,At=m;function nt(Z,et,$,_t,st,Et,F,ft,vt,yt=0){let it=At.id+":"+Z.id+":"+et.id;_.has(it)||_.set(it,{geo:Z,mat:et,parent:At,list:[]}),ot.position.set(_t,st,Et),ot.scale.set(F,ft,vt),typeof yt=="number"?ot.rotation.set(0,yt,0):ot.quaternion.setFromUnitVectors(xt,yt),ot.updateMatrix(),_.get(it).list.push([ot.matrix.clone(),$])}function Y(Z,et,$,_t,st,Et,F=M,ft=-1,vt=0){if(ft===-1){nt(u,a,F,Z,et,$,_t,st,Et,vt);return}tt.has(ft)||tt.set(ft,r(u.clone(),(ft%3+.012)/3,(2-Math.floor(ft/3)+.012)/3,.976/3,.976/3)),nt(tt.get(ft),W,F,Z,et,$,_t,st,Et,vt)}function lt(Z,et,$,_t,st,Et,F,ft=M,vt=!1){let yt=new L(_t-Z,st-et,Et-$),it=yt.length();nt(vt?d:u,a,ft,(Z+_t)/2,(et+st)/2,($+Et)/2,F,it,F,yt.normalize())}function Bt(Z,et,$,_t,st,Et,F,ft=.063,vt=I){let yt=i?14:8;for(let it=0;it<yt;it++){let Tt=it/yt,V=(it+1)/yt;lt(Z+(_t-Z)*Tt,et+(st-et)*Tt-4*F*Tt*(1-Tt),$+(Et-$)*Tt,Z+(_t-Z)*V,et+(st-et)*V-4*F*V*(1-V),$+(Et-$)*V,ft,vt)}}function kt(Z,et,$,_t=16764295,st=.52){nt(u,l,_t,Z,et,$,st,.16,.21),nt(h,c,_t,Z,et,$+.15,st*6.6,2.5,1)}function ie(Z,et,$,_t,st){At=new en,m.add(At),At.position.set(Z,et,$),st();let Et=At;g.push(F=>_t(Et,F)),At=m}function Kt(Z,et,$,_t,st){for(let Et of[-1,1])for(let F of[-1,1]){Y(Z+Et*_t,($+4)/2,et+F*_t,.35,$-4,.35,st);for(let ft=5;ft<$-1;ft+=4){let vt=Math.min(ft+4,$);Et===1&&lt(Z-_t,ft,et+F*_t,Z+_t,vt,et+F*_t,.175,st),F===1&&lt(Z+Et*_t,ft,et-_t,Z+Et*_t,vt,et+_t,.175,st),Et===1&&Y(Z,ft,et+F*_t,_t*2,.19,.19,st)}}Y(Z,$,et,_t*2+.93,.45,_t*2+.93,st)}if(t==="port"){Kt(0,0,19,1.76,S),Y(0,13.2,0,2.5,12.3,2.44,14600622,2);for(let Z of[-1,1]){lt(Z*1.7,17,0,0,24.8,0,.46,S),lt(0,24.8,Z*1.09,-17.8,21,Z*1.09,.092,I),lt(0,24.8,Z*1.09,6.3,21,Z*1.09,.092,I);for(let et of[18.52,20.95])Y(-6,et,Z*1.23,25.9,.29,.27,S);for(let et=0;et<13;et++)lt(-19+et*2,18.52+et%2*2.43,Z*1.23,-17+et*2,20.95-et%2*2.43,Z*1.23,.193,M);Bt(-18.8,18.47,Z*1.08,-2,18.47,Z*1.08,1.25,.068);for(let et of[-17,-10])lt(et,18.4,Z*1.02,et,14.91,Z*1.02,.073,I);Y(-13.5,18.38,Z*1.12,7.74,.43,.48,D)}Y(0,24.68,0,1.21,.41,2.58,I),Y(4.41,19.67,0,4.2,2.41,3.22,12173762,2),Y(-13.5,13.5,0,8.63,2.77,2.74,14345194,1);for(let Z of[-1,1]){Y(-13.5+Z*4.34,13.5,0,.12,2.75,2.77,15261129,0);for(let et of[12.13,14.9])Y(-13.5,et,Z*1.39,8.88,.145,.15,I);Y(-13.5,15.02,Z*1.1,7.89,.2,.22,D)}for(let Z=0;Z<=9;Z++)Y(-18.8+Z*2.67,21.43,1.26,.064,.99,.064);Y(-6.74,21.91,1.26,24.18,.067,.067),kt(-18.81,18.58,1.43),kt(-1.14,18.52,1.46),kt(0,25,0,16734522,.22)}if(t==="city"){Y(0,12.8,0,3.41,17.9,3.47,12498599,3);for(let Z of[-1,1])lt(0,15.3,0,4.45*Z,20.75,0,1.26,7828330);Y(0,20.91,0,11.41,1.42,4.92,12367538,3);for(let Z=0;Z<6;Z++){let et=-13.21+Z*4.82;Y(et,22.4,0,4.86,1.48,7.65,14736078,3);for(let $ of[-1,1])Y(et,21.53,$*2.67,4.83,.6,.57,6511441),Y(et,23.48,$*3.59,4.73,.75,.48,13090482,3),lt(et-2.23,23.76,$*3.59,et-2.23,24.57,$*3.59,.093),lt(et-2.23,24.57,$*3.59,et+2.6,24.57,$*3.59,.091)}for(let Z=0;Z<11;Z++){let et=Z*.69-3.46,$=1.3+1.28*Math.sin(Z*1.13);Y(13.3+$*.5,22.4,et,$+.32,1.21,.69,11180683,3),lt(13.27+$,22.57,et,15.77+$,21.8+Math.sin(Z),et+.14,.076,S),lt(15.77+$,21.8+Math.sin(Z),et+.14,16.2+$,20.9+Math.sin(Z),et+.3,.069,S)}for(let Z of[-1,1])Bt(-14.5,21.72,Z*3.2,12.5,21.77,Z*3.28,5.38+Z,.11);lt(7,23,3.3,8.4,28.46,3.3,.18),lt(8.4,28.46,3.3,10.7,28.19,3.3,.13),kt(10.67,28.08,3.3)}if(t==="dunes"){Kt(0,0,8.6,1.62,M),Y(1.9,8.46,0,11.7,.79,4.13,14599585,5),Y(4.85,10,0,3.25,2.47,2.37,12300684,2);for(let et of[-1.19,1.19]){for(let $ of[-1.12,5.04])lt($,8.71,et,1.9,16.15,et,.47,S);lt(-.08,11.12,et,3.99,11.12,et,.26),lt(.87,13.61,et,2.93,13.61,et,.26),lt(-3.3,8.9,et,-3.3,10.48,et,.23,I)}lt(1.9,16.13,-1.78,1.9,16.13,1.78,1.19,M,!0),Y(-3.3,10.43,0,.94,.55,2.67,D);let Z=et=>.208*Math.sin(et*1.38);ie(1.9,16.13,0,(et,$)=>et.rotation.z=Z($),()=>{Y(.39,0,0,11.52,1.07,1.88,12949607,2);for(let et of[-1,1]){for(let $ of[-.51,.51])Y(.3,$,et,11.84,.16,.19,S);for(let $=-4;$<6;$++)Y($,0,et,.085,1.03,.122,M);for(let $=0;$<7;$++){let _t=.119*$-.36,st=_t+.119;lt(-5.54*Math.cos(_t),5.54*Math.sin(_t),et,-5.54*Math.cos(st),5.54*Math.sin(st),et,.36,D)}lt(-5.26,1.78,et,-3.94,.38,et,.23,S),lt(-5.26,-1.78,et,-3.94,-.38,et,.23,S)}Y(5.49,0,0,1.35,1.74,2.39,7824465,6)}),ie(-3.32,0,0,(et,$)=>et.position.y=-5.23*Math.sin(Z($)),()=>{lt(0,9.2,0,0,16.48,0,.176,11383727,!0),Y(0,13.13,0,.4,.37,1.75,I);for(let et of[-.85,.85])lt(0,13.13,et,0,16.27,et,.082)});for(let et of[-1.47,1.47])ie(6.54,10.3,et,($,_t)=>$.rotation.z=1.38*_t,()=>{lt(0,0,-.17,0,0,.17,2.71,S,!0),lt(0,0,-.23,0,0,.23,.65,I,!0),Y(0,-.75,0,1.57,.76,.51,D)}),ie(6.54,10.3,et,($,_t)=>{let st=Z(_t),Et=_t*1.38,F=6.54+1.03*Math.cos(Et),ft=10.3+1.03*Math.sin(Et),vt=1.9+4.64*Math.cos(st)-F,yt=16.13+4.64*Math.sin(st)-ft;$.position.set(F,ft,et),$.rotation.z=-Math.atan2(vt,yt),$.scale.y=Math.hypot(vt,yt)},()=>Y(0,.5,0,.25,1,.22,I));kt(7.46,8.87,1.93)}if(t==="forest"||t==="snow"){let Z=t==="snow",et=y(Z?34:-19,Z?-11:-16,w);if(!et)return;let $=et.x-T,_t=et.z-E,st=Math.hypot($,_t),Et=Z?22:15.6,F=Z?M:H;for(let[it,Tt]of[[0,0],[$,_t]])if(Kt(it,Tt,Et,1.71,F),Z){Y(it,Et+.21,Tt,6,.57,4.39,12833755),Y(it,Et-.53,Tt,4.79,1.17,4.72,12226414,2);for(let V of[-1,1])lt(it+V*1.44,Et-3.29,Tt,it+V*2.89,Et,Tt,.28,S),lt(it+V*1.94,Et+.78,Tt-1.66,it+V*1.94,Et+.78,Tt+1.66,.85,I,!0)}else{for(let K of[-1,1])lt(it,Et-4,Tt,it+K*3.36,Et,Tt,.31,H);Y(it,Et+.16,Tt,7.35,.37,6.52,14402977,4),Y(it,Et+1.21,Tt,4.67,2.2,4.85,14995889,4),Y(it,Et+2.92,Tt,4.51,1.12,4.71,2503736);for(let K of[-1,1])for(let bt=-2;bt<=2;bt++)Y(it+bt*1.11,Et+2.94,Tt+K*2.39,.13,1.68,.15,H),Y(it+K*2.27,Et+2.94,Tt+bt*1.13,.15,1.68,.13,H);Y(it,Et+3.68,Tt,6.73,.3,6.14,3753020);let V=new Zi(4.73,2.1,4);nt(V,a,4278840,it,Et+4.84,Tt,1,1,1,f/4),lt(it,Et+4,Tt,it,Et+8.34,Tt,.099,M),kt(it,Et+8.36,Tt,16741450,.19);for(let K of[-1,1]){lt(it-3.51,Et+1.37,Tt+K*3.08,it+3.51,Et+1.37,Tt+K*3.08,.11,H);for(let bt=-3;bt<=3;bt++)Y(it+bt*1.14,Et+.84,Tt+K*3.08,.114,1.11,.114,H)}}let ft=-Math.atan2(_t,$),vt=Z?2.19:1.63,yt=it=>Et+(Z?1.06:.24)-4*vt*it*(1-it);if(Z){for(let it of[-.76,.76])Bt(0,Et+1.06,it,$,Et+1.06,_t+it,vt,.094);ie(0,0,0,(it,Tt)=>{let V=.5+.365*Math.sin(Tt*.062-1.14);it.position.set(V*$,yt(V),V*_t),it.rotation.set(0,ft,.018*Math.sin(Tt*1.33),"YXZ")},()=>{Y(0,-.07,0,2.28,.36,1.91,I);for(let it of[-.91,.91])lt(it,-.18,0,0,-1.97,0,.2,M);Y(0,-3.65,0,4.84,3.25,2.85,15265006,8),Y(0,-1.94,0,5.11,.26,3.13,15003374),Y(0,-5.22,0,4.99,.34,2.97,10172453);for(let it of[-1.44,1.44]){for(let Tt=-2;Tt<=2;Tt++)Y(Tt*1.175,-3.6,it,.093,3.02,.11,M);Y(0,-4.15,it,4.94,.12,.12,11955512)}kt(-1.78,-4.74,1.52,16763511,.26)})}else{let it=Math.ceil(st/(i?.54:.95));for(let Tt=0;Tt<it;Tt++){let V=(Tt+.5)/it;Y($*V,yt(V),_t*V,st/it*.962,.2,2.29,Tt%2?12561035:13874834,4,ft)}for(let Tt of[-1,1]){let V=-_t/st*Tt,K=$/st*Tt;Bt(V,Et+.14,K,$+V,Et+.14,_t+K,vt,.19,H),Bt(V,Et+1.56,K,$+V,Et+1.56,_t+K,vt,.084,H),Bt(V,Et+3.52,K,$+V,Et+3.52,_t+K,2.82,.11,I);for(let bt=0;bt<=16;bt++){let It=bt/16;lt($*It+V,yt(It),_t*It+K,$*It+V,Et+3.52-11.28*It*(1-It),_t*It+K,.079,H)}}}}let Vt=0;if(t==="foundry"){let Z=r(new qn(.39,.5,1,i?24:14),.012,.009,.31,.314),et=new Ue({color:new Gt(4.9,1.24,.15),fog:!1}),$={value:0};et.onBeforeCompile=st=>{st.uniforms.flowTime=$,st.vertexShader=`uniform float flowTime;varying vec2 flowUV;
`+st.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        flowUV=uv;
        transformed.xz*=.92+.08*sin(uv.y*21.+flowTime*13.);
      `),st.fragmentShader=`varying vec2 flowUV;uniform float flowTime;
`+st.fragmentShader.replace("#include <opaque_fragment>",`
        float f=.5+.5*sin(38.*flowUV.x+4.*sin(flowUV.y*9.+flowTime*6.)+flowTime);
        outgoingLight*=mix(vec3(.71,.28,.1),vec3(1.26,1.18,.87),f);
        #include <opaque_fragment>
      `)},g.push(st=>{$.value=st,et.color.setRGB(4.9+6*Vt,1.24+1.62*Vt,.15+.34*Vt)}),Kt(0,0,12,1.68,M),nt(Z,W,13809828,0,18.4,0,10.2,17.4,10.2);for(let st of[10,12.9,16.76,21.3,25.47,27.13]){let Et=10.63-(st-10)*.124;if(nt(d,a,M,0,st,0,Et,.43,Et),st===16.76||st===25.47){nt(d,a,5457208,0,st-.32,0,Et+2,.24,Et+2);for(let F=0;F<20;F++){let ft=F*f*.1,vt=ft+f*.1,yt=(Et+1.95)*.5,it=yt*Math.cos(ft),Tt=yt*Math.sin(ft);lt(it,st-.27,Tt,it,st+.93,Tt,.091,S),lt(it,st+.93,Tt,yt*Math.cos(vt),st+.93,yt*Math.sin(vt),.1,D),F%4===1&&kt(it,st-.61,Tt,16751943,.28)}}}for(let st of[-1.21,1.21]){lt(0,26,st,0,29.2,st,1.56,M,!0),lt(0,29,st,-9.9,24,st,1.51,5781805,!0),lt(-9.9,24.4,st,-9.9,12.2,st,1.54,M,!0),lt(-10,12.34,st,-2.4,12.34,st,1.48,S,!0);for(let Et=0;Et<5;Et++)lt(-9.9,13+Et*2.5,st,-9.9,13.32+Et*2.5,st,1.76,S,!0);lt(-10.18,10.42,st,0,6.11,st,.52,M)}Y(-6.08,10.67,0,13.22,.76,5.35,12362898,6),Y(-6.93,17.87,2.75,6.72,.81,1.87,9339508,6),lt(-10.08,10.97,2.75,-10.08,12.39,2.75,3.73,M,!0),nt(d,et,16759141,-10.08,12.42,2.75,3.26,.19,3.26),nt(d,et,16766845,-10.08,15.08,2.75,.83,5.35,.91);let _t=c.clone();if(_t.opacity=.59,nt(h,_t,16733967,-10.08,13.04,3.62,17,12,1),i){let st=new Zn(16739619,132,12,1.72);st.position.set(-10.08,13.47,3.75),m.add(st),g.push(Et=>{st.intensity=140+375*Vt+19*Math.sin(Et*8.21)+13*Math.sin(Et*16.4)})}}if(t==="tunnel"){let Z=new Nr(3.83,.29,8,i?44:25),et=new Je(1.04,2.94,.17).translate(0,2.02,0);for(let $=0;$<et.attributes.position.count;$++){let _t=et.attributes.position,st=_t.getY($);_t.setXYZ($,_t.getX($)*(.38+.27*st)+.057*st*st,st,_t.getZ($)+.38*_t.getX($))}et.computeVertexNormals();for(let $ of[-22,0]){Y($,16.17,0,9.49,9.36,2.56,12830919,7);for(let _t of[-1,1])nt(Z,a,7628114,$,16.17,_t*1.52,1,1,1),Y($+_t*4.47,18.14,0,.48,13.57,3.22,M),lt($+_t*4.47,18.32,1.31,$+_t*8.1,23.43,1.31,.31,M),kt($+_t*3.48,20.73,1.62,16757084,.49),ie($,16.17,_t*1.53,(st,Et)=>{st.rotation.z=Et*($?1.68:-1.44)},()=>{for(let st=0;st<7;st++){let Et=2*f*st/7;nt(et,a,8753818,0,0,0,1,1,1,new L(-Math.sin(Et),Math.cos(Et),0))}lt(0,0,-.44,0,0,.44,1.39,9917486,!0)})}Y(-11,11.52,1.87,36.21,.41,3.76,12892842,6);for(let $=0;$<=18;$++){let _t=-29+$*2;Y(_t,12.27,3.77,.088,1.21,.088,D),$%4===0&&lt(_t,11.45,1.58,_t,24.42,1.58,.21,M),$%3===0&&kt(_t,11.2,3.61,$%2?16757848:9492223,1.16)}for(let $ of[12.31,12.88])Y(-11,$,3.77,36.08,.083,.083,D);for(let $ of[-1.57,1.57])lt(-29,21.44,$,7,21.44,$,.72,S,!0);Bt(-19,21,1.88,-3,21,1.88,3.22,.106)}for(let{geo:Z,mat:et,parent:$,list:_t}of _.values()){let st=new En(Z,et,_t.length);_t.forEach(([Et,F],ft)=>{st.setMatrixAt(ft,Et),st.setColorAt(ft,new Gt(F))}),st.castShadow=et!==l&&!et.transparent,st.receiveShadow=st.castShadow,$.add(st)}_.clear();let mt=-1;return{restart(){mt=-1,Vt=0,m.visible=!0,m.rotation.z=m.position.y=0,m.scale.y=1},event(Z){Vt=Z},breakAt(Z,et){mt>=0||!v.has(Z)||(mt=et?0:1,et||(m.visible=!1))},update(Z,et){if(m.visible){if(mt<0){for(let $ of g)$(Z);return}mt=Math.min(1,mt+et*1.32),m.rotation.z=.17*mt*mt,m.position.y=-18*mt*mt,m.scale.y=1-.72*mt*mt,mt===1&&(m.visible=!1)}}}}var vg=window.ironPack.image("bastion.webp");var yg=window.ironPack.image("industrial.webp");var Mg=window.ironPack.image("district.webp");var Sg=window.ironPack.image("outposts.webp");var bg=window.ironPack.image("facades.webp");var wg=window.ironPack.image("trees.webp");var Tg=window.ironPack.image("quay.webp");var Eg=window.ironPack.image("quay-walls.webp");var Ag=window.ironPack.image("ruins.webp");var Cg=window.ironPack.image("quay-back.webp");var Rg=window.ironPack.image("vault.webp");var Ig=window.ironPack.image("debris.webp");var Pg=window.ironPack.image("smelter.webp");var Dg=window.ironPack.image("dunes.webp");var Lg=window.ironPack.image("snow.webp");var Ug=window.ironPack.image("understory.webp");var Fg=window.ironPack.image("forest.webp");var Ng=window.ironPack.image("asphalt_02.webp");var Bg=window.ironPack.image("coast_sand_03.webp");var Og=window.ironPack.image("forest_ground_04.webp");var zg=window.ironPack.image("snow_01.webp");var Ce=Math.PI,KM={port:[7897736,2639454,16764822,12969983,6645866,.0051],city:[7636370,3294039,16773852,13493501,7829369,.006],dunes:[14925448,4030635,16769461,13495039,15119735,.005],snow:[13163492,5602468,16772566,12771071,14543859,.0059],forest:[7834507,4547706,16767902,13887994,7433811,.0076],foundry:[3622750,1186872,9748479,11389695,5657702,.0064],tunnel:[2504516,1120547,10996207,13232127,6644329,.0074]};function $r(s,t){let e=document.createElement("canvas");e.width=e.height=s,t(e.getContext("2d"),s);let n=new Yi(e);return n.colorSpace=Ve,n.wrapS=n.wrapT=Bn,n.anisotropy=4,n}function jM(s,t,e,n){let i=s.getImageData(0,0,t,t),r=i.data,o=new Float32Array(t*t),a=new Float64Array(t),l=new Float64Array(t);for(let c=4;c<=t;c*=4){if(c===t){for(let h=0;h<o.length;h++)o[h]+=Math.fround(e()-.5);break}let u=new Float32Array(c*c);for(let h=0;h<u.length;h++)u[h]=e()-.5;let d=-1;for(let h=0;h<t;h++){let f=h*c/t,p=f|0,x=f-p;if(p!==d){d=p;let m=p*c,g=(p+1)%c*c;for(let _=0;_<t;_++){let v=_*c/t,y=v|0,w=v-y,T=(y+1)%c;a[_]=(1-w)*u[m+y]+w*u[m+T],l[_]=(1-w)*u[g+y]+w*u[g+T]}}for(let m=0;m<t;m++)o[h*t+m]+=a[m]*(1-x)+l[m]*x}}for(let c=0;c<o.length;c++){let u=(o[c]+e()-.5)*n;for(let d=0;d<3;d++)r[4*c+d]+=u}s.putImageData(i,0,0)}function kg(s,t){return $r(s==="road"?1024:512,(e,n)=>{function i(r,o,a,l,c){e.fillStyle=c,e.fillRect(r,o,a,l)}if(i(0,0,n,n,"#cccccc"),s==="road"){i(0,0,n,n,"#aaaeb0");for(let r=0;r<3;r++){let o=(r+.5)*n/3;for(let a of[-94,-42,42,94])for(let l=0;l<19;l++)i(o+a+t()*22-11,0,2+t()*4,n,"#0c17200b");for(let a=0;a<n;a+=8)t()>.15&&i(o-3,a,6,8,"#d6c498a0"),t()>.25&&i(o+5,a,3,8,"#f6da92b0"),a%128<78&&i(o+138,a,5,8,"#e2e2dacc")}for(let r=0;r<55;r++){let o=t()*n,a=t()*n,l=t()*Ce*2;e.beginPath(),e.moveTo(o,a);for(let c=0;c<22;c++)l+=(t()-.5)*1.65,o+=Math.cos(l)*t()*15,a+=Math.sin(l)*t()*15,e.lineTo(o,a);e.strokeStyle="#25303966",e.lineWidth=t()*2+.3,e.stroke()}for(let r=0;r<4800;r++)i(t()*n,t()*n,t()*5,t()*4,"#36404735");for(let r=0;r<82;r++){let o=t()*n,a=t()*n;e.save(),e.translate(o,a),e.scale(.5+t(),.32+t()*.35);let l=e.createRadialGradient(0,0,1,0,0,35+t()*64);l.addColorStop(0,"#191b21a8"),l.addColorStop(.62,"#2223275a"),l.addColorStop(1,"#22232700"),i(-100,-100,200,200,l),e.restore()}for(let r=0;r<3;r++)for(let o=0;o<n;o+=3){let a=(r+.5)*n/3;t()>.4&&i(a-5+t()*11,o,t()*6,t()*11,"#655b4dba"),o%256<18&&i(a+14,o,107,3,t()<.7?"#d4c9a695":"#a79d8380")}}jM(e,n,t,s==="earth"?44:30)})}function Vg({scene:s,renderer:t,onProgress:e,theme:n,grid:i,wallHeights:r,cell:o,base:a,seed:l,quality:c,halfFloat:u=!1}){let h=c==="ultra",f=h||c==="high",p=n==="snow",x=n==="dunes",m=n==="forest",g=n==="tunnel",_=n==="city",v=n==="port",y=n==="foundry",w=v||_||y||g,T=i.length*o,E=T/2,I=Zr(l),M=I===5,[S,D,H,W,tt,xt]=M?mg[n]:KM[n],ot={value:0},At=g?Array.from({length:3},(C,O)=>new Ue({color:M&&O!==1?16725024:16777215,toneMapped:!1})):[],nt=l|0;function Y(){return nt=Math.imul(nt,1664525)+1013904223|0,(nt>>>0)/4294967296}let lt=new en;s.add(lt),s.background=new Gt(S),s.fog=new Cr(S,xt*[1,.84,1.17,1.09,1][I-1]);let Bt=new ji(H,g?1.34:y?1.63:_?1.94:2.65);Bt.position.set(_?42:-75,g||_?110:55,y?62:-85);let kt=new L(-.188/.42,.34/1.26,-1).normalize();if(_&&kt.set(.19/.42,.37/1.26,-1).normalize(),v||_?Bt.position.copy(kt).setLength(152):kt.copy(Bt.position).normalize(),M&&(v||_)&&(kt.set(-.56,.35,-1).normalize(),Bt.position.copy(kt).setLength(152)),M&&(x||m)){let C=((x?.5:.38)-(x?.07:.105))/1.28,O=-.24/.292;kt.set(Math.sin(O)*Math.sqrt(1-C**2),C,-Math.cos(O)*Math.sqrt(1-C**2)),Bt.position.copy(kt).setLength(152)}Bt.intensity*=M?m?1.15:y?1.21:g?.91:.72:[1,1.12,.79,.95][I-1],(I===2||I===4)&&Bt.color.lerp(new Gt(I===2?16760714:10930943),.26),Bt.castShadow=f;let ie=h?1536:1024;Bt.shadow.mapSize.set(ie,ie),Object.assign(Bt.shadow.camera,{left:-T*.69,right:T*.69,top:T*.69,bottom:-T*.69,near:.5,far:320}),Bt.shadow.camera.updateProjectionMatrix(),Bt.shadow.normalBias=.085,Bt.shadow.bias=-22e-5,t.shadowMap.enabled=Bt.castShadow,t.shadowMap.type=tr;let Kt=new ws(W,M?5591906:g?9996153:8550514,g?1.36:y?1.24:_?2.02:1.85);M&&(Kt.intensity*=m||x?.93:.79),lt.add(Bt,Bt.target,Kt);let Vt=new Qs,mt,Z=new Promise((C,O)=>{mt=O,e&&(Vt.onProgress=(U,P,N)=>e(P/N)),Vt.onLoad=C,Vt.onError=()=>O(new Error("战区贴图解码失败"))}),et=new Di(Vt),$=new Set;function _t(C,O){return et.load(C,U=>{if(lt.parent)try{O?.(U),$.add(U),t.initTexture(U)}catch(P){mt(P)}})}let st=kg("earth",Y),F=M&&{port:xg,city:ug,dunes:fg,snow:dg,forest:pg}[n]||{foundry:Pg,city:Ag,dunes:Dg,snow:Lg,forest:Fg}[n]||Tg;function ft(C){if(!u||!lt.parent)return;let O=document.createElement("canvas");O.width=256,O.height=128;let U=O.getContext("2d");if(U.fillStyle=M?"#233543":g?"#334154":"#7890a3",U.fillRect(0,0,256,64),C)for(let N=0;N<2;N++)U.save(),U.translate(N*256,0),U.scale(N?-1:1,1),U.drawImage(C,0,0,C.width,C.height*(M?p?.98:v?.89:m?.895:.93:v?.82:.9),0,18,128,46),U.restore();else for(let N=0;N<256;N+=32)U.fillStyle=M?"#cd3426":N%64?"#ffb463":"#84d4ff",U.fillRect(N,38,17,5);U.fillStyle=M?p?"#638897":x?"#b48256":m?"#675736":"#1a222e":g?"#302822":x?"#be995e":p?"#a8bfca":"#434141",U.fillRect(0,64,256,64);let P=new Yi(O);P.mapping=er,P.colorSpace=Ve,s.environment=P,s.environmentIntensity=g?.31:y?.6:M?.53:.46}g&&ft();let vt=g?st:_t(F,C=>ft(C.image));vt.colorSpace=Ve;let yt=v||_||y,it=yt?_t(Cg):st;it.colorSpace=Ve;let Tt=new De(new bs(800,48,24),new Ye({uniforms:{eventPower:ot,stormDir:{value:new L(-43,46,-112)},sideCloud:{value:it},sunDir:{value:kt},coldSky:{value:!1},cloud:{value:vt},noise:{value:st},horizon:{value:new Gt(S)},topColor:{value:new Gt(D)}},side:vn,depthWrite:!1,vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,fragmentShader:`varying vec3 ray;
      uniform sampler2D cloud,noise,sideCloud;
      uniform bool coldSky;
      uniform float eventPower;uniform vec3 stormDir;
      uniform vec3 horizon,topColor,sunDir;
      void main(){
        vec3 d=normalize(ray);
        float h=max(d.y,0.);
        vec3 col=mix(horizon,topColor,smoothstep(0.,.68,h));
        ${yt?`
        // Only the north-facing rectilinear view contains the sun or moon.
        // A single east-to-west arc covers the other bearings, with its cut behind the north view.
        float angle=atan(d.x,-d.z);
        float backU=fract(angle/6.2831853);
        vec2 backUV=vec2(clamp((backU-.04)/.92,.002,.998),.12+1.34*asin(h));
        vec3 side=texture2D(sideCloud,clamp(backUV,.002,.998)).rgb;
        side=mix(side*${M&&(v||_)?"vec3(.13,.18,.26)":y?"vec3(.21,.26,.35)":_?"vec3(.84,.91,1.)":"vec3(1.)"},topColor,smoothstep(.85,1.12,backUV.y));
        float forward=max(-d.z,.01);
        vec2 uv=vec2(${v?".52+.465":_?".50+.42":".515+.47"}*d.x/forward,
          ${M&&v?".11+1.26":M&&_?".07+1.26":v?".18+1.26":_?".08+1.26":".11+1.53"}*d.y/forward);
        ${v&&!M?"uv.y-=.128*smoothstep(.205,.355,abs(uv.x-.5))*smoothstep(.14,.43,uv.y);":""}
        vec3 photo=texture2D(cloud,clamp(uv,.002,.998)).rgb;
        photo=mix(photo,topColor,smoothstep(.89,1.09,uv.y));
        // Keep the skyline sharp. Vary only the mask in angular space, never the boom geometry.
        float altitude=smoothstep(.19,.46,h);
        float margin=min(uv.x,1.-uv.x);
        float cloudBreak=texture2D(noise,vec2(angle*.32+h*.13,h*.68)).r;
        float width=mix(.155,.303,altitude)+(.045+.123*altitude)*(cloudBreak-.5);
        float weight=smoothstep(.004,width,margin);
        ${y?"weight=max(weight,1.-smoothstep(.028,.092,length(uv-vec2(.904,.84))));":""}
        weight*=step(.1,-d.z);
        // Interpolate in approximate perceptual lightness so pale clouds do not create a hard rim.
        vec3 skyLight=mix(sqrt(side),sqrt(photo),weight);
        float overlap=4.*weight*(1.-weight);
        float neutral=dot(skyLight,vec3(.24,.65,.11));
        skyLight=mix(skyLight,neutral*vec3(.96,1.,1.026),overlap*.22);
        col=mix(col,skyLight*skyLight*${M&&_?"1.52":M&&v?"1.39":"1.21"},smoothstep(-.055,.017,d.y));`:vt!==st?`
        // Two forward-running arcs overlap at the sides, without reversing the skyline.
        float az=atan(d.x,-d.z);
        float back=atan(-d.x,d.z);
        float v=clamp(${M?p?".02+h*1.51":m?".105+h*1.28":".07+h*1.28":p?".048+h*1.60":m?".11+h*1.24":".026+h*1.23"},.01,.99);
        vec3 front=texture2D(cloud,vec2(clamp(.5+.292*az,.003,.997),v)).rgb;
        vec3 rear=texture2D(cloud,vec2(${M&&(x||m)?".728+.077*back":".49+.151*back"},.061+.87*v)).rgb;
        vec3 photo=mix(front,mix(rear,horizon,.23),smoothstep(1.26,1.69,abs(az)));
        col=mix(col,photo*${M&&p?"1.38":"1.16"},smoothstep(-.06,.018,d.y)*(1.-smoothstep(${p?".48,.59":".58,.76"},h)));`:`
        vec2 uv=d.xz/(.2+h)*.21;
        float v=texture2D(noise,uv).r;
        col=mix(col,vec3(1.2),smoothstep(.48,.95,v)*.45);`}
        float s=max(dot(d,sunDir),0.);
        col+=vec3(1.,.68,.34)*(.5*pow(s,18.)+2.5*pow(s,420.))*${y||M&&!m?"0.":_?".08":v?".19":"1."};
        ${v||_||y?`
        vec3 stormRay=normalize(stormDir-cameraPosition);
        float hotspot=pow(max(dot(d,stormRay),0.),${v?"8.":"26."});
        col+=${v?"vec3(.46,.64,1.)":"vec3(1.5,.36,.062)"}*eventPower*hotspot*(.12+sqrt(max(col.b,0.)));
        `:""}
        if(coldSky){
          float haze=dot(col,vec3(.24,.65,.11));
          col=vec3(.014+.115*haze/(.35+haze));
        }
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));Tt.onBeforeRender=(C,O,U)=>{Tt.material.uniforms.coldSky.value=!!U.userData.thermal},(_||y)&&Tt.material.uniforms.stormDir.value.set(_?34:-41,_?19:26,-102),Tt.frustumCulled=!1,Tt.renderOrder=-10,lt.add(Tt);let V=w?kg("road",Y):st,K=Qt(x?Bg:m?Og:p?zg:Ng);K.wrapS=K.wrapT=Bn,K.anisotropy=h?Math.min(16,t.capabilities.getMaxAnisotropy()):f?8:4;let bt=f?_t(x?lg:m?cg:p?hg:ag):null;bt&&(bt.colorSpace=vi,bt.wrapS=bt.wrapT=Bn,bt.anisotropy=K.anisotropy);let It=x?".224,.197,.143":m?".153,.109,.064":p?".490,.475,.469":".112,.110,.098",A=new Le({map:V,color:tt,roughness:w?.45:.93,normalMap:bt,bumpMap:f?null:V,bumpScale:w?.055:.12}),b=new We(T+100,T+100),q=null;q&&!u&&(q.getRenderTarget().texture.type=ni);let k=q||new De(b,A),B=q?.material,X={value:1},z={value:0};if(q){let C=q.onBeforeRender;q.material=A,q.onBeforeRender=function(O,U,P){if(X.value=P.userData.thermal?0:1,!X.value)return;let N=P.visible;P.visible=!1;try{C.call(this,O,U,P)}finally{P.visible=N}}}k.name="terrain-surface",k.rotation.x=-Ce/2,k.receiveShadow=!0,k.renderOrder=-5,lt.add(k),A.onBeforeCompile=C=>{C.uniforms.weatherPulse=ot,C.uniforms.rainTime=z,C.uniforms.reflectionWeight=X,C.uniforms.detailMap={value:st},C.uniforms.grainMap={value:K},q&&Object.assign(C.uniforms,B.uniforms),C.vertexShader=`varying vec3 street;
      ${q?"uniform mat4 textureMatrix; varying vec4 projected;":""}
      `+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        street=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      #else
        street=(modelMatrix*vec4(position,1.)).xyz;
      #endif
      ${q?"projected=textureMatrix*vec4(position,1.);":""}`),C.fragmentShader=`varying vec3 street;
      uniform sampler2D detailMap,grainMap;
      uniform float reflectionWeight,rainTime,weatherPulse;
      ${q?"uniform sampler2D tDiffuse; varying vec4 projected;":""}
      `+C.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=street.xz;
      vec2 st=p/${(o*3).toFixed(1)}+.5;
      float patchValue=texture2D(detailMap,p*.045).r*.72+texture2D(detailMap,p*.14).r*.28;
      float fine=texture2D(detailMap,p*.32).r;
      diffuseColor.rgb*=texture2D(map,st).rgb*(.42+.87*patchValue+.3*fine);
      vec2 offset=.23*vec2(sin(p.y*.63),cos(p.x*.51));
      vec2 nearUV=(p+offset)/${m?"4.2":w?"5.6":"6.8"};
      vec3 nearGrain=texture2D(grainMap,nearUV).rgb;
      vec3 farGrain=texture2D(grainMap,mat2(.8,.6,-.6,.8)*(p-offset)/13.7).rgb;
      float farWeight=.13+.49*smoothstep(9.,47.,distance(cameraPosition,street))+.22*patchValue;
      vec3 relief=mix(nearGrain,farGrain,farWeight)/vec3(${It});
      diffuseColor.rgb*=clamp(1.+(relief-1.)*${p?"1.28":w?".72":".84"},.31,2.15);
      float pits=dot(nearGrain,vec3(.26,.57,.17));
      float wetness=smoothstep(.53,.71,patchValue+.1*(fine-.6)-.16*(pits-.11));
      float ripple=0.;
      vec2 spray=vec2(0.);
      ${v&&f?`
        vec2 dropCell=p*1.78;
        vec2 dropId=floor(dropCell);
        vec3 hash=fract(vec3(dropId.xyx)*vec3(.1031,.1030,.0973));
        hash+=dot(hash,hash.yzx+33.33);
        vec2 shift=fract((hash.xx+hash.yz)*hash.zy);
        float age=fract(rainTime*1.45+shift.x*7.21);
        vec2 fromDrop=fract(dropCell)-(.25+shift*.5);
        float wave=length(fromDrop)-age*.27;
        ripple=sin(wave*105.)*(1.-smoothstep(.012,.091,abs(wave)))*(1.-age);
        ripple*=wetness*(1.-smoothstep(7.,26.,distance(cameraPosition,street)));
        spray=fromDrop*ripple*.09;
      `:""}
      // Paired worn tracks with transverse impressions, broken up by the surface grain.
      float lane=abs(mod(p.x+.45*sin(p.y*.16)+4.5,9.)-4.5);
      float tread=1.-smoothstep(.21,.39,abs(lane-1.48));
      float groove=smoothstep(.32,.61,fract((p.y+lane*.22)*4.6));
      diffuseColor.rgb*=1.-tread*(.13+.24*groove)*smoothstep(.24,.78,patchValue);
      ${_?`
        // Worn centre dashes and paired edge lines on the main approach and cross streets.
        vec2 streetDist=abs(mod(p+18.,36.)-18.);
        float wear=smoothstep(.32,.69,.5*fine+.36*patchValue+1.22*pits);
        float dash=1.-smoothstep(2.3,2.38,abs(mod(p.y+4.,8.)-4.));
        float width=.089+.067*(fine-.5);
        float marking=(1.-smoothstep(width,width+.033,streetDist.x))*dash;
        float curb=1.-smoothstep(.065,.098,abs(streetDist.x-5.71));
        float stopLine=(1.-smoothstep(.14,.19,abs(streetDist.y-5.14)))*(1.-step(5.69,streetDist.x));
        float paintMask=max(marking,max(curb,stopLine))*wear;
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.59,.54,.42),vec3(.68,.41,.12),marking),paintMask*.72);
        wetness*=1.-.74*paintMask;
      `:""}
      ${w?"":`
        // A second, curving pair of old tread marks crosses the more regular service lanes.
        float bend=2.8*sin(p.y*.108+.48)+.83*sin(p.y*.22);
        float rut=abs(abs(p.x-bend)-1.59);
        float pressed=1.-smoothstep(.22,.53,rut+(patchValue-.5)*.24);
        float barPhase=fract((p.y+.19*abs(p.x-bend))*3.67);
        float tooth=smoothstep(.08,.18,barPhase)*(1.-smoothstep(.55,.69,barPhase));
        float imprint=pressed*(.55+.45*tooth)*smoothstep(.21,.53,patchValue);
        diffuseColor.rgb*=mix(vec3(1.),${p?"vec3(.47,.61,.77)":x?"vec3(.61,.50,.39)":"vec3(.47,.35,.26)"},imprint);
        diffuseColor.rgb+=vec3(.053)*(1.-smoothstep(.01,.13,abs(rut-.49)))*pressed;
      `}
      ${x?"diffuseColor.rgb*=.94+.08*sin(10.*p.x+5.*sin(p.y*.8+patchValue));":""}
      ${m?`float moss=texture2D(detailMap,p*.019+offset*.06).r;
        diffuseColor.rgb*=mix(vec3(.28,.52,.24),vec3(1.18,.87,.68),smoothstep(.34,.66,patchValue*.7+moss*.3));
        diffuseColor.rgb*=mix(.65,1.12,smoothstep(.3,.67,moss));`:""}
      `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      ${w?"roughnessFactor=mix(.73,.21,wetness);":""}
      `).replace("#include <normal_fragment_maps>",`
      ${f?`
        vec3 detailN=texture2D(normalMap,nearUV).xyz*2.-1.;
        float reliefWeight=${w?".74*(1.-.95*wetness)":x?".34":p?".35":".56"}*
          (1.-smoothstep(7.,36.,distance(cameraPosition,street)));
        detailN.xy=clamp(detailN.xy,vec2(-.69),vec2(.69))*reliefWeight;
        normal=normalize(tbn*vec3(detailN.xy,max(.64,detailN.z)));
      `:"#include <normal_fragment_maps>"}
      ${w?`
        vec3 roughNormal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
        vec2 slope=vec2(dFdx(pits),dFdy(pits))*(1.-.86*wetness);
        normal=normalize(normal+vec3(slope*${f?".34":"1.65"},0.)+.12*ripple*roughNormal);
      `:""}
      `).replace("#include <opaque_fragment>",`
      ${w?`
      float puddle=wetness;
      vec3 v=normalize(cameraPosition-street);
      float fresnel=pow(1.-abs(v.y),3.);
      ${q?`
      vec3 reflected=texture2D(tDiffuse,projected.xy/projected.w+
        spray+vec2(fine-.6,patchValue-.6)*mix(.046,.008,puddle)).rgb;
      outgoingLight+=vec3(max(0.,ripple)*.16);
      outgoingLight=mix(outgoingLight,reflected,reflectionWeight*((.035+.135*fresnel)+puddle*(.12+.33*fresnel)));`:`
      // Reuse shadowed direct diffuse rather than sampling the shadow map a second time.
      vec3 luma=vec3(.24,.65,.11);
      float exposureToSky=smoothstep(.012,.31,dot(reflectedLight.directDiffuse,luma)/max(.002,dot(diffuseColor.rgb,luma)));
      float gloss=1.-roughnessFactor;
      vec3 reflected=${g?"vec3(.012,.022,.037)":y?"vec3(.018,.032,.064)+vec3(.24,.035,.004)*pow(abs(sin(6.*atan(v.x,v.z))),18.)":M?"vec3(.015,.028,.05)":_?"vec3(.078,.092,.108)":"vec3(.048,.072,.092)+vec3(.205,.084,.024)*pow(max(dot(normalize(v.xz),normalize(vec2(.45,1.))),0.),38.)*exposureToSky"};
      reflected*=mix(.37,1.,exposureToSky);
      outgoingLight=mix(outgoingLight,reflected,(.06+.41*fresnel)*gloss*(.37+.63*puddle));`}`:""}
      ${g?`
      vec2 delta=mod(p+vec2(6.,6.75),vec2(18.,13.5))-vec2(9.,6.75);
      float pool=exp(-dot(delta,delta)*.033);
      vec3 lightTint=mix(vec3(1.,.43,.13),vec3(.16,.52,1.),step(.5,fract((p.x+6.)/36.)));
      float redRow=step(.44,fract((p.y+6.75)/40.5));
      lightTint=mix(lightTint,vec3(1.,.052,.016),max(${M?"redRow":"0."},weatherPulse));
      outgoingLight*=.51+.46*pool;
      float strip=exp(-.09*delta.x*delta.x-.56*delta.y*delta.y);
      outgoingLight+=lightTint*((.075+.16*puddle)*pool+(.084+.14*puddle)*strip*(.51+fine));`:""}
      ${v?"outgoingLight+=weatherPulse*vec3(.032,.061,.11)*(.25+wetness);":""}
      #include <opaque_fragment>`),f&&(C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",xe.normal_fragment_begin.replace("vNormalMapUv","nearUV")))},A.customProgramCacheKey=()=>n+c,V!==st?V.repeat.setScalar((T+100)/(o*3)):st.repeat.setScalar((T+100)/(o*3));let G=new Le({roughness:.76}),dt=v||g?G.clone():null;dt&&(dt.onBeforeCompile=C=>{C.uniforms.corrosion={value:st},C.vertexShader=`varying vec3 dockPos;
`+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      dockPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),C.fragmentShader=`varying vec3 dockPos; uniform sampler2D corrosion;
`+C.fragmentShader.replace("#include <map_fragment>",`
        vec2 grainUV=vec2(dockPos.x+.73*dockPos.z,dockPos.y);
        float rust=texture2D(corrosion,grainUV*vec2(.128,.037)).r;
        diffuseColor.rgb*=mix(vec3(.38,.23,.16),vec3(1.52,1.36,1.17),rust);
        diffuseColor.rgb*=.48+.52*smoothstep(3.,32.,dockPos.y);
      `).replace("#include <fog_fragment>",`
        #include <fog_fragment>
        float mistBand=${v?"1.-smoothstep(5.,42.,dockPos.y)":"0."};
        gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.82,.74,.65),mistBand*.31*smoothstep(65.,180.,vFogDepth));
      `)});let gt=new Ue({toneMapped:!1}),Mt=new Je,Nt=new qn(.5,.5,1,10);function Qt(C){let O=_t(C);return O.colorSpace=Ve,O.anisotropy=h?Math.min(8,t.capabilities.getMaxAnisotropy()):4,O}function jt(C,O,U,P,N){let Q=C.attributes.uv;for(let rt=0;rt<Q.count;rt++)Q.setXY(rt,O+P*Q.getX(rt),U+N*Q.getY(rt));return C}let qt=g?Qt(Rg):null,le=g?new Le({map:qt,bumpMap:qt,bumpScale:.095,roughness:.71}):null,J=Qt(v||y?Eg:bg),Ft={city:0,dunes:1,forest:2,snow:3}[n],Wt=Ft===void 0?J:Qt(Sg),$t=new Le({map:Wt,bumpMap:Wt,bumpScale:.08,roughness:.83}),zt=new Le({map:J,bumpMap:J,bumpScale:.039,roughness:.41,metalness:.21});for(let C of[$t,zt])C.onBeforeCompile=O=>{O.uniforms.dirt={value:st},O.vertexShader=`varying vec3 wallPos;
`+O.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      wallPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),O.fragmentShader=`varying vec3 wallPos; uniform sampler2D dirt;
`+O.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float stain=texture2D(dirt,vec2((wallPos.x+.77*wallPos.z)*.125,wallPos.y*.027)).r;
      float foot=smoothstep(.03,1.7,wallPos.y+stain*.68-.22);
      diffuseColor.rgb*=mix(vec3(.28,.24,.19),vec3(.91,.96,1.),foot)*(.74+.47*stain);
    `)};let Ct=Mt.clone(),re=Ct.attributes.position;for(let C=0;C<re.count;C++)re.getY(C)>0&&re.setY(C,.08-.84*re.getZ(C));Ct.computeVertexNormals();let Zt=[0,1,2,3].map(C=>jt(Mt.clone(),C%2*.5+.006,C<2?.506:.006,.488,.488)),pe=Ft===void 0||_?null:[0,.54].map(C=>jt(Mt.clone(),Ft%2*.5+.006+C*.488,Ft<2?.506:.006,.46*.488,.488)),_e=_?Qt(Mg):null,Ze=_?new Le({map:_e,bumpMap:_e,bumpScale:.068,roughness:.85}):null;_&&(Ze.onBeforeCompile=$t.onBeforeCompile);let yn=_?[[0,6],[2,1],[6,2],[4,6],[6,0],[8,6],[1,5],[5,6],[1,3],[3,6],[4,5],[5,1],[6,7],[7,3],[8,1],[3,5],[1,6],[7,5]].map(([C,O])=>{let U=Mt.clone(),P=U.attributes.uv;for(let N=0;N<P.count;N++){let Q=N<8?O:C;P.setXY(N,(Q%3+.014+P.getX(N)*.972)/3,(2-Math.floor(Q/3)+.014+P.getY(N)*.972)/3)}return U}):null,di=new Ue({map:Qt(wg),alphaTest:.54,side:Rn});function mn(C){C.uniforms.wind=z,C.vertexShader=`uniform float wind;
`+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 anchor=instanceMatrix[3].xyz;
      float phase=dot(anchor.xz,vec2(.47,.21))+wind*1.57;
      float tip=position.y+.5;
      transformed.x+=tip*tip*(.022*sin(phase)+.012*sin(phase*2.17+position.x*2.));
    `)}(m||p||x)&&(di.onBeforeCompile=C=>{mn(C),C.vertexShader=`varying float crownHeight;
`+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      crownHeight=(modelMatrix*instanceMatrix*vec4(position,1.)).y;
    `),C.fragmentShader=`varying float crownHeight;
`+C.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float tips=smoothstep(1.3,12.,crownHeight);
      diffuseColor.rgb*=mix(vec3(.58,.70,.61),vec3(1.34,1.23,.93),tips);
      float lowMist=(1.-tips)*smoothstep(24.,118.,vFogDepth);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.47,.43),.31*lowMist);
    `)});let $n=[[0,423],[430,852],[869,1256],[1265,1774]].map(([C,O])=>jt(new We(1,1,1,f?4:2),C/1774,0,(O-C)/1774,1)),In=new We().rotateX(-Ce/2),Qe=new We,ss=$r(128,(C,O)=>{let U=C.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"white"),U.addColorStop(.28,"#ffffff96"),U.addColorStop(1,"#ffffff00"),C.fillStyle=U,C.fillRect(0,0,O,O)}),pi=new Ue({map:ss,transparent:!0,opacity:.74,depthWrite:!1,color:987153}),Rs=$r(128,(C,O)=>{let U=C.createRadialGradient(64,64,0,64,64,64);for(let[P,N]of[[0,1],[.1,.64],[.25,.21],[.5,.053],[.76,.012],[1,0]])U.addColorStop(P,`rgba(255,255,255,${N})`);C.fillStyle=U,C.fillRect(0,0,O,O)}),Pn=new Ue({map:Rs,transparent:!0,opacity:g?.085:.105,depthWrite:!1,side:Rn,blending:ui,fog:!1}),rs=new Fr(.5,2),ir=rs.attributes.position;for(let C=0;C<ir.count;C++){let O=ir.getX(C),U=ir.getY(C),P=ir.getZ(C),N=.96+.12*Math.sin(11*O+8*P)*Math.cos(U*15)+.08*Math.sin(O*18+P*4+U*7);ir.setXYZ(C,O*N,(U+.1*Math.sin(O*6+P*2))*N,P*N)}rs.computeVertexNormals();let yi=new We(1,1,f?12:8,f?8:5).rotateX(-Ce/2),Jr=yi.attributes.position;for(let C=0;C<Jr.count;C++){let O=2*Jr.getX(C),U=2*Jr.getZ(C),P=(1-O*O)*(1-U*U)*(.5+.19*O+.055*Math.sin(5*U+3*O));Jr.setY(C,P-.025)}yi.computeVertexNormals();let zi=x||p?A:null,os=new Ir(.5,0),Ku=new qn(.5,.5,1,4,1,!0),R=new Le({map:st,bumpMap:st,bumpScale:.27,roughness:1}),at=new Map,wt=new Map,ct=new we,ht=new L(0,1,0),Ht=null,se=!1;function Pt(C,O,U,P,N,Q,rt,pt,Lt,St=0){O===Pn&&C===Qe&&(rt*=.74,pt*=.58),C===yi&&N<.1&&(U=16777215),C===rs&&rt<1&&(C=os),C===Nt&&rt<.16&&(C=Ku),se&&dt&&O===G&&(O=dt);let Rt=C.id+"_"+O.id+"_"+se;at.has(Rt)||at.set(Rt,{geo:C,mat:O,distant:se,entries:[]});let ut=at.get(Rt);ct.position.set(P,N,Q),ct.scale.set(rt,pt,Lt),typeof St=="number"?ct.rotation.set(0,St,0):ct.quaternion.setFromUnitVectors(ht,St),ct.updateMatrix(),Ht&&Ht.push([ut,ut.entries.length]),ut.entries.push([ct.matrix.clone(),U])}let Dt=(C,O,U,P,N,Q,rt,pt=G,Lt=0)=>Pt(pt===zt?Zt[3]:Mt,pt,rt,C,O,U,P,N,Q,Lt);function ne(C,O,U,P,N,Q,rt,pt,Lt=G,St=Nt){let Rt=new L(P-C,N-O,Q-U),ut=Rt.length();Pt(St,Lt,pt,(P+C)/2,(N+O)/2,(Q+U)/2,rt,ut,rt,Rt.normalize())}let Jt=3687242,he=8947586,Me=16760153;function Fe(C,O,U){Pt(In,pi,16777215,C,.019,O,U*2.5,U*1.5,1);for(let P=0;P<(f?12:6);P++){let N=Y()*Ce*2,Q=Y()*U*.67,rt=(.08+Y()*.31)*(1-Q/U);Dt(C+Q*Math.cos(N),rt*.16,O+Q*Math.sin(N),rt,rt*.44,rt*.66,x?10910799:p?9016474:Y()<.5?6246469:4801600,G,N)}}let ke=l^757281;function j(){return ke=Math.imul(ke,1664525)+1013904223>>>0,ke/4294967296}let Te=m||p||x?new Ys({side:Rn,alphaTest:.39,map:Qt(Ug)}):null;Te&&(Te.onBeforeCompile=C=>{mn(C),m&&(C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
      // Soft transmitted skylight lifts the backs of the dark fern leaves without whitening stems.
      float tipLight=smoothstep(.515,.96,vMapUv.y);
      vec3 transmitted=sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(.23,.31,.15);
      outgoingLight+=transmitted*(.35+.78*tipLight);
      #include <opaque_fragment>
    `))});let ue=Te?[0,1,2,3].map(C=>jt(new We(1,1,2,f?3:1),.006+C%2*.5,C<2?.514:.016,.488,.473)):null;function ze(C,O,U,P){let N=j()*Ce,Q=U*(1.41+j()*.71),rt=P===3?13096928:m?j()<.54?13883052:15789256:j()<.54?10855298:14012328;Pt(In,pi,16777215,C,.026,O,Q*1.27,Q*.81,1,N),Pt(ue[P],Te,rt,C,.438*U,O,Q,U,1,N),(f||U>.49)&&Pt(ue[P],Te,rt,C,.418*U,O,Q*.86,U*.95,1,N+1.38)}function Re(C,O,U,P){let N=P?4.6:1.3+j()*5.4,Q=m?Math.ceil((f?3:1.5)+j()*(f?9:4)):f?3:2,rt=m?j()<.7?0:1:p?3:2,pt=(P?.36:.2)+j()*(P?.58:.41);Pt(In,pi,16777215,C,.021,O,N*1.46,P?2.3:1.67,1,U);for(let Lt=0;Lt<Q;Lt++){let St=(j()-.5)*N,Rt=(j()-.5)*(P?1.14:2.52),ut=C+Math.cos(U)*St+Math.sin(U)*Rt,Ut=O-Math.sin(U)*St+Math.cos(U)*Rt;if(m)ze(ut,Ut,pt*(.47+j()*.76),j()<.21?1-rt:rt);else{let te=1.7+j()*2.9;Pt(yi,zi,16777215,ut,-.014,Ut,te,(P?.58:.31)+j()*.39,1+j()*1.27,U),j()<(p?.43:.65)&&ze(ut+.42,Ut-.57,.4+j()*.48,rt)}}if(j()<.49)for(let Lt=0;Lt<3;Lt++){let St=.23+j()*.47;Pt(rs,R,p?9674669:x?11043164:8354152,C+j()-.5,.016,O+j()-.5,St,St*.65,St*.8,Lt)}}function Dn(C,O,U){let P=x?3:p?j()<.49?0:2:Y()<(m?.25:.55)?1:0;(m||p)&&!se&&(U*=1.41);let N=U*(x?.69:m?.65:.52),Q=Y()*Ce,rt=p?P===0?5665911:j()<.46?10399674:7769498:Y()<.5?11978437:15592929;Pt(Nt,G,5458233,C,U*.24,O,U*.033,U*.48,U*.033);let pt=se||!f?2:3;for(let Lt=0;Lt<pt;Lt++)Pt($n[P],di,rt,C,U*.494,O,N,U,1,Q+Ce*Lt/pt);if(!se)if(Pt(In,pi,16777215,C,.021,O,N*1.4,N*1.4,1),Te){(p||x)&&Pt(yi,zi,16777215,C,-.02,O,3.4,.69,2.7,Q);for(let Lt=0;Lt<(f?6:3);Lt++){let St=.64+j()*1.73,Rt=j()*2*Ce;ze(C+St*Math.cos(Rt),O+St*Math.sin(Rt),.3+j()*.65,p?3:x?2:j()<.7?0:1)}}else for(let Lt=0;Lt<4;Lt++){let St=(Y()-.5)*4,Rt=(Y()-.5)*4;Pt($n[P],di,rt,C+St,.08,O+Rt,1,.68,1,Y()*Ce)}}let as=_?new Le({roughness:.18,metalness:.55}):null,Mn=m?new Ys({alphaTest:.36,map:$r(256,C=>{for(let O=0;O<128;O++){let U=j()*2*Ce,P=j()*107;C.save(),C.translate(128+P*Math.cos(U),128+P*Math.sin(U)),C.rotate(U+j()*4),C.fillStyle=["#655332","#b69045","#846634","#604927","#868044"][Math.floor(j()*5)],C.beginPath(),C.moveTo(-7,0),C.lineTo(0,3+j()*3),C.lineTo(8,0),C.lineTo(-1,-4),C.fill(),C.restore()}})}):null,ls=yt?new Le({map:Qt(Ig),alphaTest:.56,side:Rn,roughness:.95}):null,He=jt(new We,0,.18,1,.65),Vn=new Le({color:3167843,roughness:.19,bumpMap:st,bumpScale:.17});function Jn(C,O,U,P,N){let Q=p?14477554:m?4676169:x?11175515:4935762;if(N===0){let rt=p?1.79:1.17;Pt(Ct,G,Q,C,U+rt*.5,O,4.49,rt,4.54,P>0?0:Ce);for(let pt of[-1,1])ne(C+pt*2.19,U+.16*rt,O+P*2.4,C+pt*2.19,U+rt,O-P*2.25,.13,Jt,G,Mt);if(Dt(C,U+rt,O-P*2.22,4.51,.16,.24,Q),f)for(let pt=-2;pt<=2;pt++)ne(C+pt*.69,U+.16*rt,O+P*2.4,C+pt*.69,U+rt,O-P*2.25,.053,Q)}else if(N===1){for(let rt=0;rt<6;rt++){let pt=.08+j()*.61;Dt(C-1.85+rt*.74,U+pt*.5,O+P*2.02,.72,pt,.29,rt%2?6510157:8679259),j()<.5&&ne(C-1.81+rt*.74,U+pt,O+P*2,C-1.57+rt*.74,U+pt+.61*j(),O+P*2.12,.041,6635565)}if(f)for(let rt=0;rt<4;rt++)Dt(C+j()*3-1.5,U+.14,O+P*(1+j()),.42,.14,.61,he,G,j()*Ce)}else if(N===2){let rt=.7+j()*.67;Dt(C,U+rt*.5,O,2.8,rt,1.85,5724243),Dt(C,U+rt,O,3.06,.17,2.06,Q);for(let pt=-2;pt<=2;pt++)Dt(C+pt*.51,U+rt*.51,O+P*.94,.45,rt*.58,.075,Jt)}}function Sn(C,O,U,P,N,Q){let rt=O-P*1.97,pt=C-U*1.98,Lt=j()<.5?9208438:6708563;for(let St=0;St<5;St++){let Rt=(St-2)*.83,ut=Q*(.32+.64*j())*(1-.14*St);Pt(Zt[2],zt,Lt,C+U*Rt,N+ut*.5,rt,.839,ut,.29),Dt(pt,N+ut*.31,O+P*Rt,.34,ut*.62,.83,Lt)}for(let[St,Rt,ut]of[[pt,rt,Q],[C+U*1.87,rt,Q],[pt,O+P*1.91,Q*(.3+.48*j())]]){Dt(St,N+ut*.5,Rt,.4,ut,.42,6577750);for(let Ut of[-1,1])ne(St+Ut*.1,N+ut,Rt,St+Ut*.18,N+ut+.28+.49*j(),Rt+P*.24,.046,5387560)}Dt(C,N+Q,rt,4.35,.34,.43,Lt),ne(pt,N+Q-.28,rt,pt+.2*U,N+Q*.61,rt+P*2.11,.25,Jt,G,Mt);for(let St=0;St<6;St++){let Rt=St/6,ut=(St+1)/6;ne(C+(Rt-.5)*3.8,N+Q-.19-5*Rt*(1-Rt),rt+P*.21,C+(ut-.5)*3.8,N+Q-.19-5*ut*(1-ut),rt+P*.21,.051,2235416)}for(let St=0;St<(f?12:6);St++){let Rt=.32+j()*.84;Pt(os,R,Lt,C+j()*3.17-1.58,N+.13,O+j()*3.16-1.58,Rt,Rt*.7,Rt*.86,j()*Ce)}}function Ln(C,O,U,P,N,Q,rt){function pt(ut,Ut,te,ee,ve,Ne,Kn,an=G){Dt(C+P*ut+U*te,Ut,O+U*ut+P*te,U?Ne:ee,ve,U?ee:Ne,Kn,an)}function Lt(ut,Ut,te,ee,ve,Ne,Kn,an,pa=Nt){ne(C+P*ut+U*te,Ut,O+U*ut+P*te,C+P*ee+U*Ne,ve,O+U*ee+P*Ne,Kn,an,G,pa)}let St=Q===1?.89:.28+j()*.29,Rt=x?11900517:m?3491126:p?12767710:Jt;if(pt(0,N-.03,St*.45,4.5,.15,St+.16,Rt),pt(0,N-.13,St,4.48,.14,.09,2633265),pt(-2.13,N*.5,.04,.145,N,.19,Rt),f||Q===1)for(let ut of[-1,1])Lt(ut*1.79,N-.74,.02,ut*1.79,N-.12,St*.95,.083,Jt,Mt);if(m||p){let ut=p?6896428:4667178;pt(0,N-.28,.09,4.52,.24,.24,ut);for(let Ut of[-1.91,1.91])pt(Ut,N*.5,.098,.19,N,.21,ut),Lt(Ut,N-1.36,.14,Ut*.51,N-.31,.14,.17,ut,Mt);if(p){if(pt(0,N+.067,St*.53,4.49,.16,St+.18,15069691),f)for(let Ut=0;Ut<8;Ut++){let te=j()*4.2-2.1;Lt(te,N,St+.08,te,N-.13-j()*.33,St+.08,.036,13294562)}}else if(j()<.45)for(let Ut=0;Ut<4;Ut++)Lt(-1.96,.13+Ut*.22,.27,-.25,.13+Ut*.22,.27,.21,Ut%2?7491896:5652269);return}if(x){pt(0,N+.14,-.13,4.49,.39,.37,13871729);let ut=j()<.45;for(let Ut=-2;Ut<=2;Ut++)pt(Ut*.86,N-.61,.18,.117,.15,ut?1.28:.59,5257255);ut&&pt(0,N-.5,.41,3.79,.09,.92,j()<.5?4484727:13084020);return}if(_){let ut=2.31+j()*1.59;if(pt(0,.105,.21,ut,.21,.47,7893611),j()<.52){let Ut=j()*2.6-1.3;for(let te=0;te<(f?10:5);te++){let ee=Ut+j()*2.2-1.1,ve=.52+j()*1.52,Ne=.079+j()*.21;Pt(os,as,te%2?7440263:9942971,C+P*ee+U*ve,.034,O+U*ee+P*ve,Ne,.046,Ne*.51,j()*Ce)}for(let te=0;te<4;te++)pt(Ut+j()-.5,.086,.34+j()*.84,.36,.17,.21,te%2?9524279:6701362)}if(j()<.48){let Ut=j()*3-1.5;for(let te=0;te<(f?9:5);te++){let ee=.25+j()*.59;Pt(os,R,te%2?9402469:7102804,C+P*(Ut+j()-.5)+U*(.3+j()*.52),.11+j()*.17,O+U*(Ut+j()-.5)+P*(.3+j()*.52),ee,ee*.78,ee*.7,j()*Ce)}Lt(Ut-.37,.16,.48,Ut+.48,.42,.96,.096,5258289,Mt)}for(let Ut=rt;Ut<N-.1;Ut+=rt){if(j()<.48)continue;let te=.71+j()*1.18;pt((te-1.94)/2,Ut,.29,te+1.94,.22,.8,8748656);for(let ee of[-1.78,te-.13])Lt(ee,Ut,.64,ee,Ut+.79,.64,.068,Jt);Lt(-1.78,Ut+.79,.64,te-.13,Ut+.79,.64,.061,Jt),Lt(te-.13,Ut+.79,.64,te+.28,Ut+.43,.69,.056,Jt);for(let ee=0;ee<3;ee++)Lt(te,Ut,.19+ee*.19,te+j()*.51,Ut-j()*.28,.23+ee*.19,.046,6898989)}}if(j()<.47){Lt(1.86,.23,.14,1.86,N-.42,.14,.128,6575432),Lt(1.86,N-.42,.14,1.86,N-.12,St,.128,6575432);for(let Ut=.46;Ut<N;Ut+=1.84)pt(1.86,Ut,.14,.21,.069,.21,Jt);Lt(1.86,.23,.14,1.86,.13,.38,.128,6575432)}if(f&&j()<.31){let ut=.22+j()*.67;for(let Ut=0;Ut<6;Ut++){let te=Ut/6,ee=(Ut+1)/6;Lt((te-.5)*4.18,N-.22-4*ut*te*(1-te),.17,(ee-.5)*4.18,N-.22-4*ut*ee*(1-ee),.17,.039,2301725)}}if((v||y)&&Q===0){if(pt(0,N*.24,.09,4.4,.12,.22,7299411),f)for(let ut of[-1.25,-.08,1.12])pt(ut,N*.55,.036,.045,N*.6,.08,Jt);if(j()<.32){let ut=j()*2.6-1.3;pt(ut,N*.65,.04,.35,.27,.033,16759153,gt),Pt(Qe,Pn,Me,C+P*ut+.1*U,N*.65,O+U*ut+.1*P,3.4,2,1,U?Ce/2:0)}}if(Q===1){for(let ut of[-1,1])pt(ut*1.96,.39,.45,.18,.78,.18,11237165);pt(0,.086,.24,3.88,.17,.52,5721666)}else if(j()<.23){let ut=N-.55;pt(-1.42,ut,.14,.82,.28,.27,Jt),pt(-1.42,ut-.06,.29,.62,.12,.05,y?16740374:16766081,gt),Pt(Qe,Pn,Me,C-1.42*P+.34*U,ut,O-1.42*U+.34*P,3,1.9,1,U?Ce/2:0)}if(ls&&Q!==1&&j()<.52){let ut=1.71+j()*2.36;Pt(He,ls,14801615,C+U*.26,ut*.086,O+P*.26,ut,ut*.222,1,U?Ce/2:0);for(let Ut=0;Ut<5;Ut++){let te=(j()-.5)*ut;Pt(os,R,8745574,C+te*P+U*.53,.08,O+te*U+P*.53,.49,.37,.56,j()*Ce)}}if(w&&j()<.45){let ut=f?6:3;for(let Ut=0;Ut<ut;Ut++){let te=j()*1.8-1.72,ee=.21+j()*.48;Pt(rs,R,j()<.5?8938836:7498082,C+te*P+U*.37,.04,O+te*U+P*.37,ee,ee*.57,ee*.76,j()*Ce)}}}function ua(C,O,U,P){let N=o/2,rt=x?16768941:m?13488303:p?14741247:[16774381,13221041,16307381,14014166][Math.floor(Y()*4)],pt=x||p||m||Y()<(g?.72:v?.51:.22)?2:0,Lt=_?1+Math.floor(Y()*3):y&&Y()<.36?2:1,St=4.8+Y()*(w?1.45:.78),Rt=g?3:_?1:p||m?j()<.78?0:3:x?j()<.65?1:3:Math.floor(j()*4);for(let ut=0;ut<4;ut++){Ht=[],wt.set((C*i.length+O)*4+ut,Ht);let Ut=ut%2?1:-1,te=ut<2?-1:1,ee=U+Ut*N/2,ve=P+te*N/2,Ne=_&&Lt>1&&j()<.36,Kn=Lt>1&&(Y()<.21||Ne)?Lt-1:Lt,an=St*Kn;r&&(r[(C*i.length+O)*4+ut]=an);let pa=pe||_?2:Y()<.29?1:pt;for(let Se=0;Se<Kn;Se++){let ln=(Se+.5)*St;if(_){let sn=Se===0&&j()<.052,wn=Se===0?Math.floor(j()*8):8+Math.floor(j()*10);Pt(sn?Zt[0]:yn[wn],sn?$t:Ze,rt,ee,ln,ve,N-.013,St,N-.013)}else{let sn=pe?j()<.53?pe[j()<.5?0:1]:Zt[Ft]:Zt[Se===0?pa:pt];Pt(sn,$t,rt,ee,ln,ve,N-.013,St,N-.013)}Dt(ee,ln+St*.5,ve,N+.045,.16,N+.045,p?14542055:4802115)}if(Dt(ee,.09,ve,N,.18,N,5525062),Ne?Sn(ee,ve,Ut,te,an,St):Jn(ee,ve,an,te,Rt),p&&Rt!==0&&Pt(yi,zi,15398143,ee,an+.04,ve,4.4,.61+j()*.47,4.18),Y()<.32&&Rt===1)for(let Se=-1;Se<2;Se++)ne(ee+Se*.31,an,ve,ee+Se*.31+.18,an+.29+Y()*.83,ve+.18,.051,Jt);if(x&&Y()<.56)for(let Se=-1;Se<2;Se++)Dt(ee+Se*1.28,an-.25,ve,.22,.3,N+.87,6374446);g&&Y()<.48&&Dt(ee,(an+24)*.5,ve,.39,24-an,.39,Jt);for(let Se=0;Se<2;Se++){let ln=Se?Ut:0,sn=Se?0:te;if(i[C+sn]?.[O+ln]==="B")continue;let wn=ee+ln*(N*.5+.022),Hn=ve+sn*(N*.5+.022);if(Ln(wn,Hn,ln,sn,an,pa,St),Pt(In,pi,16777215,wn,.026,Hn,Se?4.7:8,Se?8:4.7,1),Pt(In,pi,16777215,wn,.034,Hn,Se?1.21:7.4,Se?7.4:1.21,1),Te&&i[C+sn]?.[O+ln]!=="W"&&Re(wn+ln*.46,Hn+sn*.46,Se?Ce/2:0,!0),Y()<.38&&Fe(wn+ln*.55+sn,Hn+sn*.55+ln,1.3+Y()*1.4),y&&Y()<.36){let Is=1.38+j()*.72;Dt(wn,Is,Hn,Se?.52:2.57,1.52,Se?2.57:.52,3352608);for(let Vi=-3;Vi<=3;Vi++){let Ps=Vi*.303;Dt(wn+ln*.27+sn*Ps,Is,Hn+sn*.27+ln*Ps,Se?.048:.224,1.08,Se?.224:.048,Math.abs(Vi)===3?11350542:j()<.54?16738328:16757821,gt)}for(let Vi of[-1,1])Dt(wn+ln*.315,Is+Vi*.23,Hn+sn*.315,Se?.13:2.43,.087,Se?2.43:.13,3679774);Pt(Qe,Pn,16735501,wn+ln*.4,Is,Hn+sn*.4,8.9,6.8,1,Se?Ce/2:0),Pt(In,Pn,16737808,wn+ln*.89,.039,Hn+sn*.89,8,8,1)}let T1=Y();if(pa===1)Dt(wn,St*.94,Hn,Se?.18:.43,.11,Se?.43:.18,Me,gt),Pt(Qe,Pn,Me,wn+ln*.13,St*.94,Hn+sn*.13,2.9,1.7,1,Se?Ce/2:0);else if(T1<(_?.045:.27)&&w){let Is=wn+sn*1.65,Vi=Hn+ln*1.65;ne(Is,.17,Vi,Is,an,Vi,.155,5657164);for(let Ps of[.65,2.63,4.72])Pt(Nt,G,9275264,Is,Ps,Vi,.23,.096,.23);Dt(wn,1.6,Hn,Se?.25:.81,1.04,Se?.81:.25,7634814);for(let Ps=0;Ps<4;Ps++)Dt(wn+ln*.129,1.72+Ps*.064,Hn+sn*.129,Se?.028:.51,.031,Se?.51:.028,Jt)}}if(Y()<.28&&Rt>2&&w){Dt(ee,an+.3,ve,1.7,.5,1.24,8226180);for(let Se=-2;Se<3;Se++)Dt(ee+Se*.28,an+.56,ve,.17,.04,1,Jt)}Ht=null}}let ki=i.some(C=>C.includes("S"))?Qt(vg):null,ju=new Le({map:ki,bumpMap:ki,bumpScale:.103,roughness:m||x?.92:.64,metalness:m||x?.035:.16});ju.onBeforeCompile=$t.onBeforeCompile;let Ep=Mt.clone(),Pc=Ep.attributes.uv,m1={city:0,dunes:1,snow:2,forest:3,foundry:4,port:5,tunnel:6}[n];for(let C=0;C<Pc.count;C++){let O=C<8&&_?8:C<8&&v?7:m1;Pc.setXY(C,(O%3+.009+.982*Pc.getX(C))/3,(2-Math.floor(O/3)+.009+.982*Pc.getY(C))/3)}let Qu=x||_?new bs(.5,8,5):null;function g1(C,O){let U=m?4928806:x?8807743:p?5663609:Jt;for(let[P,N]of[[0,-1],[0,1],[-1,0],[1,0]]){let pt=function(St,Rt,ut,Ut,te,ee,ve,Ne=G,Kn=Mt){Pt(Kn,Ne,ve,C+N*St+P*ut,Rt,O+P*St+N*ut,P?ee:Ut,te,P?Ut:ee)},Lt=function(St,Rt,ut,Ut,te,ee,ve,Ne,Kn=Mt){ne(C+N*St+P*ut,Rt,O+P*St+N*ut,C+N*Ut+P*ee,te,O+P*Ut+N*ee,ve,Ne,G,Kn)},Q=Math.round((O+E)/o-.5)+N,rt=Math.round((C+E)/o-.5)+P;if(i[Q]?.[rt]!=="S"){for(let St of[-1,1]){let Rt=St*3.49,ut=x?1.76:p?2.73:2.42;pt(Rt,ut,4.364,1.04,.48,.069,2500383);for(let Ut of[-.31,0,.31])Lt(Rt+Ut-.12,ut-.19,4.422,Rt+Ut+.12,ut+.19,4.422,.106,14985785)}if(_){for(let St of[-1,1])pt(St*3.96,1.54,4.32,.43,3.08,.34,10195585,zt,Zt[2]),Lt(St*3.96,3,4.37,St*3.82,3.78,4.38,.073,7423284);for(let St=-3;St<=3;St++){let Rt=.28+j()*.41;pt(St*1.08,4.78+Rt*.5,3.79,1.04,Rt,1.17,12039336,zt,Zt[2]),St!==0&&St!==1&&pt(St*1.08,4.86+Rt,3.96,1.17,.53,.93,9271646,G,Qu)}for(let St=0;St<(f?16:7);St++){let Rt=.3+j()*.67;pt((j()-.5)*8,.08+j()*.11,4.56+j()*.37,Rt,Rt*.76,Rt*.86,St%2?8417116:7695977,R,os)}}else if(m){for(let St=0;St<3;St++)Lt(-3.91,.29+St*.26,4.36,3.91,.29+St*.26,4.36,.257,St%2?7293231:5584927,Nt);for(let St of[-3.94,3.94])Lt(St,.15,4.31,St,5.26,4.31,.36,U,Nt);Lt(-4.03,4.66,4.28,4.03,4.66,4.28,.39,4798502,Nt);for(let St=0;St<(f?7:4);St++){let Rt=(j()-.5)*7.62,ut=.68+j()*.96;Pt(ue[0],Te,8885098,C+P*4.4+N*Rt,4.59+ut*.23,O+N*4.4+P*Rt,2.14,ut,1,P?Ce*.5:0),ze(C+P*4.61+N*Rt,O+N*4.61+P*Rt,.37+j()*.58,0)}}else if(x){for(let St=-3;St<=3;St++)pt(St*1.057,4.99,3.93,1.26,.51,.82,St%2?11502424:13346428,G,Qu),(St<0||St>1)&&pt(St*1.06+.25,5.29,3.87,1.18,.46,.85,12359015,G,Qu);for(let St of[-1,1])pt(St*2.04,2.42,4.372,.065,4.74,.081,8018489)}else if(p){pt(0,4.74,4.19,8.74,.35,.58,15398395);for(let St of[-1,1])Lt(St*3.93,.22,4.36,St*2.56,4.54,4.36,.238,5729146),pt(St*3.84,.92,4.31,.64,1.76,.36,10598081);if(f)for(let St=0;St<12;St++){let Rt=(j()-.5)*8.29;Lt(Rt,4.73,4.46,Rt,4.45-j()*.84,4.46,.047+j()*.052,14018804,Nt)}}else if(y){for(let St of[-1,1]){Lt(St*3.9,.17,4.28,St*3.9,4.81,4.28,.35,6830633,Nt);for(let Rt of[.68,2.66,4.29])pt(St*3.9,Rt,4.28,.54,.19,.42,5000528);pt(St*2.69,4.05,4.4,.32,.16,.1,16738345,gt)}pt(0,4.56,4.29,7.58,.39,.38,4206375)}else{pt(0,4.59,4.35,8.58,.26,.25,Jt);for(let St of[-1,1])pt(St*3.95,2.37,4.34,.26,4.53,.29,5002066)}(p||x)&&Re(C+P*4.58,O+N*4.58,P?Ce/2:0,!0)}}p&&Pt(yi,zi,14937588,C,4.92,O,8.97,1.38,8.95)}function x1(C,O){if(Pt(Ep,ju,m?14805966:x?16769982:15658993,C,2.45,O,o-.34,4.82,o-.34),g1(C,O),Pt(In,pi,16777215,C,.018,O,17,17,1),g)for(let U of[-1,1])Pt(Zt[2],le,15065044,C,.62,O+U*4.51,8.94,1.25,.16),Pt(Zt[2],le,15065044,C+U*4.51,.62,O,.16,1.25,8.94),Pt(Zt[0],le,11183260,C,5.93,O+U*3.72,8.72,1.65,1.48);if(g||y)for(let U of[-1,1]){let P=C+U*3.1;if(ne(P,4.95,O-4.3,P,4.95,O+4.3,.56,7554348),g){Pt(Zt[1],le,13091774,P,12.85,O,1.57,16,1.61);for(let N of[-1,1])Dt(P+N*.72,12.85,O,.16,16,1.68,Jt);for(let N of[7,12,17,20.7])Dt(P,N,O,1.85,.39,1.87,5460052);for(let N of[-1,1])ne(P,17,O,P+N*3.7,21,O,.49,5656650,G,Mt)}for(let N=-3;N<=3;N+=3)ne(P,4.95,O+N-.08,P,4.95,O+N+.08,.73,6382692)}Dt(C,.112,O,o,.224,o,m?5458228:x?9334349:5462362),Dt(C,4.83,O,o,.2,o,p?14806259:Jt);for(let U of[-1,1])for(let P of[-1,1])Dt(C+U*(o/2-.2),2.52,O+P*(o/2-.2),.4,4.84,.4,Jt),Dt(C+U*(o/2-.2),4.56,O+P*(o/2-.2),.42,.12,.42,Me,gt)}function _1(C,O){Dt(C,1.65,O,8.8,3.3,8.8,10200480,zt),Dt(C,3.55,O,9,.55,9,Jt),Dt(C,4.59,O,7.78,1.55,7.78,1522247);for(let U of[-1,1]){for(let P=-3;P<=3;P++)Dt(C+P,4.6,O+U*3.9,.09,1.55,.15,9215134),Dt(C+U*3.9,4.6,O+P,.15,1.55,.09,9215134);Dt(C,5.28,O+U*3.96,7.9,.12,.12,6811647,gt),Dt(C+U*3.96,5.28,O,.12,.12,7.9,6811647,gt)}Dt(C,5.65,O,8.84,.6,8.84,8621713);for(let U=0;U<3;U++){let P=U*Ce*2/3;ne(C+Math.sin(P)*1.3,5.9,O+Math.cos(P)*1.3,C,13,O,.15,Jt)}ne(C,6,O,C,15,O,.22,15327436),ne(C-2,11,O,C+2,11,O,.23,Jt),Dt(C,15,O,.28,.44,.28,16732718,gt),Pt(Nt,G,10266793,C+2,6.9,O+2,2.4,.32,2.4,new L(.25,.73,.63).normalize())}for(let C=0;C<i.length;C++)for(let O=0;O<i[C].length;O++){let U=(O+.5)*o-E,P=(C+.5)*o-E,N=i[C][O];if(Te&&(N==="."||N==="F")){if(m&&j()<(N==="F"?.96:.49)){let rt=1.96+j()*3.38;Pt(In,Mn,16777215,U+j()*7-3.5,.019,P+j()*7-3.5,rt,rt*.83,1,j()*Ce)}if((p||x)&&j()<.36){let rt=j()<.5?-1:1,pt=U+rt*(2.9+j()*1.44),Lt=P+j()*6-3;Pt(yi,zi,16777215,pt,-.026,Lt,4.41+j()*3.14,.45+j()*.57,2.18+j()*1.91,x?.2+j()*.42:1.02+j()*.87)}let Q=.5+.25*Math.sin(U*.116+P*.083)+.25*Math.cos(P*.146-U*.21);if(j()<(m?.27+Q*.67:.11+Q*.51)){let rt=U+j()*8-4,pt=P+j()*8-4,Lt=x?.16+j()*.64:j()*Ce;Re(rt,pt,Lt,!1),m&&Q>.56&&f&&Re(rt+j()*4-2,pt+j()*4-2,Lt+.78,!1)}if(m&&f)for(let rt=0;rt<Q*6;rt++)ze(U+j()*8-4,P+j()*8-4,.11+j()*.18,j()<.56?1:0)}if(N==="."&&Y()<(w?.09:.36)){let Q=U+(Y()-.5)*8,rt=P+(Y()-.5)*8;Fe(Q,rt,1+Y())}if(N==="B"&&ua(C,O,U,P),N==="S"&&x1(U,P),N==="H"&&_1(U,P),N==="W"){Dt(U,.016,P,o,.024,o,16777215,Vn);for(let[Q,rt]of[[0,1],[0,-1],[-1,0],[1,0]])if(i[C+Q]?.[O+rt]!=="W"){Dt(U+rt*(o/2-.1),.15,P+Q*(o/2-.1),Q?o:.2,.34,rt?o:.2,he);for(let pt of[-3,0,3])Pt(Nt,G,11959094,U+rt*(o/2-.45)+Q*pt,.42,P+Q*(o/2-.45)+rt*pt,.29,.84,.29)}}if(N==="F")for(let Q=0;Q<3;Q++)Dn(U+(Y()-.5)*6,P+(Y()-.5)*6,5+Y()*5)}let Ap=[];if(_)for(let C of[-1,1]){let O=1/0,U;for(let Q=1;Q<i.length;Q++)for(let rt=0;rt<i.length;rt++){if(i[Q][rt]!=="."||i[Q-1][rt]!=="B")continue;let pt=(rt+.5)*o-E,Lt=Q*o-E+.91;if(pt*C<8)continue;let St=Math.hypot(pt-C*16,Lt-(C>0?16:29));St<O&&(O=St,U={x:pt-C*2.51,z:Lt})}if(!U)continue;let{x:P,z:N}=U;Ap.push(U),Pt(In,pi,16777215,P,.025,N,3.47,2.47,1);for(let Q=0;Q<16;Q++){let rt=Q*2.39,pt=.17+j()*.84,Lt=.19+j()*.49;Pt(os,R,Q%3?3353382:5719096,P+pt*Math.cos(rt),.09+(1-pt)*.17,N+.53*pt*Math.sin(rt),Lt,Lt*.72,Lt*.73,rt)}for(let Q=0;Q<9;Q++)Dt(P+j()*1.11-.56,.31+j()*.12,N+j()*.66-.33,.09+j()*.19,.045,.063,Q%3?11679503:16746788,gt,j()*Ce);ne(P-.95,.08,N-.06,P+.59,.55,N+.11,.093,2564638,G,Mt)}let Dc=_g({root:lt,theme:n,grid:i,cell:o,high:f,region:jt,plateMap:Qt(yg),standard:G,lamp:gt,glow:Pn,cube:Mt,pole:Nt,upright:Qe});if(v||_||y){let C,O=1/0;for(let U=0;U<i.length;U++)for(let P=0;P<i.length;P++)if(i[U][P]==="S"){let N=(P+.5)*o-E,Q=(U+.5)*o-E,rt=Math.hypot(N-(_?-22:22),Q+9);rt<O&&(O=rt,C={x:N,z:Q})}if(C){let{x:U,z:P}=C,N=(E+5)*(U<0?-1:1),Q=P-22,rt=_?23:16;for(let[pt,Lt,St]of[[U,P,4.69],[N,Q,0]]){ne(pt,St,Lt,pt,rt,Lt,.31,4866368),Dt(pt,rt-.28,Lt,.27,.26,4.1,Jt);for(let Rt=-1;Rt<=1;Rt++)Pt(Nt,G,10062457,pt,rt+.04,Lt+Rt*1.55,.23,.52,.23)}for(let pt=-1;pt<=1;pt++)for(let Lt=0;Lt<16;Lt++){let St=Lt/16,Rt=(Lt+1)/16,ut=12+pt*2.8;ne(U+(N-U)*St,rt-ut*St*(1-St),P-22*St+pt*1.55,U+(N-U)*Rt,rt-ut*Rt*(1-Rt),P-22*Rt+pt*1.55,.081,2368293)}}}se=!0;function tf(C,O,U){let P=y?16737064:16766868;for(let N of[-1,1]){ne(C+N*.94,0,O,C+N*.48,U,O,.17,Jt);for(let Q=1;Q<U-2;Q+=3)ne(C-N*(.94-Q*.46/U),Q,O,C+N*(.94-(Q+3)*.46/U),Q+3,O,.086,Jt)}Dt(C,U,O,4,.22,2.4,Jt);for(let N=-1;N<=1;N++){Dt(C+N*1.07,U+.68,O,1,1,.55,Jt);for(let Q of[-1,1])Dt(C+N*1.07,U+.72,O+Q*.29,.83,.65,.05,P,gt)}Pt(Qe,Pn,P,C,U+.72,O+.34,10,7,1),Pt(Qe,Pn,P,C,U+.72,O-.34,10,7,1)}function v1(C,O,U){let P=2.35+j()*.6,N=1+Math.floor(j()*3),Q=[11422003,8096648,11694912,4089183,6839643];for(let rt=0;rt<N;rt++){let pt=C+(U?0:rt*3.18),Lt=O+(U?rt*3.18:0),St=j()<.42?2:1;for(let Rt=0;Rt<St;Rt++){let ut=(Rt+.5)*P,Ut=Q[Math.floor(j()*Q.length)];Dt(pt,ut,Lt,U?11.85:2.91,P-.025,U?2.91:11.85,Ut,zt);for(let te of[-1,1]){for(let ee of[-1,1])Dt(pt+(U?ee*5.91:te*1.44),ut,Lt+(U?te*1.44:ee*5.91),.17,P,.17,Jt);if(f)for(let ee=-5;ee<=5;ee++)Dt(pt+(U?ee:te*1.46),ut,Lt+(U?te*1.46:ee),.085,P-.14,.085,Ut)}}}}function Cp(C,O){let U=T+10;for(let P=-E;P<E;P+=6){let N=C*(E+1.2)+O*P,Q=O*(E+1.2)+C*P;Dt(N,.52,Q,C?1:5.84,1.04,C?5.84:1,6842722),Dt(N,.89,Q,C?1.05:5.84,.15,C?5.84:1.05,13476688),w&&!g&&Math.abs(P%24)<3&&(Pt(Nt,G,Jt,N,5.25,Q,.21,10.5,.21),ne(N,10.5,Q,N-C*2,11,Q-O*2,.17,Jt),Dt(N-C*2,10.9,Q-O*2,1.2,.18,1.2,Me,gt))}if(w)for(let P of[2.4,3.9]){ne(C*(E+7)-O*U*.5,P,O*(E+7)-C*U*.5,C*(E+7)+O*U*.5,P,O*(E+7)+C*U*.5,1.15,P>3?7824470:5529962);for(let N=-E;N<E;N+=9){let Q=C*(E+7)+O*N,rt=O*(E+7)+C*N;Pt(Nt,G,Jt,Q,P,rt,1.38,.32,1.38,new L(O,0,C)),P<3&&Dt(Q,1,rt,1.6,2,1.6,he)}}for(let P=-E;P<E;P+=12+Y()*12){let N=E+15+Y()*24,Q=C*N+O*P,rt=O*N+C*P;if(_||y||v)j()<.65&&v1(Q,rt,!!O),j()<.18&&tf(Q,rt,11+j()*7);else if(!g){let pt=x?3+Y()*7:5+Y()*12;if(Pt(zi?yi:rs,zi||R,p?14149102:x?16039284:8485987,Q,-1,rt,38,pt,33,Y()*Ce),m||p)for(let Lt=0;Lt<9;Lt++)Dn(Q+Y()*19-9,rt+Y()*19-9,6+Y()*16)}}}for(let C of[-1,1])Cp(C,0),Cp(0,C);if(v){let Lt=function(ut,Ut,te,ee,ve,Ne,Kn){Dt(C+ut,Ut,O+te,ee,ve,Ne,Kn,Q)},St=function(ut,Ut,te,ee,ve){Dt(C+ut,Ut,O+te,.2,.19,ve,ee,rt),Pt(Qe,pt,ee,C+ut-.13,Ut,O+te,3.5,2.96,1,Ce/2)},Rt=function(ut,Ut,te,ee,ve,Ne,Kn,an=P){ne(C+ut,Ut,O+te,C+ee,ve,O+Ne,Kn,an,Q,Mt)};tf(-62,-E-9,14.9),tf(73,-E-13,19.5);let C=E+36,O=21,U=6700078,P=2635068,N=1318177,Q=new Le({roughness:.68,metalness:.41,fog:!1});Q.onBeforeCompile=ut=>{ut.uniforms.pitting={value:st},ut.vertexShader=`varying vec3 cranePos;
`+ut.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        cranePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      `),ut.fragmentShader=`uniform sampler2D pitting; varying vec3 cranePos;
`+ut.fragmentShader.replace("#include <map_fragment>",`
          vec2 st=vec2(cranePos.z+.69*cranePos.x,cranePos.y);
          float streaks=texture2D(pitting,st*vec2(.38,.046)).r;
          float wear=texture2D(pitting,st*.174).r;
          diffuseColor.rgb*=.34+.54*streaks+.36*wear;
          diffuseColor.rgb+=vec3(.092,.034,.012)*smoothstep(.64,.83,wear)*streaks;
        `).replace("#include <opaque_fragment>",`
          float fogAmount=.52*smoothstep(30.,220.,length(vViewPosition));
          outgoingLight=mix(outgoingLight*.52,vec3(.024,.046,.067),fogAmount);
          #include <opaque_fragment>
        `)};let rt=new Ue({color:new Gt(1,.94,.86).multiplyScalar(2.8),fog:!1}),pt=Pn.clone();pt.opacity=.46;for(let ut of[-1,1]){for(let Ut of[-1,1])Rt(ut*6.1,.1,Ut*8,ut*3.1,23,Ut*4,.97,U),Rt(ut*5.4,5,Ut*7.15,ut*3.4,21,-Ut*3.5,.32),Lt(ut*6.1,1.1,Ut*8,2.6,2.2,3.5,Jt);Rt(ut*3,23,4,ut*1.4,43,1,.63,U),Rt(ut*3,23,-4,ut*1.4,43,1,.58,U),Rt(ut*1.4,43,1,ut*1.7,32.75,-31,.138,N),Rt(ut*1.4,43,1,ut*1.7,29,-16,.116,N),Rt(ut*1.4,43,1,ut*1.7,26,14,.157,N);for(let Ut=0;Ut<2;Ut++)Rt(ut*1.7,23+Ut*3,14,ut*1.7,29.75+Ut*3,-31,.39,U);for(let Ut=0;Ut<15;Ut++){let te=23+Ut*.45,ee=14-Ut*3;Rt(ut*1.7,te+Ut%2*3,ee,ut*1.7,te+.45+(1-Ut%2)*3,ee-3,.23),f&&Ut%3===0&&Rt(ut*1.7,te,ee,ut*1.7,te+3,ee,.17)}Rt(ut*.69,28.72,-24,ut*.43,15,-24,.105,N)}Lt(0,23,0,8.5,1.14,13,U),Lt(0,22.37,0,8.68,.23,13.25,P),Lt(0,26.44,10.8,6.15,.36,8.1,P);for(let ut=0;ut<4;ut++){let Ut=7.91+ut*1.94;Lt(0,24.37,Ut,5.75,3.69,1.85,ut%2?3819341:4739413);for(let te of[-1,1])if(Lt(te*2.94,24.47,Ut,.14,3.79,.21,P),f)for(let ee of[-1,1])Lt(te*2.9,24.45+ee*.83,Ut,.13,.108,1.87,P)}for(let ut of[-1,1]){for(let Ut of[27.07,27.62])Rt(ut*2.94,Ut,6.82,ut*2.94,Ut,14.79,.067);for(let Ut=0;Ut<=5;Ut++)Rt(ut*2.94,26.62,6.82+Ut*1.59,ut*2.94,27.62,6.82+Ut*1.59,.076);Rt(ut*1.42,42.6,1,ut*2.81,26.58,13.83,.086,N),Rt(ut*1.7,29.74,-31,ut*1.7,32.71,-31,.29)}Lt(-3.6,25.6,-3.7,2.86,3.36,4.1,U),Lt(-3.6,27.32,-3.7,3.4,.21,4.68,P),Lt(-5.05,26.1,-3.7,.08,1.36,3.34,1452336);for(let ut of[-1,0,1])Lt(-5.13,26.1,-3.7+ut*1.09,.13,1.55,.103,P);Lt(-5.08,24.75,-3.69,.13,.89,2.71,N);for(let ut=0;ut<5;ut++)Lt(-5.19,24.39+ut*.174,-3.69,.14,.054,2.64,6449252);Lt(-4.96,23.85,-3.7,1.57,.18,4.82,P);for(let ut=0;ut<4;ut++)Rt(-5.69,23.9,-5.98+1.51*ut,-5.69,24.99,-5.98+1.51*ut,.072);Rt(-5.69,24.99,-5.98,-5.69,24.99,-1.45,.074),Rt(-4.95,27.42,-3.02,-4.95,29.07,-3.02,.075),Lt(0,43,1,3.48,.52,.95,Jt),Lt(0,28.72,-24,3.5,1,2.85,P),Lt(0,14.7,-24,1.25,1.26,1.23,9921067),St(-1.48,43.42,1,16730153,.25),St(-5.35,27.29,-5.4,16764039,.47),St(-3.17,26.4,12.68,16759148,.51),St(-1.82,28.54,-24,16768158,.33),Rt(0,14.1,-24,0,13.24,-24,.29),Rt(0,13.24,-24,0,12.75,-23.46,.28),Rt(0,12.75,-23.46,0,13.31,-23.02,.26)}if(g){let C=f?new Ue({map:$r(128,U=>{for(let P=0;P<128;P++){let N=P/128,Q=18+46*N,rt=U.createLinearGradient(64-Q,0,64+Q,0);rt.addColorStop(0,"#ffffff00"),rt.addColorStop(.5,"#ffffff"),rt.addColorStop(1,"#ffffff00"),U.fillStyle=rt,U.globalAlpha=(1-N)**1.56,U.fillRect(0,P,128,1)}}),side:Rn,depthWrite:!1,transparent:!0,opacity:.072,blending:ui,fog:!1}):null,O=26;Dt(0,O+1,0,T+23,2,T+23,1251871);for(let U of[-1,1]){Dt(U*(E+5),13,0,2,26,T+11,6514534),Dt(0,13,U*(E+5),T+11,26,2,1714226);for(let P=-90;P<=90;P+=18){let N=(P+90)/18,Q=N%3===1;if(Pt(Zt[Q?3:1],le,Q?11253947:13094608,P,7,U*(E+3.7),17.81,14,.5),!Q){Pt(Zt[0],le,11313820,P,7.36,U*(E+3.24),14.7,3.26,.54);for(let rt of[-1,1])ne(P+rt*4.82,3,U*(E+2.91),P+rt*4.82,14,U*(E+2.91),.53,Jt)}Pt(Zt[0],le,9409692,P,17,U*(E+3.6),18,4,.85),Pt(Zt[2],le,15720381,P,1.43,U*(E+3.3),15,2.86,.36);for(let rt of[-1,1])Dt(P+rt*7.8,7,U*(E+3.3),1,15,.95,4805979),ne(P+rt*7.8,11,U*(E+2.69),P+rt*4.91,14,U*(E+2.69),.44,5857637,G,Mt);if(Dt(P,14,U*(E+3.3),17.94,.72,.88,5593950),N%2){let rt=Q?16758392:10934766;Dt(P,12.7,U*(E+2.66),3.2,.32,.47,rt,gt),Pt(Qe,Pn,rt,P,12.7,U*(E+2.35),10,5,1)}}}for(let U=-E;U<=E;U+=o*1.5){for(let P=0;P<32;P++){let N=Ce*P/32,Q=Ce*(P+1)/32,rt=(E+3)*Math.cos(N),pt=(E+3)*Math.cos(Q),Lt=5+18*Math.sin(N),St=5+18*Math.sin(Q),Rt=new L(pt-rt,St-Lt,0).normalize(),ut=Math.hypot(pt-rt,St-Lt)+.16;Pt(Zt[1],le,13884897,(rt+pt)*.5,(Lt+St)*.5+1.24,U,.63,ut,13.61,Rt),ne(rt,Lt,U,pt,St,U,1.24,5398115,G,Mt),f&&(Pt(Mt,G,3749945,(rt+pt)*.5,(Lt+St)*.5-.64,U,.16,ut,1.52,Rt),Dt(rt,Lt,U,.41,1.47,1.54,5785921))}for(let P=-E+7;P<E;P+=18){let N=5+18*Math.sqrt(1-(P/(E+3))**2),Q=At[Math.round((U+E)/13.5)%3],rt=M&&Q!==At[1]?16763825:Math.round((P+E-7)/18)%2?8703999:16756309;if(Dt(P,N-.98,U,6,.68,1.8,1778730),Dt(P,N-1.35,U,4.8,.16,.92,rt,Q),Pt(Qe,Pn,rt,P,N-1.42,U,8,2,1),C&&j()<.69){let pt=(N-1.44)*(.67+j()*.32);Pt(Qe,C,rt,P,N-1.44-pt*.5,U,14,pt,1,j()*.42-.21),Pt(Qe,C,rt,P,N-1.44-pt*.5,U,8,pt,1,Ce*.5)}Pt(Zt[0],le,12826797,P-4.15,N+.13,U,13.6,.75,2.72,Ce/2);for(let pt of[-1,1])ne(P+pt*3.42,N-.35,U,P+pt*3.42,N-.35,U+13.5,.25,7560263);if(f)for(let pt=-2;pt<=2;pt++){let Lt=P+pt*1.3;ne(Lt,N-1.27,U,Lt+.58,N+1.3,U+.82,.096,Jt)}for(let pt of[-1,1])ne(P+pt*2.7,N-1,U,P+pt*2.7,O,U,.13,Jt),ne(P+pt*3.4,N+1,U,P+pt*3.4,N+1,U+13.5,.6,pt===1?8867890:3689043)}}}if(p||x){let C=new Ue({map:ss,color:x?15250546:14282231,transparent:!0,opacity:x?.21:.154,depthWrite:!1,fog:!1});C.onBeforeCompile=O=>{O.uniforms.gustTime=z,O.uniforms.turbulence={value:st},O.vertexShader=`uniform float gustTime; varying float veil;
`+O.vertexShader.replace("#include <project_vertex>",`
        vec3 center=instanceMatrix[3].xyz;
        float phase=center.z*.745;
        center.x=mod(center.x+gustTime*(${x?"5.8":"2.2"}+.83*sin(phase))+${E.toFixed(2)},${T.toFixed(2)})-${E.toFixed(2)};
        center.y+=.17*sin(phase+gustTime*.96);
        vec4 mvPosition=viewMatrix*vec4(center,1.);
        veil=smoothstep(6.,24.,-mvPosition.z)*(1.-smoothstep(${(E-13).toFixed(2)},${E.toFixed(2)},abs(center.x)));
        mvPosition.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*mvPosition;
      `),O.fragmentShader=`uniform float gustTime;uniform sampler2D turbulence;varying float veil;
`+O.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float grain=texture2D(turbulence,vMapUv*vec2(1.83,.5)-vec2(gustTime*.059,0.)).r;
        diffuseColor.a*=veil*smoothstep(.23,.76,grain);
      `)};for(let O=0;O<(f?85:31);O++)Pt(Qe,C,16777215,j()*T-E,.35+j()*1.54,j()*T-E,12+j()*27,1.8+j()*4.3,1)}for(let C of at.values()){let{entries:O,geo:U,mat:P,distant:N}=C,Q=C.mesh=new En(U,P,O.length);O.forEach(([rt,pt],Lt)=>{Q.setMatrixAt(Lt,rt),Q.setColorAt(Lt,new Gt(pt))}),Q.castShadow=!N&&P!==Te&&P!==Mn&&P!==gt&&!P.transparent,Q.receiveShadow=!N&&!P.transparent,Q.computeBoundingSphere(),lt.add(Q),C.entries=null}let ef=[],Rp=[];if(v||y||_){let C=$r(128,(U,P)=>{for(let N=0;N<55;N++){let Q=64+(Y()-.5)*56,rt=64+(Y()-.5)*56,pt=U.createRadialGradient(Q,rt,0,Q,rt,30);pt.addColorStop(0,"#ffffff77"),pt.addColorStop(1,"#ffffff00"),U.fillStyle=pt,U.fillRect(0,0,P,P)}});for(let{x:U,z:P}of Ap)for(let N=0;N<(f?5:3);N++){let Q=new ys(new qi({map:C,color:3749943,transparent:!0,depthWrite:!1}));Q.name="curb-smoke",lt.add(Q),ef.push({puff:Q,x:U,y:.34,z:P,phase:N/(f?5:3),curb:!0})}let O=y?[[-41,-E-4,1],[E+5,57,0],[22,E+5,2]]:[[-E*.31,-E-7],[E+7,41],[18,E+5],[-E-7,-55]];for(let[U,P,N]of O){let Q=new ys(new qi({map:Rs,color:16733979,transparent:!0,opacity:.15,blending:ui,depthWrite:!1,fog:!1}));Q.position.set(U,y?N+4:4,P),Q.scale.set(8,4,1),lt.add(Q),y&&Rp.push(Q);for(let rt=0;rt<10;rt++){let pt=new ys(new qi({map:C,color:2698545,transparent:!0,depthWrite:!1}));lt.add(pt),ef.push({puff:pt,x:U,z:P,y:y?N+5:5,phase:rt*.1})}}}let y1=gg({root:lt,theme:n,seed:l,high:f,key:Bt,hemi:Kt,sky:Tt,halo:ss,noise:st,landmark:Dc,emergency:At}),sr,rr;if(v||p||x||m||g){let C=g?f?680:230:Math.floor((f?1600:700)*[1,.68,1.25,1.13,1.48][I-1]),O=new Float32Array(C*6),U=new Float32Array(C*8);for(let N=0;N<O.length;N+=6){O[N]=Y()*54-27,O[N+1]=Y()*26-10,O[N+2]=Y()*54-27;let Q=.18+Y()*.49;O[N+3]=O[N]+(g?.009:p?.025:x?.14:-.33*Q),O[N+4]=O[N+1]-(g?.018:p?.04:x?.025:Q),O[N+5]=O[N+2];let rt=.39+Y()*.61;U.set([1,1,1,v?.04:rt,1,1,1,rt],N/6*8)}let P=new me;P.setAttribute("position",new Ee(O,3)),P.setAttribute("color",new Ee(U,4)),sr=new An(P,new Ke({vertexColors:!0,color:x?16767652:14479103,transparent:!0,opacity:g?.26:p?.68:x?.17:.107,depthWrite:!1}));{rr=new Ot;let N=new Float32Array(C*4);for(let Q=0;Q<C;Q++)N[Q*4]=N[Q*4+2]=O[Q*6],N[Q*4+1]=N[Q*4+3]=O[Q*6+1];P.setAttribute("head",new Ee(N,2)),sr.material.onBeforeCompile=Q=>{Q.uniforms.travel={value:rr},Q.vertexShader=`attribute vec2 head;uniform vec2 travel;
`+Q.vertexShader.replace("#include <begin_vertex>",`
          vec2 offset=travel;
          vec2 lead=head+travel;
          if(lead.x>27.)offset.x-=54.;
          if(lead.x< -27.)offset.x+=54.;
          if(lead.y< -10.)offset.y+=26.;
          vec3 transformed=position+vec3(offset,0.);
        `)}}sr.frustumCulled=!1,lt.add(sr)}let M1=$r(128,C=>{let O=C.createRadialGradient(64,64,0,64,64,60);for(let[U,P]of[[0,"#080809"],[.26,"#201c1b"],[.31,"#b29872"],[.39,"#554132"],[.51,"#221912db"],[1,"#09080600"]])O.addColorStop(U,P);C.fillStyle=O,C.fillRect(0,0,128,128),C.fillStyle="#1c1916ae";for(let U=0;U<37;U++){let P=U*2.4,N=23+j()*32;C.fillRect(64+Math.cos(P)*N,64+Math.sin(P)*N,1+j()*4,1+j()*4)}}),Mi=new En(Qe,new Ue({map:M1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f?64:24);Mi.count=0,Mi.frustumCulled=!1,Mi.name="steel-impact",lt.add(Mi);function Kr(C,O,U=1){C.addUpdateRange(O*C.itemSize,U*C.itemSize),C.needsUpdate=!0}let fa=0,Lc=!1;function S1(C){if(Lc=C.kind==="brick",C.kind!=="steel")return;let O=Math.round(C.x/o+i.length*.5-.5),U=Math.round(C.z/o+i.length*.5-.5),P=1/0,N=0,Q=0,rt=0,pt=0;for(let Rt=U-1;Rt<=U+1;Rt++)for(let ut=O-1;ut<=O+1;ut++){if(i[Rt]?.[ut]!=="S")continue;let Ut=(ut+.5)*o-E,te=(Rt+.5)*o-E,ee=C.x-Ut,ve=C.z-te;if(Math.max(Math.abs(ee),Math.abs(ve))>o*.5+.05)continue;let Ne=Math.abs(Math.max(Math.abs(ee),Math.abs(ve))-o*.5);Ne>=P||(P=Ne,rt=Ut,pt=te,N=Math.abs(ee)>Math.abs(ve)?Math.sign(ee):0,Q=N?0:Math.sign(ve))}if(!Number.isFinite(P))return;let Lt=4.345,St=2.09+j()*.24;ct.position.set(N?rt+N*Lt:C.x,C.y??St,Q?pt+Q*Lt:C.z),ct.rotation.set(0,Math.atan2(N,Q),j()*Ce,"YXZ"),ct.scale.setScalar(.71+j()*.49),ct.updateMatrix(),Mi.setMatrixAt(fa,ct.matrix),Kr(Mi.instanceMatrix,fa),fa=(fa+1)%Mi.instanceMatrix.count,Mi.count=Math.min(Mi.instanceMatrix.count,Mi.count+1)}let jr=f?17:8,bn=new En(Mt,R,wt.size*jr);bn.count=0,bn.frustumCulled=!1,bn.receiveShadow=!0,bn.name="brick-remains",bn.instanceColor=new zn(new Float32Array(bn.instanceMatrix.count*3),3),lt.add(bn);let Qr=[],da=[],Ip=new fe().makeScale(0,0,0);function Pp(C,O){let U=Math.max(C.w*.13,C.h+C.v*O-9.81*O*O),P=Math.min(1,O/C.duration);ct.position.set(C.x+C.dx*(.76+.24*P),U,C.z+C.dz*(.76+.24*P)),ct.rotation.set(.16+(1-P)*C.spin,C.angle+P*.71,.17*(1-P)),ct.scale.set(C.w*(2.45-1.45*P),C.w*(1.6-1.23*P),C.w*(1.14-.57*P)),ct.updateMatrix(),bn.setMatrixAt(C.i,ct.matrix)}let b1=ke,nf=[];function w1(C,O){O&&O.set(r),i=C;for(let{id:U,items:P,matrices:N}of nf)wt.set(U,P),P.forEach(([Q,rt],pt)=>{ct.matrix.fromArray(N,pt*16),Q.mesh.setMatrixAt(rt,ct.matrix),Kr(Q.mesh.instanceMatrix,rt)});nf.length=da.length=Qr.length=0,fa=Mi.count=bn.count=0,Lc=!1,ke=b1,Dc?.restart(),rr?.set(0,0)}return{restart:w1,impact:S1,ready:Z,manager:Vt,key:Bt,sunPosition:kt,sunVisible:m||x||!M&&(v||p),removeBlock(C,O,U){let P=(C*i.length+O)*4+U,N=wt.get(P),Q=Lc;if(Lc=!1,!N)return;{let Rt=new Float32Array(N.length*16);N.forEach(([ut,Ut],te)=>{ut.mesh.getMatrixAt(Ut,ct.matrix),ct.matrix.toArray(Rt,te*16)}),nf.push({id:P,items:N,matrices:Rt})}Dc?.breakAt(P,Q);let rt=4.8,pt=f?11:5;for(let[Rt,ut]of N){let Ut=Rt.mat===$t||Rt.mat===Ze;if(Q&&(Ut||Rt.mat===G&&pt>0)){Rt.mesh.getMatrixAt(ut,ct.matrix);let te=ct.matrix.elements[13];if(Ut&&(rt=Math.max(rt,te+ct.matrix.elements[5]*.5)),te>2.34){let ee=new L,ve=new cn,Ne=new L;ct.matrix.decompose(ee,ve,Ne),da.push({mesh:Rt.mesh,index:ut,pos:ee,rot:ve,scale:Ne,age:0,tilt:(j()-.5)*1.3,duration:Ut?.29+Math.min(.38,te*.028):.35+Math.min(.49,te*.061)}),pt--;continue}}Rt.mesh.setMatrixAt(ut,Ip),Kr(Rt.mesh.instanceMatrix,ut)}wt.delete(P);let Lt=(O+(U%2?.75:.25))*o-E,St=(C+(U<2?.25:.75))*o-E;for(let Rt=0;Rt<jr;Rt++){let ut=.31+j()*1.61,Ut=j()*Ce*2,te=.2+j()*.56,ee=.39+Math.min(rt,9)*j(),ve=j()*1.8,Ne={i:bn.count++,x:Lt,z:St,dx:ut*Math.cos(Ut),dz:ut*Math.sin(Ut),h:ee,v:ve,w:te,spin:j()*3.4-1.7,angle:Ut,age:0,duration:(ve+Math.sqrt(ve*ve+39.24*(ee-.13*te)))/19.62};bn.setColorAt(Ne.i,new Gt(Rt%3===0?10590344:9263172)),Q&&Qr.push(Ne),Pp(Ne,Q?0:Ne.duration)}Kr(bn.instanceMatrix,bn.count-jr,jr),Kr(bn.instanceColor,bn.count-jr,jr)},update(C,O,U){if(z.value=O,y1(O),Dc?.update(O,C),C>0)for(let P=da.length-1;P>=0;P--){let N=da[P],Q=Math.min(1,(N.age+=C)/N.duration);Q===1?(N.mesh.setMatrixAt(N.index,Ip),da.splice(P,1)):(ct.position.copy(N.pos),ct.position.y*=1-Q*Q,ct.quaternion.copy(N.rot),ct.rotateZ(N.tilt*Q),ct.rotateX(.46*Q),ct.scale.copy(N.scale).multiplyScalar(1-Q*Q),ct.scale.y*=1-Q,ct.updateMatrix(),N.mesh.setMatrixAt(N.index,ct.matrix)),Kr(N.mesh.instanceMatrix,N.index)}if(C>0&&Qr.length){for(let P=Qr.length-1;P>=0;P--){let N=Qr[P];N.age+=C,Pp(N,N.age),bn.instanceMatrix.addUpdateRange(N.i*16,16),N.age>=N.duration&&Qr.splice(P,1)}bn.instanceMatrix.needsUpdate=!0}for(let P of Rp){let N=Math.sin(O*11+P.position.x)+Math.cos(O*23+P.position.z);P.material.opacity=.23+N*.036,P.scale.set(9,6+N,1)}for(let{puff:P,x:N,y:Q,z:rt,phase:pt,curb:Lt}of ef){if(Lt){let Rt=(O*.31+pt)%1;P.position.set(N+.93*Rt*Rt+.13*Math.sin(9*Rt+pt),Q+Rt*2.26,rt+.17*Math.cos(pt*9+Rt*5)),P.scale.set(.45+Rt*1.51,.51+Rt*1.29,1),P.material.opacity=.32*(1-Rt);continue}let St=(O*.054+pt)%1;P.position.set(N+20*St+Math.sin(St*18)*1.6,Q+St*48,rt+Math.sin(pt*18)*2),P.scale.setScalar(9+St*19),P.material.opacity=(y?.61:.36)*(1-St)}if(sr){sr.position.copy(U.position);let P=C*(g?.21:x?14:p?1.1:-8.25),N=-C*(g?.08:x?.8:p?2:25);rr.x=(rr.x+P)%54,rr.y=(rr.y+N)%26;return}},dispose(C=!1){C||s.remove(lt);let O=new Set([vt,it,ls,le,Rs,st,V,K,bt,zi,Ze,as,Mn,ju,$t,zt,di,G,dt,Te,gt,ss,pi,Pn,R,Vn,A,B]);for(let U of $)O.add(U);C||$.clear(),lt.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!U.isSprite&&O.add(U.geometry),U.material&&O.add(U.material)});for(let U of O)U?.map&&O.add(U.map),U?.dispose();q?.getRenderTarget().dispose(),Bt.shadow.dispose(),s.environment?.dispose(),!C&&(s.environment=null,s.background=null,s.fog=null,wt.clear(),at.clear())}}}var{Vector3:si,Color:i3,Group:Zu,Mesh:s3,Object3D:r3,MathUtils:is}=As,de=[-1,1],ca=Math.PI,Yt=6448994,Ie=9606282,je=2106403,ce=3488568,Bi=2445659,Kg=16768688,jg=12994600,Oi=13158062,Yu=new Map,ri,Qg,t1;function e1(){return Promise.all([Qg,t1])}function n1(){if(!ri)return;let s=new Set(ri);for(let t of Yu.values())t.traverse(e=>{e.isMesh&&s.add(e.geometry)});for(let t of ri)for(let e of Object.values(t))e?.isTexture&&s.add(e);for(let t of s)t.dispose()}var i1=new Ae;function s1(s,t){let e=t===5?1:.87;i1.set(s==="snow"?e:0,s==="dunes"?e:0,{port:1,tunnel:.62,forest:.43,city:.17,foundry:.23}[s]||0,{foundry:.86,tunnel:.52,city:.32,forest:.26}[s]||0)}function Jg(s){s.uniforms.climate={value:i1},s.vertexShader=`varying float roof;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roof=normal.y*smoothstep(.038,.11,color.r)*(1.-smoothstep(.41,.53,color.r));`),s.fragmentShader=`uniform vec4 climate; varying float roof;
`+s.fragmentShader.replace("#include <metalnessmap_fragment>",`
    #include <metalnessmap_fragment>
    float upFace=smoothstep(.17,.94,roof);
    float grain=texelRoughness.b;
    float fleck=texelRoughness.a;
    float wet=climate.z*(.43+.54*upFace);
    float snow=.86*climate.x*upFace*smoothstep(.50,.73,grain+.17*(fleck-.5));
    float sand=climate.y*(.26+.74*upFace)*(.21+.72*grain);
    float oxide=smoothstep(.84,.985,fleck);
    diffuseColor.rgb*=1.-.14*wet-climate.w*(.09+.27*grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.175,.073,.022),oxide*.68);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.51,.343,.169),sand*.78);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.824,.899)*(.79+.33*fleck),snow);
    roughnessFactor=mix(max(.145,roughnessFactor*(1.-.34*wet)),.91,snow+sand);
    metalnessFactor*=1.-max(snow,sand);
  `)}function o3(){let t=new Uint8Array(4194304),e=713,n=new Float32Array(1024*1024);for(let p=0;p<n.length;p++)e=Math.imul(e,16807),n[p]=(e>>>0)/4294967296-.5;function i(p,x,m){let g=m*1024,_=1024/x-1;for(let v=0;v<=_;v++){let y=n[g+v],w=n[g+(v+1&_)];for(let T=0;T<x;T++)p[v*x+T]=is.lerp(y,w,T/x)}}let r=()=>new Float64Array(1024),o=[4,16,64,128].map(p=>{let x=r();return i(x,p,0),{k:p,row:r(),below:x,t:0}}),[a,l,c,u]=o;for(let p=0;p<1024;p++){for(let x of o){let{k:m}=x;if(p%m===0){let g=x.row;x.row=x.below,x.below=g,i(g,m,(p/m+1)%(1024/m))}x.t=p%m/m}d(p)}function d(p){let{row:x,below:m,t:g}=a,{row:_,below:v,t:y}=l,{row:w,below:T,t:E}=c,{row:I,below:M,t:S}=u;for(let D=0;D<1024;D++){let H=(1-g)*x[D]+g*m[D],W=(1-y)*_[D]+y*v[D],tt=(1-E)*w[D]+E*T[D],xt=(1-S)*I[D]+S*M[D],ot=193+23*n[p*1024+D]+32*H+32*W+32*tt,At=H*.18+W*.28+tt*.57+xt*.91,nt=4*(p*1024+D);t[nt]=t[nt+1]=is.clamp(ot,80,255),t[nt+2]=is.clamp(128+At*230,0,255),t[nt+3]=is.clamp(124+(ot-193)*3.4,0,255)}}let h=()=>((e=Math.imul(e,16807))>>>0)/4294967296;for(let p=0;p<12700;p++){let x=h()*1024|0,m=h()*1024|0,g=.85+h()**4*3.15,_=Math.floor(g);for(let v=-_;v<=_;v++)for(let y=-_;y<=_;y++){let w=1-(v*v+y*y)/(g*g);if(w<=0)continue;let T=((x+v+1024)%1024+(m+y+1024)%1024*1024)*4;t[T]=Math.min(255,t[T]+Math.sqrt(w)*75),t[T+1]=84+Math.round((1-w)*60)}}let f=new Tn(t,1024,1024);return f.wrapS=f.wrapT=Bn,f.generateMipmaps=!0,f.magFilter=Ge,f.minFilter=fi,f.anisotropy=4,f.needsUpdate=!0,f}function a3(s,t,e){let n=s.image.getContext("2d"),i=t.data,r=n.createImageData(1024,1024),o=r.data;for(let c=0;c<i.length;c+=4){let u=(e[c]-193)*1.35,d=(i[c]+2*i[c+1]+i[c+2])*.25,h=Math.max(0,156-d+u*.47),f=188+(d-128)*3.65+u;o[c]=f+h*.25,o[c+1]=f,o[c+2]=f-h*.24,o[c+3]=255}n.putImageData(r,0,0);let a=1793,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<245;c++){let u=l()*1024,d=l()*1024,h=4+l()**3*94,f=(l()-.5)*.47+(c%5===0?1.55:0),p=Math.cos(f),x=Math.sin(f);for(let m=0;m<h;m+=2+l()*6){let g=u+p*m,_=d+x*m+l()*1.6;n.fillStyle=c%3?"#432f20a8":"#fff4dbb3",n.fillRect(g,_,1+3*l(),.65+l()*1.6)}}s.needsUpdate=!0}async function l3(s,t,e){let[{default:n},{default:i},{default:r}]=await Promise.all([Promise.resolve().then(()=>(Gg(),Hg)),Promise.resolve().then(()=>(Xg(),Wg)),Promise.resolve().then(()=>(Yg(),qg))]),o=await Promise.all([n,i,r].map(f=>new Ki().loadAsync(f))),a=s.image.getContext("2d");a.globalAlpha=.44,a.drawImage(o[0],0,0,1024,1024),a.globalAlpha=.17,a.drawImage(o[1],0,0,1024,1024),a.globalAlpha=.77,a.drawImage(o[2],0,0,1024,1024);let l=a.getImageData(0,0,1024,1024),c=l.data,u=t.image.data;a3(e,l,u);for(let f=0;f<c.length;f+=4){let p=(c[f]+2*c[f+1]+c[f+2])*.25;for(let x=f;x<f+3;x++)c[x]=199+(c[x]-128)*2.1;u[f]=is.clamp(u[f]+(p-128)*1.31,0,255),u[f+3]=is.clamp(u[f+3]+(128-p)*3.37,0,255),u[f+1]=is.clamp(u[f+1]-(p-128)*1.82,50,255)}a.putImageData(l,0,0);let d=4856,h=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296;for(let f=0;f<320;f++){let p=h()*1024,x=h()*1024,m=(h()-.5)*.54+(f%4===0?1.54:0),g=h()**3*81+3;a.lineWidth=.5+h()*1.8,a.strokeStyle=f%3?"#493e2a9c":"#fffce8c9",a.beginPath();for(let _=0;_<g;_+=2){let v=p+_*Math.cos(m),y=x+_*Math.sin(m)+h()*.64;!_||h()<.2?a.moveTo(v,y):a.lineTo(v,y)}a.stroke()}t.flipY=!0,t.needsUpdate=!0,s.needsUpdate=!0}function yp(){if(ri)return ri;let s=o3(),t=null,e=null;if(typeof document<"u"){let i=document.createElement("canvas");i.width=i.height=1024;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,1024,1024),t=new Yi(i),t.wrapS=t.wrapT=Bn,t.anisotropy=8,e=new Yi(i.cloneNode()),e.wrapS=e.wrapT=Bn,e.anisotropy=8,e.image.getContext("2d").drawImage(i,0,0),Qg=l3(t,s,e)}ri=[new Le({vertexColors:!0,map:t,roughnessMap:s,roughness:.5,metalness:.38}),new Le({vertexColors:!0,roughness:.125,metalness:.67,emissive:861741}),new Ue({vertexColors:!0}),new Le({vertexColors:!0,roughness:.79,metalness:.08}),new Le({vertexColors:!0,map:t,roughnessMap:s,roughness:.61,metalness:.51,bumpMap:s,bumpScale:.0022}),new Le({vertexColors:!0,roughness:.105,metalness:.47}),new Le({vertexColors:!0,color:7696214,roughness:.87,metalness:.02}),new Le({vertexColors:!0,map:e,roughnessMap:s,roughness:.71,metalness:.395,bumpMap:s,bumpScale:.0038})],ri[4].onBeforeCompile=ri[7].onBeforeCompile=Jg;let n=ri[7].clone();return ri.push(n),n.roughness=.59,n.metalness=.23,n.onBeforeCompile=i=>{Jg(i),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float paintLux=dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.2126,.7152,.0722));
      float bounce=(1.-smoothstep(38.,68.,length(vViewPosition)))/(1.+paintLux*48.);
      reflectedLight.indirectDiffuse*=1.+5.6*bounce;
      reflectedLight.indirectSpecular*=1.+.85*bounce;
    `)},typeof document<"u"&&(t1=Promise.resolve().then(()=>($g(),Zg)).then(async({default:i})=>{let r=await new Di().loadAsync(i);r.colorSpace=Ve,r.anisotropy=4,ri[6].color.setHex(16777215),ri[6].map=r,ri[6].needsUpdate=!0})),ri}function ha(s,t){if(!Yu.has(s)){let n=function(g){let _=g.position.length/3;g.index.push(_,_+1,_+2,_,_+2,_+3)},l=function(g,_,v,y,w,T,E,I){let M=e[g===Bi?s==="deck"?5:1:g===Kg||g===jg?2:g===je?3:o],S=new si().subVectors(v,_).cross(new si().subVectors(y,_)).normalize(),D=Math.abs(S.x)>Math.abs(S.z)?"z":"x",H=Math.abs(S.y)>.72?"z":"y";if(a.setHex(g),w)n(M);else{let W=M.position.length/3;M.index.push(W,W+1,W+2)}for(let W of w?[_,v,y,w]:[_,v,y]){M.position.push(W.x,W.y,W.z);let tt=T?W===_||W===w?T:E:S;M.normal.push(tt.x,tt.y,tt.z);let xt=s==="bodym1"?is.clamp((1.22-W.y)*.41,0,.36):0;M.color.push(a.r*(1-xt*.58),a.g*(1-xt*.81),a.b*(1-xt)),I?M.uv.push(W===_||W===w?I[0]:I[1],W.z*.94):r?M.uv.push(W[H==="z"?"x":D]*.386+W.y*.018,W[H]*.41+W.x*.046):M.uv.push(W[H==="z"?"x":D]*.84,W[H]*.84)}},c=function(g,_){let v=_.map(([w,T,E,I,M=0,S=0])=>{let D=T/2,H=E/2,W=Math.min(I,D*.97,H*.97);return[[-D+W,-H],[-D,-H+W],[-D,H-W],[-D+W,H],[D-W,H],[D,H-W],[D,-H+W],[D-W,-H]].map(([tt,xt])=>new si(M+tt,w,S+xt))}),y=v.at(-1);for(let w=0;w<8;w++){let T=(w+1)%8;for(let E=1;E<v.length;E++)l(g,v[E-1][w],v[E-1][T],v[E][T],v[E][w]);w>0&&w<7&&(l(g,y[0],y[w],y[T]),l(g,v[0][0],v[0][T],v[0][w]))}},u=function(g,_,v,y,w,T,E,I=0,M=0,S=0){let D=new un(I,M,S),H=Array.from({length:8},(W,tt)=>new si((tt&1?.5:-.5)*w,(tt&2?.5:-.5)*T,(tt&4?.5:-.5)*E).applyEuler(D).add(new si(_,v,y)));for(let[W,tt,xt,ot]of[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3]])l(g,H[W],H[tt],H[xt],H[ot])},d=function(g,_,v,y,w=y,T=12){let E=new si(..._),I=new si(...v),M=I.clone().sub(E).normalize(),S=new si(0,1,0);Math.abs(M.y)>.95&&S.set(0,0,1),S.cross(M).normalize();let D=M.clone().cross(S),H=E.clone().addScaledVector(S,y),W=I.clone().addScaledVector(S,w),tt=o===4&&T>=24,xt=(y-w)/E.distanceTo(I),ot=nt=>nt.clone().addScaledVector(M,xt).normalize(),At=tt?ot(S):null;for(let nt=1;nt<=T;nt++){let Y=2*ca*nt/T,lt=S.clone().multiplyScalar(Math.cos(Y)).addScaledVector(D,Math.sin(Y)),Bt=E.clone().addScaledVector(lt,y),kt=I.clone().addScaledVector(lt,w),ie=tt?ot(lt):null,Kt=tt&&Math.abs(M.z)>.99?[(nt-1)/T,nt/T]:null;l(g,H,Bt,kt,W,At,ie,Kt),At=ie,l(g,E,Bt,H),l(g,I,W,kt),H=Bt,W=kt}},f=function(g,_,v,y,w){let T=(D,H,W,tt)=>[[-D,-H],[D,-H],[D,H],[-D,H]].map(([xt,ot])=>new si(g+xt,_+ot,v+W-tt*ot)),E=T(y/2,w/2,0,0),I=T(y/2-.005,w/2-.005,.015,.267),M=e[5].color;for(let D=0;D<4;D++){let H=(D+1)%4;l(Bi,E[D],E[H],I[H],I[D])}let S=M.length;l(Bi,...I);for(let[D,H]of[1056034,1648166,6388599,4088939].entries())a.setHex(H).toArray(M,S+D*3)},p=function(g,_,v,y,w,T,E,I=0){let M=e[6],S=w/2,D=T/2,H=E/2,W=new un(0,0,I),tt=new si(_,v,y),xt=At=>Math.sign(At)*Math.abs(At)**.42,ot=(At,nt)=>{let Y=At*ca/8,lt=(nt/8-.5)*ca,Bt=xt(Math.cos(lt)),kt=xt(Math.cos(Y))*Bt,ie=xt(Math.sin(lt)),Kt=xt(Math.sin(Y))*Bt,Vt=.075*Math.cos(4*kt+g)+.033*Math.sin(13*Kt+g);return new si(kt*S,(ie+Vt)*D,Kt*H*(1+.035*Math.sin(9*kt+ie))).applyEuler(W).add(tt)};for(let At=0;At<16;At++)for(let nt=0;nt<8;nt++){let Y=ot(At,nt),lt=ot(At,nt+1),Bt=ot(At+1,nt+1),kt=ot(At+1,nt),ie=new si().subVectors(lt,Y).cross(new si().subVectors(kt,Y)).normalize(),Kt=Math.abs(ie.x)>Math.abs(ie.z),Vt=Math.abs(ie.y)>.72,mt=Vt&&g>=3&&g<6?g-3:g;n(M);for(let Z of[Y,lt,Bt,kt]){let et=Kt&&!Vt?(y-Z.z)/H:(Z.x-_)/S,$=Vt?(y-Z.z)/H:(Z.y-v)/D,_t=.76+.19*$;M.position.push(Z.x,Z.y,Z.z),M.normal.push(ie.x,ie.y,ie.z),M.color.push(_t,_t,_t),M.uv.push((mt%3+.5+is.clamp(et,-1,1)*.457)/3,1-(Math.floor(mt/3)+.5-is.clamp($,-1,1)*.457)/3)}}},x=function(g,_,v,y,w,T){let E=e[6];n(E);for(let[I,M]of[[-1,-1],[-1,1],[1,1],[1,-1]])E.position.push(_+I*w/2,v,y+M*T/2),E.normal.push(0,1,0),E.color.push(.82,.82,.82),E.uv.push((g%3+.5+I*.461)/3,1-(Math.floor(g/3)+.5+M*.461)/3)},e=yp().map(()=>({position:[],normal:[],color:[],uv:[],index:[]})),i=s.endsWith("t14")||s==="tubefalse"+o1.t14[0],r=i||s==="bodym1"||s==="towerm1"||s==="wheelsm1"||s==="shoesm1",o=i?8:r?7:s==="deck"||s.startsWith("tubetrue")?4:0,a=new i3;t({box:u,shell:c,rod:d,disc:(g,_,v,y,w,T,E=16)=>d(g,[_,v-T/2,y],[_,v+T/2,y],w,w,E),prism:f,pack:p,topPanel:x});let m=new Zu;e.forEach((g,_)=>{if(!g.position.length)return;let v=new me;v.setIndex(g.index);for(let w of["position","normal","color","uv"])v.setAttribute(w,new ae(g[w],w==="uv"?2:3));let y=new s3(v,yp()[_]);y.castShadow=y.receiveShadow=!0,m.add(y)}),Yu.set(s,m)}return Yu.get(s).clone()}function c3(s,t){return ha("tube"+s+t,({rod:e,box:n})=>{let i=(r,o,a,l,c)=>e(c,[0,0,-r],[0,0,-o],a,l,s?48:16);i(0,3.75,.137,.096,ce),i(.03,.59,.212,.175,t),i(.59,1.78,.164,.14,t),i(1.78,1.95,.14,.181,Yt),i(1.95,2.44,.182,.182,t),i(2.44,2.55,.182,.13,ce),i(2.55,3.65,.13,.109,t),i(3.65,3.84,.128,.125,ce),i(3.84,3.85,.084,.084,790545);for(let[r,o]of[[.19,.216],[.54,.196],[.66,.178],[1.31,.165],[1.74,.15],[2,.19],[2.38,.19],[2.62,.141],[3.56,.127],[3.8,.131]])i(r-.028,r+.028,o,o,ce),s&&(i(r-.012,r+.014,o+.002,o+.002,Yt),n(Yt,.025,o,-r,.068,.027,.048),n(Ie,.025,o+.014,-r,.034,.003,.012));if(n(ce,0,.143,-3.715,.095,.062,.144),n(Bi,0,.15,-3.64,.069,.031,.009),s){n(Yt,-.069,.143,-1.16,.014,.016,1.09,.021);for(let r=0;r<6;r++)n(Oi,-.076,.155,-.81-r*.024,.026,.004,.011,.02,0,.49);for(let r=0;r<12;r++)i(.04+r*.033,.061+r*.033,.242-r*.004,.231-r*.004,je)}})}function r1(s,t,e,n,i,r){let o=c3(t,e),a=new r3;return o.position.set(n,i,r),a.position.z=-3.85,o.add(a),s.add(o),{muzzle:a,kick(l,c=0){o.rotation.x=c,o.position.set(n,i-Math.sin(c)*l*.37,r+Math.cos(c)*l*.37)}}}function Mp(){let e=new Zu,n=ha("deck",({box:r,rod:o,disc:a,shell:l,prism:c})=>{let u=(p,x,m,g)=>{a(2501417,p,x+.001,m,g*1.52,.004),a(Yt,p,x+.004,m,g*1.21,.004),a(Ie,p,x+.009,m,g,.009,6),a(ce,p,x+.014,m,g*.46,.002,6)};function d(p,x){let g=new Dr(p.map(_=>new si(..._))).getPoints(14);for(let _=0;_<14;_++)o(_===4||_===11?7563596:je,g[_].toArray(),g[_+1].toArray(),x,x,8)}l(5265239,[[-1.3,3.75,3.6,.54,0,-.49],[-.78,3.56,3.32,.48,0,-.46],[-.697,3.44,3.16,.5,0,-.42]]),l(ce,[[-1.21,1.03,1.32,.14,0,-1.61],[-.678,.962,1.14,.13,0,-1.57]]);let h=(p,x,m,g,_=m)=>o(p,[0,-.888,-x],[0,-.888,-x-g],m,_,48);h(5265239,.76,.381,.59,.351),h(Yt,1.27,.361,.067),h(ce,1.33,.358,.059),h(Ie,1.347,.361,.011),h(7962228,1.389,.347,.304,.318);for(let p=0;p<11;p++){let x=1.675+p*.059,m=.309-.0078*p;h(je,x,m,.029,m+.014),h(4474692,x+.029,m+.014,.03,m-.0078)}h(5265239,1.649,.339,.051),h(Ie,1.686,.34,.006),h(Yt,2.314,.247,.046,.234),h(Ie,2.32,.251,.006),h(ce,1.017,.374,.135,.368),h(Yt,1.026,.375,.111,.371),h(Ie,1.03,.376,.006),h(9735030,1.126,.373,.009);for(let p=0;p<5;p++){let x=.79+p*.042,m=.384-p*.0017;h(3882297,x,m,.019,m+.0065),h(3487282,x+.019,m+.0065,.023,m-.0017)}h(7432535,.995,.385,.018),h(ce,1.14,.377,.024);for(let p of de){let x=p*.145;r(5265239,x,-.549,-1.086,.062,.046,.146,0,0,-p*.42),o(Yt,[x,-.517,-1.14],[x,-.517,-1.034],.012,.012,8),o(11503705,[x,-.517,-1.035],[x,-.517,-1.019],.014,.014,8),r(7427140,x,-.565,-1.235,.016,.023,.165,.028,0,-p*.46)}l(ce,[[-.536,.207,.169,.019,0,-1.083],[-.508,.177,.144,.016,0,-1.083]]),l(5265239,[[-.51,.172,.138,.019,0,-1.083],[-.493,.162,.127,.013,0,-1.083]]);for(let p of de)u(p*.057,-.493,-1.083,.015),o(Yt,[p*.099,-.53,-1.125],[p*.167,-.562,-1.126],.01);r(je,0,-.491,-1.083,.009,.003,.112);for(let p of[1.194,1.58]){let x=p>1.4?-.557:-.526;r(4147270,0,x,-p,.075,.021,.062),o(Yt,[-.048,x+.013,-p],[.048,x+.013,-p],.013)}for(let p of de){l(7962228,[[-.685,.306,.968,.081,p*.385,-1.49],[-.584,.25,.913,.07,p*.375,-1.49],[-.556,.21,.878,.052,p*.372,-1.49]]);let x=p*.357;l(je,[[-.558,.169,.586,.024,x,-1.391],[-.548,.169,.586,.024,x,-1.391]]),l(5265239,[[-.549,.158,.569,.021,x,-1.391],[-.54,.158,.569,.021,x,-1.391],[-.532,.145,.556,.018,x,-1.391]]),r(je,x,-.531,-1.531,.118,.004,.208);for(let m=0;m<8;m++)r(Yt,x,-.523,-1.445-m*.024,.114,.008,.017,-.41);if(r(3355953,x,-.531,-1.249,.11,.005,.211),p<0)for(let m=0;m<5;m++)r(12225859,x,-.527,-1.326+m*.039,.091,.002,.017,0,.24);else{for(let m of de)r(Oi,x-.025+m*.016,-.527,-1.249,.008,.001,.112),r(Oi,x-.025,-.527,-1.249+m*.054,.026,.001,.012);r(Oi,x+.024,-.527,-1.303,.04,.001,.013),r(Oi,x+.031,-.527,-1.246,.009,.001,.114,0,-.158)}for(let m of[-1.388,-1.128])u(x,-.532,m,.009);for(let m of de){let g=x+m*.088;r(4147008,g,-.547,-1.382,.018,.016,.493);for(let _=0;_<6;_++){let v=.007+.024*(.5+.5*Math.sin(_*36+g*9));r(_%3?9999489:7558713,g,-.538,-1.58+_*.076,.005,.003,v,0,_*.092)}}r(je,x,-.558,-1.082,.138,.01,.055),r(5265239,x,-.548,-1.082,.121,.014,.051),o(Yt,[x-.059,-.538,-1.082],[x+.059,-.538,-1.082],.011,.011,10);for(let m of de)r(9143925,x+.043*m,-.538,-1.08,.016,.033,.044);r(6839362,x,-.532,-1.057,.041,.012,.048,-.26),l(ce,[[-.69,.204,.99,.04,p*.55,-1.536],[-.582,.155,.937,.052,p*.551,-1.533]]),l(7962228,[[-.584,.149,.929,.053,p*.551,-1.533],[-.519,.103,.844,.04,p*.535,-1.536],[-.511,.09,.836,.037,p*.535,-1.536]]);for(let m of[-1.86,-1.595,-1.32,-1.188])u(p*.535,-.511,m,.011);r(7370611,p*.503,-.512,-1.52,.004,.005,.65),o(Yt,[p*.235,-.577,-1.407],[p*.235,-.593,-1.639],.023);for(let m of[1.441,1.608])r(5265239,p*.235,-.57,-m,.075,.043,.03),a(Ie,p*.235,-.542,-m,.013,.016,6)}for(let p of de){let x=p*.443;for(let m=0;m<6;m++){let g=-1.828+m*.126;a(ce,x,-.552,g,.029,.009),a(Yt,x,-.545,g,.022,.01),a(Ie,x,-.534,g,.016,.014,6),a(5265239,x,-.526,g,.007,.003,6)}for(let m=0;m<3;m++){let g=p*(.76+m*.402);r(je,g,-.682,-1.26,.394,.042,1.05),r(7962228,g,-.664,-1.26,.381,.055,1.028);for(let _ of de)for(let v of de){let y=g+.15*_,w=-1.26+v*.443;a(5265239,y,-.632,w,.027,.012),a(Ie,y,-.62,w,.019,.02,6)}r(5265239,g,-.643,-1.77,.315,.084,.069),o(Yt,[g-.13,-.589,-1.77],[g+.13,-.589,-1.77],.021)}for(let m=0;m<11;m++)r(5265239,p*.787,-.628,-1.09-.043*m,.242,.024,.028,-.25);for(let m=0;m<2;m++){let g=p*(1.22+m*.19);o(5265239,[g,-.64,-1.61],[g,-.53,-1.74],.019),o(5265239,[g,-.53,-1.74],[g,-.53,-1.99],.019),o(5265239,[g,-.53,-1.99],[g,-.71,-2.01],.019)}}for(let p of de){let x=p*.217;o(9602670,[x,-.555,-1.446],[x,-.554,-1.605],.003,.003,6);for(let m of[-1.448,-1.603])r(Yt,x,-.55,m,.022,.009,.022),a(Ie,x,-.543,m,.006,.006,6)}let f=.86;a(ce,f,-.594,-1.317,.342,.103,32),a(5265239,f,-.532,-1.317,.317,.057,32),l(7962228,[[-.51,.569,.5,.049,f,-1.31],[-.31,.554,.477,.062,f,-1.31],[-.26,.495,.415,.046,f,-1.31]]),l(ce,[[-.261,.491,.412,.042,f,-1.31],[-.253,.489,.411,.041,f,-1.31]]),l(6712421,[[-.253,.485,.406,.04,f,-1.31],[-.242,.469,.391,.036,f,-1.31]]),l(5265239,[[-.241,.225,.229,.034,f,-1.31],[-.234,.215,.218,.029,f,-1.31]]);for(let p of de)u(f+p*.075,-.234,-1.31,.014);for(let p of de){r(ce,f+p*.159,-.241,-1.295,.053,.006,.234);for(let x=0;x<7;x++)r(Yt,f+p*.159,-.235,-1.393+x*.032,.048,.01,.017,-.19)}r(Yt,f,-.231,-1.31,.067,.01,.155),r(je,f,-.225,-1.31,.009,.004,.116),r(ce,f,-.381,-1.063,.469,.176,.039),r(je,f,-.381,-1.04,.432,.151,.021),c(f,-.381,-1.029,.391,.111),r(5265239,f,-.28,-1.085,.531,.042,.247),r(ce,f-.278,-.388,-1.283,.019,.148,.279);for(let p of[-.29,-.464]){o(5328707,[f-.287,p,-1.438],[f-.296,p,-1.085],.012,.012,8);for(let x of[-1.37,-1.164])r(Yt,f-.294,p,x,.031,.033,.016)}r(je,f-.181,-.503,-1.064,.074,.065,.092),o(7761231,[f-.179,-.503,-1.047],[f-.179,-.503,-.988],.03,.025,8),d([[f-.179,-.503,-.989],[.658,-.529,-.963],[.584,-.56,-.985],[.542,-.562,-1.131],[.532,-.561,-1.285]],.012);for(let p=0;p<8;p++)r(Yt,f-.29,-.381,-1.401+p*.034,.023,.144,.013,-.19);r(Yt,f-.292,-.385,-1.113,.021,.146,.05);for(let p of[-.334,-.437])o(ce,[f-.3,p,-1.113],[f-.307,p,-1.113],.018),o(Ie,[f-.307,p,-1.113],[f-.315,p,-1.113],.012,.012,6);for(let p of de){for(let x=0;x<4;x++){let m=f+p*.188,g=-1.439+x*.078;u(m,-.242,g,.012)}r(ce,f+p*.152,-.381,-1.013,.013,.114,.02)}for(let p of de)r(Yt,f+p*.252,-.39,-1.065,.04,.229,.124),o(Ie,[f+p*.25,-.441,-1.01],[f+p*.25,-.441,-.991],.017,.017,6);for(let p=0;p<3;p++){let x=-.826-p*.235,m=-1.47-p*.045;l(ce,[[-.649,.228,.249,.014,x,m],[-.456,.219,.228,.021,x,m]]),r(je,x,-.516,m+.114,.201,.102,.016),c(x,-.512,m+.123,.175,.076),l(5265239,[[-.466,.229,.288,.015,x,m],[-.446,.229,.288,.015,x,m],[-.434,.21,.258,.013,x,m]]);for(let g of de)r(Yt,x+g*.098,-.515,m+.126,.013,.119,.036),u(x+g*.073,-.434,m+.069,.009);r(Ie,x,-.448,m+.144,.186,.004,.003),r(4278596,x,-.431,m-.025,.148,.008,.052)}for(let p=0;p<2;p++){let x=-.629-p*.034;d([[x,-.549,-1.49],[x,-.539,-1.34],[x,-.533,-1.143],[x-.098,-.57,-1.025],[x-.194,-.604,-.949]],.014)}d([[.579,-.491,-1.294],[.527,-.465,-1.237],[.503,-.451,-1.153],[.55,-.465,-1.029],[.65,-.541,-.976]],.013),o(5859682,[.55,-.491,-1.294],[.604,-.491,-1.294],.028,.03,8),o(Yt,[.588,-.491,-1.294],[.63,-.491,-1.294],.037,.037,6),r(ce,-.65,-.584,-1.247,.139,.056,.073);for(let p=0;p<2;p++)a(Ie,-.69+.08*p,-.548,-1.247,.014,.015,6)});e.add(n);let i=r1(e,!0,7962228,0,-.888,-1.943);return e.traverse(r=>{r.castShadow=!1}),{root:e,muzzle:i.muzzle,update(r,o,a){e.position.y=-.025*a,i.kick(a)}}}var o1={m1:[8816508,5988702,7,2.19],t72:[8620401,6383955,6,1.97],t80:[8095353,5463634,6,2.04],t90:[9539441,6120276,6,2.09],t14:[9673605,6910823,7,2.23]};function h3(s,t,e,n){return ha("wheels"+s,({box:i,rod:r})=>{for(let o of de){let a=(l,c,u,d,h=16)=>r(l,[o*c,0,0],[o*u,0,0],d,d,h);a(je,1.288,1.683,n),a(ce,1.678,1.698,n*.89),a(t,1.695,1.712,n*.82),a(e,1.71,1.728,n*.641),a(t,1.72,1.759,n*.337,10),a(Yt,1.753,1.772,n*.155,8),s==="m1"&&(a(4669496,1.755,1.781,n*.229,12),a(9341303,1.781,1.802,n*.17,10),a(e,1.802,1.809,n*.113,8));for(let l=0;l<8;l++){let c=l*ca/4,u=Math.sin(c)*n*.491,d=Math.cos(c)*n*.491;i(ce,o*1.732,u,d,.019,.062,.052,-c),s==="m1"&&(i(Ie,o*1.75,u,d,.026,.033,.03,-c),i(3749938,o*1.715,Math.sin(c+.39)*n*.733,Math.cos(c+.39)*n*.733,.02,.051,.087,-c-.39))}i(Oi,o*1.717,-n*.724,0,.015,.055,.032)}})}function u3(s,t,e){return ha("body"+s,({box:n,disc:i,shell:r,rod:o})=>{r(e,[[.32,2.53,5.72,.12],[.96,2.77,7.26,.19],[1.42,2.72,6.22,.17,0,.41]]),r(t,[[1.31,3.43,6.32,.26,0,.21],[1.47,3.31,5.98,.28,0,.34]]);let a=s==="m1"||s==="t14"?-.433:.433;n(e,0,1.221,-3.093,2.4,.127,1.211,a),n(ce,0,.747,-3.494,2.258,.513,.112,-.59);for(let l=0;l<7;l++){let c=(l-3)*.31;n(l%3?e:t,c,.749,-3.552,.295,.452,.069,-.59),n(Yt,c,.907,-3.699,.255,.044,.054)}n(Yt,0,1.024,-3.672,2.293,.042,.06),r(e,[[1.44,.884,.727,.14,0,-2.055],[1.56,.653,.609,.097,0,-2.027]]);for(let l=-1;l<=1;l++)n(ce,l*.194,1.575,-2.27,.187,.124,.165),n(4880509,l*.194,1.586,-2.357,.136,.057,.016);for(let l=0;l<8;l++)for(let c=0;c<3;c++)n((l+c)%5===0?e:t,(l-3.5)*.299,1.12+c*.15,-3.45+c*.317,.284,.096,.334,a);for(let l of de){let c=1.447*l;if(s==="m1"){for(let h=0;h<3;h++){let f=-3.45+h*.317,p=1.12+h*.15;for(let x=0;x<4;x++){let m=l*(.1495+x*.299);n(4737346,m,p-.011,f-.142,.249,.022,.025,a),n(Yt,m,p+.079,f+.041,.112,.023,.033,a)}}r(ce,[[1.463,.462,.668,.068,l*.823,-2.119],[1.496,.432,.651,.053,l*.823,-2.119]]),r(t,[[1.491,.417,.625,.059,l*.823,-2.119],[1.534,.379,.582,.045,l*.823,-2.119]]);for(let h of de)n(e,l*.823+h*.127,1.555,-2.292,.061,.049,.161),i(Ie,l*.823+h*.127,1.549,-1.927,.026,.029,6),n(4341045,l*.798+h*.097,.814,-3.73,.052,.13,.072),o(Yt,[l*.798+h*.097,.815,-3.742],[l*.798+h*.097,.815,-3.793],.03,.03,8);o(Yt,[l*.68,1.59,-2.303],[l*.968,1.59,-2.303],.018,.018,8);for(let h=0;h<4;h++)n(e,c-.183+h*.123,.873,-3.713,.025,.35,.026,.096);n(5458490,l*1.708,.169,0,.134,.096,5.364)}n(ce,c,.963,0,.589,.218,5.99),n(je,c,.132,0,.591,.151,5.43);for(let h of de){let f=h*2.983;n(je,c,.457,f,.592,.157,.975,-h*.752),o(ce,[c-.262,.71,f],[c+.262,.71,f],.353,.353,14),o(Yt,[l*1.706,.71,f],[l*1.743,.71,f],.252,.252,12),o(e,[l*1.738,.71,f],[l*1.766,.71,f],.163,.163,8);for(let p=0;p<6;p++){let x=.086+p*.124,m=h*(2.71+p*.131);if(n(Yt,c,x,m,.613,.047,.111,-h*.752),s==="t14"&&h<0)for(let g of de)n(4277055,c+g*.127,x-.022,m-.021,.229,.037,.098,.752),n(p%3===1?8684406:7368547,c+g*.127,x-.037,m-.035,.208,.018,.033,.752,g*.19),n(7829612,c+g*.281,x-.016,m-.017,.066,.052,.142,.752)}}if(n(e,c,1.204,0,.739,.208,6.946),n(t,c,1.22,-3.41,.749,.128,.62,.36),s==="t14"){r(5132617,[[.702,.528,.064,.031,c,-3.624],[.751,.616,.073,.029,c,-3.653],[1.085,.629,.078,.022,c,-3.665]]),o(Yt,[c-.281,1.047,-3.716],[c+.281,1.047,-3.716],.025,.025,8);for(let h=-2;h<=2;h++){let f=c+h*.09;n(6579804,f,.896,-3.699,.026,.244,.021,-.035,0,-l*.105),h%2===0&&o(e,[f-.032,1.047,-3.716],[f+.032,1.047,-3.716],.033,.033,8)}n(3750451,c,.756,-3.691,.558,.037,.023,-.3)}else n(je,c,.873,-3.662,.628,.473,.084,.096);n(Yt,c,1.094,-3.718,.635,.048,.046);for(let h of de)n(e,c+h*.25,.903,-3.704,.042,.372,.039,.096),n(Ie,c+h*.25,1.084,-3.75,.06,.052,.026),o(Yt,[l*.798+h*.088,.818,-3.714],[l*.798+h*.068,.621,-3.719],.03,.033,7);o(Yt,[l*.798-.074,.621,-3.719],[l*.798+.074,.621,-3.719],.034,.034,7),o(Ie,[l*.798-.132,.818,-3.714],[l*.798+.132,.818,-3.714],.036,.036,8);for(let h=0;h<8;h++){let f=(h-3.5)*.824,p=s==="t72"?.478:s==="t14"?.777:.619;if(n(h===6?e:t,l*1.764,1.31-p/2,f,.137,p,.802),n(e,l*1.837,1.253,f,.033,.062,.75),s==="t90"||s==="t80")for(let x of de)n(h%3===0?e:t,l*1.859,1.048,f+x*.19,.078,.32,.357,0,0,-l*.199);for(let x of de)n(Yt,l*1.847,1.243,f+x*.294,.029,.092,.08);if(s==="m1"){let x=[7368543,8750194,6909796,7566955][h%4];if(h<6){r(x,[[.722,.088,.728,.029,l*1.854,f],[.808,.133,.782,.035,l*1.862,f],[1.127,.126,.782,.03,l*1.861,f],[1.224,.078,.746,.026,l*1.845,f]]),n(e,l*1.934,.919,f,.018,.039,.68),n(5328192,l*1.877,.711,f,.074,.058,.698);for(let m=0;m<3;m++){let g=(h*13+m*7)%11;n(m===1?8944997:10131593,l*1.945,.931,f-.288+m*.2+g*.009,.005,.009,.028+g*.006)}if(h===2){let m=l*1.928;for(let g of de)n(Oi,m,1.032,f+l*(.105+g*.056),.012,.149,.024),n(Oi,m,1.032+g*.077,f+l*.105,.012,.022,.11);n(Oi,m,1.106,f-l*.096,.012,.022,.138),n(Oi,m,1.03,f-l*.116,.012,.16,.025,-l*.391)}}for(let m of de)n(ce,l*1.844,1.288,f+m*.252,.081,.084,.133),o(Yt,[l*1.866,1.319,f+m*.252-.071],[l*1.866,1.319,f+m*.252+.071],.028,.028,7),h<6&&o(Ie,[l*1.925,1.056,f+m*.29],[l*1.946,1.056,f+m*.29],.025,.025,6);h>5&&n(ce,l*1.842,.803,f,.015,.064,.688)}if(h===6){let x={m1:2,t72:1,t80:2,t90:3,t14:4}[s];for(let m=0;m<x;m++)n(s==="m1"?Oi:12885337,l*1.841,1.047,f-.242+m*.137,.018,.287,.076)}}if(n(ce,c,1.314,-3.562,.454,.212,.264),n(Kg,c,1.314,-3.702,.262,.104,.022),n(t,c,1.431,-3.591,.489,.041,.346),s==="t14"){for(let h of de){let f=c+h*.192;o(e,[f,1.214,-3.67],[f,1.422,-3.794],.025,.018,6),o(Ie,[f,1.422,-3.794],[f,1.451,-3.564],.016,.013,6)}o(Ie,[c-.204,1.422,-3.794],[c+.204,1.422,-3.794],.017,.017,8),n(Yt,c,1.257,-3.729,.329,.02,.035),n(Yt,c,1.309,-3.731,.019,.109,.027);for(let h=0;h<4;h++){let f=l*(.1495+h*.299);n(e,f,1.1,-3.593,.268,.035,.046,a),n(Ie,f,1.107,-3.613,.154,.012,.018,a),o(Ie,[f,.9,-3.722],[f,.9,-3.747],.026,.023,6)}n(e,l*1.173,1.318,-3.087,.049,.07,1.093,a);for(let h of de)n(Yt,l*.67+h*.081,1.316,-3.179,.049,.056,.143,a)}n(ce,c,1.149,3.478,.413,.213,.174);for(let h of de)n(Yt,c+h*.148,1.309,-3.716,.024,.191,.035),n(jg,c+h*.089,1.167,3.567,.155,.081,.042);n(je,c,.811,3.393,.571,.476,.056,-.14),n(e,c,1.436,2.846,.522,.164,.847),n(t,c,1.551,2.846,.558,.069,.877);for(let h of de)n(ce,c,1.534,2.846+h*.258,.568,.129,.061);n(ce,l*.649,1.047,3.624,1.126,.47,.145);let u=s==="m1"?11:6;for(let h=0;h<u;h++)n(h%3?Yt:e,l*.646,.866+h*.414/u,3.706,1.063,.17/u,.089,.36);if(s==="m1"){for(let h of de)n(e,l*.646+h*.374,1.045,3.757,.024,.431,.046);n(je,l*1.441,.904,3.526,.461,.24,.044),n(e,l*1.444,1.244,3.597,.432,.024,.165);for(let h=-2;h<=2;h++)n(Yt,l*1.444+h*.075,1.166,3.596,.012,.133,.017);n(14849102,l*1.653,1.17,3.578,.045,.064,.021);for(let h of de)n(Yt,l*1.45+h*.166,.856,3.478,.044,.39,.056,-.14);n(Yt,l*1.45,.702,3.456,.434,.049,.044)}for(let h=0;h<4;h++){let f=l*(.224+h*.272);n(e,f,1.364,3.595,.235,.115,.082),o(Ie,[f,1.365,3.63],[f,1.365,3.666],.038,.038,6)}for(let h=0;h<9;h++){let f=p=>[l*(1.222-p*.135),.932-.293*Math.sin(p*ca/18),3.785];if(s==="m1")for(let p=0;p<3;p++){let x=m=>{let[g,_,v]=f(m),y=p*2*ca/3+l*m*1.48;return[g,_+.026*Math.cos(y),v+.026*Math.sin(y)]};o(p===1?7564121:Yt,x(h),x(h+1),.022,.022,6)}else o(Yt,f(h),f(h+1),.033)}n(e,l*1.194,.965,3.736,.149,.211,.12),o(Ie,[l*1.113,.979,3.808],[l*1.272,.979,3.808],.034),o(e,[l*.798,.818,-3.473],[l*.798,.818,-3.721],.084),n(ce,l*.57,1.487,2.68,.926,.042,1.151);let d=s==="m1"?22:12;for(let h=0;h<d;h++)n(h%4?e:Yt,l*.57,1.524,2.177+h*1.092/d,.943,.047,.588/d,.38);if(s==="m1"){for(let h=-2;h<=2;h++)n(Yt,l*.57+h*.231,1.561,2.686,.017,.028,1.135);for(let h of de)n(e,l*.57,1.548,2.68+h*.563,.956,.069,.043),n(ce,l*1.421,1.596,2.846+h*.279,.482,.038,.037);l>0&&r(Yt,[[1.46,.176,1.12,.025,0,2.702],[1.57,.131,1.051,.026,0,2.702]]);for(let h=0;h<4;h++){let f=2.21+h*.32;i(ce,l*1.082,1.483,f,.039,.026,8),i(Ie,l*1.082,1.506,f,.025,.019,6)}for(let h=0;h<3;h++){let f=-2.38+h*1.78;n(e,l*1.571,1.46,f,.257,.086,1.58);for(let p of de)n(Yt,l*1.586,1.506,f+p*.604,.227,.03,.048)}}if(s==="t72"||s==="t80"){o(e,[l*.128,1.232,3.63],[l*1.2,1.232,3.63],.255);for(let h of[.314,1.021])o(ce,[l*h,1.232,3.63],[l*(h+.054),1.232,3.63],.264)}}i(ce,0,1.505,0,1.217,.095,24)})}function f3({shell:s,box:t,disc:e,rod:n,pack:i,topPanel:r},o,a){let l=(d,h,f)=>{e(ce,d,.408,h,f+.041,.09,24),e(a,d,.466,h,f+.025,.049,24),e(je,d,.498,h,f,.022,24),e(o,d,.516,h,f-.019,.033,24);for(let p of de)t(Yt,d+p*.082,.556,h+.077,.029,.052,.027),t(a,d+p*.151,.544,h-.22,.074,.069,.132),n(Yt,[d+p*.151-.055,.577,h-.216],[d+p*.151+.055,.577,h-.216],.028,.028,8);n(Ie,[d-.102,.58,h+.077],[d+.102,.58,h+.077],.013,.013,8)};l(-.615,.316,.321),l(.527,.232,.342);for(let d=-3;d<=3;d++){let h=d*.442,f=.527+Math.sin(h)*.37,p=.232+Math.cos(h)*.37;t(a,f,.514,p,.155,.112,.093,0,h),t(Bi,f+.049*Math.sin(h),.522,p+.049*Math.cos(h),.115,.045,.014,0,h),t(Yt,f,.572,p,.154,.016,.115,0,h)}let c=.748,u=-.556;e(ce,c,.437,u,.31,.139,24),e(o,c,.513,u,.289,.075,24),e(Yt,c,.562,u,.242,.033,24),e(je,c,.593,u,.211,.039,24),s(a,[[.61,.462,.414,.098,c,u],[.706,.524,.481,.105,c,u],[.923,.484,.482,.088,c,u-.01],[.982,.382,.411,.058,c,u-.025]]),t(ce,c,.799,u-.24,.346,.24,.053);for(let d of de)n(Yt,[c+d*.079,.802,u-.263],[c+d*.079,.802,u-.292],.077,.075,16),n(Bi,[c+d*.079,.802,u-.293],[c+d*.079,.802,u-.298],.056,.056,16),t(o,c+d*.213,.805,u-.093,.042,.274,.466,.08);t(o,c,.948,u-.142,.464,.036,.427,.09),t(ce,c,.783,u+.239,.286,.146,.021);for(let d=0;d<5;d++)t(Yt,c,.73+d*.027,u+.252,.268,.012,.034,.3);e(a,-.933,.423,-.147,.24,.123,20),e(ce,-.933,.509,-.147,.19,.067);for(let d of de)t(a,-.933+d*.096,.646,-.178,.034,.264,.199,.21),n(Yt,[-.933+d*.099,.717,-.192],[-.933+d*.137,.717,-.192],.055,.055,10),t(o,-.933+d*.158,.768,-.398,.211,.251,.038,.2,-d*.24);t(ce,-.933,.744,-.193,.13,.135,.637),t(Yt,-.933,.821,-.235,.095,.037,.368),t(a,-1.151,.672,-.153,.204,.256,.334),t(o,-1.151,.801,-.153,.228,.031,.357),t(9863516,-1.044,.779,-.214,.123,.045,.082),n(ce,[-.933,.744,-.494],[-.933,.744,-1.504],.044,.024,12);for(let d=0;d<8;d++)n(Yt,[-.933,.744,-.52-d*.044],[-.933,.744,-.543-d*.044],.051,.05,8);n(Yt,[-.933,.744,-1.49],[-.933,.744,-1.602],.038,.035,10),t(ce,-.124,.393,-.687,.573,.053,.744),r(7,-.124,.421,-.687,.514,.689);for(let d of de)t(a,-.124+d*.145,.43,-.687,.022,.02,.728);t(a,.024,.436,.226,.315,.117,.53),r(8,.024,.497,.226,.301,.516),s(a,[[-.314,2.468,.963,.166,0,1.694],[-.112,2.873,1.159,.187,0,1.689],[.333,2.66,1.157,.144,0,1.656]]);for(let d=-1;d<=1;d++){let h=d*.672;t(ce,h,.391,1.251,.656,.038,.907),s(o,[[.402,.637,.886,.05,h,1.251],[.441,.591,.84,.044,h,1.251]]);for(let f of de)t(a,h+f*.209,.454,1.585,.126,.03,.106),e(Ie,h+f*.209,.476,1.585,.025,.022,6),t(Yt,h+f*.194,.452,.896,.114,.026,.045)}t(ce,0,-.207,2.332,2.643,.071,.493);for(let d=0;d<10;d++)t(Yt,(d-4.5)*.273,-.15,2.568,.024,.119,.021);for(let d of[-.124,.112,.303])n(Yt,[-1.363,d,2.574],[1.363,d,2.574],.021,.021,8);for(let d=-3;d<=3;d++)n(a,[d*.441,-.226,2.563],[d*.441,.313,2.563],.019,.019,8);i(3,-.993,.081,2.352,.668,.555,.486,-.067),i(4,-.372,.033,2.367,.558,.466,.45,.024),i(5,.114,.089,2.369,.412,.559,.459,-.05),i(2,.803,.078,2.366,.956,.514,.434,.073),i(0,-.579,.417,2.065,1.226,.255,.397,-.026);for(let d of[-1.006,-.224])t(4603441,d,.544,2.065,.057,.027,.331),t(4603441,d,.446,2.237,.057,.199,.029),t(9535322,d,.469,2.254,.073,.041,.017);for(let d of de){let h=1.625*d;for(let p of[-.139,.168,.309])n(Yt,[d*1.337,p,2.573],[h,p,1.936],.021,.021,8),n(Yt,[h,p,1.936],[h,p,.807],.021,.021,8);for(let p=0;p<4;p++)n(a,[h,-.165,.832+p*.362],[h,.313,.832+p*.362],.018,.018,7);i(d<0?6:1,d*1.465,.137,1.549,.37,.569,.85,.022*d),i(d<0?4:5,d*1.551,.122,.882,.334,.47,.447,-d*.06);for(let p of[1.312,1.771])t(ce,d*1.652,.172,p,.019,.428,.052),t(4999225,d*1.461,.416,p,.333,.03,.054),t(9602666,d*1.668,.233,p,.032,.057,.075);let f=d*1.159;e(ce,f,.368,1.862,.086,.118),e(Yt,f,.44,1.862,.056,.041);for(let p=0;p<5;p++)e(a,f,.476+p*.021,1.862,.043-p*.003,.015,8);n(ce,[f,.552,1.862],[f+d*.162,d>0?1.941:1.633,2.11],.012,.005,6),s(o,[[-.328,.937,1.313,.208,d*1.089,-1.06],[-.086,1.168,1.569,.224,d*1.076,-1.099],[.051,1.151,1.537,.217,d*1.077,-1.091],[.358,.909,1.251,.178,d*1.014,-.955]]),t(a,d*1.07,.194,-1.765,.697,.353,.059,.667),t(8421232,d*1.07,.195,-1.793,.654,.316,.034,.667),t(ce,d*1.07,-.032,-1.88,.704,.038,.029);for(let p of de){let x=d*1.07+p*.251;t(Yt,x,.094,-1.881,.086,.046,.053,.667),n(Ie,[x,.094,-1.886],[x,.105,-1.906],.025,.025,6),n(Yt,[x,.297,-1.723],[x,.312,-1.746],.022,.022,6)}t(a,d*1.65,-.025,-1.04,.056,.202,.661);for(let p=0;p<3;p++){let x=-.47+p*.431;s(p===1?a:o,[[-.294,.275,.416,.046,d*1.571,x],[-.05,.32,.422,.047,d*1.605,x],[.189,.264,.412,.038,d*1.571,x],[.318,.195,.392,.039,d*1.488,x]]),t(Yt,d*1.752,-.051,x,.021,.037,.391);for(let m of de)n(Ie,[d*1.698,.133,x+m*.143],[d*1.723,.133,x+m*.143],.021,.021,6)}for(let p=0;p<5;p++){let x=-1.053+p*.127;n(ce,[d*1.397,.141,x],[d*1.684,.407,x-.147],.061,.062,10),n(Yt,[d*1.68,.405,x-.146],[d*1.7,.427,x-.158],.067,.066,10)}for(let p=0;p<5;p++){let x=.056+p*.341;e(Yt,d*1.162,.385,x,.033,.029,8),e(Ie,d*1.162,.408,x,.018,.017,6)}t(a,d*1.216,.382,.375,.097,.056,.826);for(let p of[.134,.624])n(Yt,[d*1.207,.389,p],[d*1.207,.485,p],.014,.014,7);n(Ie,[d*1.207,.485,.134],[d*1.207,.485,.624],.014,.014,7)}}function d3(s,t,e,n){let i=s==="m1",r=s==="t14",o=s==="t72"||s==="t80";return ha("tower"+s,a=>{let{shell:l,box:c,disc:u,rod:d}=a,h=r?.466:i?.38:.345;if(u(e,0,1.605-n,0,1.267,.15,24),o){d(e,[0,1.6-n,0],[0,-.036,0],1.336,1.451,24),d(t,[0,-.036,0],[0,h,0],1.453,.978,24);for(let m of de)for(let g=0;g<8;g++){let _=.341+g*.224;for(let v=0;v<(s==="t80"?2:1);v++){let y=1.466-v*.112;c(g%4===2?e:t,m*y*Math.sin(_),-.053+v*.226,-y*Math.cos(_),.312,.291,.384,.35,-m*_),c(Yt,m*(y+.193)*Math.sin(_),-.093+v*.226,-(y+.193)*Math.cos(_),.282,.068,.024,.35,-m*_),v===0&&g<6&&c(e,m*y*Math.sin(_),.152,-y*Math.cos(_),.302,.086,.306,.54,-m*_)}}}else if(r){l(ce,[[1.58-n,2.22,2.77,.396],[-.21,2.524,3.165,.556],[.348,1.6,2.793,.36]]),l(t,[[-.29,2.694,3.314,.562],[-.071,2.71,3.358,.576],[h,1.862,2.753,.395,0,.109]]);for(let m of de){c(ce,m*1.094,.217,-.443,.067,.199,.821,0,0,m*.62),l(e,[[-.525,.715,1.011,.151,m*.777,-.971],[-.301,.973,1.35,.214,m*.855,-1.065]]),l(t,[[-.281,.98,1.344,.199,m*.856,-1.081],[-.118,1.054,1.408,.237,m*.894,-1.105],[-.067,1.031,1.384,.226,m*.884,-1.103],[.39,.655,.954,.162,m*.717,-.91]]),c(Ie,m*.824,-.093,-1.811,.499,.026,.026,.24),c(e,m*.819,-.209,-1.797,.612,.076,.046,.264);for(let g of de){let _=m*(.824+g*.234);d(Ie,[_,-.207,-1.815],[_,-.207,-1.844],.022,.022,6)}c(e,m*.776,.187,-1.6,.489,.221,.112,.728,-m*.104),c(ce,m*.776,.202,-1.657,.402,.148,.066,.728,-m*.104),c(Bi,m*.776,.211,-1.685,.336,.101,.039,.728,-m*.104),c(8692896,m*.776,.25,-1.67,.314,.014,.019,.728,-m*.104),c(Yt,m*.776,.292,-1.617,.49,.029,.182,.12,-m*.104),c(e,m*.769,.215,-1.709,.027,.144,.032,.728,-m*.104),c(Yt,m*.367,.016,-1.827,.046,.591,.051,.102);for(let g of de)d(Ie,[m*.366,g*.215,-1.828],[m*.366,g*.215,-1.877],.029,.029,6)}}else if(i)l(e,[[1.559-n,2.531,3.285,.396,0,.125],[-.109,3.343,3.927,.629,0,.184],[.021,3.338,3.973,.637,0,.188],[.342,2.885,3.474,.467,0,.239]]),l(t,[[.333,2.837,3.328,.414,0,.228],[.38,2.736,3.18,.372,0,.23]]);else{l(e,[[1.551-n,3.09-.45,3.327,.422,0,.151],[-.094,3.09,3.949,.712,0,.187],[h,3.09-.461,3.361,.531,0,.277]]);for(let g of de){c(t,g*.994,.017,-1.319,1.317,.628,.841,.314,-g*.397),c(e,g*.974,.313,-1.196,1.262,.066,.737,.314,-g*.397);for(let _=0;_<5;_++)c(t,g*(.526+_*.223),.117,-1.814+_*.091,.204,.492,.202,.53,-g*.397);c(t,g*(3.09/2-.128),-.015,.37,.288,.585,1.836);for(let _=0;_<3;_++)c(e,g*(3.09/2+.018),.045,-.208+_*.58,.049,.391,.531)}}if(c(ce,0,-.002,-1.366,.804,.75,.917),c(t,0,-.011,-1.566,.676,.638,.797,.107),d(je,[0,0,-1.776],[0,0,-2.073],.33,.246,16),i){f3(a,t,e);return}let f=o?1.353:r?1.536:2.004;c(e,0,-.017,f,2.261,.562,.638);for(let m=0;m<5;m++)c(t,(m-2)*.445,.01,f+.114,.428,.489,.495),c(ce,(m-2)*.445,.012,f+.364,.071,.451,.014),c(Yt,(m-2)*.445,.174,f+.39,.134,.066,.038);for(let m of[-.21,.128,.318])c(Yt,0,m,f+.453,2.452,.039,.036);for(let m=-3;m<=3;m++)c(e,m*.398,.056,f+.439,.038,.573,.058);if(!o)for(let m=0;m<3;m++){let g=(m-1)*.582;c(ce,g,h+.012,1.204,.567,.049,.726),c(t,g,h+.044,1.204,.532,.029,.68);for(let _ of de)c(Yt,g+_*.194,h+.067,1.405,.085,.036,.139)}for(let m of de){let g=m*(r?1.16:1.45);l(e,[[.006,.461,.742,.042,g*.907,f-.45],[.354,.42,.665,.045,g*.907,f-.45]]),c(t,g*.907,.374,f-.45,.459,.055,.71);for(let _ of de)c(ce,g*.907,.209,f-.45+_*.215,.468,.404,.052);d(Yt,[g*.84,.31,f-.095],[m*1.209,.31,f+.455],.022,.022,6),o&&(c(e,m*1.244,.25,.447,.411,.289,.864,0,m*.265),c(t,m*1.235,.398,.447,.425,.05,.882,0,m*.265));for(let _=0;_<4;_++){let v=-.741+.149*_;d(ce,[g*.93,.011,v],[g*1.139,.312,v-.135],.069),d(Yt,[g*1.137,.31,v-.134],[g*1.152,.332,v-.143],.074)}if(d(e,[m*.939,.216,f],[m*1.003,.561,f],.042,.025),d(ce,[m*1.003,.555,f],[m*1.151,m>0?1.888:1.399,f+.233],.013,.006,5),!r){u(ce,m*.565,h,.239,.404,.102),u(t,m*.565,h+.072,.239,.364,.079),c(Yt,m*.565,h+.133,.239,.225,.067,.042);for(let _=0;_<5;_++){let v=(_-2)*.612;c(ce,m*.565+Math.sin(v)*.333,h+.151,.239+Math.cos(v)*.333,.154,.095,.083,0,v),c(Bi,m*.565+Math.sin(v)*.378,h+.157,.239+Math.cos(v)*.378,.115,.049,.012,0,v)}}}let p=r?.369:.611;u(e,p,h+.163,-.443,.262,.33,12),c(t,p,h+.381,-.443,.456,.32,.422),c(ce,p,h+.381,-.658,.379,.239,.045),c(Bi,p,h+.383,-.687,.31,.162,.023),c(e,p,h+.554,-.461,.487,.048,.512);for(let m of de)c(Yt,p+m*.197,h+.395,-.675,.036,.278,.088),c(e,p+m*.233,h+.362,-.442,.029,.153,.242);if(c(Yt,p,h+.39,-.709,.022,.191,.028),c(8690588,p,h+.454,-.698,.302,.018,.008),r){for(let m of de){let g=p+m*.082,_=m<0?.081:.06;d(Yt,[g,h+.38,-.698],[g,h+.38,-.737],_,_,12),d(ce,[g,h+.38,-.738],[g,h+.38,-.754],_*.87,_*.87,12),d(Bi,[g,h+.38,-.755],[g,h+.38,-.763],_*.7,_*.64,12),c(10139055,g-.012,h+.401,-.766,_*.47,.011,.008)}c(e,-.571,h+.382,.214,.149,.21,.188)}let x=h+(r?.574:.374);u(ce,-.571,h+.193,.237,.125,.348),c(e,-.571,x,.184,.207,.187,.731),c(t,-.782,x-.046,.196,.253,.312,.367),c(Yt,-.79,x+.119,.196,.274,.042,.392),c(ce,-.57,x+.153,.216,.157,.126,.226),c(Bi,-.57,x+.156,.098,.114,.073,.015),d(ce,[-.571,x,-.171],[-.571,x,-1.235],.046,.029,8),d(Yt,[-.571,x,-1.233],[-.571,x,-1.346],.047,.047,8)})}function $u(s="m1"){let[t,e,n,i]=o1[s],r=new Zu,o=new Zu;o.position.y=i,o.add(d3(s,t,e,i)),r.add(u3(s,t,e),o);let a=n===6?.423:.37,l=Array.from({length:n},(h,f)=>{let p=h3(s,t,e,a);return p.position.set(0,a+.06,4.65*(f/(n-1)-.5)),r.add(p),p}),c=r1(o,!1,t,0,0,-1.928),u=ha(s==="m1"?"shoesm1":"shoes",({box:h})=>{for(let f of de)for(let p=-14;p<=14;p++)h(Yt,f*1.447,.039,p*.18,.623,.078,.136),s==="m1"&&(h(5131074,f*1.764,.077,p*.18,.052,.099,.157),h(4341558,f*1.723,.03,p*.18,.119,.06,.165),h(Ie,f*1.792,.079,p*.18,.016,.049,.056))});r.add(u);let d=[];return r.traverse(h=>{h.material===yp()[2]&&d.push(h)}),{root:r,turret:o,muzzle:c.muzzle,update(h,f,p,x,m){u.position.z=(u.position.z+f*h)%.18;for(let g of l)g.rotation.x-=f*h/a;c.kick(p,m);for(let g of d)g.visible=x<1}}}var a1=window.ironPack.image("fx.webp");var l1=window.ironPack.image("combustion.webp");var c1=!0,Xt=Math.random,Sp=Math.PI*2,bp=new L(0,1,0),wp=9800831,h1=16747301,Ju=16768913;function u1(s,t,e,n,i){let r=e==="port"||e==="tunnel",o=e==="snow",a=r?11255752:o?15135226:e==="dunes"?13740919:wp,l=new en,c=new Di(i).load(a1),u=new we,d=new Gt,h=new L,f=t?new Di(i).load(l1):null;f&&(f.colorSpace=Ve),c.colorSpace=Ve,s.add(l);let p=t?384:168;function x(V,K,bt=!0){let It=new En(V,K,p);return It.instanceMatrix.setUsage(Ec),It.frustumCulled=!1,It.count=0,bt&&(It.setColorAt(0,d),It.instanceColor.setUsage(Ec)),l.add(It),It}function m(V){let K=V!==2,bt=t&&(V===1||V===2),It=new Ue({map:bt?f:c,transparent:!0,depthWrite:!1,fog:!K,blending:K?ui:Ri,toneMapped:!K});It.customProgramCacheKey=()=>(K?"incandescent":"smoke")+(bt?"-atlas":""),It.onBeforeCompile=k=>{k.vertexShader=`attribute float opacityFactor; varying float fade;
`+k.vertexShader.replace("#include <begin_vertex>",`fade=opacityFactor;
#include <begin_vertex>`),k.fragmentShader=`varying float fade;
`+k.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=fade;
#include <opaque_fragment>`),bt&&(k.vertexShader=`attribute vec2 tileOrigin;
`+k.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=tileOrigin+(vMapUv*.968+.016)/3.;`)),K||(k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`
        float vapor=texture2D(map,vMapUv).r;
        float soot=1.-smoothstep(.052,.16,diffuseColor.r);
        diffuseColor.a*=smoothstep(.001,mix(.31,.085,soot),vapor);
        diffuseColor.rgb*=.55+vapor*1.45;
      `))};let A=new We(1,1),b=A.attributes.uv;if(bt)A.setAttribute("tileOrigin",new zn(new Float32Array(p*2),2));else for(let k=0;k<b.count;k++)b.setXY(k,V%2*.5+.006+b.getX(k)*.488,(V<2?.506:.006)+b.getY(k)*.488);A.setAttribute("opacityFactor",new zn(new Float32Array(p),1));let q=x(A,It);return q.renderOrder=K?5:4,q}let g=m(2),_=m(1),v=m(0),y=m(3),w=x(new Je,new Le({roughness:.87})),T=x(new Je,new Ue({toneMapped:!1})),E=[g,_,v,y,w,T],I={value:0},M=[],S=new WeakMap,D,H,W,tt;if(t){let It=function(A,b,q,k){A.setAttribute("opacityFactor",new zn(new Float32Array(p),1));let B=new Ye({transparent:!0,depthWrite:!1,blending:k?ui:Ri,uniforms:{field:{value:D},clock:I},polygonOffset:!k,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
          attribute float opacityFactor;
          uniform float clock;
          varying float fade;
          varying vec2 st;
          varying vec3 pos,base;
          void main(){
            st=uv;fade=opacityFactor;base=instanceMatrix[3].xyz;
            vec4 world=instanceMatrix*vec4(position,1.);
            ${b}
            pos=world.xyz;
            gl_Position=projectionMatrix*viewMatrix*world;
          }`,fragmentShader:`
          varying float fade;
          varying vec2 st;
          varying vec3 pos,base;
          uniform float clock;
          uniform sampler2D field;
          float noiseAt(vec2 q){return texture2D(field,q/128.).r;}
          void main(){
            ${q}
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}),X=x(A,B,!c1);return X.renderOrder=k?5:2,E.push(X),X},V=[new Je(1.02,.105,.632),new Je(.417,.092,.632).rotateZ(-.31).translate(.689,-.061,0),new qn(.064,.064,.641,8).rotateX(Math.PI/2).translate(-.499,.024,0)];for(let A of[-1,1]){V.push(new Je(.814,.045,.055).translate(.02,.066,A*.224));for(let b of[-.34,.365])V.push(new qn(.033,.033,.033,6).translate(b,.104,A*.224))}let K=Ic(V);for(let A of V)A.dispose();tt=x(K,new Le({roughness:.59,metalness:.48})),tt.name="shed-armour",E.push(tt);let bt=Uint8Array.from({length:16384},()=>Xt()*256);D=new Tn(bt,128,128,Hr),D.wrapS=D.wrapT=Bn,D.magFilter=D.minFilter=Ge,D.needsUpdate=!0,H=It(new qn(1,1,1,16,7,!0).translate(0,.5,0),`
      world.x+=uv.y*uv.y*.74;
    `,`
      if(fade<.005)discard;
      float h=st.y;
      vec2 dir=normalize(cameraPosition.xz-base.xz);
      vec2 centre=base.xz+vec2(h*h*.74,0.);
      vec2 across=pos.xz-centre;
      across-=dir*dot(across,dir);
      float drift=clock*2.1;
      vec3 light=vec3(0.);
      for(int i=0;i<4;i++){
        vec2 r=across+dir*(float(i)-1.5)*.48;
        vec2 q=centre+r;
        vec2 advect=vec2(q.x+.8*q.y,pos.y-drift);
        float curl=noiseAt(advect*vec2(1.8,.94)+q.y*.72);
        vec2 warp=vec2(curl-.5,sin(7.*curl+q.y+clock)*.41);
        float strand=noiseAt((advect+warp*.65)*vec2(5.6,1.75)+vec2(q.y,-clock*.92));
        float fine=noiseAt(advect*vec2(13.,5.)+warp*3.4-clock*1.6);
        float radial=length(r+warp*(.22+h*.43));
        float density=.96-.88*h-radial+.72*(curl-.5)+.56*(strand-.5)+.25*(fine-.5);
        float gas=smoothstep(.015,.4,density)*(1.-smoothstep(.76,1.,h));
        gas*=1.-smoothstep(.83,1.17,length(r));
        vec3 hot=mix(vec3(.48,.013,.001),vec3(2.05,.25,.008),smoothstep(.09,.65,density));
        hot+=vec3(1.45,.97,.17)*smoothstep(.72,1.12,density+fine*.22);
        light+=hot*gas*.43;
      }
      gl_FragColor=vec4(light,fade);
    `,!0),H.name="wreck-plumes",W=It(new We(1,1).rotateX(-Math.PI/2),"",`
      float grain=noiseAt(pos.xz*7.);
      float a;
      if(fade<0.){
        float r=length(st-.5)*2.+.26*(noiseAt(pos.xz*1.7)-.5);
        a=(1.-smoothstep(.36,.99,r))*(.64+.32*grain);
      }else{
        float lateral=abs(st.x-.5)*2.;
        float cleat=abs(fract(st.y*5.+lateral*.28)-.5);
        a=(1.-smoothstep(.77,.99,lateral))*(.41+.59*smoothstep(.07,.19,cleat))*(.66+.34*grain);
      }
      gl_FragColor=vec4(vec3(.022,.019,.017),a*abs(fade));
    `,!1)}function xt(V,K){let bt=n[Math.round(K/9)+10]?.[Math.round(V/9)+10];return bt==="."||bt==="F"}function ot(V,K,bt,It,A,b,q){M.length>=p&&M.shift(),M.push({x:V,z:K,yaw:bt,width:It,length:A,opacity:b,life:q,age:0})}function At(V){let K=S.get(V);if(!K){K={x:V.x,z:V.z},S.set(V,K);return}let bt=V.x-K.x,It=V.z-K.z,A=Math.hypot(bt,It);if(A<1.28)return;let b=Math.atan2(bt,-It);if(A<3)for(let q of[-1,1]){let k=(V.x+K.x)/2+q*1.57*Math.cos(b),B=(V.z+K.z)/2+q*1.57*Math.sin(b);xt(k+bt*.5,B+It*.5)&&xt(k-bt*.5,B-It*.5)&&ot(k,B,b,.71,A+.045,o?.38:e==="dunes"?.34:r?.16:.23,o?19:r?7:13)}K.x=V.x,K.z=V.z}let nt=Array.from({length:t?3:1},()=>{let V=new Zn(16746296,0,18,1.75);return l.add(V),V}),Y=t?new Zn(16738076,0,11,1.8):null;Y&&l.add(Y);let lt=0,Bt=0,kt=[],ie=[];function Kt(V,K,bt,It){let A=nt[lt++%nt.length];A.position.set(V,K,bt),A.intensity=It}function Vt(V,K,bt,It,A,b,q,k,B,X,z=1,G=0){kt.length>=p*2&&kt.shift();let dt={mesh:V,x:K,y:bt,z:It,vx:A,vy:b,vz:q,size:k,life:B,tint:X,alpha:z,gravity:G,age:0,angle:Xt()*Sp};return t&&V===g&&(dt.tile=bt<.42?Xt()<.69?6:7:B>1.5?Xt()<.5?3:4:Xt()<.5?5:8),t&&V===_&&(dt.tile=Math.floor(Xt()*3)),kt.push(dt),dt}function mt(V,K){let bt=t?V:Math.ceil(V*.54);for(let It=0;It<bt;It++){let A=Sp*(It+Xt())/bt;K(Math.sin(A),Math.cos(A))}}function Z(V,K){let{x:bt,y:It,z:A}=K,b=V.pitch??0,q=Math.cos(b),k=Math.sin(V.yaw)*q,B=Math.sin(b),X=-Math.cos(V.yaw)*q,z=V.player?K.clone():null;Kt(bt,It,A,365);let G=Vt(v,bt,It,A,k*.8,B*.8,X*.8,3.1,.11,16777215,.91);Vt(y,bt,It,A,k*2,.3+B*2,X*2,3.8,.16,16764810,.46),V.player&&(kt.at(-1).own=!0,kt.at(-2).own=!0);for(let dt=0;dt<5;dt++){let gt=.31+dt*.72,Mt=Vt(v,bt+k*gt,It+B*gt,A+X*gt,k*23,B*23+Xt()*.84,X*23,1.12-dt*.104,.068+dt*.012,16773079,1.13-dt*.16);Mt.jet=!0,z&&(Mt.core=dt+1)}for(let dt of[-1,1])for(let gt=0;gt<(t?6:3);gt++){let Mt=dt*(.18+Xt()*.53),Nt=.24+Xt()*.87,Qt=bt+k*Nt-X*Mt,jt=A+X*Nt+k*Mt,qt=dt*(11+Xt()*14),le=Vt(v,Qt,It+B*Nt+Xt()*.25-.125,jt,k*6-X*qt,B*6+Xt()*4-1.8,X*6+k*qt,.87+Xt()*.81,.072+.094*Xt(),gt%2?16750402:16764551,.37);le.jet=!0,z&&(le.side=!0),Vt(g,Qt,It+B*Nt+Xt()*.38-.18,jt,k*3-X*qt*.61,B*3+Xt()*1.87,X*3+k*qt*.61,1.32+Xt(),.47+Xt()*.52,r?13818585:12957600,.26)}if(mt(11,(dt,gt)=>{let Mt=4+Xt()*10;Vt(g,bt,It,A,k*3+dt*4,B*3+Xt()*1.15,X*3+gt*4,1+Xt(),.46+Xt()*.75,13091769,V.player?.17:.34),Vt(T,bt,It,A,k*15+dt*Mt,B*15+gt*6,X*15+gt*Mt,.022,.19+Xt()*.31,Ju,1,14),Vt(g,bt+dt,.18,A+gt,dt*9,Xt()*1.6,gt*9,1.5,.63+Xt()*.35,a,.31).groundDust=!0}),z)for(let dt=kt.length-1;dt>=0;dt--){let gt=kt[dt];if(gt.groundDust||(gt.origin=z),gt===G)break}}function et(V){let{x:K,z:bt,kind:It}=V,A=It==="explosion",b=It==="brick",q=It==="water",k=q||It==="ground"?.14:A?1.2:V.y??2;if(q||Kt(K,k,bt,A?816:195),A){if(ie.push({x:K,z:bt,age:0,next:0,drift:1.1+Xt()*.9}),t&&xt(K,bt)){let X=7;for(let z of[-3,0,3])for(let G of[-3,0,3])xt(K+z,bt+G)||(X=3.45);ot(K,bt,Xt()*Sp,X,X,-.86,18)}mt(6,(X,z)=>{let G=Vt(t?tt:w,K+X*1.3,1.92+Xt(),bt+z*1.3,X*(3+Xt()*5),5+Xt()*7,z*(3+Xt()*5),.56+Xt()*.43,4.6,Xt()<.5?7366999:4736577,1,14);G.plate=!0,Vt(g,K+X,1.1,bt+z,X*5,4+Xt()*4,z*5,1.93+Xt(),1.74,2697509,.65)});let B=Xt()<.5?-1:1;if(mt(13,(X,z)=>{let G=Xt()*2.4,dt=Vt(_,K+X*G,1.29+Xt(),bt+z*G,X*4+B,2.2+Xt()*6,z*4,2.25+Xt()*3.06,.31+Xt()*.59,16764306,.79);t&&(dt.angle=.32*X),Vt(w,K+X,2,bt+z,X*13,6+Xt()*10,z*13,.09+Xt()*.21,2.9,3618097,1,19)}),t){let X=Vt(_,K,2.78,bt,B*3,5.9,0,6.94,.66,16774367,.94);X.tile=1,X.angle=-B*.23,Vt(v,K,2.02,bt,0,1.8,0,8.46,.28,16777178,.75),mt(9,(z,G)=>{let dt=Vt(g,K+z*2,.41,bt+G*2,z*12,2.4+Xt()*4,G*12,2+Xt()*1.8,.62+Xt()*.54,6904136,.66);dt.tile=7})}else Vt(_,K,1.9,bt,0,3,0,7.6,.74,16777215,.97);mt(30,(X,z)=>Vt(g,K+X,.24,bt+z,X*17,.65+Xt(),z*17,2.1+Xt(),.74,a,.45))}q||Vt(y,K,k,bt,0,1,0,A?12:5,.35,16777165,.9),mt(A?42:b?21:15,(B,X)=>{let z=3+Xt()*(A?18:12);Vt(T,K,k,bt,B*z,Xt()*12-2,X*z,q?.047:.032,.2+Xt()*.78,q?13430783:Xt()<.5?Ju:h1,1,19)}),(b||A)&&mt(b?32:19,(B,X)=>{let z=Xt()*7;Vt(w,K+B,k+Xt()*2,bt+X,B*z,Xt()*9,X*z,Xt()*.24+.12,2+Xt()*2,b?Xt()<.5?11429963:8536365:4013627,1,18)}),mt(A?12:6,(B,X)=>{!q&&Xt()<.52&&Vt(_,K+B,k,bt+X,B*6,Xt()*(A?8:3),X*6,A?1.7+Xt()*3:.52+Xt(),A?.25+Xt()*.58:.2,16763785,.64),Vt(g,K,k,bt,B*3,Xt()*(q?9:4),X*3,A?3:1.5,A?3:1.3,q?13494509:b?11965822:A?4539202:wp,.53,q?10:0)}),(A||b)&&mt(18,(B,X)=>Vt(g,K,.2,bt,B*10,Xt(),X*10,2,1.15,wp,.32))}function $(V,K,bt=1,It=0,A=1){if(V.count>=p)return;let b=V.count++;u.updateMatrix(),V.setMatrixAt(b,u.matrix),V.instanceColor&&(d.setHex(K),It>0&&d.multiplyScalar(1+It*2.8),(V===_||V===v||V===T)&&d.multiplyScalar(t?V===_?2.62:3.08:1.4),V.setColorAt(b,d));let q=V.geometry.attributes.tileOrigin;q&&q.setXY(b,A%3/3,(2-Math.floor(A/3))/3);let k=V.geometry.attributes.opacityFactor;k&&k.setX(b,bt)}function _t(V,K){let bt=V.hp===1,It=Math.sin(V.yaw),A=-Math.cos(V.yaw),b=V.x+It*3.04-A*.956,q=V.z+A*3.04+It*.956,k=I.value+V.id*.417;V.type==="t14"&&(u.position.set(b,1.384,q),u.quaternion.setFromAxisAngle(bp,-V.yaw),u.rotateX(-Math.PI/2-.433),u.scale.set(bt?.86:.6,bt?.94:.66,1),$(g,2170138,bt?.93:.76,0,3));let B=bt?7:4;for(let X=0;X<B;X++){let z=(k*(bt?.52:.68)+X/B)%1,G=z*z*(.33+Math.max(-4,Math.min(4,V.speed))*.24),dt=z*(.36+.19*Math.sin(X+k*3));u.position.set(b-It*G-A*dt,1.48+z*(bt?2.92:2.15),q-A*G+It*dt),u.quaternion.copy(K.quaternion),u.rotateZ(.31*Math.sin(X*2+k)+z*.46);let gt=(.36+z*.93)*(bt?1.18:.93);u.scale.set(gt,gt*1.38,1),$(g,bt?4275513:8815747,Math.sin(Math.PI*z)*(bt?.64:.41),0,3+X%3)}if(bt)for(let X=0;X<3;X++){let z=(k*1.31+X/3)%1;u.position.set(b+.104*Math.sin(X*5+k),1.427+z*z*.53,q+.09*Math.cos(3*X+k)),u.quaternion.copy(K.quaternion),u.scale.setScalar(.038+.132*(1-z)),$(_,16741158,.75*(1-z),0,2)}}function st(V,K){let bt=Math.min(1,Math.abs(V.speed)/9);if(bt<.1)return;let It=Math.sin(V.yaw),A=-Math.cos(V.yaw);for(let b of[-1,1]){let q=b*(K?2.27:1.6),k=K?3.68:-Math.sign(V.speed)*2.86,B=V.x+It*k-A*q,X=V.z+A*k+It*q,z=b*(1+Xt()*2)*bt;if(Vt(g,B,.26,X,-A*z,bt*(.7+Xt()*1.4),It*z,(K?.83:1.48)*(.8+Xt()*.5),K?.49:1.34,a,bt*(r?.27:.46)),t&&(r||o))for(let G=0;G<3;G++)Vt(T,B,.18,X,-A*z+It*V.speed*.59,bt*(2+Xt()*3),It*z+A*V.speed*.59,.016+Xt()*.012,.32+Xt()*.2,r?8624288:13359331,1,13)}}let Et=new L,F=new L,ft=new L,vt=new fe;function yt(V,K){c1&&(V.clearUpdateRanges(),V.addUpdateRange(0,K*V.itemSize)),V.needsUpdate=!0}function it(V,K,bt,It,A,b,q=!1){if(q&&(Et.set(Math.sin(A.aim),Math.tan(A.pitch??0),-Math.cos(A.aim)).normalize(),ft.subVectors(K.position,It),F.crossVectors(ft,Et),F.lengthSq()<1e-4&&F.copy(bp),F.normalize(),vt.makeBasis(Et,F,ft.crossVectors(Et,F))),Bt-=V,!q&&Bt<=0){Bt=t?.07:.14,st(A,!0);for(let k of b)st(k,!1)}if(Y){let k=ie.at(-1);Y.intensity=k?Math.max(0,1-k.age/5)*(86+21*Math.sin(k.age*29)+16*Math.sin(k.age*11)+269*Math.exp(-k.age*5.1)):0,k&&Y.position.set(k.x,2.72,k.z)}for(let k of nt)k.intensity*=Math.exp(-V*15);for(let k of E)k.count=0;if(t){I.value+=V,At(A);for(let k of b)At(k),k.hp>0&&k.hp<k.maxHp&&_t(k,K);for(let k=M.length-1;k>=0;k--){let B=M[k];if(B.age+=V,B.age>=B.life){M.splice(k,1);continue}u.position.set(B.x,.018,B.z),u.rotation.set(0,-B.yaw,0),u.scale.set(B.width,1,B.length),$(W,16777215,B.opacity*(1-ii.smoothstep(B.age,B.life*.58,B.life)))}}for(let k=ie.length-1;k>=0;k--){let B=ie[k];if(B.age+=V,B.age>6){ie.splice(k,1);continue}if(t&&B.age<4.45){let X=1-ii.smoothstep(B.age,1.7,4.45),z=Math.hypot(K.position.x-B.x,K.position.z-B.z),G=X*ii.smoothstep(z,1.8,5.5);for(let dt=0;dt<3;dt++){let gt=dt*2.1+B.drift;u.position.set(B.x+Math.sin(gt)*1.02,1.09,B.z+Math.cos(gt)*.81),u.rotation.set(0,gt,0),u.scale.set(1.19,(1.64+2.02*X)*(.9+.15*Math.sin(B.age*4+gt)),1.19),$(H,16777215,G*.8)}}if(!q&&B.age>=B.next){B.next=B.age+(t?.086:.16);let X=B.drift+.65*Math.sin(B.age*4.1),z=Math.max(0,1-B.age/5.6),G=Vt(g,B.x+Xt()-.5,2.19,B.z+Xt()-.5,X,3.1+Xt()*2,Xt()-.5,2.9+Xt()*1.4,3.15,2499361,.96*z);if(G.soot=!0,t&&B.age<4.1){let dt=Vt(g,B.x+Xt()*2-1,1.65,B.z+Xt()*2-1,X*.62,3.8+Xt()*1.2,Xt()-.5,1.4+Xt(),1.7,1381396,.81*z);dt.soot=!0}if(B.age<3.85)for(let dt=0;dt<(t?3:1);dt++){let gt=B.x+Xt()*2.75-1.375,Mt=B.z+Xt()*2.25-1.125;if(!t){let Nt=Vt(_,gt,1.25+Xt()*.58,Mt,X*.72,1.6+Xt()*2.25,Xt()-.5,(.74+Xt()*.85)*z,.42+Xt()*.48,Xt()<.55?16750646:16767608,.68*z);Nt.tongue=!0}Vt(T,gt,1.6,Mt,X+Xt()*2-1,3+Xt()*5,Xt()*3-1.5,.011+Xt()*.019,.81+Xt()*.55,h1,1,3)}}}for(let k=kt.length-1;k>=0;k--){let B=kt[k],X=B.mesh,z=B.age/B.life;if(z>=1){kt[k]=kt[kt.length-1],kt.pop();continue}if(u.position.set(B.x,B.y,B.z),B.own&&It&&u.position.copy(It),X===tt){u.rotation.set(B.angle,B.angle*.75,B.angle*.31),B.grounded&&u.rotation.set(.035,B.angle*.75,-.057);let dt=B.size*Math.min(1,(1-z)*5);u.scale.set(dt,dt,dt*(.81+.36*Math.sin(B.life+B.size*7)))}else X===w?(u.rotation.set(B.angle,B.angle*.75,B.angle*.31),u.scale.set(1.7,B.plate?.134:.75,1).multiplyScalar(B.size*Math.min(1,(1-z)*4))):X===T?(h.set(B.vx,B.vy,B.vz),u.scale.set(B.size,Math.max(.08,h.length()*.038)*(1-z),B.size),u.quaternion.setFromUnitVectors(bp,h.normalize())):(u.quaternion.copy(K.quaternion),u.rotateZ(X===v?.04*Math.sin(B.angle):B.angle+z*.8),u.scale.setScalar(B.size*(.78+z*(X===g?2.15:1.1))),X===v&&(u.scale.y*=.62),t&&X===g&&(B.tile===6?(u.quaternion.copy(K.quaternion),u.rotateZ(Math.sin(B.angle)*.13),u.scale.x*=1.54,u.scale.y*=.55):(B.tile===7||B.soot)&&(u.quaternion.copy(K.quaternion),u.rotateZ(Math.sin(B.angle)*.39-.16*z),u.scale.y*=1.22)),t&&X===_&&B.tile===1&&(u.scale.y*=1.3),B.jet&&(h.set(B.vx,B.vy,B.vz).transformDirection(K.matrixWorldInverse),u.quaternion.copy(K.quaternion),u.rotateZ(Math.atan2(h.y,h.x)+Math.sin(B.angle)*.145),u.scale.x*=1.12+Math.hypot(h.x,h.y)*.75,u.scale.y*=.86),B.tongue&&(u.quaternion.copy(K.quaternion),u.rotateZ(-.19+Math.sin(z*6+B.angle)*.23),u.scale.y*=2.14-z,u.scale.x*=.83-z*.55),B.soot&&(B.vx+=V*.82));let G=B.alpha*(1-z);if(q&&B.origin)if(B.own||u.position.sub(B.origin).add(It),B.core||B.own){let dt=B.core||0,gt=dt?1.48+z*.81:X===v?1.26:2.56;u.position.copy(It).addScaledVector(Et,gt*.5+dt*(.48+B.age*3)),u.quaternion.setFromRotationMatrix(vt),u.scale.set(gt,dt?.59+.18*dt:X===v?.49:1.84,1)}else B.side?(u.position.addScaledVector(Et,.51),u.scale.multiplyScalar(.72),G*=.7):X===g&&(G*=.65);(B.soot||B.tongue)&&(G*=ii.smoothstep(u.position.distanceTo(K.position),2.3,6)),t&&X===g&&!B.soot&&(G*=ii.smoothstep(u.position.distanceTo(K.position),.71,3.1)),$(X,B.tint,G,B.soot?z:0,B.tile),!q&&(B.age+=V,B.x+=B.vx*V,B.y+=B.vy*V-.5*B.gravity*V*V,B.z+=B.vz*V,B.vy-=B.gravity*V,X===tt?(B.grounded||(B.angle+=V*(4+Math.abs(B.vz))),B.y<B.size*.167&&(B.y=B.size*.167,B.vy=Math.abs(B.vy)*.28,B.vx*=.54,B.vz*=.54,B.vy<1.2&&(B.grounded=!0,B.vx=B.vy=B.vz=B.gravity=0))):X===w&&(B.angle+=V*(Math.abs(B.vx)+Math.abs(B.vz)),B.y<B.size*.45&&(B.y=B.size*.45,B.vy=Math.abs(B.vy)*.24,B.vx*=.55,B.vz*=.55)))}for(let k of bt){let B=k.pitch??0,X=Math.cos(B);h.set(Math.sin(k.yaw)*X,Math.sin(B),-Math.cos(k.yaw)*X),u.position.set(k.x,k.y??2.08,k.z);let z=2.4,G=.75;if(k.player)if(q){if(z=Math.min(z,ft.subVectors(u.position,It).dot(h)),z<=.12)continue;G=.49}else{let gt=-ft.copy(u.position).applyMatrix4(K.matrixWorldInverse).z;if(gt<6+z)continue;G=Math.min(.49,.012*gt*Math.tan(K.fov*Math.PI/360))}u.quaternion.copy(K.quaternion),u.scale.setScalar(G),$(_,k.player?Ju:16741181,.97),u.position.addScaledVector(h,-z*.5);let dt=Math.min(.069,G*.3);u.rotation.set(B,-k.yaw,0,"YXZ"),u.scale.set(dt,dt,z),$(T,k.player?Ju:16741431)}for(let k of E){if(!k.count)continue;let{opacityFactor:B,tileOrigin:X}=k.geometry.attributes;yt(k.instanceMatrix,k.count),k.instanceColor&&yt(k.instanceColor,k.count),B&&yt(B,k.count),X&&yt(X,k.count)}}function Tt(V){n=V,M.length=kt.length=ie.length=0,I.value=lt=Bt=0;for(let K of nt)K.intensity=0}return{shot:Z,impact:et,update:it,emberLight:Y,restart:Tt,dispose(V=!1){V||s.remove(l);for(let K of E)K.dispose(),K.geometry.dispose(),K.material.dispose();D?.dispose(),c.dispose(),f?.dispose()}}}var p3=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`,m3=`
  varying vec2 st;
  uniform sampler2D imageMap,depthMap;
  #include <packing>
  uniform sampler2D sunDepth;
  uniform mat4 viewToShadow;
  uniform vec3 sunDir,lightTint;
  uniform vec2 pixel,frustum;
  uniform float strength,nearClip,farClip,focal;
  float metres(float raw){
    float d=raw<.5 ? raw*2. : raw;
    return nearClip*farClip/(farClip+(nearClip-farClip)*d);
  }
  // Opposing samples cancel on sloping pavement. Reject depth discontinuities
  // beyond the local radius and samples from the other projection interval.
  float horizon(vec2 at,float raw,float z,float radius){
    float d=texture2D(depthMap,at).r;
    if((d<.5)!=(raw<.5))return 0.;
    float delta=(z-metres(d))/radius;
    return clamp(delta*4.,-1.,1.)*(1.-smoothstep(.5,1.65,abs(delta)));
  }
  void main(){
    float raw=texture2D(depthMap,st).r;
    float z=metres(raw);
    float ao=0.;
    if(z<94.){
      float radius=clamp(z*.047,.065,1.48);
      vec2 stride=pixel*clamp(focal*radius/z,3.,42.);
      vec2 ray=vec2(.971,.239);
      for(int i=0;i<6;++i){
        vec2 shift=ray*stride*(.15+.14*float(i));
        float pair=horizon(st+shift,raw,z,radius)+horizon(st-shift,raw,z,radius);
        ao+=clamp(pair-.075,0.,1.);
        ray=mat2(.362,.932,-.932,.362)*ray;
      }
      ao*=.071*(1.-smoothstep(55.,94.,z));
    }
    vec3 c=texture2D(imageMap,st).rgb;
    float brightness=max(c.r,max(c.g,c.b));
    vec3 glow=min(c,vec3(9.))*smoothstep(.69,1.72,brightness);
    // Integrate direct illumination along the visible ray, in metres.
    // Orthographic light projection makes shadow coordinates affine.
    if(strength>0. && raw>=.5 && z>2.){
      vec3 ray=vec3((st*2.-1.)*frustum,-1.);
      float len=length(ray);
      ray/=len;
      float mu=dot(ray,sunDir);
      if(mu>.18){
        float reach=min(z*len,78.);
        vec3 stride=(mat3(viewToShadow)*ray)*(reach/12.);
        float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec3 pos=viewToShadow[3].xyz+stride*jitter;
        float lit=0.;
        for(int i=0;i<12;i++){
          vec3 edge=min(pos,1.-pos);
          float bounds=smoothstep(0.,.035,min(edge.x,min(edge.y,edge.z)));
          float blocker=unpackRGBAToDepth(texture2D(sunDepth,pos.xy));
          lit+=bounds*step(pos.z-.00012,blocker);
          pos+=stride;
        }
        float phase=smoothstep(.18,.74,mu)*(.15+.85*pow(mu,8.));
        float density=lit/12.*(1.-exp(-.021*reach));
        glow+=lightTint*(strength*phase*density)*(1.-smoothstep(.42,1.9,brightness));
      }
    }
    gl_FragColor=vec4(glow,ao);
  }`,g3=`
  varying vec2 st;
  uniform sampler2D inputMap;
  uniform vec2 stepUV;
  void main(){
    vec3 light=texture2D(inputMap,st).rgb*.227027;
    vec2 d=stepUV*1.384615;
    light+=(texture2D(inputMap,st+d).rgb+texture2D(inputMap,st-d).rgb)*.316216;
    d=stepUV*3.230769;
    light+=(texture2D(inputMap,st+d).rgb+texture2D(inputMap,st-d).rgb)*.070270;
    gl_FragColor=vec4(light,1.);
  }`,x3=`
  varying vec2 st;
  uniform sampler2D imageMap,localMap,bloom,depthMap;
  uniform vec4 shock;
  uniform float pulse,lensTravel,focus,aperture,nearClip,farClip;
  uniform vec2 pixel;
  uniform float rain,clock,exposure;
  vec3 hash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.xxy+q.yzz)*q.zyx);
  }
  // Separate irregular droplets on the edges of the observation glass.
  vec3 bead(vec2 p,float scale){
    vec2 cell=p*scale;
    vec3 seed=hash(floor(cell));
    vec2 v=fract(cell)-.5;
    float t=fract(clock*(.065+seed.y*.064)+seed.x);
    v.x+=.63*(seed.y-.5)+.014*sin(29.*t);
    v.y+=.34*(t*t-.49)+.19*(seed.z-.5);
    v.y*=.96-.27*t;
    v/=.025+seed.z*seed.z*.078;
    float r=length(v);
    float a=smoothstep(.81,.94,seed.x)*smoothstep(0.,.12,t)*(1.-smoothstep(.74,1.,t));
    float lens=a*(1.-smoothstep(.55,1.,r));
    float rim=a*smoothstep(.55,.85,r)*(1.-smoothstep(.87,1.,r));
    return vec3(v*lens,rim*max(0.,dot(v,vec2(-.6,.8))));
  }
  // Detect contrast on a compressed luminance scale, then sample along the
  // edge. Leave flat material detail and the neighbouring depth field intact.
  float lumaOf(vec3 c){
    float l=dot(max(c,vec3(0.)),vec3(.2126,.7152,.0722));
    return sqrt(l/(1.+l));
  }
  vec3 antialias(vec2 uv){
    vec3 centre=texture2D(imageMap,uv).rgb;
    float mid=lumaOf(centre);
    float nw=lumaOf(texture2D(imageMap,uv+pixel*vec2(-1.,1.)).rgb);
    float ne=lumaOf(texture2D(imageMap,uv+pixel).rgb);
    float sw=lumaOf(texture2D(imageMap,uv-pixel).rgb);
    float se=lumaOf(texture2D(imageMap,uv+pixel*vec2(1.,-1.)).rgb);
    float lo=min(mid,min(min(nw,ne),min(sw,se)));
    float hi=max(mid,max(max(nw,ne),max(sw,se)));
    float span=hi-lo;
    if(span<max(.038,hi*.115))return centre;
    vec2 axis=vec2(nw+ne-sw-se,nw+sw-ne-se);
    float balance=min(abs(axis.x),abs(axis.y))+.055*(hi+lo)+.015;
    vec2 dir=clamp(axis/balance,vec2(-5.),vec2(5.))*pixel;
    vec3 inner=.5*(texture2D(imageMap,uv-dir/6.).rgb+texture2D(imageMap,uv+dir/6.).rgb);
    vec3 wide=.5*inner+.25*(texture2D(imageMap,uv-dir*.5).rgb+texture2D(imageMap,uv+dir*.5).rgb);
    float l=lumaOf(wide);
    return mix(centre,(l<lo||l>hi)?inner:wide,.82);
  }
  void main(){
    vec2 coord=st;
    float edge=length(st-.5);
    float rim=0.;
    if(rain>.0 && edge>.32){
      vec2 p=st*vec2(pixel.y/pixel.x,1.);
      vec3 drop=(bead(p,9.8)+bead(p+1.57,18.3))*smoothstep(.32,.5,edge);
      coord-=drop.xy*vec2(pixel.x/pixel.y,1.)*.023;
      rim=drop.z*.72;
    }
    // Only displace exposed background behind the pressure front.
    if(pulse>0.){
      vec2 delta=(coord-shock.xy)*vec2(pixel.y/pixel.x,1.);
      float radius=length(delta);
      float band=1.-smoothstep(.0,.22,abs(radius/shock.z-1.));
      if(band>0. && texture2D(depthMap,shock.xy).r>=shock.w){
        vec2 warped=coord+delta/max(radius,.001)*vec2(pixel.x/pixel.y,1.)*.0037*pulse*band;
        float nearest=min(texture2D(depthMap,coord).r,texture2D(depthMap,warped).r);
        if(nearest>=shock.w)coord=warped;
      }
    }
    vec4 local=texture2D(localMap,coord);
    vec3 c=antialias(coord);
    // Use the same HDR image and depth; the HUD is outside this pass.
    float radius=lensTravel*smoothstep(.18,.52,edge)*1.9;
    if(aperture>0.){
      float raw=texture2D(depthMap,coord).r;
      float z=nearClip*farClip/(farClip+(nearClip-farClip)*raw);
      float coc=smoothstep(.14,1.12,abs(1.-focus/z));
      radius=coc*aperture*min(17.,.0075/pixel.y);
    }
    if(radius>.28){
      vec3 blurred=c;
      vec2 disk=vec2(.96,.28);
      for(int i=1;i<=12;i++){
        vec2 uv=coord+pixel*radius*disk*sqrt(float(i)/12.);
        blurred+=texture2D(imageMap,uv).rgb;
        disk=mat2(-.737,.675,-.675,-.737)*disk;
      }
      c=mix(c,blurred/13.,smoothstep(.28,1.2,radius));
    }
    c*=1.-local.a;
    c+=texture2D(bloom,coord).rgb*.102+local.rgb*.018;
    c+=rim*vec3(.19,.24,.26);
    // Gentle silver-blue shadow separation, preserving white snow and hot metal.
    float luma=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c*vec3(.93,1.,1.055),c,smoothstep(.018,.32,luma));
    c=mix(vec3(luma),c,1.045);
    c*=exposure*(1.-.16*smoothstep(.28,.74,edge));
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function f1(s,t){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return null;let e=()=>new _n(1,1,{type:ns,depthBuffer:!1}),n=new _n(1,1,{type:ns,depthTexture:new qs(1,1,_i)}),i=s.getContext(),r=s.getRenderTarget();s.setRenderTarget(n);let o=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(s.setRenderTarget(r),!o)return n.dispose(),null;let a=e(),l=e(),c=e(),u=new De(new We(2,2),null);u.frustumCulled=!1;let d=new Ii,h=new Ui(-1,1,1,-1,0,1);d.add(u);let f=new Ot,p=new L,x=new Ot,m=new Ot,g=new fe,_=new Gt,v={port:.69,city:.62,forest:.74,snow:.24,dunes:.29}[t]||0,y=(W,tt)=>new Ye({vertexShader:p3,fragmentShader:W,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(tt).map(([xt,ot])=>[xt,{value:ot}]))}),w=y(m3,{imageMap:n.texture,depthMap:n.depthTexture,pixel:f,frustum:x,sunDir:p,lightTint:_,viewToShadow:g,sunDepth:null,strength:0,nearClip:0,farClip:0,focal:0}),T=y(g3,{inputMap:a.texture,stepUV:m}),E=new L,I=new L,M=new Ae,S=-1,D=y(x3,{shock:M,pulse:0,lensTravel:0,focus:0,aperture:0,nearClip:0,farClip:0,depthMap:n.depthTexture,imageMap:n.texture,localMap:a.texture,bloom:c.texture,pixel:f,rain:0,clock:0,exposure:1});function H(W,tt){u.material=W,s.setRenderTarget(tt),s.render(d,h)}return{restart(){S=-1},begin(){let{width:W,height:tt}=s.domElement;n.setSize(W,tt),a.setSize(Math.ceil(W/2),Math.ceil(tt/2)),l.setSize(Math.ceil(W/4),Math.ceil(tt/4)),c.setSize(l.width,l.height),f.set(1/W,1/tt),s.setRenderTarget(n)},impact(W,tt,xt){E.set(W,2.56,tt),S=xt},finish(W,tt,xt,ot,At,nt,Y=0,lt=0,Bt=0){D.uniforms.lensTravel.value=Y,D.uniforms.focus.value=lt,D.uniforms.aperture.value=Bt,D.uniforms.nearClip.value=W.near,D.uniforms.farClip.value=W.far;let kt=(nt-S)/.32;if(D.uniforms.pulse.value=0,kt<1){I.copy(E).applyMatrix4(W.matrixWorldInverse);let mt=-I.z;if(mt>6&&(I.applyMatrix4(W.projectionMatrix),Math.max(Math.abs(I.x),Math.abs(I.y))<1)){let Z=(1.35+kt*7.1)*.5*W.projectionMatrix.elements[5]/mt,et=mt-2.4;M.set(.5+.5*I.x,.5+.5*I.y,Z,W.far*(et-W.near)/(et*(W.far-W.near))),D.uniforms.pulse.value=Math.sin(kt*Math.PI)*(1-kt)}}let ie=w.uniforms;ie.nearClip.value=W.near,ie.farClip.value=W.far,ie.focal.value=n.height*.5*W.projectionMatrix.elements[5],ie.strength.value=0;let Kt=tt.key,Vt=Kt?.shadow;if(ie.sunDepth.value=null,v&&s.shadowMap.type===tr&&Vt?.map?.texture){let mt=W.projectionMatrix.elements;x.set(1/mt[0],1/mt[5]),p.subVectors(Kt.position,Kt.target.position).transformDirection(W.matrixWorldInverse),_.copy(Kt.color),g.multiplyMatrices(Vt.matrix,W.matrixWorld),ie.sunDepth.value=Vt.map.texture,ie.strength.value=v*ii.clamp(Kt.intensity/(t==="city"?1.94:2.65),0,1.38)}H(w,a),T.uniforms.inputMap.value=a.texture,m.set(1.5/l.width,0),H(T,l),T.uniforms.inputMap.value=l.texture,m.set(0,1.5/l.height),H(T,c),D.uniforms.clock.value=xt,D.uniforms.rain.value=ot?1:0,D.uniforms.exposure.value=At,H(D,null)},dispose(){for(let W of[n,a,l,c,w,T,D,u.geometry])W.dispose()}}}var Cs=!0;if(Cs){let s=xe.lights_fragment_begin;xe.lights_fragment_begin=s.replace(/getPointLightInfo\( pointLight, geometryPosition, directLight \);[\s\S]*?RE_Direct\([^;]*;/,t=>`if (pointLight.color != vec3(0.) && (pointLight.distance <= 0. || distance(pointLight.position,geometryPosition) < pointLight.distance)) {
`+t+`
}`).replace(/getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*;/,t=>`if (dot(geometryNormal,directionalLight.direction) > 0.) {
`+t+`
}`)}var _3={upgrade:16757049,repair:5635994,shield:4770559},nr=ii.clamp;function v3(){let s=[],t=[];function e(n,i,r,o,a,l,c,u=0){let d=new Je(a,l,c);if(d.rotateZ(u),d.translate(i,r,o),n===null){t.push(d);return}let h=new Gt(n),f=new Float32Array(d.attributes.position.count*3);for(let p=0;p<f.length;p+=3)h.toArray(f,p);d.setAttribute("color",new Ee(f,3)),s.push(d)}e(6448468,0,.59,0,1.85,1.04,1.31),e(3226422,0,1.12,0,1.94,.18,1.4),e(3159345,0,.09,0,1.92,.17,1.38);for(let n of[-1,1]){e(9605761,n*.59,.64,0,.118,1.19,1.44),e(null,n*.94,.76,0,.045,.17,.95),e(2435624,0,.51,n*.668,.91,.32,.04);for(let i=-2;i<=2;i++)e(14001491,i*.158,.51,n*.698,.083,.279,.035,-.53);for(let i of[-1,1])e(2435885,i*.59,.95,n*.746,.205,.33,.08),e(11711143,i*.59,.98,n*.796,.128,.095,.033),e(3884869,i*.89,.58,n*.65,.16,1.06,.14);e(null,0,.91,n*.689,.77,.13,.06)}return e(1384228,0,1.28,0,.72,.16,.44),e(null,0,1.43,0,.57,.18,.34),e(3357758,0,1.55,0,.65,.06,.4),[Ic(s),Ic(t)]}function p1(){let s=new _n(1,1),t=new Ye({vertexColors:!0,vertexShader:`
      varying vec3 surface,localPosition,paint;
      void main(){
        surface=normalMatrix*normal;
        localPosition=position;
        paint=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 surface,localPosition,paint;
      void main(){
        vec3 n=normalize(surface);
        float tracks=smoothstep(1.17,1.46,abs(localPosition.x))*(1.-smoothstep(.65,1.24,localPosition.y));
        float engine=smoothstep(1.7,3.2,localPosition.z)*smoothstep(.8,1.25,localPosition.y);
        float relief=dot(n,normalize(vec3(-.54,.65,.52)));
        float heat=.64+.13*relief+.31*max(engine,tracks)+.44*paint.g;
        gl_FragColor=vec4(vec3(clamp(heat,.45,1.)),0.);
      }`}),e=new Ii,n=new Ui(-1,1,1,-1,0,1),i=new De(new We(2,2),new Ye({depthTest:!1,depthWrite:!1,uniforms:{frameMap:{value:s.texture}},vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;uniform sampler2D frameMap;
      void main(){
        vec4 sampleColor=texture2D(frameMap,st);
        float luma=dot(sampleColor.rgb,vec3(.24,.65,.11));
        float fire=smoothstep(.35,.95,sampleColor.r)*smoothstep(.16,.64,sampleColor.r-sampleColor.b);
        float cold=.005+.16*sqrt(luma);
        float hot=mix(sampleColor.r,fire,sampleColor.a);
        vec3 image=mix(vec3(.61,.82,1.)*cold,vec3(.97,.995,1.),hot*hot);
        gl_FragColor=vec4(image,1.);
        #include <colorspace_fragment>
      }`}));e.add(i);let r=new Map;return{draw(o,a,l,c,u=null){u?s.setSize(1,1):s.setSize(o.domElement.width,o.domElement.height);for(let f of c.values())f.root.traverse(p=>{p.isMesh&&(r.set(p,p.material),p.material=t)});let d=o.getRenderTarget(),h=l.userData.thermal;try{l.userData.thermal=!0,o.setRenderTarget(s),u&&(o.compile(u,l,a),o.compile(a,l)),o.render(a,l)}finally{l.userData.thermal=h,o.setRenderTarget(d);for(let[f,p]of r)f.material=p;r.clear()}u?o.compile(e,n):o.render(e,n)},dispose(){s.dispose(),t.dispose(),i.material.dispose(),i.geometry.dispose()}}}function y3(s){let t=new Rc({canvas:s,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Wl,t.toneMappingExposure=1.1,t.outputColorSpace=Ve;let e=new Xe(62,1,.045,1600);e.rotation.order="YXZ";let n=new Ii,i=Mp(),r=new ji,o=new ws,a=new Zn(16748847,0,9,1.6),l=new Zn(16753238,0,17,1.85),c=new ji(12245500);c.position.set(-.72,.47,-.91),n.add(e,r,o,a,l,c),e.add(i.root);let u=$u("m1"),d=new Map,h=[],f=new Map,[p,x]=v3(),m=new Le({vertexColors:!0,roughness:.59,metalness:.31}),g=new Le({color:3486513,roughness:.95}),_=Object.fromEntries(Object.entries(_3).map(([z,G])=>[z,new Ue({color:new Gt(G).multiplyScalar(2.7),toneMapped:!1})])),v=new L,y=new L,w=new Xe(51,1,.075,1600),T,E=0,I,M,S,D,H,W,tt,xt,ot,At,nt,Y,lt,Bt,kt,ie,Kt,Vt,mt,Z=new WeakSet,et,$,_t=0;function st(){let z=s.clientWidth||window.innerWidth,G=s.clientHeight||window.innerHeight,dt=window.devicePixelRatio||1;if(Cs){let Mt=Math.min(dt,W?2.6:H?2:1.35,Math.sqrt((W?23e5:H?155e4:82e4)/(z*G)));if(z===et&&G===$&&Mt===t.getPixelRatio())return!1;et=z,$=G,_t=nr((1-z/G)/.54,0,1),t.setDrawingBufferSize(z,G,Mt)}else if(W){let gt=t.getContext(),Mt=Math.min(t.capabilities.maxTextureSize,gt.getParameter(gt.MAX_RENDERBUFFER_SIZE)),Nt=gt.getParameter(gt.MAX_VIEWPORT_DIMS);t.setPixelRatio(Math.min(nr(dt,1.5,2),Math.sqrt(3840*2160/(z*G)),Math.min(Mt,Nt[0])/z,Math.min(Mt,Nt[1])/G))}else t.setPixelRatio(Math.min(dt,H?1.5:1,Math.sqrt((H?295e4:135e4)/(z*G))));return Cs||t.setSize(z,G,!1),e.aspect=z/G,e.updateProjectionMatrix(),!0}function Et(){Y?.dispose(),Y=null,lt?.dispose(),S?.dispose(!0),D?.dispose(!0),n1();for(let z of h)z.material.dispose();for(let z of[p,x,m,g,...Object.values(_)])z.dispose();kt?.dispose()}function F(){if(M){kt?.dispose(),Bt=kt=null,Y?.dispose(),Y=null,lt?.dispose(),lt=null,n.environment=n.fog=Kt=null;for(let z of h)z.material.dispose();S?.dispose(),D?.dispose(),M.clear(),d.clear(),h.length=0,f.clear(),M=S=D=null,t.renderLists.dispose()}}function ft(z,G,dt){F(),W=G==="ultra",H=W||G==="high",st(),M=new Ii;let gt=Zr(z.level.seed);s1(z.level.theme,gt),c.visible=gt===5&&(z.level.theme==="foundry"||z.level.theme==="tunnel"),c.color.setHex(z.level.theme==="foundry"?11914477:11393023);let Mt=f1(t,z.level.theme);(Cs?W:H)?lt=Mt:Mt?.dispose(),S=Vg({scene:M,renderer:t,onProgress:dt,halfFloat:!!Mt,theme:z.level.theme,grid:z.level.grid,wallHeights:z.wallHeights,cell:9,base:z.base,seed:z.level.seed,quality:G}),M.traverse(Nt=>{Nt.isHemisphereLight&&(Kt=Nt)});for(let Nt=0;Nt<z.grid.length;Nt++)for(let Qt=0;Qt<z.grid[Nt].length;Qt++)if(z.level.grid[Nt][Qt]==="B")for(let jt=0;jt<4;jt++)z.blocks[Nt][Qt]&1<<jt||S.removeBlock(Nt,Qt,jt);return D=u1(M,H,z.level.theme,z.grid,Cs?S.manager:void 0),vt(z),Cs?(dt(0),Promise.all([S.ready,e1()])):S.ready}function vt(z){M.add(u.root),ie=1,Vt=mt=l.intensity=0,tt=z.time===0,xt=ot=At=nt=0,T=E=0,I=1,a.intensity=0,e.fov=62,e.updateProjectionMatrix()}function yt(z){for(let G of d.values())M.remove(G.root);for(let G of h)M.remove(G.root),G.material.dispose();for(let G of f.values())M.remove(G);d.clear(),h.length=0,f.clear(),M.remove(u.root),e.remove(i.root),u=$u("m1"),i=Mp(),e.add(i.root),S.restart(z.grid,z.wallHeights),D.restart(z.grid),lt?.restart(),st(),vt(z)}function it(z,G,dt){z.root.position.set(G.x,0,G.z),z.root.rotation.y=-G.yaw,z.turret.rotation.y=G.yaw-G.aim,z.update(dt,G.speed,G.recoil,1-G.hp/G.maxHp,G.pitch)}function Tt(z,G){for(let dt of z.enemies){let gt=d.get(dt.id);gt||(gt=$u(dt.type),M.add(gt.root),d.set(dt.id,gt)),it(gt,dt,G)}for(let dt=h.length-1;dt>=0;dt--){let gt=h[dt];gt.age+=G,gt.root.position.y=-.23*(1-Math.exp(-3*gt.age))-Math.max(0,gt.age-4.3)*1.85,gt.material.emissiveIntensity=.85*Math.exp(-.72*gt.age)*(1+.15*Math.sin(gt.age*12)),gt.age>6.5&&(M.remove(gt.root),gt.material.dispose(),h.splice(dt,1))}for(let[dt,gt]of f)z.pickups.some(Mt=>Mt.id===dt)||(M.remove(gt),f.delete(dt));for(let dt of z.pickups){let gt=f.get(dt.id);if(!gt){gt=new en,gt.name="supply-case";let Nt=new De(p,m);Nt.castShadow=Nt.receiveShadow=!0,gt.add(Nt,new De(x,_[dt.kind])),gt.rotation.y=-dt.yaw,gt.position.set(dt.x,0,dt.z),gt.userData.age=0,M.add(gt),f.set(dt.id,gt)}gt.userData.age+=G;let Mt=Math.min(1,gt.userData.age/.85);gt.position.y=3.5*(1-Mt*Mt)+.018}}function V(){let z=g.clone();return H&&(z.emissive.setHex(15413766),z.onBeforeCompile=G=>{G.vertexShader=`varying vec3 scorched;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
scorched=(modelMatrix*vec4(transformed,1.)).xyz;`),G.fragmentShader=`varying vec3 scorched;
`+G.fragmentShader.replace("#include <emissivemap_fragment>",`
          vec3 p=scorched;
          float vein=sin(dot(p,vec3(3.,8.,4.))+sin(p.z*13.+p.x*7.)*2.1);
          float fleck=sin(dot(p,vec3(36.,21.,-57.))+vein*4.);
          diffuseColor.rgb*=.54+.26*vein+.19*fleck;
          totalEmissiveRadiance*=smoothstep(.74,1.68,p.y)*
            (.024+.73*smoothstep(1.18,1.71,vein+fleck*.81));
        `)}),z}function K(z){if(M){if(z.type==="block"&&S.removeBlock(z.row,z.col,z.q),z.type==="shot"){z.player&&(tt=!1,xt=1,I=0,Vt=1,a.intensity=74);let G=d.get(z.id);if(G)G.muzzle.getWorldPosition(v);else if(z.player){let dt=z.pitch??-.022;v.set(0,-.888,-5.65).applyEuler(new un(dt,-z.yaw,0,"YXZ")),v.x+=z.x,v.y+=z.y??2.75,v.z+=z.z}else v.set(z.x+Math.sin(z.yaw)*5.65,1.97,z.z-Math.cos(z.yaw)*5.65);D.shot(z,v)}if(z.type==="impact"&&(S.impact(z),D.impact(z),z.kind==="explosion"&&lt?.impact(z.x,z.z,nt),z.kind!=="water"&&Math.hypot(z.x-e.position.x,z.z-e.position.z)<15&&(l.position.set(z.x,2.6,z.z),l.intensity=z.kind==="explosion"?430:90)),z.type==="damage"&&z.target==="player"&&(ot=1,At=Math.sin(z.yaw+e.rotation.y)),z.type==="kill"){let G=d.get(z.id);if(!G)return;d.delete(z.id),G.update(0,0,0,1),G.turret.position.y-=.29,G.turret.rotation.z=.037,G.turret.rotation.x=.056;let dt=V();G.root.traverse(gt=>{gt.isMesh&&(gt.material=dt)}),h.push({root:G.root,age:0,material:dt})}}}function bt(z,G){let dt=z.player;y.set(dt.x,1.48,dt.z);function gt(Ft,Wt){let $t=Math.round(Ft/9)+10,zt=Math.round(Wt/9)+10,Ct=z.grid[zt]?.[$t];if(Ct==="B"){let re=(Ft>=($t-10)*9?1:0)+(Wt>=(zt-10)*9?2:0);return!!(z.blocks[zt][$t]&1<<re)}return!Ct||Ct==="S"||Ct==="H"}let Mt=-Math.sin(G.yaw),Nt=Math.cos(G.yaw),Qt=nr(G.pitch,-.35,1.45),jt=nr(G.distance,3,65),qt=jt*Math.cos(Qt),le=qt;for(let Ft=.18;Ft<=qt+.18;Ft+=.18){let Wt=dt.x+Ft*Mt,$t=dt.z+Ft*Nt;if(gt(Wt,$t)){le=Math.max(0,Ft-.4);break}}let J=le<4.2&&le<qt?Math.sqrt(Math.max(0,Math.min(jt,6)**2-le**2)):le*Math.tan(Qt);w.position.set(dt.x+Mt*le,nr(y.y+J,.39,z.level.theme==="tunnel"?6.9:65),dt.z+Nt*le),w.aspect=e.aspect,Cs&&(w.fov=nr(2*Math.atan(.49/w.aspect)*180/Math.PI,51,105)),w.updateProjectionMatrix(),w.lookAt(y),w.updateMatrixWorld(),u.root.visible=!0,it(u,dt,0),S.update(0,z.time,w),D.update(0,w,z.shells,u.muzzle.getWorldPosition(v),dt,z.enemies,!0),lt?.begin(),t.render(M,w),lt?.finish(w,S,mt,!1,1,nt,0,G.focus||w.position.distanceTo(y),G.aperture)}function It(z,G,dt,gt){if(!M)return null;let{left:Mt,top:Nt,width:Qt,height:jt}=s.getBoundingClientRect(),qt=G-Mt-Qt/2,le=dt-Nt-jt/2,J=(Ct,re)=>Math.abs(Ct)<=Qt/2&&Math.abs(re)<=jt/2&&(!gt||Math.hypot(Ct,re)<=Math.min(Qt,jt)*.445);if(!J(qt,le))return null;let Ft=new L,Wt=e.position,$t=1/0,zt=null;for(let Ct of z.enemies){Ft.set(Ct.x,1.3,Ct.z).applyMatrix4(e.matrixWorldInverse);let re=-Ft.z;if(re<e.near||re>e.far)continue;Ft.applyMatrix4(e.projectionMatrix);let Zt=Ft.x*Qt/2,pe=-Ft.y*jt/2,_e=Ct.yaw-Math.atan2(Ct.x-Wt.x,Wt.z-Ct.z),Ze=jt*e.projectionMatrix.elements[5]/(2*re),yn=Math.max(19,8+Ze*(1.89*Math.abs(Math.cos(_e))+3.57*Math.abs(Math.sin(_e)))),di=Math.max(19,8+Ze*1.3),mn=Math.hypot(qt-Zt,le-pe);if(mn>=$t)continue;if(J(Zt,pe)){if(Math.hypot((qt-Zt)/yn,(le-pe)/di)>1)continue}else{let In=d.get(Ct.id);if(!In)continue;let Qe=new Jo;if(Qe.setFromCamera({x:2*qt/Qt,y:-2*le/jt},e),!Qe.intersectObject(In.root).length)continue}let $n=z.sightAt(Ct,Wt.x,Wt.z);tt&&$n&&($n=z.sightAt(Ct)),$n&&($t=mn,zt=$n)}return zt}function A(z,G,{x:dt=z.player.x,z:gt=z.player.z,aim:Mt=z.player.aim,pitch:Nt=z.player.pitch??-.022,zoom:Qt=!1,thermal:jt=!1,shake:qt=!0,activeInput:le=!1,photo:J=null}={}){if(!M)return;if(J){bt(z,J);return}nt+=G;let Ft=z.player;(le||Qt||Ft.speed||Ft.recoil||z.time>=1.84||Math.abs(Mt)>.001||Math.abs(Nt- -.022)>.001)&&(tt=!1),T=nr(T+G*(Qt?7.6:-9),0,1),E=T*T*(3-2*T);let Wt=62-39*E+_t*(tt?22:12-9*E),$t=!tt&&!Qt&&E<.075;e.fov!==Wt&&(e.fov=Wt,e.updateProjectionMatrix()),I=Math.min(1,I+G);let zt=I<.48?Math.exp(-I*9.8)*Math.sin(I*26)*(1-ii.smoothstep(I,.29,.48)):0,Ct=qt&&$t?1:0;if(Ct&&G>0)for(let Zt of z.shells){if(Zt.player||Z.has(Zt))continue;let pe=Zt.x-Ft.x,_e=Zt.z-Ft.z,Ze=Math.sin(Zt.yaw),yn=-Math.cos(Zt.yaw),di=pe*Ze+_e*yn,mn=pe*yn-_e*Ze;if(di>=0&&di<8&&Math.abs(mn)<5.7&&Math.abs(mn)>1.9){Z.add(Zt);let $n=(5.7-Math.abs(mn))*.113;$n>ot&&(ot=$n,At=Math.sign(mn))}}if(u.root.visible=tt,tt){it(u,Ft,G);let Zt=nr(z.time/1.84,0,1),pe=1-Zt*Zt;e.position.set(Ft.x-(5.3-2*_t)*pe,3.5+1.85*pe,Ft.z+4.25+(5.75+1.4*_t)*pe),e.lookAt(Ft.x,1.85,Ft.z-2.35-Zt*3.5+_t*2.35*pe)}else e.position.set(dt,2.75,gt),e.rotation.set(Nt,-Mt,Ct*.024*ot*At,"YXZ");e.updateMatrixWorld(),i.update(G,Ft.speed,Ft.recoil+Ct*.34*zt);let re=Math.sin(nt*53)*ot;if(i.root.position.y+=Ct*(.058*re-.056*zt),i.root.rotation.set(Ct*(.017*xt-.007*zt+.015*re),Ct*.009*ot*Math.cos(nt*41),0,"YXZ"),a.position.set(0,-.12,-4.65).applyMatrix4(e.matrixWorld),Tt(z,G),S.update(G,z.time,e),D.update(G,e,z.shells,$t?i.muzzle.getWorldPosition(v):null,Ft,z.enemies),mt+=G*(1+Math.abs(Ft.speed)*.043),$t){let Zt=r.position.subVectors(S.key.position,S.key.target.position);r.color.copy(S.key.color),Kt&&(o.color.copy(Kt.color),o.groundColor.copy(Kt.groundColor),o.intensity=Kt.intensity,c.visible&&(o.intensity*=1.48,c.intensity=Kt.intensity*(z.level.theme==="tunnel"?.98:.81)));let pe=D.emberLight;pe&&pe.intensity>l.intensity&&pe.position.distanceToSquared(e.position)<225&&(l.position.copy(pe.position),l.intensity=pe.intensity);let _e=4/Math.max(Zt.y,.12*Zt.length()),Ze=S.sunVisible===!1?0:z.occlusion(Ft.x+Zt.x*_e,Ft.z+Zt.z*_e);ie=ii.damp(ie,1-Ze,10,G),r.intensity=S.key.intensity*ie,n.fog=M.fog,n.environmentRotation.copy(M.environmentRotation),n.environment=M.environment,n.environmentIntensity=M.environmentIntensity*(.91+.33*ie)}if(jt&&Qt)Y??=p1(),Y.draw(t,M,e,d);else{if(lt?.begin(),t.render(M,e),$t){t.autoClear=!1;let Zt=e.projectionMatrix.elements,pe=Zt[10],_e=Zt[14];lt?(Zt[10]=.5*(pe+1),Zt[14]=_e*.5):t.clearDepth();try{t.render(n,e)}finally{Zt[10]=pe,Zt[14]=_e,t.autoClear=!0}}lt?.finish(e,S,mt,z.level.theme==="port"&&!Qt,1-.23*Vt*(1-xt),nt,4*E*(1-E))}Vt*=Math.exp(-G*4.1),l.intensity*=Math.exp(-G*11),xt*=Math.exp(-G*17),ot*=Math.exp(-G*7),a.intensity*=Math.exp(-G*22)}function b(){Bt||(kt=V(),Bt=new en,Bt.add(new De(p,kt),new De(p,m),new De(x,_.repair)),t.compile(Bt,e,M))}async function q(z,G){G?(n.fog=M.fog,n.environment=M.environment):(Tt(z,0),Cs&&b());let dt=M,gt=t.compile(G?n:M,e);for(;M===dt&&gt.size;){for(let Mt of gt)t.properties.get(Mt).currentProgram.isReady()&&gt.delete(Mt);gt.size&&await new Promise(Mt=>setTimeout(Mt,10))}}function k(z){A(z,0,{activeInput:!0})}function B(z){Cs&&(b(),Y??=p1(),Y.draw(t,M,e,d,Bt)),tt=z.time===0}function X(){F();for(let z of[p,x,m,g,...Object.values(_)])z.dispose();t.dispose()}return{load:ft,compile:q,warmup:k,warmSensor:B,restart:yt,frame:A,pickAim:It,event:K,resize:st,releaseGPU:Et,clear:F,destroy:X,get fov(){return tt?62+12*_t:e.fov},get lens(){return E}}}return I1(M3);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

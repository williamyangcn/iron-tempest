var ironEngine=(()=>{var sf=Object.defineProperty;var A1=Object.getOwnPropertyDescriptor;var C1=Object.getOwnPropertyNames;var R1=Object.prototype.hasOwnProperty;var Fc=(s,e)=>()=>(s&&(e=s(s=0)),e);var Qr=(s,e)=>{for(var t in e)sf(s,t,{get:e[t],enumerable:!0})},I1=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of C1(e))!R1.call(s,i)&&i!==t&&sf(s,i,{get:()=>e[i],enumerable:!(n=A1(e,i))||n.enumerable});return s};var P1=s=>I1(sf({},"__esModule",{value:!0}),s);var Hg={};Qr(Hg,{default:()=>e3});var e3,Gg=Fc(()=>{e3=window.ironPack.image("metal_plate.webp")});var Wg={};Qr(Wg,{default:()=>t3});var t3,Xg=Fc(()=>{t3=window.ironPack.image("rusty_metal_02.webp")});var qg={};Qr(qg,{default:()=>n3});var n3,Yg=Fc(()=>{n3=window.ironPack.image("armor-wear.webp")});var Zg={};Qr(Zg,{default:()=>i3});var i3,$g=Fc(()=>{i3=window.ironPack.image("stowage.webp")});var b3={};Qr(b3,{createView:()=>M3});var As={};Qr(As,{ACESFilmicToneMapping:()=>Gl,AddEquation:()=>xs,AddOperation:()=>wd,AdditiveAnimationBlendMode:()=>ku,AdditiveBlending:()=>fi,AgXToneMapping:()=>Rd,AlphaFormat:()=>Bu,AlwaysCompare:()=>Yd,AlwaysDepth:()=>Bl,AlwaysStencilFunc:()=>Th,AmbientLight:()=>wl,AnimationAction:()=>Fl,AnimationClip:()=>js,AnimationLoader:()=>Gh,AnimationMixer:()=>tu,AnimationObjectGroup:()=>eu,AnimationUtils:()=>Hh,ArcCurve:()=>Ja,ArrayCamera:()=>Pl,ArrowHelper:()=>wu,AttachedBindMode:()=>wh,Audio:()=>Ll,AudioAnalyser:()=>Qh,AudioContext:()=>Zo,AudioListener:()=>Kh,AudioLoader:()=>$h,AxesHelper:()=>Tu,BackSide:()=>vn,BasicDepthPacking:()=>Od,BasicShadowMap:()=>Hm,BatchedMesh:()=>Ga,Bone:()=>Lo,BooleanKeyframeTrack:()=>Ji,Box2:()=>uu,Box3:()=>un,Box3Helper:()=>bu,BoxGeometry:()=>Jt,BoxHelper:()=>Mu,BufferAttribute:()=>At,BufferGeometry:()=>mt,BufferGeometryLoader:()=>Il,ByteType:()=>Lu,Cache:()=>Ri,Camera:()=>wr,CameraHelper:()=>yu,CanvasTexture:()=>Zi,CapsuleGeometry:()=>Ya,CatmullRomCurve3:()=>Ir,CineonToneMapping:()=>Ad,CircleGeometry:()=>Za,ClampToEdgeWrapping:()=>ci,Clock:()=>Dl,Color:()=>He,ColorKeyframeTrack:()=>qo,ColorManagement:()=>Dt,CompressedArrayTexture:()=>zh,CompressedCubeTexture:()=>kh,CompressedTexture:()=>Ar,CompressedTextureLoader:()=>Wh,ConeGeometry:()=>$i,ConstantAlphaFactor:()=>Md,ConstantColorFactor:()=>vd,Controls:()=>Au,CubeCamera:()=>Na,CubeReflectionMapping:()=>ns,CubeRefractionMapping:()=>Ts,CubeTexture:()=>Ws,CubeTextureLoader:()=>Xh,CubeUVReflectionMapping:()=>Fr,CubicBezierCurve:()=>No,CubicBezierCurve3:()=>Ka,CubicInterpolant:()=>vl,CullFaceBack:()=>Ru,CullFaceFront:()=>id,CullFaceFrontBack:()=>Vm,CullFaceNone:()=>nd,Curve:()=>ti,CurvePath:()=>Qa,CustomBlending:()=>rd,CustomToneMapping:()=>Cd,CylinderGeometry:()=>Xn,Cylindrical:()=>cu,Data3DTexture:()=>br,DataArrayTexture:()=>Mr,DataTexture:()=>wn,DataTextureLoader:()=>qh,DataUtils:()=>Ch,DecrementStencilOp:()=>Qm,DecrementWrapStencilOp:()=>t0,DefaultLoadingManager:()=>ep,DepthFormat:()=>_r,DepthStencilFormat:()=>zr,DepthTexture:()=>qs,DetachedBindMode:()=>Pd,DirectionalLight:()=>Qi,DirectionalLightHelper:()=>vu,DiscreteInterpolant:()=>yl,DodecahedronGeometry:()=>Cr,DoubleSide:()=>Cn,DstAlphaFactor:()=>pd,DstColorFactor:()=>gd,DynamicCopyUsage:()=>m0,DynamicDrawUsage:()=>Tc,DynamicReadUsage:()=>f0,EdgesGeometry:()=>$a,EllipseCurve:()=>Rr,EqualCompare:()=>Gd,EqualDepth:()=>zl,EqualStencilFunc:()=>r0,EquirectangularReflectionMapping:()=>tr,EquirectangularRefractionMapping:()=>Ko,Euler:()=>fn,EventDispatcher:()=>ui,ExternalTexture:()=>Fo,ExtrudeGeometry:()=>il,FileLoader:()=>_i,Float16BufferAttribute:()=>Uh,Float32BufferAttribute:()=>at,FloatType:()=>Gn,Fog:()=>Oa,FogExp2:()=>Er,FramebufferTexture:()=>Oh,FrontSide:()=>qi,Frustum:()=>Ms,FrustumArray:()=>Ha,GLBufferAttribute:()=>ou,GLSL1:()=>x0,GLSL3:()=>Hu,GreaterCompare:()=>Wd,GreaterDepth:()=>Vl,GreaterEqualCompare:()=>qd,GreaterEqualDepth:()=>kl,GreaterEqualStencilFunc:()=>c0,GreaterStencilFunc:()=>a0,GridHelper:()=>xu,Group:()=>tn,HalfFloatType:()=>yi,HemisphereLight:()=>ws,HemisphereLightHelper:()=>gu,IcosahedronGeometry:()=>Lr,ImageBitmapLoader:()=>Zh,ImageLoader:()=>ji,ImageUtils:()=>Fa,IncrementStencilOp:()=>jm,IncrementWrapStencilOp:()=>e0,InstancedBufferAttribute:()=>Wn,InstancedBufferGeometry:()=>Rl,InstancedInterleavedBuffer:()=>ru,InstancedMesh:()=>Tn,Int16BufferAttribute:()=>Dh,Int32BufferAttribute:()=>Lh,Int8BufferAttribute:()=>Rh,IntType:()=>Xl,InterleavedBuffer:()=>Xs,InterleavedBufferAttribute:()=>vs,Interpolant:()=>Zs,InterpolateDiscrete:()=>wo,InterpolateLinear:()=>Ua,InterpolateSmooth:()=>Ca,InterpolationSamplingMode:()=>y0,InterpolationSamplingType:()=>v0,InvertStencilOp:()=>n0,KeepStencilOp:()=>zs,KeyframeTrack:()=>qn,LOD:()=>za,LatheGeometry:()=>sl,Layers:()=>Sr,LessCompare:()=>Hd,LessDepth:()=>Ol,LessEqualCompare:()=>Vu,LessEqualDepth:()=>Hs,LessEqualStencilFunc:()=>o0,LessStencilFunc:()=>s0,Light:()=>Ui,LightProbe:()=>Al,Line:()=>Di,Line3:()=>fu,LineBasicMaterial:()=>Kt,LineCurve:()=>Bo,LineCurve3:()=>ja,LineDashedMaterial:()=>_l,LineLoop:()=>Wa,LineSegments:()=>En,LinearFilter:()=>Xt,LinearInterpolant:()=>Xo,LinearMipMapLinearFilter:()=>qm,LinearMipMapNearestFilter:()=>Xm,LinearMipmapLinearFilter:()=>di,LinearMipmapNearestFilter:()=>jo,LinearSRGBColorSpace:()=>Gs,LinearToneMapping:()=>Td,LinearTransfer:()=>Eo,Loader:()=>An,LoaderUtils:()=>Yo,LoadingManager:()=>Qs,LoopOnce:()=>Dd,LoopPingPong:()=>Ud,LoopRepeat:()=>Ld,MOUSE:()=>zm,Material:()=>dn,MaterialLoader:()=>Cl,MathUtils:()=>ii,Matrix2:()=>hu,Matrix3:()=>yt,Matrix4:()=>ut,MaxEquation:()=>cd,Mesh:()=>It,MeshBasicMaterial:()=>Ut,MeshDepthMaterial:()=>Go,MeshDistanceMaterial:()=>Wo,MeshLambertMaterial:()=>Ys,MeshMatcapMaterial:()=>xl,MeshNormalMaterial:()=>gl,MeshPhongMaterial:()=>pl,MeshPhysicalMaterial:()=>dl,MeshStandardMaterial:()=>Lt,MeshToonMaterial:()=>ml,MinEquation:()=>ld,MirroredRepeatWrapping:()=>So,MixOperation:()=>Sd,MultiplyBlending:()=>Pu,MultiplyOperation:()=>Jo,NearestFilter:()=>_n,NearestMipMapLinearFilter:()=>Wm,NearestMipMapNearestFilter:()=>Gm,NearestMipmapLinearFilter:()=>Nr,NearestMipmapNearestFilter:()=>Du,NeutralToneMapping:()=>Id,NeverCompare:()=>Vd,NeverDepth:()=>Nl,NeverStencilFunc:()=>i0,NoBlending:()=>es,NoColorSpace:()=>Mi,NoToneMapping:()=>ts,NormalAnimationBlendMode:()=>wc,NormalBlending:()=>Ii,NotEqualCompare:()=>Xd,NotEqualDepth:()=>Hl,NotEqualStencilFunc:()=>l0,NumberKeyframeTrack:()=>$s,Object3D:()=>Tt,ObjectLoader:()=>Yh,ObjectSpaceNormalMap:()=>kd,OctahedronGeometry:()=>Ho,OneFactor:()=>ud,OneMinusConstantAlphaFactor:()=>bd,OneMinusConstantColorFactor:()=>yd,OneMinusDstAlphaFactor:()=>md,OneMinusDstColorFactor:()=>xd,OneMinusSrcAlphaFactor:()=>La,OneMinusSrcColorFactor:()=>dd,OrthographicCamera:()=>Fi,PCFShadowMap:()=>er,PCFSoftShadowMap:()=>sd,PMREMGenerator:()=>Cc,Path:()=>Pr,PerspectiveCamera:()=>Gt,Plane:()=>li,PlaneGeometry:()=>qt,PlaneHelper:()=>Su,PointLight:()=>Yn,PointLightHelper:()=>mu,Points:()=>Xa,PointsMaterial:()=>Uo,PolarGridHelper:()=>_u,PolyhedronGeometry:()=>bs,PositionalAudio:()=>jh,PropertyBinding:()=>Bt,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>Oo,QuadraticBezierCurve3:()=>zo,Quaternion:()=>hn,QuaternionKeyframeTrack:()=>Js,QuaternionLinearInterpolant:()=>Ml,RED_GREEN_RGTC2_Format:()=>bc,RED_RGTC1_Format:()=>yc,REVISION:()=>td,RGBADepthPacking:()=>zd,RGBAFormat:()=>Bn,RGBAIntegerFormat:()=>$l,RGBA_ASTC_10x10_Format:()=>pc,RGBA_ASTC_10x5_Format:()=>uc,RGBA_ASTC_10x6_Format:()=>fc,RGBA_ASTC_10x8_Format:()=>dc,RGBA_ASTC_12x10_Format:()=>mc,RGBA_ASTC_12x12_Format:()=>gc,RGBA_ASTC_4x4_Format:()=>ic,RGBA_ASTC_5x4_Format:()=>sc,RGBA_ASTC_5x5_Format:()=>rc,RGBA_ASTC_6x5_Format:()=>oc,RGBA_ASTC_6x6_Format:()=>ac,RGBA_ASTC_8x5_Format:()=>lc,RGBA_ASTC_8x6_Format:()=>cc,RGBA_ASTC_8x8_Format:()=>hc,RGBA_BPTC_Format:()=>xc,RGBA_ETC2_EAC_Format:()=>nc,RGBA_PVRTC_2BPPV1_Format:()=>Ql,RGBA_PVRTC_4BPPV1_Format:()=>jl,RGBA_S3TC_DXT1_Format:()=>ta,RGBA_S3TC_DXT3_Format:()=>na,RGBA_S3TC_DXT5_Format:()=>ia,RGBDepthPacking:()=>Zm,RGBFormat:()=>Ou,RGBIntegerFormat:()=>Ym,RGB_BPTC_SIGNED_Format:()=>_c,RGB_BPTC_UNSIGNED_Format:()=>vc,RGB_ETC1_Format:()=>ec,RGB_ETC2_Format:()=>tc,RGB_PVRTC_2BPPV1_Format:()=>Kl,RGB_PVRTC_4BPPV1_Format:()=>Jl,RGB_S3TC_DXT1_Format:()=>ea,RGDepthPacking:()=>$m,RGFormat:()=>zu,RGIntegerFormat:()=>Zl,RawShaderMaterial:()=>fl,Ray:()=>_s,Raycaster:()=>$o,RectAreaLight:()=>Tl,RedFormat:()=>kr,RedIntegerFormat:()=>Qo,ReinhardToneMapping:()=>Ed,RenderTarget:()=>Io,RenderTarget3D:()=>nu,RepeatWrapping:()=>Nn,ReplaceStencilOp:()=>Km,ReverseSubtractEquation:()=>ad,RingGeometry:()=>rl,SIGNED_RED_GREEN_RGTC2_Format:()=>Sc,SIGNED_RED_RGTC1_Format:()=>Mc,SRGBColorSpace:()=>Vt,SRGBTransfer:()=>Ot,Scene:()=>Pi,ShaderChunk:()=>xt,ShaderLib:()=>Bi,ShaderMaterial:()=>Wt,ShadowMaterial:()=>ul,Shape:()=>Xi,ShapeGeometry:()=>ol,ShapePath:()=>Eu,ShapeUtils:()=>xi,ShortType:()=>Uu,Skeleton:()=>Va,SkeletonHelper:()=>pu,SkinnedMesh:()=>ka,Source:()=>Ci,Sphere:()=>on,SphereGeometry:()=>Ss,Spherical:()=>lu,SphericalHarmonics3:()=>El,SplineCurve:()=>ko,SpotLight:()=>Sl,SpotLightHelper:()=>du,Sprite:()=>ys,SpriteMaterial:()=>Yi,SrcAlphaFactor:()=>Da,SrcAlphaSaturateFactor:()=>_d,SrcColorFactor:()=>fd,StaticCopyUsage:()=>p0,StaticDrawUsage:()=>Ao,StaticReadUsage:()=>u0,StereoCamera:()=>Jh,StreamCopyUsage:()=>g0,StreamDrawUsage:()=>h0,StreamReadUsage:()=>d0,StringKeyframeTrack:()=>Ki,SubtractEquation:()=>od,SubtractiveBlending:()=>Iu,TOUCH:()=>km,TangentSpaceNormalMap:()=>Es,TetrahedronGeometry:()=>al,Texture:()=>nn,TextureLoader:()=>Li,TextureUtils:()=>Cu,Timer:()=>au,TimestampQuery:()=>_0,TorusGeometry:()=>Ur,TorusKnotGeometry:()=>ll,Triangle:()=>Ai,TriangleFanDrawMode:()=>Bd,TriangleStripDrawMode:()=>Nd,TrianglesDrawMode:()=>Fd,TubeGeometry:()=>cl,UVMapping:()=>Wl,Uint16BufferAttribute:()=>Po,Uint32BufferAttribute:()=>Do,Uint8BufferAttribute:()=>Ih,Uint8ClampedBufferAttribute:()=>Ph,Uniform:()=>iu,UniformsGroup:()=>su,UniformsLib:()=>ot,UniformsUtils:()=>Ec,UnsignedByteType:()=>ni,UnsignedInt101111Type:()=>Nu,UnsignedInt248Type:()=>Or,UnsignedInt5999Type:()=>Fu,UnsignedIntType:()=>vi,UnsignedShort4444Type:()=>ql,UnsignedShort5551Type:()=>Yl,UnsignedShortType:()=>Br,VSMShadowMap:()=>Ni,Vector2:()=>Oe,Vector3:()=>L,Vector4:()=>wt,VectorKeyframeTrack:()=>Ks,VideoFrameTexture:()=>Bh,VideoTexture:()=>qa,WebGL3DRenderTarget:()=>Ah,WebGLArrayRenderTarget:()=>Eh,WebGLCoordinateSystem:()=>ei,WebGLCubeRenderTarget:()=>Ba,WebGLRenderTarget:()=>an,WebGLRenderer:()=>Rc,WebGLUtils:()=>rg,WebGPUCoordinateSystem:()=>vr,WebXRController:()=>Tr,WireframeGeometry:()=>hl,WrapAroundEnding:()=>To,ZeroCurvatureEnding:()=>ks,ZeroFactor:()=>hd,ZeroSlopeEnding:()=>Vs,ZeroStencilOp:()=>Jm,createCanvasElement:()=>Jd});var td="180",zm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},km={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,Ru=1,id=2,Vm=3,Hm=0,er=1,sd=2,Ni=3,qi=0,vn=1,Cn=2,es=0,Ii=1,fi=2,Iu=3,Pu=4,rd=5,xs=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,fd=202,dd=203,Da=204,La=205,pd=206,md=207,gd=208,xd=209,_d=210,vd=211,yd=212,Md=213,bd=214,Nl=0,Bl=1,Ol=2,Hs=3,zl=4,kl=5,Vl=6,Hl=7,Jo=0,Sd=1,wd=2,ts=0,Td=1,Ed=2,Ad=3,Gl=4,Cd=5,Rd=6,Id=7,wh="attached",Pd="detached",Wl=300,ns=301,Ts=302,tr=303,Ko=304,Fr=306,Nn=1e3,ci=1001,So=1002,_n=1003,Du=1004,Gm=1004,Nr=1005,Wm=1005,Xt=1006,jo=1007,Xm=1007,di=1008,qm=1008,ni=1009,Lu=1010,Uu=1011,Br=1012,Xl=1013,vi=1014,Gn=1015,yi=1016,ql=1017,Yl=1018,Or=1020,Fu=35902,Nu=35899,Bu=1021,Ou=1022,Bn=1023,_r=1026,zr=1027,kr=1028,Qo=1029,zu=1030,Zl=1031,Ym=1032,$l=1033,ea=33776,ta=33777,na=33778,ia=33779,Jl=35840,Kl=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,Mc=36284,bc=36285,Sc=36286,Dd=2200,Ld=2201,Ud=2202,wo=2300,Ua=2301,Ca=2302,ks=2400,Vs=2401,To=2402,wc=2500,ku=2501,Fd=0,Nd=1,Bd=2,Od=3200,zd=3201,Zm=3202,$m=3203,Es=0,kd=1,Mi="",Vt="srgb",Gs="srgb-linear",Eo="linear",Ot="srgb",Jm=0,zs=7680,Km=7681,jm=7682,Qm=7683,e0=34055,t0=34056,n0=5386,i0=512,s0=513,r0=514,o0=515,a0=516,l0=517,c0=518,Th=519,Vd=512,Hd=513,Gd=514,Vu=515,Wd=516,Xd=517,qd=518,Yd=519,Ao=35044,Tc=35048,h0=35040,u0=35045,f0=35049,d0=35041,p0=35046,m0=35050,g0=35042,x0="100",Hu="300 es",ei=2e3,vr=2001,_0={COMPUTE:"compute",RENDER:"render"},v0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},y0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,xr=Math.PI/180,yr=180/Math.PI;function hi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function Zd(s,e){return(s%e+e)%e}function D1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function L1(s,e,t){return s!==e?(t-s)/(e-s):0}function Ra(s,e,t){return(1-t)*s+t*e}function U1(s,e,t,n){return Ra(s,e,1-Math.exp(-t*n))}function F1(s,e=1){return e-Math.abs(Zd(s,e*2)-e)}function N1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function B1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function O1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function z1(s,e){return s+Math.random()*(e-s)}function k1(s){return s*(.5-Math.random())}function V1(s){s!==void 0&&(Dp=s);let e=Dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H1(s){return s*xr}function G1(s){return s*yr}function W1(s){return(s&s-1)===0&&s!==0}function X1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function q1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Y1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ii={DEG2RAD:xr,RAD2DEG:yr,generateUUID:hi,clamp:gt,euclideanModulo:Zd,mapLinear:D1,inverseLerp:L1,lerp:Ra,damp:U1,pingpong:F1,smoothstep:N1,smootherstep:B1,randInt:O1,randFloat:z1,randFloatSpread:k1,seededRandom:V1,degToRad:H1,radToDeg:G1,isPowerOfTwo:W1,ceilPowerOfTwo:X1,floorPowerOfTwo:q1,setQuaternionFromProperEuler:Y1,normalize:St,denormalize:Hn},Oe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(d!==x||l!==h||c!==f||u!==p){let m=1-a,g=l*h+c*f+u*p+d*x,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,g*_);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let y=a*_;if(l=l*m+h*y,c=c*m+f*y,u=u*m+p*y,d=d*m+x*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rf.copy(this).projectOnVector(e),this.sub(rf)}reflect(e){return this.sub(rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rf=new L,Lp=new hn,yt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],v=i[4],y=i[7],w=i[2],T=i[5],E=i[8];return r[0]=o*x+a*_+l*w,r[3]=o*m+a*v+l*T,r[6]=o*g+a*y+l*E,r[1]=c*x+u*_+d*w,r[4]=c*m+u*v+d*T,r[7]=c*g+u*y+d*E,r[2]=h*x+f*_+p*w,r[5]=h*m+f*v+p*T,r[8]=h*g+f*y+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(of.makeScale(e,t)),this}rotate(e){return this.premultiply(of.makeRotation(-e)),this}translate(e,t){return this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new yt;function $d(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Z1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Mo(s,e){return new Z1[s](e)}function Co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jd(){let s=Co("canvas");return s.style.display="block",s}var Up={};function Ro(s){s in Up||(Up[s]=!0,console.warn(s))}function M0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fp=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(i.r=bo(i.r),i.g=bo(i.g),i.b=bo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gs]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Fp,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var Dt=$1();function gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eo,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eo===void 0&&(eo=Co("canvas")),eo.width=e.width,eo.height=e.height;let i=eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J1=0,Ci=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(af(i[o].image)):r.push(af(i[o]))}else r=af(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function af(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K1=0,lf=new L,nn=class s extends ui{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ci,i=ci,r=Xt,o=di,a=Bn,l=ni,c=s.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=hi(),this.name="",this.source=new Ci(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Wl;nn.DEFAULT_ANISOTROPY=1;var wt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,w=(g+1)/2,T=(u+h)/4,E=(d+x)/4,R=(p+m)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=E/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=R/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=R/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new nn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ci(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mr=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eh=class extends an{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Mr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},br=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ah=class extends an{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new br(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},un=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Bc.subVectors(this.max,pa),to.subVectors(e.a,pa),no.subVectors(e.b,pa),io.subVectors(e.c,pa),Ds.subVectors(no,to),Ls.subVectors(io,no),sr.subVectors(to,io);let t=[0,-Ds.z,Ds.y,0,-Ls.z,Ls.y,0,-sr.z,sr.y,Ds.z,0,-Ds.x,Ls.z,0,-Ls.x,sr.z,0,-sr.x,-Ds.y,Ds.x,0,-Ls.y,Ls.x,0,-sr.y,sr.x,0];return!cf(t,to,no,io,Bc)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,to,no,io,Bc))?!1:(Oc.crossVectors(Ds,Ls),t=[Oc.x,Oc.y,Oc.z],cf(t,to,no,io,Bc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],wi=new L,Nc=new un,to=new L,no=new L,io=new L,Ds=new L,Ls=new L,sr=new L,pa=new L,Bc=new L,Oc=new L,rr=new L;function cf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){rr.fromArray(s,r);let a=i.x*Math.abs(rr.x)+i.y*Math.abs(rr.y)+i.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var j1=new un,ma=new L,hf=new L,on=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(hf)),this.expandByPoint(ma.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hs=new L,uf=new L,zc=new L,Us=new L,ff=new L,kc=new L,df=new L,_s=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uf.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(uf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zc),a=Us.dot(this.direction),l=-Us.dot(zc),c=Us.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uf).addScaledVector(zc,h),f}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),i=hs.dot(hs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,i,r){ff.subVectors(t,e),kc.subVectors(n,e),df.crossVectors(ff,kc);let o=this.direction.dot(df),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);let l=a*this.direction.dot(kc.crossVectors(Us,kc));if(l<0)return null;let c=a*this.direction.dot(ff.cross(Us));if(c<0||l+c>o)return null;let u=-a*Us.dot(df);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class s{constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,p,x,m)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q1,e,ex)}lookAt(e,t,n){let i=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Fs.crossVectors(n,oi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Fs.crossVectors(n,oi)),Fs.normalize(),Vc.crossVectors(oi,Fs),i[0]=Fs.x,i[4]=Vc.x,i[8]=oi.x,i[1]=Fs.y,i[5]=Vc.y,i[9]=oi.y,i[2]=Fs.z,i[6]=Vc.z,i[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],y=n[11],w=n[15],T=i[0],E=i[4],R=i[8],M=i[12],b=i[1],P=i[5],V=i[9],W=i[13],Q=i[2],me=i[6],oe=i[10],Ae=i[14],te=i[3],Y=i[7],le=i[11],Be=i[15];return r[0]=o*T+a*b+l*Q+c*te,r[4]=o*E+a*P+l*me+c*Y,r[8]=o*R+a*V+l*oe+c*le,r[12]=o*M+a*W+l*Ae+c*Be,r[1]=u*T+d*b+h*Q+f*te,r[5]=u*E+d*P+h*me+f*Y,r[9]=u*R+d*V+h*oe+f*le,r[13]=u*M+d*W+h*Ae+f*Be,r[2]=p*T+x*b+m*Q+g*te,r[6]=p*E+x*P+m*me+g*Y,r[10]=p*R+x*V+m*oe+g*le,r[14]=p*M+x*W+m*Ae+g*Be,r[3]=_*T+v*b+y*Q+w*te,r[7]=_*E+v*P+y*me+w*Y,r[11]=_*R+v*V+y*oe+w*le,r[15]=_*M+v*W+y*Ae+w*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*l*d-i*c*d-r*a*h+n*c*h+i*a*f-n*l*f)+x*(+t*l*f-t*c*h+r*o*h-i*o*f+i*c*u-r*l*u)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+g*(-i*a*u-t*l*d+t*a*h+i*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=d*m*c-x*h*c+x*l*f-a*m*f-d*l*g+a*h*g,v=p*h*c-u*m*c-p*l*f+o*m*f+u*l*g-o*h*g,y=u*x*c-p*d*c+p*a*f-o*x*f-u*a*g+o*d*g,w=p*d*l-u*x*l-p*a*h+o*x*h+u*a*m-o*d*m,T=t*_+n*v+i*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=_*E,e[1]=(x*h*r-d*m*r-x*i*f+n*m*f+d*i*g-n*h*g)*E,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*g+n*l*g)*E,e[3]=(d*l*r-a*h*r-d*i*c+n*h*c+a*i*f-n*l*f)*E,e[4]=v*E,e[5]=(u*m*r-p*h*r+p*i*f-t*m*f-u*i*g+t*h*g)*E,e[6]=(p*l*r-o*m*r-p*i*c+t*m*c+o*i*g-t*l*g)*E,e[7]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*f+t*l*f)*E,e[8]=y*E,e[9]=(p*d*r-u*x*r-p*n*f+t*x*f+u*n*g-t*d*g)*E,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*g+t*a*g)*E,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*f-t*a*f)*E,e[12]=w*E,e[13]=(u*x*i-p*d*i+p*n*h-t*x*h-u*n*m+t*d*m)*E,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*m-t*a*m)*E,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*h+t*a*h)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,_=l*c,v=l*u,y=l*d,w=n.x,T=n.y,E=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+y)*w,i[2]=(p-v)*w,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(h+g))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(p+v)*E,i[9]=(m-_)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=so.set(i[0],i[1],i[2]).length(),o=so.set(i[4],i[5],i[6]).length(),a=so.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ti.copy(this);let c=1/r,u=1/o,d=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ei,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ei,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ei)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},so=new L,Ti=new ut,Q1=new L(0,0,0),ex=new L(1,1,1),Fs=new L,Vc=new L,oi=new L,Bp=new ut,Op=new hn,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Op.setFromEuler(this),this.setFromQuaternion(Op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tx=0,zp=new L,ro=new hn,us=new ut,Hc=new L,ga=new L,nx=new L,ix=new hn,kp=new L(1,0,0),Vp=new L(0,1,0),Hp=new L(0,0,1),Gp={type:"added"},sx={type:"removed"},oo={type:"childadded",child:null},pf={type:"childremoved",child:null},Tt=class s extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new fn,n=new hn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new yt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Hp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hc.copy(e):Hc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(ga,Hc,this.up):us.lookAt(Hc,ga,this.up),this.quaternion.setFromRotationMatrix(us),i&&(us.extractRotation(i.matrixWorld),ro.setFromRotationMatrix(us),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gp),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sx),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gp),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new L,fs=new L,mf=new L,ds=new L,ao=new L,lo=new L,Wp=new L,gf=new L,xf=new L,_f=new L,vf=new wt,yf=new wt,Mf=new wt,Ai=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ei.subVectors(i,t),fs.subVectors(n,t),mf.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(fs),l=Ei.dot(mf),c=fs.dot(fs),u=fs.dot(mf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return vf.setScalar(0),yf.setScalar(0),Mf.setScalar(0),vf.fromBufferAttribute(e,t),yf.fromBufferAttribute(e,n),Mf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vf,r.x),o.addScaledVector(yf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),fs.subVectors(e,t),Ei.cross(fs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ei.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ao.subVectors(i,n),lo.subVectors(r,n),gf.subVectors(e,n);let l=ao.dot(gf),c=lo.dot(gf);if(l<=0&&c<=0)return t.copy(n);xf.subVectors(e,i);let u=ao.dot(xf),d=lo.dot(xf);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ao,o);_f.subVectors(e,r);let f=ao.dot(_f),p=lo.dot(_f);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(lo,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Wp.subVectors(r,i),a=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Wp,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function bf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=Zd(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bf(o,r,e+1/3),this.g=bf(o,r,e),this.b=bf(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=b0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Dt.workingToColorSpace(Un.copy(this),e),Math.round(gt(Un.r*255,0,255))*65536+Math.round(gt(Un.g*255,0,255))*256+Math.round(gt(Un.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,r=Un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Vt){Dt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,i=Un.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Gc);let n=Ra(Ns.h,Gc.h,t),i=Ra(Ns.s,Gc.s,t),r=Ra(Ns.l,Gc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new He;He.NAMES=b0;var rx=0,dn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Ii,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=ox();function ox(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Qn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=gt(s,-65504,65504),ms.floatView[0]=s;let e=ms.uint32View[0],t=e>>23&511;return ms.baseTable[t]+((e&8388607)>>ms.shiftTable[t])}function Ea(s){let e=s>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[e]+(s&1023)]+ms.exponentTable[e],ms.floatView[0]}var Ch=class{static toHalfFloat(e){return Qn(e)}static fromHalfFloat(e){return Ea(e)}},rn=new L,Wc=new Oe,ax=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wc.fromBufferAttribute(this,t),Wc.applyMatrix3(e),this.setXY(t,Wc.x,Wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ao&&(e.usage=this.usage),e}},Rh=class extends At{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ih=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ph=class extends At{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Dh=class extends At{constructor(e,t,n){super(new Int16Array(e),t,n)}},Po=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lh=class extends At{constructor(e,t,n){super(new Int32Array(e),t,n)}},Do=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Uh=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ea(this.array[e*this.itemSize]);return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=Qn(t),this}getY(e){let t=Ea(this.array[e*this.itemSize+1]);return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=Qn(t),this}getZ(e){let t=Ea(this.array[e*this.itemSize+2]);return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=Qn(t),this}getW(e){let t=Ea(this.array[e*this.itemSize+3]);return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=Qn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this.array[e+2]=Qn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this.array[e+2]=Qn(i),this.array[e+3]=Qn(r),this}},at=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,gi=new ut,Sf=new Tt,co=new L,ai=new un,xa=new un,xn=new L,mt=class s extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?Do:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return Sf.lookAt(e),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xa.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ai.min,xa.min),ai.expandByPoint(xn),xn.addVectors(ai.max,xa.max),ai.expandByPoint(xn)):(ai.expandByPoint(xa.min),ai.expandByPoint(xa.max))}ai.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(e,c),xn.add(co)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,u=new L,d=new L,h=new Oe,f=new Oe,p=new Oe,x=new L,m=new L;function g(R,M,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,b),h.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),a[R].add(x),a[M].add(x),a[b].add(x),l[R].add(m),l[M].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,M=_.length;R<M;++R){let b=_[R],P=b.start,V=b.count;for(let W=P,Q=P+V;W<Q;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let v=new L,y=new L,w=new L,T=new L;function E(R){w.fromBufferAttribute(i,R),T.copy(w);let M=a[R];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=_.length;R<M;++R){let b=_[R],P=b.start,V=b.count;for(let W=P,Q=P+V;W<Q;W+=3)E(e.getX(W+0)),E(e.getX(W+1)),E(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new At(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new ut,or=new _s,Xc=new on,qp=new L,qc=new L,Yc=new L,Zc=new L,wf=new L,$c=new L,Yp=new L,Jc=new L,It=class extends Tt{constructor(e=new mt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){$c.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(wf.fromBufferAttribute(d,e),o?$c.addScaledVector(wf,u):$c.addScaledVector(wf.sub(t),u))}t.add($c)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(Xc.containsPoint(or.origin)===!1&&(or.intersectSphere(Xc,qp)===null||or.origin.distanceToSquared(qp)>(e.far-e.near)**2))&&(Xp.copy(r).invert(),or.copy(e.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let T=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);i=Kc(this,g,e,n,c,u,d,T,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=Kc(this,o,e,n,c,u,d,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=v;y<w;y+=3){let T=y,E=y+1,R=y+2;i=Kc(this,g,e,n,c,u,d,T,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,y=m+2;i=Kc(this,o,e,n,c,u,d,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function cx(s,e,t,n,i,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===qi,a),l===null)return null;Jc.copy(a),Jc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jc);return c<t.near||c>t.far?null:{distance:c,point:Jc.clone(),object:s}}function Kc(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,qc),s.getVertexPosition(l,Yc),s.getVertexPosition(c,Zc);let u=cx(s,e,t,n,qc,Yc,Zc,Yp);if(u){let d=new L;Ai.getBarycoord(Yp,qc,Yc,Zc,d),i&&(u.uv=Ai.getInterpolatedAttribute(i,a,l,c,d,new Oe)),r&&(u.uv1=Ai.getInterpolatedAttribute(r,a,l,c,d,new Oe)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new L,materialIndex:0};Ai.getNormal(qc,Yc,Zc,h.normal),u.face=h,u.barycoord=d}return u}var Jt=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function p(x,m,g,_,v,y,w,T,E,R,M){let b=y/E,P=w/R,V=y/2,W=w/2,Q=T/2,me=E+1,oe=R+1,Ae=0,te=0,Y=new L;for(let le=0;le<oe;le++){let Be=le*P-W;for(let ke=0;ke<me;ke++){let it=ke*b-V;Y[x]=it*_,Y[m]=Be*v,Y[g]=Q,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(ke/E),d.push(1-le/R),Ae+=1}}for(let le=0;le<R;le++)for(let Be=0;Be<E;Be++){let ke=h+Be+me*le,it=h+Be+me*(le+1),Ke=h+(Be+1)+me*(le+1),Ve=h+(Be+1)+me*le;l.push(ke,it,Ve),l.push(it,Ke,Ve),te+=6}a.addGroup(f,te,M),f+=te,h+=Ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function On(s){let e={};for(let t=0;t<s.length;t++){let n=Vr(s[t]);for(let i in n)e[i]=n[i]}return e}function hx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Kd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Ec={clone:Vr,merge:On},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new L,Zp=new Oe,$p=new Oe,Gt=class extends wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,$p),t.subVectors($p,Zp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ho=-90,uo=1,Na=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(ho,uo,e,t);i.layers=this.layers,this.add(i);let r=new Gt(ho,uo,e,t);r.layers=this.layers,this.add(r);let o=new Gt(ho,uo,e,t);o.layers=this.layers,this.add(o);let a=new Gt(ho,uo,e,t);a.layers=this.layers,this.add(a);let l=new Gt(ho,uo,e,t);l.layers=this.layers,this.add(l);let c=new Gt(ho,uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ws=class extends nn{constructor(e=[],t=ns,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jt(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:es});r.uniforms.tEquirect.value=t;let o=new It(i,r),a=t.minFilter;return t.minFilter===di&&(t.minFilter=Xt),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},tn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Er=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Oa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pi=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new L,vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yi=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fo,_a=new L,po=new L,mo=new L,go=new Oe,va=new Oe,S0=new ut,jc=new L,ya=new L,Qc=new L,Jp=new Oe,Tf=new Oe,Kp=new Oe,ys=class extends Tt{constructor(e=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new vs(n,3,0,!1)),fo.setAttribute("uv",new vs(n,2,3,!1))}this.geometry=fo,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),S0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;eh(jc.set(-.5,-.5,0),mo,o,po,i,r),eh(ya.set(.5,-.5,0),mo,o,po,i,r),eh(Qc.set(.5,.5,0),mo,o,po,i,r),Jp.set(0,0),Tf.set(1,0),Kp.set(1,1);let a=e.ray.intersectTriangle(jc,ya,Qc,!1,_a);if(a===null&&(eh(ya.set(-.5,.5,0),mo,o,po,i,r),Tf.set(0,1),a=e.ray.intersectTriangle(jc,Qc,ya,!1,_a),a===null))return;let l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||t.push({distance:l,point:_a.clone(),uv:Ai.getInterpolation(_a,jc,ya,Qc,Jp,Tf,Kp,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eh(s,e,t,n,i,r){go.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(va.x=r*go.x-i*go.y,va.y=i*go.x+r*go.y):va.copy(go),s.copy(e),s.x+=va.x,s.y+=va.y,s.applyMatrix4(S0)}var th=new L,jp=new L,za=class extends Tt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){th.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(th);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){th.setFromMatrixPosition(e.matrixWorld),jp.setFromMatrixPosition(this.matrixWorld);let n=th.distanceTo(jp)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Qp=new L,em=new wt,tm=new wt,px=new L,nm=new ut,nh=new L,Ef=new on,im=new ut,Af=new _s,ka=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nh),this.boundingBox.expandByPoint(nh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nh),this.boundingSphere.expandByPoint(nh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ef.copy(this.boundingSphere),Ef.applyMatrix4(i),e.ray.intersectsSphere(Ef)!==!1&&(im.copy(i).invert(),Af.copy(e.ray).applyMatrix4(im),!(this.boundingBox!==null&&Af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Af)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;em.fromBufferAttribute(i.attributes.skinIndex,e),tm.fromBufferAttribute(i.attributes.skinWeight,e),Qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=tm.getComponent(r);if(o!==0){let a=em.getComponent(r);nm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(px.copy(Qp).applyMatrix4(nm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wn=class extends nn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sm=new ut,mx=new ut,Va=class s{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:mx;sm.multiplyMatrices(a,t[r]),sm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wn(t,e,e,Bn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lo),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Wn=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new ut,rm=new ut,ih=[],om=new un,gx=new ut,Ma=new It,ba=new on,Tn=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),om.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),ba.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xo),rm.multiplyMatrices(n,xo),Ma.matrixWorld=rm,Ma.raycast(e,ih);for(let o=0,a=ih.length;o<a;o++){let l=ih[o];l.instanceId=r,l.object=this,t.push(l)}ih.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(i*this.count),i,this.count,kr,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cf=new L,xx=new L,_x=new yt,li=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cf.subVectors(n,t).cross(xx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_x.getNormalMatrix(e),i=this.coplanarPoint(Cf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new on,vx=new Oe(.5,.5),sh=new L,Ms=class{constructor(e=new li,t=new li,n=new li,i=new li,r=new li,o=new li){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,f-u,g-p,w-_).normalize(),i[1].setComponents(c+o,f+u,g+p,w+_).normalize(),i[2].setComponents(c+a,f+d,g+x,w+v).normalize(),i[3].setComponents(c-a,f-d,g-x,w-v).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-h,g-m,w-y).normalize(),t===ei)i[5].setComponents(c+l,f+h,g+m,w+y).normalize();else if(t===vr)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);let t=vx.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(sh.x=i.normal.x>0?e.max.x:e.min.x,sh.y=i.normal.y>0?e.max.y:e.min.y,sh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(sh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new ut,Wi=new Ms,Ha=class s{constructor(){this.coordinateSystem=ei}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.containsPoint(e))return!0}return!1}clone(){return new s}};function Rf(s,e){return s-e}function yx(s,e){return s.z-e.z}function Mx(s,e){return e.z-s.z}var Gf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},jn=new ut,bx=new He(1,1,1),am=new Ms,Sx=new Ha,rh=new un,lr=new on,Sa=new L,lm=new L,wx=new L,If=new Gf,Fn=new It,oh=[];function Tx(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function cr(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Ga=class extends It{constructor(e,t,n=t*2,i){super(new mt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new wn(t,e,e,Bn,Gn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new wn(t,e,e,Qo,vi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new wn(t,e,e,Bn,Gn);n.colorSpace=Dt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),d=new At(u,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new At(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingBoxAt(r,rh).applyMatrix4(jn),e.union(rh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingSphereAt(r,lr).applyMatrix4(jn),e.union(lr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Rf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;jn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(bx.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Rf),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let d=t.getAttribute(u),h=n.getAttribute(u);Tx(d,h,l);let f=d.itemSize;for(let p=d.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=a.indexStart,d=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)r.setX(u+h,l+o.getX(h));for(let h=o.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,p=f.array,x=e-d;for(let m=u;m<u+h;m++)p[m]=p[m]+x;f.array.copyWithin(t,u,u+h),f.addUpdateRange(t,h),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let p=h[f],{array:x,itemSize:m}=p;x.copyWithin(e*m,u*m,(u+d)*m),p.addUpdateRange(e*m,d*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new un,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Sa.fromBufferAttribute(a,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new on;this.getBoundingBoxAt(e,rh),rh.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;o&&(d=o.getX(d)),Sa.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(Sa))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Rf);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);cr(this._multiDrawCounts,i),cr(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),cr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),cr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),cr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new mt,this._initializeGeometry(r));let o=this.geometry;r.index&&cr(r.index.array,o.index.array);for(let a in r.attributes)cr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Fn.material=this.material,Fn.geometry.index=o.index,Fn.geometry.attributes=o.attributes,Fn.geometry.boundingBox===null&&(Fn.geometry.boundingBox=new un),Fn.geometry.boundingSphere===null&&(Fn.geometry.boundingSphere=new on);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=i[c];Fn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Fn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Fn.geometry.boundingBox),this.getBoundingSphereAt(c,Fn.geometry.boundingSphere),Fn.raycast(e,oh);for(let d=0,h=oh.length;d<h;d++){let f=oh[d];f.object=this,f.batchId=a,t.push(f)}oh.length=0}Fn.material=null,Fn.geometry.index=null,Fn.geometry.attributes={},Fn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,h=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data,x=n.isArrayCamera?Sx:am;h&&!n.isArrayCamera&&(jn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),am.setFromProjectionMatrix(jn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){jn.copy(this.matrixWorld).invert(),Sa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(jn),lm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(jn);for(let v=0,y=l.length;v<y;v++)if(l[v].visible&&l[v].active){let w=l[v].geometryIndex;this.getMatrixAt(v,jn),this.getBoundingSphereAt(w,lr).applyMatrix4(jn);let T=!1;if(h&&(T=!x.intersectsSphere(lr,n)),!T){let E=d[w],R=wx.subVectors(lr.center,Sa).dot(lm);If.push(E.start,E.count,R,v)}}let g=If.list,_=this.customSort;_===null?g.sort(r.transparent?Mx:yx):_.call(this,g,n);for(let v=0,y=g.length;v<y;v++){let w=g[v];c[m]=w.start*a,u[m]=w.count,p[m]=w.index,m++}If.reset()}else for(let g=0,_=l.length;g<_;g++)if(l[g].visible&&l[g].active){let v=l[g].geometryIndex,y=!1;if(h&&(this.getMatrixAt(g,jn),this.getBoundingSphereAt(v,lr).applyMatrix4(jn),y=!x.intersectsSphere(lr,n)),!y){let w=d[v];c[m]=w.start*a,u[m]=w.count,p[m]=g,m++}}f.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Kt=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fh=new L,Nh=new L,cm=new ut,wa=new _s,ah=new on,Pf=new L,hm=new L,Di=class extends Tt{constructor(e=new mt,t=new Kt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fh.fromBufferAttribute(t,i-1),Nh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fh.distanceTo(Nh);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(i),ah.radius+=r,e.ray.intersectsSphere(ah)===!1)return;cm.copy(i).invert(),wa.copy(e.ray).applyMatrix4(cm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),v=lh(this,e,wa,l,g,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=lh(this,e,wa,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=lh(this,e,wa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=lh(this,e,wa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lh(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Fh.fromBufferAttribute(a,i),Nh.fromBufferAttribute(a,r),t.distanceSqToSegment(Fh,Nh,Pf,hm)>n)return;Pf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Pf);if(!(c<e.near||c>e.far))return{distance:c,point:hm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var um=new L,fm=new L,En=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)um.fromBufferAttribute(t,i),fm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+um.distanceTo(fm);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Di{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Uo=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dm=new ut,Wf=new _s,ch=new on,hh=new L,Xa=class extends Tt{constructor(e=new mt,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(i),ch.radius+=r,e.ray.intersectsSphere(ch)===!1)return;dm.copy(i).invert(),Wf.copy(e.ray).applyMatrix4(dm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,x=f;p<x;p++){let m=c.getX(p);hh.fromBufferAttribute(d,m),pm(hh,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,x=f;p<x;p++)hh.fromBufferAttribute(d,p),pm(hh,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pm(s,e,t,n,i,r,o){let a=Wf.distanceSqToPoint(s);if(a<t){let l=new L;Wf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qa=class extends nn{constructor(e,t,n,i,r=Xt,o=Xt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Bh=class extends qa{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Oh=class extends nn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=_n,this.minFilter=_n,this.generateMipmaps=!1,this.needsUpdate=!0}},Ar=class extends nn{constructor(e,t,n,i,r,o,a,l,c,u,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},zh=class extends Ar{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=ci,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kh=class extends Ar{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ns),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Zi=class extends nn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends nn{constructor(e,t,n=vi,i,r,o,a=_n,l=_n,c,u=_r,d=1){if(u!==_r&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ci(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ya=class s extends mt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,p=n*2+r,x=i+1,m=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,w=0,T=0;if(_<=n){let M=_/n,b=M*Math.PI/2;y=-u-e*Math.cos(b),w=e*Math.sin(b),T=-e*Math.cos(b),v=M*d}else if(_<=n+r){let M=(_-n)/r;y=-u+M*t,w=e,T=0,v=d+M*h}else{let M=(_-n-r)/n,b=M*Math.PI/2;y=u+e*Math.sin(b),w=e*Math.cos(b),T=e*Math.sin(b),v=d+h+M*d}let E=Math.max(0,Math.min(1,v/f)),R=0;_===0?R=.5/i:_===p&&(R=-.5/i);for(let M=0;M<=i;M++){let b=M/i,P=b*Math.PI*2,V=Math.sin(P),W=Math.cos(P);g.x=-w*W,g.y=y,g.z=w*V,a.push(g.x,g.y,g.z),m.set(-w*W,T,w*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+R,E)}if(_>0){let M=(_-1)*x;for(let b=0;b<i;b++){let P=M+b,V=M+b+1,W=_*x+b,Q=_*x+b+1;o.push(P,V,W),o.push(V,Q,W)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Za=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xn=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function _(){let y=new L,w=new L,T=0,E=(t-e)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,P=b*(t-e)+e;for(let V=0;V<=i;V++){let W=V/i,Q=W*l+a,me=Math.sin(Q),oe=Math.cos(Q);w.x=P*me,w.y=-b*n+m,w.z=P*oe,d.push(w.x,w.y,w.z),y.set(me,E,oe).normalize(),h.push(y.x,y.y,y.z),f.push(W,1-b),M.push(p++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<r;M++){let b=x[M][R],P=x[M+1][R],V=x[M+1][R+1],W=x[M][R+1];(e>0||M!==0)&&(u.push(b,P,W),T+=3),(t>0||M!==r-1)&&(u.push(P,V,W),T+=3)}c.addGroup(g,T,0),g+=T}function v(y){let w=p,T=new Oe,E=new L,R=0,M=y===!0?e:t,b=y===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,m*b,0),h.push(0,b,0),f.push(.5,.5),p++;let P=p;for(let V=0;V<=i;V++){let Q=V/i*l+a,me=Math.cos(Q),oe=Math.sin(Q);E.x=M*oe,E.y=m*b,E.z=M*me,d.push(E.x,E.y,E.z),h.push(0,b,0),T.x=me*.5+.5,T.y=oe*.5*b+.5,f.push(T.x,T.y),p++}for(let V=0;V<i;V++){let W=w+V,Q=P+V;y===!0?u.push(Q,Q+1,W):u.push(Q+1,Q,W),R+=3}c.addGroup(g,R,y===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$i=class s extends Xn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class s extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new L,y=new L,w=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],y),f(t[T+2],w),l(v,y,w,_)}function l(_,v,y,w){let T=w+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let M=_.clone().lerp(y,R/T),b=v.clone().lerp(y,R/T),P=T-R;for(let V=0;V<=P;V++)V===0&&R===T?E[R][V]=M:E[R][V]=M.clone().lerp(b,V/P)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){let b=Math.floor(M/2);M%2===0?(h(E[R][b+1]),h(E[R+1][b]),h(E[R][b])):(h(E[R][b+1]),h(E[R+1][b+1]),h(E[R+1][b]))}}function c(_){let v=new L;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let _=new L;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(y,1-w)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],w=o[_+4],T=Math.max(v,y,w),E=Math.min(v,y,w);T>.9&&E<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let _=new L,v=new L,y=new L,w=new L,T=new Oe,E=new Oe,R=new Oe;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(_).add(v).add(y).divideScalar(3);let P=m(w);x(T,b+0,_,P),x(E,b+2,v,P),x(R,b+4,y,P)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Cr=class s extends bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},uh=new L,fh=new L,Df=new L,dh=new Ai,$a=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(xr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=dh;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),dh.getNormal(Df),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=d[_],w=d[v],T=dh[u[_]],E=dh[u[v]],R=`${y}_${w}`,M=`${w}_${y}`;M in h&&h[M]?(Df.dot(h[M].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),h[M]=null):R in h||(h[R]={index0:c[_],index1:c[v],normal:Df.clone()})}}for(let p in h)if(h[p]){let{index0:x,index1:m}=h[p];uh.fromBufferAttribute(a,x),fh.fromBufferAttribute(a,m),f.push(uh.x,uh.y,uh.z),f.push(fh.x,fh.y,fh.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new ut;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends ti{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends Rr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ph=new L,Lf=new jd,Uf=new jd,Ff=new jd,Ir=class extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ph.subVectors(i[0],i[1]).add(i[0]),c=ph);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ph.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Lf.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,x,m),Uf.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,x,m),Ff.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Uf.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ff.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Lf.calc(l),Uf.calc(l),Ff.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mm(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Ex(s,e){let t=1-s;return t*t*e}function Ax(s,e){return 2*(1-s)*s*e}function Cx(s,e){return s*s*e}function Ia(s,e,t,n){return Ex(s,e)+Ax(s,t)+Cx(s,n)}function Rx(s,e){let t=1-s;return t*t*t*e}function Ix(s,e){let t=1-s;return 3*t*t*s*e}function Px(s,e){return 3*(1-s)*s*s*e}function Dx(s,e){return s*s*s*e}function Pa(s,e,t,n,i){return Rx(s,e)+Ix(s,t)+Px(s,n)+Dx(s,i)}var No=class extends ti{constructor(e=new Oe,t=new Oe,n=new Oe,i=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Oe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pa(e,i.x,r.x,o.x,a.x),Pa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends ti{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pa(e,i.x,r.x,o.x,a.x),Pa(e,i.y,r.y,o.y,a.y),Pa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends ti{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends ti{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends ti{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ia(e,i.x,r.x,o.x),Ia(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ti{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ia(e,i.x,r.x,o.x),Ia(e,i.y,r.y,o.y),Ia(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(mm(a,l.x,c.x,u.x,d.x),mm(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Oe().fromArray(i))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Ir,CubicBezierCurve:No,CubicBezierCurve3:Ka,EllipseCurve:Rr,LineCurve:Bo,LineCurve3:ja,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:zo,SplineCurve:ko}),Qa=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Vh[i.type]().fromJSON(i))}return this}},Pr=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oo(this.currentPoint.clone(),new Oe(e,t),new Oe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new No(this.currentPoint.clone(),new Oe(e,t),new Oe(n,i),new Oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Rr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends Pr{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Pr().fromJSON(i))}return this}};function Lx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=w0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ox(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=t;h<i;h+=t){let f=s[h],p=s[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return el(r,o,t,a,l,c,0),o}function w0(s,e,t,n,i){let r;if(i===$x(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=gm(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gm(o/n|0,s[o],s[o+1],r);return r&&Vo(r,r.next)&&(nl(r),r=r.next),r}function Dr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Vo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function el(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Gx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Fx(s,n,i,r):Ux(s)){e.push(l.i,s.i,c.i),nl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Nx(Dr(s),e),el(s,e,t,n,i,r,2)):o===2&&Bx(s,e,t,n,i,r):el(Dr(s),e,t,n,i,r,1);break}}}function Ux(s){let e=s.prev,t=s,n=s.next;if(Yt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Aa(i,a,r,l,o,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Yt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),x=Math.max(a,l,c),m=Math.max(u,d,h),g=Xf(f,p,e,t,n),_=Xf(x,m,e,t,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Aa(a,u,l,d,c,h,v.x,v.y)&&Yt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Aa(a,u,l,d,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Aa(a,u,l,d,c,h,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Aa(a,u,l,d,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Nx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Vo(n,i)&&E0(n,t,t.next,i)&&tl(n,i)&&tl(i,n)&&(e.push(n.i,t.i,i.i),nl(t),nl(t.next),t=s=i),t=t.next}while(t!==s);return Dr(t)}function Bx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qx(o,a)){let l=A0(o,a);o=Dr(o,o.next),l=Dr(l,l.next),el(o,e,t,n,i,r,0),el(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ox(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=w0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Xx(c))}i.sort(zx);for(let r=0;r<i.length;r++)t=kx(i[r],t);return t}function zx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function kx(s,e){let t=Vx(s,e);if(!t)return e;let n=A0(t,s);return Dr(n,n.next),Dr(t,t.next)}function Vx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Vo(s,t))return t;do{if(Vo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&T0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);tl(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Hx(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Hx(s,e){return Yt(s.prev,s,e.prev)<0&&Yt(e.next,s,s.next)<0}function Gx(s,e,t,n){let i=s;do i.z===0&&(i.z=Xf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wx(i)}function Wx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Xf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function T0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Aa(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&T0(s,e,t,n,i,r,o,a)}function qx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Yx(s,e)&&(tl(s,e)&&tl(e,s)&&Zx(s,e)&&(Yt(s.prev,s,e.prev)||Yt(s,e.prev,e))||Vo(s,e)&&Yt(s.prev,s,s.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Vo(s,e){return s.x===e.x&&s.y===e.y}function E0(s,e,t,n){let i=gh(Yt(s,e,t)),r=gh(Yt(s,e,n)),o=gh(Yt(t,n,s)),a=gh(Yt(t,n,e));return!!(i!==r&&o!==a||i===0&&mh(s,t,e)||r===0&&mh(s,n,e)||o===0&&mh(t,s,n)||a===0&&mh(t,e,n))}function mh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function gh(s){return s>0?1:s<0?-1:0}function Yx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function tl(s,e){return Yt(s.prev,s,s.next)<0?Yt(s,e,s.next)>=0&&Yt(s,s.prev,e)>=0:Yt(s,e,s.prev)<0||Yt(s,s.next,e)<0}function Zx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function A0(s,e){let t=qf(s.i,s.x,s.y),n=qf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gm(s,e,t,n){let i=qf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $x(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Yf=class{static triangulate(e,t,n=2){return Lx(e,t,n)}},xi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];xm(e),_m(n,e);let o=e.length;t.forEach(xm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,_m(n,t[l]);let a=Yf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _m(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var il=class s extends mt{constructor(e=new Xi([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Jx,v,y=!1,w,T,E,R;g&&(v=g.getSpacedPoints(u),y=!0,h=!1,w=g.computeFrenetFrames(u,!1),T=new L,E=new L,R=new L),h||(m=0,f=0,p=0,x=0);let M=a.extractPoints(c),b=M.shape,P=M.holes;if(!xi.isClockWise(b)){b=b.reverse();for(let he=0,ve=P.length;he<ve;he++){let ye=P[he];xi.isClockWise(ye)&&(P[he]=ye.reverse())}}function W(he){let ye=10000000000000001e-36,ne=he[0];for(let Te=1;Te<=he.length;Te++){let H=Te%he.length,K=he[H],Se=K.x-ne.x,Re=K.y-ne.y,A=Se*Se+Re*Re,S=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(ne.x),Math.abs(ne.y)),q=ye*S*S;if(A<=q){he.splice(H,1),Te--;continue}ne=K}}W(b),P.forEach(W);let Q=P.length,me=b;for(let he=0;he<Q;he++){let ve=P[he];b=b.concat(ve)}function oe(he,ve,ye){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ve,ye)}let Ae=b.length;function te(he,ve,ye){let ne,Te,H,K=he.x-ve.x,Se=he.y-ve.y,Re=ye.x-he.x,A=ye.y-he.y,S=K*K+Se*Se,q=K*A-Se*Re;if(Math.abs(q)>Number.EPSILON){let k=Math.sqrt(S),N=Math.sqrt(Re*Re+A*A),X=ve.x-Se/k,O=ve.y+K/k,G=ye.x-A/N,de=ye.y+Re/N,xe=((G-X)*A-(de-O)*Re)/(K*A-Se*Re);ne=X+K*xe-he.x,Te=O+Se*xe-he.y;let Me=ne*ne+Te*Te;if(Me<=2)return new Oe(ne,Te);H=Math.sqrt(Me/2)}else{let k=!1;K>Number.EPSILON?Re>Number.EPSILON&&(k=!0):K<-Number.EPSILON?Re<-Number.EPSILON&&(k=!0):Math.sign(Se)===Math.sign(A)&&(k=!0),k?(ne=-Se,Te=K,H=Math.sqrt(S)):(ne=K,Te=Se,H=Math.sqrt(S/2))}return new Oe(ne/H,Te/H)}let Y=[];for(let he=0,ve=me.length,ye=ve-1,ne=he+1;he<ve;he++,ye++,ne++)ye===ve&&(ye=0),ne===ve&&(ne=0),Y[he]=te(me[he],me[ye],me[ne]);let le=[],Be,ke=Y.concat();for(let he=0,ve=Q;he<ve;he++){let ye=P[he];Be=[];for(let ne=0,Te=ye.length,H=Te-1,K=ne+1;ne<Te;ne++,H++,K++)H===Te&&(H=0),K===Te&&(K=0),Be[ne]=te(ye[ne],ye[H],ye[K]);le.push(Be),ke=ke.concat(Be)}let it;if(m===0)it=xi.triangulateShape(me,P);else{let he=[],ve=[];for(let ye=0;ye<m;ye++){let ne=ye/m,Te=f*Math.cos(ne*Math.PI/2),H=p*Math.sin(ne*Math.PI/2)+x;for(let K=0,Se=me.length;K<Se;K++){let Re=oe(me[K],Y[K],H);J(Re.x,Re.y,-Te),ne===0&&he.push(Re)}for(let K=0,Se=Q;K<Se;K++){let Re=P[K];Be=le[K];let A=[];for(let S=0,q=Re.length;S<q;S++){let k=oe(Re[S],Be[S],H);J(k.x,k.y,-Te),ne===0&&A.push(k)}ne===0&&ve.push(A)}}it=xi.triangulateShape(he,ve)}let Ke=it.length,Ve=p+x;for(let he=0;he<Ae;he++){let ve=h?oe(b[he],ke[he],Ve):b[he];y?(E.copy(w.normals[0]).multiplyScalar(ve.x),T.copy(w.binormals[0]).multiplyScalar(ve.y),R.copy(v[0]).add(E).add(T),J(R.x,R.y,R.z)):J(ve.x,ve.y,0)}for(let he=1;he<=u;he++)for(let ve=0;ve<Ae;ve++){let ye=h?oe(b[ve],ke[ve],Ve):b[ve];y?(E.copy(w.normals[he]).multiplyScalar(ye.x),T.copy(w.binormals[he]).multiplyScalar(ye.y),R.copy(v[he]).add(E).add(T),J(R.x,R.y,R.z)):J(ye.x,ye.y,d/u*he)}for(let he=m-1;he>=0;he--){let ve=he/m,ye=f*Math.cos(ve*Math.PI/2),ne=p*Math.sin(ve*Math.PI/2)+x;for(let Te=0,H=me.length;Te<H;Te++){let K=oe(me[Te],Y[Te],ne);J(K.x,K.y,d+ye)}for(let Te=0,H=P.length;Te<H;Te++){let K=P[Te];Be=le[Te];for(let Se=0,Re=K.length;Se<Re;Se++){let A=oe(K[Se],Be[Se],ne);y?J(A.x,A.y+v[u-1].y,v[u-1].x+ye):J(A.x,A.y,d+ye)}}}ge(),Z();function ge(){let he=i.length/3;if(h){let ve=0,ye=Ae*ve;for(let ne=0;ne<Ke;ne++){let Te=it[ne];_e(Te[2]+ye,Te[1]+ye,Te[0]+ye)}ve=u+m*2,ye=Ae*ve;for(let ne=0;ne<Ke;ne++){let Te=it[ne];_e(Te[0]+ye,Te[1]+ye,Te[2]+ye)}}else{for(let ve=0;ve<Ke;ve++){let ye=it[ve];_e(ye[2],ye[1],ye[0])}for(let ve=0;ve<Ke;ve++){let ye=it[ve];_e(ye[0]+Ae*u,ye[1]+Ae*u,ye[2]+Ae*u)}}n.addGroup(he,i.length/3-he,0)}function Z(){let he=i.length/3,ve=0;ee(me,ve),ve+=me.length;for(let ye=0,ne=P.length;ye<ne;ye++){let Te=P[ye];ee(Te,ve),ve+=Te.length}n.addGroup(he,i.length/3-he,1)}function ee(he,ve){let ye=he.length;for(;--ye>=0;){let ne=ye,Te=ye-1;Te<0&&(Te=he.length-1);for(let H=0,K=u+m*2;H<K;H++){let Se=Ae*H,Re=Ae*(H+1),A=ve+ne+Se,S=ve+Te+Se,q=ve+Te+Re,k=ve+ne+Re;ie(A,S,q,k)}}}function J(he,ve,ye){l.push(he),l.push(ve),l.push(ye)}function _e(he,ve,ye){Ee(he),Ee(ve),Ee(ye);let ne=i.length/3,Te=_.generateTopUV(n,i,ne-3,ne-2,ne-1);F(Te[0]),F(Te[1]),F(Te[2])}function ie(he,ve,ye,ne){Ee(he),Ee(ve),Ee(ne),Ee(ve),Ee(ye),Ee(ne);let Te=i.length/3,H=_.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);F(H[0]),F(H[1]),F(H[3]),F(H[1]),F(H[2]),F(H[3])}function Ee(he){i.push(l[he*3+0]),i.push(l[he*3+1]),i.push(l[he*3+2])}function F(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vh[i.type]().fromJSON(i)),new s(n,e.options)}},Jx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Oe(r,o),new Oe(a,l),new Oe(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Oe(o,1-l),new Oe(c,1-d),new Oe(h,1-p),new Oe(x,1-g)]:[new Oe(a,1-l),new Oe(u,1-d),new Oe(f,1-p),new Oe(m,1-g)]}};function Kx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Lr=class s extends bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},sl=class s extends mt{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=gt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new L,h=new Oe,f=new L,p=new L,x=new L,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let v=n+_*u*i,y=Math.sin(v),w=Math.cos(v);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*w,o.push(d.x,d.y,d.z),h.x=_/t,h.y=T/(e.length-1),a.push(h.x,h.y);let E=l[3*T+0]*y,R=l[3*T+1],M=l[3*T+0]*w;c.push(E,R,M)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,w=y,T=y+e.length,E=y+e.length+1,R=y+1;r.push(w,T,R),r.push(E,R,T)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class s extends bs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},qt=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*h-o;for(let v=0;v<c;v++){let y=v*d-r;p.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),T=_+1+c*g;f.push(v,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},rl=class s extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new L,p=new Oe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,v=_,y=_+n+1,w=_+n+2,T=_+1;a.push(v,y,T),a.push(y,w,T)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ol=class s extends mt{constructor(e=new Xi([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];xi.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=xi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],v=_[0]+d,y=_[1]+d,w=_[2]+d;n.push(v,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function jx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ss=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new L,h=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;d.x=-e*Math.cos(i+T*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(i+T*r)*Math.sin(o+v*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(T+y,1-v),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let v=u[g][_+1],y=u[g][_],w=u[g+1][_],T=u[g+1][_+1];(g!==0||o>0)&&f.push(v,y,T),(g!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},al=class s extends bs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ur=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new L,d=new L,h=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ll=class s extends mt{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],d=new L,h=new L,f=new L,p=new L,x=new L,m=new L,g=new L;for(let v=0;v<=n;++v){let y=v/n*r*Math.PI*2;_(y,r,o,e,f),_(y+.01,r,o,e,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=i;++w){let T=w/i*Math.PI*2,E=-t*Math.cos(T),R=t*Math.sin(T);d.x=f.x+(E*g.x+R*x.x),d.y=f.y+(E*g.y+R*x.y),d.z=f.z+(E*g.z+R*x.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(v/n),u.push(w/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let w=(i+1)*(v-1)+(y-1),T=(i+1)*v+(y-1),E=(i+1)*v+y,R=(i+1)*(v-1)+y;a.push(w,T,R),a.push(T,E,R)}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2));function _(v,y,w,T,E){let R=Math.cos(v),M=Math.sin(v),b=w/y*v,P=Math.cos(b);E.x=T*(2+P)*.5*R,E.y=T*(2+P)*M*.5,E.z=T*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},cl=class s extends mt{constructor(e=new zo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Oe,u=new L,d=[],h=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),g()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],w=o.binormals[v];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);l.x=M*y.x+R*w.x,l.y=M*y.y+R*w.y,l.z=M*y.z+R*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){let w=(i+1)*(v-1)+(y-1),T=(i+1)*v+(y-1),E=(i+1)*v+y,R=(i+1)*(v-1)+y;p.push(w,T,R),p.push(T,E,R)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)c.x=v/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hl=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new L,r=new L;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,x=h+f;p<x;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),_=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,_),vm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),vm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new at(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function vm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var ym=Object.freeze({__proto__:null,BoxGeometry:Jt,CapsuleGeometry:Ya,CircleGeometry:Za,ConeGeometry:$i,CylinderGeometry:Xn,DodecahedronGeometry:Cr,EdgesGeometry:$a,ExtrudeGeometry:il,IcosahedronGeometry:Lr,LatheGeometry:sl,OctahedronGeometry:Ho,PlaneGeometry:qt,PolyhedronGeometry:bs,RingGeometry:rl,ShapeGeometry:ol,SphereGeometry:Ss,TetrahedronGeometry:al,TorusGeometry:Ur,TorusKnotGeometry:ll,TubeGeometry:cl,WireframeGeometry:hl}),ul=class extends dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},fl=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pl=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends dn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gl=class extends dn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ys=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xl=class extends dn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new He(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends Kt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function gr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function C0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function R0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Qd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Qx(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){d.push(c.times[f]);for(let x=0;x<u;++x)h.push(c.values[f*u+x])}}d.length!==0&&(c.times=gr(d,c.times.constructor),c.values=gr(h,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function e_(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let p=a.times.length-1,x;if(r<=a.times[0]){let g=u,_=d-u;x=a.values.slice(g,_)}else if(r>=a.times[p]){let g=p*d+u,_=g+d-u;x=a.values.slice(g,_)}else{let g=a.createInterpolant(),_=u,v=d-u;g.evaluate(r),x=g.resultBuffer.slice(_,v)}l==="quaternion"&&new hn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let _=g*f+h;if(l==="quaternion")hn.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let v=f-h*2;for(let y=0;y<v;++y)c.values[_+y]-=x[y]}}}return s.blendMode=ku,s}var Hh=class{static convertArray(e,t){return gr(e,t)}static isTypedArray(e){return C0(e)}static getKeyframeOrder(e){return R0(e)}static sortedArray(e,t,n){return Zf(e,t,n)}static flattenJSON(e,t,n,i){Qd(e,t,n,i)}static subclip(e,t,n,i,r=30){return Qx(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return e_(e,t,n,i)}},Zs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Zs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vs:r=e,a=2*t-n;break;case To:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vs:o=e,l=2*n-t;break;case To:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+_*o[c+w]+v*o[l+w]+y*o[d+w];return r}},Xo=class extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},yl=class extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&C0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[h+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ua;var Ji=class extends qn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=wo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};qo.prototype.ValueTypeName="color";var $s=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};$s.prototype.ValueTypeName="number";var Ml=class extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Js=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends qn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=wo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};Ks.prototype.ValueTypeName="vector";var js=class{constructor(e="",t=-1,n=[],i=wc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=R0(l);l=Zf(l,1,u),c=Zf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $s(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,p,x){if(f.length!==0){let m=[],g=[];Qd(f,m,g,p),m.length!==0&&x.push(new d(h,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let x=0;x<h[p].morphTargets.length;x++)f[h[p].morphTargets[x]]=-1;for(let x in f){let m=[],g=[];for(let _=0;_!==h[p].morphTargets.length;++_){let v=h[p];m.push(v.time),g.push(v.morphTarget===x?1:0)}i.push(new $s(".morphTargetInfluence["+x+"]",m,g))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(Ks,f+".position",h,"pos",i),n(Js,f+".quaternion",h,"rot",i),n(Ks,f+".scale",h,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return qo;case"quaternion":return Js;case"bool":case"boolean":return Ji;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function n_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t_(s.type);if(s.times===void 0){let t=[],n=[];Qd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ri={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qs=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ep=new Qs,An=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},$f=class extends Error{constructor(e,t){super(e),this.response=t}},_i=class extends An{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ri.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ps[e]!==void 0){ps[e].push({onLoad:t,onProgress:n,onError:i});return}ps[e]=[],ps[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ps[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,x=0,m=new ReadableStream({start(g){_();function _(){d.read().then(({done:v,value:y})=>{if(v)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let T=0,E=u.length;T<E;T++){let R=u[T];R.onProgress&&R.onProgress(w)}g.enqueue(y),_()}},v=>{g.error(v)})}}});return new Response(m)}else throw new $f(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ri.add(`file:${e}`,c);let u=ps[e];delete ps[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ps[e];if(u===void 0)throw this.manager.itemError(e),c;delete ps[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Gh=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=js.parse(e[n]);t.push(i)}return t}},Wh=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Ar,l=new _i(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(d){l.load(e[d],function(h){let f=r.parse(h,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=Xt),a.image=o,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let d=0,h=e.length;d<h;++d)u(d);else l.load(e,function(d){let h=r.parse(d,!0);if(h.isCubemap){let f=h.mipmaps.length/h.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let x=0;x<h.mipmapCount;x++)o[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+x]),o[p].format=h.format,o[p].width=h.width,o[p].height=h.height}a.image=o}else a.image.width=h.width,a.image.height=h.height,a.mipmaps=h.mipmaps;h.mipmapCount===1&&(a.minFilter=Xt),a.format=h.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},_o=new WeakMap,ji=class extends An{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=_o.get(o);d===void 0&&(d=[],_o.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Co("img");function l(){u(),t&&t(this);let d=_o.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}_o.delete(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),Ri.remove(`image:${e}`);let h=_o.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}_o.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ri.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Xh=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=new Ws;r.colorSpace=Vt;let o=new ji(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},qh=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new wn,a=new _i(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:ci,o.wrapT=c.wrapT!==void 0?c.wrapT:ci,o.magFilter=c.magFilter!==void 0?c.magFilter:Xt,o.minFilter=c.minFilter!==void 0?c.minFilter:Xt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=di),c.mipmapCount===1&&(o.minFilter=Xt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},Li=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=new nn,o=new ji(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ui=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ws=class extends Ui{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nf=new ut,Mm=new L,bm=new L,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),Nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jf=class extends bl{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sl=class extends Ui{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sm=new ut,Ta=new L,Bf=new L,Kf=class extends bl{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ta),Bf.copy(n.position),Bf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bf),n.updateMatrixWorld(),i.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Sm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sm,n.coordinateSystem,n.reversedDepth)}},Yn=class extends Ui{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fi=class extends wr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jf=class extends bl{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Ui{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wl=class extends Ui{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Tl=class extends Ui{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},El=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new L)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Al=class extends Ui{constructor(e=new El,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Cl=class s extends An{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new _i(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new He().setHex(o.value);break;case"v2":i.uniforms[r].value=new Oe().fromArray(o.value);break;case"v3":i.uniforms[r].value=new L().fromArray(o.value);break;case"v4":i.uniforms[r].value=new wt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new yt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new ut().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Oe().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ul,SpriteMaterial:Yi,RawShaderMaterial:fl,ShaderMaterial:Wt,PointsMaterial:Uo,MeshPhysicalMaterial:dl,MeshStandardMaterial:Lt,MeshPhongMaterial:pl,MeshToonMaterial:ml,MeshNormalMaterial:gl,MeshLambertMaterial:Ys,MeshDepthMaterial:Go,MeshDistanceMaterial:Wo,MeshBasicMaterial:Ut,MeshMatcapMaterial:xl,LineDashedMaterial:_l,LineBasicMaterial:Kt,Material:dn};return new t[e]}},Yo=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rl=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Il=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),_=Mo(m.type,g),v=new Xs(_,m.stride);return v.uuid=m.uuid,t[p]=v,v}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let o=e.isInstancedBufferGeometry?new Rl:new mt,a=e.data.index;if(a!==void 0){let f=Mo(a.type,a.array);o.setIndex(new At(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);x=new vs(m,p.itemSize,p.offset,p.normalized)}else{let m=Mo(p.type,p.array),g=p.isInstancedBufferAttribute?Wn:At;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(f,x)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let _=p[m],v;if(_.isInterleavedBufferAttribute){let y=i(e.data,_.data);v=new vs(y,_.itemSize,_.offset,_.normalized)}else{let y=Mo(_.type,_.array);v=new At(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[f]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let x=d[f];o.addGroup(x.start,x.count,x.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(o.boundingSphere=new on().fromJSON(h)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Yh=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?Yo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new _i(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+e+".",d.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Yo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new _i(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),t!==void 0){let d=!1;for(let h in o)if(o[h].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Xi().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new Va().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Il;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in ym?a=ym[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Cl;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=js.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(u)}else return l.data?{data:Mo(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Qs(t);r=new ji(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){let d=e[c],h=d.url;if(Array.isArray(h)){let f=[];for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new wn(g.data,g.width,g.height)))}i[d.uuid]=new Ci(f)}else{let f=a(d.url);i[d.uuid]=new Ci(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Mo(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new ji(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new wn(p.data,p.width,p.height)))}n[l.uuid]=new Ci(u)}else{let u=await r(l.url);n[l.uuid]=new Ci(u)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,u;Array.isArray(c)?(u=new Ws,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new wn:u=new nn,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,i_)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],wm),u.wrapT=n(a.wrap[1],wm)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Tm)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Tm)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(e,t,n,i,r){let o;function a(h){return t[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",h),t[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let f=[];for(let p=0,x=h.length;p<x;p++){let m=h[p];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",h),n[h]}}function c(h){return i[h]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",h),i[h]}let u,d;switch(e.type){case"Scene":o=new Pi,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new He(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Oa(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Er(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Gt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Fi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new wl(e.color,e.intensity);break;case"DirectionalLight":o=new Qi(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Yn(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Tl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Sl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new ws(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Al().fromJSON(e);break;case"SkinnedMesh":u=a(e.geometry),d=l(e.material),o=new ka(u,d),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),d=l(e.material),o=new It(u,d);break;case"InstancedMesh":u=a(e.geometry),d=l(e.material);let h=e.count,f=e.instanceMatrix,p=e.instanceColor;o=new Tn(u,d,h),o.instanceMatrix=new Wn(new Float32Array(f.array),16),p!==void 0&&(o.instanceColor=new Wn(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":u=a(e.geometry),d=l(e.material),o=new Ga(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),o.geometry=u,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let m=null,g=null;return x.boundingBox!==void 0&&(m=new un().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(g=new on().fromJSON(x.boundingSphere)),{...x,boundingBox:m,boundingSphere:g}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new on().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new un().fromJSON(e.boundingBox));break;case"LOD":o=new za;break;case"Line":o=new Di(a(e.geometry),l(e.material));break;case"LineLoop":o=new Wa(a(e.geometry),l(e.material));break;case"LineSegments":o=new En(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Xa(a(e.geometry),l(e.material));break;case"Sprite":o=new ys(l(e.material));break;case"Group":o=new tn;break;case"Bone":o=new Lo;break;default:o=new Tt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let f=0;f<h.length;f++)o.add(this.parseObject(h[f],t,n,i,r))}if(e.animations!==void 0){let h=e.animations;for(let f=0;f<h.length;f++){let p=h[f];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let h=e.levels;for(let f=0;f<h.length;f++){let p=h[f],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Tt}})}},i_={UVMapping:Wl,CubeReflectionMapping:ns,CubeRefractionMapping:Ts,EquirectangularReflectionMapping:tr,EquirectangularRefractionMapping:Ko,CubeUVReflectionMapping:Fr},wm={RepeatWrapping:Nn,ClampToEdgeWrapping:ci,MirroredRepeatWrapping:So},Tm={NearestFilter:_n,NearestMipmapNearestFilter:Du,NearestMipmapLinearFilter:Nr,LinearFilter:Xt,LinearMipmapNearestFilter:jo,LinearMipmapLinearFilter:di},Of=new WeakMap,Zh=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Of.has(o)===!0)i&&i(Of.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Of.set(l,c),Ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xh,Zo=class{static getContext(){return xh===void 0&&(xh=new(window.AudioContext||window.webkitAudioContext)),xh}static setContext(e){xh=e}},$h=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new _i(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);Zo.getContext().decodeAudioData(c,function(d){t(d)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}},Em=new ut,Am=new ut,hr=new ut,Jh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Gt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Gt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,hr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(xr*t.fov*.5)/t.zoom,a,l;Am.elements[12]=-i,Em.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,hr.elements[0]=2*t.near/(l-a),hr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(hr),a=-o*t.aspect-r,l=o*t.aspect-r,hr.elements[0]=2*t.near/(l-a),hr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(hr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Am),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Em)}},Pl=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Dl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ur=new L,zf=new hn,s_=new L,fr=new L,dr=new L,Kh=class extends Tt{constructor(){super(),this.type="AudioListener",this.context=Zo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ur,zf,s_),fr.set(0,0,-1).applyQuaternion(zf),dr.set(0,1,0).applyQuaternion(zf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ur.x,n),t.positionY.linearRampToValueAtTime(ur.y,n),t.positionZ.linearRampToValueAtTime(ur.z,n),t.forwardX.linearRampToValueAtTime(fr.x,n),t.forwardY.linearRampToValueAtTime(fr.y,n),t.forwardZ.linearRampToValueAtTime(fr.z,n),t.upX.linearRampToValueAtTime(dr.x,n),t.upY.linearRampToValueAtTime(dr.y,n),t.upZ.linearRampToValueAtTime(dr.z,n)}else t.setPosition(ur.x,ur.y,ur.z),t.setOrientation(fr.x,fr.y,fr.z,dr.x,dr.y,dr.z)}},Ll=class extends Tt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},pr=new L,Cm=new hn,r_=new L,mr=new L,jh=class extends Ll{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(pr,Cm,r_),mr.set(0,0,1).applyQuaternion(Cm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(pr.x,n),t.positionY.linearRampToValueAtTime(pr.y,n),t.positionZ.linearRampToValueAtTime(pr.z,n),t.orientationX.linearRampToValueAtTime(mr.x,n),t.orientationY.linearRampToValueAtTime(mr.y,n),t.orientationZ.linearRampToValueAtTime(mr.z,n)}else t.setPosition(pr.x,pr.y,pr.z),t.setOrientation(mr.x,mr.y,mr.z)}},Qh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){hn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;hn.multiplyQuaternionsFlat(e,o,e,t,e,n),hn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},tp="\\[\\]\\.:\\/",o_=new RegExp("["+tp+"]","g"),np="[^"+tp+"]",a_="[^"+tp.replace("\\.","")+"]",l_=/((?:WC+[\/:])*)/.source.replace("WC",np),c_=/(WCOD+)?/.source.replace("WCOD",a_),h_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),u_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),f_=new RegExp("^"+l_+c_+h_+u_+"$"),d_=["material","materials","bones","map"],Qf=class{constructor(e,t,n){let i=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(e){let t=f_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);d_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Qf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=hi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let u=0,d=arguments.length;u!==d;++u){let h=arguments[u],f=h.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(h);for(let x=0,m=o;x!==m;++x)r[x].push(new Bt(h,n[x],i[x]))}else if(p<c){a=e[p];let x=--c,m=e[x];t[m.uuid]=p,e[p]=m,t[f]=x,e[x]=h;for(let g=0,_=o;g!==_;++g){let v=r[g],y=v[x],w=v[p];v[p]=y,w===void 0&&(w=new Bt(h,n[g],i[g])),v[x]=w}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,u=t[c];if(u!==void 0&&u>=r){let d=r++,h=e[d];t[h.uuid]=u,e[u]=h,t[c]=d,e[d]=l;for(let f=0,p=i;f!==p;++f){let x=n[f],m=x[d],g=x[u];x[u]=m,x[d]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],u=c.uuid,d=t[u];if(d!==void 0)if(delete t[u],d<r){let h=--r,f=e[h],p=--o,x=e[p];t[f.uuid]=d,e[d]=f,t[x.uuid]=h,e[h]=x,e.pop();for(let m=0,g=i;m!==g;++m){let _=n[m],v=_[h],y=_[p];_[d]=v,_[h]=y,_.pop()}}else{let h=--o,f=e[h];h>0&&(t[f.uuid]=d),e[d]=f,e.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[d]=m[h],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,d=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(d);for(let h=u,f=l.length;h!==f;++h){let p=l[h];d[h]=new Bt(p,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Fl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ks,endingEnd:ks};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ku:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case wc:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Ud;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Dd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Vs,i.endingEnd=Vs):(e?i.endingStart=this.zeroSlopeAtStart?Vs:ks:i.endingStart=To,t?i.endingEnd=this.zeroSlopeAtEnd?Vs:ks:i.endingEnd=To)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},p_=new Float32Array(1),tu=class extends ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==r;++d){let h=i[d],f=h.name,p=u[f];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;p=new Ul(Bt.create(n,f,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let d=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete d[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Xo(new Float32Array(2),new Float32Array(2),1,p_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?js.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=wc),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Fl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?js.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},nu=class extends Io{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new br(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},iu=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},m_=0,su=class extends ui{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:m_++}),this.name="",this.usage=Ao,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},ru=class extends Xs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},ou=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Rm=new ut,$o=class{constructor(e,t,n=0,i=1/0){this.ray=new _s(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(e,t=!0,n=[]){return ed(e,this,n,t),n.sort(Im),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ed(e[i],this,n,t);return n.sort(Im),n}};function Im(s,e){return s.distance-e.distance}function ed(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ed(r[o],e,t,!0)}}var au=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=g_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function g_(){this._document.hidden===!1&&this.reset()}var lu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},cu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},hu=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Pm=new Oe,uu=class{constructor(e=new Oe(1/0,1/0),t=new Oe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dm=new L,_h=new L,vo=new L,yo=new L,kf=new L,x_=new L,__=new L,fu=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dm.subVectors(e,this.start),_h.subVectors(this.end,this.start);let n=_h.dot(_h),r=_h.dot(Dm)/n;return t&&(r=gt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=x_,n=__){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;vo.subVectors(c,a),yo.subVectors(u,l),kf.subVectors(a,l);let d=vo.dot(vo),h=yo.dot(yo),f=yo.dot(kf);if(d<=i&&h<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(d<=i)r=0,o=f/h,o=gt(o,0,1);else{let p=vo.dot(kf);if(h<=i)o=0,r=gt(-p/d,0,1);else{let x=vo.dot(yo),m=d*h-x*x;m!==0?r=gt((x*f-p*h)/m,0,1):r=0,o=(x*r+f)/h,o<0?(o=0,r=gt(-p/d,0,1)):o>1&&(o=1,r=gt((x-p)/d,0,1))}}return t.copy(a).add(vo.multiplyScalar(r)),n.copy(l).add(yo.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Lm=new L,du=class extends Tt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new mt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,u=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new at(i,3));let r=new Kt({fog:!1,toneMapped:!1});this.cone=new En(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Lm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Lm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Os=new L,vh=new ut,Vf=new ut,pu=class extends En{constructor(e){let t=I0(e),n=new mt,i=[],r=[];for(let c=0;c<t.length;c++){let u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new at(i,3)),n.setAttribute("color",new at(r,3));let o=new Kt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new He(255),l=new He(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Vf.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(vh.multiplyMatrices(Vf,a.matrixWorld),Os.setFromMatrixPosition(vh),i.setXYZ(o,Os.x,Os.y,Os.z),vh.multiplyMatrices(Vf,a.parent.matrixWorld),Os.setFromMatrixPosition(vh),i.setXYZ(o+1,Os.x,Os.y,Os.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function I0(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...I0(s.children[t]));return e}var mu=class extends It{constructor(e,t,n){let i=new Ss(t,4,2),r=new Ut({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},v_=new L,Um=new He,Fm=new He,gu=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ho(t);i.rotateY(Math.PI*.5),this.material=new Ut({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new At(o,3)),this.add(new It(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Um.copy(this.light.color),Fm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Um:Fm;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(v_.setFromMatrixPosition(this.light.matrixWorld).negate())}},xu=class extends En{constructor(e=10,t=10,n=4473924,i=8947848){n=new He(n),i=new He(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,f=0,p=-a;h<=t;h++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=h===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new mt;u.setAttribute("position",new at(l,3)),u.setAttribute("color",new at(c,3));let d=new Kt({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},_u=class extends En{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new He(r),o=new He(o);let a=[],l=[];if(t>1)for(let d=0;d<t;d++){let h=d/t*(Math.PI*2),f=Math.sin(h)*e,p=Math.cos(h)*e;a.push(0,0,0),a.push(f,0,p);let x=d&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let h=d&1?r:o,f=e-e/n*d;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;a.push(m,0,g),l.push(h.r,h.g,h.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,a.push(m,0,g),l.push(h.r,h.g,h.b)}}let c=new mt;c.setAttribute("position",new at(a,3)),c.setAttribute("color",new at(l,3));let u=new Kt({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Nm=new L,yh=new L,Bm=new L,vu=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new mt;i.setAttribute("position",new at([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Kt({fog:!1,toneMapped:!1});this.lightPlane=new Di(i,r),this.add(this.lightPlane),i=new mt,i.setAttribute("position",new at([0,0,0,0,0,1],3)),this.targetLine=new Di(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Nm.setFromMatrixPosition(this.light.matrixWorld),yh.setFromMatrixPosition(this.light.target.matrixWorld),Bm.subVectors(yh,Nm),this.lightPlane.lookAt(yh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(yh),this.targetLine.scale.z=Bm.length()}},Mh=new L,$t=new wr,yu=class extends En{constructor(e){let t=new mt,n=new Kt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new at(i,3)),t.setAttribute("color",new at(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new He(16755200),u=new He(16711680),d=new He(43775),h=new He(16777215),f=new He(3355443);this.setColors(c,u,d,h,f)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if($t.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===ei)r=-1,o=1;else if(this.camera.coordinateSystem===vr)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);en("c",t,e,$t,0,0,r),en("t",t,e,$t,0,0,o),en("n1",t,e,$t,-n,-i,r),en("n2",t,e,$t,n,-i,r),en("n3",t,e,$t,-n,i,r),en("n4",t,e,$t,n,i,r),en("f1",t,e,$t,-n,-i,o),en("f2",t,e,$t,n,-i,o),en("f3",t,e,$t,-n,i,o),en("f4",t,e,$t,n,i,o),en("u1",t,e,$t,n*.7,i*1.1,r),en("u2",t,e,$t,-n*.7,i*1.1,r),en("u3",t,e,$t,0,i*2,r),en("cf1",t,e,$t,-n,0,o),en("cf2",t,e,$t,n,0,o),en("cf3",t,e,$t,0,-i,o),en("cf4",t,e,$t,0,i,o),en("cn1",t,e,$t,-n,0,r),en("cn2",t,e,$t,n,0,r),en("cn3",t,e,$t,0,-i,r),en("cn4",t,e,$t,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function en(s,e,t,n,i,r,o){Mh.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,u=a.length;c<u;c++)l.setXYZ(a[c],Mh.x,Mh.y,Mh.z)}}var bh=new un,Mu=class extends En{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new mt;r.setIndex(new At(n,1)),r.setAttribute("position",new At(i,3)),super(r,new Kt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&bh.setFromObject(this.object),bh.isEmpty())return;let e=bh.min,t=bh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},bu=class extends En{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new mt;r.setIndex(new At(n,1)),r.setAttribute("position",new at(i,3)),super(r,new Kt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Su=class extends Di{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new mt;o.setAttribute("position",new at(r,3)),o.computeBoundingSphere(),super(o,new Kt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new mt;l.setAttribute("position",new at(a,3)),l.computeBoundingSphere(),this.add(new It(l,new Ut({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Om=new L,Sh,Hf,wu=class extends Tt{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Sh===void 0&&(Sh=new mt,Sh.setAttribute("position",new at([0,0,0,0,1,0],3)),Hf=new $i(.5,1,5,1),Hf.translate(0,-.5,0)),this.position.copy(t),this.line=new Di(Sh,new Kt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new It(Hf,new Ut({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Om.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Om,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Tu=class extends En{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new mt;i.setAttribute("position",new at(t,3)),i.setAttribute("color",new at(n,3));let r=new Kt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new He,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Eu=class{constructor(){this.type="ShapePath",this.color=new He,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Pr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){let _=[];for(let v=0,y=g.length;v<y;v++){let w=g[v],T=new Xi;T.curves=w.curves,_.push(T)}return _}function n(g,_){let v=_.length,y=!1;for(let w=v-1,T=0;T<v;w=T++){let E=_[w],R=_[T],M=R.x-E.x,b=R.y-E.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(E=_[T],M=-M,R=_[w],b=-b),g.y<E.y||g.y>R.y)continue;if(g.y===E.y){if(g.x===E.x)return!0}else{let P=b*(g.x-E.x)-M*(g.y-E.y);if(P===0)return!0;if(P<0)continue;y=!y}}else{if(g.y!==E.y)continue;if(R.x<=g.x&&g.x<=E.x||E.x<=g.x&&g.x<=R.x)return!0}}return y}let i=xi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Xi,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;let d=[],h=[],f=[],p=0,x;h[p]=void 0,f[p]=[];for(let g=0,_=r.length;g<_;g++)a=r[g],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!u&&h[p]&&p++,h[p]={s:new Xi,p:x},h[p].s.curves=a.curves,u&&p++,f[p]=[]):f[p].push({h:a,p:x[0]});if(!h[0])return t(r);if(h.length>1){let g=!1,_=0;for(let v=0,y=h.length;v<y;v++)d[v]=[];for(let v=0,y=h.length;v<y;v++){let w=f[v];for(let T=0;T<w.length;T++){let E=w[T],R=!0;for(let M=0;M<h.length;M++)n(E.p,h[M].p)&&(v!==M&&_++,R?(R=!1,d[M].push(E)):g=!0);R&&d[v].push(E)}}_>0&&g===!1&&(f=d)}let m;for(let g=0,_=h.length;g<_;g++){l=h[g].s,c.push(l),m=f[g];for(let v=0,y=m.length;v<y;v++)l.holes.push(m[v].h)}return c}},Au=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function y_(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function M_(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function b_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Gu(s,e,t,n){let i=S_(n);switch(t){case Bu:return s*e;case kr:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case zu:return s*e*2/i.components*i.byteLength;case Zl:return s*e*2/i.components*i.byteLength;case Ou:return s*e*3/i.components*i.byteLength;case Bn:return s*e*4/i.components*i.byteLength;case $l:return s*e*4/i.components*i.byteLength;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Ql:return Math.max(s,16)*Math.max(e,8)/4;case Jl:case jl:return Math.max(s,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case vc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case bc:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S_(s){switch(s){case ni:case Lu:return{byteLength:1,components:1};case Br:case Uu:case yi:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case vi:case Xl:case Gn:return{byteLength:4,components:1};case Fu:case Nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Cu=class{static contain(e,t){return y_(e,t)}static cover(e,t){return M_(e,t)}static fill(e){return b_(e)}static getByteLength(e,t,n,i){return Gu(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function eg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function w_(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,D_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
}`,wv=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cy=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,my=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,zy=`uniform vec3 diffuse;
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
}`,ky=`#define LAMBERT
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
}`,Vy=`#define LAMBERT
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,Ky=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform float rotation;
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
}`,i2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:T_,alphahash_pars_fragment:E_,alphamap_fragment:A_,alphamap_pars_fragment:C_,alphatest_fragment:R_,alphatest_pars_fragment:I_,aomap_fragment:P_,aomap_pars_fragment:D_,batching_pars_vertex:L_,batching_vertex:U_,begin_vertex:F_,beginnormal_vertex:N_,bsdfs:B_,iridescence_fragment:O_,bumpmap_pars_fragment:z_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:H_,clipping_planes_vertex:G_,color_fragment:W_,color_pars_fragment:X_,color_pars_vertex:q_,color_vertex:Y_,common:Z_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:J_,displacementmap_pars_vertex:K_,displacementmap_vertex:j_,emissivemap_fragment:Q_,emissivemap_pars_fragment:ev,colorspace_fragment:tv,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:sv,envmap_pars_fragment:rv,envmap_pars_vertex:ov,envmap_physical_pars_fragment:xv,envmap_vertex:av,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:hv,fog_pars_fragment:uv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:dv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:_v,lights_toon_pars_fragment:vv,lights_phong_fragment:yv,lights_phong_pars_fragment:Mv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:wv,lights_fragment_maps:Tv,lights_fragment_end:Ev,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Rv,logdepthbuf_vertex:Iv,map_fragment:Pv,map_pars_fragment:Dv,map_particle_fragment:Lv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Bv,morphcolor_vertex:Ov,morphnormal_vertex:zv,morphtarget_pars_vertex:kv,morphtarget_vertex:Vv,normal_fragment_begin:Hv,normal_fragment_maps:Gv,normal_pars_fragment:Wv,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Zv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Kv,opaque_fragment:jv,packing:Qv,premultiplied_alpha_fragment:ey,project_vertex:ty,dithering_fragment:ny,dithering_pars_fragment:iy,roughnessmap_fragment:sy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ay,shadowmap_vertex:ly,shadowmask_pars_fragment:cy,skinbase_vertex:hy,skinning_pars_vertex:uy,skinning_vertex:fy,skinnormal_vertex:dy,specularmap_fragment:py,specularmap_pars_fragment:my,tonemapping_fragment:gy,tonemapping_pars_fragment:xy,transmission_fragment:_y,transmission_pars_fragment:vy,uv_pars_fragment:yy,uv_pars_vertex:My,uv_vertex:by,worldpos_vertex:Sy,background_vert:wy,background_frag:Ty,backgroundCube_vert:Ey,backgroundCube_frag:Ay,cube_vert:Cy,cube_frag:Ry,depth_vert:Iy,depth_frag:Py,distanceRGBA_vert:Dy,distanceRGBA_frag:Ly,equirect_vert:Uy,equirect_frag:Fy,linedashed_vert:Ny,linedashed_frag:By,meshbasic_vert:Oy,meshbasic_frag:zy,meshlambert_vert:ky,meshlambert_frag:Vy,meshmatcap_vert:Hy,meshmatcap_frag:Gy,meshnormal_vert:Wy,meshnormal_frag:Xy,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:Zy,meshphysical_frag:$y,meshtoon_vert:Jy,meshtoon_frag:Ky,points_vert:jy,points_frag:Qy,shadow_vert:e2,shadow_frag:t2,sprite_vert:n2,sprite_frag:i2},ot={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Bi={basic:{uniforms:On([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:On([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new He(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:On([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:On([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:On([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new He(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:On([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:On([ot.points,ot.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:On([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:On([ot.common,ot.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:On([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:On([ot.sprite,ot.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:On([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:On([ot.lights,ot.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Bi.physical={uniforms:On([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Wu={r:0,b:0,g:0},Hr=new fn,s2=new ut;function r2(s,e,t,n,i,r,o){let a=new He(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=p(v);w===null?g(a,l):w&&w.isColor&&(g(w,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let w=p(y);w&&(w.isCubeTexture||w.mapping===Fr)?(u===void 0&&(u=new It(new Jt(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Vr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Hr.copy(y.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s2.makeRotationFromEuler(Hr)),u.material.toneMapped=Dt.getTransfer(w.colorSpace)!==Ot,(d!==w||h!==w.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=w,h=w.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new It(new qt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Vr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,h=w.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(Wu,Kd(s)),n.buffers.color.setClear(Wu.r,Wu.g,Wu.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:_}}function o2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(b,P,V,W,Q){let me=!1,oe=d(W,V,P);r!==oe&&(r=oe,c(r.object)),me=f(b,W,V,Q),me&&p(b,W,V,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(me||o)&&(o=!1,y(b,P,V,W),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function d(b,P,V){let W=V.wireframe===!0,Q=n[b.id];Q===void 0&&(Q={},n[b.id]=Q);let me=Q[P.id];me===void 0&&(me={},Q[P.id]=me);let oe=me[W];return oe===void 0&&(oe=h(l()),me[W]=oe),oe}function h(b){let P=[],V=[],W=[];for(let Q=0;Q<t;Q++)P[Q]=0,V[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:W,object:b,attributes:{},index:null}}function f(b,P,V,W){let Q=r.attributes,me=P.attributes,oe=0,Ae=V.getAttributes();for(let te in Ae)if(Ae[te].location>=0){let le=Q[te],Be=me[te];if(Be===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(Be=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(Be=b.instanceColor)),le===void 0||le.attribute!==Be||Be&&le.data!==Be.data)return!0;oe++}return r.attributesNum!==oe||r.index!==W}function p(b,P,V,W){let Q={},me=P.attributes,oe=0,Ae=V.getAttributes();for(let te in Ae)if(Ae[te].location>=0){let le=me[te];le===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let Be={};Be.attribute=le,le&&le.data&&(Be.data=le.data),Q[te]=Be,oe++}r.attributes=Q,r.attributesNum=oe,r.index=W}function x(){let b=r.newAttributes;for(let P=0,V=b.length;P<V;P++)b[P]=0}function m(b){g(b,0)}function g(b,P){let V=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;V[b]=1,W[b]===0&&(s.enableVertexAttribArray(b),W[b]=1),Q[b]!==P&&(s.vertexAttribDivisor(b,P),Q[b]=P)}function _(){let b=r.newAttributes,P=r.enabledAttributes;for(let V=0,W=P.length;V<W;V++)P[V]!==b[V]&&(s.disableVertexAttribArray(V),P[V]=0)}function v(b,P,V,W,Q,me,oe){oe===!0?s.vertexAttribIPointer(b,P,V,Q,me):s.vertexAttribPointer(b,P,V,W,Q,me)}function y(b,P,V,W){x();let Q=W.attributes,me=V.getAttributes(),oe=P.defaultAttributeValues;for(let Ae in me){let te=me[Ae];if(te.location>=0){let Y=Q[Ae];if(Y===void 0&&(Ae==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),Ae==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let le=Y.normalized,Be=Y.itemSize,ke=e.get(Y);if(ke===void 0)continue;let it=ke.buffer,Ke=ke.type,Ve=ke.bytesPerElement,ge=Ke===s.INT||Ke===s.UNSIGNED_INT||Y.gpuType===Xl;if(Y.isInterleavedBufferAttribute){let Z=Y.data,ee=Z.stride,J=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let _e=0;_e<te.locationSize;_e++)g(te.location+_e,Z.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _e=0;_e<te.locationSize;_e++)m(te.location+_e);s.bindBuffer(s.ARRAY_BUFFER,it);for(let _e=0;_e<te.locationSize;_e++)v(te.location+_e,Be/te.locationSize,Ke,le,ee*Ve,(J+Be/te.locationSize*_e)*Ve,ge)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<te.locationSize;Z++)g(te.location+Z,Y.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<te.locationSize;Z++)m(te.location+Z);s.bindBuffer(s.ARRAY_BUFFER,it);for(let Z=0;Z<te.locationSize;Z++)v(te.location+Z,Be/te.locationSize,Ke,le,Be*Ve,Be/te.locationSize*Z*Ve,ge)}}else if(oe!==void 0){let le=oe[Ae];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(te.location,le);break;case 3:s.vertexAttrib3fv(te.location,le);break;case 4:s.vertexAttrib4fv(te.location,le);break;default:s.vertexAttrib1fv(te.location,le)}}}}_()}function w(){R();for(let b in n){let P=n[b];for(let V in P){let W=P[V];for(let Q in W)u(W[Q].object),delete W[Q];delete P[V]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let V in P){let W=P[V];for(let Q in W)u(W[Q].object),delete W[Q];delete P[V]}delete n[b.id]}function E(b){for(let P in n){let V=n[P];if(V[b.id]===void 0)continue;let W=V[b.id];for(let Q in W)u(W[Q].object),delete W[Q];delete V[b.id]}}function R(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function a2(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let p=0;p<d;p++)f+=u[p];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*h[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function l2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Bn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ni&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!R)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function c2(s){let e=this,t=null,n=0,i=!1,r=!1,o=new li,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,v=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,v,f);for(let w=0;w!==v;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function h2(s){let e=new WeakMap;function t(o,a){return a===tr?o.mapping=ns:a===Ko&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===tr||a===Ko)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ba(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ra=4,P0=[.125,.215,.35,.446,.526,.582],Xr=20,ip=new Fi,D0=new He,sp=null,rp=0,op=0,ap=!1,Wr=(1+Math.sqrt(5))/2,sa=1/Wr,L0=[new L(-Wr,sa,0),new L(Wr,sa,0),new L(-sa,0,Wr),new L(sa,0,Wr),new L(0,Wr,-sa),new L(0,Wr,sa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],u2=new L,Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=u2}=r;sp=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sp,rp,op),this._renderer.xr.enabled=ap,e.scissorTest=!1,Xu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sp=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:yi,format:Bn,colorSpace:Gs,depthBuffer:!1},i=U0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f2(r)),this._blurMaterial=d2(r,e,t)}return i}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,ip)}_sceneToCubeUV(e,t,n,i,r){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(D0),d.toneMapping=ts,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new Ut({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new It(new Jt,x),g=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,g=!0):(x.color.copy(D0),g=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;Xu(i,y*w,v>2?w:0,w,w),d.setRenderTarget(i),g&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ns||e.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Xu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ip)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=L0[(i-r-1)%L0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new It(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xr-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):Xr;m>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xr}`);let g=[],_=0;for(let E=0;E<Xr;++E){let R=E/x,M=Math.exp(-R*R/2);g.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<g.length;E++)g[E]=g[E]/_;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-ra?i-v+ra:0),T=4*(this._cubeSize-y);Xu(t,w,T,3*y,2*y),l.setRenderTarget(t),l.render(d,ip)}};function f2(s){let e=[],t=[],n=[],i=s,r=s-ra+1+P0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-ra?l=P0[o-s+ra-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,x=3,m=2,g=1,_=new Float32Array(x*p*f),v=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,R=T>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(M,x*p*T),v.set(h,m*p*T);let b=[T,T,T,T,T,T];y.set(b,g*p*T)}let w=new mt;w.setAttribute("position",new At(_,x)),w.setAttribute("uv",new At(v,m)),w.setAttribute("faceIndex",new At(y,g)),e.push(w),i>ra&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function U0(s,e,t){let n=new an(s,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function d2(s,e,t){let n=new Float32Array(Xr),i=new L(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xp(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function F0(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xp(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function N0(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function xp(){return`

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
	`}function p2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===tr||l===Ko,u=l===ns||l===Ts;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Cc(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new Cc(s)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function m2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function g2(s,e,t,n){let i={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],T=_[v+1],E=_[v+2];h.push(w,T,T,E,E,w)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,T=v+1,E=v+2;h.push(w,T,T,E,E,w)}}else return;let m=new($d(h)?Do:Po)(h,1);m.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function x2(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function d(h,f,p,x){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)c(h[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=f[_]*x[_];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function _2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function v2(s,e,t){let n=new WeakMap,i=new wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*d),E=new Mr(T,y,w,d);E.type=Gn,E.needsUpdate=!0;let R=v*4;for(let b=0;b<d;b++){let P=m[b],V=g[b],W=_[b],Q=y*w*4*b;for(let me=0;me<P.count;me++){let oe=me*R;f===!0&&(i.fromBufferAttribute(P,me),T[Q+oe+0]=i.x,T[Q+oe+1]=i.y,T[Q+oe+2]=i.z,T[Q+oe+3]=0),p===!0&&(i.fromBufferAttribute(V,me),T[Q+oe+4]=i.x,T[Q+oe+5]=i.y,T[Q+oe+6]=i.z,T[Q+oe+7]=0),x===!0&&(i.fromBufferAttribute(W,me),T[Q+oe+8]=i.x,T[Q+oe+9]=i.y,T[Q+oe+10]=i.z,T[Q+oe+11]=W.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new Oe(y,w)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function y2(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var tg=new nn,B0=new qs(1,1),ng=new Mr,ig=new br,sg=new Ws,O0=[],z0=[],k0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function aa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=O0[i];if(r===void 0&&(r=new Float32Array(i),O0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function pn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function mn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yu(s,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function M2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function b2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2fv(this.addr,e),mn(t,e)}}function S2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;s.uniform3fv(this.addr,e),mn(t,e)}}function w2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4fv(this.addr,e),mn(t,e)}}function T2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;H0.set(n),s.uniformMatrix2fv(this.addr,!1,H0),mn(t,n)}}function E2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;V0.set(n),s.uniformMatrix3fv(this.addr,!1,V0),mn(t,n)}}function A2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;k0.set(n),s.uniformMatrix4fv(this.addr,!1,k0),mn(t,n)}}function C2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function R2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2iv(this.addr,e),mn(t,e)}}function I2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3iv(this.addr,e),mn(t,e)}}function P2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4iv(this.addr,e),mn(t,e)}}function D2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function L2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2uiv(this.addr,e),mn(t,e)}}function U2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3uiv(this.addr,e),mn(t,e)}}function F2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4uiv(this.addr,e),mn(t,e)}}function N2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(B0.compareFunction=Vu,r=B0):r=tg,t.setTexture2D(e||r,i)}function B2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ig,i)}function O2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sg,i)}function z2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ng,i)}function k2(s){switch(s){case 5126:return M2;case 35664:return b2;case 35665:return S2;case 35666:return w2;case 35674:return T2;case 35675:return E2;case 35676:return A2;case 5124:case 35670:return C2;case 35667:case 35671:return R2;case 35668:case 35672:return I2;case 35669:case 35673:return P2;case 5125:return D2;case 36294:return L2;case 36295:return U2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return z2}}function V2(s,e){s.uniform1fv(this.addr,e)}function H2(s,e){let t=aa(e,this.size,2);s.uniform2fv(this.addr,t)}function G2(s,e){let t=aa(e,this.size,3);s.uniform3fv(this.addr,t)}function W2(s,e){let t=aa(e,this.size,4);s.uniform4fv(this.addr,t)}function X2(s,e){let t=aa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function q2(s,e){let t=aa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Y2(s,e){let t=aa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Z2(s,e){s.uniform1iv(this.addr,e)}function $2(s,e){s.uniform2iv(this.addr,e)}function J2(s,e){s.uniform3iv(this.addr,e)}function K2(s,e){s.uniform4iv(this.addr,e)}function j2(s,e){s.uniform1uiv(this.addr,e)}function Q2(s,e){s.uniform2uiv(this.addr,e)}function eM(s,e){s.uniform3uiv(this.addr,e)}function tM(s,e){s.uniform4uiv(this.addr,e)}function nM(s,e,t){let n=this.cache,i=e.length,r=Yu(t,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||tg,r[o])}function iM(s,e,t){let n=this.cache,i=e.length,r=Yu(t,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ig,r[o])}function sM(s,e,t){let n=this.cache,i=e.length,r=Yu(t,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||sg,r[o])}function rM(s,e,t){let n=this.cache,i=e.length,r=Yu(t,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ng,r[o])}function oM(s){switch(s){case 5126:return V2;case 35664:return H2;case 35665:return G2;case 35666:return W2;case 35674:return X2;case 35675:return q2;case 35676:return Y2;case 5124:case 35670:return Z2;case 35667:case 35671:return $2;case 35668:case 35672:return J2;case 35669:case 35673:return K2;case 5125:return j2;case 36294:return Q2;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}var cp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k2(t.type)}},hp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oM(t.type)}},up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;function G0(s,e){s.seq.push(e),s.map[e.id]=e}function aM(s,e,t){let n=s.name,i=n.length;for(lp.lastIndex=0;;){let r=lp.exec(n),o=lp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){G0(t,c===void 0?new cp(a,s,e):new hp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new up(a),G0(t,d)),t=d}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);aM(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function W0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var lM=37297,cM=0;function hM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var X0=new yt;function uM(s){Dt._getMatrix(X0,Dt.workingColorSpace,s);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Eo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function q0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hM(s.getShaderSource(e),a)}else return r}function fM(s,e){let t=uM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dM(s,e){let t;switch(e){case Td:t="Linear";break;case Ed:t="Reinhard";break;case Ad:t="Cineon";break;case Gl:t="ACESFilmic";break;case Rd:t="AgX";break;case Id:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qu=new L;function pM(){Dt.getLuminanceCoefficients(qu);let s=qu.x.toFixed(4),e=qu.y.toFixed(4),t=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function gM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ac(s){return s!==""}function Y0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Z0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _M=/^[ \t]*#include +<([\w\d./]+)>/gm;function fp(s){return s.replace(_M,yM)}var vM=new Map;function yM(s,e){let t=xt[e];if(t===void 0){let n=vM.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fp(t)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(s){return s.replace(MM,bM)}function bM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function J0(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function SM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===er?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function wM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case Ts:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ts:e="ENVMAP_MODE_REFRACTION";break}return e}function EM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jo:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function AM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function CM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=SM(t),c=wM(t),u=TM(t),d=EM(t),h=AM(t),f=mM(t),p=gM(r),x=i.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ac).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ac).join(`
`),g.length>0&&(g+=`
`)):(m=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),g=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?xt.tonemapping_pars_fragment:"",t.toneMapping!==ts?dM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,fM("linearToOutputTexel",t.outputColorSpace),pM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ac).join(`
`)),o=fp(o),o=Y0(o,t),o=Z0(o,t),a=fp(a),a=Y0(a,t),a=Z0(a,t),o=$0(o),a=$0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+m+o,y=_+g+a,w=W0(i,i.VERTEX_SHADER,v),T=W0(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x)||"",W=i.getShaderInfoLog(w)||"",Q=i.getShaderInfoLog(T)||"",me=V.trim(),oe=W.trim(),Ae=Q.trim(),te=!0,Y=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,T);else{let le=q0(i,w,"vertex"),Be=q0(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+me+`
`+le+`
`+Be)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(oe===""||Ae==="")&&(Y=!1);Y&&(P.diagnostics={runnable:te,programLog:me,vertexShader:{log:oe,prefix:m},fragmentShader:{log:Ae,prefix:g}})}i.deleteShader(w),i.deleteShader(T),R=new oa(i,x),M=xM(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,lM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var RM=0,dp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pp(e),t.set(e,n)),n}},pp=class{constructor(e){this.id=RM++,this.code=e,this.usedTimes=0}};function IM(s,e,t,n,i,r,o){let a=new Sr,l=new dp,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,V,W){let Q=V.fog,me=W.geometry,oe=M.isMeshStandardMaterial?V.environment:null,Ae=(M.isMeshStandardMaterial?t:e).get(M.envMap||oe),te=Ae&&Ae.mapping===Fr?Ae.image.height:null,Y=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let le=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Be=le!==void 0?le.length:0,ke=0;me.morphAttributes.position!==void 0&&(ke=1),me.morphAttributes.normal!==void 0&&(ke=2),me.morphAttributes.color!==void 0&&(ke=3);let it,Ke,Ve,ge;if(Y){let _t=Bi[Y];it=_t.vertexShader,Ke=_t.fragmentShader}else it=M.vertexShader,Ke=M.fragmentShader,l.update(M),Ve=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);let Z=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),J=W.isInstancedMesh===!0,_e=W.isBatchedMesh===!0,ie=!!M.map,Ee=!!M.matcap,F=!!Ae,he=!!M.aoMap,ve=!!M.lightMap,ye=!!M.bumpMap,ne=!!M.normalMap,Te=!!M.displacementMap,H=!!M.emissiveMap,K=!!M.metalnessMap,Se=!!M.roughnessMap,Re=M.anisotropy>0,A=M.clearcoat>0,S=M.dispersion>0,q=M.iridescence>0,k=M.sheen>0,N=M.transmission>0,X=Re&&!!M.anisotropyMap,O=A&&!!M.clearcoatMap,G=A&&!!M.clearcoatNormalMap,de=A&&!!M.clearcoatRoughnessMap,xe=q&&!!M.iridescenceMap,Me=q&&!!M.iridescenceThicknessMap,Ne=k&&!!M.sheenColorMap,Qe=k&&!!M.sheenRoughnessMap,je=!!M.specularMap,qe=!!M.specularColorMap,lt=!!M.specularIntensityMap,$=N&&!!M.transmissionMap,Fe=N&&!!M.thicknessMap,We=!!M.gradientMap,$e=!!M.alphaMap,ze=M.alphaTest>0,Ce=!!M.alphaHash,rt=!!M.extensions,Ze=ts;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let pt={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:it,fragmentShader:Ke,defines:M.defines,customVertexShaderID:Ve,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:_e,batchingColor:_e&&W._colorsTexture!==null,instancing:J,instancingColor:J&&W.instanceColor!==null,instancingMorph:J&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Gs,alphaToCoverage:!!M.alphaToCoverage,map:ie,matcap:Ee,envMap:F,envMapMode:F&&Ae.mapping,envMapCubeUVHeight:te,aoMap:he,lightMap:ve,bumpMap:ye,normalMap:ne,displacementMap:h&&Te,emissiveMap:H,normalMapObjectSpace:ne&&M.normalMapType===kd,normalMapTangentSpace:ne&&M.normalMapType===Es,metalnessMap:K,roughnessMap:Se,anisotropy:Re,anisotropyMap:X,clearcoat:A,clearcoatMap:O,clearcoatNormalMap:G,clearcoatRoughnessMap:de,dispersion:S,iridescence:q,iridescenceMap:xe,iridescenceThicknessMap:Me,sheen:k,sheenColorMap:Ne,sheenRoughnessMap:Qe,specularMap:je,specularColorMap:qe,specularIntensityMap:lt,transmission:N,transmissionMap:$,thicknessMap:Fe,gradientMap:We,opaque:M.transparent===!1&&M.blending===Ii&&M.alphaToCoverage===!1,alphaMap:$e,alphaTest:ze,alphaHash:Ce,combine:M.combine,mapUv:ie&&x(M.map.channel),aoMapUv:he&&x(M.aoMap.channel),lightMapUv:ve&&x(M.lightMap.channel),bumpMapUv:ye&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:Te&&x(M.displacementMap.channel),emissiveMapUv:H&&x(M.emissiveMap.channel),metalnessMapUv:K&&x(M.metalnessMap.channel),roughnessMapUv:Se&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:O&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:G&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&x(M.sheenRoughnessMap.channel),specularMapUv:je&&x(M.specularMap.channel),specularColorMapUv:qe&&x(M.specularColorMap.channel),specularIntensityMapUv:lt&&x(M.specularIntensityMap.channel),transmissionMapUv:$&&x(M.transmissionMap.channel),thicknessMapUv:Fe&&x(M.thicknessMap.channel),alphaMapUv:$e&&x(M.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(ne||Re),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!me.attributes.uv&&(ie||$e),fog:!!Q,useFog:M.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:W.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:ke,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ie&&M.map.isVideoTexture===!0&&Dt.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:H&&M.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:rt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&M.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function g(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(b,M),v(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=p[M.type],P;if(b){let V=Bi[b];P=Ec.clone(V.uniforms)}else P=M.uniforms;return P}function w(M,b){let P;for(let V=0,W=u.length;V<W;V++){let Q=u[V];if(Q.cacheKey===b){P=Q,++P.usedTimes;break}}return P===void 0&&(P=new CM(s,b,M,r),u.push(P)),P}function T(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:R}}function PM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function DM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function K0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function j0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,f,p,x,m){let g=s[e];return g===void 0?(g={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:m},s[e]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=f,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=x,g.group=m),e++,g}function a(d,h,f,p,x,m){let g=o(d,h,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(d,h,f,p,x,m){let g=o(d,h,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(d,h){t.length>1&&t.sort(d||DM),n.length>1&&n.sort(h||K0),i.length>1&&i.sort(h||K0)}function u(){for(let d=e,h=s.length;d<h;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function LM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new j0,s.set(n,[o])):i>=r.length?(o=new j0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function UM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new He};break;case"SpotLight":t={position:new L,direction:new L,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function FM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var NM=0;function BM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function OM(s){let e=new UM,t=FM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new ut,o=new ut;function a(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,v=0,y=0,w=0,T=0,E=0;c.sort(BM);for(let M=0,b=c.length;M<b;M++){let P=c[M],V=P.color,W=P.intensity,Q=P.distance,me=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=V.r*W,d+=V.g*W,h+=V.b*W;else if(P.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(P.sh.coefficients[oe],W);E++}else if(P.isDirectionalLight){let oe=e.get(P);if(oe.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Ae=P.shadow,te=t.get(P);te.shadowIntensity=Ae.intensity,te.shadowBias=Ae.bias,te.shadowNormalBias=Ae.normalBias,te.shadowRadius=Ae.radius,te.shadowMapSize=Ae.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=me,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=oe,f++}else if(P.isSpotLight){let oe=e.get(P);oe.position.setFromMatrixPosition(P.matrixWorld),oe.color.copy(V).multiplyScalar(W),oe.distance=Q,oe.coneCos=Math.cos(P.angle),oe.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),oe.decay=P.decay,n.spot[x]=oe;let Ae=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Ae.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=Ae.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Ae.intensity,te.shadowBias=Ae.bias,te.shadowNormalBias=Ae.normalBias,te.shadowRadius=Ae.radius,te.shadowMapSize=Ae.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=me,y++}x++}else if(P.isRectAreaLight){let oe=e.get(P);oe.color.copy(V).multiplyScalar(W),oe.halfWidth.set(P.width*.5,0,0),oe.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=oe,m++}else if(P.isPointLight){let oe=e.get(P);if(oe.color.copy(P.color).multiplyScalar(P.intensity),oe.distance=P.distance,oe.decay=P.decay,P.castShadow){let Ae=P.shadow,te=t.get(P);te.shadowIntensity=Ae.intensity,te.shadowBias=Ae.bias,te.shadowNormalBias=Ae.normalBias,te.shadowRadius=Ae.radius,te.shadowMapSize=Ae.mapSize,te.shadowCameraNear=Ae.camera.near,te.shadowCameraFar=Ae.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=me,n.pointShadowMatrix[p]=P.shadow.matrix,v++}n.point[p]=oe,p++}else if(P.isHemisphereLight){let oe=e.get(P);oe.skyColor.copy(P.color).multiplyScalar(W),oe.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[g]=oe,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=E,n.version=NM++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let v=c[g];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Q0(s){let e=new OM(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Q0(s),e.set(i,[a])):r>=o.length?(a=new Q0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`;function HM(s,e,t){let n=new Ms,i=new Oe,r=new Oe,o=new wt,a=new Go({depthPacking:zd}),l=new Wo,c={},u=t.maxTextureSize,d={[qi]:vn,[vn]:qi,[Cn]:Cn},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:kM,fragmentShader:VM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(T,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),V=s.state;V.setBlending(es),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let W=g!==Ni&&this.type===Ni,Q=g===Ni&&this.type!==Ni;for(let me=0,oe=T.length;me<oe;me++){let Ae=T[me],te=Ae.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let Y=te.getFrameExtents();if(i.multiply(Y),r.copy(te.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Y.x),i.x=r.x*Y.x,te.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Y.y),i.y=r.y*Y.y,te.mapSize.y=r.y)),te.map===null||W===!0||Q===!0){let Be=this.type!==Ni?{minFilter:_n,magFilter:_n}:{};te.map!==null&&te.map.dispose(),te.map=new an(i.x,i.y,Be),te.map.texture.name=Ae.name+".shadowMap",te.camera.updateProjectionMatrix()}s.setRenderTarget(te.map),s.clear();let le=te.getViewportCount();for(let Be=0;Be<le;Be++){let ke=te.getViewport(Be);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),V.viewport(o),te.updateMatrices(Ae,Be),n=te.getFrustum(),y(E,R,te.camera,Ae,this.type)}te.isPointLightShadow!==!0&&this.type===Ni&&_(te,R),te.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,P)};function _(T,E){let R=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new an(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,R,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,R,f,x,null)}function v(T,E,R,M){let b=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let V=b.uuid,W=E.uuid,Q=c[V];Q===void 0&&(Q={},c[V]=Q);let me=Q[W];me===void 0&&(me=b.clone(),Q[W]=me,E.addEventListener("dispose",w)),b=me}if(b.visible=E.visible,b.wireframe=E.wireframe,M===Ni?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:d[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=s.properties.get(b);V.light=R}return b}function y(T,E,R,M,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ni)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let W=e.update(T),Q=T.material;if(Array.isArray(Q)){let me=W.groups;for(let oe=0,Ae=me.length;oe<Ae;oe++){let te=me[oe],Y=Q[te.materialIndex];if(Y&&Y.visible){let le=v(T,Y,M,b);T.onBeforeShadow(s,T,E,R,W,le,te),s.renderBufferDirect(R,null,W,le,T,te),T.onAfterShadow(s,T,E,R,W,le,te)}}}else if(Q.visible){let me=v(T,Q,M,b);T.onBeforeShadow(s,T,E,R,W,me,null),s.renderBufferDirect(R,null,W,me,T,null),T.onAfterShadow(s,T,E,R,W,me,null)}}let V=T.children;for(let W=0,Q=V.length;W<Q;W++)y(V[W],E,R,M,b)}function w(T){T.target.removeEventListener("dispose",w);for(let R in c){let M=c[R],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var GM={[Nl]:Bl,[Ol]:Vl,[zl]:Hl,[Hs]:kl,[Bl]:Nl,[Vl]:Ol,[Hl]:zl,[kl]:Hs};function WM(s,e){function t(){let $=!1,Fe=new wt,We=null,$e=new wt(0,0,0,0);return{setMask:function(ze){We!==ze&&!$&&(s.colorMask(ze,ze,ze,ze),We=ze)},setLocked:function(ze){$=ze},setClear:function(ze,Ce,rt,Ze,pt){pt===!0&&(ze*=Ze,Ce*=Ze,rt*=Ze),Fe.set(ze,Ce,rt,Ze),$e.equals(Fe)===!1&&(s.clearColor(ze,Ce,rt,Ze),$e.copy(Fe))},reset:function(){$=!1,We=null,$e.set(-1,0,0,0)}}}function n(){let $=!1,Fe=!1,We=null,$e=null,ze=null;return{setReversed:function(Ce){if(Fe!==Ce){let rt=e.get("EXT_clip_control");Ce?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),Fe=Ce;let Ze=ze;ze=null,this.setClear(Ze)}},getReversed:function(){return Fe},setTest:function(Ce){Ce?Z(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(Ce){We!==Ce&&!$&&(s.depthMask(Ce),We=Ce)},setFunc:function(Ce){if(Fe&&(Ce=GM[Ce]),$e!==Ce){switch(Ce){case Nl:s.depthFunc(s.NEVER);break;case Bl:s.depthFunc(s.ALWAYS);break;case Ol:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case zl:s.depthFunc(s.EQUAL);break;case kl:s.depthFunc(s.GEQUAL);break;case Vl:s.depthFunc(s.GREATER);break;case Hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$e=Ce}},setLocked:function(Ce){$=Ce},setClear:function(Ce){ze!==Ce&&(Fe&&(Ce=1-Ce),s.clearDepth(Ce),ze=Ce)},reset:function(){$=!1,We=null,$e=null,ze=null,Fe=!1}}}function i(){let $=!1,Fe=null,We=null,$e=null,ze=null,Ce=null,rt=null,Ze=null,pt=null;return{setTest:function(_t){$||(_t?Z(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(_t){Fe!==_t&&!$&&(s.stencilMask(_t),Fe=_t)},setFunc:function(_t,Zt,yn){(We!==_t||$e!==Zt||ze!==yn)&&(s.stencilFunc(_t,Zt,yn),We=_t,$e=Zt,ze=yn)},setOp:function(_t,Zt,yn){(Ce!==_t||rt!==Zt||Ze!==yn)&&(s.stencilOp(_t,Zt,yn),Ce=_t,rt=Zt,Ze=yn)},setLocked:function(_t){$=_t},setClear:function(_t){pt!==_t&&(s.clearStencil(_t),pt=_t)},reset:function(){$=!1,Fe=null,We=null,$e=null,ze=null,Ce=null,rt=null,Ze=null,pt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,T=null,E=new He(0,0,0),R=0,M=!1,b=null,P=null,V=null,W=null,Q=null,me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,Ae=0,te=s.getParameter(s.VERSION);te.indexOf("WebGL")!==-1?(Ae=parseFloat(/^WebGL (\d)/.exec(te)[1]),oe=Ae>=1):te.indexOf("OpenGL ES")!==-1&&(Ae=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),oe=Ae>=2);let Y=null,le={},Be=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),it=new wt().fromArray(Be),Ke=new wt().fromArray(ke);function Ve($,Fe,We,$e){let ze=new Uint8Array(4),Ce=s.createTexture();s.bindTexture($,Ce),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<We;rt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,$e,0,s.RGBA,s.UNSIGNED_BYTE,ze):s.texImage2D(Fe+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ze);return Ce}let ge={};ge[s.TEXTURE_2D]=Ve(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=Ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=Ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=Ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Hs),ye(!1),ne(Ru),Z(s.CULL_FACE),he(es);function Z($){u[$]!==!0&&(s.enable($),u[$]=!0)}function ee($){u[$]!==!1&&(s.disable($),u[$]=!1)}function J($,Fe){return d[$]!==Fe?(s.bindFramebuffer($,Fe),d[$]=Fe,$===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Fe),$===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function _e($,Fe){let We=f,$e=!1;if($){We=h.get(Fe),We===void 0&&(We=[],h.set(Fe,We));let ze=$.textures;if(We.length!==ze.length||We[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,rt=ze.length;Ce<rt;Ce++)We[Ce]=s.COLOR_ATTACHMENT0+Ce;We.length=ze.length,$e=!0}}else We[0]!==s.BACK&&(We[0]=s.BACK,$e=!0);$e&&s.drawBuffers(We)}function ie($){return p!==$?(s.useProgram($),p=$,!0):!1}let Ee={[xs]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Ee[ld]=s.MIN,Ee[cd]=s.MAX;let F={[hd]:s.ZERO,[ud]:s.ONE,[fd]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[_d]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[dd]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[xd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[vd]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[Md]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function he($,Fe,We,$e,ze,Ce,rt,Ze,pt,_t){if($===es){x===!0&&(ee(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),$!==rd){if($!==m||_t!==M){if((g!==xs||y!==xs)&&(s.blendEquation(s.FUNC_ADD),g=xs,y=xs),_t)switch($){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFunc(s.ONE,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,v=null,w=null,T=null,E.set(0,0,0),R=0,m=$,M=_t}return}ze=ze||Fe,Ce=Ce||We,rt=rt||$e,(Fe!==g||ze!==y)&&(s.blendEquationSeparate(Ee[Fe],Ee[ze]),g=Fe,y=ze),(We!==_||$e!==v||Ce!==w||rt!==T)&&(s.blendFuncSeparate(F[We],F[$e],F[Ce],F[rt]),_=We,v=$e,w=Ce,T=rt),(Ze.equals(E)===!1||pt!==R)&&(s.blendColor(Ze.r,Ze.g,Ze.b,pt),E.copy(Ze),R=pt),m=$,M=!1}function ve($,Fe){$.side===Cn?ee(s.CULL_FACE):Z(s.CULL_FACE);let We=$.side===vn;Fe&&(We=!We),ye(We),$.blending===Ii&&$.transparent===!1?he(es):he($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let $e=$.stencilWrite;a.setTest($e),$e&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),H($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye($){b!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),b=$)}function ne($){$!==nd?(Z(s.CULL_FACE),$!==P&&($===Ru?s.cullFace(s.BACK):$===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),P=$}function Te($){$!==V&&(oe&&s.lineWidth($),V=$)}function H($,Fe,We){$?(Z(s.POLYGON_OFFSET_FILL),(W!==Fe||Q!==We)&&(s.polygonOffset(Fe,We),W=Fe,Q=We)):ee(s.POLYGON_OFFSET_FILL)}function K($){$?Z(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function Se($){$===void 0&&($=s.TEXTURE0+me-1),Y!==$&&(s.activeTexture($),Y=$)}function Re($,Fe,We){We===void 0&&(Y===null?We=s.TEXTURE0+me-1:We=Y);let $e=le[We];$e===void 0&&($e={type:void 0,texture:void 0},le[We]=$e),($e.type!==$||$e.texture!==Fe)&&(Y!==We&&(s.activeTexture(We),Y=We),s.bindTexture($,Fe||ge[$]),$e.type=$,$e.texture=Fe)}function A(){let $=le[Y];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function q(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function k(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function N(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function O(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xe(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ne($){it.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),it.copy($))}function Qe($){Ke.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),Ke.copy($))}function je($,Fe){let We=c.get(Fe);We===void 0&&(We=new WeakMap,c.set(Fe,We));let $e=We.get($);$e===void 0&&($e=s.getUniformBlockIndex(Fe,$.name),We.set($,$e))}function qe($,Fe){let $e=c.get(Fe).get($);l.get(Fe)!==$e&&(s.uniformBlockBinding(Fe,$e,$.__bindingPointIndex),l.set(Fe,$e))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Y=null,le={},d={},h=new WeakMap,f=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,T=null,E=new He(0,0,0),R=0,M=!1,b=null,P=null,V=null,W=null,Q=null,it.set(0,0,s.canvas.width,s.canvas.height),Ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ee,bindFramebuffer:J,drawBuffers:_e,useProgram:ie,setBlending:he,setMaterial:ve,setFlipSided:ye,setCullFace:ne,setLineWidth:Te,setPolygonOffset:H,setScissorTest:K,activeTexture:Se,bindTexture:Re,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:q,texImage2D:xe,texImage3D:Me,updateUBOMapping:je,uniformBlockBinding:qe,texStorage2D:G,texStorage3D:de,texSubImage2D:k,texSubImage3D:N,compressedTexSubImage2D:X,compressedTexSubImage3D:O,scissor:Ne,viewport:Qe,reset:lt}}function XM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return f?new OffscreenCanvas(A,S):Co("canvas")}function x(A,S,q){let k=1,N=Re(A);if((N.width>q||N.height>q)&&(k=q/Math.max(N.width,N.height)),k<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(k*N.width),O=Math.floor(k*N.height);d===void 0&&(d=p(X,O));let G=S?p(X,O):d;return G.width=X,G.height=O,G.getContext("2d").drawImage(A,0,0,X,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+X+"x"+O+")."),G}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),A;return A}function m(A){return A.generateMipmaps}function g(A){s.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,S,q,k,N=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=S;if(S===s.RED&&(q===s.FLOAT&&(X=s.R32F),q===s.HALF_FLOAT&&(X=s.R16F),q===s.UNSIGNED_BYTE&&(X=s.R8)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.R8UI),q===s.UNSIGNED_SHORT&&(X=s.R16UI),q===s.UNSIGNED_INT&&(X=s.R32UI),q===s.BYTE&&(X=s.R8I),q===s.SHORT&&(X=s.R16I),q===s.INT&&(X=s.R32I)),S===s.RG&&(q===s.FLOAT&&(X=s.RG32F),q===s.HALF_FLOAT&&(X=s.RG16F),q===s.UNSIGNED_BYTE&&(X=s.RG8)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RG8UI),q===s.UNSIGNED_SHORT&&(X=s.RG16UI),q===s.UNSIGNED_INT&&(X=s.RG32UI),q===s.BYTE&&(X=s.RG8I),q===s.SHORT&&(X=s.RG16I),q===s.INT&&(X=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RGB8UI),q===s.UNSIGNED_SHORT&&(X=s.RGB16UI),q===s.UNSIGNED_INT&&(X=s.RGB32UI),q===s.BYTE&&(X=s.RGB8I),q===s.SHORT&&(X=s.RGB16I),q===s.INT&&(X=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),q===s.UNSIGNED_INT&&(X=s.RGBA32UI),q===s.BYTE&&(X=s.RGBA8I),q===s.SHORT&&(X=s.RGBA16I),q===s.INT&&(X=s.RGBA32I)),S===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),S===s.RGBA){let O=N?Eo:Dt.getTransfer(k);q===s.FLOAT&&(X=s.RGBA32F),q===s.HALF_FLOAT&&(X=s.RGBA16F),q===s.UNSIGNED_BYTE&&(X=O===Ot?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(A,S){let q;return A?S===null||S===vi||S===Or?q=s.DEPTH24_STENCIL8:S===Gn?q=s.DEPTH32F_STENCIL8:S===Br&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===Or?q=s.DEPTH_COMPONENT24:S===Gn?q=s.DEPTH_COMPONENT32F:S===Br&&(q=s.DEPTH_COMPONENT16),q}function w(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Xt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){let S=A.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&u.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),b(S)}function R(A){let S=n.get(A);if(S.__webglInit===void 0)return;let q=A.source,k=h.get(q);if(k){let N=k[S.__cacheKey];N.usedTimes--,N.usedTimes===0&&M(A),Object.keys(k).length===0&&h.delete(q)}n.remove(A)}function M(A){let S=n.get(A);s.deleteTexture(S.__webglTexture);let q=A.source,k=h.get(q);delete k[S.__cacheKey],o.memory.textures--}function b(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(S.__webglFramebuffer[k]))for(let N=0;N<S.__webglFramebuffer[k].length;N++)s.deleteFramebuffer(S.__webglFramebuffer[k][N]);else s.deleteFramebuffer(S.__webglFramebuffer[k]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[k])}else{if(Array.isArray(S.__webglFramebuffer))for(let k=0;k<S.__webglFramebuffer.length;k++)s.deleteFramebuffer(S.__webglFramebuffer[k]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let k=0;k<S.__webglColorRenderbuffer.length;k++)S.__webglColorRenderbuffer[k]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[k]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=A.textures;for(let k=0,N=q.length;k<N;k++){let X=n.get(q[k]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(q[k])}n.remove(A)}let P=0;function V(){P=0}function W(){let A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function Q(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function me(A,S){let q=n.get(A);if(A.isVideoTexture&&K(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let k=A.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(q,A,S);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function oe(A,S){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){ge(q,A,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function Ae(A,S){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){ge(q,A,S);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function te(A,S){let q=n.get(A);if(A.version>0&&q.__version!==A.version){Z(q,A,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let Y={[Nn]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[So]:s.MIRRORED_REPEAT},le={[_n]:s.NEAREST,[Du]:s.NEAREST_MIPMAP_NEAREST,[Nr]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[jo]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},Be={[Vd]:s.NEVER,[Yd]:s.ALWAYS,[Hd]:s.LESS,[Vu]:s.LEQUAL,[Gd]:s.EQUAL,[qd]:s.GEQUAL,[Wd]:s.GREATER,[Xd]:s.NOTEQUAL};function ke(A,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Xt||S.magFilter===jo||S.magFilter===Nr||S.magFilter===di||S.minFilter===Xt||S.minFilter===jo||S.minFilter===Nr||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Y[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Y[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Y[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,le[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==Nr&&S.minFilter!==di||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function it(A,S){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));let k=S.source,N=h.get(k);N===void 0&&(N={},h.set(k,N));let X=Q(S);if(X!==A.__cacheKey){N[X]===void 0&&(N[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),N[X].usedTimes++;let O=N[A.__cacheKey];O!==void 0&&(N[A.__cacheKey].usedTimes--,O.usedTimes===0&&M(S)),A.__cacheKey=X,A.__webglTexture=N[X].texture}return q}function Ke(A,S,q){return Math.floor(Math.floor(A/q)/S)}function Ve(A,S,q,k){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,q,k,S.data);else{X.sort((Me,Ne)=>Me.start-Ne.start);let O=0;for(let Me=1;Me<X.length;Me++){let Ne=X[O],Qe=X[Me],je=Ne.start+Ne.count,qe=Ke(Qe.start,S.width,4),lt=Ke(Ne.start,S.width,4);Qe.start<=je+1&&qe===lt&&Ke(Qe.start+Qe.count-1,S.width,4)===qe?Ne.count=Math.max(Ne.count,Qe.start+Qe.count-Ne.start):(++O,X[O]=Qe)}X.length=O+1;let G=s.getParameter(s.UNPACK_ROW_LENGTH),de=s.getParameter(s.UNPACK_SKIP_PIXELS),xe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let Me=0,Ne=X.length;Me<Ne;Me++){let Qe=X[Me],je=Math.floor(Qe.start/4),qe=Math.ceil(Qe.count/4),lt=je%S.width,$=Math.floor(je/S.width),Fe=qe,We=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,$),t.texSubImage2D(s.TEXTURE_2D,0,lt,$,Fe,We,q,k,S.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,G),s.pixelStorei(s.UNPACK_SKIP_PIXELS,de),s.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function ge(A,S,q){let k=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(k=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(k=s.TEXTURE_3D);let N=it(A,S),X=S.source;t.bindTexture(k,A.__webglTexture,s.TEXTURE0+q);let O=n.get(X);if(X.version!==O.__version||N===!0){t.activeTexture(s.TEXTURE0+q);let G=Dt.getPrimaries(Dt.workingColorSpace),de=S.colorSpace===Mi?null:Dt.getPrimaries(S.colorSpace),xe=S.colorSpace===Mi||G===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Me=x(S.image,!1,i.maxTextureSize);Me=Se(S,Me);let Ne=r.convert(S.format,S.colorSpace),Qe=r.convert(S.type),je=v(S.internalFormat,Ne,Qe,S.colorSpace,S.isVideoTexture);ke(k,S);let qe,lt=S.mipmaps,$=S.isVideoTexture!==!0,Fe=O.__version===void 0||N===!0,We=X.dataReady,$e=w(S,Me);if(S.isDepthTexture)je=y(S.format===zr,S.type),Fe&&($?t.texStorage2D(s.TEXTURE_2D,1,je,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,je,Me.width,Me.height,0,Ne,Qe,null));else if(S.isDataTexture)if(lt.length>0){$&&Fe&&t.texStorage2D(s.TEXTURE_2D,$e,je,lt[0].width,lt[0].height);for(let ze=0,Ce=lt.length;ze<Ce;ze++)qe=lt[ze],$?We&&t.texSubImage2D(s.TEXTURE_2D,ze,0,0,qe.width,qe.height,Ne,Qe,qe.data):t.texImage2D(s.TEXTURE_2D,ze,je,qe.width,qe.height,0,Ne,Qe,qe.data);S.generateMipmaps=!1}else $?(Fe&&t.texStorage2D(s.TEXTURE_2D,$e,je,Me.width,Me.height),We&&Ve(S,Me,Ne,Qe)):t.texImage2D(s.TEXTURE_2D,0,je,Me.width,Me.height,0,Ne,Qe,Me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,je,lt[0].width,lt[0].height,Me.depth);for(let ze=0,Ce=lt.length;ze<Ce;ze++)if(qe=lt[ze],S.format!==Bn)if(Ne!==null)if($){if(We)if(S.layerUpdates.size>0){let rt=Gu(qe.width,qe.height,S.format,S.type);for(let Ze of S.layerUpdates){let pt=qe.data.subarray(Ze*rt/qe.data.BYTES_PER_ELEMENT,(Ze+1)*rt/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ze,0,0,Ze,qe.width,qe.height,1,Ne,pt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ze,0,0,0,qe.width,qe.height,Me.depth,Ne,qe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ze,je,qe.width,qe.height,Me.depth,0,qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?We&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ze,0,0,0,qe.width,qe.height,Me.depth,Ne,Qe,qe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ze,je,qe.width,qe.height,Me.depth,0,Ne,Qe,qe.data)}else{$&&Fe&&t.texStorage2D(s.TEXTURE_2D,$e,je,lt[0].width,lt[0].height);for(let ze=0,Ce=lt.length;ze<Ce;ze++)qe=lt[ze],S.format!==Bn?Ne!==null?$?We&&t.compressedTexSubImage2D(s.TEXTURE_2D,ze,0,0,qe.width,qe.height,Ne,qe.data):t.compressedTexImage2D(s.TEXTURE_2D,ze,je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?We&&t.texSubImage2D(s.TEXTURE_2D,ze,0,0,qe.width,qe.height,Ne,Qe,qe.data):t.texImage2D(s.TEXTURE_2D,ze,je,qe.width,qe.height,0,Ne,Qe,qe.data)}else if(S.isDataArrayTexture)if($){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,je,Me.width,Me.height,Me.depth),We)if(S.layerUpdates.size>0){let ze=Gu(Me.width,Me.height,S.format,S.type);for(let Ce of S.layerUpdates){let rt=Me.data.subarray(Ce*ze/Me.data.BYTES_PER_ELEMENT,(Ce+1)*ze/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ce,Me.width,Me.height,1,Ne,Qe,rt)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ne,Qe,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,je,Me.width,Me.height,Me.depth,0,Ne,Qe,Me.data);else if(S.isData3DTexture)$?(Fe&&t.texStorage3D(s.TEXTURE_3D,$e,je,Me.width,Me.height,Me.depth),We&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ne,Qe,Me.data)):t.texImage3D(s.TEXTURE_3D,0,je,Me.width,Me.height,Me.depth,0,Ne,Qe,Me.data);else if(S.isFramebufferTexture){if(Fe)if($)t.texStorage2D(s.TEXTURE_2D,$e,je,Me.width,Me.height);else{let ze=Me.width,Ce=Me.height;for(let rt=0;rt<$e;rt++)t.texImage2D(s.TEXTURE_2D,rt,je,ze,Ce,0,Ne,Qe,null),ze>>=1,Ce>>=1}}else if(lt.length>0){if($&&Fe){let ze=Re(lt[0]);t.texStorage2D(s.TEXTURE_2D,$e,je,ze.width,ze.height)}for(let ze=0,Ce=lt.length;ze<Ce;ze++)qe=lt[ze],$?We&&t.texSubImage2D(s.TEXTURE_2D,ze,0,0,Ne,Qe,qe):t.texImage2D(s.TEXTURE_2D,ze,je,Ne,Qe,qe);S.generateMipmaps=!1}else if($){if(Fe){let ze=Re(Me);t.texStorage2D(s.TEXTURE_2D,$e,je,ze.width,ze.height)}We&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,Qe,Me)}else t.texImage2D(s.TEXTURE_2D,0,je,Ne,Qe,Me);m(S)&&g(k),O.__version=X.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Z(A,S,q){if(S.image.length!==6)return;let k=it(A,S),N=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+q);let X=n.get(N);if(N.version!==X.__version||k===!0){t.activeTexture(s.TEXTURE0+q);let O=Dt.getPrimaries(Dt.workingColorSpace),G=S.colorSpace===Mi?null:Dt.getPrimaries(S.colorSpace),de=S.colorSpace===Mi||O===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,Me=S.image[0]&&S.image[0].isDataTexture,Ne=[];for(let Ce=0;Ce<6;Ce++)!xe&&!Me?Ne[Ce]=x(S.image[Ce],!0,i.maxCubemapSize):Ne[Ce]=Me?S.image[Ce].image:S.image[Ce],Ne[Ce]=Se(S,Ne[Ce]);let Qe=Ne[0],je=r.convert(S.format,S.colorSpace),qe=r.convert(S.type),lt=v(S.internalFormat,je,qe,S.colorSpace),$=S.isVideoTexture!==!0,Fe=X.__version===void 0||k===!0,We=N.dataReady,$e=w(S,Qe);ke(s.TEXTURE_CUBE_MAP,S);let ze;if(xe){$&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,lt,Qe.width,Qe.height);for(let Ce=0;Ce<6;Ce++){ze=Ne[Ce].mipmaps;for(let rt=0;rt<ze.length;rt++){let Ze=ze[rt];S.format!==Bn?je!==null?$?We&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,Ze.width,Ze.height,je,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,lt,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?We&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,Ze.width,Ze.height,je,qe,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,lt,Ze.width,Ze.height,0,je,qe,Ze.data)}}}else{if(ze=S.mipmaps,$&&Fe){ze.length>0&&$e++;let Ce=Re(Ne[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,lt,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Me){$?We&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Ne[Ce].width,Ne[Ce].height,je,qe,Ne[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,lt,Ne[Ce].width,Ne[Ce].height,0,je,qe,Ne[Ce].data);for(let rt=0;rt<ze.length;rt++){let pt=ze[rt].image[Ce].image;$?We&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,pt.width,pt.height,je,qe,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,lt,pt.width,pt.height,0,je,qe,pt.data)}}else{$?We&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,je,qe,Ne[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,lt,je,qe,Ne[Ce]);for(let rt=0;rt<ze.length;rt++){let Ze=ze[rt];$?We&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,je,qe,Ze.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,lt,je,qe,Ze.image[Ce])}}}m(S)&&g(s.TEXTURE_CUBE_MAP),X.__version=N.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ee(A,S,q,k,N,X){let O=r.convert(q.format,q.colorSpace),G=r.convert(q.type),de=v(q.internalFormat,O,G,q.colorSpace),xe=n.get(S),Me=n.get(q);if(Me.__renderTarget=S,!xe.__hasExternalTextures){let Ne=Math.max(1,S.width>>X),Qe=Math.max(1,S.height>>X);N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?t.texImage3D(N,X,de,Ne,Qe,S.depth,0,O,G,null):t.texImage2D(N,X,de,Ne,Qe,0,O,G,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),H(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,k,N,Me.__webglTexture,0,Te(S)):(N===s.TEXTURE_2D||N>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,k,N,Me.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function J(A,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let k=S.depthTexture,N=k&&k.isDepthTexture?k.type:null,X=y(S.stencilBuffer,N),O=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=Te(S);H(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,X,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,G,X,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,X,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,A)}else{let k=S.textures;for(let N=0;N<k.length;N++){let X=k[N],O=r.convert(X.format,X.colorSpace),G=r.convert(X.type),de=v(X.internalFormat,O,G,X.colorSpace),xe=Te(S);q&&H(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,de,S.width,S.height):H(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,de,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,de,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(S.depthTexture);k.__renderTarget=S,(!k.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),me(S.depthTexture,0);let N=k.__webglTexture,X=Te(S);if(S.depthTexture.format===_r)H(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0);else if(S.depthTexture.format===zr)H(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function ie(A){let S=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let k=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),k){let N=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,k.removeEventListener("dispose",N)};k.addEventListener("dispose",N),S.__depthDisposeCallback=N}S.__boundDepthTexture=k}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let k=A.texture.mipmaps;k&&k.length>0?_e(S.__webglFramebuffer[0],A):_e(S.__webglFramebuffer,A)}else if(q){S.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[k]),S.__webglDepthbuffer[k]===void 0)S.__webglDepthbuffer[k]=s.createRenderbuffer(),J(S.__webglDepthbuffer[k],A,!1);else{let N=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[k];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,X)}}else{let k=A.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),J(S.__webglDepthbuffer,A,!1);else{let N=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(A,S,q){let k=n.get(A);S!==void 0&&ee(k.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ie(A)}function F(A){let S=A.texture,q=n.get(A),k=n.get(S);A.addEventListener("dispose",E);let N=A.textures,X=A.isWebGLCubeRenderTarget===!0,O=N.length>1;if(O||(k.__webglTexture===void 0&&(k.__webglTexture=s.createTexture()),k.__version=S.version,o.memory.textures++),X){q.__webglFramebuffer=[];for(let G=0;G<6;G++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[G]=[];for(let de=0;de<S.mipmaps.length;de++)q.__webglFramebuffer[G][de]=s.createFramebuffer()}else q.__webglFramebuffer[G]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let G=0;G<S.mipmaps.length;G++)q.__webglFramebuffer[G]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(O)for(let G=0,de=N.length;G<de;G++){let xe=n.get(N[G]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&H(A)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let G=0;G<N.length;G++){let de=N[G];q.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[G]);let xe=r.convert(de.format,de.colorSpace),Me=r.convert(de.type),Ne=v(de.internalFormat,xe,Me,de.colorSpace,A.isXRRenderTarget===!0),Qe=Te(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,Ne,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,q.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),J(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture),ke(s.TEXTURE_CUBE_MAP,S);for(let G=0;G<6;G++)if(S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ee(q.__webglFramebuffer[G][de],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,de);else ee(q.__webglFramebuffer[G],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(S)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let G=0,de=N.length;G<de;G++){let xe=N[G],Me=n.get(xe),Ne=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ne=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Me.__webglTexture),ke(Ne,xe),ee(q.__webglFramebuffer,A,xe,s.COLOR_ATTACHMENT0+G,Ne,0),m(xe)&&g(Ne)}t.unbindTexture()}else{let G=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(G=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(G,k.__webglTexture),ke(G,S),S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ee(q.__webglFramebuffer[de],A,S,s.COLOR_ATTACHMENT0,G,de);else ee(q.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,G,0);m(S)&&g(G),t.unbindTexture()}A.depthBuffer&&ie(A)}function he(A){let S=A.textures;for(let q=0,k=S.length;q<k;q++){let N=S[q];if(m(N)){let X=_(A),O=n.get(N).__webglTexture;t.bindTexture(X,O),g(X),t.unbindTexture()}}}let ve=[],ye=[];function ne(A){if(A.samples>0){if(H(A)===!1){let S=A.textures,q=A.width,k=A.height,N=s.COLOR_BUFFER_BIT,X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=n.get(A),G=S.length>1;if(G)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let de=A.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(N|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(N|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[xe]);let Me=n.get(S[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Me,0)}s.blitFramebuffer(0,0,q,k,0,0,q,k,N,s.NEAREST),l===!0&&(ve.length=0,ye.length=0,ve.push(s.COLOR_ATTACHMENT0+xe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ve.push(X),ye.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,O.__webglColorRenderbuffer[xe]);let Me=n.get(S[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,Me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Te(A){return Math.min(i.maxSamples,A.samples)}function H(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(A){let S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Se(A,S){let q=A.colorSpace,k=A.format,N=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Gs&&q!==Mi&&(Dt.getTransfer(q)===Ot?(k!==Bn||N!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=me,this.setTexture2DArray=oe,this.setTexture3D=Ae,this.setTextureCube=te,this.rebindTextures=Ee,this.setupRenderTarget=F,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=H}function rg(s,e){function t(n,i=Mi){let r,o=Dt.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return s.BYTE;if(n===Uu)return s.SHORT;if(n===Br)return s.UNSIGNED_SHORT;if(n===Xl)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===yi)return s.HALF_FLOAT;if(n===Bu)return s.ALPHA;if(n===Ou)return s.RGB;if(n===Bn)return s.RGBA;if(n===_r)return s.DEPTH_COMPONENT;if(n===zr)return s.DEPTH_STENCIL;if(n===kr)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===zu)return s.RG;if(n===Zl)return s.RG_INTEGER;if(n===$l)return s.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jl||n===Kl||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===bc||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var qM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,mp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:qM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gp=class extends ui{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new mp,g={},_=t.getContextAttributes(),v=null,y=null,w=[],T=[],E=new Oe,R=null,M=new Gt;M.viewport=new wt;let b=new Gt;b.viewport=new wt;let P=[M,b],V=new Pl,W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ge){let Z=w[ge];return Z===void 0&&(Z=new Tr,w[ge]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(ge){let Z=w[ge];return Z===void 0&&(Z=new Tr,w[ge]=Z),Z.getGripSpace()},this.getHand=function(ge){let Z=w[ge];return Z===void 0&&(Z=new Tr,w[ge]=Z),Z.getHandSpace()};function me(ge){let Z=T.indexOf(ge.inputSource);if(Z===-1)return;let ee=w[Z];ee!==void 0&&(ee.update(ge.inputSource,ge.frame,c||o),ee.dispatchEvent({type:ge.type,data:ge.inputSource}))}function oe(){i.removeEventListener("select",me),i.removeEventListener("selectstart",me),i.removeEventListener("selectend",me),i.removeEventListener("squeeze",me),i.removeEventListener("squeezestart",me),i.removeEventListener("squeezeend",me),i.removeEventListener("end",oe),i.removeEventListener("inputsourceschange",Ae);for(let ge=0;ge<w.length;ge++){let Z=T[ge];Z!==null&&(T[ge]=null,w[ge].disconnect(Z))}W=null,Q=null,m.reset();for(let ge in g)delete g[ge];e.setRenderTarget(v),f=null,h=null,d=null,i=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ge){r=ge,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ge){a=ge,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ge){c=ge},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ge){if(i=ge,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",me),i.addEventListener("selectstart",me),i.addEventListener("selectend",me),i.addEventListener("squeeze",me),i.addEventListener("squeezestart",me),i.addEventListener("squeezeend",me),i.addEventListener("end",oe),i.addEventListener("inputsourceschange",Ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,J=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?zr:_r,J=_.stencil?Or:vi);let ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ie),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new an(h.textureWidth,h.textureHeight,{format:Bn,type:ni,depthTexture:new qs(h.textureWidth,h.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new an(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Ae(ge){for(let Z=0;Z<ge.removed.length;Z++){let ee=ge.removed[Z],J=T.indexOf(ee);J>=0&&(T[J]=null,w[J].disconnect(ee))}for(let Z=0;Z<ge.added.length;Z++){let ee=ge.added[Z],J=T.indexOf(ee);if(J===-1){for(let ie=0;ie<w.length;ie++)if(ie>=T.length){T.push(ee),J=ie;break}else if(T[ie]===null){T[ie]=ee,J=ie;break}if(J===-1)break}let _e=w[J];_e&&_e.connect(ee)}}let te=new L,Y=new L;function le(ge,Z,ee){te.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ee.matrixWorld);let J=te.distanceTo(Y),_e=Z.projectionMatrix.elements,ie=ee.projectionMatrix.elements,Ee=_e[14]/(_e[10]-1),F=_e[14]/(_e[10]+1),he=(_e[9]+1)/_e[5],ve=(_e[9]-1)/_e[5],ye=(_e[8]-1)/_e[0],ne=(ie[8]+1)/ie[0],Te=Ee*ye,H=Ee*ne,K=J/(-ye+ne),Se=K*-ye;if(Z.matrixWorld.decompose(ge.position,ge.quaternion,ge.scale),ge.translateX(Se),ge.translateZ(K),ge.matrixWorld.compose(ge.position,ge.quaternion,ge.scale),ge.matrixWorldInverse.copy(ge.matrixWorld).invert(),_e[10]===-1)ge.projectionMatrix.copy(Z.projectionMatrix),ge.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Re=Ee+K,A=F+K,S=Te-Se,q=H+(J-Se),k=he*F/A*Re,N=ve*F/A*Re;ge.projectionMatrix.makePerspective(S,q,k,N,Re,A),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert()}}function Be(ge,Z){Z===null?ge.matrixWorld.copy(ge.matrix):ge.matrixWorld.multiplyMatrices(Z.matrixWorld,ge.matrix),ge.matrixWorldInverse.copy(ge.matrixWorld).invert()}this.updateCamera=function(ge){if(i===null)return;let Z=ge.near,ee=ge.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),V.near=b.near=M.near=Z,V.far=b.far=M.far=ee,(W!==V.near||Q!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,Q=V.far),V.layers.mask=ge.layers.mask|6,M.layers.mask=V.layers.mask&3,b.layers.mask=V.layers.mask&5;let J=ge.parent,_e=V.cameras;Be(V,J);for(let ie=0;ie<_e.length;ie++)Be(_e[ie],J);_e.length===2?le(V,M,b):V.projectionMatrix.copy(M.projectionMatrix),ke(ge,V,J)};function ke(ge,Z,ee){ee===null?ge.matrix.copy(Z.matrixWorld):(ge.matrix.copy(ee.matrixWorld),ge.matrix.invert(),ge.matrix.multiply(Z.matrixWorld)),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.updateMatrixWorld(!0),ge.projectionMatrix.copy(Z.projectionMatrix),ge.projectionMatrixInverse.copy(Z.projectionMatrixInverse),ge.isPerspectiveCamera&&(ge.fov=yr*2*Math.atan(1/ge.projectionMatrix.elements[5]),ge.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ge){l=ge,h!==null&&(h.fixedFoveation=ge),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ge)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(ge){return g[ge]};let it=null;function Ke(ge,Z){if(u=Z.getViewerPose(c||o),p=Z,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let J=!1;ee.length!==V.cameras.length&&(V.cameras.length=0,J=!0);for(let F=0;F<ee.length;F++){let he=ee[F],ve=null;if(f!==null)ve=f.getViewport(he);else{let ne=d.getViewSubImage(h,he);ve=ne.viewport,F===0&&(e.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(y))}let ye=P[F];ye===void 0&&(ye=new Gt,ye.layers.enable(F),ye.viewport=new wt,P[F]=ye),ye.matrix.fromArray(he.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(he.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ve.x,ve.y,ve.width,ve.height),F===0&&(V.matrix.copy(ye.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),J===!0&&V.cameras.push(ye)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let F=d.getDepthInformation(ee[0]);F&&F.isValid&&F.texture&&m.init(F,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<ee.length;F++){let he=ee[F].camera;if(he){let ve=g[he];ve||(ve=new Fo,g[he]=ve);let ye=d.getCameraImage(he);ve.sourceTexture=ye}}}}for(let ee=0;ee<w.length;ee++){let J=T[ee],_e=w[ee];J!==null&&_e!==void 0&&_e.update(J,Z,c||o)}it&&it(ge,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Ve=new eg;Ve.setAnimationLoop(Ke),this.setAnimationLoop=function(ge){it=ge},this.dispose=function(){}}},Gr=new fn,ZM=new ut;function $M(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),m.envMapRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(Gr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JM(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=i[_.id];y===void 0&&(p(_),y=u(_),i[_.id]=y,_.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function u(_){let v=d();_.__bindingPointIndex=v;let y=s.createBuffer(),w=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,b=R.length;M<b;M++){let P=R[M];if(f(P,T,M,w)===!0){let V=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],Q=0;for(let me=0;me<W.length;me++){let oe=W[me],Ae=x(oe);typeof oe=="number"||typeof oe=="boolean"?(P.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,V+Q,P.__data)):oe.isMatrix3?(P.__data[0]=oe.elements[0],P.__data[1]=oe.elements[1],P.__data[2]=oe.elements[2],P.__data[3]=0,P.__data[4]=oe.elements[3],P.__data[5]=oe.elements[4],P.__data[6]=oe.elements[5],P.__data[7]=0,P.__data[8]=oe.elements[6],P.__data[9]=oe.elements[7],P.__data[10]=oe.elements[8],P.__data[11]=0):(oe.toArray(P.__data,Q),Q+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,w){let T=_.value,E=v+"_"+y;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let R=w[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(_){let v=_.uniforms,y=0,w=16;for(let E=0,R=v.length;E<R;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=M.length;b<P;b++){let V=M[b],W=Array.isArray(V.value)?V.value:[V.value];for(let Q=0,me=W.length;Q<me;Q++){let oe=W[Q],Ae=x(oe),te=y%w,Y=te%Ae.boundary,le=te+Y;y+=Y,le!==0&&w-le<Ae.storage&&(y+=w-le),V.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=Ae.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Rc=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Vt;let T=0,E=0,R=null,M=-1,b=null,P=new wt,V=new wt,W=null,Q=new He(0),me=0,oe=t.width,Ae=t.height,te=1,Y=null,le=null,Be=new wt(0,0,oe,Ae),ke=new wt(0,0,oe,Ae),it=!1,Ke=new Ms,Ve=!1,ge=!1,Z=new ut,ee=new L,J=new wt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Ee(){return R===null?te:1}let F=n;function he(I,ae){return t.getContext(I,ae)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",ze,!1),F===null){let ae="webgl2";if(F=he(ae,I),F===null)throw he(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ve,ye,ne,Te,H,K,Se,Re,A,S,q,k,N,X,O,G,de,xe,Me,Ne,Qe,je,qe,lt;function $(){ve=new m2(F),ve.init(),je=new rg(F,ve),ye=new l2(F,ve,e,je),ne=new WM(F,ve),ye.reversedDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),Te=new _2(F),H=new PM,K=new XM(F,ve,ne,H,ye,je,Te),Se=new h2(y),Re=new p2(y),A=new w_(F),qe=new o2(F,A),S=new g2(F,A,Te,qe),q=new y2(F,S,A,Te),Me=new v2(F,ye,K),G=new c2(H),k=new IM(y,Se,Re,ve,ye,qe,G),N=new $M(y,H),X=new LM,O=new zM(ve),xe=new r2(y,Se,Re,ne,q,f,l),de=new HM(y,q,ye),lt=new JM(F,Te,ye,ne),Ne=new a2(F,ve,Te),Qe=new x2(F,ve,Te),Te.programs=k.programs,y.capabilities=ye,y.extensions=ve,y.properties=H,y.renderLists=X,y.shadowMap=de,y.state=ne,y.info=Te}$();let Fe=new gp(y,F);this.xr=Fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(I){I!==void 0&&(te=I,this.setSize(oe,Ae,!1))},this.getSize=function(I){return I.set(oe,Ae)},this.setSize=function(I,ae,we=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=I,Ae=ae,t.width=Math.floor(I*te),t.height=Math.floor(ae*te),we===!0&&(t.style.width=I+"px",t.style.height=ae+"px"),this.setViewport(0,0,I,ae)},this.getDrawingBufferSize=function(I){return I.set(oe*te,Ae*te).floor()},this.setDrawingBufferSize=function(I,ae,we){oe=I,Ae=ae,te=we,t.width=Math.floor(I*we),t.height=Math.floor(ae*we),this.setViewport(0,0,I,ae)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(Be)},this.setViewport=function(I,ae,we,ue){I.isVector4?Be.set(I.x,I.y,I.z,I.w):Be.set(I,ae,we,ue),ne.viewport(P.copy(Be).multiplyScalar(te).round())},this.getScissor=function(I){return I.copy(ke)},this.setScissor=function(I,ae,we,ue){I.isVector4?ke.set(I.x,I.y,I.z,I.w):ke.set(I,ae,we,ue),ne.scissor(V.copy(ke).multiplyScalar(te).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(I){ne.setScissorTest(it=I)},this.setOpaqueSort=function(I){Y=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(I=!0,ae=!0,we=!0){let ue=0;if(I){let ce=!1;if(R!==null){let Ge=R.texture.format;ce=Ge===$l||Ge===Zl||Ge===Qo}if(ce){let Ge=R.texture.type,st=Ge===ni||Ge===vi||Ge===Br||Ge===Or||Ge===ql||Ge===Yl,Ie=xe.getClearColor(),Pe=xe.getClearAlpha(),nt=Ie.r,Je=Ie.g,ht=Ie.b;st?(p[0]=nt,p[1]=Je,p[2]=ht,p[3]=Pe,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=nt,x[1]=Je,x[2]=ht,x[3]=Pe,F.clearBufferiv(F.COLOR,0,x))}else ue|=F.COLOR_BUFFER_BIT}ae&&(ue|=F.DEPTH_BUFFER_BIT),we&&(ue|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),xe.dispose(),X.dispose(),O.dispose(),H.dispose(),Se.dispose(),Re.dispose(),q.dispose(),qe.dispose(),lt.dispose(),k.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",yn),Fe.removeEventListener("sessionend",pi),gn.stop()};function We(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Te.autoReset,ae=de.enabled,we=de.autoUpdate,ue=de.needsUpdate,ce=de.type;$(),Te.autoReset=I,de.enabled=ae,de.autoUpdate=we,de.needsUpdate=ue,de.type=ce}function ze(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ce(I){let ae=I.target;ae.removeEventListener("dispose",Ce),rt(ae)}function rt(I){Ze(I),H.remove(I)}function Ze(I){let ae=H.get(I).programs;ae!==void 0&&(ae.forEach(function(we){k.releaseProgram(we)}),I.isShaderMaterial&&k.releaseShaderCache(I))}this.renderBufferDirect=function(I,ae,we,ue,ce,Ge){ae===null&&(ae=_e);let st=ce.isMesh&&ce.matrixWorld.determinant()<0,Ie=ir(I,ae,we,ue,ce);ne.setMaterial(ue,st);let Pe=we.index,nt=1;if(ue.wireframe===!0){if(Pe=S.getWireframeAttribute(we),Pe===void 0)return;nt=2}let Je=we.drawRange,ht=we.attributes.position,Mt=Je.start*nt,Ft=(Je.start+Je.count)*nt;Ge!==null&&(Mt=Math.max(Mt,Ge.start*nt),Ft=Math.min(Ft,(Ge.start+Ge.count)*nt)),Pe!==null?(Mt=Math.max(Mt,0),Ft=Math.min(Ft,Pe.count)):ht!=null&&(Mt=Math.max(Mt,0),Ft=Math.min(Ft,ht.count));let kt=Ft-Mt;if(kt<0||kt===1/0)return;qe.setup(ce,ue,Ie,we,Pe);let j,Et=Ne;if(Pe!==null&&(j=A.get(Pe),Et=Qe,Et.setIndex(j)),ce.isMesh)ue.wireframe===!0?(ne.setLineWidth(ue.wireframeLinewidth*Ee()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(ce.isLine){let ft=ue.linewidth;ft===void 0&&(ft=1),ne.setLineWidth(ft*Ee()),ce.isLineSegments?Et.setMode(F.LINES):ce.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else ce.isPoints?Et.setMode(F.POINTS):ce.isSprite&&Et.setMode(F.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))Et.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let ft=ce._multiDrawStarts,zt=ce._multiDrawCounts,Rt=ce._multiDrawCount,Pn=Pe?A.get(Pe).bytesPerElement:1,as=H.get(ue).currentProgram.getUniforms();for(let Mn=0;Mn<Rt;Mn++)as.setValue(F,"_gl_DrawID",Mn),Et.render(ft[Mn]/Pn,zt[Mn])}else if(ce.isInstancedMesh)Et.renderInstances(Mt,kt,ce.count);else if(we.isInstancedBufferGeometry){let ft=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,zt=Math.min(we.instanceCount,ft);Et.renderInstances(Mt,kt,zt)}else Et.render(Mt,kt)};function pt(I,ae,we){I.transparent===!0&&I.side===Cn&&I.forceSinglePass===!1?(I.side=vn,I.needsUpdate=!0,Rs(I,ae,we),I.side=qi,I.needsUpdate=!0,Rs(I,ae,we),I.side=Cn):Rs(I,ae,we)}this.compile=function(I,ae,we=null){we===null&&(we=I),g=O.get(we),g.init(ae),v.push(g),we.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))}),I!==we&&I.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(g.pushLight(ce),ce.castShadow&&g.pushShadow(ce))}),g.setupLights();let ue=new Set;return I.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ge=ce.material;if(Ge)if(Array.isArray(Ge))for(let st=0;st<Ge.length;st++){let Ie=Ge[st];pt(Ie,we,ce),ue.add(Ie)}else pt(Ge,we,ce),ue.add(Ge)}),g=v.pop(),ue},this.compileAsync=function(I,ae,we=null){let ue=this.compile(I,ae,we);return new Promise(ce=>{function Ge(){if(ue.forEach(function(st){H.get(st).currentProgram.isReady()&&ue.delete(st)}),ue.size===0){ce(I);return}setTimeout(Ge,10)}ve.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let _t=null;function Zt(I){_t&&_t(I)}function yn(){gn.stop()}function pi(){gn.start()}let gn=new eg;gn.setAnimationLoop(Zt),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(I){_t=I,Fe.setAnimationLoop(I),I===null?gn.stop():gn.start()},Fe.addEventListener("sessionstart",yn),Fe.addEventListener("sessionend",pi),this.render=function(I,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(ae),ae=Fe.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,ae,R),g=O.get(I,v.length),g.init(ae),v.push(g),Z.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Ke.setFromProjectionMatrix(Z,ei,ae.reversedDepth),ge=this.localClippingEnabled,Ve=G.init(this.clippingPlanes,ge),m=X.get(I,_.length),m.init(),_.push(m),Fe.enabled===!0&&Fe.isPresenting===!0){let Ge=y.xr.getDepthSensingMesh();Ge!==null&&Zn(Ge,ae,-1/0,y.sortObjects)}Zn(I,ae,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Y,le),ie=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,ie&&xe.addToRenderList(m,I),this.info.render.frame++,Ve===!0&&G.beginShadows();let we=g.state.shadowsArray;de.render(we,I,ae),Ve===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,ce=m.transmissive;if(g.setupLights(),ae.isArrayCamera){let Ge=ae.cameras;if(ce.length>0)for(let st=0,Ie=Ge.length;st<Ie;st++){let Pe=Ge[st];Qt(ue,ce,I,Pe)}ie&&xe.render(I);for(let st=0,Ie=Ge.length;st<Ie;st++){let Pe=Ge[st];Rn(m,I,Pe,Pe.viewport)}}else ce.length>0&&Qt(ue,ce,I,ae),ie&&xe.render(I),Rn(m,I,ae);R!==null&&E===0&&(K.updateMultisampleRenderTarget(R),K.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,ae),qe.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(g=v[v.length-1],Ve===!0&&G.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Zn(I,ae,we,ue){if(I.visible===!1)return;if(I.layers.test(ae.layers)){if(I.isGroup)we=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ae);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ke.intersectsSprite(I)){ue&&J.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Z);let st=q.update(I),Ie=I.material;Ie.visible&&m.push(I,st,Ie,we,J.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ke.intersectsObject(I))){let st=q.update(I),Ie=I.material;if(ue&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),J.copy(I.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),J.copy(st.boundingSphere.center)),J.applyMatrix4(I.matrixWorld).applyMatrix4(Z)),Array.isArray(Ie)){let Pe=st.groups;for(let nt=0,Je=Pe.length;nt<Je;nt++){let ht=Pe[nt],Mt=Ie[ht.materialIndex];Mt&&Mt.visible&&m.push(I,st,Mt,we,J.z,ht)}}else Ie.visible&&m.push(I,st,Ie,we,J.z,null)}}let Ge=I.children;for(let st=0,Ie=Ge.length;st<Ie;st++)Zn(Ge[st],ae,we,ue)}function Rn(I,ae,we,ue){let ce=I.opaque,Ge=I.transmissive,st=I.transparent;g.setupLightsView(we),Ve===!0&&G.setGlobalState(y.clippingPlanes,we),ue&&ne.viewport(P.copy(ue)),ce.length>0&&ss(ce,ae,we),Ge.length>0&&ss(Ge,ae,we),st.length>0&&ss(st,ae,we),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Qt(I,ae,we,ue){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ue.id]===void 0&&(g.state.transmissionRenderTarget[ue.id]=new an(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?yi:ni,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let Ge=g.state.transmissionRenderTarget[ue.id],st=ue.viewport||P;Ge.setSize(st.z*y.transmissionResolutionScale,st.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Pe=y.getActiveCubeFace(),nt=y.getActiveMipmapLevel();y.setRenderTarget(Ge),y.getClearColor(Q),me=y.getClearAlpha(),me<1&&y.setClearColor(16777215,.5),y.clear(),ie&&xe.render(we);let Je=y.toneMapping;y.toneMapping=ts;let ht=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),g.setupLightsView(ue),Ve===!0&&G.setGlobalState(y.clippingPlanes,ue),ss(I,we,ue),K.updateMultisampleRenderTarget(Ge),K.updateRenderTargetMipmap(Ge),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Ft=0,kt=ae.length;Ft<kt;Ft++){let j=ae[Ft],Et=j.object,ft=j.geometry,zt=j.material,Rt=j.group;if(zt.side===Cn&&Et.layers.test(ue.layers)){let Pn=zt.side;zt.side=vn,zt.needsUpdate=!0,mi(Et,we,ue,ft,zt,Rt),zt.side=Pn,zt.needsUpdate=!0,Mt=!0}}Mt===!0&&(K.updateMultisampleRenderTarget(Ge),K.updateRenderTargetMipmap(Ge))}y.setRenderTarget(Ie,Pe,nt),y.setClearColor(Q,me),ht!==void 0&&(ue.viewport=ht),y.toneMapping=Je}function ss(I,ae,we){let ue=ae.isScene===!0?ae.overrideMaterial:null;for(let ce=0,Ge=I.length;ce<Ge;ce++){let st=I[ce],Ie=st.object,Pe=st.geometry,nt=st.group,Je=st.material;Je.allowOverride===!0&&ue!==null&&(Je=ue),Ie.layers.test(we.layers)&&mi(Ie,ae,we,Pe,Je,nt)}}function mi(I,ae,we,ue,ce,Ge){I.onBeforeRender(y,ae,we,ue,ce,Ge),I.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ce.onBeforeRender(y,ae,we,ue,I,Ge),ce.transparent===!0&&ce.side===Cn&&ce.forceSinglePass===!1?(ce.side=vn,ce.needsUpdate=!0,y.renderBufferDirect(we,ae,ue,ce,I,Ge),ce.side=qi,ce.needsUpdate=!0,y.renderBufferDirect(we,ae,ue,ce,I,Ge),ce.side=Cn):y.renderBufferDirect(we,ae,ue,ce,I,Ge),I.onAfterRender(y,ae,we,ue,ce,Ge)}function Rs(I,ae,we){ae.isScene!==!0&&(ae=_e);let ue=H.get(I),ce=g.state.lights,Ge=g.state.shadowsArray,st=ce.state.version,Ie=k.getParameters(I,ce.state,Ge,ae,we),Pe=k.getProgramCacheKey(Ie),nt=ue.programs;ue.environment=I.isMeshStandardMaterial?ae.environment:null,ue.fog=ae.fog,ue.envMap=(I.isMeshStandardMaterial?Re:Se).get(I.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&I.envMap===null?ae.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",Ce),nt=new Map,ue.programs=nt);let Je=nt.get(Pe);if(Je!==void 0){if(ue.currentProgram===Je&&ue.lightsStateVersion===st)return rs(I,Ie),Je}else Ie.uniforms=k.getUniforms(I),I.onBeforeCompile(Ie,y),Je=k.acquireProgram(Ie,Pe),nt.set(Pe,Je),ue.uniforms=Ie.uniforms;let ht=ue.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ht.clippingPlanes=G.uniform),rs(I,Ie),ue.needsLights=Zr(I),ue.lightsStateVersion=st,ue.needsLights&&(ht.ambientLightColor.value=ce.state.ambient,ht.lightProbe.value=ce.state.probe,ht.directionalLights.value=ce.state.directional,ht.directionalLightShadows.value=ce.state.directionalShadow,ht.spotLights.value=ce.state.spot,ht.spotLightShadows.value=ce.state.spotShadow,ht.rectAreaLights.value=ce.state.rectArea,ht.ltc_1.value=ce.state.rectAreaLTC1,ht.ltc_2.value=ce.state.rectAreaLTC2,ht.pointLights.value=ce.state.point,ht.pointLightShadows.value=ce.state.pointShadow,ht.hemisphereLights.value=ce.state.hemi,ht.directionalShadowMap.value=ce.state.directionalShadowMap,ht.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,ht.spotShadowMap.value=ce.state.spotShadowMap,ht.spotLightMatrix.value=ce.state.spotLightMatrix,ht.spotLightMap.value=ce.state.spotLightMap,ht.pointShadowMap.value=ce.state.pointShadowMap,ht.pointShadowMatrix.value=ce.state.pointShadowMatrix),ue.currentProgram=Je,ue.uniformsList=null,Je}function In(I){if(I.uniformsList===null){let ae=I.currentProgram.getUniforms();I.uniformsList=oa.seqWithValue(ae.seq,I.uniforms)}return I.uniformsList}function rs(I,ae){let we=H.get(I);we.outputColorSpace=ae.outputColorSpace,we.batching=ae.batching,we.batchingColor=ae.batchingColor,we.instancing=ae.instancing,we.instancingColor=ae.instancingColor,we.instancingMorph=ae.instancingMorph,we.skinning=ae.skinning,we.morphTargets=ae.morphTargets,we.morphNormals=ae.morphNormals,we.morphColors=ae.morphColors,we.morphTargetsCount=ae.morphTargetsCount,we.numClippingPlanes=ae.numClippingPlanes,we.numIntersection=ae.numClipIntersection,we.vertexAlphas=ae.vertexAlphas,we.vertexTangents=ae.vertexTangents,we.toneMapping=ae.toneMapping}function ir(I,ae,we,ue,ce){ae.isScene!==!0&&(ae=_e),K.resetTextureUnits();let Ge=ae.fog,st=ue.isMeshStandardMaterial?ae.environment:null,Ie=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gs,Pe=(ue.isMeshStandardMaterial?Re:Se).get(ue.envMap||st),nt=ue.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,Je=!!we.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ht=!!we.morphAttributes.position,Mt=!!we.morphAttributes.normal,Ft=!!we.morphAttributes.color,kt=ts;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=y.toneMapping);let j=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Et=j!==void 0?j.length:0,ft=H.get(ue),zt=g.state.lights;if(Ve===!0&&(ge===!0||I!==b)){let bn=I===b&&ue.id===M;G.setState(ue,I,bn)}let Rt=!1;ue.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==zt.state.version||ft.outputColorSpace!==Ie||ce.isBatchedMesh&&ft.batching===!1||!ce.isBatchedMesh&&ft.batching===!0||ce.isBatchedMesh&&ft.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&ft.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&ft.instancing===!1||!ce.isInstancedMesh&&ft.instancing===!0||ce.isSkinnedMesh&&ft.skinning===!1||!ce.isSkinnedMesh&&ft.skinning===!0||ce.isInstancedMesh&&ft.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&ft.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&ft.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&ft.instancingMorph===!1&&ce.morphTexture!==null||ft.envMap!==Pe||ue.fog===!0&&ft.fog!==Ge||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==G.numPlanes||ft.numIntersection!==G.numIntersection)||ft.vertexAlphas!==nt||ft.vertexTangents!==Je||ft.morphTargets!==ht||ft.morphNormals!==Mt||ft.morphColors!==Ft||ft.toneMapping!==kt||ft.morphTargetsCount!==Et)&&(Rt=!0):(Rt=!0,ft.__version=ue.version);let Pn=ft.currentProgram;Rt===!0&&(Pn=Rs(ue,ae,ce));let as=!1,Mn=!1,ls=!1,Ht=Pn.getUniforms(),zn=ft.uniforms;if(ne.useProgram(Pn.program)&&(as=!0,Mn=!0,ls=!0),ue.id!==M&&(M=ue.id,Mn=!0),as||b!==I){ne.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ht.setValue(F,"projectionMatrix",I.projectionMatrix),Ht.setValue(F,"viewMatrix",I.matrixWorldInverse);let Dn=Ht.map.cameraPosition;Dn!==void 0&&Dn.setValue(F,ee.setFromMatrixPosition(I.matrixWorld)),ye.logarithmicDepthBuffer&&Ht.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ht.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Mn=!0,ls=!0)}if(ce.isSkinnedMesh){Ht.setOptional(F,ce,"bindMatrix"),Ht.setOptional(F,ce,"bindMatrixInverse");let bn=ce.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ht.setValue(F,"boneTexture",bn.boneTexture,K))}ce.isBatchedMesh&&(Ht.setOptional(F,ce,"batchingTexture"),Ht.setValue(F,"batchingTexture",ce._matricesTexture,K),Ht.setOptional(F,ce,"batchingIdTexture"),Ht.setValue(F,"batchingIdTexture",ce._indirectTexture,K),Ht.setOptional(F,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Ht.setValue(F,"batchingColorTexture",ce._colorsTexture,K));let $n=we.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Me.update(ce,we,Pn),(Mn||ft.receiveShadow!==ce.receiveShadow)&&(ft.receiveShadow=ce.receiveShadow,Ht.setValue(F,"receiveShadow",ce.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(zn.envMap.value=Pe,zn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ae.environment!==null&&(zn.envMapIntensity.value=ae.environmentIntensity),Mn&&(Ht.setValue(F,"toneMappingExposure",y.toneMappingExposure),ft.needsLights&&bi(zn,ls),Ge&&ue.fog===!0&&N.refreshFogUniforms(zn,Ge),N.refreshMaterialUniforms(zn,ue,te,Ae,g.state.transmissionRenderTarget[I.id]),oa.upload(F,In(ft),zn,K)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(oa.upload(F,In(ft),zn,K),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ht.setValue(F,"center",ce.center),Ht.setValue(F,"modelViewMatrix",ce.modelViewMatrix),Ht.setValue(F,"normalMatrix",ce.normalMatrix),Ht.setValue(F,"modelMatrix",ce.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let bn=ue.uniformsGroups;for(let Dn=0,ha=bn.length;Dn<ha;Dn++){let Vi=bn[Dn];lt.update(Vi,Pn),lt.bind(Vi,Pn)}}return Pn}function bi(I,ae){I.ambientLightColor.needsUpdate=ae,I.lightProbe.needsUpdate=ae,I.directionalLights.needsUpdate=ae,I.directionalLightShadows.needsUpdate=ae,I.pointLights.needsUpdate=ae,I.pointLightShadows.needsUpdate=ae,I.spotLights.needsUpdate=ae,I.spotLightShadows.needsUpdate=ae,I.rectAreaLights.needsUpdate=ae,I.hemisphereLights.needsUpdate=ae}function Zr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,ae,we){let ue=H.get(I);ue.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),H.get(I.texture).__webglTexture=ae,H.get(I.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:we,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ae){let we=H.get(I);we.__webglFramebuffer=ae,we.__useDefaultFramebuffer=ae===void 0};let ki=F.createFramebuffer();this.setRenderTarget=function(I,ae=0,we=0){R=I,T=ae,E=we;let ue=!0,ce=null,Ge=!1,st=!1;if(I){let Pe=H.get(I);if(Pe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(F.FRAMEBUFFER,null),ue=!1;else if(Pe.__webglFramebuffer===void 0)K.setupRenderTarget(I);else if(Pe.__hasExternalTextures)K.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ht=I.depthTexture;if(Pe.__boundDepthTexture!==ht){if(ht!==null&&H.has(ht)&&(I.width!==ht.image.width||I.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(I)}}let nt=I.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(st=!0);let Je=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[ae])?ce=Je[ae][we]:ce=Je[ae],Ge=!0):I.samples>0&&K.useMultisampledRTT(I)===!1?ce=H.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?ce=Je[we]:ce=Je,P.copy(I.viewport),V.copy(I.scissor),W=I.scissorTest}else P.copy(Be).multiplyScalar(te).floor(),V.copy(ke).multiplyScalar(te).floor(),W=it;if(we!==0&&(ce=ki),ne.bindFramebuffer(F.FRAMEBUFFER,ce)&&ue&&ne.drawBuffers(I,ce),ne.viewport(P),ne.scissor(V),ne.setScissorTest(W),Ge){let Pe=H.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe.__webglTexture,we)}else if(st){let Pe=ae;for(let nt=0;nt<I.textures.length;nt++){let Je=H.get(I.textures[nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+nt,Je.__webglTexture,we,Pe)}}else if(I!==null&&we!==0){let Pe=H.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,we)}M=-1},this.readRenderTargetPixels=function(I,ae,we,ue,ce,Ge,st,Ie=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&st!==void 0&&(Pe=Pe[st]),Pe){ne.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let nt=I.textures[Ie],Je=nt.format,ht=nt.type;if(!ye.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=I.width-ue&&we>=0&&we<=I.height-ce&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels(ae,we,ue,ce,je.convert(Je),je.convert(ht),Ge))}finally{let nt=R!==null?H.get(R).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,ae,we,ue,ce,Ge,st,Ie=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&st!==void 0&&(Pe=Pe[st]),Pe)if(ae>=0&&ae<=I.width-ue&&we>=0&&we<=I.height-ce){ne.bindFramebuffer(F.FRAMEBUFFER,Pe);let nt=I.textures[Ie],Je=nt.format,ht=nt.type;if(!ye.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,Ge.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie),F.readPixels(ae,we,ue,ce,je.convert(Je),je.convert(ht),0);let Ft=R!==null?H.get(R).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Ft);let kt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await M0(F,kt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ge),F.deleteBuffer(Mt),F.deleteSync(kt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ae=null,we=0){let ue=Math.pow(2,-we),ce=Math.floor(I.image.width*ue),Ge=Math.floor(I.image.height*ue),st=ae!==null?ae.x:0,Ie=ae!==null?ae.y:0;K.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,we,0,0,st,Ie,ce,Ge),ne.unbindTexture()};let os=F.createFramebuffer(),ju=F.createFramebuffer();this.copyTextureToTexture=function(I,ae,we=null,ue=null,ce=0,Ge=null){Ge===null&&(ce!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ge=ce,ce=0):Ge=0);let st,Ie,Pe,nt,Je,ht,Mt,Ft,kt,j=I.isCompressedTexture?I.mipmaps[Ge]:I.image;if(we!==null)st=we.max.x-we.min.x,Ie=we.max.y-we.min.y,Pe=we.isBox3?we.max.z-we.min.z:1,nt=we.min.x,Je=we.min.y,ht=we.isBox3?we.min.z:0;else{let $n=Math.pow(2,-ce);st=Math.floor(j.width*$n),Ie=Math.floor(j.height*$n),I.isDataArrayTexture?Pe=j.depth:I.isData3DTexture?Pe=Math.floor(j.depth*$n):Pe=1,nt=0,Je=0,ht=0}ue!==null?(Mt=ue.x,Ft=ue.y,kt=ue.z):(Mt=0,Ft=0,kt=0);let Et=je.convert(ae.format),ft=je.convert(ae.type),zt;ae.isData3DTexture?(K.setTexture3D(ae,0),zt=F.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(K.setTexture2DArray(ae,0),zt=F.TEXTURE_2D_ARRAY):(K.setTexture2D(ae,0),zt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ae.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ae.unpackAlignment);let Rt=F.getParameter(F.UNPACK_ROW_LENGTH),Pn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),as=F.getParameter(F.UNPACK_SKIP_PIXELS),Mn=F.getParameter(F.UNPACK_SKIP_ROWS),ls=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,j.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,j.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,nt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Je),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ht);let Ht=I.isDataArrayTexture||I.isData3DTexture,zn=ae.isDataArrayTexture||ae.isData3DTexture;if(I.isDepthTexture){let $n=H.get(I),bn=H.get(ae),Dn=H.get($n.__renderTarget),ha=H.get(bn.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let Vi=0;Vi<Pe;Vi++)Ht&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(I).__webglTexture,ce,ht+Vi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(ae).__webglTexture,Ge,kt+Vi)),F.blitFramebuffer(nt,Je,st,Ie,Mt,Ft,st,Ie,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ce!==0||I.isRenderTargetTexture||H.has(I)){let $n=H.get(I),bn=H.get(ae);ne.bindFramebuffer(F.READ_FRAMEBUFFER,os),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,ju);for(let Dn=0;Dn<Pe;Dn++)Ht?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$n.__webglTexture,ce,ht+Dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$n.__webglTexture,ce),zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,Ge,kt+Dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,Ge),ce!==0?F.blitFramebuffer(nt,Je,st,Ie,Mt,Ft,st,Ie,F.COLOR_BUFFER_BIT,F.NEAREST):zn?F.copyTexSubImage3D(zt,Ge,Mt,Ft,kt+Dn,nt,Je,st,Ie):F.copyTexSubImage2D(zt,Ge,Mt,Ft,nt,Je,st,Ie);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(zt,Ge,Mt,Ft,kt,st,Ie,Pe,Et,ft,j.data):ae.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,Ge,Mt,Ft,kt,st,Ie,Pe,Et,j.data):F.texSubImage3D(zt,Ge,Mt,Ft,kt,st,Ie,Pe,Et,ft,j):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ge,Mt,Ft,st,Ie,Et,ft,j.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ge,Mt,Ft,j.width,j.height,Et,j.data):F.texSubImage2D(F.TEXTURE_2D,Ge,Mt,Ft,st,Ie,Et,ft,j);F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,as),F.pixelStorei(F.UNPACK_SKIP_ROWS,Mn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ls),Ge===0&&ae.generateMipmaps&&F.generateMipmap(zt),ne.unbindTexture()},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&K.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?K.setTextureCube(I,0):I.isData3DTexture?K.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?K.setTexture2DArray(I,0):K.setTexture2D(I,0),ne.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,ne.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function Ic(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new mt,c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=og(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let p=og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function og(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new At(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+d,p,x)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var R3=Math.PI/10;var ag=window.ironPack.image("asphalt_02_nor_gl_1k.webp");var lg=window.ironPack.image("coast_sand_03_nor_gl_1k.webp");var cg=window.ironPack.image("forest_ground_04_nor_gl_1k.webp");var hg=window.ironPack.image("snow_01_nor_gl_1k.webp");var ug=window.ironPack.image("nightfall.webp");var fg=window.ironPack.image("haboob.webp");var dg=window.ironPack.image("borealis.webp");var pg=window.ironPack.image("goldwood.webp");function qr(s){return 1+(Math.round((s-431)/269)%5+5)%5}var KM={port:["thunder",-43,-112],city:["blast",34,-102],dunes:["gust",-103,-37],snow:["avalanche",-54,-108],forest:["canopy",-96,-29],foundry:["pour",-41,-98.5],tunnel:["power",11,1]};function _p(s,e,t){let n=qr(e),[i,r,o]=KM[s],a=3.8+e%29*.102,l=17.8+e%47*.25,c=Math.max(0,Math.floor((t-a)/l)),u=t-a-c*l,d=Math.imul(e+c*181,2654435761)>>>0;return{stage:n,kind:i,cycle:c,age:u,x:r,z:o,power:Math.min(1,.74+d/4294967296*.24+(n===5?.12:0))}}var mg={port:[3755874,794165,10536950,11129343,4475732,.0062],city:[5852238,1383986,16757107,12177386,5394001,.0069],dunes:[12025936,7623740,16760182,16767149,13934432,.0085],snow:[4745335,597036,9555679,10608365,10468048,.0067],forest:[10783326,7362375,16758617,16769193,7692357,.008],foundry:[5847865,2431018,16747079,12499920,6441796,.0069],tunnel:[3219755,1512219,16352107,11058896,6312273,.008]};function gg({root:s,theme:e,seed:t,high:n,key:i,hemi:r,sky:o,halo:a,noise:l,landmark:c,emergency:u}){let d=qr(t),h=d===5,f=e==="port",p=e==="city",x=e==="snow",m=e==="forest",g=e==="dunes",_=e==="foundry",v=e==="tunnel",y=_p(e,t,0),w=i.intensity,T=r.intensity,E=i.color.clone(),R=new Tt,M={value:0},b=t;function P(){return b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296}let V=new Ut({transparent:!0,map:a,depthWrite:!1,fog:!1,color:f?11386312:p?9734780:x?13360618:g?14131808:m?11977128:v?7439767:10057063});V.onBeforeCompile=Ke=>{Ke.uniforms.vaporTime=M,Ke.uniforms.turbidity={value:l},Ke.vertexShader=`varying float rangeFade;
`+Ke.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=viewMatrix*instanceMatrix[3];
      rangeFade=smoothstep(5.,23.,-mvPosition.z);
      mvPosition.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      gl_Position=projectionMatrix*mvPosition;
    `),Ke.fragmentShader=`uniform float vaporTime;uniform sampler2D turbidity;varying float rangeFade;
`+Ke.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float plume=texture2D(turbidity,vMapUv*vec2(1.27,.47)-vec2(vaporTime*.056,0.)).r;
      diffuseColor.a*=rangeFade*smoothstep(.18,.71,plume);
    `)};let W=n?33:16,Q=new Tn(new qt,V,W);Q.name="weather-"+y.kind,Q.frustumCulled=!1,s.add(Q);let me=Array.from({length:W},()=>[P()*182-91,P()*177-89,P(),P()]),oe=f?new tn:null;if(oe){let Ve=function(ee,J,_e,ie,Ee,F){for(let he=0;he<Ee;he++){let ve=ee+_e+(P()-.5)*3.7,ye=J-ie/Ee;Ke.push(ee,J,0,ve,ye,0),F&&(he===4||he===11||he===15)&&Ve(ve,ye,P()<.5?-1.56:1.56,13,9,!1),ee=ve,J=ye}},Ke=[];Ve(0,83,.29,82,29,!0);let ge=new mt;ge.setAttribute("position",new at(Ke,3));let Z=new En(ge,new Kt({color:new He(5,7,10),transparent:!0,fog:!1,depthWrite:!1}));oe.add(Z),oe.position.set(y.x,0,y.z),oe.visible=!1,s.add(oe)}let Ae=_||m?new Tn(new Jt,new Ut({color:_?new He(4.8,1.16,.13):11437118}),n?127:46):null;Ae&&(Ae.frustumCulled=!1,s.add(Ae));let te=_?s.getObjectByName("landmark-foundry"):null,Y=p||_?new Yn(16741426,0,54,1.45):null;Y&&(Y.position.set(y.x,18,y.z),s.add(Y));let le=Y?new Tn(new $i(.5,1,6),new Ut({color:new He(3.6,.94,.14),transparent:!0,depthWrite:!1,blending:fi,fog:!1}),n?39:17):null;le&&(le.frustumCulled=!1,s.add(le));let Be=new He(12312575),ke=new He(1,.038,.009),it=v?u.map(Ke=>Ke.color.clone()):[];return Ke=>{let Ve=_p(e,t,Ke),ge=Ve.age,Z=f?.075:p?.18:.92,ee=f?.32:p?1.2:3.2,J=ge<0?0:Ve.power*Math.min(1,ge/Z)*Math.exp(-Math.max(0,ge-Z)/ee),_e=f?J:0;if(M.value=Ke,o.material.uniforms.eventPower.value=J,i.intensity=w*(1+_e*2.15+(p?.49:_?.66:v?-.38:m?.19:-.13)*J),i.color.copy(E),f&&i.color.lerp(Be,_e),r.intensity=T*(1+_e*1.6+(v?-.24:0)*J),oe&&(oe.visible=ge>=0&&ge<.54,oe.children[0].material.opacity=Math.min(1,_e*1.62),oe.rotation.y=Math.sin(Ve.cycle*2.6)*.45),Y){let ie=_&&h?.46+.12*Math.sin(Ke*2.6)+.57*J:J;if(Y.intensity=(h?245:56)+ie*1550,le.visible=ie>.012,le.visible){le.material.opacity=.84*Math.sqrt(ie);for(let Ee=0;Ee<le.count;Ee++){let F=(Ke*(p?.74:.57)+Ee*.618)%1,he=Ee*2.4,ve=(2.5+F*8)*Math.sin(he*3.1),ye=(_?12:6)+ie*(p?28:21);R.position.set(Ve.x+ve*Math.cos(he)+F*4,4+ye*F,Ve.z+ve*Math.sin(he)),R.rotation.set(.17*Math.sin(he),he,-.18+.25*Math.cos(he));let ne=(1-F)*(.86+ie*2.86)+.02;R.scale.set(ne,ne*(3+Math.cos(he)),ne),R.updateMatrix(),le.setMatrixAt(Ee,R.matrix)}le.instanceMatrix.needsUpdate=!0}}if(v)for(let ie=0;ie<u.length;ie++){let Ee=Math.max(0,ge-ie*.24),F=ge<0?0:Math.min(1,Ee*4)*Math.exp(-Math.max(0,Ee-1.6)*1.2);u[ie].color.copy(it[ie]).lerp(ke,F)}R.rotation.set(0,0,0),V.opacity=(v?.067:m?.19:f?.18:.13)*(h?1.23:1)+J*(x||g?.28:.088);for(let ie=0;ie<W;ie++){let[Ee,F,he,ve]=me[ie],ye=ie<W*.32,ne=(Ee+91+Ke*(.46+1.23*ve))%182-91,Te=.14+he*(m?3.71:1.29),H=F,K=13+21*he,Se=1.6+3.26*ve;if(ye){let Re=Math.max(0,Math.min(ge/8,1)),A=Math.sin(Re*Math.PI);ne=Ve.x+(he-.5)*56+(g||m?Re*139:Re*13),H=Ve.z+(ve-.5)*58+(x?Re*43:0),Te=p||_?11+Re*36:x?5+(1-Re)*18:1.52+2*ve,K=(12+25*ve)*A,Se=(p||x||_?26:6)*A}R.position.set(ne,Te,H),R.scale.set(Math.max(.001,K),Math.max(.001,Se),1),R.updateMatrix(),Q.setMatrixAt(ie,R.matrix)}if(Q.instanceMatrix.needsUpdate=!0,Ae){Ae.visible=!te||te.visible;for(let ie=0;ie<Ae.count;ie++){let Ee=(Ke*(_?.74:.164)+ie*.618)%1,F=ie*2.4;if(_){let he=(1.5+3*J)*Ee;R.position.set(te.position.x-10+Math.cos(F)*he,12.44+(5+5*J)*Ee-9*Ee*Ee,te.position.z+2.75+Math.sin(F)*he),R.scale.set(.036,.14+.2*Ee,.038)}else R.position.set((ie*17.31+Ke*1.21+Math.sin(Ke+ie)*.72+4*J)%118-59,12*(1-Ee),ie*13.3%117-56),R.scale.set(.081,.037,.15).multiplyScalar(1+J*.8);R.rotation.set(F+Ke,F,Math.sin(F)*Ee),R.updateMatrix(),Ae.setMatrixAt(ie,R.matrix)}Ae.instanceMatrix.needsUpdate=!0}c?.event?.(J)}}var xg=window.ironPack.image("stormfront.webp");function _g({root:s,theme:e,grid:t,cell:n,high:i,region:r,plateMap:o,standard:a,lamp:l,glow:c,cube:u,pole:d,upright:h}){let f=Math.PI,p=t.length,x={port:[27,9],city:[-36,9],dunes:[12,-18],forest:[36,9],snow:[-36,0],foundry:[36,0]},m=new tn,g=[],_=new Map,v=new Set;s.add(m),m.name="landmark-"+e;function y(Z,ee,J){let _e=1/0,ie;for(let Ee=0;Ee<p;Ee++)for(let F=0;F<p;F++){let he=t[Ee][F];if(he!=="S"&&he!=="B")continue;let ve=(F-(p-1)/2)*n,ye=(Ee-(p-1)/2)*n;if(J&&Math.hypot(ve-J.x,ye-J.z)<17)continue;let ne=Math.hypot(ve-Z,ye-ee)+(he==="B"?9:0)+(Math.abs(ve)<5?15:0);ne<_e&&(_e=ne,ie={x:ve,z:ye,r:Ee,c:F,type:he})}if(ie?.type==="B"){let Ee=ie.x>0?0:1;v.add((ie.r*p+ie.c)*4+Ee),ie.x+=(Ee?.25:-.25)*n,ie.z-=.25*n}return ie}let w=e==="tunnel"?{x:11,z:1}:y(...x[e]);if(!w)return;let{x:T,z:E}=w;m.position.set(T,0,E);let R=1647659,M=3555401,b=7683370,P=12024113,V=6767915,W=new Lt({map:o,bumpMap:o,bumpScale:.074,roughness:.68,metalness:.12}),Q=new Map,me=new L(0,1,0),oe=new Tt,Ae=m;function te(Z,ee,J,_e,ie,Ee,F,he,ve,ye=0){let ne=Ae.id+":"+Z.id+":"+ee.id;_.has(ne)||_.set(ne,{geo:Z,mat:ee,parent:Ae,list:[]}),oe.position.set(_e,ie,Ee),oe.scale.set(F,he,ve),typeof ye=="number"?oe.rotation.set(0,ye,0):oe.quaternion.setFromUnitVectors(me,ye),oe.updateMatrix(),_.get(ne).list.push([oe.matrix.clone(),J])}function Y(Z,ee,J,_e,ie,Ee,F=M,he=-1,ve=0){if(he===-1){te(u,a,F,Z,ee,J,_e,ie,Ee,ve);return}Q.has(he)||Q.set(he,r(u.clone(),(he%3+.012)/3,(2-Math.floor(he/3)+.012)/3,.976/3,.976/3)),te(Q.get(he),W,F,Z,ee,J,_e,ie,Ee,ve)}function le(Z,ee,J,_e,ie,Ee,F,he=M,ve=!1){let ye=new L(_e-Z,ie-ee,Ee-J),ne=ye.length();te(ve?d:u,a,he,(Z+_e)/2,(ee+ie)/2,(J+Ee)/2,F,ne,F,ye.normalize())}function Be(Z,ee,J,_e,ie,Ee,F,he=.063,ve=R){let ye=i?14:8;for(let ne=0;ne<ye;ne++){let Te=ne/ye,H=(ne+1)/ye;le(Z+(_e-Z)*Te,ee+(ie-ee)*Te-4*F*Te*(1-Te),J+(Ee-J)*Te,Z+(_e-Z)*H,ee+(ie-ee)*H-4*F*H*(1-H),J+(Ee-J)*H,he,ve)}}function ke(Z,ee,J,_e=16764295,ie=.52){te(u,l,_e,Z,ee,J,ie,.16,.21),te(h,c,_e,Z,ee,J+.15,ie*6.6,2.5,1)}function it(Z,ee,J,_e,ie){Ae=new tn,m.add(Ae),Ae.position.set(Z,ee,J),ie();let Ee=Ae;g.push(F=>_e(Ee,F)),Ae=m}function Ke(Z,ee,J,_e,ie){for(let Ee of[-1,1])for(let F of[-1,1]){Y(Z+Ee*_e,(J+4)/2,ee+F*_e,.35,J-4,.35,ie);for(let he=5;he<J-1;he+=4){let ve=Math.min(he+4,J);Ee===1&&le(Z-_e,he,ee+F*_e,Z+_e,ve,ee+F*_e,.175,ie),F===1&&le(Z+Ee*_e,he,ee-_e,Z+Ee*_e,ve,ee+_e,.175,ie),Ee===1&&Y(Z,he,ee+F*_e,_e*2,.19,.19,ie)}}Y(Z,J,ee,_e*2+.93,.45,_e*2+.93,ie)}if(e==="port"){Ke(0,0,19,1.76,b),Y(0,13.2,0,2.5,12.3,2.44,14600622,2);for(let Z of[-1,1]){le(Z*1.7,17,0,0,24.8,0,.46,b),le(0,24.8,Z*1.09,-17.8,21,Z*1.09,.092,R),le(0,24.8,Z*1.09,6.3,21,Z*1.09,.092,R);for(let ee of[18.52,20.95])Y(-6,ee,Z*1.23,25.9,.29,.27,b);for(let ee=0;ee<13;ee++)le(-19+ee*2,18.52+ee%2*2.43,Z*1.23,-17+ee*2,20.95-ee%2*2.43,Z*1.23,.193,M);Be(-18.8,18.47,Z*1.08,-2,18.47,Z*1.08,1.25,.068);for(let ee of[-17,-10])le(ee,18.4,Z*1.02,ee,14.91,Z*1.02,.073,R);Y(-13.5,18.38,Z*1.12,7.74,.43,.48,P)}Y(0,24.68,0,1.21,.41,2.58,R),Y(4.41,19.67,0,4.2,2.41,3.22,12173762,2),Y(-13.5,13.5,0,8.63,2.77,2.74,14345194,1);for(let Z of[-1,1]){Y(-13.5+Z*4.34,13.5,0,.12,2.75,2.77,15261129,0);for(let ee of[12.13,14.9])Y(-13.5,ee,Z*1.39,8.88,.145,.15,R);Y(-13.5,15.02,Z*1.1,7.89,.2,.22,P)}for(let Z=0;Z<=9;Z++)Y(-18.8+Z*2.67,21.43,1.26,.064,.99,.064);Y(-6.74,21.91,1.26,24.18,.067,.067),ke(-18.81,18.58,1.43),ke(-1.14,18.52,1.46),ke(0,25,0,16734522,.22)}if(e==="city"){Y(0,12.8,0,3.41,17.9,3.47,12498599,3);for(let Z of[-1,1])le(0,15.3,0,4.45*Z,20.75,0,1.26,7828330);Y(0,20.91,0,11.41,1.42,4.92,12367538,3);for(let Z=0;Z<6;Z++){let ee=-13.21+Z*4.82;Y(ee,22.4,0,4.86,1.48,7.65,14736078,3);for(let J of[-1,1])Y(ee,21.53,J*2.67,4.83,.6,.57,6511441),Y(ee,23.48,J*3.59,4.73,.75,.48,13090482,3),le(ee-2.23,23.76,J*3.59,ee-2.23,24.57,J*3.59,.093),le(ee-2.23,24.57,J*3.59,ee+2.6,24.57,J*3.59,.091)}for(let Z=0;Z<11;Z++){let ee=Z*.69-3.46,J=1.3+1.28*Math.sin(Z*1.13);Y(13.3+J*.5,22.4,ee,J+.32,1.21,.69,11180683,3),le(13.27+J,22.57,ee,15.77+J,21.8+Math.sin(Z),ee+.14,.076,b),le(15.77+J,21.8+Math.sin(Z),ee+.14,16.2+J,20.9+Math.sin(Z),ee+.3,.069,b)}for(let Z of[-1,1])Be(-14.5,21.72,Z*3.2,12.5,21.77,Z*3.28,5.38+Z,.11);le(7,23,3.3,8.4,28.46,3.3,.18),le(8.4,28.46,3.3,10.7,28.19,3.3,.13),ke(10.67,28.08,3.3)}if(e==="dunes"){Ke(0,0,8.6,1.62,M),Y(1.9,8.46,0,11.7,.79,4.13,14599585,5),Y(4.85,10,0,3.25,2.47,2.37,12300684,2);for(let ee of[-1.19,1.19]){for(let J of[-1.12,5.04])le(J,8.71,ee,1.9,16.15,ee,.47,b);le(-.08,11.12,ee,3.99,11.12,ee,.26),le(.87,13.61,ee,2.93,13.61,ee,.26),le(-3.3,8.9,ee,-3.3,10.48,ee,.23,R)}le(1.9,16.13,-1.78,1.9,16.13,1.78,1.19,M,!0),Y(-3.3,10.43,0,.94,.55,2.67,P);let Z=ee=>.208*Math.sin(ee*1.38);it(1.9,16.13,0,(ee,J)=>ee.rotation.z=Z(J),()=>{Y(.39,0,0,11.52,1.07,1.88,12949607,2);for(let ee of[-1,1]){for(let J of[-.51,.51])Y(.3,J,ee,11.84,.16,.19,b);for(let J=-4;J<6;J++)Y(J,0,ee,.085,1.03,.122,M);for(let J=0;J<7;J++){let _e=.119*J-.36,ie=_e+.119;le(-5.54*Math.cos(_e),5.54*Math.sin(_e),ee,-5.54*Math.cos(ie),5.54*Math.sin(ie),ee,.36,P)}le(-5.26,1.78,ee,-3.94,.38,ee,.23,b),le(-5.26,-1.78,ee,-3.94,-.38,ee,.23,b)}Y(5.49,0,0,1.35,1.74,2.39,7824465,6)}),it(-3.32,0,0,(ee,J)=>ee.position.y=-5.23*Math.sin(Z(J)),()=>{le(0,9.2,0,0,16.48,0,.176,11383727,!0),Y(0,13.13,0,.4,.37,1.75,R);for(let ee of[-.85,.85])le(0,13.13,ee,0,16.27,ee,.082)});for(let ee of[-1.47,1.47])it(6.54,10.3,ee,(J,_e)=>J.rotation.z=1.38*_e,()=>{le(0,0,-.17,0,0,.17,2.71,b,!0),le(0,0,-.23,0,0,.23,.65,R,!0),Y(0,-.75,0,1.57,.76,.51,P)}),it(6.54,10.3,ee,(J,_e)=>{let ie=Z(_e),Ee=_e*1.38,F=6.54+1.03*Math.cos(Ee),he=10.3+1.03*Math.sin(Ee),ve=1.9+4.64*Math.cos(ie)-F,ye=16.13+4.64*Math.sin(ie)-he;J.position.set(F,he,ee),J.rotation.z=-Math.atan2(ve,ye),J.scale.y=Math.hypot(ve,ye)},()=>Y(0,.5,0,.25,1,.22,R));ke(7.46,8.87,1.93)}if(e==="forest"||e==="snow"){let Z=e==="snow",ee=y(Z?34:-19,Z?-11:-16,w);if(!ee)return;let J=ee.x-T,_e=ee.z-E,ie=Math.hypot(J,_e),Ee=Z?22:15.6,F=Z?M:V;for(let[ne,Te]of[[0,0],[J,_e]])if(Ke(ne,Te,Ee,1.71,F),Z){Y(ne,Ee+.21,Te,6,.57,4.39,12833755),Y(ne,Ee-.53,Te,4.79,1.17,4.72,12226414,2);for(let H of[-1,1])le(ne+H*1.44,Ee-3.29,Te,ne+H*2.89,Ee,Te,.28,b),le(ne+H*1.94,Ee+.78,Te-1.66,ne+H*1.94,Ee+.78,Te+1.66,.85,R,!0)}else{for(let K of[-1,1])le(ne,Ee-4,Te,ne+K*3.36,Ee,Te,.31,V);Y(ne,Ee+.16,Te,7.35,.37,6.52,14402977,4),Y(ne,Ee+1.21,Te,4.67,2.2,4.85,14995889,4),Y(ne,Ee+2.92,Te,4.51,1.12,4.71,2503736);for(let K of[-1,1])for(let Se=-2;Se<=2;Se++)Y(ne+Se*1.11,Ee+2.94,Te+K*2.39,.13,1.68,.15,V),Y(ne+K*2.27,Ee+2.94,Te+Se*1.13,.15,1.68,.13,V);Y(ne,Ee+3.68,Te,6.73,.3,6.14,3753020);let H=new $i(4.73,2.1,4);te(H,a,4278840,ne,Ee+4.84,Te,1,1,1,f/4),le(ne,Ee+4,Te,ne,Ee+8.34,Te,.099,M),ke(ne,Ee+8.36,Te,16741450,.19);for(let K of[-1,1]){le(ne-3.51,Ee+1.37,Te+K*3.08,ne+3.51,Ee+1.37,Te+K*3.08,.11,V);for(let Se=-3;Se<=3;Se++)Y(ne+Se*1.14,Ee+.84,Te+K*3.08,.114,1.11,.114,V)}}let he=-Math.atan2(_e,J),ve=Z?2.19:1.63,ye=ne=>Ee+(Z?1.06:.24)-4*ve*ne*(1-ne);if(Z){for(let ne of[-.76,.76])Be(0,Ee+1.06,ne,J,Ee+1.06,_e+ne,ve,.094);it(0,0,0,(ne,Te)=>{let H=.5+.365*Math.sin(Te*.062-1.14);ne.position.set(H*J,ye(H),H*_e),ne.rotation.set(0,he,.018*Math.sin(Te*1.33),"YXZ")},()=>{Y(0,-.07,0,2.28,.36,1.91,R);for(let ne of[-.91,.91])le(ne,-.18,0,0,-1.97,0,.2,M);Y(0,-3.65,0,4.84,3.25,2.85,15265006,8),Y(0,-1.94,0,5.11,.26,3.13,15003374),Y(0,-5.22,0,4.99,.34,2.97,10172453);for(let ne of[-1.44,1.44]){for(let Te=-2;Te<=2;Te++)Y(Te*1.175,-3.6,ne,.093,3.02,.11,M);Y(0,-4.15,ne,4.94,.12,.12,11955512)}ke(-1.78,-4.74,1.52,16763511,.26)})}else{let ne=Math.ceil(ie/(i?.54:.95));for(let Te=0;Te<ne;Te++){let H=(Te+.5)/ne;Y(J*H,ye(H),_e*H,ie/ne*.962,.2,2.29,Te%2?12561035:13874834,4,he)}for(let Te of[-1,1]){let H=-_e/ie*Te,K=J/ie*Te;Be(H,Ee+.14,K,J+H,Ee+.14,_e+K,ve,.19,V),Be(H,Ee+1.56,K,J+H,Ee+1.56,_e+K,ve,.084,V),Be(H,Ee+3.52,K,J+H,Ee+3.52,_e+K,2.82,.11,R);for(let Se=0;Se<=16;Se++){let Re=Se/16;le(J*Re+H,ye(Re),_e*Re+K,J*Re+H,Ee+3.52-11.28*Re*(1-Re),_e*Re+K,.079,V)}}}}let Ve=0;if(e==="foundry"){let Z=r(new Xn(.39,.5,1,i?24:14),.012,.009,.31,.314),ee=new Ut({color:new He(4.9,1.24,.15),fog:!1}),J={value:0};ee.onBeforeCompile=ie=>{ie.uniforms.flowTime=J,ie.vertexShader=`uniform float flowTime;varying vec2 flowUV;
`+ie.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        flowUV=uv;
        transformed.xz*=.92+.08*sin(uv.y*21.+flowTime*13.);
      `),ie.fragmentShader=`varying vec2 flowUV;uniform float flowTime;
`+ie.fragmentShader.replace("#include <opaque_fragment>",`
        float f=.5+.5*sin(38.*flowUV.x+4.*sin(flowUV.y*9.+flowTime*6.)+flowTime);
        outgoingLight*=mix(vec3(.71,.28,.1),vec3(1.26,1.18,.87),f);
        #include <opaque_fragment>
      `)},g.push(ie=>{J.value=ie,ee.color.setRGB(4.9+6*Ve,1.24+1.62*Ve,.15+.34*Ve)}),Ke(0,0,12,1.68,M),te(Z,W,13809828,0,18.4,0,10.2,17.4,10.2);for(let ie of[10,12.9,16.76,21.3,25.47,27.13]){let Ee=10.63-(ie-10)*.124;if(te(d,a,M,0,ie,0,Ee,.43,Ee),ie===16.76||ie===25.47){te(d,a,5457208,0,ie-.32,0,Ee+2,.24,Ee+2);for(let F=0;F<20;F++){let he=F*f*.1,ve=he+f*.1,ye=(Ee+1.95)*.5,ne=ye*Math.cos(he),Te=ye*Math.sin(he);le(ne,ie-.27,Te,ne,ie+.93,Te,.091,b),le(ne,ie+.93,Te,ye*Math.cos(ve),ie+.93,ye*Math.sin(ve),.1,P),F%4===1&&ke(ne,ie-.61,Te,16751943,.28)}}}for(let ie of[-1.21,1.21]){le(0,26,ie,0,29.2,ie,1.56,M,!0),le(0,29,ie,-9.9,24,ie,1.51,5781805,!0),le(-9.9,24.4,ie,-9.9,12.2,ie,1.54,M,!0),le(-10,12.34,ie,-2.4,12.34,ie,1.48,b,!0);for(let Ee=0;Ee<5;Ee++)le(-9.9,13+Ee*2.5,ie,-9.9,13.32+Ee*2.5,ie,1.76,b,!0);le(-10.18,10.42,ie,0,6.11,ie,.52,M)}Y(-6.08,10.67,0,13.22,.76,5.35,12362898,6),Y(-6.93,17.87,2.75,6.72,.81,1.87,9339508,6),le(-10.08,10.97,2.75,-10.08,12.39,2.75,3.73,M,!0),te(d,ee,16759141,-10.08,12.42,2.75,3.26,.19,3.26),te(d,ee,16766845,-10.08,15.08,2.75,.83,5.35,.91);let _e=c.clone();if(_e.opacity=.59,te(h,_e,16733967,-10.08,13.04,3.62,17,12,1),i){let ie=new Yn(16739619,132,12,1.72);ie.position.set(-10.08,13.47,3.75),m.add(ie),g.push(Ee=>{ie.intensity=140+375*Ve+19*Math.sin(Ee*8.21)+13*Math.sin(Ee*16.4)})}}if(e==="tunnel"){let Z=new Ur(3.83,.29,8,i?44:25),ee=new Jt(1.04,2.94,.17).translate(0,2.02,0);for(let J=0;J<ee.attributes.position.count;J++){let _e=ee.attributes.position,ie=_e.getY(J);_e.setXYZ(J,_e.getX(J)*(.38+.27*ie)+.057*ie*ie,ie,_e.getZ(J)+.38*_e.getX(J))}ee.computeVertexNormals();for(let J of[-22,0]){Y(J,16.17,0,9.49,9.36,2.56,12830919,7);for(let _e of[-1,1])te(Z,a,7628114,J,16.17,_e*1.52,1,1,1),Y(J+_e*4.47,18.14,0,.48,13.57,3.22,M),le(J+_e*4.47,18.32,1.31,J+_e*8.1,23.43,1.31,.31,M),ke(J+_e*3.48,20.73,1.62,16757084,.49),it(J,16.17,_e*1.53,(ie,Ee)=>{ie.rotation.z=Ee*(J?1.68:-1.44)},()=>{for(let ie=0;ie<7;ie++){let Ee=2*f*ie/7;te(ee,a,8753818,0,0,0,1,1,1,new L(-Math.sin(Ee),Math.cos(Ee),0))}le(0,0,-.44,0,0,.44,1.39,9917486,!0)})}Y(-11,11.52,1.87,36.21,.41,3.76,12892842,6);for(let J=0;J<=18;J++){let _e=-29+J*2;Y(_e,12.27,3.77,.088,1.21,.088,P),J%4===0&&le(_e,11.45,1.58,_e,24.42,1.58,.21,M),J%3===0&&ke(_e,11.2,3.61,J%2?16757848:9492223,1.16)}for(let J of[12.31,12.88])Y(-11,J,3.77,36.08,.083,.083,P);for(let J of[-1.57,1.57])le(-29,21.44,J,7,21.44,J,.72,b,!0);Be(-19,21,1.88,-3,21,1.88,3.22,.106)}for(let{geo:Z,mat:ee,parent:J,list:_e}of _.values()){let ie=new Tn(Z,ee,_e.length);_e.forEach(([Ee,F],he)=>{ie.setMatrixAt(he,Ee),ie.setColorAt(he,new He(F))}),ie.castShadow=ee!==l&&!ee.transparent,ie.receiveShadow=ie.castShadow,J.add(ie)}_.clear();let ge=-1;return{restart(){ge=-1,Ve=0,m.visible=!0,m.rotation.z=m.position.y=0,m.scale.y=1},event(Z){Ve=Z},breakAt(Z,ee){ge>=0||!v.has(Z)||(ge=ee?0:1,ee||(m.visible=!1))},update(Z,ee){if(m.visible){if(ge<0){for(let J of g)J(Z);return}ge=Math.min(1,ge+ee*1.32),m.rotation.z=.17*ge*ge,m.position.y=-18*ge*ge,m.scale.y=1-.72*ge*ge,ge===1&&(m.visible=!1)}}}}var vg=window.ironPack.image("bastion.webp");var yg=window.ironPack.image("industrial.webp");var Pc=class s extends It{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let n=this,i=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new li,d=new L,h=new L,f=new L,p=new ut,x=new L(0,0,-1),m=new wt,g=new L,_=new L,v=new wt,y=new ut,w=this.camera,T=new an(r,o,{samples:c,type:yi}),E=new Wt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ec.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(R,M,b){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(h,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(h),p.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),_.subVectors(h,x),_.reflect(d).negate(),_.add(h),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(d),w.lookAt(_),w.far=b.far,w.updateMatrixWorld(),w.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let V=w.projectionMatrix;v.x=(Math.sign(m.x)+V.elements[8])/V.elements[0],v.y=(Math.sign(m.y)+V.elements[9])/V.elements[5],v.z=-1,v.w=(1+V.elements[10])/V.elements[14],m.multiplyScalar(2/m.dot(v)),V.elements[2]=m.x,V.elements[6]=m.y,V.elements[10]=m.z+1-a,V.elements[14]=m.w,n.visible=!1;let W=R.getRenderTarget(),Q=R.xr.enabled,me=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(T),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,w),R.xr.enabled=Q,R.shadowMap.autoUpdate=me,R.setRenderTarget(W);let oe=b.viewport;oe!==void 0&&R.state.viewport(oe),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Pc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Mg=window.ironPack.image("district.webp");var bg=window.ironPack.image("outposts.webp");var Sg=window.ironPack.image("facades.webp");var wg=window.ironPack.image("trees.webp");var Tg=window.ironPack.image("quay.webp");var Eg=window.ironPack.image("quay-walls.webp");var Ag=window.ironPack.image("ruins.webp");var Cg=window.ironPack.image("quay-back.webp");var Rg=window.ironPack.image("vault.webp");var Ig=window.ironPack.image("debris.webp");var Pg=window.ironPack.image("smelter.webp");var Dg=window.ironPack.image("dunes.webp");var Lg=window.ironPack.image("snow.webp");var Ug=window.ironPack.image("understory.webp");var Fg=window.ironPack.image("forest.webp");var Ng=window.ironPack.image("asphalt_02.webp");var Bg=window.ironPack.image("coast_sand_03.webp");var Og=window.ironPack.image("forest_ground_04.webp");var zg=window.ironPack.image("snow_01.webp");var Ct=Math.PI,jM={port:[7897736,2639454,16764822,12969983,6645866,.0051],city:[7636370,3294039,16773852,13493501,7829369,.006],dunes:[14925448,4030635,16769461,13495039,15119735,.005],snow:[13163492,5602468,16772566,12771071,14543859,.0059],forest:[7834507,4547706,16767902,13887994,7433811,.0076],foundry:[3622750,1186872,9748479,11389695,5657702,.0064],tunnel:[2504516,1120547,10996207,13232127,6644329,.0074]};function Yr(s,e){let t=document.createElement("canvas");t.width=t.height=s,e(t.getContext("2d"),s);let n=new Zi(t);return n.colorSpace=Vt,n.wrapS=n.wrapT=Nn,n.anisotropy=4,n}function QM(s,e,t,n){let i=s.getImageData(0,0,e,e),r=i.data,o=new Float32Array(e*e),a=new Float64Array(e),l=new Float64Array(e);for(let c=4;c<=e;c*=4){if(c===e){for(let h=0;h<o.length;h++)o[h]+=Math.fround(t()-.5);break}let u=new Float32Array(c*c);for(let h=0;h<u.length;h++)u[h]=t()-.5;let d=-1;for(let h=0;h<e;h++){let f=h*c/e,p=f|0,x=f-p;if(p!==d){d=p;let m=p*c,g=(p+1)%c*c;for(let _=0;_<e;_++){let v=_*c/e,y=v|0,w=v-y,T=(y+1)%c;a[_]=(1-w)*u[m+y]+w*u[m+T],l[_]=(1-w)*u[g+y]+w*u[g+T]}}for(let m=0;m<e;m++)o[h*e+m]+=a[m]*(1-x)+l[m]*x}}for(let c=0;c<o.length;c++){let u=(o[c]+t()-.5)*n;for(let d=0;d<3;d++)r[4*c+d]+=u}s.putImageData(i,0,0)}function kg(s,e){return Yr(s==="road"?1024:512,(t,n)=>{function i(r,o,a,l,c){t.fillStyle=c,t.fillRect(r,o,a,l)}if(i(0,0,n,n,"#cccccc"),s==="road"){i(0,0,n,n,"#aaaeb0");for(let r=0;r<3;r++){let o=(r+.5)*n/3;for(let a of[-94,-42,42,94])for(let l=0;l<19;l++)i(o+a+e()*22-11,0,2+e()*4,n,"#0c17200b");for(let a=0;a<n;a+=8)e()>.15&&i(o-3,a,6,8,"#d6c498a0"),e()>.25&&i(o+5,a,3,8,"#f6da92b0"),a%128<78&&i(o+138,a,5,8,"#e2e2dacc")}for(let r=0;r<55;r++){let o=e()*n,a=e()*n,l=e()*Ct*2;t.beginPath(),t.moveTo(o,a);for(let c=0;c<22;c++)l+=(e()-.5)*1.65,o+=Math.cos(l)*e()*15,a+=Math.sin(l)*e()*15,t.lineTo(o,a);t.strokeStyle="#25303966",t.lineWidth=e()*2+.3,t.stroke()}for(let r=0;r<4800;r++)i(e()*n,e()*n,e()*5,e()*4,"#36404735");for(let r=0;r<82;r++){let o=e()*n,a=e()*n;t.save(),t.translate(o,a),t.scale(.5+e(),.32+e()*.35);let l=t.createRadialGradient(0,0,1,0,0,35+e()*64);l.addColorStop(0,"#191b21a8"),l.addColorStop(.62,"#2223275a"),l.addColorStop(1,"#22232700"),i(-100,-100,200,200,l),t.restore()}for(let r=0;r<3;r++)for(let o=0;o<n;o+=3){let a=(r+.5)*n/3;e()>.4&&i(a-5+e()*11,o,e()*6,e()*11,"#655b4dba"),o%256<18&&i(a+14,o,107,3,e()<.7?"#d4c9a695":"#a79d8380")}}QM(t,n,e,s==="earth"?44:30)})}function Vg({scene:s,renderer:e,onProgress:t,theme:n,grid:i,wallHeights:r,cell:o,base:a,seed:l,quality:c,halfFloat:u=!1}){let h=c==="ultra",f=h||c==="high",p=n==="snow",x=n==="dunes",m=n==="forest",g=n==="tunnel",_=n==="city",v=n==="port",y=n==="foundry",w=v||_||y||g,T=i.length*o,E=T/2,R=qr(l),M=R===5,[b,P,V,W,Q,me]=M?mg[n]:jM[n],oe={value:0},Ae=g?Array.from({length:3},(C,z)=>new Ut({color:M&&z!==1?16725024:16777215,toneMapped:!1})):[],te=l|0;function Y(){return te=Math.imul(te,1664525)+1013904223|0,(te>>>0)/4294967296}let le=new tn;s.add(le),s.background=new He(b),s.fog=new Er(b,me*[1,.84,1.17,1.09,1][R-1]);let Be=new Qi(V,g?1.34:y?1.63:_?1.94:2.65);Be.position.set(_?42:-75,g||_?110:55,y?62:-85);let ke=new L(-.188/.42,.34/1.26,-1).normalize();if(_&&ke.set(.19/.42,.37/1.26,-1).normalize(),v||_?Be.position.copy(ke).setLength(152):ke.copy(Be.position).normalize(),M&&(v||_)&&(ke.set(-.56,.35,-1).normalize(),Be.position.copy(ke).setLength(152)),M&&(x||m)){let C=((x?.5:.38)-(x?.07:.105))/1.28,z=-.24/.292;ke.set(Math.sin(z)*Math.sqrt(1-C**2),C,-Math.cos(z)*Math.sqrt(1-C**2)),Be.position.copy(ke).setLength(152)}Be.intensity*=M?m?1.15:y?1.21:g?.91:.72:[1,1.12,.79,.95][R-1],(R===2||R===4)&&Be.color.lerp(new He(R===2?16760714:10930943),.26),Be.castShadow=!0;let it=h?Math.min(4096,e.capabilities.maxTextureSize):f?2048:1024;Be.shadow.mapSize.set(it,it),Object.assign(Be.shadow.camera,{left:-T*.69,right:T*.69,top:T*.69,bottom:-T*.69,near:.5,far:320}),Be.shadow.camera.updateProjectionMatrix(),Be.shadow.normalBias=.085,Be.shadow.bias=-22e-5,e.shadowMap.enabled=Be.castShadow,e.shadowMap.type=er;let Ke=new ws(W,M?5591906:g?9996153:8550514,g?1.36:y?1.24:_?2.02:1.85);M&&(Ke.intensity*=m||x?.93:.79),le.add(Be,Be.target,Ke);let Ve=new Qs,ge,Z=new Promise((C,z)=>{ge=z,t&&(Ve.onProgress=(U,D,B)=>t(D/B)),Ve.onLoad=C,Ve.onError=()=>z(new Error("战区贴图解码失败"))}),ee=new Li(Ve),J=null;function _e(C,z){return ee.load(C,z)}let ie=kg("earth",Y),F=M&&{port:xg,city:ug,dunes:fg,snow:dg,forest:pg}[n]||{foundry:Pg,city:Ag,dunes:Dg,snow:Lg,forest:Fg}[n]||Tg;function he(C){if(!u||!le.parent)return;let z=document.createElement("canvas");z.width=256,z.height=128;let U=z.getContext("2d");if(U.fillStyle=M?"#233543":g?"#334154":"#7890a3",U.fillRect(0,0,256,64),C)for(let B=0;B<2;B++)U.save(),U.translate(B*256,0),U.scale(B?-1:1,1),U.drawImage(C,0,0,C.width,C.height*(M?p?.98:v?.89:m?.895:.93:v?.82:.9),0,18,128,46),U.restore();else for(let B=0;B<256;B+=32)U.fillStyle=M?"#cd3426":B%64?"#ffb463":"#84d4ff",U.fillRect(B,38,17,5);U.fillStyle=M?p?"#638897":x?"#b48256":m?"#675736":"#1a222e":g?"#302822":x?"#be995e":p?"#a8bfca":"#434141",U.fillRect(0,64,256,64);let D=new Zi(z);D.mapping=tr,D.colorSpace=Vt,s.environment=D,s.environmentIntensity=g?.31:y?.6:M?.53:.46}g&&he();let ve=g?ie:_e(F,C=>he(C.image));ve.colorSpace=Vt;let ye=v||_||y,ne=ye?_e(Cg):ie;ne.colorSpace=Vt;let Te=new It(new Ss(800,48,24),new Wt({uniforms:{eventPower:oe,stormDir:{value:new L(-43,46,-112)},sideCloud:{value:ne},sunDir:{value:ke},coldSky:{value:!1},cloud:{value:ve},noise:{value:ie},horizon:{value:new He(b)},topColor:{value:new He(P)}},side:vn,depthWrite:!1,vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,fragmentShader:`varying vec3 ray;
      uniform sampler2D cloud,noise,sideCloud;
      uniform bool coldSky;
      uniform float eventPower;uniform vec3 stormDir;
      uniform vec3 horizon,topColor,sunDir;
      void main(){
        vec3 d=normalize(ray);
        float h=max(d.y,0.);
        vec3 col=mix(horizon,topColor,smoothstep(0.,.68,h));
        ${ye?`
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
        col=mix(col,skyLight*skyLight*${M&&_?"1.52":M&&v?"1.39":"1.21"},smoothstep(-.055,.017,d.y));`:ve!==ie?`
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
      }`}));Te.onBeforeRender=(C,z,U)=>{Te.material.uniforms.coldSky.value=!!U.userData.thermal},(_||y)&&Te.material.uniforms.stormDir.value.set(_?34:-41,_?19:26,-102),Te.frustumCulled=!1,Te.renderOrder=-10,le.add(Te);let H=w?kg("road",Y):ie,K=Qe(x?Bg:m?Og:p?zg:Ng);K.wrapS=K.wrapT=Nn,K.anisotropy=h?Math.min(16,e.capabilities.getMaxAnisotropy()):f?8:4;let Se=f?_e(x?lg:m?cg:p?hg:ag):null;Se&&(Se.colorSpace=Mi,Se.wrapS=Se.wrapT=Nn,Se.anisotropy=K.anisotropy);let Re=x?".224,.197,.143":m?".153,.109,.064":p?".490,.475,.469":".112,.110,.098",A=new Lt({map:H,color:Q,roughness:w?.45:.93,normalMap:Se,bumpMap:f?null:H,bumpScale:w?.055:.12}),S=new qt(T+100,T+100),q=w&&f?new Pc(S,{textureWidth:h?1024:512,textureHeight:h?576:288,multisample:0,clipBias:1e-4}):null;q&&!u&&(q.getRenderTarget().texture.type=ni);let k=q||new It(S,A),N=q?.material,X={value:1},O={value:0};if(q){let C=q.onBeforeRender;q.material=A,q.onBeforeRender=function(z,U,D){if(X.value=D.userData.thermal?0:1,!X.value)return;let B=D.visible;D.visible=!1;try{C.call(this,z,U,D)}finally{D.visible=B}}}k.name="terrain-surface",k.rotation.x=-Ct/2,k.receiveShadow=!0,k.renderOrder=-5,le.add(k),A.onBeforeCompile=C=>{C.uniforms.weatherPulse=oe,C.uniforms.rainTime=O,C.uniforms.reflectionWeight=X,C.uniforms.detailMap={value:ie},C.uniforms.grainMap={value:K},q&&Object.assign(C.uniforms,N.uniforms),C.vertexShader=`varying vec3 street;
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
      vec3 relief=mix(nearGrain,farGrain,farWeight)/vec3(${Re});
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
      #include <opaque_fragment>`),f&&(C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",xt.normal_fragment_begin.replace("vNormalMapUv","nearUV")))},A.customProgramCacheKey=()=>n+c,H!==ie?H.repeat.setScalar((T+100)/(o*3)):ie.repeat.setScalar((T+100)/(o*3));let G=new Lt({roughness:.76}),de=v||g?G.clone():null;de&&(de.onBeforeCompile=C=>{C.uniforms.corrosion={value:ie},C.vertexShader=`varying vec3 dockPos;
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
      `)});let xe=new Ut({toneMapped:!1}),Me=new Jt,Ne=new Xn(.5,.5,1,10);function Qe(C){let z=_e(C);return z.colorSpace=Vt,z.anisotropy=h?Math.min(8,e.capabilities.getMaxAnisotropy()):4,z}function je(C,z,U,D,B){let se=C.attributes.uv;for(let re=0;re<se.count;re++)se.setXY(re,z+D*se.getX(re),U+B*se.getY(re));return C}let qe=g?Qe(Rg):null,lt=g?new Lt({map:qe,bumpMap:qe,bumpScale:.095,roughness:.71}):null,$=Qe(v||y?Eg:Sg),Fe={city:0,dunes:1,forest:2,snow:3}[n],We=Fe===void 0?$:Qe(bg),$e=new Lt({map:We,bumpMap:We,bumpScale:.08,roughness:.83}),ze=new Lt({map:$,bumpMap:$,bumpScale:.039,roughness:.41,metalness:.21});for(let C of[$e,ze])C.onBeforeCompile=z=>{z.uniforms.dirt={value:ie},z.vertexShader=`varying vec3 wallPos;
`+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      wallPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    `),z.fragmentShader=`varying vec3 wallPos; uniform sampler2D dirt;
`+z.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float stain=texture2D(dirt,vec2((wallPos.x+.77*wallPos.z)*.125,wallPos.y*.027)).r;
      float foot=smoothstep(.03,1.7,wallPos.y+stain*.68-.22);
      diffuseColor.rgb*=mix(vec3(.28,.24,.19),vec3(.91,.96,1.),foot)*(.74+.47*stain);
    `)};let Ce=Me.clone(),rt=Ce.attributes.position;for(let C=0;C<rt.count;C++)rt.getY(C)>0&&rt.setY(C,.08-.84*rt.getZ(C));Ce.computeVertexNormals();let Ze=[0,1,2,3].map(C=>je(Me.clone(),C%2*.5+.006,C<2?.506:.006,.488,.488)),pt=Fe===void 0||_?null:[0,.54].map(C=>je(Me.clone(),Fe%2*.5+.006+C*.488,Fe<2?.506:.006,.46*.488,.488)),_t=_?Qe(Mg):null,Zt=_?new Lt({map:_t,bumpMap:_t,bumpScale:.068,roughness:.85}):null;_&&(Zt.onBeforeCompile=$e.onBeforeCompile);let yn=_?[[0,6],[2,1],[6,2],[4,6],[6,0],[8,6],[1,5],[5,6],[1,3],[3,6],[4,5],[5,1],[6,7],[7,3],[8,1],[3,5],[1,6],[7,5]].map(([C,z])=>{let U=Me.clone(),D=U.attributes.uv;for(let B=0;B<D.count;B++){let se=B<8?z:C;D.setXY(B,(se%3+.014+D.getX(B)*.972)/3,(2-Math.floor(se/3)+.014+D.getY(B)*.972)/3)}return U}):null,pi=new Ut({map:Qe(wg),alphaTest:.54,side:Cn});function gn(C){C.uniforms.wind=O,C.vertexShader=`uniform float wind;
`+C.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 anchor=instanceMatrix[3].xyz;
      float phase=dot(anchor.xz,vec2(.47,.21))+wind*1.57;
      float tip=position.y+.5;
      transformed.x+=tip*tip*(.022*sin(phase)+.012*sin(phase*2.17+position.x*2.));
    `)}(m||p||x)&&(pi.onBeforeCompile=C=>{gn(C),C.vertexShader=`varying float crownHeight;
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
    `)});let Zn=[[0,423],[430,852],[869,1256],[1265,1774]].map(([C,z])=>je(new qt(1,1,1,f?4:2),C/1774,0,(z-C)/1774,1)),Rn=new qt().rotateX(-Ct/2),Qt=new qt,ss=Yr(128,(C,z)=>{let U=C.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"white"),U.addColorStop(.28,"#ffffff96"),U.addColorStop(1,"#ffffff00"),C.fillStyle=U,C.fillRect(0,0,z,z)}),mi=new Ut({map:ss,transparent:!0,opacity:.74,depthWrite:!1,color:987153}),Rs=Yr(128,(C,z)=>{let U=C.createRadialGradient(64,64,0,64,64,64);for(let[D,B]of[[0,1],[.1,.64],[.25,.21],[.5,.053],[.76,.012],[1,0]])U.addColorStop(D,`rgba(255,255,255,${B})`);C.fillStyle=U,C.fillRect(0,0,z,z)}),In=new Ut({map:Rs,transparent:!0,opacity:g?.085:.105,depthWrite:!1,side:Cn,blending:fi,fog:!1}),rs=new Lr(.5,2),ir=rs.attributes.position;for(let C=0;C<ir.count;C++){let z=ir.getX(C),U=ir.getY(C),D=ir.getZ(C),B=.96+.12*Math.sin(11*z+8*D)*Math.cos(U*15)+.08*Math.sin(z*18+D*4+U*7);ir.setXYZ(C,z*B,(U+.1*Math.sin(z*6+D*2))*B,D*B)}rs.computeVertexNormals();let bi=new qt(1,1,f?12:8,f?8:5).rotateX(-Ct/2),Zr=bi.attributes.position;for(let C=0;C<Zr.count;C++){let z=2*Zr.getX(C),U=2*Zr.getZ(C),D=(1-z*z)*(1-U*U)*(.5+.19*z+.055*Math.sin(5*U+3*z));Zr.setY(C,D-.025)}bi.computeVertexNormals();let ki=x||p?A:null,os=new Cr(.5,0),ju=new Xn(.5,.5,1,4,1,!0),I=new Lt({map:ie,bumpMap:ie,bumpScale:.27,roughness:1}),ae=new Map,we=new Map,ue=new Tt,ce=new L(0,1,0),Ge=null,st=!1;function Ie(C,z,U,D,B,se,re,pe,De,be=0){z===In&&C===Qt&&(re*=.74,pe*=.58),C===bi&&B<.1&&(U=16777215),C===rs&&re<1&&(C=os),C===Ne&&re<.16&&(C=ju),st&&de&&z===G&&(z=de);let Le=C.id+"_"+z.id+"_"+st;ae.has(Le)||ae.set(Le,{geo:C,mat:z,distant:st,entries:[]});let fe=ae.get(Le);ue.position.set(D,B,se),ue.scale.set(re,pe,De),typeof be=="number"?ue.rotation.set(0,be,0):ue.quaternion.setFromUnitVectors(ce,be),ue.updateMatrix(),Ge&&Ge.push([fe,fe.entries.length]),fe.entries.push([ue.matrix.clone(),U])}let Pe=(C,z,U,D,B,se,re,pe=G,De=0)=>Ie(pe===ze?Ze[3]:Me,pe,re,C,z,U,D,B,se,De);function nt(C,z,U,D,B,se,re,pe,De=G,be=Ne){let Le=new L(D-C,B-z,se-U),fe=Le.length();Ie(be,De,pe,(D+C)/2,(B+z)/2,(se+U)/2,re,fe,re,Le.normalize())}let Je=3687242,ht=8947586,Mt=16760153;function Ft(C,z,U){Ie(Rn,mi,16777215,C,.019,z,U*2.5,U*1.5,1);for(let D=0;D<(f?12:6);D++){let B=Y()*Ct*2,se=Y()*U*.67,re=(.08+Y()*.31)*(1-se/U);Pe(C+se*Math.cos(B),re*.16,z+se*Math.sin(B),re,re*.44,re*.66,x?10910799:p?9016474:Y()<.5?6246469:4801600,G,B)}}let kt=l^757281;function j(){return kt=Math.imul(kt,1664525)+1013904223>>>0,kt/4294967296}let Et=m||p||x?new Ys({side:Cn,alphaTest:.39,map:Qe(Ug)}):null;Et&&(Et.onBeforeCompile=C=>{gn(C),m&&(C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
      // Soft transmitted skylight lifts the backs of the dark fern leaves without whitening stems.
      float tipLight=smoothstep(.515,.96,vMapUv.y);
      vec3 transmitted=sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(.23,.31,.15);
      outgoingLight+=transmitted*(.35+.78*tipLight);
      #include <opaque_fragment>
    `))});let ft=Et?[0,1,2,3].map(C=>je(new qt(1,1,2,f?3:1),.006+C%2*.5,C<2?.514:.016,.488,.473)):null;function zt(C,z,U,D){let B=j()*Ct,se=U*(1.41+j()*.71),re=D===3?13096928:m?j()<.54?13883052:15789256:j()<.54?10855298:14012328;Ie(Rn,mi,16777215,C,.026,z,se*1.27,se*.81,1,B),Ie(ft[D],Et,re,C,.438*U,z,se,U,1,B),(f||U>.49)&&Ie(ft[D],Et,re,C,.418*U,z,se*.86,U*.95,1,B+1.38)}function Rt(C,z,U,D){let B=D?4.6:1.3+j()*5.4,se=m?Math.ceil((f?3:1.5)+j()*(f?9:4)):f?3:2,re=m?j()<.7?0:1:p?3:2,pe=(D?.36:.2)+j()*(D?.58:.41);Ie(Rn,mi,16777215,C,.021,z,B*1.46,D?2.3:1.67,1,U);for(let De=0;De<se;De++){let be=(j()-.5)*B,Le=(j()-.5)*(D?1.14:2.52),fe=C+Math.cos(U)*be+Math.sin(U)*Le,Ue=z-Math.sin(U)*be+Math.cos(U)*Le;if(m)zt(fe,Ue,pe*(.47+j()*.76),j()<.21?1-re:re);else{let et=1.7+j()*2.9;Ie(bi,ki,16777215,fe,-.014,Ue,et,(D?.58:.31)+j()*.39,1+j()*1.27,U),j()<(p?.43:.65)&&zt(fe+.42,Ue-.57,.4+j()*.48,re)}}if(j()<.49)for(let De=0;De<3;De++){let be=.23+j()*.47;Ie(rs,I,p?9674669:x?11043164:8354152,C+j()-.5,.016,z+j()-.5,be,be*.65,be*.8,De)}}function Pn(C,z,U){let D=x?3:p?j()<.49?0:2:Y()<(m?.25:.55)?1:0;(m||p)&&!st&&(U*=1.41);let B=U*(x?.69:m?.65:.52),se=Y()*Ct,re=p?D===0?5665911:j()<.46?10399674:7769498:Y()<.5?11978437:15592929;Ie(Ne,G,5458233,C,U*.24,z,U*.033,U*.48,U*.033);let pe=st||!f?2:3;for(let De=0;De<pe;De++)Ie(Zn[D],pi,re,C,U*.494,z,B,U,1,se+Ct*De/pe);if(!st)if(Ie(Rn,mi,16777215,C,.021,z,B*1.4,B*1.4,1),Et){(p||x)&&Ie(bi,ki,16777215,C,-.02,z,3.4,.69,2.7,se);for(let De=0;De<(f?6:3);De++){let be=.64+j()*1.73,Le=j()*2*Ct;zt(C+be*Math.cos(Le),z+be*Math.sin(Le),.3+j()*.65,p?3:x?2:j()<.7?0:1)}}else for(let De=0;De<4;De++){let be=(Y()-.5)*4,Le=(Y()-.5)*4;Ie(Zn[D],pi,re,C+be,.08,z+Le,1,.68,1,Y()*Ct)}}let as=_?new Lt({roughness:.18,metalness:.55}):null,Mn=m?new Ys({alphaTest:.36,map:Yr(256,C=>{for(let z=0;z<128;z++){let U=j()*2*Ct,D=j()*107;C.save(),C.translate(128+D*Math.cos(U),128+D*Math.sin(U)),C.rotate(U+j()*4),C.fillStyle=["#655332","#b69045","#846634","#604927","#868044"][Math.floor(j()*5)],C.beginPath(),C.moveTo(-7,0),C.lineTo(0,3+j()*3),C.lineTo(8,0),C.lineTo(-1,-4),C.fill(),C.restore()}})}):null,ls=ye?new Lt({map:Qe(Ig),alphaTest:.56,side:Cn,roughness:.95}):null,Ht=je(new qt,0,.18,1,.65),zn=new Lt({color:3167843,roughness:.19,bumpMap:ie,bumpScale:.17});function $n(C,z,U,D,B){let se=p?14477554:m?4676169:x?11175515:4935762;if(B===0){let re=p?1.79:1.17;Ie(Ce,G,se,C,U+re*.5,z,4.49,re,4.54,D>0?0:Ct);for(let pe of[-1,1])nt(C+pe*2.19,U+.16*re,z+D*2.4,C+pe*2.19,U+re,z-D*2.25,.13,Je,G,Me);if(Pe(C,U+re,z-D*2.22,4.51,.16,.24,se),f)for(let pe=-2;pe<=2;pe++)nt(C+pe*.69,U+.16*re,z+D*2.4,C+pe*.69,U+re,z-D*2.25,.053,se)}else if(B===1){for(let re=0;re<6;re++){let pe=.08+j()*.61;Pe(C-1.85+re*.74,U+pe*.5,z+D*2.02,.72,pe,.29,re%2?6510157:8679259),j()<.5&&nt(C-1.81+re*.74,U+pe,z+D*2,C-1.57+re*.74,U+pe+.61*j(),z+D*2.12,.041,6635565)}if(f)for(let re=0;re<4;re++)Pe(C+j()*3-1.5,U+.14,z+D*(1+j()),.42,.14,.61,ht,G,j()*Ct)}else if(B===2){let re=.7+j()*.67;Pe(C,U+re*.5,z,2.8,re,1.85,5724243),Pe(C,U+re,z,3.06,.17,2.06,se);for(let pe=-2;pe<=2;pe++)Pe(C+pe*.51,U+re*.51,z+D*.94,.45,re*.58,.075,Je)}}function bn(C,z,U,D,B,se){let re=z-D*1.97,pe=C-U*1.98,De=j()<.5?9208438:6708563;for(let be=0;be<5;be++){let Le=(be-2)*.83,fe=se*(.32+.64*j())*(1-.14*be);Ie(Ze[2],ze,De,C+U*Le,B+fe*.5,re,.839,fe,.29),Pe(pe,B+fe*.31,z+D*Le,.34,fe*.62,.83,De)}for(let[be,Le,fe]of[[pe,re,se],[C+U*1.87,re,se],[pe,z+D*1.91,se*(.3+.48*j())]]){Pe(be,B+fe*.5,Le,.4,fe,.42,6577750);for(let Ue of[-1,1])nt(be+Ue*.1,B+fe,Le,be+Ue*.18,B+fe+.28+.49*j(),Le+D*.24,.046,5387560)}Pe(C,B+se,re,4.35,.34,.43,De),nt(pe,B+se-.28,re,pe+.2*U,B+se*.61,re+D*2.11,.25,Je,G,Me);for(let be=0;be<6;be++){let Le=be/6,fe=(be+1)/6;nt(C+(Le-.5)*3.8,B+se-.19-5*Le*(1-Le),re+D*.21,C+(fe-.5)*3.8,B+se-.19-5*fe*(1-fe),re+D*.21,.051,2235416)}for(let be=0;be<(f?12:6);be++){let Le=.32+j()*.84;Ie(os,I,De,C+j()*3.17-1.58,B+.13,z+j()*3.16-1.58,Le,Le*.7,Le*.86,j()*Ct)}}function Dn(C,z,U,D,B,se,re){function pe(fe,Ue,et,tt,vt,Nt,Kn,ln=G){Pe(C+D*fe+U*et,Ue,z+U*fe+D*et,U?Nt:tt,vt,U?tt:Nt,Kn,ln)}function De(fe,Ue,et,tt,vt,Nt,Kn,ln,da=Ne){nt(C+D*fe+U*et,Ue,z+U*fe+D*et,C+D*tt+U*Nt,vt,z+U*tt+D*Nt,Kn,ln,G,da)}let be=se===1?.89:.28+j()*.29,Le=x?11900517:m?3491126:p?12767710:Je;if(pe(0,B-.03,be*.45,4.5,.15,be+.16,Le),pe(0,B-.13,be,4.48,.14,.09,2633265),pe(-2.13,B*.5,.04,.145,B,.19,Le),f||se===1)for(let fe of[-1,1])De(fe*1.79,B-.74,.02,fe*1.79,B-.12,be*.95,.083,Je,Me);if(m||p){let fe=p?6896428:4667178;pe(0,B-.28,.09,4.52,.24,.24,fe);for(let Ue of[-1.91,1.91])pe(Ue,B*.5,.098,.19,B,.21,fe),De(Ue,B-1.36,.14,Ue*.51,B-.31,.14,.17,fe,Me);if(p){if(pe(0,B+.067,be*.53,4.49,.16,be+.18,15069691),f)for(let Ue=0;Ue<8;Ue++){let et=j()*4.2-2.1;De(et,B,be+.08,et,B-.13-j()*.33,be+.08,.036,13294562)}}else if(j()<.45)for(let Ue=0;Ue<4;Ue++)De(-1.96,.13+Ue*.22,.27,-.25,.13+Ue*.22,.27,.21,Ue%2?7491896:5652269);return}if(x){pe(0,B+.14,-.13,4.49,.39,.37,13871729);let fe=j()<.45;for(let Ue=-2;Ue<=2;Ue++)pe(Ue*.86,B-.61,.18,.117,.15,fe?1.28:.59,5257255);fe&&pe(0,B-.5,.41,3.79,.09,.92,j()<.5?4484727:13084020);return}if(_){let fe=2.31+j()*1.59;if(pe(0,.105,.21,fe,.21,.47,7893611),j()<.52){let Ue=j()*2.6-1.3;for(let et=0;et<(f?10:5);et++){let tt=Ue+j()*2.2-1.1,vt=.52+j()*1.52,Nt=.079+j()*.21;Ie(os,as,et%2?7440263:9942971,C+D*tt+U*vt,.034,z+U*tt+D*vt,Nt,.046,Nt*.51,j()*Ct)}for(let et=0;et<4;et++)pe(Ue+j()-.5,.086,.34+j()*.84,.36,.17,.21,et%2?9524279:6701362)}if(j()<.48){let Ue=j()*3-1.5;for(let et=0;et<(f?9:5);et++){let tt=.25+j()*.59;Ie(os,I,et%2?9402469:7102804,C+D*(Ue+j()-.5)+U*(.3+j()*.52),.11+j()*.17,z+U*(Ue+j()-.5)+D*(.3+j()*.52),tt,tt*.78,tt*.7,j()*Ct)}De(Ue-.37,.16,.48,Ue+.48,.42,.96,.096,5258289,Me)}for(let Ue=re;Ue<B-.1;Ue+=re){if(j()<.48)continue;let et=.71+j()*1.18;pe((et-1.94)/2,Ue,.29,et+1.94,.22,.8,8748656);for(let tt of[-1.78,et-.13])De(tt,Ue,.64,tt,Ue+.79,.64,.068,Je);De(-1.78,Ue+.79,.64,et-.13,Ue+.79,.64,.061,Je),De(et-.13,Ue+.79,.64,et+.28,Ue+.43,.69,.056,Je);for(let tt=0;tt<3;tt++)De(et,Ue,.19+tt*.19,et+j()*.51,Ue-j()*.28,.23+tt*.19,.046,6898989)}}if(j()<.47){De(1.86,.23,.14,1.86,B-.42,.14,.128,6575432),De(1.86,B-.42,.14,1.86,B-.12,be,.128,6575432);for(let Ue=.46;Ue<B;Ue+=1.84)pe(1.86,Ue,.14,.21,.069,.21,Je);De(1.86,.23,.14,1.86,.13,.38,.128,6575432)}if(f&&j()<.31){let fe=.22+j()*.67;for(let Ue=0;Ue<6;Ue++){let et=Ue/6,tt=(Ue+1)/6;De((et-.5)*4.18,B-.22-4*fe*et*(1-et),.17,(tt-.5)*4.18,B-.22-4*fe*tt*(1-tt),.17,.039,2301725)}}if((v||y)&&se===0){if(pe(0,B*.24,.09,4.4,.12,.22,7299411),f)for(let fe of[-1.25,-.08,1.12])pe(fe,B*.55,.036,.045,B*.6,.08,Je);if(j()<.32){let fe=j()*2.6-1.3;pe(fe,B*.65,.04,.35,.27,.033,16759153,xe),Ie(Qt,In,Mt,C+D*fe+.1*U,B*.65,z+U*fe+.1*D,3.4,2,1,U?Ct/2:0)}}if(se===1){for(let fe of[-1,1])pe(fe*1.96,.39,.45,.18,.78,.18,11237165);pe(0,.086,.24,3.88,.17,.52,5721666)}else if(j()<.23){let fe=B-.55;pe(-1.42,fe,.14,.82,.28,.27,Je),pe(-1.42,fe-.06,.29,.62,.12,.05,y?16740374:16766081,xe),Ie(Qt,In,Mt,C-1.42*D+.34*U,fe,z-1.42*U+.34*D,3,1.9,1,U?Ct/2:0)}if(ls&&se!==1&&j()<.52){let fe=1.71+j()*2.36;Ie(Ht,ls,14801615,C+U*.26,fe*.086,z+D*.26,fe,fe*.222,1,U?Ct/2:0);for(let Ue=0;Ue<5;Ue++){let et=(j()-.5)*fe;Ie(os,I,8745574,C+et*D+U*.53,.08,z+et*U+D*.53,.49,.37,.56,j()*Ct)}}if(w&&j()<.45){let fe=f?6:3;for(let Ue=0;Ue<fe;Ue++){let et=j()*1.8-1.72,tt=.21+j()*.48;Ie(rs,I,j()<.5?8938836:7498082,C+et*D+U*.37,.04,z+et*U+D*.37,tt,tt*.57,tt*.76,j()*Ct)}}}function ha(C,z,U,D){let B=o/2,re=x?16768941:m?13488303:p?14741247:[16774381,13221041,16307381,14014166][Math.floor(Y()*4)],pe=x||p||m||Y()<(g?.72:v?.51:.22)?2:0,De=_?1+Math.floor(Y()*3):y&&Y()<.36?2:1,be=4.8+Y()*(w?1.45:.78),Le=g?3:_?1:p||m?j()<.78?0:3:x?j()<.65?1:3:Math.floor(j()*4);for(let fe=0;fe<4;fe++){Ge=[],we.set((C*i.length+z)*4+fe,Ge);let Ue=fe%2?1:-1,et=fe<2?-1:1,tt=U+Ue*B/2,vt=D+et*B/2,Nt=_&&De>1&&j()<.36,Kn=De>1&&(Y()<.21||Nt)?De-1:De,ln=be*Kn;r&&(r[(C*i.length+z)*4+fe]=ln);let da=pt||_?2:Y()<.29?1:pe;for(let bt=0;bt<Kn;bt++){let cn=(bt+.5)*be;if(_){let sn=bt===0&&j()<.052,Sn=bt===0?Math.floor(j()*8):8+Math.floor(j()*10);Ie(sn?Ze[0]:yn[Sn],sn?$e:Zt,re,tt,cn,vt,B-.013,be,B-.013)}else{let sn=pt?j()<.53?pt[j()<.5?0:1]:Ze[Fe]:Ze[bt===0?da:pe];Ie(sn,$e,re,tt,cn,vt,B-.013,be,B-.013)}Pe(tt,cn+be*.5,vt,B+.045,.16,B+.045,p?14542055:4802115)}if(Pe(tt,.09,vt,B,.18,B,5525062),Nt?bn(tt,vt,Ue,et,ln,be):$n(tt,vt,ln,et,Le),p&&Le!==0&&Ie(bi,ki,15398143,tt,ln+.04,vt,4.4,.61+j()*.47,4.18),Y()<.32&&Le===1)for(let bt=-1;bt<2;bt++)nt(tt+bt*.31,ln,vt,tt+bt*.31+.18,ln+.29+Y()*.83,vt+.18,.051,Je);if(x&&Y()<.56)for(let bt=-1;bt<2;bt++)Pe(tt+bt*1.28,ln-.25,vt,.22,.3,B+.87,6374446);g&&Y()<.48&&Pe(tt,(ln+24)*.5,vt,.39,24-ln,.39,Je);for(let bt=0;bt<2;bt++){let cn=bt?Ue:0,sn=bt?0:et;if(i[C+sn]?.[z+cn]==="B")continue;let Sn=tt+cn*(B*.5+.022),kn=vt+sn*(B*.5+.022);if(Dn(Sn,kn,cn,sn,ln,da,be),Ie(Rn,mi,16777215,Sn,.026,kn,bt?4.7:8,bt?8:4.7,1),Ie(Rn,mi,16777215,Sn,.034,kn,bt?1.21:7.4,bt?7.4:1.21,1),Et&&i[C+sn]?.[z+cn]!=="W"&&Rt(Sn+cn*.46,kn+sn*.46,bt?Ct/2:0,!0),Y()<.38&&Ft(Sn+cn*.55+sn,kn+sn*.55+cn,1.3+Y()*1.4),y&&Y()<.36){let Is=1.38+j()*.72;Pe(Sn,Is,kn,bt?.52:2.57,1.52,bt?2.57:.52,3352608);for(let Hi=-3;Hi<=3;Hi++){let Ps=Hi*.303;Pe(Sn+cn*.27+sn*Ps,Is,kn+sn*.27+cn*Ps,bt?.048:.224,1.08,bt?.224:.048,Math.abs(Hi)===3?11350542:j()<.54?16738328:16757821,xe)}for(let Hi of[-1,1])Pe(Sn+cn*.315,Is+Hi*.23,kn+sn*.315,bt?.13:2.43,.087,bt?2.43:.13,3679774);Ie(Qt,In,16735501,Sn+cn*.4,Is,kn+sn*.4,8.9,6.8,1,bt?Ct/2:0),Ie(Rn,In,16737808,Sn+cn*.89,.039,kn+sn*.89,8,8,1)}let E1=Y();if(da===1)Pe(Sn,be*.94,kn,bt?.18:.43,.11,bt?.43:.18,Mt,xe),Ie(Qt,In,Mt,Sn+cn*.13,be*.94,kn+sn*.13,2.9,1.7,1,bt?Ct/2:0);else if(E1<(_?.045:.27)&&w){let Is=Sn+sn*1.65,Hi=kn+cn*1.65;nt(Is,.17,Hi,Is,ln,Hi,.155,5657164);for(let Ps of[.65,2.63,4.72])Ie(Ne,G,9275264,Is,Ps,Hi,.23,.096,.23);Pe(Sn,1.6,kn,bt?.25:.81,1.04,bt?.81:.25,7634814);for(let Ps=0;Ps<4;Ps++)Pe(Sn+cn*.129,1.72+Ps*.064,kn+sn*.129,bt?.028:.51,.031,bt?.51:.028,Je)}}if(Y()<.28&&Le>2&&w){Pe(tt,ln+.3,vt,1.7,.5,1.24,8226180);for(let bt=-2;bt<3;bt++)Pe(tt+bt*.28,ln+.56,vt,.17,.04,1,Je)}Ge=null}}let Vi=i.some(C=>C.includes("S"))?Qe(vg):null,Qu=new Lt({map:Vi,bumpMap:Vi,bumpScale:.103,roughness:m||x?.92:.64,metalness:m||x?.035:.16});Qu.onBeforeCompile=$e.onBeforeCompile;let Tp=Me.clone(),Dc=Tp.attributes.uv,m1={city:0,dunes:1,snow:2,forest:3,foundry:4,port:5,tunnel:6}[n];for(let C=0;C<Dc.count;C++){let z=C<8&&_?8:C<8&&v?7:m1;Dc.setXY(C,(z%3+.009+.982*Dc.getX(C))/3,(2-Math.floor(z/3)+.009+.982*Dc.getY(C))/3)}let ef=x||_?new Ss(.5,8,5):null;function g1(C,z){let U=m?4928806:x?8807743:p?5663609:Je;for(let[D,B]of[[0,-1],[0,1],[-1,0],[1,0]]){let pe=function(be,Le,fe,Ue,et,tt,vt,Nt=G,Kn=Me){Ie(Kn,Nt,vt,C+B*be+D*fe,Le,z+D*be+B*fe,D?tt:Ue,et,D?Ue:tt)},De=function(be,Le,fe,Ue,et,tt,vt,Nt,Kn=Me){nt(C+B*be+D*fe,Le,z+D*be+B*fe,C+B*Ue+D*tt,et,z+D*Ue+B*tt,vt,Nt,G,Kn)},se=Math.round((z+E)/o-.5)+B,re=Math.round((C+E)/o-.5)+D;if(i[se]?.[re]!=="S"){for(let be of[-1,1]){let Le=be*3.49,fe=x?1.76:p?2.73:2.42;pe(Le,fe,4.364,1.04,.48,.069,2500383);for(let Ue of[-.31,0,.31])De(Le+Ue-.12,fe-.19,4.422,Le+Ue+.12,fe+.19,4.422,.106,14985785)}if(_){for(let be of[-1,1])pe(be*3.96,1.54,4.32,.43,3.08,.34,10195585,ze,Ze[2]),De(be*3.96,3,4.37,be*3.82,3.78,4.38,.073,7423284);for(let be=-3;be<=3;be++){let Le=.28+j()*.41;pe(be*1.08,4.78+Le*.5,3.79,1.04,Le,1.17,12039336,ze,Ze[2]),be!==0&&be!==1&&pe(be*1.08,4.86+Le,3.96,1.17,.53,.93,9271646,G,ef)}for(let be=0;be<(f?16:7);be++){let Le=.3+j()*.67;pe((j()-.5)*8,.08+j()*.11,4.56+j()*.37,Le,Le*.76,Le*.86,be%2?8417116:7695977,I,os)}}else if(m){for(let be=0;be<3;be++)De(-3.91,.29+be*.26,4.36,3.91,.29+be*.26,4.36,.257,be%2?7293231:5584927,Ne);for(let be of[-3.94,3.94])De(be,.15,4.31,be,5.26,4.31,.36,U,Ne);De(-4.03,4.66,4.28,4.03,4.66,4.28,.39,4798502,Ne);for(let be=0;be<(f?7:4);be++){let Le=(j()-.5)*7.62,fe=.68+j()*.96;Ie(ft[0],Et,8885098,C+D*4.4+B*Le,4.59+fe*.23,z+B*4.4+D*Le,2.14,fe,1,D?Ct*.5:0),zt(C+D*4.61+B*Le,z+B*4.61+D*Le,.37+j()*.58,0)}}else if(x){for(let be=-3;be<=3;be++)pe(be*1.057,4.99,3.93,1.26,.51,.82,be%2?11502424:13346428,G,ef),(be<0||be>1)&&pe(be*1.06+.25,5.29,3.87,1.18,.46,.85,12359015,G,ef);for(let be of[-1,1])pe(be*2.04,2.42,4.372,.065,4.74,.081,8018489)}else if(p){pe(0,4.74,4.19,8.74,.35,.58,15398395);for(let be of[-1,1])De(be*3.93,.22,4.36,be*2.56,4.54,4.36,.238,5729146),pe(be*3.84,.92,4.31,.64,1.76,.36,10598081);if(f)for(let be=0;be<12;be++){let Le=(j()-.5)*8.29;De(Le,4.73,4.46,Le,4.45-j()*.84,4.46,.047+j()*.052,14018804,Ne)}}else if(y){for(let be of[-1,1]){De(be*3.9,.17,4.28,be*3.9,4.81,4.28,.35,6830633,Ne);for(let Le of[.68,2.66,4.29])pe(be*3.9,Le,4.28,.54,.19,.42,5000528);pe(be*2.69,4.05,4.4,.32,.16,.1,16738345,xe)}pe(0,4.56,4.29,7.58,.39,.38,4206375)}else{pe(0,4.59,4.35,8.58,.26,.25,Je);for(let be of[-1,1])pe(be*3.95,2.37,4.34,.26,4.53,.29,5002066)}(p||x)&&Rt(C+D*4.58,z+B*4.58,D?Ct/2:0,!0)}}p&&Ie(bi,ki,14937588,C,4.92,z,8.97,1.38,8.95)}function x1(C,z){if(Ie(Tp,Qu,m?14805966:x?16769982:15658993,C,2.45,z,o-.34,4.82,o-.34),g1(C,z),Ie(Rn,mi,16777215,C,.018,z,17,17,1),g)for(let U of[-1,1])Ie(Ze[2],lt,15065044,C,.62,z+U*4.51,8.94,1.25,.16),Ie(Ze[2],lt,15065044,C+U*4.51,.62,z,.16,1.25,8.94),Ie(Ze[0],lt,11183260,C,5.93,z+U*3.72,8.72,1.65,1.48);if(g||y)for(let U of[-1,1]){let D=C+U*3.1;if(nt(D,4.95,z-4.3,D,4.95,z+4.3,.56,7554348),g){Ie(Ze[1],lt,13091774,D,12.85,z,1.57,16,1.61);for(let B of[-1,1])Pe(D+B*.72,12.85,z,.16,16,1.68,Je);for(let B of[7,12,17,20.7])Pe(D,B,z,1.85,.39,1.87,5460052);for(let B of[-1,1])nt(D,17,z,D+B*3.7,21,z,.49,5656650,G,Me)}for(let B=-3;B<=3;B+=3)nt(D,4.95,z+B-.08,D,4.95,z+B+.08,.73,6382692)}Pe(C,.112,z,o,.224,o,m?5458228:x?9334349:5462362),Pe(C,4.83,z,o,.2,o,p?14806259:Je);for(let U of[-1,1])for(let D of[-1,1])Pe(C+U*(o/2-.2),2.52,z+D*(o/2-.2),.4,4.84,.4,Je),Pe(C+U*(o/2-.2),4.56,z+D*(o/2-.2),.42,.12,.42,Mt,xe)}function _1(C,z){Pe(C,1.65,z,8.8,3.3,8.8,10200480,ze),Pe(C,3.55,z,9,.55,9,Je),Pe(C,4.59,z,7.78,1.55,7.78,1522247);for(let U of[-1,1]){for(let D=-3;D<=3;D++)Pe(C+D,4.6,z+U*3.9,.09,1.55,.15,9215134),Pe(C+U*3.9,4.6,z+D,.15,1.55,.09,9215134);Pe(C,5.28,z+U*3.96,7.9,.12,.12,6811647,xe),Pe(C+U*3.96,5.28,z,.12,.12,7.9,6811647,xe)}Pe(C,5.65,z,8.84,.6,8.84,8621713);for(let U=0;U<3;U++){let D=U*Ct*2/3;nt(C+Math.sin(D)*1.3,5.9,z+Math.cos(D)*1.3,C,13,z,.15,Je)}nt(C,6,z,C,15,z,.22,15327436),nt(C-2,11,z,C+2,11,z,.23,Je),Pe(C,15,z,.28,.44,.28,16732718,xe),Ie(Ne,G,10266793,C+2,6.9,z+2,2.4,.32,2.4,new L(.25,.73,.63).normalize())}for(let C=0;C<i.length;C++)for(let z=0;z<i[C].length;z++){let U=(z+.5)*o-E,D=(C+.5)*o-E,B=i[C][z];if(Et&&(B==="."||B==="F")){if(m&&j()<(B==="F"?.96:.49)){let re=1.96+j()*3.38;Ie(Rn,Mn,16777215,U+j()*7-3.5,.019,D+j()*7-3.5,re,re*.83,1,j()*Ct)}if((p||x)&&j()<.36){let re=j()<.5?-1:1,pe=U+re*(2.9+j()*1.44),De=D+j()*6-3;Ie(bi,ki,16777215,pe,-.026,De,4.41+j()*3.14,.45+j()*.57,2.18+j()*1.91,x?.2+j()*.42:1.02+j()*.87)}let se=.5+.25*Math.sin(U*.116+D*.083)+.25*Math.cos(D*.146-U*.21);if(j()<(m?.27+se*.67:.11+se*.51)){let re=U+j()*8-4,pe=D+j()*8-4,De=x?.16+j()*.64:j()*Ct;Rt(re,pe,De,!1),m&&se>.56&&f&&Rt(re+j()*4-2,pe+j()*4-2,De+.78,!1)}if(m&&f)for(let re=0;re<se*6;re++)zt(U+j()*8-4,D+j()*8-4,.11+j()*.18,j()<.56?1:0)}if(B==="."&&Y()<(w?.09:.36)){let se=U+(Y()-.5)*8,re=D+(Y()-.5)*8;Ft(se,re,1+Y())}if(B==="B"&&ha(C,z,U,D),B==="S"&&x1(U,D),B==="H"&&_1(U,D),B==="W"){Pe(U,.016,D,o,.024,o,16777215,zn);for(let[se,re]of[[0,1],[0,-1],[-1,0],[1,0]])if(i[C+se]?.[z+re]!=="W"){Pe(U+re*(o/2-.1),.15,D+se*(o/2-.1),se?o:.2,.34,re?o:.2,ht);for(let pe of[-3,0,3])Ie(Ne,G,11959094,U+re*(o/2-.45)+se*pe,.42,D+se*(o/2-.45)+re*pe,.29,.84,.29)}}if(B==="F")for(let se=0;se<3;se++)Pn(U+(Y()-.5)*6,D+(Y()-.5)*6,5+Y()*5)}let Ep=[];if(_)for(let C of[-1,1]){let z=1/0,U;for(let se=1;se<i.length;se++)for(let re=0;re<i.length;re++){if(i[se][re]!=="."||i[se-1][re]!=="B")continue;let pe=(re+.5)*o-E,De=se*o-E+.91;if(pe*C<8)continue;let be=Math.hypot(pe-C*16,De-(C>0?16:29));be<z&&(z=be,U={x:pe-C*2.51,z:De})}if(!U)continue;let{x:D,z:B}=U;Ep.push(U),Ie(Rn,mi,16777215,D,.025,B,3.47,2.47,1);for(let se=0;se<16;se++){let re=se*2.39,pe=.17+j()*.84,De=.19+j()*.49;Ie(os,I,se%3?3353382:5719096,D+pe*Math.cos(re),.09+(1-pe)*.17,B+.53*pe*Math.sin(re),De,De*.72,De*.73,re)}for(let se=0;se<9;se++)Pe(D+j()*1.11-.56,.31+j()*.12,B+j()*.66-.33,.09+j()*.19,.045,.063,se%3?11679503:16746788,xe,j()*Ct);nt(D-.95,.08,B-.06,D+.59,.55,B+.11,.093,2564638,G,Me)}let Lc=_g({root:le,theme:n,grid:i,cell:o,high:f,region:je,plateMap:Qe(yg),standard:G,lamp:xe,glow:In,cube:Me,pole:Ne,upright:Qt});if(v||_||y){let C,z=1/0;for(let U=0;U<i.length;U++)for(let D=0;D<i.length;D++)if(i[U][D]==="S"){let B=(D+.5)*o-E,se=(U+.5)*o-E,re=Math.hypot(B-(_?-22:22),se+9);re<z&&(z=re,C={x:B,z:se})}if(C){let{x:U,z:D}=C,B=(E+5)*(U<0?-1:1),se=D-22,re=_?23:16;for(let[pe,De,be]of[[U,D,4.69],[B,se,0]]){nt(pe,be,De,pe,re,De,.31,4866368),Pe(pe,re-.28,De,.27,.26,4.1,Je);for(let Le=-1;Le<=1;Le++)Ie(Ne,G,10062457,pe,re+.04,De+Le*1.55,.23,.52,.23)}for(let pe=-1;pe<=1;pe++)for(let De=0;De<16;De++){let be=De/16,Le=(De+1)/16,fe=12+pe*2.8;nt(U+(B-U)*be,re-fe*be*(1-be),D-22*be+pe*1.55,U+(B-U)*Le,re-fe*Le*(1-Le),D-22*Le+pe*1.55,.081,2368293)}}}st=!0;function tf(C,z,U){let D=y?16737064:16766868;for(let B of[-1,1]){nt(C+B*.94,0,z,C+B*.48,U,z,.17,Je);for(let se=1;se<U-2;se+=3)nt(C-B*(.94-se*.46/U),se,z,C+B*(.94-(se+3)*.46/U),se+3,z,.086,Je)}Pe(C,U,z,4,.22,2.4,Je);for(let B=-1;B<=1;B++){Pe(C+B*1.07,U+.68,z,1,1,.55,Je);for(let se of[-1,1])Pe(C+B*1.07,U+.72,z+se*.29,.83,.65,.05,D,xe)}Ie(Qt,In,D,C,U+.72,z+.34,10,7,1),Ie(Qt,In,D,C,U+.72,z-.34,10,7,1)}function v1(C,z,U){let D=2.35+j()*.6,B=1+Math.floor(j()*3),se=[11422003,8096648,11694912,4089183,6839643];for(let re=0;re<B;re++){let pe=C+(U?0:re*3.18),De=z+(U?re*3.18:0),be=j()<.42?2:1;for(let Le=0;Le<be;Le++){let fe=(Le+.5)*D,Ue=se[Math.floor(j()*se.length)];Pe(pe,fe,De,U?11.85:2.91,D-.025,U?2.91:11.85,Ue,ze);for(let et of[-1,1]){for(let tt of[-1,1])Pe(pe+(U?tt*5.91:et*1.44),fe,De+(U?et*1.44:tt*5.91),.17,D,.17,Je);if(f)for(let tt=-5;tt<=5;tt++)Pe(pe+(U?tt:et*1.46),fe,De+(U?et*1.46:tt),.085,D-.14,.085,Ue)}}}}function Ap(C,z){let U=T+10;for(let D=-E;D<E;D+=6){let B=C*(E+1.2)+z*D,se=z*(E+1.2)+C*D;Pe(B,.52,se,C?1:5.84,1.04,C?5.84:1,6842722),Pe(B,.89,se,C?1.05:5.84,.15,C?5.84:1.05,13476688),w&&!g&&Math.abs(D%24)<3&&(Ie(Ne,G,Je,B,5.25,se,.21,10.5,.21),nt(B,10.5,se,B-C*2,11,se-z*2,.17,Je),Pe(B-C*2,10.9,se-z*2,1.2,.18,1.2,Mt,xe))}if(w)for(let D of[2.4,3.9]){nt(C*(E+7)-z*U*.5,D,z*(E+7)-C*U*.5,C*(E+7)+z*U*.5,D,z*(E+7)+C*U*.5,1.15,D>3?7824470:5529962);for(let B=-E;B<E;B+=9){let se=C*(E+7)+z*B,re=z*(E+7)+C*B;Ie(Ne,G,Je,se,D,re,1.38,.32,1.38,new L(z,0,C)),D<3&&Pe(se,1,re,1.6,2,1.6,ht)}}for(let D=-E;D<E;D+=12+Y()*12){let B=E+15+Y()*24,se=C*B+z*D,re=z*B+C*D;if(_||y||v)j()<.65&&v1(se,re,!!z),j()<.18&&tf(se,re,11+j()*7);else if(!g){let pe=x?3+Y()*7:5+Y()*12;if(Ie(ki?bi:rs,ki||I,p?14149102:x?16039284:8485987,se,-1,re,38,pe,33,Y()*Ct),m||p)for(let De=0;De<9;De++)Pn(se+Y()*19-9,re+Y()*19-9,6+Y()*16)}}}for(let C of[-1,1])Ap(C,0),Ap(0,C);if(v){let De=function(fe,Ue,et,tt,vt,Nt,Kn){Pe(C+fe,Ue,z+et,tt,vt,Nt,Kn,se)},be=function(fe,Ue,et,tt,vt){Pe(C+fe,Ue,z+et,.2,.19,vt,tt,re),Ie(Qt,pe,tt,C+fe-.13,Ue,z+et,3.5,2.96,1,Ct/2)},Le=function(fe,Ue,et,tt,vt,Nt,Kn,ln=D){nt(C+fe,Ue,z+et,C+tt,vt,z+Nt,Kn,ln,se,Me)};tf(-62,-E-9,14.9),tf(73,-E-13,19.5);let C=E+36,z=21,U=6700078,D=2635068,B=1318177,se=new Lt({roughness:.68,metalness:.41,fog:!1});se.onBeforeCompile=fe=>{fe.uniforms.pitting={value:ie},fe.vertexShader=`varying vec3 cranePos;
`+fe.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        cranePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      `),fe.fragmentShader=`uniform sampler2D pitting; varying vec3 cranePos;
`+fe.fragmentShader.replace("#include <map_fragment>",`
          vec2 st=vec2(cranePos.z+.69*cranePos.x,cranePos.y);
          float streaks=texture2D(pitting,st*vec2(.38,.046)).r;
          float wear=texture2D(pitting,st*.174).r;
          diffuseColor.rgb*=.34+.54*streaks+.36*wear;
          diffuseColor.rgb+=vec3(.092,.034,.012)*smoothstep(.64,.83,wear)*streaks;
        `).replace("#include <opaque_fragment>",`
          float fogAmount=.52*smoothstep(30.,220.,length(vViewPosition));
          outgoingLight=mix(outgoingLight*.52,vec3(.024,.046,.067),fogAmount);
          #include <opaque_fragment>
        `)};let re=new Ut({color:new He(1,.94,.86).multiplyScalar(2.8),fog:!1}),pe=In.clone();pe.opacity=.46;for(let fe of[-1,1]){for(let Ue of[-1,1])Le(fe*6.1,.1,Ue*8,fe*3.1,23,Ue*4,.97,U),Le(fe*5.4,5,Ue*7.15,fe*3.4,21,-Ue*3.5,.32),De(fe*6.1,1.1,Ue*8,2.6,2.2,3.5,Je);Le(fe*3,23,4,fe*1.4,43,1,.63,U),Le(fe*3,23,-4,fe*1.4,43,1,.58,U),Le(fe*1.4,43,1,fe*1.7,32.75,-31,.138,B),Le(fe*1.4,43,1,fe*1.7,29,-16,.116,B),Le(fe*1.4,43,1,fe*1.7,26,14,.157,B);for(let Ue=0;Ue<2;Ue++)Le(fe*1.7,23+Ue*3,14,fe*1.7,29.75+Ue*3,-31,.39,U);for(let Ue=0;Ue<15;Ue++){let et=23+Ue*.45,tt=14-Ue*3;Le(fe*1.7,et+Ue%2*3,tt,fe*1.7,et+.45+(1-Ue%2)*3,tt-3,.23),f&&Ue%3===0&&Le(fe*1.7,et,tt,fe*1.7,et+3,tt,.17)}Le(fe*.69,28.72,-24,fe*.43,15,-24,.105,B)}De(0,23,0,8.5,1.14,13,U),De(0,22.37,0,8.68,.23,13.25,D),De(0,26.44,10.8,6.15,.36,8.1,D);for(let fe=0;fe<4;fe++){let Ue=7.91+fe*1.94;De(0,24.37,Ue,5.75,3.69,1.85,fe%2?3819341:4739413);for(let et of[-1,1])if(De(et*2.94,24.47,Ue,.14,3.79,.21,D),f)for(let tt of[-1,1])De(et*2.9,24.45+tt*.83,Ue,.13,.108,1.87,D)}for(let fe of[-1,1]){for(let Ue of[27.07,27.62])Le(fe*2.94,Ue,6.82,fe*2.94,Ue,14.79,.067);for(let Ue=0;Ue<=5;Ue++)Le(fe*2.94,26.62,6.82+Ue*1.59,fe*2.94,27.62,6.82+Ue*1.59,.076);Le(fe*1.42,42.6,1,fe*2.81,26.58,13.83,.086,B),Le(fe*1.7,29.74,-31,fe*1.7,32.71,-31,.29)}De(-3.6,25.6,-3.7,2.86,3.36,4.1,U),De(-3.6,27.32,-3.7,3.4,.21,4.68,D),De(-5.05,26.1,-3.7,.08,1.36,3.34,1452336);for(let fe of[-1,0,1])De(-5.13,26.1,-3.7+fe*1.09,.13,1.55,.103,D);De(-5.08,24.75,-3.69,.13,.89,2.71,B);for(let fe=0;fe<5;fe++)De(-5.19,24.39+fe*.174,-3.69,.14,.054,2.64,6449252);De(-4.96,23.85,-3.7,1.57,.18,4.82,D);for(let fe=0;fe<4;fe++)Le(-5.69,23.9,-5.98+1.51*fe,-5.69,24.99,-5.98+1.51*fe,.072);Le(-5.69,24.99,-5.98,-5.69,24.99,-1.45,.074),Le(-4.95,27.42,-3.02,-4.95,29.07,-3.02,.075),De(0,43,1,3.48,.52,.95,Je),De(0,28.72,-24,3.5,1,2.85,D),De(0,14.7,-24,1.25,1.26,1.23,9921067),be(-1.48,43.42,1,16730153,.25),be(-5.35,27.29,-5.4,16764039,.47),be(-3.17,26.4,12.68,16759148,.51),be(-1.82,28.54,-24,16768158,.33),Le(0,14.1,-24,0,13.24,-24,.29),Le(0,13.24,-24,0,12.75,-23.46,.28),Le(0,12.75,-23.46,0,13.31,-23.02,.26)}if(g){let C=f?new Ut({map:Yr(128,U=>{for(let D=0;D<128;D++){let B=D/128,se=18+46*B,re=U.createLinearGradient(64-se,0,64+se,0);re.addColorStop(0,"#ffffff00"),re.addColorStop(.5,"#ffffff"),re.addColorStop(1,"#ffffff00"),U.fillStyle=re,U.globalAlpha=(1-B)**1.56,U.fillRect(0,D,128,1)}}),side:Cn,depthWrite:!1,transparent:!0,opacity:.072,blending:fi,fog:!1}):null,z=26;Pe(0,z+1,0,T+23,2,T+23,1251871);for(let U of[-1,1]){Pe(U*(E+5),13,0,2,26,T+11,6514534),Pe(0,13,U*(E+5),T+11,26,2,1714226);for(let D=-90;D<=90;D+=18){let B=(D+90)/18,se=B%3===1;if(Ie(Ze[se?3:1],lt,se?11253947:13094608,D,7,U*(E+3.7),17.81,14,.5),!se){Ie(Ze[0],lt,11313820,D,7.36,U*(E+3.24),14.7,3.26,.54);for(let re of[-1,1])nt(D+re*4.82,3,U*(E+2.91),D+re*4.82,14,U*(E+2.91),.53,Je)}Ie(Ze[0],lt,9409692,D,17,U*(E+3.6),18,4,.85),Ie(Ze[2],lt,15720381,D,1.43,U*(E+3.3),15,2.86,.36);for(let re of[-1,1])Pe(D+re*7.8,7,U*(E+3.3),1,15,.95,4805979),nt(D+re*7.8,11,U*(E+2.69),D+re*4.91,14,U*(E+2.69),.44,5857637,G,Me);if(Pe(D,14,U*(E+3.3),17.94,.72,.88,5593950),B%2){let re=se?16758392:10934766;Pe(D,12.7,U*(E+2.66),3.2,.32,.47,re,xe),Ie(Qt,In,re,D,12.7,U*(E+2.35),10,5,1)}}}for(let U=-E;U<=E;U+=o*1.5){for(let D=0;D<32;D++){let B=Ct*D/32,se=Ct*(D+1)/32,re=(E+3)*Math.cos(B),pe=(E+3)*Math.cos(se),De=5+18*Math.sin(B),be=5+18*Math.sin(se),Le=new L(pe-re,be-De,0).normalize(),fe=Math.hypot(pe-re,be-De)+.16;Ie(Ze[1],lt,13884897,(re+pe)*.5,(De+be)*.5+1.24,U,.63,fe,13.61,Le),nt(re,De,U,pe,be,U,1.24,5398115,G,Me),f&&(Ie(Me,G,3749945,(re+pe)*.5,(De+be)*.5-.64,U,.16,fe,1.52,Le),Pe(re,De,U,.41,1.47,1.54,5785921))}for(let D=-E+7;D<E;D+=18){let B=5+18*Math.sqrt(1-(D/(E+3))**2),se=Ae[Math.round((U+E)/13.5)%3],re=M&&se!==Ae[1]?16763825:Math.round((D+E-7)/18)%2?8703999:16756309;if(Pe(D,B-.98,U,6,.68,1.8,1778730),Pe(D,B-1.35,U,4.8,.16,.92,re,se),Ie(Qt,In,re,D,B-1.42,U,8,2,1),C&&j()<.69){let pe=(B-1.44)*(.67+j()*.32);Ie(Qt,C,re,D,B-1.44-pe*.5,U,14,pe,1,j()*.42-.21),Ie(Qt,C,re,D,B-1.44-pe*.5,U,8,pe,1,Ct*.5)}Ie(Ze[0],lt,12826797,D-4.15,B+.13,U,13.6,.75,2.72,Ct/2);for(let pe of[-1,1])nt(D+pe*3.42,B-.35,U,D+pe*3.42,B-.35,U+13.5,.25,7560263);if(f)for(let pe=-2;pe<=2;pe++){let De=D+pe*1.3;nt(De,B-1.27,U,De+.58,B+1.3,U+.82,.096,Je)}for(let pe of[-1,1])nt(D+pe*2.7,B-1,U,D+pe*2.7,z,U,.13,Je),nt(D+pe*3.4,B+1,U,D+pe*3.4,B+1,U+13.5,.6,pe===1?8867890:3689043)}}}if(p||x){let C=new Ut({map:ss,color:x?15250546:14282231,transparent:!0,opacity:x?.21:.154,depthWrite:!1,fog:!1});C.onBeforeCompile=z=>{z.uniforms.gustTime=O,z.uniforms.turbulence={value:ie},z.vertexShader=`uniform float gustTime; varying float veil;
`+z.vertexShader.replace("#include <project_vertex>",`
        vec3 center=instanceMatrix[3].xyz;
        float phase=center.z*.745;
        center.x=mod(center.x+gustTime*(${x?"5.8":"2.2"}+.83*sin(phase))+${E.toFixed(2)},${T.toFixed(2)})-${E.toFixed(2)};
        center.y+=.17*sin(phase+gustTime*.96);
        vec4 mvPosition=viewMatrix*vec4(center,1.);
        veil=smoothstep(6.,24.,-mvPosition.z)*(1.-smoothstep(${(E-13).toFixed(2)},${E.toFixed(2)},abs(center.x)));
        mvPosition.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        gl_Position=projectionMatrix*mvPosition;
      `),z.fragmentShader=`uniform float gustTime;uniform sampler2D turbulence;varying float veil;
`+z.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float grain=texture2D(turbulence,vMapUv*vec2(1.83,.5)-vec2(gustTime*.059,0.)).r;
        diffuseColor.a*=veil*smoothstep(.23,.76,grain);
      `)};for(let z=0;z<(f?85:31);z++)Ie(Qt,C,16777215,j()*T-E,.35+j()*1.54,j()*T-E,12+j()*27,1.8+j()*4.3,1)}for(let C of ae.values()){let{entries:z,geo:U,mat:D,distant:B}=C,se=C.mesh=new Tn(U,D,z.length);z.forEach(([re,pe],De)=>{se.setMatrixAt(De,re),se.setColorAt(De,new He(pe))}),se.castShadow=!B&&D!==Et&&D!==Mn&&D!==xe&&!D.transparent,se.receiveShadow=!B&&!D.transparent,se.computeBoundingSphere(),le.add(se),C.entries=null}let nf=[],Cp=[];if(v||y||_){let C=Yr(128,(U,D)=>{for(let B=0;B<55;B++){let se=64+(Y()-.5)*56,re=64+(Y()-.5)*56,pe=U.createRadialGradient(se,re,0,se,re,30);pe.addColorStop(0,"#ffffff77"),pe.addColorStop(1,"#ffffff00"),U.fillStyle=pe,U.fillRect(0,0,D,D)}});for(let{x:U,z:D}of Ep)for(let B=0;B<(f?5:3);B++){let se=new ys(new Yi({map:C,color:3749943,transparent:!0,depthWrite:!1}));se.name="curb-smoke",le.add(se),nf.push({puff:se,x:U,y:.34,z:D,phase:B/(f?5:3),curb:!0})}let z=y?[[-41,-E-4,1],[E+5,57,0],[22,E+5,2]]:[[-E*.31,-E-7],[E+7,41],[18,E+5],[-E-7,-55]];for(let[U,D,B]of z){let se=new ys(new Yi({map:Rs,color:16733979,transparent:!0,opacity:.15,blending:fi,depthWrite:!1,fog:!1}));se.position.set(U,y?B+4:4,D),se.scale.set(8,4,1),le.add(se),y&&Cp.push(se);for(let re=0;re<10;re++){let pe=new ys(new Yi({map:C,color:2698545,transparent:!0,depthWrite:!1}));le.add(pe),nf.push({puff:pe,x:U,z:D,y:y?B+5:5,phase:re*.1})}}}let y1=gg({root:le,theme:n,seed:l,high:f,key:Be,hemi:Ke,sky:Te,halo:ss,noise:ie,landmark:Lc,emergency:Ae}),$r,M1;if(v||p||x||m||g){let C=g?f?680:230:Math.floor((f?1600:700)*[1,.68,1.25,1.13,1.48][R-1]),z=new Float32Array(C*6),U=new Float32Array(C*8);for(let B=0;B<z.length;B+=6){z[B]=Y()*54-27,z[B+1]=Y()*26-10,z[B+2]=Y()*54-27;let se=.18+Y()*.49;z[B+3]=z[B]+(g?.009:p?.025:x?.14:-.33*se),z[B+4]=z[B+1]-(g?.018:p?.04:x?.025:se),z[B+5]=z[B+2];let re=.39+Y()*.61;U.set([1,1,1,v?.04:re,1,1,1,re],B/6*8)}let D=new mt;D.setAttribute("position",new At(z,3)),D.setAttribute("color",new At(U,4)),$r=new En(D,new Kt({vertexColors:!0,color:x?16767652:14479103,transparent:!0,opacity:g?.26:p?.68:x?.17:.107,depthWrite:!1})),$r.frustumCulled=!1,le.add($r)}let b1=Yr(128,C=>{let z=C.createRadialGradient(64,64,0,64,64,60);for(let[U,D]of[[0,"#080809"],[.26,"#201c1b"],[.31,"#b29872"],[.39,"#554132"],[.51,"#221912db"],[1,"#09080600"]])z.addColorStop(U,D);C.fillStyle=z,C.fillRect(0,0,128,128),C.fillStyle="#1c1916ae";for(let U=0;U<37;U++){let D=U*2.4,B=23+j()*32;C.fillRect(64+Math.cos(D)*B,64+Math.sin(D)*B,1+j()*4,1+j()*4)}}),Si=new Tn(Qt,new Ut({map:b1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f?64:24);Si.count=0,Si.frustumCulled=!1,Si.name="steel-impact",le.add(Si);function Jr(C,z,U=1){C.needsUpdate=!0}let ua=0,Uc=!1;function S1(C){if(Uc=C.kind==="brick",C.kind!=="steel")return;let z=Math.round(C.x/o+i.length*.5-.5),U=Math.round(C.z/o+i.length*.5-.5),D=1/0,B=0,se=0,re=0,pe=0;for(let Le=U-1;Le<=U+1;Le++)for(let fe=z-1;fe<=z+1;fe++){if(i[Le]?.[fe]!=="S")continue;let Ue=(fe+.5)*o-E,et=(Le+.5)*o-E,tt=C.x-Ue,vt=C.z-et;if(Math.max(Math.abs(tt),Math.abs(vt))>o*.5+.05)continue;let Nt=Math.abs(Math.max(Math.abs(tt),Math.abs(vt))-o*.5);Nt>=D||(D=Nt,re=Ue,pe=et,B=Math.abs(tt)>Math.abs(vt)?Math.sign(tt):0,se=B?0:Math.sign(vt))}if(!Number.isFinite(D))return;let De=4.345,be=2.09+j()*.24;ue.position.set(B?re+B*De:C.x,C.y??be,se?pe+se*De:C.z),ue.rotation.set(0,Math.atan2(B,se),j()*Ct,"YXZ"),ue.scale.setScalar(.71+j()*.49),ue.updateMatrix(),Si.setMatrixAt(ua,ue.matrix),Jr(Si.instanceMatrix,ua),ua=(ua+1)%Si.instanceMatrix.count,Si.count=Math.min(Si.instanceMatrix.count,Si.count+1)}let Kr=f?17:8,Jn=new Tn(Me,I,we.size*Kr);Jn.count=0,Jn.frustumCulled=!1,Jn.receiveShadow=!0,Jn.name="brick-remains",le.add(Jn);let jr=[],fa=[],Rp=new ut().makeScale(0,0,0);function Ip(C,z){let U=Math.max(C.w*.13,C.h+C.v*z-9.81*z*z),D=Math.min(1,z/C.duration);ue.position.set(C.x+C.dx*(.76+.24*D),U,C.z+C.dz*(.76+.24*D)),ue.rotation.set(.16+(1-D)*C.spin,C.angle+D*.71,.17*(1-D)),ue.scale.set(C.w*(2.45-1.45*D),C.w*(1.6-1.23*D),C.w*(1.14-.57*D)),ue.updateMatrix(),Jn.setMatrixAt(C.i,ue.matrix)}let w1=kt,Pp=[];function T1(C,z){z&&z.set(r),i=C;for(let{id:U,items:D,matrices:B}of Pp)we.set(U,D),D.forEach(([se,re],pe)=>{ue.matrix.fromArray(B,pe*16),se.mesh.setMatrixAt(re,ue.matrix),Jr(se.mesh.instanceMatrix,re)});Pp.length=fa.length=jr.length=0,ua=Si.count=Jn.count=0,Uc=!1,kt=w1,Lc?.restart(),M1?.set(0,0)}return{restart:T1,impact:S1,ready:Z,manager:Ve,key:Be,sunPosition:ke,sunVisible:m||x||!M&&(v||p),removeBlock(C,z,U){let D=(C*i.length+z)*4+U,B=we.get(D),se=Uc;if(Uc=!1,!B)return;Lc?.breakAt(D,se);let re=4.8,pe=f?11:5;for(let[Le,fe]of B){let Ue=Le.mat===$e||Le.mat===Zt;if(se&&(Ue||Le.mat===G&&pe>0)){Le.mesh.getMatrixAt(fe,ue.matrix);let et=ue.matrix.elements[13];if(Ue&&(re=Math.max(re,et+ue.matrix.elements[5]*.5)),et>2.34){let tt=new L,vt=new hn,Nt=new L;ue.matrix.decompose(tt,vt,Nt),fa.push({mesh:Le.mesh,index:fe,pos:tt,rot:vt,scale:Nt,age:0,tilt:(j()-.5)*1.3,duration:Ue?.29+Math.min(.38,et*.028):.35+Math.min(.49,et*.061)}),pe--;continue}}Le.mesh.setMatrixAt(fe,Rp),Jr(Le.mesh.instanceMatrix,fe)}we.delete(D);let De=(z+(U%2?.75:.25))*o-E,be=(C+(U<2?.25:.75))*o-E;for(let Le=0;Le<Kr;Le++){let fe=.31+j()*1.61,Ue=j()*Ct*2,et=.2+j()*.56,tt=.39+Math.min(re,9)*j(),vt=j()*1.8,Nt={i:Jn.count++,x:De,z:be,dx:fe*Math.cos(Ue),dz:fe*Math.sin(Ue),h:tt,v:vt,w:et,spin:j()*3.4-1.7,angle:Ue,age:0,duration:(vt+Math.sqrt(vt*vt+39.24*(tt-.13*et)))/19.62};Jn.setColorAt(Nt.i,new He(Le%3===0?10590344:9263172)),se&&jr.push(Nt),Ip(Nt,se?0:Nt.duration)}Jr(Jn.instanceMatrix,Jn.count-Kr,Kr),Jr(Jn.instanceColor,Jn.count-Kr,Kr)},update(C,z,U){if(O.value=z,y1(z),Lc?.update(z,C),C>0)for(let D=fa.length-1;D>=0;D--){let B=fa[D],se=Math.min(1,(B.age+=C)/B.duration);se===1?(B.mesh.setMatrixAt(B.index,Rp),fa.splice(D,1)):(ue.position.copy(B.pos),ue.position.y*=1-se*se,ue.quaternion.copy(B.rot),ue.rotateZ(B.tilt*se),ue.rotateX(.46*se),ue.scale.copy(B.scale).multiplyScalar(1-se*se),ue.scale.y*=1-se,ue.updateMatrix(),B.mesh.setMatrixAt(B.index,ue.matrix)),Jr(B.mesh.instanceMatrix,B.index)}if(C>0&&jr.length){for(let D=jr.length-1;D>=0;D--){let B=jr[D];B.age+=C,Ip(B,B.age),B.age>=B.duration&&jr.splice(D,1)}Jn.instanceMatrix.needsUpdate=!0}for(let D of Cp){let B=Math.sin(z*11+D.position.x)+Math.cos(z*23+D.position.z);D.material.opacity=.23+B*.036,D.scale.set(9,6+B,1)}for(let{puff:D,x:B,y:se,z:re,phase:pe,curb:De}of nf){if(De){let Le=(z*.31+pe)%1;D.position.set(B+.93*Le*Le+.13*Math.sin(9*Le+pe),se+Le*2.26,re+.17*Math.cos(pe*9+Le*5)),D.scale.set(.45+Le*1.51,.51+Le*1.29,1),D.material.opacity=.32*(1-Le);continue}let be=(z*.054+pe)%1;D.position.set(B+20*be+Math.sin(be*18)*1.6,se+be*48,re+Math.sin(pe*18)*2),D.scale.setScalar(9+be*19),D.material.opacity=(y?.61:.36)*(1-be)}if($r){$r.position.copy(U.position);let D=C*(g?.21:x?14:p?1.1:-8.25),B=-C*(g?.08:x?.8:p?2:25),se=$r.geometry.attributes.position,re=se.array;for(let pe=0;pe<re.length;pe+=6){let De=D,be=B;re[pe]+De>27&&(De-=54),re[pe]+De<-27&&(De+=54),re[pe+1]+be<-10&&(be+=26),re[pe]+=De,re[pe+3]+=De,re[pe+1]+=be,re[pe+4]+=be}se.needsUpdate=!0}},dispose(C=!1){C||s.remove(le);let z=new Set([ve,ne,ls,lt,Rs,ie,H,K,Se,ki,Zt,as,Mn,Qu,$e,ze,pi,G,de,Et,xe,ss,mi,In,I,zn,A,N]);le.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!U.isSprite&&z.add(U.geometry),U.material&&z.add(U.material)});for(let U of z)U?.map&&z.add(U.map),U?.dispose();q?.getRenderTarget().dispose(),Be.shadow.dispose(),s.environment?.dispose(),!C&&(s.environment=null,s.background=null,s.fog=null,we.clear(),ae.clear())}}}var{Vector3:si,Color:s3,Group:$u,Mesh:r3,Object3D:o3,MathUtils:is}=As,dt=[-1,1],la=Math.PI,Ye=6448994,Pt=9606282,jt=2106403,ct=3488568,Oi=2445659,Kg=16768688,jg=12994600,zi=13158062,Zu=new Map,ri,Qg,e1;function t1(){return Promise.all([Qg,e1])}function n1(){if(!ri)return;let s=new Set(ri);for(let e of Zu.values())e.traverse(t=>{t.isMesh&&s.add(t.geometry)});for(let e of ri)for(let t of Object.values(e))t?.isTexture&&s.add(t);for(let e of s)e.dispose()}var i1=new wt;function s1(s,e){let t=e===5?1:.87;i1.set(s==="snow"?t:0,s==="dunes"?t:0,{port:1,tunnel:.62,forest:.43,city:.17,foundry:.23}[s]||0,{foundry:.86,tunnel:.52,city:.32,forest:.26}[s]||0)}function Jg(s){s.uniforms.climate={value:i1},s.vertexShader=`varying float roof;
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
  `)}function a3(){let e=new Uint8Array(4194304),t=713,n=new Float32Array(1024*1024);for(let p=0;p<n.length;p++)t=Math.imul(t,16807),n[p]=(t>>>0)/4294967296-.5;function i(p,x,m){let g=m*1024,_=1024/x-1;for(let v=0;v<=_;v++){let y=n[g+v],w=n[g+(v+1&_)];for(let T=0;T<x;T++)p[v*x+T]=is.lerp(y,w,T/x)}}let r=()=>new Float64Array(1024),o=[4,16,64,128].map(p=>{let x=r();return i(x,p,0),{k:p,row:r(),below:x,t:0}}),[a,l,c,u]=o;for(let p=0;p<1024;p++){for(let x of o){let{k:m}=x;if(p%m===0){let g=x.row;x.row=x.below,x.below=g,i(g,m,(p/m+1)%(1024/m))}x.t=p%m/m}d(p)}function d(p){let{row:x,below:m,t:g}=a,{row:_,below:v,t:y}=l,{row:w,below:T,t:E}=c,{row:R,below:M,t:b}=u;for(let P=0;P<1024;P++){let V=(1-g)*x[P]+g*m[P],W=(1-y)*_[P]+y*v[P],Q=(1-E)*w[P]+E*T[P],me=(1-b)*R[P]+b*M[P],oe=193+23*n[p*1024+P]+32*V+32*W+32*Q,Ae=V*.18+W*.28+Q*.57+me*.91,te=4*(p*1024+P);e[te]=e[te+1]=is.clamp(oe,80,255),e[te+2]=is.clamp(128+Ae*230,0,255),e[te+3]=is.clamp(124+(oe-193)*3.4,0,255)}}let h=()=>((t=Math.imul(t,16807))>>>0)/4294967296;for(let p=0;p<12700;p++){let x=h()*1024|0,m=h()*1024|0,g=.85+h()**4*3.15,_=Math.floor(g);for(let v=-_;v<=_;v++)for(let y=-_;y<=_;y++){let w=1-(v*v+y*y)/(g*g);if(w<=0)continue;let T=((x+v+1024)%1024+(m+y+1024)%1024*1024)*4;e[T]=Math.min(255,e[T]+Math.sqrt(w)*75),e[T+1]=84+Math.round((1-w)*60)}}let f=new wn(e,1024,1024);return f.wrapS=f.wrapT=Nn,f.generateMipmaps=!0,f.magFilter=Xt,f.minFilter=di,f.anisotropy=4,f.needsUpdate=!0,f}function l3(s,e,t){let n=s.image.getContext("2d"),i=e.data,r=n.createImageData(1024,1024),o=r.data;for(let c=0;c<i.length;c+=4){let u=(t[c]-193)*1.35,d=(i[c]+2*i[c+1]+i[c+2])*.25,h=Math.max(0,156-d+u*.47),f=188+(d-128)*3.65+u;o[c]=f+h*.25,o[c+1]=f,o[c+2]=f-h*.24,o[c+3]=255}n.putImageData(r,0,0);let a=1793,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<245;c++){let u=l()*1024,d=l()*1024,h=4+l()**3*94,f=(l()-.5)*.47+(c%5===0?1.55:0),p=Math.cos(f),x=Math.sin(f);for(let m=0;m<h;m+=2+l()*6){let g=u+p*m,_=d+x*m+l()*1.6;n.fillStyle=c%3?"#432f20a8":"#fff4dbb3",n.fillRect(g,_,1+3*l(),.65+l()*1.6)}}s.needsUpdate=!0}async function c3(s,e,t){let[{default:n},{default:i},{default:r}]=await Promise.all([Promise.resolve().then(()=>(Gg(),Hg)),Promise.resolve().then(()=>(Xg(),Wg)),Promise.resolve().then(()=>(Yg(),qg))]),o=await Promise.all([n,i,r].map(f=>new ji().loadAsync(f))),a=s.image.getContext("2d");a.globalAlpha=.44,a.drawImage(o[0],0,0,1024,1024),a.globalAlpha=.17,a.drawImage(o[1],0,0,1024,1024),a.globalAlpha=.77,a.drawImage(o[2],0,0,1024,1024);let l=a.getImageData(0,0,1024,1024),c=l.data,u=e.image.data;l3(t,l,u);for(let f=0;f<c.length;f+=4){let p=(c[f]+2*c[f+1]+c[f+2])*.25;for(let x=f;x<f+3;x++)c[x]=199+(c[x]-128)*2.1;u[f]=is.clamp(u[f]+(p-128)*1.31,0,255),u[f+3]=is.clamp(u[f+3]+(128-p)*3.37,0,255),u[f+1]=is.clamp(u[f+1]-(p-128)*1.82,50,255)}a.putImageData(l,0,0);let d=4856,h=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296;for(let f=0;f<320;f++){let p=h()*1024,x=h()*1024,m=(h()-.5)*.54+(f%4===0?1.54:0),g=h()**3*81+3;a.lineWidth=.5+h()*1.8,a.strokeStyle=f%3?"#493e2a9c":"#fffce8c9",a.beginPath();for(let _=0;_<g;_+=2){let v=p+_*Math.cos(m),y=x+_*Math.sin(m)+h()*.64;!_||h()<.2?a.moveTo(v,y):a.lineTo(v,y)}a.stroke()}e.flipY=!0,e.needsUpdate=!0,s.needsUpdate=!0}function vp(){if(ri)return ri;let s=a3(),e=null,t=null;if(typeof document<"u"){let i=document.createElement("canvas");i.width=i.height=1024;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,1024,1024),e=new Zi(i),e.wrapS=e.wrapT=Nn,e.anisotropy=8,t=new Zi(i.cloneNode()),t.wrapS=t.wrapT=Nn,t.anisotropy=8,t.image.getContext("2d").drawImage(i,0,0),Qg=c3(e,s,t)}ri=[new Lt({vertexColors:!0,map:e,roughnessMap:s,roughness:.5,metalness:.38}),new Lt({vertexColors:!0,roughness:.125,metalness:.67,emissive:861741}),new Ut({vertexColors:!0}),new Lt({vertexColors:!0,roughness:.79,metalness:.08}),new Lt({vertexColors:!0,map:e,roughnessMap:s,roughness:.61,metalness:.51,bumpMap:s,bumpScale:.0022}),new Lt({vertexColors:!0,roughness:.105,metalness:.47}),new Lt({vertexColors:!0,color:7696214,roughness:.87,metalness:.02}),new Lt({vertexColors:!0,map:t,roughnessMap:s,roughness:.71,metalness:.395,bumpMap:s,bumpScale:.0038})],ri[4].onBeforeCompile=ri[7].onBeforeCompile=Jg;let n=ri[7].clone();return ri.push(n),n.roughness=.59,n.metalness=.23,n.onBeforeCompile=i=>{Jg(i),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float paintLux=dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.2126,.7152,.0722));
      float bounce=(1.-smoothstep(38.,68.,length(vViewPosition)))/(1.+paintLux*48.);
      reflectedLight.indirectDiffuse*=1.+5.6*bounce;
      reflectedLight.indirectSpecular*=1.+.85*bounce;
    `)},typeof document<"u"&&(e1=Promise.resolve().then(()=>($g(),Zg)).then(async({default:i})=>{let r=await new Li().loadAsync(i);r.colorSpace=Vt,r.anisotropy=4,ri[6].color.setHex(16777215),ri[6].map=r,ri[6].needsUpdate=!0})),ri}function ca(s,e){if(!Zu.has(s)){let n=function(g){let _=g.position.length/3;g.index.push(_,_+1,_+2,_,_+2,_+3)},l=function(g,_,v,y,w,T,E,R){let M=t[g===Oi?s==="deck"?5:1:g===Kg||g===jg?2:g===jt?3:o],b=new si().subVectors(v,_).cross(new si().subVectors(y,_)).normalize(),P=Math.abs(b.x)>Math.abs(b.z)?"z":"x",V=Math.abs(b.y)>.72?"z":"y";if(a.setHex(g),w)n(M);else{let W=M.position.length/3;M.index.push(W,W+1,W+2)}for(let W of w?[_,v,y,w]:[_,v,y]){M.position.push(W.x,W.y,W.z);let Q=T?W===_||W===w?T:E:b;M.normal.push(Q.x,Q.y,Q.z);let me=s==="bodym1"?is.clamp((1.22-W.y)*.41,0,.36):0;M.color.push(a.r*(1-me*.58),a.g*(1-me*.81),a.b*(1-me)),R?M.uv.push(W===_||W===w?R[0]:R[1],W.z*.94):r?M.uv.push(W[V==="z"?"x":P]*.386+W.y*.018,W[V]*.41+W.x*.046):M.uv.push(W[V==="z"?"x":P]*.84,W[V]*.84)}},c=function(g,_){let v=_.map(([w,T,E,R,M=0,b=0])=>{let P=T/2,V=E/2,W=Math.min(R,P*.97,V*.97);return[[-P+W,-V],[-P,-V+W],[-P,V-W],[-P+W,V],[P-W,V],[P,V-W],[P,-V+W],[P-W,-V]].map(([Q,me])=>new si(M+Q,w,b+me))}),y=v.at(-1);for(let w=0;w<8;w++){let T=(w+1)%8;for(let E=1;E<v.length;E++)l(g,v[E-1][w],v[E-1][T],v[E][T],v[E][w]);w>0&&w<7&&(l(g,y[0],y[w],y[T]),l(g,v[0][0],v[0][T],v[0][w]))}},u=function(g,_,v,y,w,T,E,R=0,M=0,b=0){let P=new fn(R,M,b),V=Array.from({length:8},(W,Q)=>new si((Q&1?.5:-.5)*w,(Q&2?.5:-.5)*T,(Q&4?.5:-.5)*E).applyEuler(P).add(new si(_,v,y)));for(let[W,Q,me,oe]of[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3]])l(g,V[W],V[Q],V[me],V[oe])},d=function(g,_,v,y,w=y,T=12){let E=new si(..._),R=new si(...v),M=R.clone().sub(E).normalize(),b=new si(0,1,0);Math.abs(M.y)>.95&&b.set(0,0,1),b.cross(M).normalize();let P=M.clone().cross(b),V=E.clone().addScaledVector(b,y),W=R.clone().addScaledVector(b,w),Q=o===4&&T>=24,me=(y-w)/E.distanceTo(R),oe=te=>te.clone().addScaledVector(M,me).normalize(),Ae=Q?oe(b):null;for(let te=1;te<=T;te++){let Y=2*la*te/T,le=b.clone().multiplyScalar(Math.cos(Y)).addScaledVector(P,Math.sin(Y)),Be=E.clone().addScaledVector(le,y),ke=R.clone().addScaledVector(le,w),it=Q?oe(le):null,Ke=Q&&Math.abs(M.z)>.99?[(te-1)/T,te/T]:null;l(g,V,Be,ke,W,Ae,it,Ke),Ae=it,l(g,E,Be,V),l(g,R,W,ke),V=Be,W=ke}},f=function(g,_,v,y,w){let T=(P,V,W,Q)=>[[-P,-V],[P,-V],[P,V],[-P,V]].map(([me,oe])=>new si(g+me,_+oe,v+W-Q*oe)),E=T(y/2,w/2,0,0),R=T(y/2-.005,w/2-.005,.015,.267),M=t[5].color;for(let P=0;P<4;P++){let V=(P+1)%4;l(Oi,E[P],E[V],R[V],R[P])}let b=M.length;l(Oi,...R);for(let[P,V]of[1056034,1648166,6388599,4088939].entries())a.setHex(V).toArray(M,b+P*3)},p=function(g,_,v,y,w,T,E,R=0){let M=t[6],b=w/2,P=T/2,V=E/2,W=new fn(0,0,R),Q=new si(_,v,y),me=Ae=>Math.sign(Ae)*Math.abs(Ae)**.42,oe=(Ae,te)=>{let Y=Ae*la/8,le=(te/8-.5)*la,Be=me(Math.cos(le)),ke=me(Math.cos(Y))*Be,it=me(Math.sin(le)),Ke=me(Math.sin(Y))*Be,Ve=.075*Math.cos(4*ke+g)+.033*Math.sin(13*Ke+g);return new si(ke*b,(it+Ve)*P,Ke*V*(1+.035*Math.sin(9*ke+it))).applyEuler(W).add(Q)};for(let Ae=0;Ae<16;Ae++)for(let te=0;te<8;te++){let Y=oe(Ae,te),le=oe(Ae,te+1),Be=oe(Ae+1,te+1),ke=oe(Ae+1,te),it=new si().subVectors(le,Y).cross(new si().subVectors(ke,Y)).normalize(),Ke=Math.abs(it.x)>Math.abs(it.z),Ve=Math.abs(it.y)>.72,ge=Ve&&g>=3&&g<6?g-3:g;n(M);for(let Z of[Y,le,Be,ke]){let ee=Ke&&!Ve?(y-Z.z)/V:(Z.x-_)/b,J=Ve?(y-Z.z)/V:(Z.y-v)/P,_e=.76+.19*J;M.position.push(Z.x,Z.y,Z.z),M.normal.push(it.x,it.y,it.z),M.color.push(_e,_e,_e),M.uv.push((ge%3+.5+is.clamp(ee,-1,1)*.457)/3,1-(Math.floor(ge/3)+.5-is.clamp(J,-1,1)*.457)/3)}}},x=function(g,_,v,y,w,T){let E=t[6];n(E);for(let[R,M]of[[-1,-1],[-1,1],[1,1],[1,-1]])E.position.push(_+R*w/2,v,y+M*T/2),E.normal.push(0,1,0),E.color.push(.82,.82,.82),E.uv.push((g%3+.5+R*.461)/3,1-(Math.floor(g/3)+.5+M*.461)/3)},t=vp().map(()=>({position:[],normal:[],color:[],uv:[],index:[]})),i=s.endsWith("t14")||s==="tubefalse"+o1.t14[0],r=i||s==="bodym1"||s==="towerm1"||s==="wheelsm1"||s==="shoesm1",o=i?8:r?7:s==="deck"||s.startsWith("tubetrue")?4:0,a=new s3;e({box:u,shell:c,rod:d,disc:(g,_,v,y,w,T,E=16)=>d(g,[_,v-T/2,y],[_,v+T/2,y],w,w,E),prism:f,pack:p,topPanel:x});let m=new $u;t.forEach((g,_)=>{if(!g.position.length)return;let v=new mt;v.setIndex(g.index);for(let w of["position","normal","color","uv"])v.setAttribute(w,new at(g[w],w==="uv"?2:3));let y=new r3(v,vp()[_]);y.castShadow=y.receiveShadow=!0,m.add(y)}),Zu.set(s,m)}return Zu.get(s).clone()}function h3(s,e){return ca("tube"+s+e,({rod:t,box:n})=>{let i=(r,o,a,l,c)=>t(c,[0,0,-r],[0,0,-o],a,l,s?48:16);i(0,3.75,.137,.096,ct),i(.03,.59,.212,.175,e),i(.59,1.78,.164,.14,e),i(1.78,1.95,.14,.181,Ye),i(1.95,2.44,.182,.182,e),i(2.44,2.55,.182,.13,ct),i(2.55,3.65,.13,.109,e),i(3.65,3.84,.128,.125,ct),i(3.84,3.85,.084,.084,790545);for(let[r,o]of[[.19,.216],[.54,.196],[.66,.178],[1.31,.165],[1.74,.15],[2,.19],[2.38,.19],[2.62,.141],[3.56,.127],[3.8,.131]])i(r-.028,r+.028,o,o,ct),s&&(i(r-.012,r+.014,o+.002,o+.002,Ye),n(Ye,.025,o,-r,.068,.027,.048),n(Pt,.025,o+.014,-r,.034,.003,.012));if(n(ct,0,.143,-3.715,.095,.062,.144),n(Oi,0,.15,-3.64,.069,.031,.009),s){n(Ye,-.069,.143,-1.16,.014,.016,1.09,.021);for(let r=0;r<6;r++)n(zi,-.076,.155,-.81-r*.024,.026,.004,.011,.02,0,.49);for(let r=0;r<12;r++)i(.04+r*.033,.061+r*.033,.242-r*.004,.231-r*.004,jt)}})}function r1(s,e,t,n,i,r){let o=h3(e,t),a=new o3;return o.position.set(n,i,r),a.position.z=-3.85,o.add(a),s.add(o),{muzzle:a,kick(l,c=0){o.rotation.x=c,o.position.set(n,i-Math.sin(c)*l*.37,r+Math.cos(c)*l*.37)}}}function yp(){let t=new $u,n=ca("deck",({box:r,rod:o,disc:a,shell:l,prism:c})=>{let u=(p,x,m,g)=>{a(2501417,p,x+.001,m,g*1.52,.004),a(Ye,p,x+.004,m,g*1.21,.004),a(Pt,p,x+.009,m,g,.009,6),a(ct,p,x+.014,m,g*.46,.002,6)};function d(p,x){let g=new Ir(p.map(_=>new si(..._))).getPoints(14);for(let _=0;_<14;_++)o(_===4||_===11?7563596:jt,g[_].toArray(),g[_+1].toArray(),x,x,8)}l(5265239,[[-1.3,3.75,3.6,.54,0,-.49],[-.78,3.56,3.32,.48,0,-.46],[-.697,3.44,3.16,.5,0,-.42]]),l(ct,[[-1.21,1.03,1.32,.14,0,-1.61],[-.678,.962,1.14,.13,0,-1.57]]);let h=(p,x,m,g,_=m)=>o(p,[0,-.888,-x],[0,-.888,-x-g],m,_,48);h(5265239,.76,.381,.59,.351),h(Ye,1.27,.361,.067),h(ct,1.33,.358,.059),h(Pt,1.347,.361,.011),h(7962228,1.389,.347,.304,.318);for(let p=0;p<11;p++){let x=1.675+p*.059,m=.309-.0078*p;h(jt,x,m,.029,m+.014),h(4474692,x+.029,m+.014,.03,m-.0078)}h(5265239,1.649,.339,.051),h(Pt,1.686,.34,.006),h(Ye,2.314,.247,.046,.234),h(Pt,2.32,.251,.006),h(ct,1.017,.374,.135,.368),h(Ye,1.026,.375,.111,.371),h(Pt,1.03,.376,.006),h(9735030,1.126,.373,.009);for(let p=0;p<5;p++){let x=.79+p*.042,m=.384-p*.0017;h(3882297,x,m,.019,m+.0065),h(3487282,x+.019,m+.0065,.023,m-.0017)}h(7432535,.995,.385,.018),h(ct,1.14,.377,.024);for(let p of dt){let x=p*.145;r(5265239,x,-.549,-1.086,.062,.046,.146,0,0,-p*.42),o(Ye,[x,-.517,-1.14],[x,-.517,-1.034],.012,.012,8),o(11503705,[x,-.517,-1.035],[x,-.517,-1.019],.014,.014,8),r(7427140,x,-.565,-1.235,.016,.023,.165,.028,0,-p*.46)}l(ct,[[-.536,.207,.169,.019,0,-1.083],[-.508,.177,.144,.016,0,-1.083]]),l(5265239,[[-.51,.172,.138,.019,0,-1.083],[-.493,.162,.127,.013,0,-1.083]]);for(let p of dt)u(p*.057,-.493,-1.083,.015),o(Ye,[p*.099,-.53,-1.125],[p*.167,-.562,-1.126],.01);r(jt,0,-.491,-1.083,.009,.003,.112);for(let p of[1.194,1.58]){let x=p>1.4?-.557:-.526;r(4147270,0,x,-p,.075,.021,.062),o(Ye,[-.048,x+.013,-p],[.048,x+.013,-p],.013)}for(let p of dt){l(7962228,[[-.685,.306,.968,.081,p*.385,-1.49],[-.584,.25,.913,.07,p*.375,-1.49],[-.556,.21,.878,.052,p*.372,-1.49]]);let x=p*.357;l(jt,[[-.558,.169,.586,.024,x,-1.391],[-.548,.169,.586,.024,x,-1.391]]),l(5265239,[[-.549,.158,.569,.021,x,-1.391],[-.54,.158,.569,.021,x,-1.391],[-.532,.145,.556,.018,x,-1.391]]),r(jt,x,-.531,-1.531,.118,.004,.208);for(let m=0;m<8;m++)r(Ye,x,-.523,-1.445-m*.024,.114,.008,.017,-.41);if(r(3355953,x,-.531,-1.249,.11,.005,.211),p<0)for(let m=0;m<5;m++)r(12225859,x,-.527,-1.326+m*.039,.091,.002,.017,0,.24);else{for(let m of dt)r(zi,x-.025+m*.016,-.527,-1.249,.008,.001,.112),r(zi,x-.025,-.527,-1.249+m*.054,.026,.001,.012);r(zi,x+.024,-.527,-1.303,.04,.001,.013),r(zi,x+.031,-.527,-1.246,.009,.001,.114,0,-.158)}for(let m of[-1.388,-1.128])u(x,-.532,m,.009);for(let m of dt){let g=x+m*.088;r(4147008,g,-.547,-1.382,.018,.016,.493);for(let _=0;_<6;_++){let v=.007+.024*(.5+.5*Math.sin(_*36+g*9));r(_%3?9999489:7558713,g,-.538,-1.58+_*.076,.005,.003,v,0,_*.092)}}r(jt,x,-.558,-1.082,.138,.01,.055),r(5265239,x,-.548,-1.082,.121,.014,.051),o(Ye,[x-.059,-.538,-1.082],[x+.059,-.538,-1.082],.011,.011,10);for(let m of dt)r(9143925,x+.043*m,-.538,-1.08,.016,.033,.044);r(6839362,x,-.532,-1.057,.041,.012,.048,-.26),l(ct,[[-.69,.204,.99,.04,p*.55,-1.536],[-.582,.155,.937,.052,p*.551,-1.533]]),l(7962228,[[-.584,.149,.929,.053,p*.551,-1.533],[-.519,.103,.844,.04,p*.535,-1.536],[-.511,.09,.836,.037,p*.535,-1.536]]);for(let m of[-1.86,-1.595,-1.32,-1.188])u(p*.535,-.511,m,.011);r(7370611,p*.503,-.512,-1.52,.004,.005,.65),o(Ye,[p*.235,-.577,-1.407],[p*.235,-.593,-1.639],.023);for(let m of[1.441,1.608])r(5265239,p*.235,-.57,-m,.075,.043,.03),a(Pt,p*.235,-.542,-m,.013,.016,6)}for(let p of dt){let x=p*.443;for(let m=0;m<6;m++){let g=-1.828+m*.126;a(ct,x,-.552,g,.029,.009),a(Ye,x,-.545,g,.022,.01),a(Pt,x,-.534,g,.016,.014,6),a(5265239,x,-.526,g,.007,.003,6)}for(let m=0;m<3;m++){let g=p*(.76+m*.402);r(jt,g,-.682,-1.26,.394,.042,1.05),r(7962228,g,-.664,-1.26,.381,.055,1.028);for(let _ of dt)for(let v of dt){let y=g+.15*_,w=-1.26+v*.443;a(5265239,y,-.632,w,.027,.012),a(Pt,y,-.62,w,.019,.02,6)}r(5265239,g,-.643,-1.77,.315,.084,.069),o(Ye,[g-.13,-.589,-1.77],[g+.13,-.589,-1.77],.021)}for(let m=0;m<11;m++)r(5265239,p*.787,-.628,-1.09-.043*m,.242,.024,.028,-.25);for(let m=0;m<2;m++){let g=p*(1.22+m*.19);o(5265239,[g,-.64,-1.61],[g,-.53,-1.74],.019),o(5265239,[g,-.53,-1.74],[g,-.53,-1.99],.019),o(5265239,[g,-.53,-1.99],[g,-.71,-2.01],.019)}}for(let p of dt){let x=p*.217;o(9602670,[x,-.555,-1.446],[x,-.554,-1.605],.003,.003,6);for(let m of[-1.448,-1.603])r(Ye,x,-.55,m,.022,.009,.022),a(Pt,x,-.543,m,.006,.006,6)}let f=.86;a(ct,f,-.594,-1.317,.342,.103,32),a(5265239,f,-.532,-1.317,.317,.057,32),l(7962228,[[-.51,.569,.5,.049,f,-1.31],[-.31,.554,.477,.062,f,-1.31],[-.26,.495,.415,.046,f,-1.31]]),l(ct,[[-.261,.491,.412,.042,f,-1.31],[-.253,.489,.411,.041,f,-1.31]]),l(6712421,[[-.253,.485,.406,.04,f,-1.31],[-.242,.469,.391,.036,f,-1.31]]),l(5265239,[[-.241,.225,.229,.034,f,-1.31],[-.234,.215,.218,.029,f,-1.31]]);for(let p of dt)u(f+p*.075,-.234,-1.31,.014);for(let p of dt){r(ct,f+p*.159,-.241,-1.295,.053,.006,.234);for(let x=0;x<7;x++)r(Ye,f+p*.159,-.235,-1.393+x*.032,.048,.01,.017,-.19)}r(Ye,f,-.231,-1.31,.067,.01,.155),r(jt,f,-.225,-1.31,.009,.004,.116),r(ct,f,-.381,-1.063,.469,.176,.039),r(jt,f,-.381,-1.04,.432,.151,.021),c(f,-.381,-1.029,.391,.111),r(5265239,f,-.28,-1.085,.531,.042,.247),r(ct,f-.278,-.388,-1.283,.019,.148,.279);for(let p of[-.29,-.464]){o(5328707,[f-.287,p,-1.438],[f-.296,p,-1.085],.012,.012,8);for(let x of[-1.37,-1.164])r(Ye,f-.294,p,x,.031,.033,.016)}r(jt,f-.181,-.503,-1.064,.074,.065,.092),o(7761231,[f-.179,-.503,-1.047],[f-.179,-.503,-.988],.03,.025,8),d([[f-.179,-.503,-.989],[.658,-.529,-.963],[.584,-.56,-.985],[.542,-.562,-1.131],[.532,-.561,-1.285]],.012);for(let p=0;p<8;p++)r(Ye,f-.29,-.381,-1.401+p*.034,.023,.144,.013,-.19);r(Ye,f-.292,-.385,-1.113,.021,.146,.05);for(let p of[-.334,-.437])o(ct,[f-.3,p,-1.113],[f-.307,p,-1.113],.018),o(Pt,[f-.307,p,-1.113],[f-.315,p,-1.113],.012,.012,6);for(let p of dt){for(let x=0;x<4;x++){let m=f+p*.188,g=-1.439+x*.078;u(m,-.242,g,.012)}r(ct,f+p*.152,-.381,-1.013,.013,.114,.02)}for(let p of dt)r(Ye,f+p*.252,-.39,-1.065,.04,.229,.124),o(Pt,[f+p*.25,-.441,-1.01],[f+p*.25,-.441,-.991],.017,.017,6);for(let p=0;p<3;p++){let x=-.826-p*.235,m=-1.47-p*.045;l(ct,[[-.649,.228,.249,.014,x,m],[-.456,.219,.228,.021,x,m]]),r(jt,x,-.516,m+.114,.201,.102,.016),c(x,-.512,m+.123,.175,.076),l(5265239,[[-.466,.229,.288,.015,x,m],[-.446,.229,.288,.015,x,m],[-.434,.21,.258,.013,x,m]]);for(let g of dt)r(Ye,x+g*.098,-.515,m+.126,.013,.119,.036),u(x+g*.073,-.434,m+.069,.009);r(Pt,x,-.448,m+.144,.186,.004,.003),r(4278596,x,-.431,m-.025,.148,.008,.052)}for(let p=0;p<2;p++){let x=-.629-p*.034;d([[x,-.549,-1.49],[x,-.539,-1.34],[x,-.533,-1.143],[x-.098,-.57,-1.025],[x-.194,-.604,-.949]],.014)}d([[.579,-.491,-1.294],[.527,-.465,-1.237],[.503,-.451,-1.153],[.55,-.465,-1.029],[.65,-.541,-.976]],.013),o(5859682,[.55,-.491,-1.294],[.604,-.491,-1.294],.028,.03,8),o(Ye,[.588,-.491,-1.294],[.63,-.491,-1.294],.037,.037,6),r(ct,-.65,-.584,-1.247,.139,.056,.073);for(let p=0;p<2;p++)a(Pt,-.69+.08*p,-.548,-1.247,.014,.015,6)});t.add(n);let i=r1(t,!0,7962228,0,-.888,-1.943);return t.traverse(r=>{r.castShadow=!1}),{root:t,muzzle:i.muzzle,update(r,o,a){t.position.y=-.025*a,i.kick(a)}}}var o1={m1:[8816508,5988702,7,2.19],t72:[8620401,6383955,6,1.97],t80:[8095353,5463634,6,2.04],t90:[9539441,6120276,6,2.09],t14:[9673605,6910823,7,2.23]};function u3(s,e,t,n){return ca("wheels"+s,({box:i,rod:r})=>{for(let o of dt){let a=(l,c,u,d,h=16)=>r(l,[o*c,0,0],[o*u,0,0],d,d,h);a(jt,1.288,1.683,n),a(ct,1.678,1.698,n*.89),a(e,1.695,1.712,n*.82),a(t,1.71,1.728,n*.641),a(e,1.72,1.759,n*.337,10),a(Ye,1.753,1.772,n*.155,8),s==="m1"&&(a(4669496,1.755,1.781,n*.229,12),a(9341303,1.781,1.802,n*.17,10),a(t,1.802,1.809,n*.113,8));for(let l=0;l<8;l++){let c=l*la/4,u=Math.sin(c)*n*.491,d=Math.cos(c)*n*.491;i(ct,o*1.732,u,d,.019,.062,.052,-c),s==="m1"&&(i(Pt,o*1.75,u,d,.026,.033,.03,-c),i(3749938,o*1.715,Math.sin(c+.39)*n*.733,Math.cos(c+.39)*n*.733,.02,.051,.087,-c-.39))}i(zi,o*1.717,-n*.724,0,.015,.055,.032)}})}function f3(s,e,t){return ca("body"+s,({box:n,disc:i,shell:r,rod:o})=>{r(t,[[.32,2.53,5.72,.12],[.96,2.77,7.26,.19],[1.42,2.72,6.22,.17,0,.41]]),r(e,[[1.31,3.43,6.32,.26,0,.21],[1.47,3.31,5.98,.28,0,.34]]);let a=s==="m1"||s==="t14"?-.433:.433;n(t,0,1.221,-3.093,2.4,.127,1.211,a),n(ct,0,.747,-3.494,2.258,.513,.112,-.59);for(let l=0;l<7;l++){let c=(l-3)*.31;n(l%3?t:e,c,.749,-3.552,.295,.452,.069,-.59),n(Ye,c,.907,-3.699,.255,.044,.054)}n(Ye,0,1.024,-3.672,2.293,.042,.06),r(t,[[1.44,.884,.727,.14,0,-2.055],[1.56,.653,.609,.097,0,-2.027]]);for(let l=-1;l<=1;l++)n(ct,l*.194,1.575,-2.27,.187,.124,.165),n(4880509,l*.194,1.586,-2.357,.136,.057,.016);for(let l=0;l<8;l++)for(let c=0;c<3;c++)n((l+c)%5===0?t:e,(l-3.5)*.299,1.12+c*.15,-3.45+c*.317,.284,.096,.334,a);for(let l of dt){let c=1.447*l;if(s==="m1"){for(let h=0;h<3;h++){let f=-3.45+h*.317,p=1.12+h*.15;for(let x=0;x<4;x++){let m=l*(.1495+x*.299);n(4737346,m,p-.011,f-.142,.249,.022,.025,a),n(Ye,m,p+.079,f+.041,.112,.023,.033,a)}}r(ct,[[1.463,.462,.668,.068,l*.823,-2.119],[1.496,.432,.651,.053,l*.823,-2.119]]),r(e,[[1.491,.417,.625,.059,l*.823,-2.119],[1.534,.379,.582,.045,l*.823,-2.119]]);for(let h of dt)n(t,l*.823+h*.127,1.555,-2.292,.061,.049,.161),i(Pt,l*.823+h*.127,1.549,-1.927,.026,.029,6),n(4341045,l*.798+h*.097,.814,-3.73,.052,.13,.072),o(Ye,[l*.798+h*.097,.815,-3.742],[l*.798+h*.097,.815,-3.793],.03,.03,8);o(Ye,[l*.68,1.59,-2.303],[l*.968,1.59,-2.303],.018,.018,8);for(let h=0;h<4;h++)n(t,c-.183+h*.123,.873,-3.713,.025,.35,.026,.096);n(5458490,l*1.708,.169,0,.134,.096,5.364)}n(ct,c,.963,0,.589,.218,5.99),n(jt,c,.132,0,.591,.151,5.43);for(let h of dt){let f=h*2.983;n(jt,c,.457,f,.592,.157,.975,-h*.752),o(ct,[c-.262,.71,f],[c+.262,.71,f],.353,.353,14),o(Ye,[l*1.706,.71,f],[l*1.743,.71,f],.252,.252,12),o(t,[l*1.738,.71,f],[l*1.766,.71,f],.163,.163,8);for(let p=0;p<6;p++){let x=.086+p*.124,m=h*(2.71+p*.131);if(n(Ye,c,x,m,.613,.047,.111,-h*.752),s==="t14"&&h<0)for(let g of dt)n(4277055,c+g*.127,x-.022,m-.021,.229,.037,.098,.752),n(p%3===1?8684406:7368547,c+g*.127,x-.037,m-.035,.208,.018,.033,.752,g*.19),n(7829612,c+g*.281,x-.016,m-.017,.066,.052,.142,.752)}}if(n(t,c,1.204,0,.739,.208,6.946),n(e,c,1.22,-3.41,.749,.128,.62,.36),s==="t14"){r(5132617,[[.702,.528,.064,.031,c,-3.624],[.751,.616,.073,.029,c,-3.653],[1.085,.629,.078,.022,c,-3.665]]),o(Ye,[c-.281,1.047,-3.716],[c+.281,1.047,-3.716],.025,.025,8);for(let h=-2;h<=2;h++){let f=c+h*.09;n(6579804,f,.896,-3.699,.026,.244,.021,-.035,0,-l*.105),h%2===0&&o(t,[f-.032,1.047,-3.716],[f+.032,1.047,-3.716],.033,.033,8)}n(3750451,c,.756,-3.691,.558,.037,.023,-.3)}else n(jt,c,.873,-3.662,.628,.473,.084,.096);n(Ye,c,1.094,-3.718,.635,.048,.046);for(let h of dt)n(t,c+h*.25,.903,-3.704,.042,.372,.039,.096),n(Pt,c+h*.25,1.084,-3.75,.06,.052,.026),o(Ye,[l*.798+h*.088,.818,-3.714],[l*.798+h*.068,.621,-3.719],.03,.033,7);o(Ye,[l*.798-.074,.621,-3.719],[l*.798+.074,.621,-3.719],.034,.034,7),o(Pt,[l*.798-.132,.818,-3.714],[l*.798+.132,.818,-3.714],.036,.036,8);for(let h=0;h<8;h++){let f=(h-3.5)*.824,p=s==="t72"?.478:s==="t14"?.777:.619;if(n(h===6?t:e,l*1.764,1.31-p/2,f,.137,p,.802),n(t,l*1.837,1.253,f,.033,.062,.75),s==="t90"||s==="t80")for(let x of dt)n(h%3===0?t:e,l*1.859,1.048,f+x*.19,.078,.32,.357,0,0,-l*.199);for(let x of dt)n(Ye,l*1.847,1.243,f+x*.294,.029,.092,.08);if(s==="m1"){let x=[7368543,8750194,6909796,7566955][h%4];if(h<6){r(x,[[.722,.088,.728,.029,l*1.854,f],[.808,.133,.782,.035,l*1.862,f],[1.127,.126,.782,.03,l*1.861,f],[1.224,.078,.746,.026,l*1.845,f]]),n(t,l*1.934,.919,f,.018,.039,.68),n(5328192,l*1.877,.711,f,.074,.058,.698);for(let m=0;m<3;m++){let g=(h*13+m*7)%11;n(m===1?8944997:10131593,l*1.945,.931,f-.288+m*.2+g*.009,.005,.009,.028+g*.006)}if(h===2){let m=l*1.928;for(let g of dt)n(zi,m,1.032,f+l*(.105+g*.056),.012,.149,.024),n(zi,m,1.032+g*.077,f+l*.105,.012,.022,.11);n(zi,m,1.106,f-l*.096,.012,.022,.138),n(zi,m,1.03,f-l*.116,.012,.16,.025,-l*.391)}}for(let m of dt)n(ct,l*1.844,1.288,f+m*.252,.081,.084,.133),o(Ye,[l*1.866,1.319,f+m*.252-.071],[l*1.866,1.319,f+m*.252+.071],.028,.028,7),h<6&&o(Pt,[l*1.925,1.056,f+m*.29],[l*1.946,1.056,f+m*.29],.025,.025,6);h>5&&n(ct,l*1.842,.803,f,.015,.064,.688)}if(h===6){let x={m1:2,t72:1,t80:2,t90:3,t14:4}[s];for(let m=0;m<x;m++)n(s==="m1"?zi:12885337,l*1.841,1.047,f-.242+m*.137,.018,.287,.076)}}if(n(ct,c,1.314,-3.562,.454,.212,.264),n(Kg,c,1.314,-3.702,.262,.104,.022),n(e,c,1.431,-3.591,.489,.041,.346),s==="t14"){for(let h of dt){let f=c+h*.192;o(t,[f,1.214,-3.67],[f,1.422,-3.794],.025,.018,6),o(Pt,[f,1.422,-3.794],[f,1.451,-3.564],.016,.013,6)}o(Pt,[c-.204,1.422,-3.794],[c+.204,1.422,-3.794],.017,.017,8),n(Ye,c,1.257,-3.729,.329,.02,.035),n(Ye,c,1.309,-3.731,.019,.109,.027);for(let h=0;h<4;h++){let f=l*(.1495+h*.299);n(t,f,1.1,-3.593,.268,.035,.046,a),n(Pt,f,1.107,-3.613,.154,.012,.018,a),o(Pt,[f,.9,-3.722],[f,.9,-3.747],.026,.023,6)}n(t,l*1.173,1.318,-3.087,.049,.07,1.093,a);for(let h of dt)n(Ye,l*.67+h*.081,1.316,-3.179,.049,.056,.143,a)}n(ct,c,1.149,3.478,.413,.213,.174);for(let h of dt)n(Ye,c+h*.148,1.309,-3.716,.024,.191,.035),n(jg,c+h*.089,1.167,3.567,.155,.081,.042);n(jt,c,.811,3.393,.571,.476,.056,-.14),n(t,c,1.436,2.846,.522,.164,.847),n(e,c,1.551,2.846,.558,.069,.877);for(let h of dt)n(ct,c,1.534,2.846+h*.258,.568,.129,.061);n(ct,l*.649,1.047,3.624,1.126,.47,.145);let u=s==="m1"?11:6;for(let h=0;h<u;h++)n(h%3?Ye:t,l*.646,.866+h*.414/u,3.706,1.063,.17/u,.089,.36);if(s==="m1"){for(let h of dt)n(t,l*.646+h*.374,1.045,3.757,.024,.431,.046);n(jt,l*1.441,.904,3.526,.461,.24,.044),n(t,l*1.444,1.244,3.597,.432,.024,.165);for(let h=-2;h<=2;h++)n(Ye,l*1.444+h*.075,1.166,3.596,.012,.133,.017);n(14849102,l*1.653,1.17,3.578,.045,.064,.021);for(let h of dt)n(Ye,l*1.45+h*.166,.856,3.478,.044,.39,.056,-.14);n(Ye,l*1.45,.702,3.456,.434,.049,.044)}for(let h=0;h<4;h++){let f=l*(.224+h*.272);n(t,f,1.364,3.595,.235,.115,.082),o(Pt,[f,1.365,3.63],[f,1.365,3.666],.038,.038,6)}for(let h=0;h<9;h++){let f=p=>[l*(1.222-p*.135),.932-.293*Math.sin(p*la/18),3.785];if(s==="m1")for(let p=0;p<3;p++){let x=m=>{let[g,_,v]=f(m),y=p*2*la/3+l*m*1.48;return[g,_+.026*Math.cos(y),v+.026*Math.sin(y)]};o(p===1?7564121:Ye,x(h),x(h+1),.022,.022,6)}else o(Ye,f(h),f(h+1),.033)}n(t,l*1.194,.965,3.736,.149,.211,.12),o(Pt,[l*1.113,.979,3.808],[l*1.272,.979,3.808],.034),o(t,[l*.798,.818,-3.473],[l*.798,.818,-3.721],.084),n(ct,l*.57,1.487,2.68,.926,.042,1.151);let d=s==="m1"?22:12;for(let h=0;h<d;h++)n(h%4?t:Ye,l*.57,1.524,2.177+h*1.092/d,.943,.047,.588/d,.38);if(s==="m1"){for(let h=-2;h<=2;h++)n(Ye,l*.57+h*.231,1.561,2.686,.017,.028,1.135);for(let h of dt)n(t,l*.57,1.548,2.68+h*.563,.956,.069,.043),n(ct,l*1.421,1.596,2.846+h*.279,.482,.038,.037);l>0&&r(Ye,[[1.46,.176,1.12,.025,0,2.702],[1.57,.131,1.051,.026,0,2.702]]);for(let h=0;h<4;h++){let f=2.21+h*.32;i(ct,l*1.082,1.483,f,.039,.026,8),i(Pt,l*1.082,1.506,f,.025,.019,6)}for(let h=0;h<3;h++){let f=-2.38+h*1.78;n(t,l*1.571,1.46,f,.257,.086,1.58);for(let p of dt)n(Ye,l*1.586,1.506,f+p*.604,.227,.03,.048)}}if(s==="t72"||s==="t80"){o(t,[l*.128,1.232,3.63],[l*1.2,1.232,3.63],.255);for(let h of[.314,1.021])o(ct,[l*h,1.232,3.63],[l*(h+.054),1.232,3.63],.264)}}i(ct,0,1.505,0,1.217,.095,24)})}function d3({shell:s,box:e,disc:t,rod:n,pack:i,topPanel:r},o,a){let l=(d,h,f)=>{t(ct,d,.408,h,f+.041,.09,24),t(a,d,.466,h,f+.025,.049,24),t(jt,d,.498,h,f,.022,24),t(o,d,.516,h,f-.019,.033,24);for(let p of dt)e(Ye,d+p*.082,.556,h+.077,.029,.052,.027),e(a,d+p*.151,.544,h-.22,.074,.069,.132),n(Ye,[d+p*.151-.055,.577,h-.216],[d+p*.151+.055,.577,h-.216],.028,.028,8);n(Pt,[d-.102,.58,h+.077],[d+.102,.58,h+.077],.013,.013,8)};l(-.615,.316,.321),l(.527,.232,.342);for(let d=-3;d<=3;d++){let h=d*.442,f=.527+Math.sin(h)*.37,p=.232+Math.cos(h)*.37;e(a,f,.514,p,.155,.112,.093,0,h),e(Oi,f+.049*Math.sin(h),.522,p+.049*Math.cos(h),.115,.045,.014,0,h),e(Ye,f,.572,p,.154,.016,.115,0,h)}let c=.748,u=-.556;t(ct,c,.437,u,.31,.139,24),t(o,c,.513,u,.289,.075,24),t(Ye,c,.562,u,.242,.033,24),t(jt,c,.593,u,.211,.039,24),s(a,[[.61,.462,.414,.098,c,u],[.706,.524,.481,.105,c,u],[.923,.484,.482,.088,c,u-.01],[.982,.382,.411,.058,c,u-.025]]),e(ct,c,.799,u-.24,.346,.24,.053);for(let d of dt)n(Ye,[c+d*.079,.802,u-.263],[c+d*.079,.802,u-.292],.077,.075,16),n(Oi,[c+d*.079,.802,u-.293],[c+d*.079,.802,u-.298],.056,.056,16),e(o,c+d*.213,.805,u-.093,.042,.274,.466,.08);e(o,c,.948,u-.142,.464,.036,.427,.09),e(ct,c,.783,u+.239,.286,.146,.021);for(let d=0;d<5;d++)e(Ye,c,.73+d*.027,u+.252,.268,.012,.034,.3);t(a,-.933,.423,-.147,.24,.123,20),t(ct,-.933,.509,-.147,.19,.067);for(let d of dt)e(a,-.933+d*.096,.646,-.178,.034,.264,.199,.21),n(Ye,[-.933+d*.099,.717,-.192],[-.933+d*.137,.717,-.192],.055,.055,10),e(o,-.933+d*.158,.768,-.398,.211,.251,.038,.2,-d*.24);e(ct,-.933,.744,-.193,.13,.135,.637),e(Ye,-.933,.821,-.235,.095,.037,.368),e(a,-1.151,.672,-.153,.204,.256,.334),e(o,-1.151,.801,-.153,.228,.031,.357),e(9863516,-1.044,.779,-.214,.123,.045,.082),n(ct,[-.933,.744,-.494],[-.933,.744,-1.504],.044,.024,12);for(let d=0;d<8;d++)n(Ye,[-.933,.744,-.52-d*.044],[-.933,.744,-.543-d*.044],.051,.05,8);n(Ye,[-.933,.744,-1.49],[-.933,.744,-1.602],.038,.035,10),e(ct,-.124,.393,-.687,.573,.053,.744),r(7,-.124,.421,-.687,.514,.689);for(let d of dt)e(a,-.124+d*.145,.43,-.687,.022,.02,.728);e(a,.024,.436,.226,.315,.117,.53),r(8,.024,.497,.226,.301,.516),s(a,[[-.314,2.468,.963,.166,0,1.694],[-.112,2.873,1.159,.187,0,1.689],[.333,2.66,1.157,.144,0,1.656]]);for(let d=-1;d<=1;d++){let h=d*.672;e(ct,h,.391,1.251,.656,.038,.907),s(o,[[.402,.637,.886,.05,h,1.251],[.441,.591,.84,.044,h,1.251]]);for(let f of dt)e(a,h+f*.209,.454,1.585,.126,.03,.106),t(Pt,h+f*.209,.476,1.585,.025,.022,6),e(Ye,h+f*.194,.452,.896,.114,.026,.045)}e(ct,0,-.207,2.332,2.643,.071,.493);for(let d=0;d<10;d++)e(Ye,(d-4.5)*.273,-.15,2.568,.024,.119,.021);for(let d of[-.124,.112,.303])n(Ye,[-1.363,d,2.574],[1.363,d,2.574],.021,.021,8);for(let d=-3;d<=3;d++)n(a,[d*.441,-.226,2.563],[d*.441,.313,2.563],.019,.019,8);i(3,-.993,.081,2.352,.668,.555,.486,-.067),i(4,-.372,.033,2.367,.558,.466,.45,.024),i(5,.114,.089,2.369,.412,.559,.459,-.05),i(2,.803,.078,2.366,.956,.514,.434,.073),i(0,-.579,.417,2.065,1.226,.255,.397,-.026);for(let d of[-1.006,-.224])e(4603441,d,.544,2.065,.057,.027,.331),e(4603441,d,.446,2.237,.057,.199,.029),e(9535322,d,.469,2.254,.073,.041,.017);for(let d of dt){let h=1.625*d;for(let p of[-.139,.168,.309])n(Ye,[d*1.337,p,2.573],[h,p,1.936],.021,.021,8),n(Ye,[h,p,1.936],[h,p,.807],.021,.021,8);for(let p=0;p<4;p++)n(a,[h,-.165,.832+p*.362],[h,.313,.832+p*.362],.018,.018,7);i(d<0?6:1,d*1.465,.137,1.549,.37,.569,.85,.022*d),i(d<0?4:5,d*1.551,.122,.882,.334,.47,.447,-d*.06);for(let p of[1.312,1.771])e(ct,d*1.652,.172,p,.019,.428,.052),e(4999225,d*1.461,.416,p,.333,.03,.054),e(9602666,d*1.668,.233,p,.032,.057,.075);let f=d*1.159;t(ct,f,.368,1.862,.086,.118),t(Ye,f,.44,1.862,.056,.041);for(let p=0;p<5;p++)t(a,f,.476+p*.021,1.862,.043-p*.003,.015,8);n(ct,[f,.552,1.862],[f+d*.162,d>0?1.941:1.633,2.11],.012,.005,6),s(o,[[-.328,.937,1.313,.208,d*1.089,-1.06],[-.086,1.168,1.569,.224,d*1.076,-1.099],[.051,1.151,1.537,.217,d*1.077,-1.091],[.358,.909,1.251,.178,d*1.014,-.955]]),e(a,d*1.07,.194,-1.765,.697,.353,.059,.667),e(8421232,d*1.07,.195,-1.793,.654,.316,.034,.667),e(ct,d*1.07,-.032,-1.88,.704,.038,.029);for(let p of dt){let x=d*1.07+p*.251;e(Ye,x,.094,-1.881,.086,.046,.053,.667),n(Pt,[x,.094,-1.886],[x,.105,-1.906],.025,.025,6),n(Ye,[x,.297,-1.723],[x,.312,-1.746],.022,.022,6)}e(a,d*1.65,-.025,-1.04,.056,.202,.661);for(let p=0;p<3;p++){let x=-.47+p*.431;s(p===1?a:o,[[-.294,.275,.416,.046,d*1.571,x],[-.05,.32,.422,.047,d*1.605,x],[.189,.264,.412,.038,d*1.571,x],[.318,.195,.392,.039,d*1.488,x]]),e(Ye,d*1.752,-.051,x,.021,.037,.391);for(let m of dt)n(Pt,[d*1.698,.133,x+m*.143],[d*1.723,.133,x+m*.143],.021,.021,6)}for(let p=0;p<5;p++){let x=-1.053+p*.127;n(ct,[d*1.397,.141,x],[d*1.684,.407,x-.147],.061,.062,10),n(Ye,[d*1.68,.405,x-.146],[d*1.7,.427,x-.158],.067,.066,10)}for(let p=0;p<5;p++){let x=.056+p*.341;t(Ye,d*1.162,.385,x,.033,.029,8),t(Pt,d*1.162,.408,x,.018,.017,6)}e(a,d*1.216,.382,.375,.097,.056,.826);for(let p of[.134,.624])n(Ye,[d*1.207,.389,p],[d*1.207,.485,p],.014,.014,7);n(Pt,[d*1.207,.485,.134],[d*1.207,.485,.624],.014,.014,7)}}function p3(s,e,t,n){let i=s==="m1",r=s==="t14",o=s==="t72"||s==="t80";return ca("tower"+s,a=>{let{shell:l,box:c,disc:u,rod:d}=a,h=r?.466:i?.38:.345;if(u(t,0,1.605-n,0,1.267,.15,24),o){d(t,[0,1.6-n,0],[0,-.036,0],1.336,1.451,24),d(e,[0,-.036,0],[0,h,0],1.453,.978,24);for(let m of dt)for(let g=0;g<8;g++){let _=.341+g*.224;for(let v=0;v<(s==="t80"?2:1);v++){let y=1.466-v*.112;c(g%4===2?t:e,m*y*Math.sin(_),-.053+v*.226,-y*Math.cos(_),.312,.291,.384,.35,-m*_),c(Ye,m*(y+.193)*Math.sin(_),-.093+v*.226,-(y+.193)*Math.cos(_),.282,.068,.024,.35,-m*_),v===0&&g<6&&c(t,m*y*Math.sin(_),.152,-y*Math.cos(_),.302,.086,.306,.54,-m*_)}}}else if(r){l(ct,[[1.58-n,2.22,2.77,.396],[-.21,2.524,3.165,.556],[.348,1.6,2.793,.36]]),l(e,[[-.29,2.694,3.314,.562],[-.071,2.71,3.358,.576],[h,1.862,2.753,.395,0,.109]]);for(let m of dt){c(ct,m*1.094,.217,-.443,.067,.199,.821,0,0,m*.62),l(t,[[-.525,.715,1.011,.151,m*.777,-.971],[-.301,.973,1.35,.214,m*.855,-1.065]]),l(e,[[-.281,.98,1.344,.199,m*.856,-1.081],[-.118,1.054,1.408,.237,m*.894,-1.105],[-.067,1.031,1.384,.226,m*.884,-1.103],[.39,.655,.954,.162,m*.717,-.91]]),c(Pt,m*.824,-.093,-1.811,.499,.026,.026,.24),c(t,m*.819,-.209,-1.797,.612,.076,.046,.264);for(let g of dt){let _=m*(.824+g*.234);d(Pt,[_,-.207,-1.815],[_,-.207,-1.844],.022,.022,6)}c(t,m*.776,.187,-1.6,.489,.221,.112,.728,-m*.104),c(ct,m*.776,.202,-1.657,.402,.148,.066,.728,-m*.104),c(Oi,m*.776,.211,-1.685,.336,.101,.039,.728,-m*.104),c(8692896,m*.776,.25,-1.67,.314,.014,.019,.728,-m*.104),c(Ye,m*.776,.292,-1.617,.49,.029,.182,.12,-m*.104),c(t,m*.769,.215,-1.709,.027,.144,.032,.728,-m*.104),c(Ye,m*.367,.016,-1.827,.046,.591,.051,.102);for(let g of dt)d(Pt,[m*.366,g*.215,-1.828],[m*.366,g*.215,-1.877],.029,.029,6)}}else if(i)l(t,[[1.559-n,2.531,3.285,.396,0,.125],[-.109,3.343,3.927,.629,0,.184],[.021,3.338,3.973,.637,0,.188],[.342,2.885,3.474,.467,0,.239]]),l(e,[[.333,2.837,3.328,.414,0,.228],[.38,2.736,3.18,.372,0,.23]]);else{l(t,[[1.551-n,3.09-.45,3.327,.422,0,.151],[-.094,3.09,3.949,.712,0,.187],[h,3.09-.461,3.361,.531,0,.277]]);for(let g of dt){c(e,g*.994,.017,-1.319,1.317,.628,.841,.314,-g*.397),c(t,g*.974,.313,-1.196,1.262,.066,.737,.314,-g*.397);for(let _=0;_<5;_++)c(e,g*(.526+_*.223),.117,-1.814+_*.091,.204,.492,.202,.53,-g*.397);c(e,g*(3.09/2-.128),-.015,.37,.288,.585,1.836);for(let _=0;_<3;_++)c(t,g*(3.09/2+.018),.045,-.208+_*.58,.049,.391,.531)}}if(c(ct,0,-.002,-1.366,.804,.75,.917),c(e,0,-.011,-1.566,.676,.638,.797,.107),d(jt,[0,0,-1.776],[0,0,-2.073],.33,.246,16),i){d3(a,e,t);return}let f=o?1.353:r?1.536:2.004;c(t,0,-.017,f,2.261,.562,.638);for(let m=0;m<5;m++)c(e,(m-2)*.445,.01,f+.114,.428,.489,.495),c(ct,(m-2)*.445,.012,f+.364,.071,.451,.014),c(Ye,(m-2)*.445,.174,f+.39,.134,.066,.038);for(let m of[-.21,.128,.318])c(Ye,0,m,f+.453,2.452,.039,.036);for(let m=-3;m<=3;m++)c(t,m*.398,.056,f+.439,.038,.573,.058);if(!o)for(let m=0;m<3;m++){let g=(m-1)*.582;c(ct,g,h+.012,1.204,.567,.049,.726),c(e,g,h+.044,1.204,.532,.029,.68);for(let _ of dt)c(Ye,g+_*.194,h+.067,1.405,.085,.036,.139)}for(let m of dt){let g=m*(r?1.16:1.45);l(t,[[.006,.461,.742,.042,g*.907,f-.45],[.354,.42,.665,.045,g*.907,f-.45]]),c(e,g*.907,.374,f-.45,.459,.055,.71);for(let _ of dt)c(ct,g*.907,.209,f-.45+_*.215,.468,.404,.052);d(Ye,[g*.84,.31,f-.095],[m*1.209,.31,f+.455],.022,.022,6),o&&(c(t,m*1.244,.25,.447,.411,.289,.864,0,m*.265),c(e,m*1.235,.398,.447,.425,.05,.882,0,m*.265));for(let _=0;_<4;_++){let v=-.741+.149*_;d(ct,[g*.93,.011,v],[g*1.139,.312,v-.135],.069),d(Ye,[g*1.137,.31,v-.134],[g*1.152,.332,v-.143],.074)}if(d(t,[m*.939,.216,f],[m*1.003,.561,f],.042,.025),d(ct,[m*1.003,.555,f],[m*1.151,m>0?1.888:1.399,f+.233],.013,.006,5),!r){u(ct,m*.565,h,.239,.404,.102),u(e,m*.565,h+.072,.239,.364,.079),c(Ye,m*.565,h+.133,.239,.225,.067,.042);for(let _=0;_<5;_++){let v=(_-2)*.612;c(ct,m*.565+Math.sin(v)*.333,h+.151,.239+Math.cos(v)*.333,.154,.095,.083,0,v),c(Oi,m*.565+Math.sin(v)*.378,h+.157,.239+Math.cos(v)*.378,.115,.049,.012,0,v)}}}let p=r?.369:.611;u(t,p,h+.163,-.443,.262,.33,12),c(e,p,h+.381,-.443,.456,.32,.422),c(ct,p,h+.381,-.658,.379,.239,.045),c(Oi,p,h+.383,-.687,.31,.162,.023),c(t,p,h+.554,-.461,.487,.048,.512);for(let m of dt)c(Ye,p+m*.197,h+.395,-.675,.036,.278,.088),c(t,p+m*.233,h+.362,-.442,.029,.153,.242);if(c(Ye,p,h+.39,-.709,.022,.191,.028),c(8690588,p,h+.454,-.698,.302,.018,.008),r){for(let m of dt){let g=p+m*.082,_=m<0?.081:.06;d(Ye,[g,h+.38,-.698],[g,h+.38,-.737],_,_,12),d(ct,[g,h+.38,-.738],[g,h+.38,-.754],_*.87,_*.87,12),d(Oi,[g,h+.38,-.755],[g,h+.38,-.763],_*.7,_*.64,12),c(10139055,g-.012,h+.401,-.766,_*.47,.011,.008)}c(t,-.571,h+.382,.214,.149,.21,.188)}let x=h+(r?.574:.374);u(ct,-.571,h+.193,.237,.125,.348),c(t,-.571,x,.184,.207,.187,.731),c(e,-.782,x-.046,.196,.253,.312,.367),c(Ye,-.79,x+.119,.196,.274,.042,.392),c(ct,-.57,x+.153,.216,.157,.126,.226),c(Oi,-.57,x+.156,.098,.114,.073,.015),d(ct,[-.571,x,-.171],[-.571,x,-1.235],.046,.029,8),d(Ye,[-.571,x,-1.233],[-.571,x,-1.346],.047,.047,8)})}function Ju(s="m1"){let[e,t,n,i]=o1[s],r=new $u,o=new $u;o.position.y=i,o.add(p3(s,e,t,i)),r.add(f3(s,e,t),o);let a=n===6?.423:.37,l=Array.from({length:n},(h,f)=>{let p=u3(s,e,t,a);return p.position.set(0,a+.06,4.65*(f/(n-1)-.5)),r.add(p),p}),c=r1(o,!1,e,0,0,-1.928),u=ca(s==="m1"?"shoesm1":"shoes",({box:h})=>{for(let f of dt)for(let p=-14;p<=14;p++)h(Ye,f*1.447,.039,p*.18,.623,.078,.136),s==="m1"&&(h(5131074,f*1.764,.077,p*.18,.052,.099,.157),h(4341558,f*1.723,.03,p*.18,.119,.06,.165),h(Pt,f*1.792,.079,p*.18,.016,.049,.056))});r.add(u);let d=[];return r.traverse(h=>{h.material===vp()[2]&&d.push(h)}),{root:r,turret:o,muzzle:c.muzzle,update(h,f,p,x,m){u.position.z=(u.position.z+f*h)%.18;for(let g of l)g.rotation.x-=f*h/a;c.kick(p,m);for(let g of d)g.visible=x<1}}}var a1=window.ironPack.image("fx.webp");var l1=window.ironPack.image("combustion.webp");var c1=!1,Xe=Math.random,Mp=Math.PI*2,bp=new L(0,1,0),Sp=9800831,h1=16747301,Ku=16768913;function u1(s,e,t,n,i){let r=t==="port"||t==="tunnel",o=t==="snow",a=r?11255752:o?15135226:t==="dunes"?13740919:Sp,l=new tn,c=new Li(i).load(a1),u=new Tt,d=new He,h=new L,f=e?new Li(i).load(l1):null;f&&(f.colorSpace=Vt),c.colorSpace=Vt,s.add(l);let p=e?384:168;function x(H,K,Se=!0){let Re=new Tn(H,K,p);return Re.instanceMatrix.setUsage(Tc),Re.frustumCulled=!1,Re.count=0,Se&&(Re.setColorAt(0,d),Re.instanceColor.setUsage(Tc)),l.add(Re),Re}function m(H){let K=H!==2,Se=e&&(H===1||H===2),Re=new Ut({map:Se?f:c,transparent:!0,depthWrite:!1,fog:!K,blending:K?fi:Ii,toneMapped:!K});Re.customProgramCacheKey=()=>(K?"incandescent":"smoke")+(Se?"-atlas":""),Re.onBeforeCompile=k=>{k.vertexShader=`attribute float opacityFactor; varying float fade;
`+k.vertexShader.replace("#include <begin_vertex>",`fade=opacityFactor;
#include <begin_vertex>`),k.fragmentShader=`varying float fade;
`+k.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=fade;
#include <opaque_fragment>`),Se&&(k.vertexShader=`attribute vec2 tileOrigin;
`+k.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=tileOrigin+(vMapUv*.968+.016)/3.;`)),K||(k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`
        float vapor=texture2D(map,vMapUv).r;
        float soot=1.-smoothstep(.052,.16,diffuseColor.r);
        diffuseColor.a*=smoothstep(.001,mix(.31,.085,soot),vapor);
        diffuseColor.rgb*=.55+vapor*1.45;
      `))};let A=new qt(1,1),S=A.attributes.uv;if(Se)A.setAttribute("tileOrigin",new Wn(new Float32Array(p*2),2));else for(let k=0;k<S.count;k++)S.setXY(k,H%2*.5+.006+S.getX(k)*.488,(H<2?.506:.006)+S.getY(k)*.488);A.setAttribute("opacityFactor",new Wn(new Float32Array(p),1));let q=x(A,Re);return q.renderOrder=K?5:4,q}let g=m(2),_=m(1),v=m(0),y=m(3),w=x(new Jt,new Lt({roughness:.87})),T=x(new Jt,new Ut({toneMapped:!1})),E=[g,_,v,y,w,T],R={value:0},M=[],b=new WeakMap,P,V,W,Q;if(e){let Re=function(A,S,q,k){A.setAttribute("opacityFactor",new Wn(new Float32Array(p),1));let N=new Wt({transparent:!0,depthWrite:!1,blending:k?fi:Ii,uniforms:{field:{value:P},clock:R},polygonOffset:!k,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
          attribute float opacityFactor;
          uniform float clock;
          varying float fade;
          varying vec2 st;
          varying vec3 pos,base;
          void main(){
            st=uv;fade=opacityFactor;base=instanceMatrix[3].xyz;
            vec4 world=instanceMatrix*vec4(position,1.);
            ${S}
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
          }`}),X=x(A,N,!c1);return X.renderOrder=k?5:2,E.push(X),X},H=[new Jt(1.02,.105,.632),new Jt(.417,.092,.632).rotateZ(-.31).translate(.689,-.061,0),new Xn(.064,.064,.641,8).rotateX(Math.PI/2).translate(-.499,.024,0)];for(let A of[-1,1]){H.push(new Jt(.814,.045,.055).translate(.02,.066,A*.224));for(let S of[-.34,.365])H.push(new Xn(.033,.033,.033,6).translate(S,.104,A*.224))}let K=Ic(H);for(let A of H)A.dispose();Q=x(K,new Lt({roughness:.59,metalness:.48})),Q.name="shed-armour",E.push(Q);let Se=Uint8Array.from({length:16384},()=>Xe()*256);P=new wn(Se,128,128,kr),P.wrapS=P.wrapT=Nn,P.magFilter=P.minFilter=Xt,P.needsUpdate=!0,V=Re(new Xn(1,1,1,16,7,!0).translate(0,.5,0),`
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
    `,!0),V.name="wreck-plumes",W=Re(new qt(1,1).rotateX(-Math.PI/2),"",`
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
    `,!1)}function me(H,K){let Se=n[Math.round(K/9)+10]?.[Math.round(H/9)+10];return Se==="."||Se==="F"}function oe(H,K,Se,Re,A,S,q){M.length>=p&&M.shift(),M.push({x:H,z:K,yaw:Se,width:Re,length:A,opacity:S,life:q,age:0})}function Ae(H){let K=b.get(H);if(!K){K={x:H.x,z:H.z},b.set(H,K);return}let Se=H.x-K.x,Re=H.z-K.z,A=Math.hypot(Se,Re);if(A<1.28)return;let S=Math.atan2(Se,-Re);if(A<3)for(let q of[-1,1]){let k=(H.x+K.x)/2+q*1.57*Math.cos(S),N=(H.z+K.z)/2+q*1.57*Math.sin(S);me(k+Se*.5,N+Re*.5)&&me(k-Se*.5,N-Re*.5)&&oe(k,N,S,.71,A+.045,o?.38:t==="dunes"?.34:r?.16:.23,o?19:r?7:13)}K.x=H.x,K.z=H.z}let te=Array.from({length:e?3:1},()=>{let H=new Yn(16746296,0,18,1.75);return l.add(H),H}),Y=e?new Yn(16738076,0,11,1.8):null;Y&&l.add(Y);let le=0,Be=0,ke=[],it=[];function Ke(H,K,Se,Re){let A=te[le++%te.length];A.position.set(H,K,Se),A.intensity=Re}function Ve(H,K,Se,Re,A,S,q,k,N,X,O=1,G=0){ke.length>=p*2&&ke.shift();let de={mesh:H,x:K,y:Se,z:Re,vx:A,vy:S,vz:q,size:k,life:N,tint:X,alpha:O,gravity:G,age:0,angle:Xe()*Mp};return e&&H===g&&(de.tile=Se<.42?Xe()<.69?6:7:N>1.5?Xe()<.5?3:4:Xe()<.5?5:8),e&&H===_&&(de.tile=Math.floor(Xe()*3)),ke.push(de),de}function ge(H,K){let Se=e?H:Math.ceil(H*.54);for(let Re=0;Re<Se;Re++){let A=Mp*(Re+Xe())/Se;K(Math.sin(A),Math.cos(A))}}function Z(H,K){let{x:Se,y:Re,z:A}=K,S=H.pitch??0,q=Math.cos(S),k=Math.sin(H.yaw)*q,N=Math.sin(S),X=-Math.cos(H.yaw)*q,O=H.player?K.clone():null;Ke(Se,Re,A,365);let G=Ve(v,Se,Re,A,k*.8,N*.8,X*.8,3.1,.11,16777215,.91);Ve(y,Se,Re,A,k*2,.3+N*2,X*2,3.8,.16,16764810,.46),H.player&&(ke.at(-1).own=!0,ke.at(-2).own=!0);for(let de=0;de<5;de++){let xe=.31+de*.72,Me=Ve(v,Se+k*xe,Re+N*xe,A+X*xe,k*23,N*23+Xe()*.84,X*23,1.12-de*.104,.068+de*.012,16773079,1.13-de*.16);Me.jet=!0,O&&(Me.core=de+1)}for(let de of[-1,1])for(let xe=0;xe<(e?6:3);xe++){let Me=de*(.18+Xe()*.53),Ne=.24+Xe()*.87,Qe=Se+k*Ne-X*Me,je=A+X*Ne+k*Me,qe=de*(11+Xe()*14),lt=Ve(v,Qe,Re+N*Ne+Xe()*.25-.125,je,k*6-X*qe,N*6+Xe()*4-1.8,X*6+k*qe,.87+Xe()*.81,.072+.094*Xe(),xe%2?16750402:16764551,.37);lt.jet=!0,O&&(lt.side=!0),Ve(g,Qe,Re+N*Ne+Xe()*.38-.18,je,k*3-X*qe*.61,N*3+Xe()*1.87,X*3+k*qe*.61,1.32+Xe(),.47+Xe()*.52,r?13818585:12957600,.26)}if(ge(11,(de,xe)=>{let Me=4+Xe()*10;Ve(g,Se,Re,A,k*3+de*4,N*3+Xe()*1.15,X*3+xe*4,1+Xe(),.46+Xe()*.75,13091769,H.player?.17:.34),Ve(T,Se,Re,A,k*15+de*Me,N*15+xe*6,X*15+xe*Me,.022,.19+Xe()*.31,Ku,1,14),Ve(g,Se+de,.18,A+xe,de*9,Xe()*1.6,xe*9,1.5,.63+Xe()*.35,a,.31).groundDust=!0}),O)for(let de=ke.length-1;de>=0;de--){let xe=ke[de];if(xe.groundDust||(xe.origin=O),xe===G)break}}function ee(H){let{x:K,z:Se,kind:Re}=H,A=Re==="explosion",S=Re==="brick",q=Re==="water",k=q||Re==="ground"?.14:A?1.2:H.y??2;if(q||Ke(K,k,Se,A?816:195),A){if(it.push({x:K,z:Se,age:0,next:0,drift:1.1+Xe()*.9}),e&&me(K,Se)){let X=7;for(let O of[-3,0,3])for(let G of[-3,0,3])me(K+O,Se+G)||(X=3.45);oe(K,Se,Xe()*Mp,X,X,-.86,18)}ge(6,(X,O)=>{let G=Ve(e?Q:w,K+X*1.3,1.92+Xe(),Se+O*1.3,X*(3+Xe()*5),5+Xe()*7,O*(3+Xe()*5),.56+Xe()*.43,4.6,Xe()<.5?7366999:4736577,1,14);G.plate=!0,Ve(g,K+X,1.1,Se+O,X*5,4+Xe()*4,O*5,1.93+Xe(),1.74,2697509,.65)});let N=Xe()<.5?-1:1;if(ge(13,(X,O)=>{let G=Xe()*2.4,de=Ve(_,K+X*G,1.29+Xe(),Se+O*G,X*4+N,2.2+Xe()*6,O*4,2.25+Xe()*3.06,.31+Xe()*.59,16764306,.79);e&&(de.angle=.32*X),Ve(w,K+X,2,Se+O,X*13,6+Xe()*10,O*13,.09+Xe()*.21,2.9,3618097,1,19)}),e){let X=Ve(_,K,2.78,Se,N*3,5.9,0,6.94,.66,16774367,.94);X.tile=1,X.angle=-N*.23,Ve(v,K,2.02,Se,0,1.8,0,8.46,.28,16777178,.75),ge(9,(O,G)=>{let de=Ve(g,K+O*2,.41,Se+G*2,O*12,2.4+Xe()*4,G*12,2+Xe()*1.8,.62+Xe()*.54,6904136,.66);de.tile=7})}else Ve(_,K,1.9,Se,0,3,0,7.6,.74,16777215,.97);ge(30,(X,O)=>Ve(g,K+X,.24,Se+O,X*17,.65+Xe(),O*17,2.1+Xe(),.74,a,.45))}q||Ve(y,K,k,Se,0,1,0,A?12:5,.35,16777165,.9),ge(A?42:S?21:15,(N,X)=>{let O=3+Xe()*(A?18:12);Ve(T,K,k,Se,N*O,Xe()*12-2,X*O,q?.047:.032,.2+Xe()*.78,q?13430783:Xe()<.5?Ku:h1,1,19)}),(S||A)&&ge(S?32:19,(N,X)=>{let O=Xe()*7;Ve(w,K+N,k+Xe()*2,Se+X,N*O,Xe()*9,X*O,Xe()*.24+.12,2+Xe()*2,S?Xe()<.5?11429963:8536365:4013627,1,18)}),ge(A?12:6,(N,X)=>{!q&&Xe()<.52&&Ve(_,K+N,k,Se+X,N*6,Xe()*(A?8:3),X*6,A?1.7+Xe()*3:.52+Xe(),A?.25+Xe()*.58:.2,16763785,.64),Ve(g,K,k,Se,N*3,Xe()*(q?9:4),X*3,A?3:1.5,A?3:1.3,q?13494509:S?11965822:A?4539202:Sp,.53,q?10:0)}),(A||S)&&ge(18,(N,X)=>Ve(g,K,.2,Se,N*10,Xe(),X*10,2,1.15,Sp,.32))}function J(H,K,Se=1,Re=0,A=1){if(H.count>=p)return;let S=H.count++;u.updateMatrix(),H.setMatrixAt(S,u.matrix),H.instanceColor&&(d.setHex(K),Re>0&&d.multiplyScalar(1+Re*2.8),(H===_||H===v||H===T)&&d.multiplyScalar(e?H===_?2.62:3.08:1.4),H.setColorAt(S,d));let q=H.geometry.attributes.tileOrigin;q&&q.setXY(S,A%3/3,(2-Math.floor(A/3))/3);let k=H.geometry.attributes.opacityFactor;k&&k.setX(S,Se)}function _e(H,K){let Se=H.hp===1,Re=Math.sin(H.yaw),A=-Math.cos(H.yaw),S=H.x+Re*3.04-A*.956,q=H.z+A*3.04+Re*.956,k=R.value+H.id*.417;H.type==="t14"&&(u.position.set(S,1.384,q),u.quaternion.setFromAxisAngle(bp,-H.yaw),u.rotateX(-Math.PI/2-.433),u.scale.set(Se?.86:.6,Se?.94:.66,1),J(g,2170138,Se?.93:.76,0,3));let N=Se?7:4;for(let X=0;X<N;X++){let O=(k*(Se?.52:.68)+X/N)%1,G=O*O*(.33+Math.max(-4,Math.min(4,H.speed))*.24),de=O*(.36+.19*Math.sin(X+k*3));u.position.set(S-Re*G-A*de,1.48+O*(Se?2.92:2.15),q-A*G+Re*de),u.quaternion.copy(K.quaternion),u.rotateZ(.31*Math.sin(X*2+k)+O*.46);let xe=(.36+O*.93)*(Se?1.18:.93);u.scale.set(xe,xe*1.38,1),J(g,Se?4275513:8815747,Math.sin(Math.PI*O)*(Se?.64:.41),0,3+X%3)}if(Se)for(let X=0;X<3;X++){let O=(k*1.31+X/3)%1;u.position.set(S+.104*Math.sin(X*5+k),1.427+O*O*.53,q+.09*Math.cos(3*X+k)),u.quaternion.copy(K.quaternion),u.scale.setScalar(.038+.132*(1-O)),J(_,16741158,.75*(1-O),0,2)}}function ie(H,K){let Se=Math.min(1,Math.abs(H.speed)/9);if(Se<.1)return;let Re=Math.sin(H.yaw),A=-Math.cos(H.yaw);for(let S of[-1,1]){let q=S*(K?2.27:1.6),k=K?3.68:-Math.sign(H.speed)*2.86,N=H.x+Re*k-A*q,X=H.z+A*k+Re*q,O=S*(1+Xe()*2)*Se;if(Ve(g,N,.26,X,-A*O,Se*(.7+Xe()*1.4),Re*O,(K?.83:1.48)*(.8+Xe()*.5),K?.49:1.34,a,Se*(r?.27:.46)),e&&(r||o))for(let G=0;G<3;G++)Ve(T,N,.18,X,-A*O+Re*H.speed*.59,Se*(2+Xe()*3),Re*O+A*H.speed*.59,.016+Xe()*.012,.32+Xe()*.2,r?8624288:13359331,1,13)}}let Ee=new L,F=new L,he=new L,ve=new ut;function ye(H,K){c1&&(H.clearUpdateRanges(),H.addUpdateRange(0,K*H.itemSize)),H.needsUpdate=!0}function ne(H,K,Se,Re,A,S,q=!1){if(q&&(Ee.set(Math.sin(A.aim),Math.tan(A.pitch??0),-Math.cos(A.aim)).normalize(),he.subVectors(K.position,Re),F.crossVectors(he,Ee),F.lengthSq()<1e-4&&F.copy(bp),F.normalize(),ve.makeBasis(Ee,F,he.crossVectors(Ee,F))),Be-=H,!q&&Be<=0){Be=e?.07:.14,ie(A,!0);for(let k of S)ie(k,!1)}if(Y){let k=it.at(-1);Y.intensity=k?Math.max(0,1-k.age/5)*(86+21*Math.sin(k.age*29)+16*Math.sin(k.age*11)+269*Math.exp(-k.age*5.1)):0,k&&Y.position.set(k.x,2.72,k.z)}for(let k of te)k.intensity*=Math.exp(-H*15);for(let k of E)k.count=0;if(e){R.value+=H,Ae(A);for(let k of S)Ae(k),k.hp>0&&k.hp<k.maxHp&&_e(k,K);for(let k=M.length-1;k>=0;k--){let N=M[k];if(N.age+=H,N.age>=N.life){M.splice(k,1);continue}u.position.set(N.x,.018,N.z),u.rotation.set(0,-N.yaw,0),u.scale.set(N.width,1,N.length),J(W,16777215,N.opacity*(1-ii.smoothstep(N.age,N.life*.58,N.life)))}}for(let k=it.length-1;k>=0;k--){let N=it[k];if(N.age+=H,N.age>6){it.splice(k,1);continue}if(e&&N.age<4.45){let X=1-ii.smoothstep(N.age,1.7,4.45),O=Math.hypot(K.position.x-N.x,K.position.z-N.z),G=X*ii.smoothstep(O,1.8,5.5);for(let de=0;de<3;de++){let xe=de*2.1+N.drift;u.position.set(N.x+Math.sin(xe)*1.02,1.09,N.z+Math.cos(xe)*.81),u.rotation.set(0,xe,0),u.scale.set(1.19,(1.64+2.02*X)*(.9+.15*Math.sin(N.age*4+xe)),1.19),J(V,16777215,G*.8)}}if(!q&&N.age>=N.next){N.next=N.age+(e?.086:.16);let X=N.drift+.65*Math.sin(N.age*4.1),O=Math.max(0,1-N.age/5.6),G=Ve(g,N.x+Xe()-.5,2.19,N.z+Xe()-.5,X,3.1+Xe()*2,Xe()-.5,2.9+Xe()*1.4,3.15,2499361,.96*O);if(G.soot=!0,e&&N.age<4.1){let de=Ve(g,N.x+Xe()*2-1,1.65,N.z+Xe()*2-1,X*.62,3.8+Xe()*1.2,Xe()-.5,1.4+Xe(),1.7,1381396,.81*O);de.soot=!0}if(N.age<3.85)for(let de=0;de<(e?3:1);de++){let xe=N.x+Xe()*2.75-1.375,Me=N.z+Xe()*2.25-1.125;if(!e){let Ne=Ve(_,xe,1.25+Xe()*.58,Me,X*.72,1.6+Xe()*2.25,Xe()-.5,(.74+Xe()*.85)*O,.42+Xe()*.48,Xe()<.55?16750646:16767608,.68*O);Ne.tongue=!0}Ve(T,xe,1.6,Me,X+Xe()*2-1,3+Xe()*5,Xe()*3-1.5,.011+Xe()*.019,.81+Xe()*.55,h1,1,3)}}}for(let k=ke.length-1;k>=0;k--){let N=ke[k],X=N.mesh,O=N.age/N.life;if(O>=1){ke[k]=ke[ke.length-1],ke.pop();continue}if(u.position.set(N.x,N.y,N.z),N.own&&Re&&u.position.copy(Re),X===Q){u.rotation.set(N.angle,N.angle*.75,N.angle*.31),N.grounded&&u.rotation.set(.035,N.angle*.75,-.057);let de=N.size*Math.min(1,(1-O)*5);u.scale.set(de,de,de*(.81+.36*Math.sin(N.life+N.size*7)))}else X===w?(u.rotation.set(N.angle,N.angle*.75,N.angle*.31),u.scale.set(1.7,N.plate?.134:.75,1).multiplyScalar(N.size*Math.min(1,(1-O)*4))):X===T?(h.set(N.vx,N.vy,N.vz),u.scale.set(N.size,Math.max(.08,h.length()*.038)*(1-O),N.size),u.quaternion.setFromUnitVectors(bp,h.normalize())):(u.quaternion.copy(K.quaternion),u.rotateZ(X===v?.04*Math.sin(N.angle):N.angle+O*.8),u.scale.setScalar(N.size*(.78+O*(X===g?2.15:1.1))),X===v&&(u.scale.y*=.62),e&&X===g&&(N.tile===6?(u.quaternion.copy(K.quaternion),u.rotateZ(Math.sin(N.angle)*.13),u.scale.x*=1.54,u.scale.y*=.55):(N.tile===7||N.soot)&&(u.quaternion.copy(K.quaternion),u.rotateZ(Math.sin(N.angle)*.39-.16*O),u.scale.y*=1.22)),e&&X===_&&N.tile===1&&(u.scale.y*=1.3),N.jet&&(h.set(N.vx,N.vy,N.vz).transformDirection(K.matrixWorldInverse),u.quaternion.copy(K.quaternion),u.rotateZ(Math.atan2(h.y,h.x)+Math.sin(N.angle)*.145),u.scale.x*=1.12+Math.hypot(h.x,h.y)*.75,u.scale.y*=.86),N.tongue&&(u.quaternion.copy(K.quaternion),u.rotateZ(-.19+Math.sin(O*6+N.angle)*.23),u.scale.y*=2.14-O,u.scale.x*=.83-O*.55),N.soot&&(N.vx+=H*.82));let G=N.alpha*(1-O);if(q&&N.origin)if(N.own||u.position.sub(N.origin).add(Re),N.core||N.own){let de=N.core||0,xe=de?1.48+O*.81:X===v?1.26:2.56;u.position.copy(Re).addScaledVector(Ee,xe*.5+de*(.48+N.age*3)),u.quaternion.setFromRotationMatrix(ve),u.scale.set(xe,de?.59+.18*de:X===v?.49:1.84,1)}else N.side?(u.position.addScaledVector(Ee,.51),u.scale.multiplyScalar(.72),G*=.7):X===g&&(G*=.65);(N.soot||N.tongue)&&(G*=ii.smoothstep(u.position.distanceTo(K.position),2.3,6)),e&&X===g&&!N.soot&&(G*=ii.smoothstep(u.position.distanceTo(K.position),.71,3.1)),J(X,N.tint,G,N.soot?O:0,N.tile),!q&&(N.age+=H,N.x+=N.vx*H,N.y+=N.vy*H-.5*N.gravity*H*H,N.z+=N.vz*H,N.vy-=N.gravity*H,X===Q?(N.grounded||(N.angle+=H*(4+Math.abs(N.vz))),N.y<N.size*.167&&(N.y=N.size*.167,N.vy=Math.abs(N.vy)*.28,N.vx*=.54,N.vz*=.54,N.vy<1.2&&(N.grounded=!0,N.vx=N.vy=N.vz=N.gravity=0))):X===w&&(N.angle+=H*(Math.abs(N.vx)+Math.abs(N.vz)),N.y<N.size*.45&&(N.y=N.size*.45,N.vy=Math.abs(N.vy)*.24,N.vx*=.55,N.vz*=.55)))}for(let k of Se){let N=k.pitch??0,X=Math.cos(N);h.set(Math.sin(k.yaw)*X,Math.sin(N),-Math.cos(k.yaw)*X),u.position.set(k.x,k.y??2.08,k.z);let O=2.4,G=.75;if(k.player)if(q){if(O=Math.min(O,he.subVectors(u.position,Re).dot(h)),O<=.12)continue;G=.49}else{let xe=-he.copy(u.position).applyMatrix4(K.matrixWorldInverse).z;if(xe<6+O)continue;G=Math.min(.49,.012*xe*Math.tan(K.fov*Math.PI/360))}u.quaternion.copy(K.quaternion),u.scale.setScalar(G),J(_,k.player?Ku:16741181,.97),u.position.addScaledVector(h,-O*.5);let de=Math.min(.069,G*.3);u.rotation.set(N,-k.yaw,0,"YXZ"),u.scale.set(de,de,O),J(T,k.player?Ku:16741431)}for(let k of E){if(!k.count)continue;let{opacityFactor:N,tileOrigin:X}=k.geometry.attributes;ye(k.instanceMatrix,k.count),k.instanceColor&&ye(k.instanceColor,k.count),N&&ye(N,k.count),X&&ye(X,k.count)}}function Te(H){n=H,M.length=ke.length=it.length=0,R.value=le=Be=0;for(let K of te)K.intensity=0}return{shot:Z,impact:ee,update:ne,emberLight:Y,restart:Te,dispose(H=!1){H||s.remove(l);for(let K of E)K.dispose(),K.geometry.dispose(),K.material.dispose();P?.dispose(),c.dispose(),f?.dispose()}}}var m3=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`,g3=`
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
  }`,x3=`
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
  }`,_3=`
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
  }`;function f1(s,e){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return null;let t=()=>new an(1,1,{type:yi,depthBuffer:!1}),n=new an(1,1,{type:yi,depthTexture:new qs(1,1,vi)}),i=s.getContext(),r=s.getRenderTarget();s.setRenderTarget(n);let o=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(s.setRenderTarget(r),!o)return n.dispose(),null;let a=t(),l=t(),c=t(),u=new It(new qt(2,2),null);u.frustumCulled=!1;let d=new Pi,h=new Fi(-1,1,1,-1,0,1);d.add(u);let f=new Oe,p=new L,x=new Oe,m=new Oe,g=new ut,_=new He,v={port:.69,city:.62,forest:.74,snow:.24,dunes:.29}[e]||0,y=(W,Q)=>new Wt({vertexShader:m3,fragmentShader:W,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(Q).map(([me,oe])=>[me,{value:oe}]))}),w=y(g3,{imageMap:n.texture,depthMap:n.depthTexture,pixel:f,frustum:x,sunDir:p,lightTint:_,viewToShadow:g,sunDepth:null,strength:0,nearClip:0,farClip:0,focal:0}),T=y(x3,{inputMap:a.texture,stepUV:m}),E=new L,R=new L,M=new wt,b=-1,P=y(_3,{shock:M,pulse:0,lensTravel:0,focus:0,aperture:0,nearClip:0,farClip:0,depthMap:n.depthTexture,imageMap:n.texture,localMap:a.texture,bloom:c.texture,pixel:f,rain:0,clock:0,exposure:1});function V(W,Q){u.material=W,s.setRenderTarget(Q),s.render(d,h)}return{restart(){b=-1},begin(){let{width:W,height:Q}=s.domElement;n.setSize(W,Q),a.setSize(Math.ceil(W/2),Math.ceil(Q/2)),l.setSize(Math.ceil(W/4),Math.ceil(Q/4)),c.setSize(l.width,l.height),f.set(1/W,1/Q),s.setRenderTarget(n)},impact(W,Q,me){E.set(W,2.56,Q),b=me},finish(W,Q,me,oe,Ae,te,Y=0,le=0,Be=0){P.uniforms.lensTravel.value=Y,P.uniforms.focus.value=le,P.uniforms.aperture.value=Be,P.uniforms.nearClip.value=W.near,P.uniforms.farClip.value=W.far;let ke=(te-b)/.32;if(P.uniforms.pulse.value=0,ke<1){R.copy(E).applyMatrix4(W.matrixWorldInverse);let ge=-R.z;if(ge>6&&(R.applyMatrix4(W.projectionMatrix),Math.max(Math.abs(R.x),Math.abs(R.y))<1)){let Z=(1.35+ke*7.1)*.5*W.projectionMatrix.elements[5]/ge,ee=ge-2.4;M.set(.5+.5*R.x,.5+.5*R.y,Z,W.far*(ee-W.near)/(ee*(W.far-W.near))),P.uniforms.pulse.value=Math.sin(ke*Math.PI)*(1-ke)}}let it=w.uniforms;it.nearClip.value=W.near,it.farClip.value=W.far,it.focal.value=n.height*.5*W.projectionMatrix.elements[5],it.strength.value=0;let Ke=Q.key,Ve=Ke?.shadow;if(it.sunDepth.value=null,v&&s.shadowMap.type===er&&Ve?.map?.texture){let ge=W.projectionMatrix.elements;x.set(1/ge[0],1/ge[5]),p.subVectors(Ke.position,Ke.target.position).transformDirection(W.matrixWorldInverse),_.copy(Ke.color),g.multiplyMatrices(Ve.matrix,W.matrixWorld),it.sunDepth.value=Ve.map.texture,it.strength.value=v*ii.clamp(Ke.intensity/(e==="city"?1.94:2.65),0,1.38)}V(w,a),T.uniforms.inputMap.value=a.texture,m.set(1.5/l.width,0),V(T,l),T.uniforms.inputMap.value=l.texture,m.set(0,1.5/l.height),V(T,c),P.uniforms.clock.value=me,P.uniforms.rain.value=oe?1:0,P.uniforms.exposure.value=Ae,V(P,null)},dispose(){for(let W of[n,a,l,c,w,T,P,u.geometry])W.dispose()}}}var Cs=!1;if(Cs){let s=xt.lights_fragment_begin;xt.lights_fragment_begin=s.replace(/getPointLightInfo\( pointLight, geometryPosition, directLight \);[\s\S]*?RE_Direct\([^;]*;/,e=>`if (pointLight.color != vec3(0.) && (pointLight.distance <= 0. || distance(pointLight.position,geometryPosition) < pointLight.distance)) {
`+e+`
}`).replace(/getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*;/,e=>`if (dot(geometryNormal,directionalLight.direction) > 0.) {
`+e+`
}`)}var v3={upgrade:16757049,repair:5635994,shield:4770559},nr=ii.clamp;function y3(){let s=[],e=[];function t(n,i,r,o,a,l,c,u=0){let d=new Jt(a,l,c);if(d.rotateZ(u),d.translate(i,r,o),n===null){e.push(d);return}let h=new He(n),f=new Float32Array(d.attributes.position.count*3);for(let p=0;p<f.length;p+=3)h.toArray(f,p);d.setAttribute("color",new At(f,3)),s.push(d)}t(6448468,0,.59,0,1.85,1.04,1.31),t(3226422,0,1.12,0,1.94,.18,1.4),t(3159345,0,.09,0,1.92,.17,1.38);for(let n of[-1,1]){t(9605761,n*.59,.64,0,.118,1.19,1.44),t(null,n*.94,.76,0,.045,.17,.95),t(2435624,0,.51,n*.668,.91,.32,.04);for(let i=-2;i<=2;i++)t(14001491,i*.158,.51,n*.698,.083,.279,.035,-.53);for(let i of[-1,1])t(2435885,i*.59,.95,n*.746,.205,.33,.08),t(11711143,i*.59,.98,n*.796,.128,.095,.033),t(3884869,i*.89,.58,n*.65,.16,1.06,.14);t(null,0,.91,n*.689,.77,.13,.06)}return t(1384228,0,1.28,0,.72,.16,.44),t(null,0,1.43,0,.57,.18,.34),t(3357758,0,1.55,0,.65,.06,.4),[Ic(s),Ic(e)]}function p1(){let s=new an(1,1),e=new Wt({vertexColors:!0,vertexShader:`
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
      }`}),t=new Pi,n=new Fi(-1,1,1,-1,0,1),i=new It(new qt(2,2),new Wt({depthTest:!1,depthWrite:!1,uniforms:{frameMap:{value:s.texture}},vertexShader:`varying vec2 st;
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
      }`}));t.add(i);let r=new Map;return{draw(o,a,l,c,u=null){u?s.setSize(1,1):s.setSize(o.domElement.width,o.domElement.height);for(let f of c.values())f.root.traverse(p=>{p.isMesh&&(r.set(p,p.material),p.material=e)});let d=o.getRenderTarget(),h=l.userData.thermal;try{l.userData.thermal=!0,o.setRenderTarget(s),u&&(o.compile(u,l,a),o.compile(a,l)),o.render(a,l)}finally{l.userData.thermal=h,o.setRenderTarget(d);for(let[f,p]of r)f.material=p;r.clear()}u?o.compile(t,n):o.render(t,n)},dispose(){s.dispose(),e.dispose(),i.material.dispose(),i.geometry.dispose()}}}function M3(s){let e=new Rc({canvas:s,antialias:!0,powerPreference:"high-performance"});e.toneMapping=Gl,e.toneMappingExposure=1.1,e.outputColorSpace=Vt;let t=new Gt(62,1,.045,1600);t.rotation.order="YXZ";let n=new Pi,i=yp(),r=new Qi,o=new ws,a=new Yn(16748847,0,9,1.6),l=new Yn(16753238,0,17,1.85),c=new Qi(12245500);c.position.set(-.72,.47,-.91),n.add(t,r,o,a,l,c),t.add(i.root);let u=Ju("m1"),d=new Map,h=[],f=new Map,[p,x]=y3(),m=new Lt({vertexColors:!0,roughness:.59,metalness:.31}),g=new Lt({color:3486513,roughness:.95}),_=Object.fromEntries(Object.entries(v3).map(([O,G])=>[O,new Ut({color:new He(G).multiplyScalar(2.7),toneMapped:!1})])),v=new L,y=new L,w=new Gt(51,1,.075,1600),T,E=0,R,M,b,P,V,W,Q,me,oe,Ae,te,Y,le,Be,ke,it,Ke,Ve,ge,Z=new WeakSet,ee,J,_e=0;function ie(){let O=s.clientWidth||window.innerWidth,G=s.clientHeight||window.innerHeight,de=window.devicePixelRatio||1;if(Cs){let Me=Math.min(de,W?2.6:V?2:1.35,Math.sqrt((W?23e5:V?155e4:82e4)/(O*G)));if(O===ee&&G===J&&Me===e.getPixelRatio())return!1;ee=O,J=G,_e=nr((1-O/G)/.54,0,1),e.setDrawingBufferSize(O,G,Me)}else if(W){let xe=e.getContext(),Me=Math.min(e.capabilities.maxTextureSize,xe.getParameter(xe.MAX_RENDERBUFFER_SIZE)),Ne=xe.getParameter(xe.MAX_VIEWPORT_DIMS);e.setPixelRatio(Math.min(nr(de,1.5,2),Math.sqrt(3840*2160/(O*G)),Math.min(Me,Ne[0])/O,Math.min(Me,Ne[1])/G))}else e.setPixelRatio(Math.min(de,V?1.5:1,Math.sqrt((V?295e4:135e4)/(O*G))));return Cs||e.setSize(O,G,!1),t.aspect=O/G,t.updateProjectionMatrix(),!0}function Ee(){Y?.dispose(),Y=null,le?.dispose(),b?.dispose(!0),P?.dispose(!0),n1();for(let O of h)O.material.dispose();for(let O of[p,x,m,g,...Object.values(_)])O.dispose();ke?.dispose()}function F(){if(M){ke?.dispose(),Be=ke=null,Y?.dispose(),Y=null,le?.dispose(),le=null,n.environment=n.fog=Ke=null;for(let O of h)O.material.dispose();b?.dispose(),P?.dispose(),M.clear(),d.clear(),h.length=0,f.clear(),M=b=P=null,e.renderLists.dispose()}}function he(O,G,de){F(),W=G==="ultra",V=W||G==="high",ie(),M=new Pi;let xe=qr(O.level.seed);s1(O.level.theme,xe),c.visible=xe===5&&(O.level.theme==="foundry"||O.level.theme==="tunnel"),c.color.setHex(O.level.theme==="foundry"?11914477:11393023);let Me=f1(e,O.level.theme);(Cs?W:V)?le=Me:Me?.dispose(),b=Vg({scene:M,renderer:e,onProgress:de,halfFloat:!!Me,theme:O.level.theme,grid:O.level.grid,wallHeights:O.wallHeights,cell:9,base:O.base,seed:O.level.seed,quality:G}),M.traverse(Ne=>{Ne.isHemisphereLight&&(Ke=Ne)});for(let Ne=0;Ne<O.grid.length;Ne++)for(let Qe=0;Qe<O.grid[Ne].length;Qe++)if(O.level.grid[Ne][Qe]==="B")for(let je=0;je<4;je++)O.blocks[Ne][Qe]&1<<je||b.removeBlock(Ne,Qe,je);return P=u1(M,V,O.level.theme,O.grid,Cs?b.manager:void 0),ve(O),Cs?(de(0),Promise.all([b.ready,t1()])):b.ready}function ve(O){M.add(u.root),it=1,Ve=ge=l.intensity=0,Q=O.time===0,me=oe=Ae=te=0,T=E=0,R=1,a.intensity=0,t.fov=62,t.updateProjectionMatrix()}function ye(O){for(let G of d.values())M.remove(G.root);for(let G of h)M.remove(G.root),G.material.dispose();for(let G of f.values())M.remove(G);d.clear(),h.length=0,f.clear(),M.remove(u.root),t.remove(i.root),u=Ju("m1"),i=yp(),t.add(i.root),b.restart(O.grid,O.wallHeights),P.restart(O.grid),le?.restart(),ie(),ve(O)}function ne(O,G,de){O.root.position.set(G.x,0,G.z),O.root.rotation.y=-G.yaw,O.turret.rotation.y=G.yaw-G.aim,O.update(de,G.speed,G.recoil,1-G.hp/G.maxHp,G.pitch)}function Te(O,G){for(let de of O.enemies){let xe=d.get(de.id);xe||(xe=Ju(de.type),M.add(xe.root),d.set(de.id,xe)),ne(xe,de,G)}for(let de=h.length-1;de>=0;de--){let xe=h[de];xe.age+=G,xe.root.position.y=-.23*(1-Math.exp(-3*xe.age))-Math.max(0,xe.age-4.3)*1.85,xe.material.emissiveIntensity=.85*Math.exp(-.72*xe.age)*(1+.15*Math.sin(xe.age*12)),xe.age>6.5&&(M.remove(xe.root),xe.material.dispose(),h.splice(de,1))}for(let[de,xe]of f)O.pickups.some(Me=>Me.id===de)||(M.remove(xe),f.delete(de));for(let de of O.pickups){let xe=f.get(de.id);if(!xe){xe=new tn,xe.name="supply-case";let Ne=new It(p,m);Ne.castShadow=Ne.receiveShadow=!0,xe.add(Ne,new It(x,_[de.kind])),xe.rotation.y=-de.yaw,xe.position.set(de.x,0,de.z),xe.userData.age=0,M.add(xe),f.set(de.id,xe)}xe.userData.age+=G;let Me=Math.min(1,xe.userData.age/.85);xe.position.y=3.5*(1-Me*Me)+.018}}function H(){let O=g.clone();return V&&(O.emissive.setHex(15413766),O.onBeforeCompile=G=>{G.vertexShader=`varying vec3 scorched;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
scorched=(modelMatrix*vec4(transformed,1.)).xyz;`),G.fragmentShader=`varying vec3 scorched;
`+G.fragmentShader.replace("#include <emissivemap_fragment>",`
          vec3 p=scorched;
          float vein=sin(dot(p,vec3(3.,8.,4.))+sin(p.z*13.+p.x*7.)*2.1);
          float fleck=sin(dot(p,vec3(36.,21.,-57.))+vein*4.);
          diffuseColor.rgb*=.54+.26*vein+.19*fleck;
          totalEmissiveRadiance*=smoothstep(.74,1.68,p.y)*
            (.024+.73*smoothstep(1.18,1.71,vein+fleck*.81));
        `)}),O}function K(O){if(M){if(O.type==="block"&&b.removeBlock(O.row,O.col,O.q),O.type==="shot"){O.player&&(Q=!1,me=1,R=0,Ve=1,a.intensity=74);let G=d.get(O.id);if(G)G.muzzle.getWorldPosition(v);else if(O.player){let de=O.pitch??-.022;v.set(0,-.888,-5.65).applyEuler(new fn(de,-O.yaw,0,"YXZ")),v.x+=O.x,v.y+=O.y??2.75,v.z+=O.z}else v.set(O.x+Math.sin(O.yaw)*5.65,1.97,O.z-Math.cos(O.yaw)*5.65);P.shot(O,v)}if(O.type==="impact"&&(b.impact(O),P.impact(O),O.kind==="explosion"&&le?.impact(O.x,O.z,te),O.kind!=="water"&&Math.hypot(O.x-t.position.x,O.z-t.position.z)<15&&(l.position.set(O.x,2.6,O.z),l.intensity=O.kind==="explosion"?430:90)),O.type==="damage"&&O.target==="player"&&(oe=1,Ae=Math.sin(O.yaw+t.rotation.y)),O.type==="kill"){let G=d.get(O.id);if(!G)return;d.delete(O.id),G.update(0,0,0,1),G.turret.position.y-=.29,G.turret.rotation.z=.037,G.turret.rotation.x=.056;let de=H();G.root.traverse(xe=>{xe.isMesh&&(xe.material=de)}),h.push({root:G.root,age:0,material:de})}}}function Se(O,G){let de=O.player;y.set(de.x,1.48,de.z);function xe(Fe,We){let $e=Math.round(Fe/9)+10,ze=Math.round(We/9)+10,Ce=O.grid[ze]?.[$e];if(Ce==="B"){let rt=(Fe>=($e-10)*9?1:0)+(We>=(ze-10)*9?2:0);return!!(O.blocks[ze][$e]&1<<rt)}return!Ce||Ce==="S"||Ce==="H"}let Me=-Math.sin(G.yaw),Ne=Math.cos(G.yaw),Qe=nr(G.pitch,-.35,1.45),je=nr(G.distance,3,65),qe=je*Math.cos(Qe),lt=qe;for(let Fe=.18;Fe<=qe+.18;Fe+=.18){let We=de.x+Fe*Me,$e=de.z+Fe*Ne;if(xe(We,$e)){lt=Math.max(0,Fe-.4);break}}let $=lt<4.2&&lt<qe?Math.sqrt(Math.max(0,Math.min(je,6)**2-lt**2)):lt*Math.tan(Qe);w.position.set(de.x+Me*lt,nr(y.y+$,.39,O.level.theme==="tunnel"?6.9:65),de.z+Ne*lt),w.aspect=t.aspect,Cs&&(w.fov=nr(2*Math.atan(.49/w.aspect)*180/Math.PI,51,105)),w.updateProjectionMatrix(),w.lookAt(y),w.updateMatrixWorld(),u.root.visible=!0,ne(u,de,0),b.update(0,O.time,w),P.update(0,w,O.shells,u.muzzle.getWorldPosition(v),de,O.enemies,!0),le?.begin(),e.render(M,w),le?.finish(w,b,ge,!1,1,te,0,G.focus||w.position.distanceTo(y),G.aperture)}function Re(O,G,de,xe){if(!M)return null;let{left:Me,top:Ne,width:Qe,height:je}=s.getBoundingClientRect(),qe=G-Me-Qe/2,lt=de-Ne-je/2,$=(Ce,rt)=>Math.abs(Ce)<=Qe/2&&Math.abs(rt)<=je/2&&(!xe||Math.hypot(Ce,rt)<=Math.min(Qe,je)*.445);if(!$(qe,lt))return null;let Fe=new L,We=t.position,$e=1/0,ze=null;for(let Ce of O.enemies){Fe.set(Ce.x,1.3,Ce.z).applyMatrix4(t.matrixWorldInverse);let rt=-Fe.z;if(rt<t.near||rt>t.far)continue;Fe.applyMatrix4(t.projectionMatrix);let Ze=Fe.x*Qe/2,pt=-Fe.y*je/2,_t=Ce.yaw-Math.atan2(Ce.x-We.x,We.z-Ce.z),Zt=je*t.projectionMatrix.elements[5]/(2*rt),yn=Math.max(19,8+Zt*(1.89*Math.abs(Math.cos(_t))+3.57*Math.abs(Math.sin(_t)))),pi=Math.max(19,8+Zt*1.3),gn=Math.hypot(qe-Ze,lt-pt);if(gn>=$e)continue;if($(Ze,pt)){if(Math.hypot((qe-Ze)/yn,(lt-pt)/pi)>1)continue}else{let Rn=d.get(Ce.id);if(!Rn)continue;let Qt=new $o;if(Qt.setFromCamera({x:2*qe/Qe,y:-2*lt/je},t),!Qt.intersectObject(Rn.root).length)continue}let Zn=O.sightAt(Ce,We.x,We.z);Q&&Zn&&(Zn=O.sightAt(Ce)),Zn&&($e=gn,ze=Zn)}return ze}function A(O,G,{x:de=O.player.x,z:xe=O.player.z,aim:Me=O.player.aim,pitch:Ne=O.player.pitch??-.022,zoom:Qe=!1,thermal:je=!1,shake:qe=!0,activeInput:lt=!1,photo:$=null}={}){if(!M)return;if($){Se(O,$);return}te+=G;let Fe=O.player;(lt||Qe||Fe.speed||Fe.recoil||O.time>=1.84||Math.abs(Me)>.001||Math.abs(Ne- -.022)>.001)&&(Q=!1),T=nr(T+G*(Qe?7.6:-9),0,1),E=T*T*(3-2*T);let We=62-39*E+_e*(Q?22:12-9*E),$e=!Q&&!Qe&&E<.075;t.fov!==We&&(t.fov=We,t.updateProjectionMatrix()),R=Math.min(1,R+G);let ze=R<.48?Math.exp(-R*9.8)*Math.sin(R*26)*(1-ii.smoothstep(R,.29,.48)):0,Ce=qe&&$e?1:0;if(Ce&&G>0)for(let Ze of O.shells){if(Ze.player||Z.has(Ze))continue;let pt=Ze.x-Fe.x,_t=Ze.z-Fe.z,Zt=Math.sin(Ze.yaw),yn=-Math.cos(Ze.yaw),pi=pt*Zt+_t*yn,gn=pt*yn-_t*Zt;if(pi>=0&&pi<8&&Math.abs(gn)<5.7&&Math.abs(gn)>1.9){Z.add(Ze);let Zn=(5.7-Math.abs(gn))*.113;Zn>oe&&(oe=Zn,Ae=Math.sign(gn))}}if(u.root.visible=Q,Q){ne(u,Fe,G);let Ze=nr(O.time/1.84,0,1),pt=1-Ze*Ze;t.position.set(Fe.x-(5.3-2*_e)*pt,3.5+1.85*pt,Fe.z+4.25+(5.75+1.4*_e)*pt),t.lookAt(Fe.x,1.85,Fe.z-2.35-Ze*3.5+_e*2.35*pt)}else t.position.set(de,2.75,xe),t.rotation.set(Ne,-Me,Ce*.024*oe*Ae,"YXZ");t.updateMatrixWorld(),i.update(G,Fe.speed,Fe.recoil+Ce*.34*ze);let rt=Math.sin(te*53)*oe;if(i.root.position.y+=Ce*(.058*rt-.056*ze),i.root.rotation.set(Ce*(.017*me-.007*ze+.015*rt),Ce*.009*oe*Math.cos(te*41),0,"YXZ"),a.position.set(0,-.12,-4.65).applyMatrix4(t.matrixWorld),Te(O,G),b.update(G,O.time,t),P.update(G,t,O.shells,$e?i.muzzle.getWorldPosition(v):null,Fe,O.enemies),ge+=G*(1+Math.abs(Fe.speed)*.043),$e){let Ze=r.position.subVectors(b.key.position,b.key.target.position);r.color.copy(b.key.color),Ke&&(o.color.copy(Ke.color),o.groundColor.copy(Ke.groundColor),o.intensity=Ke.intensity,c.visible&&(o.intensity*=1.48,c.intensity=Ke.intensity*(O.level.theme==="tunnel"?.98:.81)));let pt=P.emberLight;pt&&pt.intensity>l.intensity&&pt.position.distanceToSquared(t.position)<225&&(l.position.copy(pt.position),l.intensity=pt.intensity);let _t=4/Math.max(Ze.y,.12*Ze.length()),Zt=b.sunVisible===!1?0:O.occlusion(Fe.x+Ze.x*_t,Fe.z+Ze.z*_t);it=ii.damp(it,1-Zt,10,G),r.intensity=b.key.intensity*it,n.fog=M.fog,n.environmentRotation.copy(M.environmentRotation),n.environment=M.environment,n.environmentIntensity=M.environmentIntensity*(.91+.33*it)}if(je&&Qe)Y??=p1(),Y.draw(e,M,t,d);else{if(le?.begin(),e.render(M,t),$e){e.autoClear=!1;let Ze=t.projectionMatrix.elements,pt=Ze[10],_t=Ze[14];le?(Ze[10]=.5*(pt+1),Ze[14]=_t*.5):e.clearDepth();try{e.render(n,t)}finally{Ze[10]=pt,Ze[14]=_t,e.autoClear=!0}}le?.finish(t,b,ge,O.level.theme==="port"&&!Qe,1-.23*Ve*(1-me),te,4*E*(1-E))}Ve*=Math.exp(-G*4.1),l.intensity*=Math.exp(-G*11),me*=Math.exp(-G*17),oe*=Math.exp(-G*7),a.intensity*=Math.exp(-G*22)}function S(){Be||(ke=H(),Be=new tn,Be.add(new It(p,ke),new It(p,m),new It(x,_.repair)),e.compile(Be,t,M))}async function q(O,G){G?(n.fog=M.fog,n.environment=M.environment):(Te(O,0),Cs&&S());let de=M,xe=e.compile(G?n:M,t);for(;M===de&&xe.size;){for(let Me of xe)e.properties.get(Me).currentProgram.isReady()&&xe.delete(Me);xe.size&&await new Promise(Me=>setTimeout(Me,10))}}function k(O){A(O,0,{activeInput:!0})}function N(O){Cs&&(S(),Y??=p1(),Y.draw(e,M,t,d,Be)),Q=O.time===0}function X(){F();for(let O of[p,x,m,g,...Object.values(_)])O.dispose();e.dispose()}return{load:he,compile:q,warmup:k,warmSensor:N,restart:ye,frame:A,pickAim:Re,event:K,resize:ie,releaseGPU:Ee,clear:F,destroy:X,get fov(){return Q?62+12*_e:t.fov},get lens(){return E}}}return P1(b3);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

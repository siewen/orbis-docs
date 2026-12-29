// Orbis service worker. It caches the application's own files and nothing else: documents never pass through it.
// A new release is taken over only when it is complete and verified, and when no Orbis window has unsaved work.
const BUILD = "66b6052c49d3e175";
/** Path relative to the scope → SHA-256 of the content. */
const FILES = {"assets/Caladea-Bold-D8qQyaGr.ttf":"74eda4fc5ffba0d8dc4aa76d41499f5ab76168d9ed6141c6417064c6244db9b6","assets/Caladea-BoldItalic-wZEKqfeH.ttf":"f47a35ad6cd0efa9914d93f9d03c93e30c55da43674bccfabac73b3c0d522c01","assets/Caladea-Italic-B_Jy4Zu6.ttf":"9c968bf60ba1e851cdfea77c71e3540c57792f77482dd241acc29d1425569c4e","assets/Caladea-Regular-BTbwo_Qo.ttf":"d2f6cad33f191e65b68bd74e6d4f7708080a41b32db635866109df3090265d91","assets/Carlito-Bold-DYBddF9k.ttf":"bb5d20f79b82599ec72983597437373a80f2d2085fa91fc144fd74e876a594db","assets/Carlito-BoldItalic-jfVeVcNl.ttf":"b32928186c119599e03ca6a1ffc680fdcb7fac95772f4b95d989cf6cd3861517","assets/Carlito-Italic-CGXKsjri.ttf":"0b019225e58d702bfedcbd35c21696769f8ee115cb6343f84c2f240312450d1c","assets/Carlito-Regular-BkJcQkis.ttf":"f6418f708baede9789daef5d458c0f53d2a888af9820e8062934e504fedc6595","assets/DocumentDialogs-B2j9Ngvz.js":"0380d2cbe249bb8937de2c22883128bb456190c17ea6cbd64fb916a97e875365","assets/MailPanel-SHbYRUuq.js":"9dc6fc8c906045d433c80e9309a408fd65b078c289a3213ae5c8327724bc546b","assets/ObjectDialogs-BcQFB3rI.js":"84a2cf1eac53a85af3f00d429662475e0dba0e5456dd660eb24f1ada0b121321","assets/OfficeDialogs-DIZeS2Vz.js":"2fb3b3edc956b9d504fcdafdd42a8f6b50a881855427161c068854dbe71b4b1d","assets/RefDialogs-BLKNEfMj.js":"bb186979553560be829d2311e921c209e0e5749d79736b2a56da2bdfd97671ae","assets/WordDialogs-CiarCjGy.js":"697cc15d235e9c4569cbf54d169cb9eb141db88d9394a9d1802a87a655996533","assets/arimo-cyrillic-400-italic-BVlFap0Q.woff2":"cb8a10a790e569116f4d07f105fc05b933d0ed28836fb8361f52d35f9c3b88ad","assets/arimo-cyrillic-400-normal-DiKiqB5D.woff2":"638a9ddfa31a5f88f4b0b605f171bd0b0b54514031eff3cdd25408ca4e61ae90","assets/arimo-cyrillic-700-italic-BtIBDAVf.woff2":"fcef22fa1cdfdc4f085640f65260622d5fc9acc68f4b0eb7536d85342bfcad30","assets/arimo-cyrillic-700-normal-Cq4UlaDF.woff2":"4ad21ba4d2e8f66997a4e026cbb6f34d76e393e9260b2d831f10df4c39560377","assets/arimo-cyrillic-ext-400-italic-C0DNdIQ1.woff2":"cb6fc807cd4d5d3ed1a98b01dc0780a0f1d417ce299b9ecae7b3ad7769cd33ee","assets/arimo-cyrillic-ext-400-normal-DnAKTKMJ.woff2":"2d03170161238e2b5a9bf6865dcfd95e854fc617a239130bc68148ed40756738","assets/arimo-cyrillic-ext-700-italic-BuINMtH0.woff2":"c6003b334852f32cf9cdf1cd3515a47c0994dec7add6aa9ad237058649cde337","assets/arimo-cyrillic-ext-700-normal-2fvDhYjR.woff2":"627946be98eb2d19d7677aadf1b6644008f19ccbe6acbf6f4109e26baaa4143a","assets/arimo-extra-400-italic-BiQUyN6y.woff2":"9f6c59f60e026e94df7edf2fb2758e04d2c2c5be07fe869b04a2ac12e32e7d55","assets/arimo-extra-400-normal-BAyIzPmv.woff2":"150031a9f05a306453320c7dcbe34775ac3c98ed55fc3d4b568928ba4e1d0690","assets/arimo-extra-700-italic-BYCnbtmp.woff2":"18c5010f94c17cc36e0119a2bd49462203e898ab6c7d043a5cbd90c1a11cf9e8","assets/arimo-extra-700-normal-gRj_hrt0.woff2":"0dbb474acb61488af69b3041fb5f69b08fca56da8aa4a433f8a98c4c6e7be7f5","assets/arimo-greek-400-italic-BmjLgNVr.woff2":"06a905a8853906ac1bb86384438c25d762a6c01560d3e48161c55b7ed391c9db","assets/arimo-greek-400-normal-DcSEamsS.woff2":"5c1104040c7f0d2636b581a01f449446557ec6e83eaffc6a9d0826b1d6020612","assets/arimo-greek-700-italic-BoOLEuvh.woff2":"e812a2cd2b9bc143b3fa8febdcda3553ade6c7837823f828fc03505e22458be8","assets/arimo-greek-700-normal-CQs-dNb1.woff2":"ad3ce951177fc13e29e4498416767cbf0c61e032e217948b45815c44252d231c","assets/arimo-greek-ext-400-italic-BltlQiM1.woff2":"5bf51e8c0cfc14e66b3935ed6a6da4dc60fa0d2655bd15caeb8bf284211315ec","assets/arimo-greek-ext-400-normal-B53G-mGd.woff2":"c9ef447610d77896912d6b67c6a2683a0d9ff575a06b0fbd1ce4d337c5f3434c","assets/arimo-greek-ext-700-italic-B96IIeCM.woff2":"4c3158aa679f9d6c34d5d50e5121d50f67b61ceec667a445b0f9456b8d6f384c","assets/arimo-greek-ext-700-normal-DgA7MGy7.woff2":"52b7c59e204094787a6899bfb3e3ce29169f1d60c25315d0a59ca84dd5d9b9ee","assets/arimo-hebrew-400-italic-Bpx74JhS.woff2":"d27ad8b943dd3ede571c5df99a30c6ba8a39ec675737a36fe558aa9f32382184","assets/arimo-hebrew-400-normal-DjbFrVBu.woff2":"87974ee04a66cde310a2b02b3d4c3a61c5bd3f7c1afaba6fb670b87b64bf7236","assets/arimo-hebrew-700-italic-DsOupPkX.woff2":"603d0509858508fc8bc8d7f86136bb022c9bc07aed4441943a8fa18f60a7aca1","assets/arimo-hebrew-700-normal-BMnozYgv.woff2":"d2d9119bffa253af309367fa7dfe06bae36dab7a0e22bbb7b8a8b7ffaf419f62","assets/arimo-latin-400-italic-Bz-WX3MI.woff2":"0d3636915b21000307a6cc0209a925ac03a50515aeefa1596a50b6a4520b40cd","assets/arimo-latin-400-normal-TSthGAUZ.woff2":"def78d375e531acc7bd733c6309bcaeba2c2aa53ffbfcf3faadd86b38515685c","assets/arimo-latin-700-italic-B9Rrg9t5.woff2":"1c412c5165ab6240d470d64453359731c849b544d51c2ed5954dee9620574c4c","assets/arimo-latin-700-normal-Vvsyb_3E.woff2":"2f28ec0956004544016b08d39968de0b1002182cab11db7fcfa70f0f6490fc6f","assets/arimo-latin-ext-400-italic-BOutoKDj.woff2":"1bef6ba058931244ba0950dd74ef9c6f8754315b2a0f3ac8cf03c32e1b6736b4","assets/arimo-latin-ext-400-normal-CXVvdnat.woff2":"278629041a5be5f3263246a4f5ee793a4f715d651ed975d4e6a3a72405782fbf","assets/arimo-latin-ext-700-italic-CoYZzT4w.woff2":"2f4f48ab4196aba1a990debcd9f4adfb245be7b6a85b99fe45cc04efd9521d47","assets/arimo-latin-ext-700-normal-Bpy8-RR3.woff2":"c1d59a99019b8bdcfc09b1bd2fd42eb3655471a4cc36a4a45a76323e2c9c8a76","assets/arimo-vietnamese-400-italic-DestRR5X.woff2":"43c4926bf22b44a63f0ffbb6c49e9336844edc98ef2b5c872980d3318709432a","assets/arimo-vietnamese-400-normal-Jpm6sLhj.woff2":"9606cf4c732818d8a8d5761403e172c50585b851ebcb0b221616fb6a29c8f21a","assets/arimo-vietnamese-700-italic-Dp0exi06.woff2":"04aefcd436f5c9a2a65afb51cb012a2a45b1c0cad6ed704867010b7bf554e109","assets/arimo-vietnamese-700-normal-COdBDk1Z.woff2":"fb2cd0c6963e5a45a54fbb608967e719bfb19c30587921ecb3cfffaae7e47505","assets/cite-CA11sDbl.js":"36edb56e5d1e4302d33b98f617e1dbb4d8b7368d6c0589ea9f2b006406e9ea53","assets/compare-CjFEe2Jm.js":"51544b9930b8db2e388efa97050f1d5aa002a00f8ec0cadca436a9a28b90f584","assets/index-CTbIw-I7.css":"e2452711ec9f1628f29824917d93bdbf3e0d7803244b979545bb8d84414ada88","assets/index-zl9qmMDv.js":"93a88ceaf8c5875ecf57fbd89ca2cf33b6276600b0279b35b2e0bb50400b4ce4","assets/tinos-cyrillic-400-italic-C11Jjx1B.woff2":"28677e3a7f6e4bc7c268fb0c4b78d255548e94c7e35978fe24f798f247eae47c","assets/tinos-cyrillic-400-normal-Dk3oMZYx.woff2":"88f601622313edde5ceda76eb44690cf26c78705d64b37807bdbff0e1b72f7da","assets/tinos-cyrillic-700-italic-gIZPe3bx.woff2":"9bc4abbe4310dd45c457f37115082b82661a8beb2a0f00077cc3dad1fd7ab0a8","assets/tinos-cyrillic-700-normal-B8P_FSYv.woff2":"4c1adf1c8dbdaa9183a7b92057f52e65c12d83b70526ce91ae56fccf804d4127","assets/tinos-cyrillic-ext-400-italic-BGCtSUwB.woff2":"8f700ae4f9fa317c3e9ad413b17e4b419a6631ca6ad437f65819646932cfe560","assets/tinos-cyrillic-ext-400-normal-C29YIKr7.woff2":"8891b0c3aab9ff311349187a16dc24194e9a643d50638ca8325674ba18f11083","assets/tinos-cyrillic-ext-700-italic-Drr1DWMG.woff2":"fc175ecf92d0e43e28589d3a29eabeaca9b710b6f2f3db147d52e5930a673238","assets/tinos-cyrillic-ext-700-normal-CH9ATFNz.woff2":"541393af8412762087a890f6221918b5baf71b4608f49e736ed5d01154118180","assets/tinos-extra-400-italic-CiPwUa3v.woff2":"761edf6dbd956e73e71dfb83c37ec4b40b948ef609650848f6906a1b4308eb4d","assets/tinos-extra-400-normal-Dusz1rFH.woff2":"63996093d93ba588e809da1bd7a7afd0ca7173ae67b480957c5fb82529cbe90e","assets/tinos-extra-700-italic-jlk5pTra.woff2":"0964009b14872f3781ce2ee2f62eb28594d27c5303a36faf7ea7efaf4f37a1d9","assets/tinos-extra-700-normal-Cx6ZRQWH.woff2":"8f9e9caed0b6f66c75e634986e4b373ca470a70a1877b8e48fd858fceadc05d9","assets/tinos-greek-400-italic-XQ4IJFcd.woff2":"07244bbfa57f9b054fd382329a09104869d474525813be39a8296c1abbc9f45a","assets/tinos-greek-400-normal-B-QGCQkI.woff2":"d264220467757deea9d8dd7c893fdc79f3d5ef013edd0ad7f230a48392b23956","assets/tinos-greek-700-italic-SoKvIi0i.woff2":"b36693d6f559530e79b14b68665b3b65487327c1cfff522ef65cd15f507349f5","assets/tinos-greek-700-normal-DDJ75iJv.woff2":"6dc6dcd8bb61deb831b6b1067caebaa3ee9a0d4afc3c4475360a5a0298441b66","assets/tinos-greek-ext-400-italic-CyIOYP6d.woff2":"d2e3a19c8bbbb46ce5eafd949c130ac1191850441e03d5f96cc71944c9a7f242","assets/tinos-greek-ext-400-normal-DgEgkVFe.woff2":"d355479b16f3db02ace698d2bc051695a107c2760243685de13f618aecfc10a0","assets/tinos-greek-ext-700-italic-DS3hth_p.woff2":"248daa457058f9d9095e5869639ee74c427661150bf1a8050d61003243405da2","assets/tinos-greek-ext-700-normal-BODgPSzP.woff2":"37ee7158003c300cd76835b2708723b4a0d43c4f8139ad1a1898ddc86c60d95c","assets/tinos-hebrew-400-italic-CBqTiorV.woff2":"b451c0dbca670e74f3dff0bb40b88343d0d3c1eb2a89cdeffe9e589b446f4e35","assets/tinos-hebrew-400-normal-BRvGXNUU.woff2":"e4be346c21f14663e3c45fb0a4ce30a76e354f0b3b25333dd374df3efe754c2f","assets/tinos-hebrew-700-italic-CPVj1cgw.woff2":"c6aa8836c2b773937f82a20e774ee05b013e367e3e38b352c8bf42dc19d24eeb","assets/tinos-hebrew-700-normal-jHHW54nA.woff2":"dc4a9555d3adb1e074b42cdb2de20c9c84117e5134f14945bf5809d2bc0a7ba2","assets/tinos-latin-400-italic-Cbf1qzIW.woff2":"d4cb6c74ecc26c142a2b605a814400130c75911430483c1bab6eae6aaf6a9fa2","assets/tinos-latin-400-normal-hNHX3dwD.woff2":"39cd7d72076582be5ff06ea02f1120dcc8e5fb97b06971b733b143f925e097b2","assets/tinos-latin-700-italic-BIgeL-mn.woff2":"9227b55a0e68c1445ec82d6ee6175a18c3a8f1eadfecfa6e0f5136c3f1d2211f","assets/tinos-latin-700-normal-D3Nld6kr.woff2":"95af46248c7dcfeeec6486869441f1060be4853b9be77acc98473149a0d4f83c","assets/tinos-latin-ext-400-italic-DYyftfge.woff2":"d4823d40a5d6f191cb1250370cd0eba46994dc1f418e13298129075fe4aa8e00","assets/tinos-latin-ext-400-normal-D3EP5GqZ.woff2":"f66dfd977a99db08b341b370bfba731089dc804569430d1cb150d0610521269e","assets/tinos-latin-ext-700-italic-D3XIv1bH.woff2":"b36e50615735f55402d0b1bd3f876c72122ecb7d53fddc056d2423f7b409c3b4","assets/tinos-latin-ext-700-normal-DCe16D1L.woff2":"48d52f851dd80346da977b84a3deed79bf8ac7f10b36bb63dafd69893598b8b8","assets/tinos-vietnamese-400-italic-DE5W195h.woff2":"2bfcd8cfac3dc7469c27d32e93c2765496ec9c22abd7006f8ef9a9493558676d","assets/tinos-vietnamese-400-normal-CX3S53G7.woff2":"69ea156a77d0f4308458b1f2b04d87a0686b7760f7ef369e95590874cd82ad6f","assets/tinos-vietnamese-700-italic-V8MHBNHh.woff2":"ac90753bf65bd05d404e2539ad731280a9f773ee2857b6cd9b9362018dd8d5a9","assets/tinos-vietnamese-700-normal-BcQhU8lE.woff2":"13d1d7d793723900e57f521e89b5ff4e27553e51a57ae21b72299043d18d4539","assets/worker-Bv6Izeta.js":"758db687c2315d0a4cff7b0557d7ed9ca8d66d520739ef59a106aaa22aa3ea7c","dict/en.aff.pack":"e8c5a0e42d64d6bd1e78a59cad1ab4bf0d356f47d9455e9c5663508f29b9bea3","dict/en.dic.pack":"3020b45b22e862f80cb15763e7f96d38ea9560ff4c282e8a816ccbc0289f0a8b","dict/en.thes.pack":"cb36dfa9bc4583623c1d378065d1153b7d8fc0ab63d59098f3ee9286fd603abc","dict/fr.aff.pack":"307e877810925d46c9f4b7fafa80db1cecd9bbf9c7cbad608783701d7830fa65","dict/fr.dic.pack":"537723f1c974951f9aaac27b79e1a0c8214b77dde1cb9659066b2ab92cd43eeb","dict/fr.thes.pack":"2af036effbb16a42260d7cc06269458baae069ff108b7f88f5385e0f4af58ae6","dict/pl.aff.pack":"1271e72f657be4045c1bb0c8b1e6fbc64bb4c2eda61f96831da85c5ab0c66e28","dict/pl.dic.pack":"92f7d9137365212765def7f24bc81339cc814a5fb3181aa9a6cdf6a09639fa42","dict/pl.thes.pack":"483e15e799675606c7692a499180b7769b7d8b6020132245af747479a380a8a6","icon-192.png":"d278e9e1da88aba180887c60331911fd3416b2d00624c864c4b36985f0ecba76","icon-512.png":"735b64940a3d511ab4e7836e621a8ae6456a24debd94d129a8e8c80c0c1589ed","icon.svg":"6d3296574e1b7d33f6daf462f33269594c8679cf023853362860efc4238896b0","index.html":"23387d105632c7c631ae2385d67ce2ac3c9ab91bb8c51409b27b749cf6af52c2","licences/Apache-2.0.txt":"0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594","licences/CC-BY-SA-3.0.txt":"3f941b3b89cf7b8370ceb83cc76d2120d471b58735d8ca60238a751a48d7f72f","licences/CPAL-1.0.txt":"a953615139d8c767eb5e95f14215bf5c356ea23397a15137f6e119babf3fe69b","licences/arimo-OFL.txt":"11cce536cd2f3864d767003af5dcd739e2e15818cf2279b6175edeadd3960992","licences/carlito-OFL.txt":"58402f82a7c332a700294988fe7554fbb0a63a8d27ccc1ee3bbc640311990a00","licences/citeproc-js-2.5.0-source.zip":"5cae5b1a0320f2d4bdb87fb5f9c861251b4a8bfb2bccd34456c571e6d5e05303","licences/citeproc-source.js.txt":"5c35342927798f82c8e080aab28432005bf7c146317355e180e43266f222a1ef","licences/dictionaries/Apache-2.0.txt":"7dfe6526888bac51759c99f9a51262ba2711a8c12a067f2181609dd9a4066b84","licences/dictionaries/LGPL-2.1-only.txt":"5749785c8bdefafcb5d798270ed0a967036fe2ca63dcedade1627565dfef81d2","licences/dictionaries/MPL-2.0.txt":"66a3107d5ad6a058aab753eaac2047ccb2ed0e39465dd0fe5844da3e300d5172","licences/dictionaries/README_dict_fr.txt":"4a25abf740ad6ba5e8d0cfc0d2ffadc3c13c303f8fe389f323b061a389350f83","licences/dictionaries/README_en.txt":"fb5f9b4a0643821cf88775c0932810c1cd05f236136c913e3eaf1e24806f3f44","licences/dictionaries/README_en_US.txt":"168b4c01cb841f766a72f310b065c04d09cff46376c37a81d799593ce751c371","licences/dictionaries/README_pl_PL.txt":"e691ed1e79934293b0cd6996a14af1520ff893c02f920c09ed0c90aa5f0a8abc","licences/dictionaries/README_thes_fr.txt":"431a690c5be7741eeaa0e9654aeb75ed2b0af337492e622e8393d090b4612b3e","licences/dictionaries/WordNet_license.txt":"23dbc4f3ea771304e5ab3e5709843813d2619f3c0cfc81229b53fcdb9985f29a","licences/dictionaries/sources.json":"b19eb3c825b339f5a9ab0ceed93901b8a68eb0ac55b0e7c999eae613c80c5ec5","licences/third-party.txt":"6f64da0c2b817d42543dba79896a4192c44e103796d2c7a5acbba80d7d0019c0","licences/tinos-OFL.txt":"b05110290d3d063280c260d5f28eabc8480cb57a30aca2f77730ecb1df10026e","manifest.webmanifest":"f663bc033948b87925b0819342d8b7b07a05756ea0acf9e0b55d60d49003cd1d"};

// Caches belong to this application at this address; anything else in the origin is left alone.
const PREFIX = `orbis-docs|${new URL(self.registration.scope).pathname}|`;
const CACHE = PREFIX + BUILD;
const urlOf = (path) => new URL(path, self.registration.scope).href;

const hex = async (body) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', body)), (b) => b.toString(16).padStart(2, '0')).join('');

// Installing, repairing and cleaning up take turns, so that none of them sees the caches half changed by another.
const locked = (work) => (navigator.locks ? navigator.locks.request(`${PREFIX}lock`, work) : work());

/** A file of this release from the host, past the browser's HTTP cache. */
const request = (path) => fetch(`${urlOf(path)}?build=${BUILD}`, { cache: 'no-store' });
async function download(path) {
  const response = await request(path);
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  const body = await response.arrayBuffer();
  if ((await hex(body)) !== FILES[path]) throw new Error(`${path}: content does not match this release`);
  return new Response(body, { headers: response.headers });
}

// Every file is checked against its hash. One missing, truncated or stale file fails the installation, and the
// release that is running carries on.
self.addEventListener('install', (e) => e.waitUntil(locked(async () => {
  const existed = await caches.has(CACHE); // a restored earlier release may still be there, in use
  const cache = await caches.open(CACHE);
  // A file the previous release already holds, byte for byte, is not downloaded again.
  const previous = await Promise.all((await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.open(k)));
  const held = async (path, hash) => {
    for (const other of previous) {
      const response = await other.match(urlOf(path));
      if (response && (await hex(await response.clone().arrayBuffer())) === hash) return response;
    }
  };
  try {
    await Promise.all(Object.entries(FILES).map(async ([path, hash]) => cache.put(urlOf(path), (await held(path, hash)) ?? (await download(path)))));
  } catch (error) {
    if (!existed) await caches.delete(CACHE);
    throw error;
  }
})));

/** Puts back what the browser has dropped since installation. False if the host cannot supply it any more. */
const complete = () => locked(async () => {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(Object.keys(FILES).map(async (path) => { if (!(await cache.match(urlOf(path)))) await cache.put(urlOf(path), await download(path)); }));
    return true;
  } catch { return false; }
});

/** One of this release's files. */
async function own(asked, path) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(urlOf(path));
  if (hit) return hit;
  const response = await request(path);
  const body = await response.arrayBuffer();
  const copy = () => new Response(body, { status: response.status, headers: response.headers });
  if (response.ok && (await hex(body)) === FILES[path]) {
    await cache.put(urlOf(path), copy());
    return copy();
  }
  // The host has moved on. Its page is consistent in itself; one of its files among this release's is not.
  void self.registration.update().catch(() => {});
  return asked.mode === 'navigate' ? copy() : Response.error();
}

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  const scope = new URL(self.registration.scope);
  if (e.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path = url.pathname.slice(scope.pathname.length) || 'index.html';
  e.respondWith((async () => {
    if (Object.hasOwn(FILES, path)) return own(e.request, path);
    // A window still running the previous release asks for its own files; their names carry their content's hash.
    if (path.startsWith('assets/')) {
      for (const name of (await caches.keys()).filter((k) => k.startsWith(PREFIX))) {
        const hit = await (await caches.open(name)).match(urlOf(path));
        if (hit) return hit;
      }
    }
    return fetch(e.request);
  })());
});

/** What every open window of this application says about itself. No answer counts as "not safe". */
async function askWindows() {
  const windows = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((c) => c.url.startsWith(self.registration.scope));
  return Promise.all(windows.map((client) => new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve({ safe: false, build: null }), 3000);
    channel.port1.onmessage = (e) => { clearTimeout(timer); resolve(e.data); };
    client.postMessage({ type: 'orbis-state?' }, [channel.port2]);
  })));
}

self.addEventListener('message', (e) => {
  // A waiting release asked to take over.
  if (e.data?.type === 'activate') {
    e.waitUntil((async () => {
      // Files first, windows last: their answers must be as fresh as they can be when the release takes over.
      if (!(await complete())) return e.ports[0]?.postMessage({ ok: false, blocked: 0, incomplete: true });
      const blocked = (await askWindows()).filter((w) => !w.safe).length;
      if (!blocked) await self.skipWaiting();
      e.ports[0]?.postMessage({ ok: !blocked, blocked });
    })());
  }
  // Earlier releases' files are removed once no window uses them and no newer release is on its way.
  if (e.data?.type === 'tidy') {
    e.waitUntil(locked(async () => {
      const newer = () => self.registration.installing || self.registration.waiting;
      if (newer() || !(await askWindows()).every((w) => w.build === BUILD)) return;
      for (const name of await caches.keys()) {
        if (newer()) return; // one arrived while the windows were answering
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
      }
    }));
  }
});

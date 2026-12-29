// Orbis service worker. It caches the application's own files and nothing else: documents never pass through it.
// A new release is taken over only when it is complete and verified, and when no Orbis window has unsaved work.
const BUILD = "3bc42207b761dc3e";
/** Path relative to the scope → SHA-256 of the content. */
const FILES = {"assets/Caladea-Bold-D8qQyaGr.ttf":"74eda4fc5ffba0d8dc4aa76d41499f5ab76168d9ed6141c6417064c6244db9b6","assets/Caladea-BoldItalic-wZEKqfeH.ttf":"f47a35ad6cd0efa9914d93f9d03c93e30c55da43674bccfabac73b3c0d522c01","assets/Caladea-Italic-B_Jy4Zu6.ttf":"9c968bf60ba1e851cdfea77c71e3540c57792f77482dd241acc29d1425569c4e","assets/Caladea-Regular-BTbwo_Qo.ttf":"d2f6cad33f191e65b68bd74e6d4f7708080a41b32db635866109df3090265d91","assets/DocumentDialogs-vxvTlJfI.js":"86b1c48e9c982dd1f093ef43c9bd9233fe75cb3aaa16ce0cfca9998113c4f7eb","assets/MailPanel-D_jqXiRg.js":"a1ab563fe41766bdd8b4f016b04be29a26b469d7fde94b57bf06a3728b9b817b","assets/ObjectDialogs-CLRa0m-A.js":"ac68f1e9f729905306bd362fff964d521c9dbc3bdc137a007c2197b06b7b2cfc","assets/OfficeDialogs-ByXaB4XF.js":"5d19d0d5a3e7deff36f1c1c1cb5cf49b01ff46d80a195f1c55e8887a7badec1c","assets/RefDialogs-CviLh4bA.js":"7066145bb76dc9b44055be2de06e2168ef83924f3b5211675d7a22a92e799e32","assets/WordDialogs-EdUjs0U_.js":"41d4d5b2be66122ed59b79a4ef389f7584dbd68e297026ab8d4fc0208ced184d","assets/arimo-cyrillic-400-italic-BVlFap0Q.woff2":"cb8a10a790e569116f4d07f105fc05b933d0ed28836fb8361f52d35f9c3b88ad","assets/arimo-cyrillic-400-normal-DiKiqB5D.woff2":"638a9ddfa31a5f88f4b0b605f171bd0b0b54514031eff3cdd25408ca4e61ae90","assets/arimo-cyrillic-700-italic-BtIBDAVf.woff2":"fcef22fa1cdfdc4f085640f65260622d5fc9acc68f4b0eb7536d85342bfcad30","assets/arimo-cyrillic-700-normal-Cq4UlaDF.woff2":"4ad21ba4d2e8f66997a4e026cbb6f34d76e393e9260b2d831f10df4c39560377","assets/arimo-cyrillic-ext-400-italic-C0DNdIQ1.woff2":"cb6fc807cd4d5d3ed1a98b01dc0780a0f1d417ce299b9ecae7b3ad7769cd33ee","assets/arimo-cyrillic-ext-400-normal-DnAKTKMJ.woff2":"2d03170161238e2b5a9bf6865dcfd95e854fc617a239130bc68148ed40756738","assets/arimo-cyrillic-ext-700-italic-BuINMtH0.woff2":"c6003b334852f32cf9cdf1cd3515a47c0994dec7add6aa9ad237058649cde337","assets/arimo-cyrillic-ext-700-normal-2fvDhYjR.woff2":"627946be98eb2d19d7677aadf1b6644008f19ccbe6acbf6f4109e26baaa4143a","assets/arimo-extra-400-italic-BiQUyN6y.woff2":"9f6c59f60e026e94df7edf2fb2758e04d2c2c5be07fe869b04a2ac12e32e7d55","assets/arimo-extra-400-normal-BAyIzPmv.woff2":"150031a9f05a306453320c7dcbe34775ac3c98ed55fc3d4b568928ba4e1d0690","assets/arimo-extra-700-italic-BYCnbtmp.woff2":"18c5010f94c17cc36e0119a2bd49462203e898ab6c7d043a5cbd90c1a11cf9e8","assets/arimo-extra-700-normal-gRj_hrt0.woff2":"0dbb474acb61488af69b3041fb5f69b08fca56da8aa4a433f8a98c4c6e7be7f5","assets/arimo-greek-400-italic-BmjLgNVr.woff2":"06a905a8853906ac1bb86384438c25d762a6c01560d3e48161c55b7ed391c9db","assets/arimo-greek-400-normal-DcSEamsS.woff2":"5c1104040c7f0d2636b581a01f449446557ec6e83eaffc6a9d0826b1d6020612","assets/arimo-greek-700-italic-BoOLEuvh.woff2":"e812a2cd2b9bc143b3fa8febdcda3553ade6c7837823f828fc03505e22458be8","assets/arimo-greek-700-normal-CQs-dNb1.woff2":"ad3ce951177fc13e29e4498416767cbf0c61e032e217948b45815c44252d231c","assets/arimo-greek-ext-400-italic-BltlQiM1.woff2":"5bf51e8c0cfc14e66b3935ed6a6da4dc60fa0d2655bd15caeb8bf284211315ec","assets/arimo-greek-ext-400-normal-B53G-mGd.woff2":"c9ef447610d77896912d6b67c6a2683a0d9ff575a06b0fbd1ce4d337c5f3434c","assets/arimo-greek-ext-700-italic-B96IIeCM.woff2":"4c3158aa679f9d6c34d5d50e5121d50f67b61ceec667a445b0f9456b8d6f384c","assets/arimo-greek-ext-700-normal-DgA7MGy7.woff2":"52b7c59e204094787a6899bfb3e3ce29169f1d60c25315d0a59ca84dd5d9b9ee","assets/arimo-hebrew-400-italic-Bpx74JhS.woff2":"d27ad8b943dd3ede571c5df99a30c6ba8a39ec675737a36fe558aa9f32382184","assets/arimo-hebrew-400-normal-DjbFrVBu.woff2":"87974ee04a66cde310a2b02b3d4c3a61c5bd3f7c1afaba6fb670b87b64bf7236","assets/arimo-hebrew-700-italic-DsOupPkX.woff2":"603d0509858508fc8bc8d7f86136bb022c9bc07aed4441943a8fa18f60a7aca1","assets/arimo-hebrew-700-normal-BMnozYgv.woff2":"d2d9119bffa253af309367fa7dfe06bae36dab7a0e22bbb7b8a8b7ffaf419f62","assets/arimo-latin-400-italic-Bz-WX3MI.woff2":"0d3636915b21000307a6cc0209a925ac03a50515aeefa1596a50b6a4520b40cd","assets/arimo-latin-400-normal-TSthGAUZ.woff2":"def78d375e531acc7bd733c6309bcaeba2c2aa53ffbfcf3faadd86b38515685c","assets/arimo-latin-700-italic-B9Rrg9t5.woff2":"1c412c5165ab6240d470d64453359731c849b544d51c2ed5954dee9620574c4c","assets/arimo-latin-700-normal-Vvsyb_3E.woff2":"2f28ec0956004544016b08d39968de0b1002182cab11db7fcfa70f0f6490fc6f","assets/arimo-latin-ext-400-italic-BOutoKDj.woff2":"1bef6ba058931244ba0950dd74ef9c6f8754315b2a0f3ac8cf03c32e1b6736b4","assets/arimo-latin-ext-400-normal-CXVvdnat.woff2":"278629041a5be5f3263246a4f5ee793a4f715d651ed975d4e6a3a72405782fbf","assets/arimo-latin-ext-700-italic-CoYZzT4w.woff2":"2f4f48ab4196aba1a990debcd9f4adfb245be7b6a85b99fe45cc04efd9521d47","assets/arimo-latin-ext-700-normal-Bpy8-RR3.woff2":"c1d59a99019b8bdcfc09b1bd2fd42eb3655471a4cc36a4a45a76323e2c9c8a76","assets/arimo-vietnamese-400-italic-DestRR5X.woff2":"43c4926bf22b44a63f0ffbb6c49e9336844edc98ef2b5c872980d3318709432a","assets/arimo-vietnamese-400-normal-Jpm6sLhj.woff2":"9606cf4c732818d8a8d5761403e172c50585b851ebcb0b221616fb6a29c8f21a","assets/arimo-vietnamese-700-italic-Dp0exi06.woff2":"04aefcd436f5c9a2a65afb51cb012a2a45b1c0cad6ed704867010b7bf554e109","assets/arimo-vietnamese-700-normal-COdBDk1Z.woff2":"fb2cd0c6963e5a45a54fbb608967e719bfb19c30587921ecb3cfffaae7e47505","assets/carlito-cyrillic-400-italic-DROAJaIx.woff2":"6a67ff07e92abe0085fa6f4000e83d402841e68ad1e6dca5204b94f52e58d574","assets/carlito-cyrillic-400-normal-DDk4iUNn.woff2":"05b501d7a80f70c2910a2a7e232f5e8dd1cda4973eff2d4cce96e7bb52d87096","assets/carlito-cyrillic-700-italic-C55kpjSO.woff2":"14e68eabf2b7b3c85b43f0b688ccb3b30039925ba1be8668c33129358e049517","assets/carlito-cyrillic-700-normal-CM9jTjtg.woff2":"598e773cb0edc083116f373a06d461d7d02c2cec8b3afb5142d35d53aecafd7a","assets/carlito-cyrillic-ext-400-italic-D2K6btCY.woff2":"31939c3a41b9e49be7bc82332042b40455d00d83144085bb4bb4e72761ce01cc","assets/carlito-cyrillic-ext-400-normal-uralSzT-.woff2":"d3a153e9dedb3b6e041fe31eb8baaee1bb2c569c7ccd5adb2b47a807f290a377","assets/carlito-cyrillic-ext-700-italic-CBmU7fOp.woff2":"f3aefc56b87942486fe7a484045df16f42e23cfaa858b44fde660a863b6e5c60","assets/carlito-cyrillic-ext-700-normal-CpUkzqZS.woff2":"f47bfb1350c3d0a70aaef58f79ce5b51a40ba5bdc9fe4e79c075be4462e6f0c0","assets/carlito-extra-400-italic-BQ5Jzo1t.woff2":"5ac7afe895fb698df43291ddefae943a4d00712ffaa5c3f0fcda685e76fa8156","assets/carlito-extra-400-normal-BpEyc565.woff2":"abc9250a00f2c3d655dd6681006222f75a1b1066e08e35d588f4f31a147f4187","assets/carlito-extra-700-italic-X6Ng7uZD.woff2":"ea7c2cfe33d60b67b981c40836f8c1c35d90e3f4d569cbf3d7537bc6dd121d42","assets/carlito-extra-700-normal-ChEEYIFQ.woff2":"973160ffaae4e2c7a1e64585aa1cabf1b12b707b76e3331d7e87f8d07c0a27b2","assets/carlito-greek-400-italic-BVVFFHNd.woff2":"b7e28e9654917e2a60c2ab4af162270e242ec64c5f5c02de8050a0627cc2efea","assets/carlito-greek-400-normal-CAEQWzX4.woff2":"6d667cb770dcaad9487c46a806980ccb146d92dc91bdb6224cd133e6600a2ced","assets/carlito-greek-700-italic-dpKpOJ58.woff2":"9c7ab122756484a17320e0d6d704c177d03684af61534e34076adf9309220b5b","assets/carlito-greek-700-normal-DNdCpwU_.woff2":"38dd94c3a8aedad36c168d54399c0011b3f3b6ae29db87d271480cf677143958","assets/carlito-greek-ext-400-italic-BoEggo5J.woff2":"f95c49d38247943f432d969eada77bd243883a6031fe1af3a78a34c56d5a6200","assets/carlito-greek-ext-400-normal-BSWgVM-y.woff2":"288cd456c5e2b19b7373d65e3fbabadfba5e77676eeebef966536c8fae707e04","assets/carlito-greek-ext-700-italic-DuB6ze-2.woff2":"7d0bae8633c2f2bc6409fb094dc7f8d52c56584c04cd199bc9e976b1522b70fb","assets/carlito-greek-ext-700-normal-BBzxPQB8.woff2":"b89e3d30468da2065d4043399506eb53e9b91eb6f840762817943c7412ede0bc","assets/carlito-latin-400-italic-B4gal33w.woff2":"a96af779d09cf13f036a805b43973a197139ab4678149067a1ce28b2ea957b49","assets/carlito-latin-400-normal-BPADOCht.woff2":"6dd0ce9ce6be98ddbc129087e566d5f8bf952622034ad44e3d18fef59c2d2e38","assets/carlito-latin-700-italic-O7Yvd7Lx.woff2":"9e9083b1f103d7179e8f26f6ac6aaae7eaaa433440ae7b0d22381724ca57d251","assets/carlito-latin-700-normal-pcQM8eAF.woff2":"6a1a91c76b1834bcf97e03657376e7e89395201909c2ad8221d2f2ab9c3ba475","assets/carlito-latin-ext-400-italic-k8aB8K5g.woff2":"eb19e13a3404bb8740656457a53b11fc1d5ea1729903a0f7d9ff90154e8e13c9","assets/carlito-latin-ext-400-normal-C5hCI7G8.woff2":"f4b33cd6b634707f5716d037e66dc490b37a45f18210b3de11f8e7895e8bee4a","assets/carlito-latin-ext-700-italic-D2cXIHO5.woff2":"7193120646f751de34ac4ede7a5708daee60d428e109d1545e7dfd0cb8a257a3","assets/carlito-latin-ext-700-normal-H0EowQ9Q.woff2":"319c2fe0721730ea531f3d1a0534bb1b7404059f26226c3a27cf95b6a5865e57","assets/carlito-vietnamese-400-italic-BKqou9yv.woff2":"1df957349291baf237a86ec90fbcab484fb06446c99258a044a5a14420ca964a","assets/carlito-vietnamese-400-normal-C9m_Zi6N.woff2":"9ad4fc80556e0dcd0eb01b1b54ead72e4980fc34543b983a7810c168d4f8b9cb","assets/carlito-vietnamese-700-italic-B3Z7eCHe.woff2":"12fbb028a7d31037a5f471ac28be4c9a55207eed6e57f903eb1a883acbe2b07b","assets/carlito-vietnamese-700-normal-BU4xMqAF.woff2":"e5dcf3de0782b2b03c7db87ceaa20e2e3bb2c8aa0c7e62e8a0f8104002c290dd","assets/cite-BrOY3Nir.js":"61350fb166d0e1e452f844feecd821cbee7bd4320d5beae8ee1379f39a99362d","assets/index-DSKeLFON.js":"7cee1da8e4ea1d31c379aa735900ed630ea709bfdec77533091898122861b4e5","assets/index-SjuALTqr.css":"243a6e29cbc1c47a82449fb24ea12a1809bb3f98ad3a618faae79fd7a1c23d1e","assets/tinos-cyrillic-400-italic-C11Jjx1B.woff2":"28677e3a7f6e4bc7c268fb0c4b78d255548e94c7e35978fe24f798f247eae47c","assets/tinos-cyrillic-400-normal-Dk3oMZYx.woff2":"88f601622313edde5ceda76eb44690cf26c78705d64b37807bdbff0e1b72f7da","assets/tinos-cyrillic-700-italic-gIZPe3bx.woff2":"9bc4abbe4310dd45c457f37115082b82661a8beb2a0f00077cc3dad1fd7ab0a8","assets/tinos-cyrillic-700-normal-B8P_FSYv.woff2":"4c1adf1c8dbdaa9183a7b92057f52e65c12d83b70526ce91ae56fccf804d4127","assets/tinos-cyrillic-ext-400-italic-BGCtSUwB.woff2":"8f700ae4f9fa317c3e9ad413b17e4b419a6631ca6ad437f65819646932cfe560","assets/tinos-cyrillic-ext-400-normal-C29YIKr7.woff2":"8891b0c3aab9ff311349187a16dc24194e9a643d50638ca8325674ba18f11083","assets/tinos-cyrillic-ext-700-italic-Drr1DWMG.woff2":"fc175ecf92d0e43e28589d3a29eabeaca9b710b6f2f3db147d52e5930a673238","assets/tinos-cyrillic-ext-700-normal-CH9ATFNz.woff2":"541393af8412762087a890f6221918b5baf71b4608f49e736ed5d01154118180","assets/tinos-extra-400-italic-CiPwUa3v.woff2":"761edf6dbd956e73e71dfb83c37ec4b40b948ef609650848f6906a1b4308eb4d","assets/tinos-extra-400-normal-Dusz1rFH.woff2":"63996093d93ba588e809da1bd7a7afd0ca7173ae67b480957c5fb82529cbe90e","assets/tinos-extra-700-italic-jlk5pTra.woff2":"0964009b14872f3781ce2ee2f62eb28594d27c5303a36faf7ea7efaf4f37a1d9","assets/tinos-extra-700-normal-Cx6ZRQWH.woff2":"8f9e9caed0b6f66c75e634986e4b373ca470a70a1877b8e48fd858fceadc05d9","assets/tinos-greek-400-italic-XQ4IJFcd.woff2":"07244bbfa57f9b054fd382329a09104869d474525813be39a8296c1abbc9f45a","assets/tinos-greek-400-normal-B-QGCQkI.woff2":"d264220467757deea9d8dd7c893fdc79f3d5ef013edd0ad7f230a48392b23956","assets/tinos-greek-700-italic-SoKvIi0i.woff2":"b36693d6f559530e79b14b68665b3b65487327c1cfff522ef65cd15f507349f5","assets/tinos-greek-700-normal-DDJ75iJv.woff2":"6dc6dcd8bb61deb831b6b1067caebaa3ee9a0d4afc3c4475360a5a0298441b66","assets/tinos-greek-ext-400-italic-CyIOYP6d.woff2":"d2e3a19c8bbbb46ce5eafd949c130ac1191850441e03d5f96cc71944c9a7f242","assets/tinos-greek-ext-400-normal-DgEgkVFe.woff2":"d355479b16f3db02ace698d2bc051695a107c2760243685de13f618aecfc10a0","assets/tinos-greek-ext-700-italic-DS3hth_p.woff2":"248daa457058f9d9095e5869639ee74c427661150bf1a8050d61003243405da2","assets/tinos-greek-ext-700-normal-BODgPSzP.woff2":"37ee7158003c300cd76835b2708723b4a0d43c4f8139ad1a1898ddc86c60d95c","assets/tinos-hebrew-400-italic-CBqTiorV.woff2":"b451c0dbca670e74f3dff0bb40b88343d0d3c1eb2a89cdeffe9e589b446f4e35","assets/tinos-hebrew-400-normal-BRvGXNUU.woff2":"e4be346c21f14663e3c45fb0a4ce30a76e354f0b3b25333dd374df3efe754c2f","assets/tinos-hebrew-700-italic-CPVj1cgw.woff2":"c6aa8836c2b773937f82a20e774ee05b013e367e3e38b352c8bf42dc19d24eeb","assets/tinos-hebrew-700-normal-jHHW54nA.woff2":"dc4a9555d3adb1e074b42cdb2de20c9c84117e5134f14945bf5809d2bc0a7ba2","assets/tinos-latin-400-italic-Cbf1qzIW.woff2":"d4cb6c74ecc26c142a2b605a814400130c75911430483c1bab6eae6aaf6a9fa2","assets/tinos-latin-400-normal-hNHX3dwD.woff2":"39cd7d72076582be5ff06ea02f1120dcc8e5fb97b06971b733b143f925e097b2","assets/tinos-latin-700-italic-BIgeL-mn.woff2":"9227b55a0e68c1445ec82d6ee6175a18c3a8f1eadfecfa6e0f5136c3f1d2211f","assets/tinos-latin-700-normal-D3Nld6kr.woff2":"95af46248c7dcfeeec6486869441f1060be4853b9be77acc98473149a0d4f83c","assets/tinos-latin-ext-400-italic-DYyftfge.woff2":"d4823d40a5d6f191cb1250370cd0eba46994dc1f418e13298129075fe4aa8e00","assets/tinos-latin-ext-400-normal-D3EP5GqZ.woff2":"f66dfd977a99db08b341b370bfba731089dc804569430d1cb150d0610521269e","assets/tinos-latin-ext-700-italic-D3XIv1bH.woff2":"b36e50615735f55402d0b1bd3f876c72122ecb7d53fddc056d2423f7b409c3b4","assets/tinos-latin-ext-700-normal-DCe16D1L.woff2":"48d52f851dd80346da977b84a3deed79bf8ac7f10b36bb63dafd69893598b8b8","assets/tinos-vietnamese-400-italic-DE5W195h.woff2":"2bfcd8cfac3dc7469c27d32e93c2765496ec9c22abd7006f8ef9a9493558676d","assets/tinos-vietnamese-400-normal-CX3S53G7.woff2":"69ea156a77d0f4308458b1f2b04d87a0686b7760f7ef369e95590874cd82ad6f","assets/tinos-vietnamese-700-italic-V8MHBNHh.woff2":"ac90753bf65bd05d404e2539ad731280a9f773ee2857b6cd9b9362018dd8d5a9","assets/tinos-vietnamese-700-normal-BcQhU8lE.woff2":"13d1d7d793723900e57f521e89b5ff4e27553e51a57ae21b72299043d18d4539","icon-192.png":"d278e9e1da88aba180887c60331911fd3416b2d00624c864c4b36985f0ecba76","icon-512.png":"735b64940a3d511ab4e7836e621a8ae6456a24debd94d129a8e8c80c0c1589ed","icon.svg":"6d3296574e1b7d33f6daf462f33269594c8679cf023853362860efc4238896b0","index.html":"8481ec1b8f28ff19953cc33278cdc67474e045f99d2b48b116c142de89a55343","licences/Apache-2.0.txt":"0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594","licences/CC-BY-SA-3.0.txt":"3f941b3b89cf7b8370ceb83cc76d2120d471b58735d8ca60238a751a48d7f72f","licences/CPAL-1.0.txt":"54cef60295bdffd5d41904338632538db1f3cdcd4c5f7ea5bb021d04eef14d92","licences/arimo-OFL.txt":"11cce536cd2f3864d767003af5dcd739e2e15818cf2279b6175edeadd3960992","licences/carlito-OFL.txt":"58402f82a7c332a700294988fe7554fbb0a63a8d27ccc1ee3bbc640311990a00","licences/citeproc-source.js.txt":"5c35342927798f82c8e080aab28432005bf7c146317355e180e43266f222a1ef","licences/third-party.txt":"c848c81b3e55095fbf952df51355e00e96175d6fd4840e607b163687f2fd49ae","licences/tinos-OFL.txt":"b05110290d3d063280c260d5f28eabc8480cb57a30aca2f77730ecb1df10026e","manifest.webmanifest":"be98e7975425e0dfea113907c0802106ba95ef3be76b1466143fe4975aee8353"};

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

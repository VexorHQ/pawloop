"use strict";
/* PawLoop OS — After-Hours Shelter. Fictional data. All money simulated; the headbar stamp is the single label.
   Long-Wait Risk official starter HGB (AUC 0.6790, Kaggle notebook Version #2); browser runs the exact exported 109-tree HGB (official-model.js). */
const MODEL={"model_version":"long-wait-v1-gbm-synthetic","data":"SYNTHETIC ONLY \u2014 official starter data not yet retrained on; not a field accuracy claim","algorithm":"gradient-boosted depth-2 trees x139, lr 0.07, Platt-calibrated on validation","features":["age_years/3","size_large","sterilized","vaccinated","photo_count/4","desc_words/100","health_issue","is_cat"],"base_logit":-1.5351,"lr":0.07,"platt":[1.018,0.0194],"trees":[[0,1.6843,[1,0.0,-0.3923,0.3813],[0,2.205,0.7725,2.0443]],[0,1.6843,[1,0.0,-0.3717,0.3485],[0,2.205,0.6955,1.7412]],[0,1.6843,[1,0.0,-0.3519,0.3191],[0,2.205,0.6287,1.5102]],[0,1.0027,[6,0.0,-0.3958,0.3607],[0,2.205,0.4,1.3277]],[0,1.0027,[6,0.0,-0.3751,0.3301],[0,2.205,0.3654,1.1792]],[0,0.8721,[1,0.0,-0.4134,0.1725],[1,0.0,0.2264,0.985]],[0,0.8721,[6,0.0,-0.3618,0.2689],[4,0.25,1.0729,0.2701]],[0,1.6843,[1,0.0,-0.3022,0.285],[6,0.0,0.5403,1.4169]],[0,0.8721,[6,0.0,-0.3368,0.2554],[1,0.0,0.1685,0.7957]],[1,0.0,[0,1.1736,-0.3236,0.2698],[4,0.25,1.0365,0.2019]],[6,0.0,[0,1.0027,-0.3025,0.2374],[0,1.6843,0.3257,1.2003]],[1,0.0,[0,1.6843,-0.2612,0.3857],[4,0.25,0.9275,0.1869]],[6,0.0,[4,0.0,0.6796,-0.1964],[0,0.8721,0.2209,0.7509]],[0,0.7584,[6,0.0,-0.3124,0.1958],[1,0.0,0.0847,0.6323]],[0,2.205,[4,0.25,0.3693,-0.1594],[4,0.75,1.0242,0.3222]],[1,0.0,[0,1.1736,-0.2727,0.1879],[0,2.205,0.2199,1.148]],[6,0.0,[4,0.0,0.5865,-0.1785],[0,1.6843,0.2663,0.8957]],[1,0.0,[0,1.0027,-0.2716,0.1331],[0,0.2678,-0.1103,0.4079]],[4,0.25,[7,0.0,0.6534,0.1485],[6,0.0,-0.1973,0.2238]],[0,0.7584,[6,0.0,-0.2681,0.1619],[4,0.0,0.9056,0.1519]],[1,0.0,[0,1.6843,-0.2084,0.2693],[0,2.205,0.1834,0.9963]],[4,0.25,[0,0.0793,-0.4142,0.4178],[6,0.0,-0.1802,0.1952]],[1,0.0,[0,1.1736,-0.2251,0.1409],[0,2.205,0.1687,0.918]],[6,0.0,[4,0.0,0.4552,-0.1478],[5,0.0553,0.8388,0.2006]],[0,0.7584,[6,0.0,-0.2337,0.1243],[2,0.0,0.4211,0.0456]],[1,0.0,[4,0.0,0.3696,-0.1645],[0,0.2678,-0.1079,0.3237]],[0,2.205,[4,0.25,0.2443,-0.1177],[4,0.75,0.7367,0.1793]],[1,0.0,[6,0.0,-0.1968,0.1361],[2,0.0,0.4127,0.0566]],[0,2.205,[6,0.0,-0.1248,0.1785],[4,0.75,0.6807,0.1684]],[0,0.7584,[3,0.0,0.123,-0.2221],[2,0.0,0.3712,0.0357]],[4,0.25,[7,0.0,0.4871,0.077],[5,0.4038,0.0939,-0.2019]],[1,0.0,[0,1.6843,-0.1623,0.2013],[0,0.2678,-0.102,0.2772]],[4,0.75,[3,0.0,0.3651,0.0011],[0,0.2678,-0.4569,-0.0386]],[6,0.0,[4,1.0,-0.0003,-0.3414],[5,0.0553,0.7106,0.152]],[1,0.0,[4,0.0,0.3032,-0.1366],[7,0.0,0.2763,-0.0651]],[0,2.205,[2,0.0,0.1263,-0.1423],[4,0.75,0.5879,0.1474]],[0,0.2678,[4,0.75,-0.0398,-0.4298],[5,0.4038,0.2278,-0.0555]],[6,0.0,[4,1.0,-0.003,-0.3179],[5,0.0553,0.6429,0.143]],[1,0.0,[0,1.1736,-0.166,0.1005],[7,0.0,0.255,-0.0605]],[4,0.0,[7,0.0,0.6308,0.1226],[6,0.0,-0.1109,0.1583]],[0,0.2678,[4,0.75,-0.0395,-0.4032],[5,0.4423,0.1949,-0.0645]],[0,2.205,[2,0.0,0.1186,-0.1325],[1,0.0,0.2228,0.6396]],[4,0.25,[0,0.0793,-0.4123,0.2662],[5,0.4423,0.0679,-0.1836]],[1,0.0,[6,0.0,-0.1508,0.0978],[7,0.0,0.2328,-0.0568]],[0,1.6843,[3,0.0,0.1232,-0.1181],[5,0.6455,0.3606,-0.0873]],[2,0.0,[7,0.0,0.3253,-0.0551],[0,2.205,-0.1229,0.3249]],[4,0.0,[7,0.0,0.5469,0.1088],[6,0.0,-0.1006,0.1423]],[0,0.7584,[3,0.0,0.1148,-0.1797],[2,0.0,0.2785,0.0166]],[1,0.0,[4,1.0,-0.0183,-0.2748],[5,0.1883,0.3749,0.0657]],[0,0.2678,[4,0.75,-0.0288,-0.3681],[5,0.4038,0.1787,-0.0456]],[6,0.0,[4,1.0,0.0002,-0.2736],[5,0.0553,0.534,0.1072]],[4,0.0,[7,0.0,0.4915,0.096],[6,0.0,-0.0901,0.1225]],[0,1.6843,[3,0.0,0.1065,-0.1042],[5,0.6455,0.317,-0.0902]],[1,0.0,[4,1.0,-0.0212,-0.2482],[2,0.0,0.2658,0.023]],[0,0.2678,[4,0.75,-0.0314,-0.3424],[5,0.4038,0.1627,-0.041]],[2,0.0,[7,0.0,0.2801,-0.0514],[0,2.205,-0.1084,0.2889]],[4,0.5,[3,0.0,0.3567,0.0006],[0,0.2678,-0.2536,-0.0061]],[6,0.0,[4,1.0,-0.0019,-0.2418],[5,0.0553,0.4795,0.0925]],[1,0.0,[0,1.1736,-0.1226,0.0685],[7,0.0,0.1861,-0.0575]],[2,0.0,[7,0.0,0.2529,-0.0433],[0,2.205,-0.101,0.262]],[4,0.0,[0,1.3871,0.1653,0.6517],[5,0.4423,0.0564,-0.1149]],[3,0.0,[4,0.5,0.3237,-0.0036],[0,0.7584,-0.1497,0.0638]],[6,0.0,[2,0.0,0.0632,-0.1263],[5,0.0553,0.4399,0.0882]],[1,0.0,[5,0.2828,0.0594,-0.1154],[0,2.205,0.0699,0.4725]],[0,0.2678,[3,0.0,0.0654,-0.2285],[4,0.0,0.3207,0.0157]],[6,0.0,[4,1.0,-0.0007,-0.2211],[0,2.205,0.0908,0.4948]],[3,0.0,[4,0.5,0.29,-0.0037],[0,0.7584,-0.1352,0.0555]],[2,0.0,[7,0.0,0.2265,-0.0439],[0,2.205,-0.0889,0.2241]],[5,0.4038,[0,0.2678,-0.0838,0.1315],[4,0.25,0.1377,-0.1253]],[1,0.0,[6,0.0,-0.1046,0.0643],[7,0.0,0.1585,-0.0524]],[3,0.0,[4,0.75,0.2117,-0.0617],[5,0.4423,0.039,-0.1401]],[2,0.0,[7,0.0,0.2047,-0.037],[6,0.0,-0.1105,0.0801]],[0,1.6843,[4,0.25,0.1022,-0.066],[5,0.6455,0.2409,-0.1088]],[1,0.0,[4,1.0,-0.0143,-0.1904],[5,0.1883,0.2681,0.0367]],[0,0.2678,[4,0.75,-0.0159,-0.2703],[4,0.0,0.2687,0.0134]],[6,0.0,[4,1.25,-0.0164,-0.3016],[5,0.0553,0.3729,0.0684]],[3,0.0,[4,0.5,0.2391,0.0025],[0,0.7584,-0.1191,0.0478]],[2,0.0,[7,0.0,0.1881,-0.0329],[0,2.205,-0.0786,0.2013]],[5,0.2828,[4,0.5,0.2282,0.0095],[0,0.7584,-0.1145,0.0445]],[6,0.0,[5,0.4423,0.0341,-0.1184],[0,2.205,0.0731,0.4136]],[1,0.0,[5,0.0,0.1663,-0.0677],[4,1.25,0.1063,-0.1959]],[3,0.0,[4,1.0,0.1463,-0.1198],[0,0.1675,-0.2247,-0.007]],[2,0.0,[4,1.5,0.0919,-0.4904],[6,0.0,-0.0963,0.067]],[4,0.0,[0,1.3871,0.0967,0.5193],[6,0.0,-0.057,0.0733]],[1,0.0,[5,0.2828,0.0442,-0.0872],[0,2.205,0.0491,0.3724]],[3,0.0,[2,0.0,0.2055,-0.0011],[0,0.1675,-0.2116,-0.0067]],[0,1.3871,[5,0.2828,0.0696,-0.0756],[4,0.0,0.4842,0.0677]],[1,0.0,[4,1.0,-0.0118,-0.1584],[7,0.0,0.1257,-0.0575]],[2,0.0,[4,1.5,0.0826,-0.468],[0,2.205,-0.0664,0.1719]],[3,0.0,[4,0.75,0.1572,-0.0467],[5,0.4423,0.0307,-0.1106]],[6,0.0,[4,1.25,-0.0131,-0.2524],[5,0.0553,0.3035,0.0527]],[0,0.2678,[5,0.8287,-0.1321,0.2507],[5,0.1286,0.1678,0.0026]],[4,0.0,[7,0.0,0.2967,0.0158],[6,0.0,-0.0509,0.0649]],[1,0.0,[3,0.0,0.0385,-0.0756],[7,0.0,0.1162,-0.0526]],[0,1.6843,[4,0.25,0.07,-0.0482],[5,0.6455,0.1919,-0.1234]],[2,0.0,[7,0.0,0.151,-0.033],[0,2.205,-0.0615,0.155]],[3,0.0,[4,0.5,0.1789,-0.0036],[0,0.1675,-0.1871,-0.0044]],[6,0.0,[5,0.4423,0.0302,-0.0958],[0,0.04,0.4253,0.0566]],[1,0.0,[4,1.0,-0.0106,-0.1364],[0,2.205,0.0386,0.3108]],[2,0.0,[4,1.5,0.0719,-0.4382],[6,0.0,-0.0762,0.0531]],[0,0.2678,[5,0.8287,-0.1202,0.2385],[5,0.1286,0.1516,0.0015]],[4,0.0,[0,1.3871,0.071,0.431],[5,0.4423,0.0288,-0.0636]],[3,0.0,[2,0.0,0.1626,-0.004],[0,0.1675,-0.172,-0.005]],[1,0.0,[5,0.0,0.1248,-0.0493],[7,0.0,0.1021,-0.0506]],[0,1.3871,[5,0.2828,0.0534,-0.0603],[4,0.0,0.4038,0.0528]],[6,0.0,[4,1.25,-0.0091,-0.2225],[0,0.04,0.4022,0.05]],[3,0.0,[4,0.75,0.1245,-0.0417],[0,0.7584,-0.0804,0.0332]],[2,0.0,[4,1.5,0.0645,-0.4138],[0,2.205,-0.052,0.135]],[1,0.0,[7,0.0,-0.0959,0.0034],[7,0.0,0.0955,-0.0463]],[4,0.0,[0,0.0793,-0.2817,0.1623],[6,0.0,-0.0412,0.0524]],[3,0.0,[7,0.0,0.1361,-0.0185],[5,0.4423,0.0255,-0.0858]],[0,0.2678,[5,0.8287,-0.1067,0.2353],[2,0.0,0.0783,-0.0165]],[0,1.3871,[5,0.2828,0.0493,-0.0544],[4,0.0,0.3636,0.0454]],[1,0.0,[7,0.0,-0.092,0.0046],[0,2.205,0.0308,0.267]],[6,0.0,[4,1.25,-0.0084,-0.2023],[0,0.04,0.3775,0.044]],[4,0.0,[7,0.0,0.2335,-0.0107],[6,0.0,-0.0367,0.0459]],[3,0.0,[4,1.0,0.0904,-0.0925],[0,0.1675,-0.1499,-0.0028]],[2,0.0,[7,0.0,0.1214,-0.0372],[5,0.9305,-0.0182,-0.2463]],[0,2.205,[2,0.0,0.035,-0.0438],[4,0.75,0.2213,-0.0358]],[1,0.0,[7,0.0,-0.0897,0.0074],[5,0.1883,0.1608,0.0124]],[0,0.7584,[5,0.6983,-0.0643,0.113],[2,0.0,0.1128,-0.0105]],[4,0.0,[0,0.0793,-0.268,0.1377],[5,0.4423,0.024,-0.0509]],[3,0.0,[7,0.0,0.1221,-0.0196],[0,0.0793,-0.198,-0.0096]],[6,0.0,[5,0.4423,0.0239,-0.0731],[0,0.04,0.3605,0.0379]],[0,1.6843,[5,0.6983,-0.0332,0.0645],[5,0.6455,0.1434,-0.1342]],[1,0.0,[7,0.0,-0.0858,0.0082],[4,1.25,0.0585,-0.1443]],[6,0.0,[4,1.25,-0.0067,-0.1786],[0,2.205,0.0314,0.2879]],[3,0.0,[4,0.5,0.1299,-0.0109],[5,0.4423,0.0217,-0.0718]],[0,0.2678,[5,0.8287,-0.092,0.2242],[5,0.1286,0.1107,-0.0005]],[4,0.0,[7,0.0,0.2062,-0.0193],[6,0.0,-0.0311,0.0385]],[0,1.3871,[5,0.2828,0.0417,-0.0449],[4,0.0,0.3125,0.0345]],[1,0.0,[7,0.0,-0.0817,0.0083],[7,0.0,0.0748,-0.0448]],[3,0.0,[0,0.1675,0.1866,0.013],[0,0.0793,-0.1832,-0.0078]],[0,0.2678,[4,0.75,0.0218,-0.1752],[5,0.1286,0.0999,-0.0002]],[2,0.0,[4,1.5,0.0481,-0.3851],[5,0.9305,-0.0134,-0.2297]],[0,2.205,[2,0.0,0.0293,-0.0366],[4,0.75,0.1915,-0.0429]],[6,0.0,[4,1.25,-0.0063,-0.1596],[0,0.04,0.3406,0.0301]],[1,0.0,[5,0.6983,-0.0434,0.0631],[0,2.205,0.0212,0.2191]],[3,0.0,[7,0.0,0.1072,-0.0234],[0,0.0793,-0.1712,-0.0075]]],"metrics_test":{"auc":0.719,"ap":0.376,"brier":0.131,"brier_baseline":0.146,"base_rate":0.177,"n_test":3001},"metrics_logistic_baseline_test":{"auc":0.717,"ap":0.379,"brier":0.131,"brier_baseline":0.146,"base_rate":0.177,"n_test":3001},"cv_auc_train_5fold":[0.69,0.709,0.712,0.69,0.736],"calibration":[{"bin":0.0,"n":877,"pred":0.075,"obs":0.067},{"bin":0.1,"n":1251,"pred":0.146,"obs":0.143},{"bin":0.2,"n":489,"pred":0.244,"obs":0.252},{"bin":0.3,"n":205,"pred":0.341,"obs":0.39},{"bin":0.4,"n":95,"pred":0.441,"obs":0.474},{"bin":0.5,"n":48,"pred":0.544,"obs":0.479},{"bin":0.6,"n":25,"pred":0.644,"obs":0.64},{"bin":0.7,"n":7,"pred":0.725,"obs":0.714},{"bin":0.8,"n":4,"pred":0.821,"obs":0.5}],"slices":{"cat":{"n":1627,"auc":0.688,"base_rate":0.144},"dog":{"n":1374,"auc":0.731,"base_rate":0.216},"senior_age>6":{"n":193,"auc":0.66,"base_rate":0.446},"health_issue":{"n":652,"auc":0.665,"base_rate":0.291},"large_dog":{"n":582,"auc":0.691,"base_rate":0.299},"no_photos":{"n":212,"auc":0.711,"base_rate":0.34}},"permutation_importance_auc_drop":{"age_years/3":0.088,"size_large":0.031,"sterilized":0.01,"vaccinated":0.003,"photo_count/4":0.023,"desc_words/100":0.006,"health_issue":0.044,"is_cat":0.004}};
const IMG=n=>`img/${n}.jpg`;
/* ---- real calendar dates (round 12): foster deadlines are dates, not
   static day counts — they count down by themselves every midnight. ---- */
const _mid=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
const todayISO=()=>{const d=_mid(new Date());
 return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const addDaysISO=(iso,n)=>{const d=_mid(new Date(iso+"T12:00:00"));d.setDate(d.getDate()+n);
 return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dueIn=n=>addDaysISO(todayISO(),n);
const _isoOk=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v+"T12:00:00"));
const daysUntil=iso=>Math.round((_mid(new Date(iso+"T12:00:00"))-_mid(new Date()))/864e5);
const fmtDate=iso=>new Date(iso+"T12:00:00").toLocaleDateString("en-GB",
 {weekday:"short",day:"numeric",month:"short",year:"numeric"});
const fmtShort=iso=>new Date(iso+"T12:00:00").toLocaleDateString("en-GB",
 {day:"numeric",month:"short"});
const SEED=()=>({
 animals:[
  {id:"a1",name:"Miso",species:"cat",age:9,size:"small",sex:"female",sterilized:true,vaccinated:true,photos:1,desc:18,health:true,wait:96,med:"medium",fosterDue:dueIn(3),status:"shelter",region:"Kuala Lumpur",need:"Foster kit — food, litter, senior check",target:180,raised:65,img:IMG("miso"),story:"Senior cat, gentle, overlooked because her profile has one blurry photo."},
  {id:"a2",name:"Barkley",species:"dog",age:4,size:"large",sex:"male",sterilized:false,vaccinated:true,photos:2,desc:30,health:false,wait:74,med:"low",fosterDue:dueIn(5),status:"shelter",region:"Petaling Jaya",need:"Sterilisation + foster kit",target:240,raised:90,img:IMG("barkley"),story:"Big friendly dog who needs a yard and a routine."},
  {id:"a3",name:"Pipit",species:"cat",age:0.4,size:"small",sex:"female",sterilized:false,vaccinated:false,photos:5,desc:80,health:false,wait:12,med:"medium",fosterDue:dueIn(14),status:"foster",region:"Kuala Lumpur",need:"Vaccine course",target:90,raised:70,img:IMG("pipit"),story:"Kitten found near a market, now eating well in foster care."},
  {id:"a4",name:"Rocky",species:"dog",age:7,size:"large",sex:"male",sterilized:true,vaccinated:true,photos:1,desc:12,health:true,wait:121,med:"high",fosterDue:dueIn(2),status:"clinic",region:"Shah Alam",need:"Dental treatment, part 2 of 3",target:420,raised:180,img:IMG("rocky"),story:"Senior dog recovering well; dental bill is split into three milestones."},
  {id:"a5",name:"Luna",species:"cat",age:2,size:"small",sex:"female",sterilized:true,vaccinated:true,photos:6,desc:95,health:false,wait:20,med:"none",fosterDue:dueIn(21),status:"shelter",region:"Subang Jaya",need:"Adoption showcase boost",target:60,raised:45,img:IMG("luna"),story:"Confident young cat, ready for a home with a window seat."},
  {id:"a6",name:"Kopi",species:"dog",age:1.5,size:"medium",sex:"male",sterilized:false,vaccinated:false,photos:0,desc:8,health:false,wait:58,med:"high",fosterDue:dueIn(7),status:"colony",region:"Klang",need:"Neuter voucher + first vaccines (overdue)",target:150,raised:20,img:IMG("kopi"),story:"Street dog fed by a colony caretaker; no profile photos yet."},
  {id:"a7",name:"Siti",species:"cat",age:5,size:"small",sex:"female",sterilized:false,vaccinated:true,photos:3,desc:40,health:true,wait:67,med:"medium",fosterDue:dueIn(1),status:"colony",region:"Klang",need:"TNR voucher + recovery boarding",target:130,raised:55,img:IMG("siti"),story:"Colony mother; sterilising her prevents the next litter."},
  {id:"a8",name:"Milo",species:"dog",age:0.8,size:"medium",sex:"male",sterilized:false,vaccinated:true,photos:4,desc:60,health:false,wait:9,med:"low",fosterDue:dueIn(10),status:"foster",region:"Petaling Jaya",need:"Puppy food for 4 weeks",target:110,raised:95,img:IMG("milo"),story:"Puppy in foster care, learning stairs and people."}
 ],
 fosters:[
  {id:"f1",label:"Aina — apartment, cat-experienced",species:"cat",size:"small",exp:"experienced",weeks:8,other:true},
  {id:"f2",label:"Daniel — house with yard",species:"dog",size:"large",exp:"experienced",weeks:6,other:false},
  {id:"f3",label:"Mei — first-time foster",species:"cat",size:"small",exp:"new",weeks:4,other:false},
  {id:"f4",label:"Arun — house, senior-dog experience",species:"dog",size:"large",exp:"experienced",weeks:10,other:true}
 ],
 colonies:[
  {id:"c1",region:"Klang — riverside blocks (area blurred)",cats:34,dogs:6,unster:11,kittens:9,tnr:14},
  {id:"c2",region:"Shah Alam — market rows (area blurred)",cats:22,dogs:3,unster:6,kittens:4,tnr:19},
  {id:"c3",region:"Subang — industrial edge (area blurred)",cats:17,dogs:9,unster:8,kittens:6,tnr:5}
 ],
 care:[
  {id:"k1",animal:"a4",condition:"Dental disease, eating soft food",procedure:"Dental scale + 2 extractions",low:380,high:520,urgency:"high",stage:"treating"},
  {id:"k2",animal:"a1",condition:"Senior kidney monitoring",procedure:"Blood panel + fluids plan",low:120,high:190,urgency:"medium",stage:"intake"},
  {id:"k3",animal:"a7",condition:"Post-TNR recovery",procedure:"Boarding 3 nights + wound check",low:90,high:140,urgency:"medium",stage:"funding"}
 ],
 ledger:[
  {id:"l1",type:"donation",label:"Miso foster kit — donor match",amount:40,evidence:"Milestone: kit packed",status:"confirmed"},
  {id:"l2",type:"sponsor_pool",label:"Community quest pool → TNR vouchers",amount:120,evidence:"Quest audit passed",status:"confirmed"},
  {id:"l3",type:"milestone_release",label:"Rocky dental part 1",amount:140,evidence:"Awaiting receipt",status:"awaiting"},
  {id:"l4",type:"premium_allocation",label:"Pet Passport allocation → shelter pool",amount:18,evidence:"Passport #104",status:"confirmed"},
  {id:"l5",type:"matching",label:"Matching pool — CareSplit Rocky",amount:-60,evidence:"Awaiting receipt",status:"awaiting"}
 ],
 quests:[
  {id:"q1",action:"Share an adoption profile",reward:5,done:false},
  {id:"q2",action:"Watch a rescue story (2 min)",reward:3,done:false},
  {id:"q3",action:"Pass the pet-care quiz",reward:4,done:false},
  {id:"q4",action:"Invite a donor who gives",reward:10,done:false}
 ],
 pool:420, trust:82, overrides:{}, checkins:{a3:"Eating well, litter trained.",a8:"Slept through the night."}, botTested:false,
 tasks:[{id:"t1",label:"Trap + transport — riverside blocks",status:"open"},{id:"t2",label:"Recovery boarding — 3 cats",status:"open"},{id:"t3",label:"Release + feeding rota",status:"open"},{id:"t4",label:"Vet partner confirms voucher",status:"open"}],
 fosterDecisions:{}, sprintDone:{}, sprintCommitted:"", outcomes:[],
 passport:{pet:"Comel",species:"cat",next:"Vaccine booster in 21 days",allocation:18,lastPaid:""}
});
/* ---- localStorage: validasi dalam + clamp. Data rusak tidak boleh membuat
   NaN, crash.map, atau label "undefined" — entri invalid dibuang/diperbaiki. ---- */
const _num=(v,def,min,max)=>{const n=+v;return Number.isFinite(n)?Math.min(max,Math.max(min,n)):def};
const _int=(v,def,min,max)=>Math.round(_num(v,def,min,max));
const _str=(v,def,max)=>typeof v==="string"&&v.trim()?v.slice(0,max||120):def;
const _nodemo=v=>v.replace(/\s*\(demo\)/gi,"").replace(/#demo-/gi,"#").replace(/\bdemo\b\s*/gi,"").replace(/\s{2,}/g," ").trim();
const _one=(v,list,def)=>list.includes(v)?v:def;
const _obj=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
function sanitize(raw){
 const seed=SEED(); if(!raw||typeof raw!=="object")return seed;
 const seen=new Set();
 let animals=(Array.isArray(raw.animals)?raw.animals:[]).filter(a=>a&&typeof a==="object").map((a,i)=>{
  let id=_str(a.id,"a"+(i+1),40); if(seen.has(id))id=id+"-"+i; seen.add(id);
  const species=_one(a.species,["cat","dog"],"cat");
  const target=_int(a.target,150,1,100000);
  return {id,name:_str(a.name,"Unnamed",30),species,age:_num(a.age,3,0,25),
   size:_one(a.size,["small","medium","large"],"small"),sex:_one(a.sex,["female","male","unknown"],"unknown"),
   sterilized:a.sterilized===true,vaccinated:a.vaccinated===true,
   photos:_int(a.photos,0,0,20),desc:_int(a.desc,0,0,500),health:a.health===true,
   wait:_int(a.wait,0,0,999),med:_one(a.med,["high","medium","low","none"],a.health?"medium":"none"),
   fosterDue:_isoOk(a.fosterDue)?a.fosterDue
   :(a.fosterBy==null?null:dueIn(_int(a.fosterBy,14,-30,365))),status:_one(a.status,["shelter","foster","clinic","colony"],"shelter"),
   region:_str(a.region,"Kuala Lumpur",60),need:_str(a.need,"Foster kit + first vet check",120),
   target,raised:_int(a.raised,0,0,target),
   img:typeof a.img==="string"&&/^img\/[\w.-]+$/.test(a.img)?a.img.replace(/\.svg$/,".jpg"):IMG(species==="cat"?"miso":"barkley"),
   placeholder:a.placeholder===true,
   fur:_one(a.fur,["short","medium","long","unknown"],"unknown"),
   dewormed:_one(a.dewormed,["yes","no","unknown"],"unknown"),
   videos:_int(a.videos,0,0,20),fee:_int(a.fee,0,0,5000),quantity:_int(a.quantity,1,1,20),
   story:_nodemo(_str(a.story,"Fresh intake — profile built from shelter input.",300))}});
 if(!animals.length)animals=seed.animals;
 const ids=new Set(animals.map(a=>a.id));
 const ledger=(Array.isArray(raw.ledger)?raw.ledger:[]).filter(l=>l&&typeof l==="object").map((l,i)=>({
  id:_str(l.id,"l"+i,60),type:_str(l.type,"donation",40).replace(/_demo$/,""),label:_nodemo(_str(l.label,"Ledger entry",160)),
  amount:_int(l.amount,0,-100000,100000),evidence:_nodemo(_str(l.evidence,"Awaiting receipt",160)),
  status:_one(l.status,["confirmed","awaiting"],"awaiting")}));
 const quests=(Array.isArray(raw.quests)?raw.quests:seed.quests).filter(q=>q&&typeof q==="object").map((q,i)=>({
  id:_str(q.id,"q"+(i+1),40),action:_str(q.action,"Quest",120),reward:_int(q.reward,0,0,1000),
  done:q.done===true,started:q.started===true}));
 const fosters=(Array.isArray(raw.fosters)?raw.fosters:seed.fosters).filter(f=>f&&typeof f==="object").map((f,i)=>({
  id:_str(f.id,"f"+(i+1),40),label:_str(f.label,"Foster home",120),species:_one(f.species,["cat","dog"],"cat"),
  size:_one(f.size,["small","medium","large"],"small"),exp:_one(f.exp,["experienced","new"],"new"),
  weeks:_int(f.weeks,4,0,52),other:f.other===true}));
 const colonies=(Array.isArray(raw.colonies)?raw.colonies:seed.colonies).filter(c=>c&&typeof c==="object").map((c,i)=>({
  id:_str(c.id,"c"+(i+1),40),region:_str(c.region,"Colony area (blurred)",120),
  cats:_int(c.cats,0,0,10000),dogs:_int(c.dogs,0,0,10000),unster:_int(c.unster,0,0,10000),
  kittens:_int(c.kittens,0,0,10000),tnr:_int(c.tnr,0,0,10000)}));
 const care=(Array.isArray(raw.care)?raw.care:seed.care).filter(k=>k&&typeof k==="object"&&ids.has(k.animal)).map((k,i)=>{
  const low=_int(k.low,0,0,100000);
  return {id:_str(k.id,"k"+(i+1),40),animal:k.animal,condition:_str(k.condition,"Vet care",120),
   procedure:_str(k.procedure,"Treatment",120),low,high:Math.max(low,_int(k.high,low,0,100000)),
   urgency:_one(k.urgency,["high","medium","low"],"medium"),
   stage:_one(k.stage,["intake","funding","treating","recovery","home","followup"],"intake")}});
 const overrides={}; for(const [k,v] of Object.entries(_obj(raw.overrides)))
  if(ids.has(k)&&Number.isFinite(+v))overrides[k]=_int(v,0,0,100);
 const checkins={}; for(const [k,v] of Object.entries(_obj(raw.checkins)))
  if(ids.has(k)&&typeof v==="string")checkins[k]=v.slice(0,300);
 const tasks=(Array.isArray(raw.tasks)&&raw.tasks.length?raw.tasks:seed.tasks)
 .filter(t=>t&&typeof t==="object").map((t,i)=>({id:_str(t.id,"t"+(i+1),40),
   label:_str(t.label,"Field task",120),status:_one(t.status,["open","claimed","done"],"open")}));
 const sprintDone={}; for(const [k,v] of Object.entries(_obj(raw.sprintDone))) if(/^[\w-]+:[a-z]+$/.test(k)&&v===true)sprintDone[k]=true;
 const fosterDecisions={}; for(const [k,v] of Object.entries(_obj(raw.fosterDecisions)))
  if(/^[\w-]+:[\w-]+$/.test(k)&&["accepted","declined"].includes(v))fosterDecisions[k]=v;
 const outcomes=(Array.isArray(raw.outcomes)?raw.outcomes:[]).filter(o=>o&&typeof o==="object").slice(-500).map(o=>({
  id:_str(o.id,"o",60),animal:_str(o.animal,"",40),name:_str(o.name,"Animal",30),
  risk:_num(o.risk,0,0,1),longWait:o.longWait===true,
  date:typeof o.date==="string"?o.date.slice(0,10):""}));
 const pp=_obj(raw.passport);
 return {animals,ledger,quests,fosters,colonies,care,overrides,checkins,tasks,fosterDecisions,sprintDone,outcomes,sprintCommitted:typeof raw.sprintCommitted==="string"?raw.sprintCommitted.slice(0,40):"",
  pool:_int(raw.pool,0,0,1000000),trust:_int(raw.trust,50,0,100),botTested:raw.botTested===true,
  passport:{pet:_str(pp.pet,seed.passport.pet,40),species:_one(pp.species,["cat","dog"],"cat"),
   next:_str(pp.next,seed.passport.next,120),allocation:_int(pp.allocation,0,0,100000),
   lastPaid:typeof pp.lastPaid==="string"&&/^\d{4}-\d{2}$/.test(pp.lastPaid)?pp.lastPaid:""}}}
let S; try{S=sanitize(JSON.parse(localStorage.getItem("pawloop")))}catch(e){S=SEED()}
let screen="today", selected="", role="Shelter", donor={species:"any",budget:50,freq:"once",type:"any"}, lastStamp="";
let saveWarned=false;
const save=()=>{try{localStorage.setItem("pawloop",JSON.stringify(S));saveWarned=false;return true}
 catch(e){if(!saveWarned){saveWarned=true;
  toast("Could not save local data in this browser (storage full or blocked) — changes may be lost on reload.")}
  return false}};
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rm=v=>`RM${Math.round(v)}`;
const rmSigned=v=>v>0?"+"+rm(v):v<0?"−"+rm(-v):rm(0);
const ageLabel=a=>a.age<1?Math.max(1,Math.round(a.age*12))+" months"
 :a.age<2?a.age+" years":(Number.isInteger(a.age)?a.age:a.age.toFixed(1))+" years";
const LEDGER_TYPES={donation:"Donation",sponsor_pool:"Sponsor pool",
 milestone_release:"Milestone release",premium_allocation:"Premium allocation",
 premium_platform:"Premium — platform share",matching:"Matching pool out",
 voucher:"TNR voucher out",override:"Override record",foster_match:"Foster match record",receipt_upload:"Receipt upload",deadline:"Foster deadline record",scenario:"Scenario applied",sprint:"Rescue Sprint record",outcome:"Outcome record"};
const typeLabel=t=>LEDGER_TYPES[t]||String(t).replace(/_demo$/,"").replace(/_/g," ");
const _recent={};
const guardOnce=key=>{const now=Date.now();
 if(_recent[key]&&now-_recent[key]<800)return false;_recent[key]=now;return true};
let costCalc={donors:20,gift:35,premium:5,sponsor:210,support:0,feePct:3,feeFixed:1.3};
let impactCut=20;
const OFFICIAL={auc:0.6790,ap:0.6726,brier:0.2258,logistic:{auc:0.6541,ap:0.6483,brier:0.2319},n:14993,positive:0.4973,groups:5595,notebook:"https://www.kaggle.com/code/vexorhq/notebookcea07ef92a/edit",importance:[["age × quantity",0.0301],["Breed1",0.0264],["Sterilized",0.0119],["photo label score",0.0112],["Age",0.0076],["Gender",0.0072],["photos per quantity",0.0069],["FurLength",0.0060]]};
/* ---- Long-Wait Risk model (same coefficients as notebook/train script) ---- */
function features(a){return [Math.min(a.age,12)/3,a.size==="large"?1:0,a.sterilized?1:0,a.vaccinated?1:0,a.photos/4,a.desc/100,a.health?1:0,a.species==="cat"?1:0]}
function _tree(t,x){while(Array.isArray(t))t=x[t[0]]<=t[1]?t[2]:t[3];return t}
/* Exact official HGB inference. Weights: official-model.js, generated from
   model/model_official.json (Kaggle notebook export, 109 trees, 6,649 nodes).
   The web profile only carries a subset of the 55 training inputs; fields the
   profile does not know (breed, colour, state, sentiment, photo metadata)
   take the exported training median/mode, exactly as the notebook pipeline
   imputes missing values. Trees, baseline and Platt calibration are exact. */
const OFFICIAL_MODEL=(typeof window!=="undefined"&&window.PAWLOOP_OFFICIAL_MODEL)||null;
const _catIndex=(()=>{const m={};if(!OFFICIAL_MODEL)return m;
 OFFICIAL_MODEL.transformed_features.forEach((name,i)=>{
  if(!name.startsWith("cat__"))return;const rest=name.slice(5);
  for(const f of OFFICIAL_MODEL.categorical_features)
   if(rest.startsWith(f+"_")){(m[f]||(m[f]={}))[rest.slice(f.length+1)]=i;break}});
 return m})();
function officialInput(a){
 const M=OFFICIAL_MODEL,input={...M.numeric_medians,...M.categorical_modes};
 const ageMonths=Math.max(0,(+a.age||0)*12),photos=Math.max(0,+a.photos||0);
 const story=String(a.story||""),text=(story+" "+String(a.need||"")).toLowerCase();
 const words=Math.max(0,+a.desc||0);
 Object.assign(input,{
  Type:a.species==="cat"?2:1,Age:ageMonths,
  Gender:a.sex==="male"?1:a.sex==="female"?2:3,
  MaturitySize:{small:1,medium:2,large:3}[a.size]||2,
  Vaccinated:a.vaccinated?1:2,Sterilized:a.sterilized?1:2,
  Health:a.health?2:1,Quantity:Math.max(1,+a.quantity||1),Fee:Math.max(0,+a.fee||0),
  VideoAmt:Math.max(0,+a.videos||0),PhotoAmt:photos,
  FurLength:{short:1,medium:2,long:3}[a.fur]||M.categorical_modes.FurLength,
  Dewormed:{yes:1,no:2,unknown:3}[a.dewormed]||M.categorical_modes.Dewormed,
  name_len:String(a.name||"").length,has_name:a.name?1:0,
  desc_len:Math.round(words*6.22),desc_words:words,
  desc_avg_word_len:M.numeric_medians.desc_avg_word_len,
  desc_exclaim:(story.match(/!/g)||[]).length,
  desc_question:(story.match(/\?/g)||[]).length,
  desc_digit_count:(story.match(/\d/g)||[]).length,
  desc_upper_ratio:story.length?(story.match(/[A-Z]/g)||[]).length/story.length:0,
  photo_per_quantity:photos/Math.max(1,+a.quantity||1),age_x_quantity:ageMonths*Math.max(1,+a.quantity||1)});
 for(const kw of ["urgent","free","cute","friendly","playful","vaccinated",
   "neutered","spayed","adopt","rescue","healthy","loving"])
  input["kw_"+kw]=text.includes(kw)?1:0;
 if(text.includes("vaccine"))input.kw_vaccinated=1;
 if(text.includes("neuter"))input.kw_neutered=1;
 if(text.includes("spay"))input.kw_spayed=1;
 return input}
function officialFeatures(a){
 const M=OFFICIAL_MODEL,input=officialInput(a);
 const x=new Array(M.transformed_features.length).fill(0);
 M.numeric_features.forEach((f,i)=>{const v=+input[f];
  x[i]=Number.isFinite(v)?v:M.numeric_medians[f]});
 for(const f of M.categorical_features){
  const cols=_catIndex[f]||{},value=String(Math.round(+input[f]));
  if(cols[value]!=null)x[cols[value]]=1;
  else if((M.onehot_categories[f]||[]).includes(value)&&cols.infrequent_sklearn!=null)
   x[cols.infrequent_sklearn]=1}
 return x}
function _hgbTree(nodes,x){let i=0;for(;;){const n=nodes[i];if(n[5])return n[4];
 const v=x[n[0]];
 i=(v==null||Number.isNaN(v))?(n[6]?n[2]:n[3]):(v<=n[1]?n[2]:n[3])}}
const _riskCache=new Map();
function hgbRisk(a){
 const key=[a.species,a.age,a.sex,a.size,a.sterilized,a.vaccinated,a.health,
  a.photos,a.desc,a.name,a.story,a.need,a.fur,a.dewormed,a.videos,a.fee,a.quantity].join("|");
 if(_riskCache.has(key))return _riskCache.get(key);
 const x=officialFeatures(a);let z=OFFICIAL_MODEL.baseline_prediction;
 for(const t of OFFICIAL_MODEL.trees)z+=_hgbTree(t,x);
 const c=OFFICIAL_MODEL.platt_calibration_mean_of_folds;
 const p=1/(1+Math.exp(-(c.coef*z+c.intercept)));
 if(_riskCache.size>600)_riskCache.clear();
 _riskCache.set(key,p);return p}
function risk(a){if(OFFICIAL_MODEL)return hgbRisk(a);
 const x=features(a);let z=MODEL.base_logit;
 for(const t of MODEL.trees)z+=MODEL.lr*_tree(t,x);
 return 1/(1+Math.exp(-(MODEL.platt[0]*z+MODEL.platt[1])))}
/* Counterfactual deltas: risk change if one lever is pulled, model-only. */
function explainDeltas(a){const base=risk(a);
 const levers=[["6 good photos",{photos:Math.max(a.photos,6)}],
  ["Full profile (100 words)",{desc:Math.max(a.desc,100)}],
  ["Sterilised",{sterilized:true}],["Vaccinated",{vaccinated:true}],
  ["Health issue resolved",{health:false}]];
 return levers.map(([label,patch])=>({label,delta:risk({...a,...patch})-base}))
 .sort((x,y)=>x.delta-y.delta)}
function reasons(a){const r=[];
 if(a.age>=6)r.push("senior"); if(a.photos<=1)r.push("few photos"); if(a.desc<25)r.push("thin profile");
 if(a.health)r.push("health needs"); if(a.size==="large")r.push("large size"); if(!a.sterilized)r.push("not sterilised");
 if(a.wait>=60)r.push(a.wait+" days waiting"); if(!r.length)r.push("profile looks complete");
 return r.slice(0,3).join(", ")}
function priority(a){const base=Math.round(100*(0.62*risk(a)+0.23*Math.min(a.wait,120)/120+0.15*(1-a.raised/Math.max(a.target,1))));
 return S.overrides[a.id]!=null?S.overrides[a.id]:base}
/* Uncertainty band from calibration-bin support: thin bins = wider band.
   Interval width from legacy calibration-bin support; not an official-model interval or field-accuracy promise. */
function riskBand(a){const r=risk(a);const bin=MODEL.calibration?MODEL.calibration.reduce((best,b)=>Math.abs(b.pred-r)<Math.abs(best.pred-r)?b:best,MODEL.calibration[0]):{n:100};
 const half=Math.min(.22,Math.max(.04,1.4/Math.sqrt(Math.max(bin.n,1))+.03));
 return {lo:Math.max(0,r-half),hi:Math.min(1,r+half),n:bin.n}}
/* Adoption readiness: transparent checklist score, rules not ML. */
function readiness(a){const items=[
 ["6+ good photos",a.photos>=6,20],["Full story (80+ words)",a.desc>=80,15],
 ["Sterilised",!!a.sterilized,15],["Vaccinated",!!a.vaccinated,15],
 ["Health plan clear",!a.health,15],["Need fully funded",leftOf(a)<=0,20]];
 return {score:items.reduce((t,i)=>t+(i[1]?i[2]:0),0),items,
  next:(items.find(i=>!i[1])||["Ready to promote — share the campaign"])[0]}}
const queue=()=>[...S.animals].sort((x,y)=>priority(y)-priority(x)||y.wait-x.wait||String(x.id).localeCompare(String(y.id)));
if(!selected&&queue()[0])selected=queue()[0].id;
const label=p=>p>=70?["Urgent push","urgent"]:p>=50?["Push today","push"]:["Watch","watch"];
const fosterWeeks=a=>Math.max(2,Math.round(2+10*risk(a)));
const kitCost=a=>Math.round(40+22*fosterWeeks(a)+(a.health?45:0));
const leftOf=a=>Math.max(a.target-a.raised,0);
/* Nominal tombol tidak pernah melebihi sisa target: yang dilabeli = yang masuk ledger. */
const capped=(a,amt)=>Math.min(amt,leftOf(a));
const ask=a=>{const left=leftOf(a);if(left<=0)return 0;
 return Math.min(left,Math.max(10,Math.round(left/3/5)*5||10))};
let toastTimer=null;
function toast(m){const t=$("#toast");clearTimeout(toastTimer);t.textContent="";
 requestAnimationFrame(()=>{t.textContent=m;t.classList.add("show");
  toastTimer=setTimeout(()=>t.classList.remove("show"),3400)})}
function addLedger(type,labelText,amount,evidence,status){S.ledger.unshift({id:"l"+Date.now()+Math.random().toString(36).slice(2,6),type,label:labelText,amount,evidence:evidence||"Awaiting receipt",status:status||(evidence?"confirmed":"awaiting")});save()}
function fund(id,amount,what){const a=S.animals.find(x=>x.id===id);if(!a)return false;
 const left=Math.max(a.target-a.raised,0);
 if(left<=0){toast(a.name+"'s campaign is already fully funded.");return false}
 if(!guardOnce("fund:"+id+":"+amount+":"+what)){toast("That gift was just recorded — not counted twice.");return false}
 const give=Math.min(amount,left);
 a.raised+=give;addLedger("donation",`${a.name} — ${what}`,give);
 lastStamp=a.id;save();render();
 toast(`${rm(give)} pledged for ${a.name} — ${what}. Ledger: awaiting receipt.`);
 return true}
/* ---- icons (stroke SVG, draw on active) ---- */
const ICONS={
 today:'<path d="M4 12a8 8 0 0 1 16 0"/><path d="M7.5 12a4.5 4.5 0 0 1 9 0"/><circle cx="12" cy="12" r="1.6"/>',
 triage:'<path d="M4 6h16M4 12h11M4 18h7"/><circle cx="19" cy="18" r="2"/>',
 foster:'<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/><path d="M12 17s-2.4-1.6-2.4-3.2c0-1 .8-1.8 1.7-1.8.4 0 .7.2.7.2s.3-.2.7-.2c.9 0 1.7.8 1.7 1.8C14.4 15.4 12 17 12 17Z"/>',
 colony:'<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.4"/>',
 care:'<path d="M12 4v16M4 12h16"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
 donor:'<path d="M12 20s-7-4.3-7-9.5C5 7.5 7 5.5 9.4 5.5c1.1 0 2 .5 2.6 1.3.6-.8 1.5-1.3 2.6-1.3C17 5.5 19 7.5 19 10.5 19 15.7 12 20 12 20Z"/>',
 quest:'<path d="M5 21V4"/><path d="M5 5h12l-2.5 3.5L17 12H5"/>',
 sprint:'<path d="M4 19c4-1 4-6 8-7s4-5 8-6"/><circle cx="4" cy="19" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="6" r="2"/>',
 lab:'<path d="M10 3h4M11 3v5.5L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L13 8.5V3"/><path d="M8 15h8"/>',
 passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17c1-1.6 6-1.6 7 0"/>',
 ledger:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1Z"/><path d="M5 17h14M9 8h6M9 11.5h4"/>',
 evidence:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
 campaign:'<path d="M4 10v4h3l7 4V6l-7 4Z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
 add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg>`;
const NAV=[["today","Today"],["triage","Triage"],["foster","Foster"],["colony","Colony"],["care","Care"],["donor","Donor"],["quest","Quest"],["passport","Passport"],["ledger","Ledger"],["evidence","Evidence"],["lab","Lab"],["sprint","Sprint"]];
function renderNav(){
 /* Navbar model baru (26 Des 2026): desktop sidebar lebar berlabel
    berkelompok, mobile dock bawah penuh + Add terangkat di tengah. */
 const groups=[["Dispatch",0,2],["Care",2,5],["Fund",5,8],["Proof",8,12]];
 const cur=id=>screen===id?' aria-current="page"':"";
 const key=i=>i<9?String(i+1):i===9?"0":"";
 $("#rail").innerHTML=
  `<div class="rail-brand"><span class="brand-mark" aria-hidden="true"></span><span><strong>PawLoop OS</strong><small>After-Hours Shelter</small></span></div>`
  +groups.map(([label,a,b])=>`<div class="grp"><p class="grp-label">${label}</p>${NAV.slice(a,b).map(([id,t],j)=>{
   const i=a+j;return `<button class="nav-btn ${screen===id?"active":""}" data-go="${id}"${cur(id)}><span class="nav-ic">${icon(id)}</span><span class="nav-tx">${t}</span>${key(i)?`<kbd aria-hidden="true">${key(i)}</kbd>`:""}</button>`}).join("")}</div>`).join("")
  +`<button class="nav-add ${screen==="add"?"active":""}" data-go="add"${cur("add")}><span class="nav-ic">${icon("add")}</span><span>Add animal</span></button>`;
 const tabs=[["today","Today"],["triage","Triage"],["add","Add"],["donor","Donor"],["more","More"]];
 const tabIds=tabs.map(t=>t[0]);
 $("#tabbar").innerHTML=tabs.map(([id,t])=>{const on=screen===id||(id==="more"&&!tabIds.includes(screen));
  return `<button class="nav-btn ${id==="add"?"nav-center":""} ${on?"active":""}" data-go="${id}"${on?' aria-current="page"':""}><span class="nav-ic">${icon(id)}</span><span class="nav-tx">${t}</span></button>`}).join("");
 document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{screen=b.dataset.go;render();$("#screen").focus()});
}
function strip(){
 const q=queue(),urgent=q.filter(a=>priority(a)>=70).length;
 const awaiting=S.ledger.filter(l=>l.status==="awaiting").length;
 const medHigh=q.filter(a=>medicalSignal(a).level==="high").length;
 const dueSoon=q.filter(a=>{const f=fosterSignal(a);return f.days!=null&&f.days<=3}).length;
 const overdue=q.filter(a=>{const f=fosterSignal(a);return f.days!=null&&f.days<0}).length;
 $("#strip").innerHTML=`<span class="dot" aria-hidden="true"></span><span>${urgent} animal${urgent===1?"":"s"} need${urgent===1?"s":""} a push today</span>`;
}
function qrow(a,i){const p=priority(a),[t,c]=label(p);return `<button class="qrow ${selected===a.id?"sel":""}" style="animation-delay:${Math.min(i,8)*40}ms" data-sel="${a.id}" aria-label="Queue ${i+1}: ${esc(a.name)}, priority ${p} of 100, ${t}">
 <span class="qnum">${i+1}</span><img src="${esc(a.img.replace("img/","img/thumb/"))}" alt="${esc(a.name)}, ${esc(a.status)}" loading="lazy" width="62" height="62" onerror="this.onerror=null;this.src='img/${a.species==="cat"?"miso":"barkley"}.jpg'">
 <span class="qmeta"><strong>${esc(a.name)} · ${esc(a.species)}, ${ageLabel(a)}</strong><small>${esc(reasons(a))}</small><small>${esc(a.need)}</small>${signalTags(a)}</span>
 <span><span class="qscore">${p}</span><br><span class="tag ${c}">${t}</span></span></button>`}
function queueCol(title,list){const rows=list||queue();return `<section class="col-queue"><p class="label">${title||"Dispatch queue — Long-Wait Risk priority"}</p><div class="queue">${rows.length?rows.map(qrow).join(""):'<p class="muted">No animals in this list right now.</p>'}</div>
 <p class="small muted">Risk raises promotion priority — vulnerable animals are pushed up, never hidden. Model ${MODEL.model_version} (official starter HGB AUC 0.6790).</p></section>`}
function subject(a){const p=priority(a),[t,c]=label(p);
 const pct=Math.min(100,Math.max(0,Math.round(a.raised/Math.max(a.target,1)*100)));
 return `<section class="panel col-subject">
 <div class="hero-wrap">
  <img class="hero-img" fetchpriority="high" decoding="async" src="${esc(a.img)}" alt="${esc(a.name)}, ${esc(a.status)} in ${esc(a.region)}" onerror="this.onerror=null;this.src='img/${a.species==="cat"?"miso":"barkley"}.jpg'">
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="hero-overlay">
   <span class="tag hero-tag">${a.placeholder||a.photos===0?"Representative photo — shelter photo pending":"Representative photo"}</span>
   <div class="hero-row"><div><h2 class="disp hero-name">${esc(a.name)}</h2>
   <div class="hero-meta">${esc(a.species)} · ${ageLabel(a)} · ${esc(a.size)} · ${esc(a.status)} · ${esc(a.region)} · waiting ${a.wait} days</div></div>
   <div class="score-ring" style="--p:${p}" role="img" aria-label="Priority ${p} of 100, ${t}"><b>${p}</b><small>/100</small></div></div>
   <span class="tag ${c}">${t}</span>
  </div>
 </div>
 <div class="kv"><span>Profile</span><strong>${esc(a.sex)} · ${a.sterilized?"sterilised":"not sterilised"} · ${a.vaccinated?"vaccinated":"not vaccinated"} · ${a.photos} photo${a.photos===1?"":"s"}</strong></div>
 <p>${esc(a.story)}</p>
 <div class="kv"><span>Long-Wait Risk (official model)</span><strong class="mono">${Math.round(risk(a)*100)}% <small class="muted">band ${Math.round(riskBand(a).lo*100)}–${Math.round(riskBand(a).hi*100)}% · bin n=${riskBand(a).n}</small> — ${esc(reasons(a))}</strong></div>
 <div class="readiness glass-card"><div class="kv"><span>Adoption readiness</span><strong>${readiness(a).score}/100</strong></div>
 <div class="bar readiness-bar" role="progressbar" aria-valuenow="${readiness(a).score}" aria-valuemin="0" aria-valuemax="100" aria-label="Adoption readiness"><i style="width:${readiness(a).score}%"></i></div>
 <p class="small" style="margin:6px 0 0">Next best action: <strong>${esc(readiness(a).next)}</strong></p>
 <div class="ready-chips">${readiness(a).items.map(i=>`<span class="tag ${i[1]?"ok":"wait"}">${i[1]?"✓":"○"} ${esc(i[0])}</span>`).join(" ")}</div></div>
 <div class="triage-signals" aria-label="Triage signals for ${esc(a.name)}">
  ${(()=>{const sc=allocScore(a);const meter=(label,val,note,cls)=>`<div class="signal-meter"><span>${label}<br><small>${note}</small></span><span class="signal-bar"><i class="${cls}" style="width:${val}%"></i></span><strong>${val}</strong></div>`;
  return meter("Long-wait priority",sc.priority,"official ML + wait + gap","mix-p")
   +meter("Medical urgency",sc.med.score,esc(sc.med.level+" — "+sc.med.src),"mix-m")
   +meter("Foster deadline",sc.fos.score,esc(sc.fos.label),"mix-f")
   +`<div class="kv"><span>Allocator score (${esc(ALLOC_STRATEGIES[allocStrategy].label)})</span><strong>${sc.total} = ${sc.parts[0]} + ${sc.parts[1]} + ${sc.parts[2]}</strong></div>`})()}
 </div>
 <div class="kv"><span>Concrete need</span><strong>${esc(a.need)}</strong></div>
 <div class="kv"><span>Pledged so far (receipts confirm in ledger)</span><strong class="mono">${rm(a.raised)} / ${rm(a.target)}</strong></div>
 <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${rm(a.raised)} of ${rm(a.target)} pledged, ${pct}%" aria-label="Campaign progress"><i style="width:${pct}%"></i></div>
 ${lastStamp===a.id?'<p><span class="stamp- stamp-fall" role="img" aria-label="Fully funded">FUNDED</span></p>':""}
</section>`}
function actionCol(a){const left=leftOf(a),askAmt=ask(a);
 const altLow=capped(a,Math.max(10,askAmt-15)),altHigh=capped(a,askAmt+25);
 return `<aside class="panel"><p class="label">Action — money to a concrete need</p>
 <h2>Fund ${esc(a.name)}'s next step</h2>
 <div class="kv"><span>Recommended ask</span><strong class="mono">${left>0?rm(askAmt):"—"}</strong></div>
 <div class="kv"><span>Foster forecast</span><strong>${fosterWeeks(a)} weeks · kit ${rm(kitCost(a))}</strong></div>
 ${left>0?`<div class="kv"><span>Alternatives</span><span>
  ${altLow!==askAmt?`<button class="btn small" data-fund="${a.id}" data-amt="${altLow}" data-what="${esc(a.need)}">Give ${rm(altLow)}</button>`:""}
  ${altHigh!==askAmt?`<button class="btn small" data-fund="${a.id}" data-amt="${altHigh}" data-what="${esc(a.need)}">Give ${rm(altHigh)}</button>`:""}</span></div>`:""}
 <p>${left>0?`<button class="btn primary" data-fund="${a.id}" data-amt="${askAmt}" data-what="${esc(a.need)}">Fund the need — ${rm(askAmt)}</button>`
  :`<button class="btn primary" disabled>Fully funded</button>`}</p>
 <p><button class="btn" data-go2="campaign" style="width:100%">Open campaign + Story Studio</button></p>
 <p><button class="btn lab-cta" data-go2="lab" style="width:100%">Scenario Lab — what moves the needle?</button></p>
 <p><button class="btn share-btn" data-share="${a.id}" style="width:100%">Copy share link — ${esc(a.name)} dispatch</button></p>
 <p class="small muted">Simulated checkout only. Production: licensed provider pays the verified shelter directly per milestone.</p></aside>`}
const NEED_TYPES={any:null,"foster kit":/foster kit|food|litter/i,vet:/vaccine|vet|dental|steril|neuter|tnr|treatment|check/i,showcase:/showcase|boost/i};
function donorMatches(){return S.animals.map(a=>{let s=priority(a);const why=[];
  if(donor.species!=="any"&&a.species===donor.species){s+=18;why.push("matches species preference")}
  else if(donor.species!=="any"){s-=25;why.push("outside your "+donor.species+" preference — shown only for dispatch priority")}
  const nt=NEED_TYPES[donor.type];
  if(nt&&nt.test(a.need)){s+=10;why.push("matches "+donor.type+" need type")}
  else if(nt)why.push("different need type than "+donor.type);
  if(leftOf(a)<=0){s-=60;why.push("already fully funded")}
  else if(ask(a)<=donor.budget){s+=14;why.push("ask fits "+rm(donor.budget)+" budget")}
  const _med=medicalSignal(a),_fos=fosterSignal(a);
  if(_med.level==="high"){s+=12;why.push("medical urgency high")}
  else if(_med.level==="medium"){s+=6;why.push("medical urgency medium")}
  if(_fos.days!=null&&_fos.days<=3){s+=10;why.push(_fos.label)}
  else if(_fos.days!=null&&_fos.days<=7){s+=5;why.push(_fos.label)}
  if(a.wait>=60)why.push(a.wait+" days waiting"); if(!why.length)why.push("highest dispatch priority");
  return {a,score:Math.max(0,Math.min(100,Math.round(s))),why:why.join(" · ")}}).sort((x,y)=>y.score-x.score)}

/* ---- Dispatch Allocator v2 (round 11): multi-factor, transparent ----
   Long-Wait priority (official HGB) + medical urgency (care cases / intake
   flag) + foster deadline countdown. Medical/foster are operational rule
   signals, NOT model outputs — labelled as such everywhere they appear. */
const MED_SCORE={high:100,medium:62,low:30,none:0};
function medicalSignal(a){
 let level=a.med||(a.health?"medium":"none"),src=level==="none"?"no medical flag":"intake flag";
 for(const k of S.care)if(k.animal===a.id&&MED_SCORE[k.urgency]>=MED_SCORE[level]){
  level=k.urgency;src="CareSplit case: "+k.condition}
 return {level,score:MED_SCORE[level],src}}
function fosterSignal(a){
 if(!_isoOk(a.fosterDue))return {days:null,score:0,due:null,label:"no foster deadline set"};
 const d=daysUntil(a.fosterDue);
 const score=Math.round(100*Math.exp(-Math.max(d,0)/9));
 const when=d<0?Math.abs(d)+" day"+(d===-1?"":"s")+" overdue"
  :d===0?"due today":d===1?"due tomorrow":"in "+d+" days";
 return {days:d,score,due:a.fosterDue,
  label:"foster placement due "+fmtDate(a.fosterDue)+" ("+when+")",when}}
const ALLOC_STRATEGIES={
 balanced:{label:"Balanced",w:[.52,.28,.20],note:"Long-wait leads, medical and deadline can overtake."},
 medical:{label:"Medical first",w:[.34,.48,.18],note:"Vet urgency leads — treating cases jump the queue."},
 foster:{label:"Foster deadline",w:[.34,.18,.48],note:"Placement countdown leads — expiring foster slots first."},
 longwait:{label:"Long-wait",w:[.78,.12,.10],note:"Closest to the old priority-only split."}};
let allocBudget=300, allocStrategy="balanced";
function allocScore(a,strategy){
 const w=(ALLOC_STRATEGIES[strategy||allocStrategy]||ALLOC_STRATEGIES.balanced).w;
 const pr=priority(a),med=medicalSignal(a),fos=fosterSignal(a);
 const parts=[w[0]*pr,w[1]*med.score,w[2]*fos.score];
 return {total:Math.round(parts[0]+parts[1]+parts[2]),priority:pr,med,fos,
  parts:parts.map(v=>Math.round(v))}}
const allocQueue=strategy=>[...S.animals]
.map(a=>({a,s:allocScore(a,strategy)}))
.sort((x,y)=>y.s.total-x.s.total||y.s.priority-x.s.priority);
function allocPlan(budget,strategy){let left=budget;const rows=[];
 const baseRank={};queue().forEach((a,i)=>baseRank[a.id]=i+1);
 allocQueue(strategy).forEach((r,i)=>{const gap=leftOf(r.a);if(gap<=0||left<=0)return;
  const give=Math.min(gap,left);
  rows.push({a:r.a,give,full:give>=gap,s:r.s,rank:i+1,baseRank:baseRank[r.a.id],
   moved:baseRank[r.a.id]-(i+1)});left-=give});
 return {rows,spent:budget-left,leftover:left,
  fully:rows.filter(r=>r.full).length,
  medicalCovered:rows.filter(r=>r.s.med.level==="high"||r.s.med.level==="medium").length,
  deadlineCovered:rows.filter(r=>r.s.fos.days!=null&&r.s.fos.days<=7).length,
  waitCovered:rows.reduce((t,r)=>t+Math.round(r.a.wait*r.give/Math.max(r.a.target,1)),0)}}
function signalTags(a){
 const med=medicalSignal(a),fos=fosterSignal(a),tags=[];
 if(med.level==="high")tags.push('<span class="tag urgent">Medical: high</span>');
 else if(med.level==="medium")tags.push('<span class="tag push">Medical: medium</span>');
 if(fos.days!=null&&fos.days<=14)
  tags.push(`<span class="tag ${fos.days<=3?"urgent deadline-pulse":"push"}">${fos.days<0?"Foster OVERDUE "+fmtShort(fos.due):"Foster due "+fmtShort(fos.due)+" · "+fos.days+"d"}</span>`);
 return tags.length?`<span class="signal-tags">${tags.join(" ")}</span>`:""}
function allocator(){const p=allocPlan(allocBudget);
 const strat=ALLOC_STRATEGIES[allocStrategy];
 const segCols=["#5B8C3E","#B9E86B","#14634F","#E8A33D","#2E5B3A","#9BD84E","#8A5A08","#526355"];
 return `<section class="panel alloc warroom"><div class="alloc-head"><div>
  <p class="label">Dispatch Allocator v2 — war room</p><h2>Split a budget by urgency, not just waiting</h2>
  <p class="small">Score = long-wait priority + medical urgency + foster deadline.
  Medical and deadline are transparent rule signals; only long-wait is the
  official ML model. Preview only until you commit — simulated money.</p>
  <div class="chips" role="group" aria-label="Allocator strategy">
  ${Object.entries(ALLOC_STRATEGIES).map(([id,st])=>`<button class="chip ${allocStrategy===id?"on":""}" data-alloc-strategy="${id}" aria-pressed="${allocStrategy===id}">${st.label}</button>`).join("")}</div>
  <p class="small alloc-note">${esc(strat.note)} Weights: priority ${Math.round(strat.w[0]*100)}% · medical ${Math.round(strat.w[1]*100)}% · foster deadline ${Math.round(strat.w[2]*100)}%.</p></div>
  <div class="alloc-budget"><label for="allocRange">Budget <strong class="mono">${rm(allocBudget)}</strong></label><br>
  <input type="range" id="allocRange" min="50" max="1000" step="10" value="${allocBudget}" aria-label="Allocator budget in ringgit"></div></div>
  <div class="alloc-stack" role="img" aria-label="Budget split: ${p.rows.map(r=>esc(r.a.name)+" "+rm(r.give)).join(", ")||"nothing allocated"}">
  ${p.rows.map((r,i)=>`<i style="width:${allocBudget?r.give/allocBudget*100:0}%;background:${segCols[i%segCols.length]}" title="${esc(r.a.name)} ${rm(r.give)}"></i>`).join("")}</div>
  <p class="small"><strong>${rm(p.spent)}</strong> to ${p.rows.length} animal${p.rows.length===1?"":"s"} · ${p.fully} fully funded · ${p.medicalCovered} medical case${p.medicalCovered===1?"":"s"} covered · ${p.deadlineCovered} foster deadline${p.deadlineCovered===1?"":"s"} due by ${fmtShort(addDaysISO(todayISO(),7))} covered · ~${p.waitCovered} wait-days${p.leftover?` · ${rm(p.leftover)} left over (queue fully covered)`:""}</p>
  <div class="alloc-rows">${p.rows.length?p.rows.map((r,i)=>`<div class="alloc-row" style="animation-delay:${i*60}ms">
   <img src="${esc(r.a.img.replace("img/","img/thumb/"))}" alt="${esc(r.a.name)}" loading="lazy" onerror="this.onerror=null;this.src='img/${r.a.species==="cat"?"miso":"barkley"}.jpg'">
   <span><strong>${i+1}. ${esc(r.a.name)}</strong> — ${esc(r.a.need)} ${signalTags(r.a)}<br>
   <small>alloc score <strong>${r.s.total}</strong> = priority ${r.s.parts[0]} + medical ${r.s.parts[1]} (${r.s.med.level}) + foster ${r.s.parts[2]} (${r.s.fos.days==null?"no deadline":fmtShort(r.s.fos.due)+" · "+(r.s.fos.days<0?Math.abs(r.s.fos.days)+"d overdue":r.s.fos.days+"d left")})${r.moved>0?` · <strong class="moved-up">up ${r.moved} place${r.moved===1?"":"s"} vs priority-only</strong>`:r.moved<0?` · down ${-r.moved} vs priority-only`:" · same as priority-only"} · ${r.full?"fully funded by this plan":"partial — "+rm(leftOf(r.a)-r.give)+" still open"}</small>
   <span class="score-mix" aria-hidden="true"><i class="mix-p" style="width:${r.s.total?r.s.parts[0]/r.s.total*100:0}%"></i><i class="mix-m" style="width:${r.s.total?r.s.parts[1]/r.s.total*100:0}%"></i><i class="mix-f" style="width:${r.s.total?r.s.parts[2]/r.s.total*100:0}%"></i></span></span>
   <span class="amt">${rm(r.give)}</span></div>`).join(""):'<p>Queue fully funded — nothing to allocate.</p>'}</div>
  <p class="small alloc-legend"><span class="dot-mix mix-p"></span> priority <span class="dot-mix mix-m"></span> medical <span class="dot-mix mix-f"></span> foster deadline</p>
  <p style="margin-top:14px"><button class="btn primary" id="allocCommit" ${p.rows.length?"":"disabled"}>Commit ${esc(strat.label)} plan — ${rm(p.spent)}</button></p></section>`}
/* ---- round 12: deadline calendar (real dates, counts down daily) ---- */
function deadlineList(){return S.animals.filter(a=>_isoOk(a.fosterDue))
.map(a=>({a,f:fosterSignal(a)})).sort((x,y)=>x.f.days-y.f.days||priority(y.a)-priority(x.a))}
function deadlineCalendar(){
 const list=deadlineList(),overdue=list.filter(r=>r.f.days<0);
 const cells=[];
 for(let i=0;i<7;i++){const iso=addDaysISO(todayISO(),i);
  const due=list.filter(r=>r.f.due===iso);
  const d=new Date(iso+"T12:00:00");
  cells.push(`<div class="cal-cell ${i===0?"today":""} ${due.length?"has-due":""}">
   <span class="cal-dow">${d.toLocaleDateString("en-GB",{weekday:"short"})}</span>
   <span class="cal-num">${d.getDate()}</span>
   <span class="cal-mon">${d.toLocaleDateString("en-GB",{month:"short"})}</span>
   ${due.map(r=>`<button class="cal-chip ${r.f.days<=1?"urgent-chip":""}" data-deadline-go="${r.a.id}"
     aria-label="${esc(r.a.name)} foster placement due ${fmtDate(iso)} — open FosterBridge">
     <img src="${esc(r.a.img.replace("img/","img/thumb/"))}" alt="" loading="lazy"
      onerror="this.onerror=null;this.src='img/${r.a.species==="cat"?"miso":"barkley"}.jpg'">
     <span>${esc(r.a.name)}</span></button>`).join("")||'<span class="cal-none">—</span>'}
  </div>`)}
 const later=list.filter(r=>r.f.days>=7);
 return `<section class="panel deadline-cal" aria-label="Foster deadline calendar">
  <div class="alloc-head"><div><p class="label">Foster deadline calendar — real dates</p>
  <h2>Placements due this week</h2>
  <p class="small">Today is <strong>${fmtDate(todayISO())}</strong>. Deadlines are calendar
  dates: they count down by themselves at midnight, and overdue placements stay
  pinned at the top until placed or extended — recorded in the ledger.</p></div>
  <div class="cal-summary"><span class="big">${list.filter(r=>r.f.days<=7).length}</span>
  <small>due within 7 days${overdue.length?" · <strong>"+overdue.length+" overdue</strong>":""}</small></div></div>
  ${overdue.length?`<p class="notice overdue-note"><strong>Overdue:</strong>
   ${overdue.map(r=>`<button class="btn small" data-deadline-go="${r.a.id}">${esc(r.a.name)} — due ${fmtDate(r.f.due)}, ${Math.abs(r.f.days)}d overdue</button>`).join(" ")}</p>`:""}
  <div class="cal-grid">${cells.join("")}</div>
  ${later.length?`<p class="small muted">Later: ${later.map(r=>esc(r.a.name)+" "+fmtShort(r.f.due)+" ("+r.f.days+"d)").join(" · ")}</p>`:""}
 </section>`}
/* ---- round 13 extreme: Scenario Lab + 30-day forecast ----
   What-if over the real model: profile levers change Long-Wait Risk,
   priority rank, foster forecast and a transparent funding ETA.
   Inflow formula is a labelled assumption, never a promised outcome. */
let lab=null;
function labInit(a){lab={id:a.id,photos:a.photos,desc:a.desc,ster:a.sterilized,
 vacc:a.vaccinated,health:a.health,foster:a.status==="foster",share:0,askMul:1}}
const labAnimal=a=>({...a,photos:lab.photos,desc:lab.desc,sterilized:lab.ster,
 vaccinated:lab.vacc,health:lab.health,status:lab.foster?"foster":a.status});
const prioOf=x=>Math.round(100*(0.62*risk(x)+0.23*Math.min(x.wait,120)/120
 +0.15*(1-x.raised/Math.max(x.target,1))));
function rankOf(b){const ps=S.animals.map(x=>prioOf(x.id===b.id?b:x))
.sort((x,y)=>y-x);return ps.indexOf(prioOf(b))+1}
function dailyInflow(x,share,askMul){const askAmt=Math.max(10,ask(x)*(askMul||1));
 return (3+16*(1-risk(x))+(share||0)*0.30)*Math.pow(50/askAmt,0.35)}
const etaDays=(x,share,askMul)=>leftOf(x)<=0?0
 :Math.ceil(leftOf(x)/Math.max(dailyInflow(x,share,askMul),0.5));
function forecastSVG(a,b){
 const line=(x,share,mul)=>{const pts=[];const daily=dailyInflow(x,share,mul);
  for(let d=0;d<=30;d+=2){const pct=Math.min(100,(x.raised+daily*d)/Math.max(x.target,1)*100);
   pts.push((36+d/30*268).toFixed(1)+","+(150-pct/100*128).toFixed(1))}return pts.join(" ")};
 return `<svg class="forecast-chart" viewBox="0 0 320 172" role="img"
  aria-label="30-day funding forecast for ${esc(a.name)}: scenario line reaches the target sooner than doing nothing, under labelled assumptions">
  <line class="fc-grid" x1="36" y1="22" x2="304" y2="22"/><line class="fc-grid" x1="36" y1="86" x2="304" y2="86"/>
  <line class="fc-grid" x1="36" y1="150" x2="304" y2="150"/>
  <polyline class="fc-base" points="${line(a,0,1)}"/>
  <polyline class="fc-scen" points="${line(b,lab.share,lab.askMul)}"/>
  <text x="36" y="168" font-size="11" fill="currentColor">today</text>
  <text x="262" y="168" font-size="11" fill="currentColor">+30 days</text>
  <text x="2" y="26" font-size="11" fill="currentColor">100%</text>
  <text x="8" y="154" font-size="11" fill="currentColor">0%</text></svg>
 <p class="small"><span class="fc-key base"></span> do nothing
 <span class="fc-key scen"></span> this scenario — inflow assumption, not a promise</p>`}
function labResults(a){
 const b=labAnimal(a),r0=risk(a),r1=risk(b),p0=prioOf(a),p1=prioOf(b);
 const e0=etaDays(a,0,1),e1=etaDays(b,lab.share,lab.askMul);
 const gap=S.animals.reduce((t,x)=>t+leftOf(x),0);
 const shelterDaily=S.animals.reduce((t,x)=>t+dailyInflow(x.id===a.id?b:x,x.id===a.id?lab.share:0,x.id===a.id?lab.askMul:1),0)*0.35;
 const shelterEta=gap<=0?0:Math.ceil(gap/Math.max(shelterDaily,1));
 const delta=(v,unit,good)=>{const d=v;if(!d)return '<span class="muted">no change</span>';
  return `<strong class="${(d<0)===good?"delta-good":"delta-bad"}">${d>0?"+":""}${d}${unit}</strong>`};
 const plan=[];
 if(b.photos<5)plan.push("Day 1: shoot 5 clear photos (face, home, scale, play, rest) — biggest profile lever.");
 if(b.desc<80)plan.push("Day 1: rewrite the profile to 80+ words: temperament, home fit, one concrete need.");
 if(!b.sterilized)plan.push("Day 2: book sterilisation via TNR/kit voucher; post the appointment as a milestone.");
 if(!b.vaccinated)plan.push("Day 2: vaccine course started; receipt photo to the ledger.");
 if(b.health)plan.push("Day 3: vet milestone update with receipt — CareSplit micro-shares reopen.");
 if(lab.foster&&a.status!=="foster")plan.push("Day 3: foster placement confirmed; kit sponsor ask goes live.");
 plan.push("Day 4: Story Studio poster + quest share push (sponsor pool opens).");
 plan.push("Day 5: donor-match re-rank; ask "+rm(Math.max(10,Math.round(ask(b)*lab.askMul/5)*5))+" to the top segment.");
 plan.push("Day 7: check-in photo + ledger proof post; allocator re-split with fresh scores.");
 return `<div class="lab-kpis">
  <div class="kpi"><span>Long-Wait Risk</span><b>${Math.round(r0*100)}% → ${Math.round(r1*100)}%</b>
   <small>${delta(Math.round((r1-r0)*100)," pts",true)} model estimate</small></div>
  <div class="kpi"><span>Priority / queue rank</span><b>${p0} → ${p1} · #${rankOf(a)} → #${rankOf(b)}</b>
   <small>risk raises promotion, never hides</small></div>
  <div class="kpi"><span>Foster forecast</span><b>${fosterWeeks(a)} → ${fosterWeeks(b)} wks</b>
   <small>kit ${rm(kitCost(a))} → ${rm(kitCost(b))}</small></div>
  <div class="kpi"><span>Funding ETA</span><b>${e0} → ${e1} days</b>
   <small>${delta(e1-e0," days",true)} at ${rm(dailyInflow(b,lab.share,lab.askMul))}/day assumed inflow</small></div></div>
 <h3>30-day funding forecast — ${esc(a.name)}</h3>${forecastSVG(a,b)}
 <div class="kv"><span>Whole-shelter open need</span><strong class="mono">${rm(gap)}</strong></div>
 <div class="kv"><span>Shelter burn-down at assumed inflow</span><strong>~${shelterEta} days · ${rm(shelterDaily)}/day (assumption)</strong></div>
 <h3>Which lever moves risk most? (counterfactual, model-only)</h3>
 ${explainDeltas(a).map(d=>`<div class="dist-row"><span>${esc(d.label)}</span>
  <span class="dist-bar"><i style="width:${Math.min(100,Math.abs(d.delta)*400)}%"></i></span>
  <strong class="${d.delta<0?"delta-good":"muted"}">${d.delta<0?"−":"+"}${Math.abs(Math.round(d.delta*100))} pts</strong></div>`).join("")}
 <h3>7-day autopilot plan from this scenario</h3>
 <ol class="plan-list">${plan.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>
 <p class="small muted">Scenario numbers are model estimates from official starter data plus a labelled inflow assumption (base RM3/day + profile quality + share boost, ask-size damped). They rank levers; they do not promise adoptions or donations.</p>`}
/* ---- screens ---- */
const sel=()=>S.animals.find(a=>a.id===selected)||queue()[0];
/* ---- Rescue Sprint Command (round 17): one executable 30-day plan ----
   Every action is derived live from the shared registry: Long-Wait Risk
   counterfactuals (official ML), medical/foster rule signals, readiness
   gaps and funding gaps. Completing an action is recorded in the ledger;
   profile actions actually write the lever back to the registry. */
let sprintHorizon=30, sprintBudget=600;
function sprintActions(){
 const acts=[]; const rank={}; queue().forEach((a,i)=>rank[a.id]=i);
 for(const a of S.animals){ const rk=rank[a.id]||0;
  const sc=allocScore(a), rd=readiness(a), med=medicalSignal(a), fos=fosterSignal(a);
  const better={...a,photos:Math.max(a.photos,6),desc:Math.max(a.desc,100)};
  const delta=Math.round((risk(a)-risk(better))*100);
  if(a.photos<6||a.desc<100)acts.push({id:a.id+":profile",a,type:"profile",day:Math.min(rk,2),owner:"Shelter",
   title:"Rebuild "+a.name+"'s profile",detail:"6 face/home photos + 100-word story. Model estimate: Long-Wait Risk −"+Math.max(delta,0)+" pts.",
   cost:0,impact:30+Math.max(delta,0),proof:"New photos visible on campaign",score:sc.total+18});
  if(med.level==="high"||med.level==="medium")acts.push({id:a.id+":medical",a,type:"medical",day:med.level==="high"?0:2+Math.min(rk,3),owner:"Clinic",
   title:"Confirm "+a.name+"'s vet milestone",detail:med.src+". Receipt confirms the milestone — never a diagnosis in-app.",
   cost:Math.min(ask(a)||60,120),impact:med.level==="high"?34:20,proof:"Vet receipt in Trust Ledger",score:sc.total+22});
  if(a.status==="shelter"||a.status==="colony")acts.push({id:a.id+":foster",a,type:"foster",
   day:fos.days==null?7:Math.max(0,Math.min(fos.days,10)),owner:"Foster",
   title:"Place "+a.name+" with a foster home",detail:fos.label+" · forecast "+fosterWeeks(a)+" weeks · kit "+rm(kitCost(a))+".",
   cost:capped(a,kitCost(a)),impact:28,proof:"Accepted match + 48h check-in",score:sc.total+16});
  if(leftOf(a)>0)acts.push({id:a.id+":funding",a,type:"funding",day:2+rk,owner:"Donor",
   title:"Fund "+a.name+"'s concrete need",detail:a.need+" · recommended ask "+rm(ask(a))+" of "+rm(leftOf(a))+" left.",
   cost:ask(a),impact:24,proof:"Ledger entry awaiting receipt",score:sc.total+10});
  acts.push({id:a.id+":share",a,type:"share",day:4+rk*3,owner:"Community",
   title:"Share "+a.name+"'s story",detail:"Quest share + poster. Readiness now "+rd.score+"/100 — next: "+rd.next+".",
   cost:0,impact:12+Math.round(rd.score/10),proof:"Share/quest audit",score:sc.total});
 }
 return acts.filter(x=>x.day<=sprintHorizon)
 .sort((x,y)=>x.day-y.day||y.score-x.score);
}
function sprintPlan(){
 const acts=sprintActions(); let left=sprintBudget;
 for(const x of [...acts].sort((a,b)=>b.score-a.score)){
  x.funded=x.cost===0||x.cost<=left; if(x.cost>0&&x.funded)left-=x.cost;
  x.done=!!S.sprintDone[x.id];
 }
 const done=acts.filter(x=>x.done).length;
 return {acts,left,spent:sprintBudget-left,done,
  pct:acts.length?Math.round(done/acts.length*100):0,
  impact:acts.filter(x=>x.funded).reduce((t,x)=>t+x.impact,0),
  animals:new Set(acts.map(x=>x.a.id)).size,
  waitDays:S.animals.reduce((t,a)=>t+a.wait,0)};
}
function sprintCard(x,i){
 const thumb=x.a.img.replace("img/","img/thumb/");
 return `<article class="sprint-card ${x.done?"done":""} ${x.funded?"":"unfunded"}" style="animation-delay:${Math.min(i,10)*55}ms">
  <div class="sprint-card-media"><img src="${esc(thumb)}" alt="${esc(x.a.name)}" loading="eager" decoding="async" onerror="this.onerror=null;this.src='img/${x.a.species==="cat"?"miso":"barkley"}.jpg'">
  <span class="sprint-day">Day ${x.day}</span><span class="sprint-owner">${esc(x.owner)}</span></div>
  <div class="sprint-card-body"><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p>
  <div class="sprint-meta"><span>${x.cost?rm(x.cost)+"":"No cost"}</span><span>Impact +${x.impact}</span>
  <span>${x.funded?"In budget":"Outside budget"}</span></div>
  <p class="small muted">Proof: ${esc(x.proof)}</p>
  <button class="btn small ${x.done?"":"primary"}" data-sprint-toggle="${esc(x.id)}" aria-pressed="${x.done}">
   ${x.done?"Done — recorded ✓ (tap to reopen)":"Mark done + record"}</button></div></article>`;
}
function animalSelect(list,label){const rows=list||queue();return `<div class="field"><label for="animalSel">${label}</label>
 <select id="animalSel">${rows.map(x=>`<option value="${x.id}" ${x.id===selected?"selected":""}>${esc(x.name)} — ${esc(x.species)}, ${esc(x.status)}, waiting ${x.wait}d</option>`).join("")}</select></div>`}
const SCREENS={
 today(){const a=sel();return `<div class="cols">${queueCol()}${subject(a)}${actionCol(a)}</div>${allocator()}
  <section class="panel role-panel" style="margin-top:16px"><h2>Today by role — ${esc(role)}</h2><div class="grid3">
  ${[["Shelter","Push queue #1, approve the ask, upload a receipt"],["Donor","Fund a concrete need that fits your budget"],["Foster","Accept a match; the kit is sponsor-funded"],["Judge","Add a fresh animal and watch score, ask and match change"],["Community","Finish a quest to open the sponsor pool"],["Premium","Pet Passport allocation flows to the shelter pool"]].map(([r,t])=>`<div><p class="label">${r}</p><p>${t}</p></div>`).join("")}
  </div></section>`},
 triage(){const a=sel();return `<div class="cols2"><section class="panel"><h2>Triage — shelter controls</h2>
  ${animalSelect(queue(),"Animal to triage")}
  <div class="field"><label for="statusSel">Status</label>
  <select id="statusSel" data-status-for="${a.id}">${["shelter","foster","clinic","colony"].map(st=>`<option ${st===a.status?"selected":""}>${st}</option>`).join("")}</select></div>
  <div class="kv"><span>Override priority</span><strong>${S.overrides[a.id]!=null?S.overrides[a.id]:"none"}</strong></div>
  <p><button class="btn" id="ovUp" style="width:100%">Override: push to top (recorded)</button></p>
  <p><button class="btn" id="ovClear" style="width:100%">Clear override</button></p>
  <h3>Record the real outcome</h3>
  <p class="small muted">When the shelter knows what happened, record it against the risk shown today. Outcomes feed the field calibration tracker on Evidence, so the model is checked against real placements, not only historical listings.</p>
  <p><button class="btn" data-outcome="adopted" style="width:100%">Adopted / placed within 30 days</button></p>
  <p><button class="btn" data-outcome="waiting" style="width:100%">Still waiting after 30 days</button></p>
  <p class="small muted">Overrides are recorded and visible — the model advises, the shelter decides. The queue and profile live on Today; this page only changes status and override.</p></section></div>`},
 campaign(){const a=sel();const better={...a,photos:Math.max(a.photos,5),desc:Math.max(a.desc,90)};
  const needs=[["Food + litter, 4 weeks",70],["Vaccine / vet check",45],["Transport to foster",25],["Showcase boost",20]];
  return `<div class="cols2"><div><section class="panel"><h2>Campaign — ${esc(a.name)}</h2>${animalSelect(queue(),"Campaign animal")}<h3>Concrete needs</h3>
  <p class="small muted">Example need split for this campaign. Each amount is capped at the remaining target, so the label is what enters the ledger.</p>
  ${needs.map(([n,v])=>{const give=capped(a,v);return `<div class="kv"><span>${n}</span>
   <span>${give>0?`<button class="btn small" data-fund="${a.id}" data-amt="${give}" data-what="${esc(n)}">Fund ${rm(give)}</button>`
    :'<button class="btn small" disabled>Fully funded</button>'}</span></div>`}).join("")}
  <h3>Story Studio scenario (model estimate, not a promise)</h3>
  ${a.photos>=5&&a.desc>=90
   ?`<p>Profile is already complete (${a.photos} photos, ${a.desc} words), so the scenario shows no further gain:
     Long-Wait Risk stays <strong class="mono">${Math.round(risk(a)*100)}%</strong>. Keep check-in photos fresh instead.</p>`
   :`<p>With 5 good photos and a full profile, Long-Wait Risk moves
     <strong class="mono">${Math.round(risk(a)*100)}% → ${Math.round(risk(better)*100)}%</strong>.
     Completeness score: <strong>${Math.min(100,a.photos*12+Math.round(a.desc/2))}/100</strong>.
     ${a.photos<3?"Recommendation: add clear face + home photos first.":"Recommendation: keep check-in photos fresh."}</p>`}
  <h3>Check-in</h3><p>${esc(S.checkins[a.id]||"No check-in yet — first check-in creates the adoption showcase.")}</p>
  <div class="field"><label for="checkinText">Check-in note</label>
  <input id="checkinText" maxlength="140" placeholder="Eating well, settling in…"></div>
  <p><button class="btn" data-checkin="${a.id}" style="width:100%">Save check-in + showcase photos</button></p></section></div>
  <aside class="panel"><h2>Story Studio poster — ${esc(a.name)}</h2>
  <div class="poster"><img src="${esc(a.img)}" alt="${esc(a.name)} adoption poster" onerror="this.onerror=null;this.src='img/${a.species==="cat"?"miso":"barkley"}.jpg'">
   <div class="pbody"><div class="pname">${esc(a.name).toUpperCase()}</div>
   <p>${a.wait} DAYS WAITING · ${ageLabel(a).toUpperCase()} · ${esc(a.need)}</p>
   <p class="muted">${esc(a.story)}</p>
   <span class="tag push">Long-Wait Risk ${Math.round(risk(a)*100)}% → ${Math.round(risk(better)*100)}% with full profile</span></div></div>
  <p><button class="btn" id="posterBtn" style="width:100%">Download poster PNG (1080×1350)</button></p></aside></div>`},
 foster(){const needy=queue().filter(x=>x.status==="shelter"||x.status==="colony")
  .sort((x,y)=>fosterSignal(y).score-fosterSignal(x).score||priority(y)-priority(x));
  const a=needy.find(x=>x.id===selected)
   ||S.animals.find(x=>x.id===selected&&Object.entries(S.fosterDecisions).some(([k,v])=>k.startsWith(x.id+":")&&v==="accepted"))
   ||needy[0]||sel();
  const sizeRank={small:1,medium:2,large:3};
  const matches=S.fosters.filter(f=>f.species===a.species).map(f=>{let s=40;const why=["species fit"];s+=30;
   if(f.size===a.size){s+=15;why.push("exact size fit")}
   else if(sizeRank[f.size]>sizeRank[a.size]){s+=8;why.push("home can take a smaller animal")}
   else{s-=20;why.push("home is smaller than this animal — poor size fit")}
   if(f.other&&a.health){s-=10;why.push("other pets at home — slow intro needed (health needs)")}
   else if(f.other){s+=5;why.push("pet-social home (other pets present)")}
   else if(a.health){s+=8;why.push("quiet home, no other pets (health needs)")}
   else why.push("no other pets at home");
   if(f.exp==="experienced"){s+=10;why.push("experienced")} if(f.weeks>=fosterWeeks(a)){s+=5;why.push("available "+f.weeks+" weeks")}
   else why.push("available "+f.weeks+" weeks, forecast is "+fosterWeeks(a));
   return {f,s:Math.min(100,Math.max(0,s)),why:why.join(" · ")}}).sort((x,y)=>y.s-x.s);
  return `<div class="cols2"><section class="panel"><h2>FosterBridge match — ${esc(a.name)}</h2>${animalSelect(needy.length?needy:queue(),"Animal needing foster")}
  <p class="small muted">Compatibility is rule-based (labelled), score out of 100; only ${esc(a.species)}-matching foster homes are shown. Stay length comes from Long-Wait Risk.</p>
  ${matches.length?matches.map(m=>{const dec=S.fosterDecisions[a.id+":"+m.f.id];
   return `<div class="kv"><span>${esc(m.f.label)}<br><small class="muted">${esc(m.why)}</small></span><strong>${m.s}/100</strong></div>
   <div class="decision-row">${dec==="accepted"?'<span class="tag ok">Accepted — placement recorded</span>'
    :dec==="declined"?'<span class="tag wait">Declined — recorded, next match stays open</span>'
    :`<button class="btn small primary" data-foster-accept="${a.id}:${m.f.id}">Accept match</button>
      <button class="btn small" data-foster-decline="${a.id}:${m.f.id}">Decline</button>`}</div>`}).join("")
   :'<p class="muted">No species-matching foster home yet — recruit one before promising a placement.</p>'}
  <div class="kv"><span>Placement deadline</span><strong>${esc(fosterSignal(a).label)} ${signalTags(a)}</strong></div>
  <div class="field"><label for="dueDate">Set placement due date for ${esc(a.name)}</label>
  <input type="date" id="dueDate" value="${_isoOk(a.fosterDue)?a.fosterDue:dueIn(14)}"
   min="${addDaysISO(todayISO(),-30)}" max="${addDaysISO(todayISO(),365)}"></div>
  <p class="decision-row"><button class="btn small primary" data-due-set="${a.id}">Save due date</button>
  <button class="btn small" data-due-extend="${a.id}">Extend +7 days (recorded)</button></p>
  <div class="kv"><span>Forecast stay</span><strong>${fosterWeeks(a)} weeks</strong></div>
  <div class="kv"><span>Kit cost</span><strong class="mono">${rm(kitCost(a))}</strong></div>
  <p>${leftOf(a)>0?`<button class="btn primary" data-fund="${a.id}" data-amt="${capped(a,kitCost(a))}" data-what="foster kit (${fosterWeeks(a)} weeks)">Sponsor the foster kit — ${rm(capped(a,kitCost(a)))}</button>`
   :`<button class="btn primary" disabled>Fully funded</button>`}</p>
  </section><div>${deadlineCalendar()}</div></div>`},
 colony(){return `<div class="cols2"><section class="panel"><h2>ColonyCare Grid — prevention first</h2>
  <p class="notice"><strong>Privacy:</strong> colony locations are blurred to area level only. No exact coordinates, ever.</p>
  <div class="region-grid" role="group" aria-label="Colony areas, blurred">
  ${S.colonies.map(c=>{const surge=Math.max(0,Math.min(95,Math.round(18+c.unster*4+c.kittens*3-c.tnr)));
   return `<button class="region-cell ${surge>=70?"hot":""}" data-colony-focus="${c.id}">
    <span class="surge">${surge}</span><br><strong>${esc(c.region)}</strong><br>
    <small class="muted">surge risk · area blurred</small></button>`}).join("")}</div>
  ${S.colonies.map(c=>{const surge=Math.max(0,Math.min(95,Math.round(18+c.unster*4+c.kittens*3-c.tnr)));return `<div class="colony-card" id="colony-${c.id}"><div class="kv"><span><strong>${esc(c.region)}</strong><br><small class="muted">${c.cats} cats · ${c.dogs} dogs · ${c.unster} unsterilised females · ${c.kittens} kittens seen · TNR history ${c.tnr}</small></span>
   <span style="text-align:right"><span class="score">${surge}</span><br><span class="tag ${surge>=70?"urgent":surge>=50?"push":"watch"}">${surge>=70?"Urgent push":surge>=50?"Push today":"Watch"}</span></span></div>
   <p>${c.unster>0?`<button class="btn small" data-voucher="${c.id}">Fund TNR voucher ${rm(85)} — sterilises 1 female</button>`
    :'<button class="btn small" disabled>No unsterilised females recorded</button>'}</p></div>`}).join("")}
  <p class="small muted">Surge risk is a transparent mechanistic score (synthetic labels) — not a field accuracy claim. Prevention is cheaper than the next litter.</p></section>
  <aside class="panel"><h2>Field task board</h2>
  ${S.tasks.map(t=>`<div class="kv"><span>${esc(t.label)}</span><span>
   ${t.status==="open"?`<button class="btn small" data-task-claim="${t.id}">Claim task</button>`
    :t.status==="claimed"?`<span class="tag push">Claimed</span> <button class="btn small" data-task-done="${t.id}">Mark done</button>`
    :'<span class="tag ok">Done</span>'}</span></div>`).join("")}
  <p class="small muted">Each voucher sterilises one recorded female: unsterilised count drops and surge rescores. The sponsor pool itself lives on Quest.</p></aside></div>`},
 care(){const cases=[...S.care].sort((x,y)=>MED_SCORE[y.urgency]-MED_SCORE[x.urgency]);
  return `<div class="care-wrap"><section class="care-head motion-in" style="--i:0">
   <h2>CareSplit — split the vet bill</h2>
   <p class="notice"><strong>Not a diagnosis.</strong> A vet decides treatment. Cost ranges are synthetic-method estimates, shown as ranges, never certainty.</p></section>
  <div class="care-cases">${cases.map((k,ci)=>{const a=S.animals.find(x=>x.id===k.animal);const left=leftOf(a);
   const micro=capped(a,30),matchAmt=Math.min(30,left,S.pool);
   const stageDone={intake:0,funding:1,treating:2,recovery:3,home:4,followup:5}[k.stage]||0;
   const pct=a.target>0?Math.min(100,Math.round(a.raised/a.target*100)):0;
   const rangeNote=a.target<k.low?"campaign target "+rm(a.target)+" is below this estimate — the rest needs another milestone"
    :a.target>k.high?"campaign target "+rm(a.target)+" sits above this estimate"
    :"campaign target "+rm(a.target)+" sits inside this estimate range";
   return `<article class="care-case ${ci===0?"featured":""} motion-in" style="--i:${ci+1}">
   <figure class="care-photo"><img src="${esc(a.img)}" alt="${esc(a.name)}, ${esc(a.species)} in ${esc(a.region)} — representative photo" loading="${ci===0?"eager":"lazy"}">
   <span class="tag ${k.urgency==="high"?"urgent":"wait"} care-urgency">${esc(k.urgency)} urgency</span></figure>
   <div class="care-body">
   <div class="care-title"><h3>${esc(a.name)} — ${esc(k.condition)}</h3>
   <strong class="care-price mono">${rm(k.low)}–${rm(k.high)}</strong></div>
   <p class="care-meta"><small class="muted">${esc(k.procedure)} · stage: ${esc(k.stage)} · ${rangeNote}</small></p>
   <div class="bar care-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${rm(a.raised)} of ${rm(a.target)} pledged, ${pct}%" aria-label="Campaign progress"><i style="width:${pct}%"></i></div>
   <p class="care-pledged mono">${rm(a.raised)} of ${rm(a.target)} pledged · ${rm(left)} to go</p>
   <ol class="care-steps">${["Deposit","Treatment","Recovery boarding","Home","Follow-up check"].map((m,i)=>
    `<li class="care-step ${i<stageDone?"done":"wait"}"><span class="care-dot" aria-hidden="true"></span><span class="tag ${i<stageDone?"ok":"wait"}">${i+1}. ${m}: ${i<stageDone?"Confirmed":"Awaiting receipt"}</span></li>`).join("")}</ol>
   <p class="care-actions">${left>0?`<button class="btn small primary care-give" data-fund="${a.id}" data-amt="${micro}" data-what="CareSplit micro-share (${esc(k.procedure)})">Give a ${rm(micro)} micro-share</button>`
    :`<button class="btn small" disabled>Fully funded</button>`}
   ${left>0&&S.pool>0?`<button class="btn small care-match" data-match="${a.id}">Matching pool doubles it — ${rm(matchAmt)}</button>`
    :`<button class="btn small" disabled>${left<=0?"Fully funded":"Matching pool empty"}</button>`}</p>
   <div class="field care-upload"><label for="receipt-${a.id}">Upload vet receipt for ${esc(a.name)} (stays in this browser)</label>
   <input type="file" id="receipt-${a.id}" data-receipt-for="${a.id}" accept="image/*,.pdf">
   <div id="receiptPreview-${a.id}"></div></div>
   </div></article>`}).join("")}</div></div>`},
 donor(){const m=donorMatches();const top=m.find(x=>leftOf(x.a)>0);
  const pct=a=>a.target>0?Math.min(100,Math.round(a.raised/a.target*100)):0;
  const fundBtn=(x,cls)=>{const give=capped(x.a,Math.min(donor.budget,ask(x.a)));
   return give>0?`<button class="btn ${cls}" data-fund="${x.a.id}" data-amt="${give}" data-what="${esc(x.a.need)}">Fund ${rm(give)} ${donor.freq}</button>`
    :`<button class="btn ${cls}" disabled>Fully funded</button>`};
  const chipRow=(label,attr,vals,cur,fmt)=>`<div class="donor-filter"><p class="label">${label}</p><div class="chips">${vals.map(v=>`<button class="chip ${cur===v?"on":""}" data-${attr}="${v}" aria-pressed="${cur===v}">${fmt?fmt(v):v}</button>`).join("")}</div></div>`;
  return `<div class="donor-wrap"><div class="donor-main">
  ${top?`<section class="donor-hero motion-in" style="--i:0" aria-label="Top donor match">
   <img class="donor-hero-img" src="${esc(top.a.img)}" alt="${esc(top.a.name)}, ${esc(top.a.species)} in ${esc(top.a.region)} — representative photo" fetchpriority="high">
   <div class="donor-hero-shade"></div>
   <span class="tag donor-hero-tag">Top match · score ${top.score}</span>
   <div class="donor-hero-card">
    <div class="donor-hero-text"><h2>${esc(top.a.name)}</h2>
    <p class="donor-hero-need">${esc(top.a.need)}</p>
    <p class="donor-hero-why">${esc(top.why)} · ${esc(top.a.region)}</p>
    <div class="bar donor-bar" role="progressbar" aria-valuenow="${pct(top.a)}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${rm(top.a.raised)} of ${rm(top.a.target)} pledged, ${pct(top.a)}%" aria-label="Campaign progress"><i style="width:${pct(top.a)}%"></i></div>
    <p class="donor-hero-meta mono">${rm(top.a.raised)} of ${rm(top.a.target)} pledged · ${rm(leftOf(top.a))} to go</p></div>
    <div class="donor-hero-act"><div class="score-ring donor-ring" style="--p:${top.score}" role="img" aria-label="Match score ${top.score} of 100"><b>${top.score}</b><small>match</small></div>
    </div>
   </div></section>`:`<section class="panel"><h2>Donor Match + Ask Optimizer</h2><p>Every listed need is fully funded. Loosen a filter below to see the queue again.</p></section>`}
  <section class="panel donor-filters motion-in" style="--i:1" aria-label="Donor preferences">
   <div class="donor-filters-head"><h2>Donor Match + Ask Optimizer</h2><p class="small muted">Money meets a concrete need — a named animal, a named ask, ledger proof.</p></div>
   <div class="donor-filter-grid">
   ${chipRow("Species","dspecies",["any","cat","dog"],donor.species)}
   ${chipRow("Budget","dbudget",[25,50,100,200],donor.budget,v=>rm(v))}
   ${chipRow("Need type","dtype",["any","foster kit","vet","showcase"],donor.type)}
   ${chipRow("Frequency","dfreq",["once","monthly"],donor.freq)}
   </div>
   ${donor.freq==="monthly"?'<p class="small muted">Monthly is a label here: one gift is recorded now, repeats are not simulated.</p>':""}
  </section>
  <h3 class="donor-matches-title">More matches, explained</h3>
  <div class="donor-grid">
  ${m.filter(x=>!top||x.a.id!==top.a.id).slice(0,6).map((x,i)=>`<article class="donor-card motion-in" style="--i:${i+2}">
   <div class="donor-card-photo"><img src="${esc(x.a.img)}" alt="${esc(x.a.name)}, ${esc(x.a.species)} — representative photo" loading="lazy">
   <span class="donor-rank">#${i+1}</span><span class="donor-score mono">${x.score}</span>
   ${leftOf(x.a)<=0?'<span class="donor-funded">Fully funded</span>':""}</div>
   <div class="donor-card-body"><div class="donor-card-head"><strong>${esc(x.a.name)}</strong><span class="tag">${esc(x.a.species)} · ${esc(x.a.region)}</span></div>
   <p class="donor-need">${esc(x.a.need)}</p>
   <p class="small muted donor-why">${esc(x.why)}</p>
   <div class="bar donor-bar" role="progressbar" aria-valuenow="${pct(x.a)}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${rm(x.a.raised)} of ${rm(x.a.target)} pledged, ${pct(x.a)}%" aria-label="Campaign progress for ${esc(x.a.name)}"><i style="width:${pct(x.a)}%"></i></div>
   <p class="donor-meta mono">${rm(x.a.raised)} / ${rm(x.a.target)}${leftOf(x.a)>0?" · ask "+rm(ask(x.a))+" "+donor.freq:""}</p>
   ${fundBtn(x,"small donor-fund")}</div></article>`).join("")}
  </div></div>
  <aside class="panel donor-checkout motion-in" style="--i:1" aria-label="Simulated checkout">
   <h2>Checkout (simulated)</h2>
   ${top?`<div class="donor-receipt"><img src="${esc(top.a.img)}" alt="" loading="lazy">
    <div><strong>${esc(top.a.name)}</strong><small>${esc(top.a.need)}</small></div>
    </div>
   <p class="label" style="margin-top:16px">Amount</p>
   <div class="big mono flap">${rm(capped(top.a,Math.min(donor.budget,ask(top.a))))}</div>
   <p class="small muted">${donor.freq} · capped at the remaining need, never above it</p>
   ${fundBtn(top,"primary")}`:""}
   <ol class="donor-steps">
    <li><strong>Concrete need chosen</strong><small>A named animal and a named ask, not a generic pool.</small></li>
    <li><strong>Milestone + receipt label</strong><small>Funds release per confirmed milestone in production.</small></li>
    <li><strong>Ledger proof</strong><small>Every gift lands in the Trust Ledger with its evidence.</small></li>
   </ol>
   <p class="small muted">No card, no account, no real money here. Ask amounts are transparent estimates, not promised outcomes. Production gifts go through a licensed payment provider straight to the verified shelter, rescuer or clinic — PawLoop never holds the money.</p>
  </aside></div>`},
 quest(){const done=S.quests.filter(q=>q.done).length;
  return `<div class="cols2"><section class="panel"><h2>Community Quest + Anti-Abuse</h2>
  <p>Verified engagement opens the sponsor pool — helping does not always mean paying.</p>
  ${S.quests.map(q=>`<div class="kv"><span>${esc(q.action)}<br><small class="muted">Opens ${rm(q.reward)} of sponsor pool${q.started&&!q.done?" · Step 2: do the action, then confirm — self-reported here, audited in production":""}</small></span>
   ${q.done?'<span class="tag ok">Passed</span>'
    :q.started?`<button class="btn small" data-quest-confirm="${q.id}">I did it — confirm</button>`
    :`<button class="btn small" data-quest-start="${q.id}">Start quest</button>`}</div>`).join("")}
  <p><button class="btn" id="botBtn" style="width:100%" ${S.botTested?"disabled":""}>${S.botTested?"Bot burst already simulated — held once, pool never opened":"Simulate a bot burst (anti-abuse test, once)"}</button></p>
  <p class="small muted">Trust scoring is rules/anomaly based, tested on synthetic attacks we generate — labelled, not real community data.</p></section>
  <aside class="panel"><h2>Sponsor pool</h2><div class="big mono flap">${rm(S.pool)}</div>
  <div class="kv"><span>Your trust score</span><strong>${S.trust}/100</strong></div>
  <div class="bar coral" role="progressbar" aria-valuenow="${S.trust}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Trust score ${S.trust} of 100" aria-label="Trust score"><i style="width:${S.trust}%"></i></div>
  <div class="kv"><span>Quests passed</span><strong>${done}/${S.quests.length}</strong></div>
  <h3>Pool allocation</h3>
  ${[["Foster kits",45],["TNR vouchers",35],["CareSplit matching",20]].map(([n,v])=>`<div class="kv"><span>${n}</span><strong>${v}% · ${rm(S.pool*v/100)}</strong></div>
   <div class="bar" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${n}: ${v}% of the pool, ${rm(S.pool*v/100)}" aria-label="${n} allocation"><i style="width:${v}%"></i></div>`).join("")}
  </aside></div>`},
 passport(){const monthKey=new Date().toISOString().slice(0,7),paidThisMonth=S.passport.lastPaid===monthKey;
  return `<div class="cols2"><section class="panel"><h2>Premium Pet Passport</h2>
  <div class="kv"><span>Pet</span><strong>${esc(S.passport.pet)} (${esc(S.passport.species)})</strong></div>
  <div class="kv"><span>Next reminder</span><strong>${esc(S.passport.next)}</strong></div>
  <div class="kv"><span>Premium</span><strong class="mono">${rm(13)}/month</strong></div>
  <div class="kv"><span>→ Shelter pool share</span><strong class="mono">${rm(4)}</strong></div>
  <div class="kv"><span>→ Platform / operations share</span><strong class="mono">${rm(9)}</strong></div>
  <div class="kv"><span>Allocated to shelter pool so far</span><strong class="mono">${rm(S.passport.allocation)}</strong></div>
  <p>${paidThisMonth?`<button class="btn primary" disabled>Premium already paid this month — next due next month</button>`
   :`<button class="btn primary" id="passportBtn">Pay premium ${rm(13)}/month — ${rm(4)} shelter pool + ${rm(9)} platform</button>`}</p>
  <p class="small muted">Reminders are schedule rules, not medical advice or diagnosis. Story Studio posters live on Campaign.</p></section></div>`},
 ledger(){return `<section class="panel"><h2>Trust Ledger — every ringgit, accounted</h2>
  <p>  <span class="muted">All entries are simulated and can never be shown as real money. Amounts are signed: + into a campaign or pool, − out of the sponsor pool.</span></p>
  <p><button class="btn" id="ledgerCsvBtn">Export ledger CSV</button></p>
  <div class="table-wrap" tabindex="0" aria-label="Ledger table, scrollable"><table>
  <thead><tr><th scope="col">Type</th><th scope="col">Campaign / milestone</th><th scope="col">Amount</th><th scope="col">Evidence</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead>
  <tbody>${S.ledger.map(l=>`<tr><td>${esc(typeLabel(l.type))}</td><td>${esc(l.label)}</td><td class="mono">${rmSigned(l.amount)}</td>
   <td>${esc(l.evidence)}</td><td><span class="tag ${l.status==="confirmed"?"ok":"wait"}">${l.status==="confirmed"?"Confirmed":"Awaiting receipt"}</span></td>
   <td>${l.status==="awaiting"?`<button class="btn small" data-confirm-receipt="${l.id}">Confirm receipt</button>`:'<span class="muted">—</span>'}</td></tr>`).join("")}</tbody></table></div>
  <p class="small muted">Pledged amounts count toward campaign progress immediately and stay “awaiting receipt” here until a receipt is confirmed. Production: licensed provider → verified shelter/clinic per milestone.</p></section>`},
 evidence(){const m=MODEL.metrics_test;return `<div class="cols2"><section class="panel"><h2>Evidence — Long-Wait Risk</h2>
  <div class="criteria-board" aria-label="Judging criteria and where the proof lives">
  ${[["Data Science & Modeling","30%","Official HGB OOF AUC 0.6790, GroupKFold by rescuer, baseline + slices below"],["Impact & Viability","30%","One animal, one profile, one ledger; seven modules share the same registry"],["Functionality & UX","20%","Add a fresh animal and the queue, ask, match and ledger rescore live"],["Operating Cost & Margin","10%","Browser inference, static hosting, calculator in the cost panel"],["Writeup & Video","10%","90-second judge tour plus the submission writeup in the repository"]].map(r=>`<div class="criteria-row"><strong>${r[1]}</strong><span><b>${r[0]}</b><small>${r[2]}</small></span></div>`).join("")}
  </div>
  <p class="notice official-badge"><strong>Official starter model live.</strong> HistGradientBoosting + sentiment + photo metadata, GroupKFold by RescuerID on 14,993 labelled profiles. Browser inference ${OFFICIAL_MODEL?"runs the exact exported 109 HGB trees with the notebook Platt calibration; profile fields PawLoop does not collect (breed, colour, state, sentiment, photo metadata) use the exported training median/mode, as the notebook pipeline imputes missing values":"falls back to the distilled surrogate because official-model.js did not load"} — metrics below are the official notebook OOF, not a field-accuracy promise.</p>
  <div class="grid3" style="margin-top:14px">
   <div><p class="label">AUC (official OOF)</p><div class="big">${OFFICIAL.auc}</div></div>
   <div><p class="label">Avg precision</p><div class="big">${OFFICIAL.ap}</div></div>
   <div><p class="label">Brier (official)</p><div class="big">${OFFICIAL.brier}</div><p class="muted">logistic ${OFFICIAL.logistic.brier} · positive rate ${OFFICIAL.positive} · n=${OFFICIAL.n} · ${OFFICIAL.groups} rescuer groups</p></div></div>
  <h3>Calibration curve — legacy synthetic bins (official bins not exported)</h3>
  <svg class="cal-chart" viewBox="0 0 320 190" role="img"
   aria-label="Calibration curve: observed long-wait rate against predicted probability, close to the diagonal except the last small bin">
   <line class="diag" x1="34" y1="160" x2="300" y2="18"/>
   <polyline class="curve" points="${MODEL.calibration.map(c=>
     (34+(c.pred/0.9)*266).toFixed(1)+","+(160-(c.obs/0.9)*142).toFixed(1)).join(" ")}"/>
   ${MODEL.calibration.map(c=>`<circle cx="${(34+(c.pred/0.9)*266).toFixed(1)}"
     cy="${(160-(c.obs/0.9)*142).toFixed(1)}" r="${Math.max(3,Math.min(8,Math.sqrt(c.n)/3))}">
     <title>bin ${c.bin}: predicted ${c.pred}, observed ${c.obs}, n=${c.n}</title></circle>`).join("")}
   <text x="34" y="182" font-size="11" fill="currentColor">predicted →</text>
   <text x="2" y="24" font-size="11" fill="currentColor">observed</text></svg>
  <p class="small muted">Dot size = bin n. Small top bins are flagged unstable below — not hidden.</p>
  <h3>Dispatch queue priority distribution (live)</h3>
  ${[["Urgent 70+",queue().filter(a=>priority(a)>=70).length],
     ["Push 50–69",queue().filter(a=>priority(a)>=50&&priority(a)<70).length],
     ["Watch <50",queue().filter(a=>priority(a)<50).length]]
   .map(([n,v])=>`<div class="dist-row"><span>${n}</span>
     <span class="dist-bar"><i style="width:${S.animals.length?Math.round(v/S.animals.length*100):0}%"></i></span>
     <strong>${v}</strong></div>`).join("")}
  <h3>Calibration table — legacy synthetic bins</h3>
  <div class="table-wrap" tabindex="0" aria-label="Calibration table, scrollable"><table>
  <thead><tr><th scope="col">Bin</th><th scope="col">n</th><th scope="col">Predicted</th><th scope="col">Observed</th><th scope="col">Flag</th></tr></thead>
  <tbody>${MODEL.calibration.map(c=>{const unstable=c.n<30||Math.abs(c.pred-c.obs)>0.1;
   return `<tr><td>${c.bin}</td><td>${c.n}</td><td>${c.pred}</td><td>${c.obs}</td>
   <td>${unstable?'<span class="tag wait">Unstable — small n / large gap, do not over-read</span>':'<span class="muted">—</span>'}</td></tr>`}).join("")}</tbody></table></div>
  <h3>Slice error analysis</h3>
  <div class="table-wrap" tabindex="0" aria-label="Slice table, scrollable"><table>
  <thead><tr><th scope="col">Slice</th><th scope="col">n</th><th scope="col">AUC</th><th scope="col">Base rate</th></tr></thead>
  <tbody>${Object.entries(MODEL.slices).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.n}</td><td>${v.auc}</td><td>${v.base_rate}</td></tr>`).join("")}</tbody></table></div>
  <h3>Official HGB vs logistic baseline (same GroupKFold, official starter)</h3>
  <div class="table-wrap" tabindex="0" aria-label="Model comparison table, scrollable"><table>
  <thead><tr><th scope="col">Model</th><th scope="col">AUC</th><th scope="col">Avg precision</th><th scope="col">Brier</th></tr></thead>
  <tbody><tr><td>HistGradientBoosting + sentiment + photo metadata, Platt-calibrated</td>
   <td>${OFFICIAL.auc}</td><td>${OFFICIAL.ap}</td><td>${OFFICIAL.brier}</td></tr>
  <tr><td>Logistic regression baseline</td><td>${OFFICIAL.logistic.auc}</td>
   <td>${OFFICIAL.logistic.ap}</td><td>${OFFICIAL.logistic.brier}</td></tr></tbody></table></div>
  <p class="small muted">Honest read: official HGB beats logistic by +0.0249 AUC and +0.0243 AP with better Brier. Target AdoptionSpeed ≥3 (waiting over ~30 days), 5-fold GroupKFold by RescuerID, inner group split for Platt calibration. Notebook Version #2 saved privately; public notebook + writeup + video still pending.</p>
  <h3>What drives risk? Official permutation importance (AUC drop)</h3>
  ${OFFICIAL.importance
   .map(([f,v])=>`<div class="dist-row"><span>${esc(f)}</span>
     <span class="dist-bar"><i style="width:${Math.min(100,v*3000)}%"></i></span>
     <strong>${v.toFixed(3)}</strong></div>`).join("")}
  <h3>Official slice audit (same OOF, calibrated)</h3>
  <div class="table-wrap" tabindex="0" aria-label="Official slice table, scrollable"><table>
  <thead><tr><th scope="col">Slice</th><th scope="col">n</th><th scope="col">AUC</th><th scope="col">Avg precision</th><th scope="col">Brier</th></tr></thead>
  <tbody>${[["Dog (Type=1)",8132,0.6799,0.7056,0.2251],["Cat (Type=2)",6861,0.6691,0.6127,0.2270],["Male (Gender=1)",5536,0.6765,0.6344,0.2241],["Female (Gender=2)",7277,0.6812,0.7005,0.2255],["Mixed / unknown (Gender=3)",2180,0.6719,0.6945,0.2310]].map(r=>`<tr><td>${r[0]}</td><td>${r[1].toLocaleString()}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}</tbody></table></div>
  <p class="small muted">No slice collapses: the weakest official AUC is cats at 0.6691, 0.0099 below the overall 0.6790. Risk therefore ranks promotion effort inside every group instead of quietly excluding one group.</p>
  <h3>Decision impact, checked live in this registry</h3>
  <div class="grid3">
   <div><p class="label">Animals ranked</p><div class="big">${S.animals.length}</div></div>
   <div><p class="label">Wait-days carried</p><div class="big">${S.animals.reduce((t,a)=>t+(+a.wait||0),0)}</div></div>
   <div><p class="label">Ledger proof rows</p><div class="big">${S.ledger.length}</div></div></div>
  <p class="small muted">Every fund, foster decision, voucher, quest unlock and scenario change writes a ledger row with evidence status, so the model decision and the money trail can be audited together. Simulated money only until a licensed provider is connected.</p>
  <p class="small muted">Risk raises promotion priority only — vulnerable animals are pushed up, never hidden or deprioritised for funding. Counterfactual lever deltas live in the Scenario Lab.</p>
  <h3>Decision value — why ranking beats guessing (live registry)</h3>
  ${(()=>{const q=queue(),top=q.slice(0,3),expTop=top.reduce((t,a)=>t+risk(a),0),
    mean=q.length?q.reduce((t,a)=>t+risk(a),0)/q.length:0,expRand=3*mean,
    gap=top.reduce((t,a)=>t+leftOf(a),0);
   return `<div class="grid3">
   <div><p class="label">Expected long-waiters in top 3</p><div class="big">${expTop.toFixed(2)}</div><p class="muted">sum of exact model risk for ${top.map(a=>esc(a.name)).join(", ")||"—"}</p></div>
   <div><p class="label">Random 3 would reach</p><div class="big">${expRand.toFixed(2)}</div><p class="muted">${expRand?((expTop/expRand).toFixed(2)+"× the expected long-waiters per promotion slot"):"—"}</p></div>
   <div><p class="label">Funding gap, top 3</p><div class="big">${rm(gap)}</div><p class="muted">concrete needs a donor can close today</p></div></div>
   <div class="field"><label for="impactCut">Impact scenario — share of expected long waits prevented by promotion + foster + funded need: <strong id="impactCut-v">${impactCut}%</strong></label>
   <input type="range" id="impactCut" min="0" max="50" step="5" value="${impactCut}"></div>
   <div class="kv"><span>Animals spared a long wait, top-3 push (scenario, not a promise)</span><strong class="mono" id="impactSaved">${(expTop*impactCut/100).toFixed(2)}</strong></div>
   <p class="small muted">Scenario arithmetic on live model risk, labelled as an assumption to be replaced by field outcomes. Brier skill vs always predicting the base rate: HGB ${(1-OFFICIAL.brier/(OFFICIAL.positive*(1-OFFICIAL.positive))).toFixed(3)} vs logistic ${(1-OFFICIAL.logistic.brier/(OFFICIAL.positive*(1-OFFICIAL.positive))).toFixed(3)} — the probabilities carry real signal, not just rank order.</p>`})()}
  <h3>Why this animal ranks here — exact-model lever deltas</h3>
  ${(()=>{const a=queue()[0];if(!a)return '<p class="muted">No animals in the registry.</p>';
   return `<p class="small muted">${esc(a.name)} · Long-Wait Risk ${Math.round(risk(a)*100)}% · priority ${priority(a)}. Each bar re-runs all 109 exported trees with one field changed. Association from historical listings, not a causal guarantee — a lever that raises risk is shown honestly, never hidden.</p>
   ${explainDeltas(a).map(d=>`<div class="dist-row"><span>${esc(d.label)}</span><span class="dist-bar"><i style="width:${Math.min(100,Math.abs(d.delta)*400)}%"></i></span><strong style="white-space:nowrap">${d.delta>0?"+":""}${(d.delta*100).toFixed(1)} pp</strong></div>`).join("")}`})()}
  <h3>Input coverage — collected vs imputed, nothing hidden</h3>
  <div class="table-wrap" tabindex="0" aria-label="Input coverage table, scrollable"><table>
  <thead><tr><th scope="col">Group</th><th scope="col">Source in this app</th><th scope="col">Judge check</th></tr></thead>
  <tbody>
  <tr><td>Species, age, sex, size, sterilised, vaccinated, health, photos, story words + keywords</td><td>Collected per animal; Add form rescores live</td><td>Add a fresh animal, watch risk move</td></tr>
  <tr><td>Fur length, deworming, videos, adoption fee, animals per listing</td><td>Collected on the Add form since round 51; older profiles keep training mode/median</td><td>Add an animal and change fur length — risk rescores</td></tr>
  <tr><td>Breed, colour, state, sentiment, photo metadata</td><td>Exported training median/mode, same imputation as the notebook</td><td>Labelled here and in the writeup</td></tr>
  <tr><td>Medical urgency, foster deadline, colony surge, donor fit, quest trust</td><td>Transparent rules, never presented as ML</td><td>Weights visible in allocator strategies</td></tr>
  </tbody></table></div>
  <h3>Field calibration tracker — outcomes recorded in this app</h3>
  ${(()=>{const o=S.outcomes||[];if(!o.length)return '<p class="small muted">No outcomes recorded yet. Record adopted / still-waiting on Triage and this tracker compares predicted risk with what actually happened — the honest replacement for the legacy synthetic bins above.</p>';
   const n=o.length,mp=o.reduce((t,x)=>t+x.risk,0)/n,obs=o.filter(x=>x.longWait).length/n,
    brier=o.reduce((t,x)=>t+Math.pow(x.risk-(x.longWait?1:0),2),0)/n;
   return `<div class="grid3">
   <div><p class="label">Outcomes recorded</p><div class="big">${n}</div></div>
   <div><p class="label">Mean predicted risk</p><div class="big">${Math.round(mp*100)}%</div><p class="muted">observed long-wait ${Math.round(obs*100)}%</p></div>
   <div><p class="label">Field Brier</p><div class="big">${brier.toFixed(3)}</div><p class="muted">${n<30?"small n — do not over-read yet":"compare with official OOF Brier "+OFFICIAL.brier}</p></div></div>`})()}
  <h3>Promotion threshold policy — who gets the push</h3>
  ${(()=>{const q=queue();return [[60,"Push hard (risk ≥60%)"],[50,"Push (risk ≥50%)"],[40,"Watch-list (risk ≥40%)"]]
   .map(([t,label])=>{const sel=q.filter(a=>risk(a)*100>=t);
    return `<div class="kv"><span>${label}</span><strong>${sel.length} animals · expected long-waiters ${sel.reduce((x,a)=>x+risk(a),0).toFixed(2)} · funding gap ${rm(sel.reduce((x,a)=>x+leftOf(a),0))}</strong></div>`}).join("")})()}
  <p class="small muted">Thresholds ration scarce promotion slots by expected long waits reached per ringgit of funding gap. The shelter can override any animal in Triage; overrides are recorded.</p>
  <h3>Unit economics per animal helped</h3>
  ${(()=>{const q=queue(),gap=q.reduce((t,a)=>t+leftOf(a),0),exp=q.reduce((t,a)=>t+risk(a),0);
   return `<div class="kv"><span>Registry funding gap, all animals</span><strong class="mono">${rm(gap)}</strong></div>
   <div class="kv"><span>Expected long-waiters in registry</span><strong class="mono">${exp.toFixed(2)}</strong></div>
   <div class="kv"><span>Gap per expected long-waiter</span><strong class="mono">${exp?rm(gap/exp):"—"}</strong></div>
   <p class="small muted">Live registry arithmetic for the cost panel scenario: net funds per 1,000 users divided by this gap-per-animal figure is how many expected long waits a month of donations can cover. Assumptions stay labelled in the calculator.</p>`})()}
  <p><button class="btn" id="evidencePackBtn">Download evidence pack (JSON)</button></p>
  <p class="small muted">The pack contains official metrics, slice audit, live queue risks, decision-value arithmetic and the current margin scenario — the numbers on this page, reproducible offline.</p>
  <p class="small muted">Pipeline: official starter train.csv 14,993×24, sentiment coverage 96.3%, photo metadata 97.7%, GroupKFold RescuerID, Platt calibration. No competition data redistributed. Final submission still needs public notebook, writeup, video and Persona gate.</p></section>
  <aside class="panel"><h2>Cost per 1,000 active users</h2>
  ${[["Static hosting","RM0 (free tier)"],["Browser inference","RM0 marginal"],["Local database","RM0 (browser)"],["Video / writeup","RM0"],["Payment fees (production)","Provider % + fixed, from transactions"],["Support / moderation","Human hours, stated openly"]].map(([k,v])=>`<div class="kv"><span>${k}</span><strong>${v}</strong></div>`).join("")}
  <h3>Conservative scenario (assumptions labelled)</h3>
  <div class="kv"><span>1,000 users → 20 donors × RM35</span><strong class="mono">RM700</strong></div>
  <div class="kv"><span>Premium 5 × RM13 + sponsor pool RM210</span><strong class="mono">RM275</strong></div>
  <div class="kv"><span>Hosting + inference</span><strong class="mono">RM0</strong></div>
  <h3>Margin calculator — move the assumptions</h3>
  ${[["donors","Donors per 1,000 users",0,60,1],["gift","Average gift (RM)",5,120,5],["premium","Premium subscribers per 1,000",0,40,1],["sponsor","Sponsor pool (RM)",0,600,10],["support","Human support + moderation (RM)",0,900,10]].map(r=>`<div class="field"><label for="cost-${r[0]}">${r[1]}: <strong id="cost-${r[0]}-v">${costCalc[r[0]]}</strong></label><input type="range" id="cost-${r[0]}" data-cost="${r[0]}" min="${r[2]}" max="${r[3]}" step="${r[4]}" value="${costCalc[r[0]]}"></div>`).join("")}
  <div class="kv"><span>Gross funds / 1,000 users</span><strong class="mono" id="costGross"></strong></div>
  <div class="kv"><span>Illustrative provider fees (3% + RM1.30)</span><strong class="mono" id="costFees"></strong></div>
  <div class="kv"><span>Net before human support</span><strong class="mono" id="costNet"></strong></div>
  <div class="kv"><span>Hosting + inference / 1,000 users</span><strong class="mono">RM0</strong></div>
  <div class="kv"><span>Net after human support</span><strong class="mono" id="costNetSupport"></strong></div>
  <div class="kv"><span>Fee drag on gross</span><strong class="mono" id="costFeeDrag"></strong></div>
  <div class="kv"><span>Break-even donors at this support level</span><strong class="mono" id="costBreakEven"></strong></div>
  <div class="kv"><span>Sensitivity: net if donors halve / double</span><strong class="mono" id="costSensitivity"></strong></div>
  <p class="small muted">Default matches the writeup scenario exactly: 20 donors × RM35 + 5 premium × RM13 + RM210 sponsor = RM975 gross, about RM62 fees, about RM913 net before human support and moderation.</p>
  <p class="small muted">Assumptions, not traction. Margin stays positive because the model runs in the browser.</p></aside></div>`},
 add(){return `<div class="cols2"><section class="panel"><h2>Add an animal — fresh input, live score</h2>
  <form id="addForm">
   <div class="field"><label for="fName">Name</label><input id="fName" required maxlength="30" placeholder="e.g. Teh"></div>
   <div class="grid2">
    <div class="field"><label for="fSpecies">Species</label><select id="fSpecies"><option>cat</option><option>dog</option></select></div>
    <div class="field"><label for="fAge">Age (years)</label><input id="fAge" type="number" min="0" max="25" step="0.5" value="3" required></div>
    <div class="field"><label for="fSize">Size</label><select id="fSize"><option>small</option><option>medium</option><option>large</option></select></div>
    <div class="field"><label for="fWait">Days waiting</label><input id="fWait" type="number" min="0" max="999" value="30" required></div>
    <div class="field"><label for="fPhotos">Photos</label><input id="fPhotos" type="number" min="0" max="20" value="2" required></div>
    <div class="field"><label for="fDesc">Profile words</label><input id="fDesc" type="number" min="0" max="500" value="40" required></div>
    <div class="field"><label for="fSex">Sex</label><select id="fSex"><option>female</option><option>male</option><option>unknown</option></select></div>
    <div class="field"><label for="fStatus">Status</label><select id="fStatus"><option>shelter</option><option>foster</option><option>clinic</option><option>colony</option></select></div>
    <div class="field"><label for="fRegion">Region</label><input id="fRegion" maxlength="60" value="Kuala Lumpur" required></div>
    <div class="field"><label for="fMed">Medical urgency</label><select id="fMed"><option>none</option><option>low</option><option>medium</option><option>high</option></select></div>
    <div class="field"><label for="fFosterDue">Foster placement due date</label><input id="fFosterDue" type="date" value="${dueIn(14)}" min="${todayISO()}" max="${addDaysISO(todayISO(),365)}" required></div>
    <div class="field"><label for="fFur">Fur length</label><select id="fFur"><option value="short">short</option><option value="medium">medium</option><option value="long">long</option><option value="unknown">not sure</option></select></div>
    <div class="field"><label for="fDeworm">Dewormed</label><select id="fDeworm"><option value="yes">yes</option><option value="no">no</option><option value="unknown">not sure</option></select></div>
    <div class="field"><label for="fVideos">Videos</label><input id="fVideos" type="number" min="0" max="20" value="0" required></div>
    <div class="field"><label for="fFee">Adoption fee (RM)</label><input id="fFee" type="number" min="0" max="5000" step="5" value="0" required></div>
    <div class="field"><label for="fQty">Animals in this listing</label><input id="fQty" type="number" min="1" max="20" value="1" required></div>
    <div class="field"><label for="fTarget">Campaign target (RM)</label><input id="fTarget" type="number" min="10" max="5000" step="5" value="150" required></div></div>
   <div class="field"><label for="fNeed">Concrete need</label><input id="fNeed" maxlength="120" value="Foster kit + first vet check" required></div>
   <p class="small muted">Photo: fictional profiles use representative Pexels photographs (see img/CREDITS.md), clearly labelled in the profile; production must use shelter-supplied photos of the actual animal.</p>
   <div class="chips">
    <label class="chip"><input type="checkbox" id="fSter"> Sterilised</label>
    <label class="chip"><input type="checkbox" id="fVacc" checked> Vaccinated</label>
    <label class="chip"><input type="checkbox" id="fHealth"> Health needs</label></div>
   <p class="err" id="addErr" role="alert"></p>
   <p><button class="btn primary" type="submit">Add to dispatch queue</button></p></form>
  <h3>Import CSV</h3>
  <p class="small muted">Columns: name,species,age,size,wait,photos,desc. A header row is detected and skipped, quoted fields ("Teh, the cat") are supported, species/size are case-insensitive, max 100 rows per import. Bad rows are reported, never crash the app. Imported animals are marked not sterilised / not vaccinated until the shelter confirms.</p>
  <div class="field"><label for="csvText">Paste CSV</label><textarea id="csvText" rows="4" placeholder="Teh,cat,6,small,80,1,15&#10;Bad,row,here"></textarea></div>
  <p><button class="btn" id="csvBtn" style="width:100%">Import rows</button></p><div id="csvOut" class="small"></div></section>
  <aside class="panel"><h2>Live preview</h2><div id="addPreview"></div>
  <h3>Settings / data</h3>
  <p><button class="btn" id="largerBtn" style="width:100%" aria-pressed="${document.documentElement.classList.contains("larger")}">Larger text: ${document.documentElement.classList.contains("larger")?"on":"off"} — tap to toggle</button></p>
  <p><button class="btn" id="exportBtn" style="width:100%">Export data (JSON)</button></p>
  <p><button class="btn" id="resetBtn" style="width:100%">Reset to fictional seed</button></p>
  <p class="small muted">Data here is fictional and stored only in this browser. No personal data, no accounts.</p></aside></div>`},
 lab(){const a=sel();if(!lab||lab.id!==a.id)labInit(a);
  const tog=(key,label,on)=>`<button class="chip ${on?"on":""}" data-lab-toggle="${key}" aria-pressed="${on}">${label}</button>`;
  return `<div class="cols2"><section class="panel lab-panel">
  <p class="label">Scenario Lab — extreme what-if</p>
  <h2>What moves ${esc(a.name)} out of the queue?</h2>
  <div class="field"><label for="labAnimal">Animal</label>
  <select id="labAnimal">${S.animals.map(x=>`<option value="${x.id}" ${x.id===a.id?"selected":""}>${esc(x.name)} — ${esc(x.species)}, waiting ${x.wait}d</option>`).join("")}</select></div>
  <div class="lab-controls">
   <div class="field"><label for="labPhotos">Profile photos <strong id="labPhotosVal">${lab.photos}</strong></label>
   <input type="range" id="labPhotos" data-lab="photos" min="0" max="10" step="1" value="${lab.photos}"></div>
   <div class="field"><label for="labDesc">Profile words <strong id="labDescVal">${lab.desc}</strong></label>
   <input type="range" id="labDesc" data-lab="desc" min="0" max="160" step="10" value="${lab.desc}"></div>
   <div class="field"><label for="labShare">Share / quest boost <strong id="labShareVal">${lab.share}</strong></label>
   <input type="range" id="labShare" data-lab="share" min="0" max="100" step="10" value="${lab.share}"></div>
   <div class="field"><span class="label">Ask size</span><div class="chips">
   ${[[0.75,"Smaller ask"],[1,"Recommended"],[1.5,"Bigger ask"]].map(([v,t])=>`<button class="chip ${lab.askMul===v?"on":""}" data-lab-ask="${v}" aria-pressed="${lab.askMul===v}">${t}</button>`).join("")}</div></div>
   <div class="field"><span class="label">Interventions</span><div class="chips">
   ${tog("ster","Sterilised",lab.ster)}${tog("vacc","Vaccinated",lab.vacc)}
   ${tog("health","Health issue present",lab.health)}${tog("foster","Foster placement",lab.foster)}</div></div>
  </div>
  <p class="decision-row"><button class="btn primary" id="labApply">Apply scenario to ${esc(a.name)} (recorded)</button>
  <button class="btn" id="labReset">Reset levers</button></p>
  <p class="small muted">Applying writes the profile levers to the shared registry and records the change in the Trust Ledger — every module rescored from the same data. Share boost and ask size stay planning assumptions.</p>
  </section>
  <aside class="panel lab-results-panel"><div id="labResults" aria-live="polite">${labResults(a)}</div></aside></div>`},
 sprint(){const p=sprintPlan();
  const buckets=[[0,0,"Today — dispatch now"],[1,3,"Days 1–3 — confirm + fund"],
   [4,7,"Week 1 — place + share"],[8,14,"Week 2 — follow through"],
   [15,30,"Days 15–30 — sustain + re-score"]]
  .filter(b=>b[0]<=sprintHorizon)
  .map(([lo,hi,t])=>({t,rows:p.acts.filter(x=>x.day>=lo&&x.day<=Math.min(hi,sprintHorizon))}))
  .filter(b=>b.rows.length);
  return `<section class="sprint-deck" aria-label="Rescue Sprint Command">
   <div class="sprint-deck-head"><div><p class="label">Rescue Sprint Command · round 17</p>
   <h2>One plan. Every animal. ${sprintHorizon} days.</h2>
   <p>Derived live from Long-Wait Risk (official starter, labelled), medical + foster rule signals,
   readiness gaps and funding gaps. Marking an action done writes proof to the Trust Ledger;
   profile actions update the shared registry and rescore every module.</p></div>
   <div class="sprint-big-ring" style="--p:${p.pct}" role="img" aria-label="Sprint ${p.pct}% complete, ${p.done} of ${p.acts.length} actions done">
    <b>${p.pct}%</b><span>${p.done}/${p.acts.length} done</span></div></div>
   <svg class="sprint-route" viewBox="0 0 900 90" aria-hidden="true" preserveAspectRatio="none">
    <path d="M10 70 C 180 10, 320 85, 470 38 S 760 8, 890 42"/>
    ${[10,240,470,700,890].map((x,i)=>`<circle cx="${x}" cy="${[70,42,38,24,42][i]}" r="7"/>`).join("")}</svg>
   <div class="sprint-kpis">
    ${[[p.animals,"animals in plan"],[p.waitDays,"wait-days at stake"],[rm(p.spent),"budget allocated"],
       [rm(p.left),"budget left"],[p.impact,"impact index (estimate)"]]
     .map(([v,t])=>`<div class="sprint-kpi"><strong>${v}</strong><span>${t}</span></div>`).join("")}
   </div>
   <div class="sprint-controls">
    <div><span class="label">Horizon</span><div class="chips">
     ${[7,14,30].map(h=>`<button class="chip ${sprintHorizon===h?"on":""}" data-sprint-horizon="${h}" aria-pressed="${sprintHorizon===h}">${h} days</button>`).join("")}
    </div></div>
    <div class="sprint-budget"><label for="sprintRange">Sprint budget <strong class="mono">${rm(sprintBudget)}</strong></label>
     <input type="range" id="sprintRange" min="0" max="1500" step="50" value="${sprintBudget}" aria-label="Sprint budget in ringgit"></div>
    <div class="sprint-actions">
     <button class="btn primary" id="sprintCommit">Commit plan to ledger</button>
     <button class="btn" id="sprintCsv">Export sprint CSV</button>
    </div>
   </div>
   <p class="small sprint-note">${S.sprintCommitted?"Plan committed "+esc(S.sprintCommitted)+" — recorded in the ledger. ":""}
    Impact index is a transparent planning estimate, not a promised outcome. Money is simulated.</p>
  </section>
  ${buckets.map(b=>`<section class="sprint-bucket"><h2>${b.t}</h2>
   <div class="sprint-grid">${b.rows.map((x,i)=>sprintCard(x,i)).join("")}</div></section>`).join("")}`},
 more(){return `<section class="panel"><h2>All modules</h2><div class="queue">
  ${NAV.concat([["add","Add / Import + Settings"]]).map(([id,t])=>`<button class="qrow" data-go="${id}"${screen===id?' aria-current="page"':""}><span class="qnum" style="font-size:22px">${icon(id)}</span><span class="qmeta"><strong>${t}</strong></span></button>`).join("")}
  </div></section>`}
};
function bind(){
 const costOut=()=>{const netOf=d=>{const g=d*costCalc.gift+costCalc.premium*13+costCalc.sponsor;
   return g-(g*costCalc.feePct/100+(d+costCalc.premium)*costCalc.feeFixed)};
  const gross=costCalc.donors*costCalc.gift+costCalc.premium*13+costCalc.sponsor;
  const fees=gross*costCalc.feePct/100+(costCalc.donors+costCalc.premium)*costCalc.feeFixed;
  const set=(id,v)=>{const el=$(id);if(el)el.textContent=v};
  set("#costGross",rm(Math.round(gross)));set("#costFees",rm(Math.round(fees)));set("#costNet",rm(Math.round(gross-fees)));
  set("#costNetSupport",rm(Math.round(gross-fees-costCalc.support)));
  set("#costFeeDrag",gross?(fees/gross*100).toFixed(1)+"%":"—");
  const perDonor=costCalc.gift*(1-costCalc.feePct/100)-costCalc.feeFixed;
  const need=costCalc.support-netOf(0);
  set("#costBreakEven",need<=0?"0 — already covered":perDonor>0?Math.ceil(need/perDonor)+" donors":"never at this gift");
  set("#costSensitivity",rm(Math.round(netOf(Math.floor(costCalc.donors/2)))-costCalc.support)+" / "+rm(Math.round(netOf(costCalc.donors*2)-costCalc.support)))};
 const ic=$("#impactCut");if(ic)ic.oninput=()=>{impactCut=+ic.value;
  const v=$("#impactCut-v");if(v)v.textContent=impactCut+"%";
  const top=queue().slice(0,3),expTop=top.reduce((t,a)=>t+risk(a),0);
  const el=$("#impactSaved");if(el)el.textContent=(expTop*impactCut/100).toFixed(2)};
 const ep=$("#evidencePackBtn");if(ep)ep.onclick=()=>{
  const q=queue(),top=q.slice(0,3),expTop=top.reduce((t,a)=>t+risk(a),0),
   mean=q.length?q.reduce((t,a)=>t+risk(a),0)/q.length:0;
  const pack={generated:new Date().toISOString(),model:"Long-Wait Risk, exact exported 109-tree HGB, Platt-calibrated",
   target:"AdoptionSpeed>=3 (waiting over ~30 days)",official_oof:{auc:OFFICIAL.auc,ap:OFFICIAL.ap,brier:OFFICIAL.brier,
   logistic:OFFICIAL.logistic,n:OFFICIAL.n,positive_rate:OFFICIAL.positive,rescuer_groups:OFFICIAL.groups,
   brier_skill_hgb:+(1-OFFICIAL.brier/(OFFICIAL.positive*(1-OFFICIAL.positive))).toFixed(4),
   validation:"5-fold GroupKFold by RescuerID, inner group split for Platt calibration"},
   slices:[["Dog",8132,0.6799],["Cat",6861,0.6691],["Male",5536,0.6765],["Female",7277,0.6812],["Mixed/unknown",2180,0.6719]],
   live_queue:q.map(a=>({name:a.name,risk:+risk(a).toFixed(4),priority:priority(a),wait_days:a.wait,
    funding_gap_rm:leftOf(a),lever_deltas_pp:explainDeltas(a).map(d=>({lever:d.label,delta_pp:+(d.delta*100).toFixed(2)}))})),
   decision_value:{expected_long_waiters_top3:+expTop.toFixed(3),random3:+(3*mean).toFixed(3),
    impact_scenario_pct:impactCut,animals_spared_scenario:+(expTop*impactCut/100).toFixed(3)},
   margin_scenario_per_1000_users:{...costCalc,hosting_inference_rm:0},
   fieldOutcomes:S.outcomes||[],limits:"Fictional profiles/photos, simulated money, breed/colour/state/sentiment/photo-metadata imputed at training median/mode; official calibration bins not yet exported."};
  const u=URL.createObjectURL(new Blob([JSON.stringify(pack,null,1)],{type:"application/json"}));
  const a=document.createElement("a");a.href=u;a.download="pawloop-evidence-pack.json";a.click();
  setTimeout(()=>URL.revokeObjectURL(u),4000);toast("Evidence pack downloaded.")};
 document.querySelectorAll("[data-cost]").forEach(inp=>inp.oninput=()=>{
  costCalc[inp.dataset.cost]=+inp.value;
  const v=$("#cost-"+inp.dataset.cost+"-v");if(v)v.textContent=inp.value;costOut()});
 costOut();
 document.querySelectorAll("[data-sprint-horizon]").forEach(b=>b.onclick=()=>{sprintHorizon=+b.dataset.sprintHorizon;render()});
 const sr=$("#sprintRange");if(sr)sr.oninput=()=>{sprintBudget=+sr.value;render();const r2=$("#sprintRange");if(r2)r2.focus()};
 document.querySelectorAll("[data-sprint-toggle]").forEach(b=>b.onclick=()=>{
  const id=b.dataset.sprintToggle;const x=sprintActions().find(y=>y.id===id);if(!x)return;
  if(S.sprintDone[id]){delete S.sprintDone[id];save();render();toast("Sprint action reopened: "+x.title);return}
  S.sprintDone[id]=true;
  if(x.type==="profile"){x.a.photos=Math.max(x.a.photos,6);x.a.desc=Math.max(x.a.desc,100)}
  addLedger("sprint","Sprint done: "+x.title,x.cost,
   "Proof required: "+x.proof+" · owner "+x.owner+" · day "+x.day+" · impact +"+x.impact+" (estimate)",
   x.cost?"awaiting":"confirmed");
  save();render();toast("Sprint action recorded: "+x.title+(x.type==="profile"?" — registry updated, queue rescored.":""))});
 const sc=$("#sprintCommit");if(sc)sc.onclick=()=>{const p=sprintPlan();
  if(!guardOnce("sprintcommit:"+sprintHorizon+":"+sprintBudget+":"+p.done)){toast("That sprint plan was just committed — not counted twice.");return}
  S.sprintCommitted=fmtDate(todayISO());
  addLedger("sprint","Rescue Sprint committed: "+sprintHorizon+" days, "+p.acts.length+" actions, "+p.animals+" animals",p.spent,
   "Budget "+rm(sprintBudget)+" · impact index "+p.impact+" (estimate) · official model","awaiting");
  save();render();toast("Sprint plan committed to the Trust Ledger.")};
 const sx=$("#sprintCsv");if(sx)sx.onclick=()=>{const p=sprintPlan();
  const rows=[["day","animal","action","owner","cost_rm","funded","done","impact_estimate","proof"],
  ...p.acts.map(x=>[x.day,x.a.name,x.title,x.owner,x.cost,x.funded?"yes":"no",x.done?"yes":"no",x.impact,x.proof])];
  const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
  a.download="pawloop-rescue-sprint.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("Sprint CSV exported.")};
 const labAnimalSel=$("#labAnimal");
 if(labAnimalSel){const refresh=()=>{const a=sel();
   const pv=$("#labPhotosVal"),dv=$("#labDescVal"),sv=$("#labShareVal");
   if(pv)pv.textContent=lab.photos; if(dv)dv.textContent=lab.desc; if(sv)sv.textContent=lab.share;
   const out=$("#labResults"); if(out)out.innerHTML=labResults(a)};
  labAnimalSel.onchange=()=>{selected=labAnimalSel.value;lab=null;render()};
  document.querySelectorAll("[data-lab]").forEach(inp=>inp.oninput=()=>{
   lab[inp.dataset.lab]=+inp.value;refresh()});
  document.querySelectorAll("[data-lab-toggle]").forEach(b=>b.onclick=()=>{
   const k=b.dataset.labToggle;lab[k]=!lab[k];
   b.classList.toggle("on",lab[k]);b.setAttribute("aria-pressed",lab[k]);refresh()});
  document.querySelectorAll("[data-lab-ask]").forEach(b=>b.onclick=()=>{
   lab.askMul=+b.dataset.labAsk;
   document.querySelectorAll("[data-lab-ask]").forEach(x=>{
    x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});refresh()});
  const lr=$("#labReset"); if(lr)lr.onclick=()=>{labInit(sel());render()};
  const la=$("#labApply"); if(la)la.onclick=()=>{const a=sel();const b=labAnimal(a);
   const changes=[];
   if(b.photos!==a.photos)changes.push("photos "+a.photos+"→"+b.photos);
   if(b.desc!==a.desc)changes.push("profile "+a.desc+"→"+b.desc+" words");
   if(b.sterilized!==a.sterilized)changes.push(b.sterilized?"sterilised":"sterilisation unmarked");
   if(b.vaccinated!==a.vaccinated)changes.push(b.vaccinated?"vaccinated":"vaccination unmarked");
   if(b.health!==a.health)changes.push(b.health?"health issue flagged":"health issue resolved");
   if(b.status!==a.status)changes.push("status "+a.status+"→"+b.status);
   if(!changes.length){toast("Scenario matches the current profile — move a lever first.");return}
   Object.assign(a,{photos:b.photos,desc:b.desc,sterilized:b.sterilized,
    vaccinated:b.vaccinated,health:b.health,status:b.status});
   addLedger("scenario","Scenario applied: "+a.name+" — "+changes.join(", "),0,
    "Long-Wait Risk now "+Math.round(risk(a)*100)+"% · priority "+prioOf(a)+" (official model)");
   save();render();
   toast("Scenario applied to "+a.name+" and recorded in the ledger — queue, allocator and donor match rescored.")};}
 document.querySelectorAll("[data-sel]").forEach(b=>b.onclick=()=>{selected=b.dataset.sel;render();
  const row=document.querySelector('.col-queue .qrow[data-sel="'+selected+'"]');
  const subj=document.querySelector(".col-subject");
  if(innerWidth<=860&&subj){const r=subj.getBoundingClientRect();
   if(r.top>innerHeight||r.bottom<0)subj.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});}
  else if(row)row.focus({preventScroll:true})});
 document.querySelectorAll("[data-outcome]").forEach(b=>b.onclick=()=>{const a=sel();if(!a)return;
  const longWait=b.dataset.outcome==="waiting",r=risk(a);
  if(!guardOnce("outcome:"+a.id+":"+b.dataset.outcome)){toast("That outcome was just recorded — not counted twice.");return}
  S.outcomes.push({id:"o"+Date.now(),animal:a.id,name:a.name,risk:r,longWait,date:todayISO()});
  addLedger("outcome","Outcome recorded: "+a.name+" — "+(longWait?"still waiting after 30 days":"adopted / placed within 30 days"),0,
   "Predicted Long-Wait Risk "+Math.round(r*100)+"% · field calibration tracker on Evidence","confirmed");
  save();render();toast("Outcome recorded for "+a.name+" — field calibration tracker updated on Evidence.")});
 document.querySelectorAll("[data-share]").forEach(b=>b.onclick=async()=>{
  const url=location.origin+location.pathname+"#/today/"+b.dataset.share;
  try{await navigator.clipboard.writeText(url);toast("Share link copied: "+url)}
  catch(e){toast("Share link: "+url)}});
 document.querySelectorAll("[data-deadline-go]").forEach(b=>b.onclick=()=>{
  selected=b.dataset.deadlineGo;screen="foster";render();$("#screen").focus()});
 document.querySelectorAll("[data-due-set]").forEach(b=>b.onclick=()=>{
  const a=S.animals.find(x=>x.id===b.dataset.dueSet);const inp=$("#dueDate");
  if(!a||!inp)return;
  if(!_isoOk(inp.value)){toast("Pick a real calendar date for "+a.name+".");return}
  const old=_isoOk(a.fosterDue)?fmtDate(a.fosterDue):"none";
  a.fosterDue=inp.value;
  addLedger("deadline","Foster deadline set: "+a.name+" due "+fmtDate(a.fosterDue),0,
   "Was "+old+" · "+fosterSignal(a).label);
  save();render();
  toast(a.name+" foster placement now due "+fmtDate(a.fosterDue)+" ("+fosterSignal(a).when+"). Recorded in the ledger.")});
 document.querySelectorAll("[data-due-extend]").forEach(b=>b.onclick=()=>{
  const a=S.animals.find(x=>x.id===b.dataset.dueExtend);if(!a)return;
  const from=_isoOk(a.fosterDue)&&daysUntil(a.fosterDue)>0?a.fosterDue:todayISO();
  a.fosterDue=addDaysISO(from,7);
  addLedger("deadline","Foster deadline extended +7 days: "+a.name+" due "+fmtDate(a.fosterDue),0,
   "Extension recorded — "+fosterSignal(a).label);
  save();render();
  toast(a.name+" deadline extended to "+fmtDate(a.fosterDue)+" ("+fosterSignal(a).when+"). Recorded in the ledger.")});
 /* Navigasi dari dalam layar (mis. More) diikat di sini, sesudah innerHTML,
    supaya handler rail/tabbar dari renderNav() tidak ditimpa dan fokus pindah ke layar baru. */
 document.querySelectorAll("#screen [data-go]").forEach(b=>b.onclick=()=>{screen=b.dataset.go;render();$("#screen").focus()});
 document.querySelectorAll("[data-go2]").forEach(b=>b.onclick=()=>{screen=b.dataset.go2;render();$("#screen").focus()});
 document.querySelectorAll("[data-fund]").forEach(b=>b.onclick=()=>fund(b.dataset.fund,+b.dataset.amt,b.dataset.what));
 const ar=$("#allocRange");if(ar)ar.oninput=()=>{allocBudget=+ar.value;render();
  const r2=$("#allocRange");if(r2){r2.focus()}};
 document.querySelectorAll("[data-alloc-strategy]").forEach(b=>b.onclick=()=>{
  allocStrategy=b.dataset.allocStrategy;render();
  toast("Allocator strategy: "+ALLOC_STRATEGIES[allocStrategy].label+" — plan rescored.")});
 const ac=$("#allocCommit");if(ac)ac.onclick=()=>{const p=allocPlan(allocBudget);if(!p.rows.length)return;
  if(!guardOnce("alloc:"+allocStrategy+":"+allocBudget+":"+p.rows.map(r=>r.a.id+r.give).join(","))){toast("That plan was just committed — not counted twice.");return}
  for(const r of p.rows){r.a.raised+=r.give;
   S.ledger.unshift({id:"l"+Date.now()+Math.random().toString(36).slice(2,6),type:"donation",
    label:r.a.name+" — allocator ("+ALLOC_STRATEGIES[allocStrategy].label+"): "+r.a.need,amount:r.give,
    evidence:"Alloc score "+r.s.total+" = priority "+r.s.parts[0]+" + medical "+r.s.parts[1]+" ("+r.s.med.level+") + foster "+r.s.parts[2]+" ("+(r.s.fos.days==null?"no deadline":r.s.fos.days+"d")+") · awaiting receipt",status:"awaiting"})}
  lastStamp=p.rows[0].a.id;save();render();
  toast("Allocator plan committed: "+rm(p.spent)+" across "+p.rows.length+" animals — ledger awaiting receipts.")};
 document.querySelectorAll("[data-foster-accept],[data-foster-decline]").forEach(b=>b.onclick=()=>{
   const accept=b.hasAttribute("data-foster-accept");
   const [aid,fid]=(accept?b.dataset.fosterAccept:b.dataset.fosterDecline).split(":");
   const a=S.animals.find(x=>x.id===aid),f=S.fosters.find(x=>x.id===fid);
   if(!a||!f||S.fosterDecisions[aid+":"+fid])return;
   S.fosterDecisions[aid+":"+fid]=accept?"accepted":"declined"; selected=aid;
   if(accept){a.status="foster";
    S.checkins[a.id]="Placement accepted with "+f.label+" — first check-in due in 48 hours.";}
   addLedger("foster_match",(accept?"Foster match accepted: ":"Foster match declined: ")+a.name+" ↔ "+f.label,0,
    accept?"Placement recorded":"Decline recorded");
   save();render();
   toast(accept?a.name+" placed with "+f.label+" — status foster, kit sponsor still open."
               :"Match declined and recorded — "+a.name+" stays in the foster queue.")});
 document.querySelectorAll("[data-voucher]").forEach(b=>b.onclick=()=>{
   const c=S.colonies.find(x=>x.id===b.dataset.voucher);if(!c)return;
   if(c.unster<=0){toast("No unsterilised females recorded in this colony.");return}
   if(S.pool<85){toast("Sponsor pool is below RM85 — finish a quest to open more.");return}
   if(!guardOnce("voucher:"+c.id)){toast("That voucher was just recorded — not counted twice.");return}
   S.pool-=85;c.unster-=1;c.tnr+=1;
   addLedger("voucher","TNR voucher — "+c.region,-85,"Clinic confirmation pending","awaiting");save();render();
   toast("TNR voucher funded: 1 female sterilised, "+c.unster+" unsterilised left, surge rescored.")});
 document.querySelectorAll("[data-colony-focus]").forEach(b=>b.onclick=()=>{
   const el=document.getElementById("colony-"+b.dataset.colonyFocus);if(!el)return;
   el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
   el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)});
 document.querySelectorAll("[data-task-claim]").forEach(b=>b.onclick=()=>{
   const t=S.tasks.find(x=>x.id===b.dataset.taskClaim);if(!t||t.status!=="open")return;
   t.status="claimed";save();render();toast("Task claimed: "+t.label)});
 document.querySelectorAll("[data-task-done]").forEach(b=>b.onclick=()=>{
   const t=S.tasks.find(x=>x.id===b.dataset.taskDone);if(!t||t.status!=="claimed")return;
   t.status="done";save();render();toast("Task done: "+t.label)});
 document.querySelectorAll("[data-confirm-receipt]").forEach(b=>b.onclick=()=>{
   const l=S.ledger.find(x=>x.id===b.dataset.confirmReceipt);if(!l||l.status!=="awaiting")return;
   l.status="confirmed";
   l.evidence=/awaiting/i.test(l.evidence)?"Receipt confirmed":l.evidence+" · receipt confirmed";
   save();render();toast("Receipt confirmed: "+l.label)});
 document.querySelectorAll("[data-match]").forEach(b=>b.onclick=()=>{
   const a=S.animals.find(x=>x.id===b.dataset.match);if(!a)return;
   const give=Math.min(30,leftOf(a),S.pool);
   if(give<=0){toast(leftOf(a)<=0?a.name+"'s campaign is already fully funded."
     :"Matching pool is empty — finish a quest to open more.");return}
   S.pool-=give;
   if(!fund(a.id,give,"matching pool share")){S.pool+=give;save();render()}
   else addLedger("matching","Matching pool share — "+a.name,-give,"Awaiting receipt","awaiting"),save(),render()});
 document.querySelectorAll("[data-receipt-for]").forEach(inp=>inp.onchange=()=>{
   const a=S.animals.find(x=>x.id===inp.dataset.receiptFor);const file=inp.files&&inp.files[0];
   if(!a||!file)return;
   if(file.size>5*1024*1024){toast("Receipt file is over 5 MB — choose a smaller file.");inp.value="";return}
   if(!/^(image\/|application\/pdf)/.test(file.type)){toast("Receipt must be an image or PDF.");inp.value="";return}
   addLedger("receipt_upload","Vet receipt uploaded — "+a.name,0,
    "Receipt file: "+file.name+" — awaiting clinic confirmation","awaiting");
   save();
   const prev=document.getElementById("receiptPreview-"+a.id);
   if(prev&&file.type.startsWith("image/")){
     const img=document.createElement("img");img.className="receipt-preview";
     img.alt="Uploaded receipt preview for "+a.name;img.src=URL.createObjectURL(file);prev.replaceChildren(img);}
   strip();
   toast("Receipt recorded for "+a.name+" — ledger awaiting clinic confirmation.")});
 document.querySelectorAll("[data-quest-start]").forEach(b=>b.onclick=()=>{
   const q=S.quests.find(x=>x.id===b.dataset.questStart);if(!q||q.done)return;
   q.started=true;save();render();
   toast("Quest started: "+q.action+" — do it, then confirm.")});
 document.querySelectorAll("[data-quest-confirm]").forEach(b=>b.onclick=()=>{
   const q=S.quests.find(x=>x.id===b.dataset.questConfirm);if(!q||q.done||!q.started)return;
   if(!guardOnce("quest:"+q.id))return;
   q.done=true;S.pool+=q.reward;S.trust=Math.min(100,S.trust+3);
   addLedger("sponsor_pool","Quest passed: "+q.action,q.reward,
    "Two-step quest confirmed (self-reported; audited in production)");save();render();
   toast("Quest passed — sponsor pool opened by "+rm(q.reward)+".")});
 document.querySelectorAll("[data-dspecies]").forEach(b=>b.onclick=()=>{donor.species=b.dataset.dspecies;render()});
 document.querySelectorAll("[data-dbudget]").forEach(b=>b.onclick=()=>{donor.budget=+b.dataset.dbudget;render()});
 document.querySelectorAll("[data-dfreq]").forEach(b=>b.onclick=()=>{donor.freq=b.dataset.dfreq;render()});
 document.querySelectorAll("[data-dtype]").forEach(b=>b.onclick=()=>{donor.type=b.dataset.dtype;render()});
 const statusSel=$("#statusSel");
 if(statusSel)statusSel.onchange=()=>{const a=S.animals.find(x=>x.id===statusSel.dataset.statusFor);
  if(!a)return;a.status=statusSel.value;save();render();
  toast(a.name+" status set to "+a.status+" — queue and foster list rescored.")};
 const animalSel=$("#animalSel");
 if(animalSel)animalSel.onchange=()=>{selected=animalSel.value;render()};
 const on=(id,fn)=>{const e=$(id);if(e)e.onclick=fn};
 on("#ovUp",()=>{for(const k of Object.keys(S.overrides))
    if(k!==selected&&S.overrides[k]>=99)S.overrides[k]=98;
   S.overrides[selected]=99;
   addLedger("override","Override recorded: "+sel().name+" pushed to top",0,"Shelter override");
   save();screen="triage";render();toast("Override recorded and visible in the ledger.")});
 on("#ovClear",()=>{if(S.overrides[selected]==null){toast("No override to clear for "+sel().name+".");return}
   delete S.overrides[selected];
   addLedger("override","Override cleared: "+sel().name+" back to model priority",0,"Shelter override cleared");
   save();render();toast("Override cleared — and the clearing is recorded in the ledger too.")});
 document.querySelectorAll("[data-checkin]").forEach(b=>b.onclick=()=>{
   const a=S.animals.find(x=>x.id===b.dataset.checkin);if(!a)return;
   const noteEl=$("#checkinText");
   const note=(noteEl&&noteEl.value.trim())||"Eating well, settling in, new photos added.";
   const first=!S.checkins[a.id];
   S.checkins[a.id]=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short"})+": "+note;
   if(first)a.photos=Math.min(20,a.photos+2);
   save();render();
   toast(first?"Check-in saved — showcase photos improved, risk rescored.":"Check-in updated.")});
 on("#botBtn",()=>{if(S.botTested){toast("Bot burst already simulated once — pool stayed closed.");return}
   S.botTested=true;S.trust=Math.max(5,S.trust-35);
   addLedger("sponsor_pool","Bot burst held — pool NOT opened",0,"Trust audit: burst held");
   save();render();toast("Bot burst detected and held. Pool did not open.")});
 on("#passportBtn",()=>{const monthKey=new Date().toISOString().slice(0,7);
   if(S.passport.lastPaid===monthKey){toast("Premium already paid this month — once a month only.");return}
   S.passport.lastPaid=monthKey;S.passport.allocation+=4;S.pool+=4;
   addLedger("premium_allocation","Pet Passport premium → shelter pool",4,"Passport #104");
   addLedger("premium_platform","Pet Passport premium → platform / operations",9,"Passport #104");
   save();render();
   toast("Premium paid: RM4 to shelter pool, RM9 platform share — both in the ledger.")});
 on("#ledgerCsvBtn",()=>{
   const cell=v=>'"'+String(v).replace(/"/g,'""')+'"';
   const rows=[["type","label","amount_rm","evidence","status"],
    ...S.ledger.map(l=>[typeLabel(l.type),l.label,l.amount,l.evidence,l.status])];
   const blob=new Blob([rows.map(r=>r.map(cell).join(",")).join("\n")],{type:"text/csv"});
   const u=URL.createObjectURL(blob),a=document.createElement("a");
   a.href=u;a.download="pawloop-ledger.csv";a.click();
   setTimeout(()=>URL.revokeObjectURL(u),4000);
   toast("Ledger CSV exported — every amount accounted.")});
 on("#posterBtn",()=>downloadPoster(sel()));
 on("#largerBtn",e=>{const on2=document.documentElement.classList.toggle("larger");
   e.currentTarget.setAttribute("aria-pressed",on2);
   e.currentTarget.textContent="Larger text: "+(on2?"on":"off")+" — tap to toggle";
   try{localStorage.setItem("pawloop-larger",on2?"1":"0")}catch(err){}
   toast("Larger text "+(on2?"on":"off")+".")});
 let resetArmed=false,resetTimer=null;
 on("#resetBtn",e=>{const btn=e.currentTarget;
   if(!resetArmed){resetArmed=true;
    btn.textContent="Click again to confirm reset — local data will be replaced";
    clearTimeout(resetTimer);resetTimer=setTimeout(()=>{resetArmed=false;
     if(document.body.contains(btn))btn.textContent="Reset to fictional seed"},6000);
    toast("Reset armed: click again within 6 seconds to confirm.");return}
   clearTimeout(resetTimer);resetArmed=false;
   S=SEED();selected=queue()[0].id;lastStamp="";save();render();toast("Reset to fictional seed data.")});
 on("#exportBtn",()=>{const blob=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});
   const u=URL.createObjectURL(blob),a=document.createElement("a");
   a.href=u;a.download="pawloop-data.json";a.click();
   setTimeout(()=>URL.revokeObjectURL(u),4000)});
 const form=$("#addForm");
 if(form){const preview=()=>{const a=readForm();if(!a)return;
   const err=formError({...a,name:a.name||"Preview"});
   if(err&&!/already exists/.test(err)){$("#addPreview").innerHTML='<p class="err">'+esc(err)+"</p>";return}
   const safe={...a,age:Math.min(25,Math.max(0,a.age||0)),wait:Math.min(999,Math.max(0,a.wait||0)),
    photos:Math.min(20,Math.max(0,a.photos||0)),desc:Math.min(500,Math.max(0,a.desc||0))};
   $("#addPreview").innerHTML=`<div class="kv"><span>Long-Wait Risk</span><strong class="mono">${Math.round(risk(safe)*100)}%</strong></div>
   <div class="kv"><span>Priority</span><strong>${priority({...safe,raised:0})}/100</strong></div>
   <div class="kv"><span>Reasons</span><strong>${esc(reasons(safe))}</strong></div>
   <div class="kv"><span>Foster forecast</span><strong>${fosterWeeks(safe)} weeks · kit ${rm(kitCost(safe))}</strong></div>
   <div class="kv"><span>Allocator score (Balanced)</span><strong>${allocScore({...safe,raised:0},"balanced").total} — medical ${esc(safe.med||"none")}, ${esc(fosterSignal(safe).label)}</strong></div>`};
  const readForm=()=>({id:"a"+Date.now(),name:$("#fName").value.trim(),species:$("#fSpecies").value,
   age:+$("#fAge").value,size:$("#fSize").value,sex:$("#fSex").value,sterilized:$("#fSter").checked,
   vaccinated:$("#fVacc").checked,photos:+$("#fPhotos").value,desc:+$("#fDesc").value,
   health:$("#fHealth").checked,wait:+$("#fWait").value,status:$("#fStatus").value,
   med:$("#fMed").value,fosterDue:$("#fFosterDue").value,
   region:$("#fRegion").value.trim(),need:$("#fNeed").value.trim(),target:+$("#fTarget").value,raised:0,
   fur:$("#fFur").value,dewormed:$("#fDeworm").value,videos:+$("#fVideos").value,
   fee:+$("#fFee").value,quantity:+$("#fQty").value,
   img:IMG($("#fSpecies").value==="cat"?"miso":"barkley"),placeholder:true,
   story:"Fresh intake — representative photo, shelter photo pending."});
  const formError=a=>{
   if(!a.name)return "Name is required.";
   if(S.animals.some(x=>x.name.toLowerCase()===a.name.toLowerCase()))
    return "An animal named "+a.name+" already exists — rename or check the queue first.";
   if(!Number.isFinite(a.age)||a.age<0||a.age>25)return "Age must be 0–25 years.";
   if(!Number.isFinite(a.wait)||a.wait<0||a.wait>999)return "Days waiting must be 0–999.";
   if(!Number.isFinite(a.photos)||a.photos<0||a.photos>20)return "Photos must be 0–20.";
   if(!Number.isFinite(a.desc)||a.desc<0||a.desc>500)return "Profile words must be 0–500.";
   if(!a.region)return "Region is required.";
   if(!a.need)return "Concrete need is required.";
   if(!_isoOk(a.fosterDue)||daysUntil(a.fosterDue)<0||daysUntil(a.fosterDue)>365)return "Foster due date must be today or within the next year.";
   if(!Number.isFinite(a.target)||a.target<10||a.target>5000)return "Campaign target must be RM10–RM5,000.";
   if(!Number.isFinite(a.videos)||a.videos<0||a.videos>20)return "Videos must be 0–20.";
   if(!Number.isFinite(a.fee)||a.fee<0||a.fee>5000)return "Adoption fee must be RM0–RM5,000.";
   if(!Number.isFinite(a.quantity)||a.quantity<1||a.quantity>20)return "Animals in this listing must be 1–20.";
   return ""};
  form.addEventListener("input",preview);preview();
  form.onsubmit=e=>{e.preventDefault();const a=readForm();
   const err=formError(a);
   if(err){$("#addErr").textContent=err;return}
   $("#addErr").textContent="";
   a.photos=Math.round(a.photos);a.desc=Math.round(a.desc);a.wait=Math.round(a.wait);a.target=Math.round(a.target);
   S.animals.push(a);selected=a.id;save();screen="today";render();
   toast(a.name+" added — foster due "+fmtDate(a.fosterDue)+"; queue, allocator, ask and donor match rescored.")};}
 on("#csvBtn",()=>{
  const parseRow=ln=>{const out=[];let cur="",quoted=false;
   for(let i=0;i<ln.length;i++){const ch=ln[i];
    if(quoted){if(ch==='"'){if(ln[i+1]==='"'){cur+='"';i++}else quoted=false}else cur+=ch}
    else if(ch==='"'&&cur.trim()===""){quoted=true;cur=""}
    else if(ch===","){out.push(cur.trim());cur=""}
    else cur+=ch}
   out.push(cur.trim());return out};
  let lines=$("#csvText").value.split(/\r?\n/).filter(l=>l.trim());
  if(!lines.length){$("#csvOut").innerHTML="Paste at least one CSV row first.";return}
  let headerSkipped=false;
  const first=parseRow(lines[0]).map(c=>c.toLowerCase());
  if(first.includes("name")&&first.includes("species")){lines=lines.slice(1);headerSkipped=true}
  let truncated=0;
  if(lines.length>100){truncated=lines.length-100;lines=lines.slice(0,100)}
  let ok=0,firstId=null;const errs=[];
  lines.forEach((ln,i)=>{const p=parseRow(ln);
   const species=(p[1]||"").toLowerCase(),size=(p[3]||"").toLowerCase();
   const rowNo=i+1+(headerSkipped?1:0);
   if(p.length<7||!p[0]){errs.push(`Row ${rowNo}: needs 7 columns — skipped`);return}
   if(!["cat","dog"].includes(species)){errs.push(`Row ${rowNo}: species must be cat or dog — skipped`);return}
   if(!["small","medium","large"].includes(size)){errs.push(`Row ${rowNo}: size must be small, medium or large — skipped`);return}
   if([2,4,5,6].some(j=>p[j]===""||isNaN(+p[j])||+p[j]<0)){errs.push(`Row ${rowNo}: numeric fields must be 0 or more — skipped`);return}
   if(+p[2]>25){errs.push(`Row ${rowNo}: age must be 0–25 — skipped`);return}
   if(+p[4]>999){errs.push(`Row ${rowNo}: days waiting must be 0–999 — skipped`);return}
   if(S.animals.some(x=>x.name.toLowerCase()===p[0].toLowerCase())){
    errs.push(`Row ${rowNo}: ${p[0]} already exists — skipped`);return}
   const id="a"+Date.now()+"-"+i; if(!firstId)firstId=id;
   S.animals.push({id,name:p[0].slice(0,30),species,age:+p[2],size,sex:"unknown",
    sterilized:false,vaccinated:false,photos:Math.min(20,Math.round(+p[5])),
    desc:Math.min(500,Math.round(+p[6])),health:false,wait:Math.round(+p[4]),
    status:"shelter",fosterDue:dueIn(14),region:"Kuala Lumpur",need:"Foster kit + first vet check",target:150,raised:0,
    img:IMG(species==="cat"?"miso":"barkley"),placeholder:true,
    story:"Imported from CSV — representative photo; sterilisation and vaccination not yet confirmed."});
   ok++});
  save();
  $("#csvOut").innerHTML=`Imported ${ok} animal${ok===1?"":"s"}.`
   +(headerSkipped?" Header row skipped.":"")
   +(truncated?` ${truncated} rows over the 100-row cap were not read.`:"")
   +(ok?" Imported animals are marked not sterilised / not vaccinated until confirmed.":"")
   +(errs.length?"<br>"+errs.map(esc).join("<br>"):"")
   +(ok?' <button class="btn small" id="csvViewBtn">View dispatch queue</button>':"");
  const vb=$("#csvViewBtn");
  if(vb)vb.onclick=()=>{if(firstId)selected=firstId;screen="today";render();$("#screen").focus()};
  strip();toast(`CSV import: ${ok} added, ${errs.length} rows skipped.`)});
}

/* ---- Story Studio poster: real PNG via canvas ---- */
function wrapText(ctx,text,x,y,maxW,lh,maxLines){const words=String(text).split(/\s+/);let line="",lines=0;
 for(let wi=0;wi<words.length;wi++){const w=words[wi],test=line?line+" "+w:w;
  if(ctx.measureText(test).width>maxW&&line){
   lines++;
   if(lines>=maxLines){let t=line;while(t&&ctx.measureText(t+"…").width>maxW)t=t.slice(0,-1);
    ctx.fillText(t+"…",x,y);return y+lh}
   ctx.fillText(line,x,y);y+=lh;line=w}
  else line=test}
 if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lh}return y}
async function downloadPoster(a){
 const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;
 const x=c.getContext("2d");
 try{if(document.fonts&&document.fonts.ready)await document.fonts.ready}catch(e){}
 x.fillStyle="#0E1D13";x.fillRect(0,0,W,H);
 x.fillStyle="#EFEAF6";x.fillRect(48,48,W-96,H-96);
 const finish=img=>{
  if(img){const dw=W-96,dh=620,iw=img.naturalWidth||dw,ih=img.naturalHeight||dh;
   const scale=Math.max(dw/iw,dh/ih),sw=dw/scale,sh=dh/scale;
   x.drawImage(img,(iw-sw)/2,(ih-sh)/2,sw,sh,48,48,dw,dh)}
  x.fillStyle="#5B8C3E";x.fillRect(48,668,W-96,10);
  x.fillStyle="#0E1D13";x.textAlign="left";
  let nameSize=96;const posterName=a.name.toUpperCase();
  x.font="700 "+nameSize+"px 'Space Grotesk',sans-serif";
  while(nameSize>40&&x.measureText(posterName).width>W-168){
   nameSize-=6;x.font="700 "+nameSize+"px 'Space Grotesk',sans-serif"}
  x.fillText(posterName,84,800);
  x.font="600 40px 'IBM Plex Sans',sans-serif";x.fillStyle="#5B8C3E";
  x.fillText(a.wait+" DAYS WAITING · "+a.species.toUpperCase()+", "+ageLabel(a).toUpperCase(),84,858);
  x.fillStyle="#0E1D13";x.font="400 38px 'IBM Plex Sans',sans-serif";
  let y=wrapText(x,a.story,84,922,W-168,50,3);
  x.font="600 38px 'IBM Plex Sans',sans-serif";
  y=wrapText(x,"Need: "+a.need,84,y+16,W-168,50,2);
  x.font="400 32px 'IBM Plex Mono',monospace";
  x.fillText("Raised "+rm(a.raised)+" / "+rm(a.target),84,y+28);
  x.fillText("Long-Wait Risk "+Math.round(risk(a)*100)+"%",84,y+76);
  x.save();x.translate(W-250,H-150);x.rotate(-0.06);
  x.strokeStyle="#5B8C3E";x.lineWidth=5;x.strokeRect(-130,-44,260,88);
  x.fillStyle="#5B8C3E";x.font="700 44px 'Space Grotesk',sans-serif";x.textAlign="center";
  x.fillText("SIMULATED",0,16);x.restore();
  x.fillStyle="#5c4a6e";x.font="400 28px 'IBM Plex Sans',sans-serif";x.textAlign="left";
  x.fillText("PawLoop OS · After-Hours Shelter · fictional data · simulated money",84,H-84);
  c.toBlob(b=>{if(!b){toast("Poster export failed in this browser.");return}
   const u=URL.createObjectURL(b),l=document.createElement("a");
   const slug=a.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"animal";
   l.href=u;l.download="pawloop-poster-"+slug+".png";l.click();
   setTimeout(()=>URL.revokeObjectURL(u),4000);
   toast("Poster PNG downloaded for "+a.name+".")},"image/png")};
 const img=new Image();
 img.onload=()=>finish(img);img.onerror=()=>finish(null);img.src=a.img;
}
let _lastScreen=null;
function syncHash(){const h="#/"+screen+(selected?"/"+selected:"");
 if(location.hash!==h)history.replaceState(null,"",h)}
function render(){const draw=()=>{renderNav();strip();syncHash();
 const fn=SCREENS[screen]||SCREENS.today;
 $("#screen").dataset.screen=screen;$("#screen").innerHTML=fn();bind();
};
 _lastScreen=screen;
 /* r43 smooth: ViewTransition men-snapshot halaman (termasuk glass
    blur) dan terukur membuat navigasi desktop 17 FPS / toPaint
    226-990ms headless. Animasi masuk page tetap jalan lewat entrance
    stagger transform (motion-in/rowIn/kinetik) yang sudah ada —
    compositor-only, tanpa snapshot. */
 draw()}
/* theme + role + search */
function setTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem("pawloop-theme",t);
 $("#themeBtn").innerHTML=icon(t==="dark"?"sun":"moon");
 $("#themeBtn").setAttribute("aria-pressed",t==="dark");
 $("#themeBtn").setAttribute("aria-label",
  t==="dark"?"Theme: dark — switch to light":"Theme: light — switch to dark")}
(function initTheme(){const saved=localStorage.getItem("pawloop-theme");
 setTheme(saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})();
$("#themeBtn").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
role=localStorage.getItem("pawloop-role")||"Shelter";$("#roleSel").value=role;
if(localStorage.getItem("pawloop-larger")==="1")document.documentElement.classList.add("larger");
$("#roleSel").onchange=e=>{role=e.target.value;localStorage.setItem("pawloop-role",role);render();toast("Role: "+role+" — view label only here; controls and data stay the same.")};
let searchReturnFocus=null;
function openSearch(){searchReturnFocus=document.activeElement;
 $("#searchOverlay").hidden=false;$("#searchInput").value="";searchRun("");$("#searchInput").focus()}
function closeSearch(){if($("#searchOverlay").hidden)return;
 $("#searchOverlay").hidden=true;
 const back=searchReturnFocus&&document.body.contains(searchReturnFocus)
  ?searchReturnFocus:$("#searchBtn");
 if(back)back.focus()}
function searchRun(q){q=q.trim().toLowerCase();
 const animalHit=a=>`<button class="search-hit" data-hit="${a.id}"><span>${esc(a.name)} — ${esc(a.need)}<br><small class="muted">Today view</small></span><strong>${priority(a)}</strong></button>`;
 if(!q){$("#searchResults").innerHTML='<p class="muted">Type to search animals, colonies, fosters, care cases, passport and ledger. Top of the queue:</p>'
   +queue().slice(0,3).map(animalHit).join("")}
 else{
  const moduleHits=[];
  S.colonies.filter(c=>c.region.toLowerCase().includes(q)).forEach(c=>
   moduleHits.push(`<button class="search-hit" data-hit-screen="colony"><span>Colony — ${esc(c.region)}</span><strong>Colony</strong></button>`));
  S.fosters.filter(f=>f.label.toLowerCase().includes(q)).forEach(f=>
   moduleHits.push(`<button class="search-hit" data-hit-screen="foster"><span>Foster home — ${esc(f.label)}</span><strong>Foster</strong></button>`));
  S.care.filter(k=>(k.condition+" "+k.procedure).toLowerCase().includes(q)).forEach(k=>{
   const a=S.animals.find(x=>x.id===k.animal);
   moduleHits.push(`<button class="search-hit" data-hit-screen="care"><span>CareSplit — ${esc(a?a.name:"")} ${esc(k.condition)}</span><strong>Care</strong></button>`)});
  if((S.passport.pet+" passport premium").toLowerCase().includes(q))
   moduleHits.push(`<button class="search-hit" data-hit-screen="passport"><span>Pet Passport — ${esc(S.passport.pet)}</span><strong>Passport</strong></button>`);
  [["today","Today dispatch queue priority"],["triage","Triage status override outcome"],["campaign","Campaign Story Studio poster check-in"],["foster","Foster match calendar deadline"],["colony","Colony TNR region voucher"],["care","CareSplit milestone receipt vet"],["donor","Donor match ask budget checkout"],["quest","Quest community sponsor pool"],["passport","Passport premium shelter pool"],["ledger","Ledger trust proof receipt export"],["evidence","Evidence model calibration auc cost margin"],["lab","Lab scenario what-if risk"],["sprint","Sprint rescue plan command 30 days"],["add","Add animal fresh input live score"],["more","More modules settings larger text"]].forEach(([scr,words])=>{
   if(words.toLowerCase().includes(q))moduleHits.push(`<button class="search-hit" data-hit-screen="${scr}"><span>${scr[0].toUpperCase()+scr.slice(1)} — ${words.split(" ").slice(1).join(" ")}</span><strong>${scr[0].toUpperCase()+scr.slice(1)}</strong></button>`)});
  S.quests.filter(x=>x.action.toLowerCase().includes(q)).forEach(x=>
   moduleHits.push(`<button class="search-hit" data-hit-screen="quest"><span>Quest — ${esc(x.action)}</span><strong>Quest</strong></button>`));
  const hits=S.animals.filter(a=>(a.name+" "+a.need+" "+a.species+" "+a.region+" "+a.status).toLowerCase().includes(q))
  .slice(0,8).map(animalHit)
  .concat(moduleHits.slice(0,10))
  .concat(S.ledger.filter(l=>l.label.toLowerCase().includes(q)).slice(0,4)
   .map(l=>`<button class="search-hit" data-hit-screen="ledger"><span>Ledger — ${esc(l.label)}</span><strong class="mono">${rmSigned(l.amount)}</strong></button>`));
  $("#searchResults").innerHTML=hits.join("")||'<p class="muted">No matches in animals, colonies, fosters, care, passport or ledger.</p>'}
 document.querySelectorAll("[data-hit]").forEach(b=>b.onclick=()=>{
  selected=b.dataset.hit;screen="today";closeSearch();render();$("#screen").focus()});
 document.querySelectorAll("[data-hit-screen]").forEach(b=>b.onclick=()=>{
  screen=b.dataset.hitScreen;closeSearch();render();$("#screen").focus()})}
$("#searchBtn").onclick=openSearch;
$("#searchClose").onclick=closeSearch;
$("#searchInput").addEventListener("input",e=>searchRun(e.target.value));
$("#searchOverlay").addEventListener("click",e=>{if(e.target.id==="searchOverlay")closeSearch()});
$("#searchOverlay").addEventListener("keydown",e=>{
 const focusables=[...$("#searchOverlay").querySelectorAll("input,button")]
 .filter(el=>!el.disabled&&el.offsetParent!==null);
 if(e.key==="Tab"&&focusables.length){
  const first=focusables[0],last=focusables[focusables.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){
  const hits=[...document.querySelectorAll(".search-hit")];if(!hits.length)return;
  e.preventDefault();
  const idx=hits.indexOf(document.activeElement);
  const next=e.key==="ArrowDown"
   ?hits[Math.min(hits.length-1,idx+1)]:hits[Math.max(0,idx-1)];
  (next||hits[0]).focus()}});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch()}
 if(e.key==="Escape")closeSearch()});
/* Midnight rollover: real dates count down without a reload. */
let _todaySeen=todayISO();
const _rollover=()=>{const t=todayISO();if(t===_todaySeen)return;_todaySeen=t;
 render();toast("New day — foster deadlines counted down. Today is "+fmtDate(t)+".")};
setInterval(_rollover,30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)_rollover()});

/* Judge tour: 90-second guided loop, keyboard accessible. */
const TOUR=[["today","Start at the queue","Animals are ranked by Long-Wait Risk. The top animal is the subject: risk, need and the ask on one screen."],
["lab","Poke the model in the Lab","Scenario Lab recomputes risk live as you fix a profile. Direction is the lesson; the model is trained on official starter data."],
["donor","Money meets a concrete need","Donor Match pairs a budget with a named need and a recommended ask, not a generic donate button."],
["ledger","Every ringgit leaves proof","Pledges land in the Trust Ledger and stay awaiting receipt until evidence confirms them."],
["sprint","Execute the Rescue Sprint","One 30-day plan across every animal: profile, vet, foster, funding and share actions with owners, budget and ledger proof."],
["foster","Foster match, kit funded","Homes are scored on species, size, other pets and availability; the sponsor-funded kit follows the animal."],
["campaign","Story Studio sells the profile","Poster, check-ins and concrete needs turn a thin profile into a shareable campaign."],
["quest","Community opens the pool","Quests and Pet Passport premium flow into the same shelter pool, recorded in one ledger."],
["evidence","Evidence, honestly labelled","Official starter metrics, calibration, slices and operating cost sit up front. Nothing here claims field accuracy."]];
let tourStep=-1,tourReturn=null;
function tourShow(){const ov=$("#tourOverlay");if(tourStep<0){ov.hidden=true;return}
 const [scr,title,body]=TOUR[tourStep];screen=scr;render();
 $("#tourTitle").textContent=title;$("#tourBody").textContent=body;
 $("#tourCount").textContent="Step "+(tourStep+1)+" of "+TOUR.length+" · about 90 seconds";
 $("#tourBack").disabled=tourStep===0;
 $("#tourNext").textContent=tourStep===TOUR.length-1?"Finish":"Next";
 ov.hidden=false;$("#tourNext").focus()}
function tourStart(){tourReturn=document.activeElement;tourStep=0;tourShow()}
function tourEnd(){tourStep=-1;$("#tourOverlay").hidden=true;
 if(tourReturn&&document.body.contains(tourReturn))tourReturn.focus()}
$("#tourBtn").onclick=tourStart;
$("#tourNext").onclick=()=>{tourStep++;if(tourStep>=TOUR.length)tourEnd();else tourShow()};
$("#tourBack").onclick=()=>{if(tourStep>0){tourStep--;tourShow()}};
$("#tourClose").onclick=tourEnd;
$("#tourOverlay").addEventListener("keydown",e=>{
 if(e.key==="Escape")tourEnd();
 if(e.key==="ArrowRight")$("#tourNext").click();
 if(e.key==="ArrowLeft")$("#tourBack").click()});

/* Deep link: #/screen/animal-id opens that exact dispatch view. */
(function(){const m=location.hash.match(/^#\/([a-z]+)(?:\/([a-z0-9_-]+))?$/i);
 if(m){if(SCREENS[m[1]])screen=m[1];
  if(m[2]&&S.animals.some(a=>a.id===m[2]))selected=m[2]}})();
addEventListener("hashchange",()=>{const m=location.hash.match(/^#\/([a-z]+)(?:\/([a-z0-9_-]+))?$/i);
 if(!m)return;let changed=false;
 if(SCREENS[m[1]]&&screen!==m[1]){screen=m[1];changed=true}
 if(m[2]&&S.animals.some(a=>a.id===m[2])&&selected!==m[2]){selected=m[2];changed=true}
 if(changed)render()});
render();

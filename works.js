// EDIT SINI: maklumat setiap design. Yang kosong ('') tak akan dipaparkan.
const make=(files,titles,info)=>files.map((f,i)=>({img:`img/${f}.jpg`,title:titles[i],year:'',software:'',size:'',note:'',...info}));
const seq=(p,n)=>Array.from({length:n},(_,i)=>p+(i+1));
const ROOMS={
 poster:{name:'Poster Design',works:make(seq('poster',5),['Selamat Hari Raya Aidiladha','Cultural Booth','Majlis Watikah Pelantikan','Mother Language Day','Open Recruitment'],{category:'Poster'})},
 jersey:{name:'Jersey Design',works:make(seq('jersey',3),['Jersey UNESCO UTM Club 1','Jersey UNESCO UTM Club 2','Jersey & Poster'],{category:'Jersey'})},
 other:{name:'Others Design',works:make(seq('other',3),['Others 1','Others 2','Others 3'],{category:'Others'})},
 group:{name:'Group Photo',works:make(seq('group',5),['President','Public Relation','Multimedia','Science & Technology','Core Committee'],{category:'Group Photo'})},
 tenten:{name:'Tenten Marketing',works:make(seq('tenten',6),seq('Marketing Poster ',6),{category:'Marketing Poster',client:'Tenten'})}
};

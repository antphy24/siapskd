const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/student-QXx2Qq-T.js","assets/components-CPHIicWc.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/storage-CBioznDW.js","assets/constants-AZjBsbNL.js","assets/state-DyLMIlGO.js","assets/supabase-client-CWKYCGte.js","assets/preload-helper-BLdHbfdN.js","assets/main-DTGvUniL.js","assets/tiers-C3qdaMhv.js","assets/engine-BsiNsw03.js","assets/reportDialog-mr1midUC.js","assets/answerSheet-oqo7e8pO.js","assets/test-CSwdHJHG.js","assets/style-yvs0Zku4.css"])))=>i.map(i=>d[i]);
import{a as e,o as t,s as n}from"./components-CPHIicWc.js";import{t as r}from"./preload-helper-BLdHbfdN.js";import{a as i,i as a}from"./main-DTGvUniL.js";import{A as o,C as s,D as ee,E as te,M as ne,O as re,S as c,T as ie,_ as l,a as ae,b as oe,c as se,d as u,f as d,g as ce,h as le,j as f,k as ue,l as p,m as de,o as fe,p as m,r as pe,s as h,u as me,v as he,w as ge,x as g,y as _}from"./student-QXx2Qq-T.js";var v=`skd-admin-section`,_e=15e3,ve=[5,10,15,30],y={plus:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,key:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/></svg>`,users:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>`,file:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>`,back:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,close:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,expand:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,download:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>`,refresh:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg>`,search:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,lock:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,gear:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>`,upload:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0-4 4m4-4 4 4M5 20h14"/></svg>`,edit:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>`},b={root:null,sections:[],codes:[],showArchived:!1,selectedId:null,tab:`tests`,view:`list`,tests:[],stats:{},members:[],memberQuery:``,gradesTestId:null,grades:[],updatedAt:null,filter:{q:``,status:`all`,sort:`name`},detail:null,importDraft:null,promptResolve:null,timers:{tick:null,refresh:null},bound:!1};async function ye(){n(`sections-admin-screen`),b.root=document.getElementById(`sections-admin-root`),b.bound||be(),b.view=`list`,b.detail=null,b.root.innerHTML=`
    <header class="ta-top">
      <div>
        <p class="page-kicker">Mode guru</p>
        <h1>Kelola kelas</h1>
      </div>
      <div class="ta-top-actions">
        <button class="secondary-btn sm" type="button" data-ta="student-view">Tampilan siswa</button>
        <button class="text-btn" type="button" data-action="show-menu">Kembali ke menu</button>
      </div>
    </header>
    <div class="ta-layout">
      <aside class="ta-sidebar" aria-label="Daftar kelas"></aside>
      <section class="ta-main"><p class="empty-state">Memuat kelas...</p></section>
    </div>
    <div class="ta-layer" hidden></div>`,await E(),xe()}function be(){b.bound=!0,b.root.addEventListener(`click`,je),b.root.addEventListener(`change`,Ne),b.root.addEventListener(`input`,Pe),b.root.addEventListener(`submit`,Me),b.root.addEventListener(`dragover`,e=>{let t=e.target.closest(`.ta-drop`);t&&(e.preventDefault(),t.classList.add(`is-over`))}),b.root.addEventListener(`dragleave`,e=>e.target.closest(`.ta-drop`)?.classList.remove(`is-over`)),b.root.addEventListener(`drop`,Fe),document.addEventListener(`keydown`,e=>{if(x()&&(e.key===`Escape`&&(J(),q()),e.key===`Enter`)){let t=e.target.closest?.(`tr[data-ta="open-detail"]`);t&&b.root.contains(t)&&G(t.dataset.user)}})}function x(){return b.root?.isConnected&&!document.getElementById(`sections-admin-screen`)?.classList.contains(`hidden`)}function xe(){clearInterval(b.timers.tick),clearInterval(b.timers.refresh),b.timers.tick=setInterval(R,1e3),b.timers.refresh=setInterval(()=>{document.visibilityState===`visible`&&x()&&b.selectedId&&(b.view===`grades`?j({quiet:!0}):b.tab===`tests`&&O())},_e)}var S=e=>b.root.querySelector(e),C=()=>b.sections.find(e=>e.id===b.selectedId),w=e=>e?.[0]?.count??0;async function T(t){i();try{return await t()}catch(t){a(),e(t.message||`Terjadi kesalahan.`);return}finally{a()}}async function E(e=null){try{[b.sections,b.codes]=await Promise.all([c(),_()])}catch(e){S(`.ta-main`).innerHTML=`<p class="empty-state">Gagal memuat kelas: ${h(e.message)}</p>`;return}let t=b.sections.filter(e=>b.showArchived||!e.is_archived),n=e||b.selectedId||localStorage.getItem(v);b.selectedId=t.some(e=>e.id===n)?n:t[0]?.id||null,N(),await D()}async function D(){if(b.view=`list`,b.detail=null,!b.selectedId)P();else{localStorage.setItem(v,b.selectedId),S(`.ta-main`).innerHTML=`<p class="empty-state">Memuat...</p>`;try{[b.tests,b.members]=await Promise.all([s(b.selectedId),g(b.selectedId)])}catch(e){S(`.ta-main`).innerHTML=`<p class="empty-state">Gagal memuat: ${h(e.message)}</p>`;return}b.stats={},F(),O()}}async function O(){let e=b.tests.map(e=>e.id);(await Promise.all(e.map(e=>l(e).catch(()=>null)))).forEach((t,n)=>{t&&(b.stats[e[n]]=d(t))}),b.view===`list`&&b.tab===`tests`&&z()}async function k(){try{b.codes=await _()}catch{return}N(),L()}async function A(){try{b.sections=await c(),N()}catch{}}async function j({quiet:e=!1}={}){if(b.gradesTestId){e||(S(`.ta-main`).innerHTML=`<p class="empty-state">Memuat nilai...</p>`);try{b.grades=await l(b.gradesTestId),b.updatedAt=new Date}catch(t){e||(S(`.ta-main`).innerHTML=`<p class="empty-state">Gagal memuat nilai: ${h(t.message)}</p>`);return}if(e&&S(`.ta-grades`)){if(U(),b.detail){let e=b.grades.find(e=>e.user_id===b.detail.row.user_id);e&&(e.status!==b.detail.row.status||e.locked!==b.detail.row.locked||e.leave_count!==b.detail.row.leave_count)&&G(e.user_id,{quiet:!0})}}else we()}}function M(e){return b.codes.filter(t=>t.section_id===e&&Date.parse(t.expires_at)>Date.now())}function N(){let e=b.sections.filter(e=>b.showArchived||!e.is_archived),t=b.sections.filter(e=>e.is_archived).length;S(`.ta-sidebar`).innerHTML=`
    <div class="ta-side-head">
      <h2>Kelas</h2>
      <button class="ta-btn-icon" type="button" data-ta="new-class" aria-label="Buat kelas baru" title="Buat kelas baru">${y.plus}</button>
    </div>
    ${e.length?`<label class="ta-class-select">
      <span class="sr-only">Pilih kelas</span>
      <select data-ta-select="class">
        ${e.map(e=>`<option value="${e.id}" ${e.id===b.selectedId?`selected`:``}>${h(e.name)} (${w(e.section_members)} siswa)</option>`).join(``)}
      </select>
    </label>`:``}
    <ul class="ta-class-list">
      ${e.map(e=>`
        <li>
          <button type="button" class="ta-class ${e.id===b.selectedId?`is-active`:``} ${e.is_archived?`is-archived`:``}"
            data-ta="select-class" data-id="${e.id}" ${e.id===b.selectedId?`aria-current="true"`:``}>
            <span class="ta-class-name">${h(e.name)}</span>
            <span class="ta-class-meta">${w(e.section_members)} siswa · ${w(e.section_tests)} tes</span>
            ${M(e.id).length?`<span class="ta-live" title="Ada kode gabung aktif">Kode aktif</span>`:``}
            ${e.is_archived?`<span class="ta-class-tag">Arsip</span>`:``}
          </button>
        </li>`).join(``)||`<li class="ta-side-empty">Belum ada kelas.</li>`}
    </ul>
    ${t?`<label class="ta-side-toggle"><input type="checkbox" data-ta-check="archived" ${b.showArchived?`checked`:``}> Tampilkan arsip (${t})</label>`:``}`}function P(){H(!1),S(`.ta-main`).innerHTML=`
    <div class="ta-empty">
      <div class="ta-empty-icon">${y.users}</div>
      <h2>Buat kelas pertama</h2>
      <p>Satu kelas untuk satu rombel, misalnya XII Paket A. Siswa bergabung dengan kode yang kamu tampilkan di kelas.</p>
      <button class="primary-btn" type="button" data-ta="new-class">${y.plus}<span>Buat kelas</span></button>
    </div>`}function F(){H(!1);let e=C();e?(S(`.ta-main`).innerHTML=`
    <header class="ta-class-head">
      <div>
        <h2>${h(e.name)} ${e.is_archived?`<span class="ta-class-tag">Arsip</span>`:``}</h2>
        <p class="ta-muted">${b.members.length} siswa · ${b.tests.length} tes · dibuat ${new Date(e.created_at).toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}</p>
      </div>
      <div class="ta-class-actions">
        <button class="ta-btn-ghost" type="button" data-ta="rename-class">${y.edit}<span>Ubah nama</span></button>
        <button class="ta-btn-ghost ${e.is_archived?``:`is-danger`}" type="button" data-ta="archive-class">${e.is_archived?`Aktifkan lagi`:`Arsipkan`}</button>
      </div>
    </header>
    <div class="ta-code-card"></div>
    <nav class="ta-tabs" role="tablist" aria-label="Isi kelas">
      <button role="tab" type="button" data-ta="tab" data-tab="tests" aria-selected="${b.tab===`tests`}">${y.file}<span>Tes</span><b class="num">${b.tests.length}</b></button>
      <button role="tab" type="button" data-ta="tab" data-tab="students" aria-selected="${b.tab===`students`}">${y.users}<span>Siswa</span><b class="num">${b.members.length}</b></button>
    </nav>
    <div class="ta-tabpanel" role="tabpanel"></div>`,L(),z()):P()}function I(){return`
    <form class="ta-code-form" data-ta-form="code">
      <div class="ta-code-form-row">
        <span class="ta-label">Berlaku</span>
        <div class="ta-seg" role="radiogroup" aria-label="Durasi kode">
          ${ve.map(e=>`<label><input type="radio" name="ta-minutes" value="${e}" ${e===10?`checked`:``}><span>${e} menit</span></label>`).join(``)}
        </div>
      </div>
      <div class="ta-code-form-row">
        <label class="ta-label" for="ta-max">Maks. siswa</label>
        <input id="ta-max" class="auth-input ta-input-num" type="number" min="1" inputmode="numeric" placeholder="bebas">
        <button class="primary-btn sm" type="submit">${y.key}<span>Buat kode</span></button>
      </div>
    </form>`}function L(){let e=S(`.ta-code-card`);if(!e)return;let t=C(),n=M(b.selectedId);t?.is_archived?(e.className=`ta-code-card is-muted`,e.innerHTML=`<p class="ta-muted">Kelas diarsipkan: siswa tidak melihatnya dan tidak bisa bergabung.</p>`):(e.className=`ta-code-card ${n.length?`is-live`:``}`,n.length?(e.innerHTML=`
    ${n.map(e=>`
      <div class="ta-code-live" data-expires="${e.expires_at}">
        <div class="ta-code-main">
          <p class="ta-label">Kode aktif</p>
          <p class="ta-code num">${h(e.code)}</p>
        </div>
        <div class="ta-code-stats">
          <p><span class="ta-label">Sisa waktu</span><b class="num ta-countdown"></b></p>
          <p><span class="ta-label">Sudah bergabung</span><b class="num">${e.use_count}${e.max_uses?` / ${e.max_uses}`:``}</b></p>
        </div>
        <div class="ta-code-actions">
          <button class="primary-btn sm" type="button" data-ta="show-code" data-code="${h(e.code)}" data-expires="${e.expires_at}">${y.expand}<span>Tampilkan besar</span></button>
          <button class="ta-btn-ghost" type="button" data-ta="refresh-codes" title="Perbarui jumlah siswa">${y.refresh}<span>Perbarui</span></button>
          <button class="ta-btn-ghost is-danger" type="button" data-ta="revoke-code" data-id="${e.id}">Cabut</button>
        </div>
      </div>`).join(``)}
    <details class="ta-code-more"><summary>Buat kode lain</summary>${I()}</details>`,R()):e.innerHTML=`
      <div class="ta-code-intro">
        <div class="ta-code-icon">${y.key}</div>
        <div>
          <h3>Kode gabung</h3>
          <p class="ta-muted">Buat kode, tampilkan di proyektor, dan siswa memasukkannya sekali di menu Kelas.</p>
        </div>
      </div>
      ${I()}`)}function R(){if(!b.root)return;let e=!1;b.root.querySelectorAll(`.ta-code-live`).forEach(t=>{let n=Date.parse(t.dataset.expires)-Date.now();n<=0&&(e=!0);let r=t.querySelector(`.ta-countdown`);r&&(r.textContent=p(n),r.classList.toggle(`is-low`,n<6e4))});let t=document.getElementById(`ta-code-overlay`);if(t){let e=Date.parse(t.dataset.expires)-Date.now();t.querySelector(`.ta-overlay-countdown`).textContent=e>0?`Berlaku ${p(e)} lagi`:`Kode sudah kedaluwarsa`,t.classList.toggle(`is-expired`,e<=0)}e&&(b.codes=b.codes.filter(e=>Date.parse(e.expires_at)>Date.now()),L(),N())}function z(){let e=S(`.ta-tabpanel`);e&&(b.root.querySelectorAll(`[data-ta="tab"]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.tab===b.tab))),e.innerHTML=b.tab===`tests`?Se():Ce())}function Se(){return`
    <div class="ta-tests">
      ${b.tests.map(e=>{let t=b.stats[e.id],n=t?.members??b.members.length,r=n&&t?t.submitted/n*100:0;return`
      <article class="ta-test ${e.is_open?`is-open`:``}">
        <header class="ta-test-head">
          <div>
            <h3>${h(e.title)}</h3>
            <p class="ta-muted">${w(e.section_test_questions)} soal · ${Math.round(e.duration_seconds/60)} menit · ${e.max_violations?`kunci setelah ${e.max_violations} pelanggaran`:`tanpa kunci`}</p>
          </div>
          ${B(e)}
        </header>
        <div class="ta-test-stats">
          <div class="ta-stat-progress">
            <p><b class="num">${t?t.submitted:`–`}</b><span class="num"> / ${n}</span> <span>mengumpulkan</span></p>
            <span class="ta-bar" aria-hidden="true"><span style="width:${r}%"></span></span>
          </div>
          <p class="ta-mini"><span>Rata-rata</span><b class="num">${t?.avgScore==null?`–`:`${t.avgScore.toFixed(1)}<small>/${Math.round(t.avgTotal)}</small>`}</b></p>
          <p class="ta-mini"><span>Mengerjakan</span><b class="num">${t?t.inProgress-t.locked:`–`}</b></p>
          <p class="ta-mini ${t?.locked?`is-alert`:``}"><span>Terkunci</span><b class="num">${t?t.locked:`–`}</b></p>
        </div>
        <footer class="ta-test-foot">
          <button class="primary-btn sm" type="button" data-ta="open-grades" data-id="${e.id}">Lihat nilai</button>
          <button class="ta-btn-ghost" type="button" data-ta="test-settings" data-id="${e.id}">${y.gear}<span>Pengaturan</span></button>
        </footer>
      </article>`}).join(``)||`<div class="ta-empty is-small"><p>Belum ada tes di kelas ini.</p></div>`}
      <button class="ta-add-test" type="button" data-ta="import-test">${y.upload}<span>Tambah tes dari file JSON</span></button>
    </div>`}function B(e){return`
    <label class="ta-switch">
      <input type="checkbox" role="switch" data-ta-toggle="is_open" data-id="${e.id}" ${e.is_open?`checked`:``}>
      <span class="ta-switch-track" aria-hidden="true"></span>
      <span class="ta-switch-label">${e.is_open?`Dibuka`:`Ditutup`}</span>
    </label>`}function Ce(){let e=b.memberQuery.trim().toLowerCase(),t=b.members.filter(t=>!e||t.display_name.toLowerCase().includes(e));return b.members.length?`
    <div class="ta-toolbar">
      <label class="ta-search">${y.search}<input type="search" data-ta-input="members" placeholder="Cari siswa" aria-label="Cari siswa" value="${h(b.memberQuery)}"></label>
    </div>
    <ul class="ta-members">${t.map(e=>`
      <li>
        <span class="ta-avatar" aria-hidden="true">${h(e.display_name.charAt(0).toUpperCase())}</span>
        <span class="ta-member-name">${h(e.display_name)}<small>Bergabung ${new Date(e.joined_at).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`})}</small></span>
        <span class="ta-member-actions">
          <button class="ta-btn-ghost" type="button" data-ta="rename-member" data-user="${e.user_id}" data-name="${h(e.display_name)}">Ubah nama</button>
          <button class="ta-btn-ghost is-danger" type="button" data-ta="remove-member" data-user="${e.user_id}" data-name="${h(e.display_name)}">Keluarkan</button>
        </span>
      </li>`).join(``)||`<li class="ta-muted ta-members-empty">Tidak ada yang cocok.</li>`}</ul>`:`<div class="ta-empty is-small"><p>Belum ada siswa. Buat kode gabung di atas dan tampilkan di kelas.</p></div>`}function V(){return b.tests.find(e=>e.id===b.gradesTestId)}function H(e){b.root.querySelector(`.ta-layout`)?.classList.toggle(`is-focus`,e)}function we(){H(!0);let e=V();S(`.ta-main`).innerHTML=`
    <div class="ta-grades">
      <button class="ta-btn-ghost ta-back" type="button" data-ta="back-to-tests">${y.back}<span>${h(C()?.name||`Kelas`)}</span></button>
      <header class="ta-grades-head">
        <div class="ta-grades-title">
          <h2>${h(e?.title||`Nilai`)}</h2>
          <p class="ta-muted"><span class="ta-pulse" aria-hidden="true"></span>Langsung · <span class="ta-updated"></span></p>
        </div>
        <div class="ta-grades-actions">
          ${e?B(e):``}
          <button class="ta-btn-ghost" type="button" data-ta="refresh-grades">${y.refresh}<span>Muat ulang</span></button>
          <button class="secondary-btn sm" type="button" data-ta="csv">${y.download}<span>Unduh CSV</span></button>
        </div>
      </header>
      <div class="ta-grades-body"></div>
    </div>`,U()}function U(){let e=S(`.ta-grades-body`);if(!e)return;let t=d(b.grades),n=S(`.ta-updated`);n&&b.updatedAt&&(n.textContent=`diperbarui ${b.updatedAt.toLocaleTimeString(`id-ID`,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`})}`);let r=(e,t,n=``,r=``)=>`
    <div class="ta-tile ${r}">
      <p class="ta-tile-label">${e}</p>
      <p class="ta-tile-value num">${t}</p>
      ${n?`<p class="ta-tile-sub">${n}</p>`:``}
    </div>`,i=t.categories.length?`
    <section class="ta-card ta-cats" aria-labelledby="ta-cats-title">
      <div class="ta-card-head">
        <h3 id="ta-cats-title">Rata-rata benar per kategori</h3>
        <p class="ta-muted">Dari ${t.submitted} siswa yang sudah mengumpulkan.${t.weakest?` Paling lemah: <b>${h(t.weakest)}</b>.`:``}</p>
      </div>
      <ul class="ta-cat-list">${t.categories.map(e=>`
        <li class="${e.name===t.weakest?`is-weakest`:``}" title="${h(e.name)}: ${e.correct} benar dari ${e.total} jawaban">
          <span class="ta-cat-name">${h(e.name)}</span>
          <span class="ta-cat-bar" aria-hidden="true"><span style="width:${e.pct}%"></span></span>
          <span class="ta-cat-pct num">${Math.round(e.pct)}%</span>
        </li>`).join(``)}</ul>
    </section>`:``,a=se(b.grades,b.filter),o=t.categories.map(e=>e.name),s=[[`all`,`Semua`,t.members],[`submitted`,`Selesai`,t.submitted],[`in_progress`,`Mengerjakan`,t.inProgress-t.locked],[`locked`,`Terkunci`,t.locked],[`not_started`,`Belum mulai`,t.notStarted]];e.innerHTML=`
    <div class="ta-tiles">
      ${r(`Mengumpulkan`,`${t.submitted}<span>/${t.members}</span>`,t.members?`${Math.round(t.submitted/t.members*100)}% siswa`:``)}
      ${r(`Rata-rata skor`,t.avgScore==null?`–`:`${t.avgScore.toFixed(1)}<span>/${Math.round(t.avgTotal)}</span>`,t.avgPct==null?`belum ada yang selesai`:`${Math.round(t.avgPct)}% jawaban benar`)}
      ${r(`Sedang mengerjakan`,t.inProgress-t.locked)}
      ${r(`Terkunci`,t.locked,t.locked?`perlu dibuka guru`:`tidak ada`,t.locked?`is-alert`:``)}
    </div>
    ${i}
    <section class="ta-card ta-table-card">
      <div class="ta-toolbar">
        <label class="ta-search">${y.search}<input type="search" data-ta-input="grades" placeholder="Cari nama atau email" aria-label="Cari siswa" value="${h(b.filter.q)}"></label>
        <label class="ta-sort"><span class="sr-only">Urutkan</span>
          <select data-ta-select="sort">
            ${[[`name`,`Urut nama`],[`score_desc`,`Skor tertinggi`],[`score_asc`,`Skor terendah`],[`violations`,`Pelanggaran terbanyak`]].map(([e,t])=>`<option value="${e}" ${b.filter.sort===e?`selected`:``}>${t}</option>`).join(``)}
          </select>
        </label>
      </div>
      <div class="ta-chips" role="group" aria-label="Saring status">
        ${s.map(([e,t,n])=>`<button type="button" class="ta-chip ${b.filter.status===e?`is-on`:``} ${e===`locked`&&n?`is-alert`:``}" data-ta="filter" data-status="${e}" aria-pressed="${b.filter.status===e}">${t}<b class="num">${n}</b></button>`).join(``)}
      </div>
      <div class="ta-table-wrap">
        <table class="ta-table">
          <thead><tr>
            <th scope="col">Siswa</th>
            <th scope="col">Status</th>
            <th scope="col" class="is-num">Skor</th>
            ${o.map(e=>`<th scope="col" class="is-num" title="${h(e)}">${h(e.split(/[.\s]/)[0]||e)}</th>`).join(``)}
            <th scope="col" class="is-num" title="Pindah tab/aplikasi, jendela lain, layar terbagi">Pelanggaran</th>
            <th scope="col"><span class="sr-only">Aksi</span></th>
          </tr></thead>
          <tbody>${a.map(e=>Te(e,o)).join(``)||`<tr><td colspan="${5+o.length}" class="ta-table-empty">${b.grades.length?`Tidak ada siswa yang cocok.`:`Belum ada siswa di kelas ini.`}</td></tr>`}</tbody>
        </table>
      </div>
      ${o.length?`<p class="ta-muted ta-legend">Kategori: ${o.map(h).join(` · `)}. Klik baris untuk detail siswa.</p>`:``}
    </section>`}function W(e){return e.status===`in_progress`&&e.locked?`<span class="ta-pill is-alert">${y.lock}Terkunci</span>`:`<span class="ta-pill ${{submitted:`is-done`,in_progress:`is-active`}[e.status]||``}">${ae[e.status]||e.status}</span>${e.is_late?` <span class="ta-pill is-warn">Terlambat</span>`:``}`}function Te(e,t){let n=e.status===`submitted`,r=n&&e.total?e.score/e.total*100:0,i=e.status===`in_progress`&&e.locked;return`
    <tr class="${i?`is-locked`:``}" data-ta="open-detail" data-user="${e.user_id}" tabindex="0">
      <th scope="row"><span class="ta-student">${h(e.name)}<small>${h(e.email||``)}</small></span></th>
      <td>${W(e)}</td>
      <td class="is-num">${n?`<span class="ta-score"><span><b class="num">${e.score}</b><span class="num ta-muted">/${e.total}</span></span><span class="ta-score-bar" aria-hidden="true"><span style="width:${r}%"></span></span></span>`:`<span class="ta-muted">–</span>`}</td>
      ${t.map(t=>{let n=e.category_scores?.[t];return`<td class="is-num num">${n?`${n.correct}/${n.total}`:`<span class="ta-muted">–</span>`}</td>`}).join(``)}
      <td class="is-num num ${e.leave_count?`ta-warn`:``}">${e.attempt_id?e.leave_count:`<span class="ta-muted">–</span>`}</td>
      <td class="ta-row-action">
        ${i?`<button class="primary-btn sm" type="button" data-ta="unlock" data-attempt="${e.attempt_id}" data-name="${h(e.name)}">Buka kunci</button>`:`<span class="ta-row-more" aria-hidden="true">›</span>`}
      </td>
    </tr>`}async function G(e,{quiet:t=!1}={}){let n=b.grades.find(t=>t.user_id===e);if(!n)return;b.detail={row:n,events:null,result:null},t||K(`detail`);let[r,i]=await Promise.all([n.attempt_id?oe(n.attempt_id).catch(()=>[]):[],n.status===`submitted`?ne(n.attempt_id).catch(()=>null):null]);b.detail&&b.detail.row.user_id===e&&(b.detail.events=r,b.detail.result=i,K(`detail`,{keepFocus:t}))}function Ee(){let{row:e,events:t,result:n}=b.detail,r=e.status===`submitted`,i=e.status===`in_progress`&&e.locked,a=Object.entries(e.category_scores||{}).sort(([e],[t])=>e.localeCompare(t,`id`,{numeric:!0})),o=e=>new Date(e).toLocaleTimeString(`id-ID`,{hour:`2-digit`,minute:`2-digit`});return`
    <aside class="ta-panel" role="dialog" aria-modal="true" aria-labelledby="ta-detail-title">
      <header class="ta-panel-head">
        <div>
          <h2 id="ta-detail-title">${h(e.name)}</h2>
          <p class="ta-muted">${h(e.email||``)}</p>
        </div>
        <button class="ta-btn-icon" type="button" data-ta="close-layer" aria-label="Tutup">${y.close}</button>
      </header>
      <div class="ta-panel-body">
        <div class="ta-detail-status">${W(e)}
          ${e.started_at?`<span class="ta-muted">Mulai ${o(e.started_at)}${e.submitted_at?` · kumpul ${o(e.submitted_at)}`:``}</span>`:``}
        </div>
        ${r?`
          <div class="ta-detail-score"><b class="num">${e.score}</b><span class="num">/${e.total}</span><small>${Math.round(e.score/(e.total||1)*100)}% benar</small></div>
          ${a.length?`<ul class="ta-cat-list is-compact">${a.map(([e,t])=>`
            <li><span class="ta-cat-name">${h(e)}</span>
              <span class="ta-cat-bar" aria-hidden="true"><span style="width:${t.total?t.correct/t.total*100:0}%"></span></span>
              <span class="ta-cat-pct num">${t.correct}/${t.total}</span></li>`).join(``)}</ul>`:``}`:``}

        ${i||e.attempt_id?`<div class="ta-detail-actions">
          ${i?`<button class="primary-btn" type="button" data-ta="unlock" data-attempt="${e.attempt_id}" data-name="${h(e.name)}">${y.lock}<span>Buka kunci</span></button>`:``}
          ${e.attempt_id?`<button class="ta-btn-ghost is-danger" type="button" data-ta="reset-attempt" data-attempt="${e.attempt_id}" data-name="${h(e.name)}">Ulang dari awal</button>`:``}
        </div>`:``}

        <section class="ta-detail-section">
          <h3>Pelanggaran <span class="ta-count num">${e.attempt_id?e.leave_count:0}</span></h3>
          ${t===null?`<p class="ta-muted">Memuat...</p>`:t.length?`<ol class="ta-timeline">${t.map(e=>`
              <li class="${e.counted?`is-counted`:``}">
                <time class="num">${new Date(e.created_at).toLocaleTimeString(`id-ID`,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`})}</time>
                <span>${h(fe[e.kind]||e.kind)}</span>
                ${e.counted?`<span class="ta-pill is-warn">dihitung</span>`:``}
              </li>`).join(``)}</ol>`:`<p class="ta-muted">${e.attempt_id?`Tidak ada kejadian.`:`Belum mulai mengerjakan.`}</p>`}
        </section>

        ${n?.review?`
          <details class="ta-detail-section ta-answers">
            <summary>Lihat jawaban (${n.review.filter(e=>e.is_correct).length} benar dari ${n.review.length})</summary>
            ${pe(n.review)}
          </details>`:``}
      </div>
    </aside>`}function K(e,t={}){let n=S(`.ta-layer`),r={detail:()=>Ee(),import:()=>ke(),settings:()=>Oe(t.testId),prompt:()=>De(t)}[e](),i=n.querySelector(`.ta-panel-body`)?.scrollTop||0;if(n.innerHTML=`<div class="ta-scrim" data-ta="close-layer"></div>${r}`,n.dataset.kind=e,n.hidden=!1,document.documentElement.classList.add(`ta-layer-open`),t.keepFocus){let e=n.querySelector(`.ta-panel-body`);e&&(e.scrollTop=i)}else n.querySelector(`input[type=text], input[type=number], .ta-panel-head button, .ta-drop input`)?.focus()}function q(){let e=S(`.ta-layer`);e&&!e.hidden&&(e.hidden=!0,e.innerHTML=``,b.detail=null,b.importDraft=null,document.documentElement.classList.remove(`ta-layer-open`)),document.getElementById(`ta-code-overlay`)?.remove()}function J(){let e=b.promptResolve;b.promptResolve=null,e?.(null)}function De({title:e,label:t,value:n=``,submitLabel:r=`Simpan`,hint:i=``}){return`
    <form class="ta-dialog" role="dialog" aria-modal="true" aria-labelledby="ta-prompt-title" data-ta-form="prompt">
      <h2 id="ta-prompt-title">${e}</h2>
      <label class="ta-field"><span class="ta-label">${t}</span>
        <input class="auth-input" name="value" type="text" maxlength="80" required value="${h(n)}">
      </label>
      ${i?`<p class="ta-muted ta-small">${i}</p>`:``}
      <div class="ta-dialog-actions">
        <span class="ta-spacer"></span>
        <button class="secondary-btn" type="button" data-ta="close-layer">Batal</button>
        <button class="primary-btn" type="submit">${r}</button>
      </div>
    </form>`}function Y(e){return J(),new Promise(t=>{b.promptResolve=t,K(`prompt`,e)})}function Oe(e){let t=b.tests.find(t=>t.id===e);return t?`
    <form class="ta-dialog" role="dialog" aria-modal="true" aria-labelledby="ta-settings-title" data-ta-form="settings" data-id="${t.id}">
      <h2 id="ta-settings-title">Pengaturan tes</h2>
      <label class="ta-field"><span class="ta-label">Judul</span>
        <input class="auth-input" name="title" type="text" maxlength="120" required value="${h(t.title)}"></label>
      <div class="ta-field-row">
        <label class="ta-field"><span class="ta-label">Durasi (menit)</span>
          <input class="auth-input" name="minutes" type="number" min="1" max="240" required value="${Math.round(t.duration_seconds/60)}"></label>
        <label class="ta-field"><span class="ta-label">Batas pelanggaran</span>
          <input class="auth-input" name="max_violations" type="number" min="0" max="50" required value="${t.max_violations??3}"></label>
      </div>
      <p class="ta-muted ta-small">Durasi baru berlaku untuk siswa yang belum mulai. Isi 0 pelanggaran agar tes tidak pernah dikunci.</p>
      <fieldset class="ta-checks">
        <legend class="ta-label">Setelah mengumpulkan, siswa melihat</legend>
        <label><input type="checkbox" name="show_score" ${t.show_score?`checked`:``}><span>Skor dan nilai per kategori</span></label>
        <label><input type="checkbox" name="show_review" ${t.show_review?`checked`:``}><span>Pembahasan dan kunci jawaban</span></label>
      </fieldset>
      <div class="ta-dialog-actions">
        <button class="ta-btn-ghost is-danger" type="button" data-ta="delete-test" data-id="${t.id}">Hapus tes</button>
        <span class="ta-spacer"></span>
        <button class="secondary-btn" type="button" data-ta="close-layer">Batal</button>
        <button class="primary-btn" type="submit">Simpan</button>
      </div>
    </form>`:``}function ke(){let e=b.importDraft,t=``;if(e?.ok){let n=e.test,r={};n.questions.forEach(e=>{let t=e.category||`Tanpa kategori`;r[t]=(r[t]||0)+1});let i=n.max_violations??3;t=`
      <div class="ta-preview">
        <p class="ta-label">Siap diimpor</p>
        <h3>${h(n.title)}</h3>
        <p class="ta-muted">${n.questions.length} soal · ${n.duration_minutes??30} menit · ${i?`kunci setelah ${i} pelanggaran`:`tanpa kunci`}</p>
        <ul class="ta-preview-cats">${Object.entries(r).map(([e,t])=>`<li>${h(e)}<b class="num">${t}</b></li>`).join(``)}</ul>
      </div>`}let n=e&&!e.ok?`
    <div class="ta-errors" role="alert">
      <p><b>File belum bisa diimpor:</b></p>
      <ul>${e.errors.slice(0,12).map(e=>`<li>${h(e)}</li>`).join(``)}${e.errors.length>12?`<li>...dan ${e.errors.length-12} lainnya</li>`:``}</ul>
    </div>`:``;return`
    <div class="ta-dialog is-wide" role="dialog" aria-modal="true" aria-labelledby="ta-import-title">
      <h2 id="ta-import-title">Tambah tes</h2>
      <label class="ta-drop ${e?.ok?`is-done`:``} ${e&&!e.ok?`is-error`:``}">
        <input type="file" accept=".json,application/json" data-ta-file>
        ${y.upload}
        <span><b>${e?.fileName?h(e.fileName):`Pilih file JSON`}</b>${e?.fileName?``:` atau seret ke sini`}</span>
        <small>${e?.fileName?`Klik untuk memilih file lain`:`Contoh: content/pu-diagnostic-utbk.json`}</small>
      </label>
      <details class="ta-paste"><summary>Atau tempel isi JSON</summary>
        <textarea class="auth-input" rows="6" data-ta-paste placeholder='{ "title": "...", "questions": [ ... ] }'></textarea>
        <button class="secondary-btn sm" type="button" data-ta="check-paste">Periksa</button>
      </details>
      ${n}
      ${t}
      <p class="ta-muted ta-small">Tes baru tersimpan dalam keadaan <b>ditutup</b>. Buka saat siswa siap mengerjakan.</p>
      <div class="ta-dialog-actions">
        <span class="ta-spacer"></span>
        <button class="secondary-btn" type="button" data-ta="close-layer">Batal</button>
        <button class="primary-btn" type="button" data-ta="do-import" ${e?.ok?``:`disabled`}>Impor tes</button>
      </div>
    </div>`}async function X(e){if(!e)return;let t=await e.text();b.importDraft={...m(t),fileName:e.name},K(`import`)}function Z(e,t){document.getElementById(`ta-code-overlay`)?.remove();let n=document.createElement(`div`);n.id=`ta-code-overlay`,n.className=`ta-code-overlay`,n.dataset.expires=t,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,`Kode gabung kelas`),n.innerHTML=`
    <div class="ta-overlay-inner">
      <p class="ta-overlay-class">${h(C()?.name||``)}</p>
      <p class="ta-overlay-steps">Buka <b>siapskd.com</b> → <b>Kelas</b> → masukkan kode dan nama lengkap</p>
      <p class="ta-overlay-code num">${h(e)}</p>
      <p class="ta-overlay-countdown num"></p>
      <button class="secondary-btn" type="button">Tutup</button>
    </div>`,n.querySelector(`button`).addEventListener(`click`,()=>{document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),n.remove(),k()}),document.body.appendChild(n),n.requestFullscreen?.().catch(()=>{}),R()}function Ae(){let e=V(),t=new Blob([`﻿${me(b.grades)}`],{type:`text/csv;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`${`${C()?.name||`kelas`} - ${e?.title||`nilai`}`.replace(/[\\/:*?"<>|]/g,``)}.csv`,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}async function Q(e){e&&e!==b.selectedId&&(b.selectedId=e,b.memberQuery=``,N(),await D())}async function je(e){let n=e.target.closest(`[data-ta]`);if(!n)return;let i=n.dataset.ta;if(!(n.tagName===`TR`&&e.target.closest(`button`)))switch(i){case`student-view`:{let{showSections:e}=await r(async()=>{let{showSections:e}=await import(`./student-QXx2Qq-T.js`);return{showSections:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]));e({asStudent:!0});break}case`select-class`:Q(n.dataset.id);break;case`new-class`:{let e=await Y({title:`Kelas baru`,label:`Nama kelas`,submitLabel:`Buat kelas`,hint:`Misalnya XII Paket A atau Les sore UTBK.`});if(!e)return;let t=await T(()=>le(e));t&&await E(t.id);break}case`rename-class`:{let e=await Y({title:`Ubah nama kelas`,label:`Nama kelas`,value:C()?.name});if(!e||e===C()?.name||await T(()=>o(b.selectedId,{name:e}))===void 0)return;await E(b.selectedId);break}case`archive-class`:{let e=C(),n=!e.is_archived,r=async()=>{await T(()=>re(e.id,n))!==void 0&&(n&&(b.showArchived=!1),await E(n?null:e.id))};n?t(`Arsipkan ${e.name}? Kelas hilang dari daftar siswa dan kodenya tidak bisa dipakai. Nilai tetap tersimpan.`,r):r();break}case`tab`:b.tab=n.dataset.tab,z();break;case`show-code`:Z(n.dataset.code,n.dataset.expires);break;case`refresh-codes`:k();break;case`revoke-code`:t(`Cabut kode ini? Siswa yang belum bergabung tidak bisa memakainya lagi.`,async()=>{await T(()=>ee(n.dataset.id))!==void 0&&(b.codes=b.codes.filter(e=>e.id!==n.dataset.id),L(),N())});break;case`open-grades`:b.gradesTestId=n.dataset.id,b.view=`grades`,b.filter={q:``,status:`all`,sort:`name`},await j(),window.scrollTo({top:0});break;case`back-to-tests`:b.view=`list`,b.gradesTestId=null,F(),O();break;case`refresh-grades`:j({quiet:!0});break;case`csv`:Ae();break;case`filter`:b.filter.status=n.dataset.status,U();break;case`open-detail`:G(n.dataset.user);break;case`close-layer`:J(),q();break;case`unlock`:t(`Buka kunci tes ${n.dataset.name}? Ia melanjutkan dengan sisa waktunya. Pelanggaran berikutnya mengunci lagi.`,async()=>{await T(()=>ue(n.dataset.attempt))!==void 0&&(await j({quiet:!0}),b.detail&&G(b.detail.row.user_id,{quiet:!0}))});break;case`reset-attempt`:t(`Hapus pengerjaan ${n.dataset.name}? Jawaban, nilai, dan pelanggarannya hilang, dan ia mengerjakan ulang dari awal dengan waktu penuh.`,async()=>{await T(()=>te(n.dataset.attempt))!==void 0&&(q(),await j({quiet:!0}))});break;case`test-settings`:K(`settings`,{testId:n.dataset.id});break;case`delete-test`:{let e=b.tests.find(e=>e.id===n.dataset.id);t(`Hapus tes "${e?.title}" beserta semua jawaban dan nilai siswa? Ini tidak bisa dibatalkan.`,async()=>{await T(()=>ce(n.dataset.id))!==void 0&&(q(),b.tests=b.tests.filter(e=>e.id!==n.dataset.id),F(),O(),A())});break}case`import-test`:b.importDraft=null,K(`import`);break;case`check-paste`:{let e=b.root.querySelector(`[data-ta-paste]`)?.value.trim();if(!e)return;b.importDraft={...m(e),fileName:`JSON yang ditempel`},K(`import`);break}case`do-import`:{let e=b.importDraft;if(!e?.ok||await T(()=>he(b.selectedId,e.test))===void 0)return;q(),b.tests=await s(b.selectedId),b.tab=`tests`,F(),O(),A();break}case`rename-member`:{let e=await Y({title:`Ubah nama siswa`,label:`Nama lengkap`,value:n.dataset.name});if(!e||e===n.dataset.name||await T(()=>ie(b.selectedId,n.dataset.user,e))===void 0)return;b.members=await g(b.selectedId),z();break}case`remove-member`:t(`Keluarkan ${n.dataset.name} dari kelas ini? Ia bisa bergabung lagi dengan kode baru.`,async()=>{await T(()=>ge(b.selectedId,n.dataset.user))!==void 0&&(b.members=b.members.filter(e=>e.user_id!==n.dataset.user),F(),A())})}}async function Me(t){let n=t.target.closest(`[data-ta-form]`);if(!n)return;t.preventDefault();let r=n.dataset.taForm;if(r===`prompt`){let e=u(n.elements.value.value);if(!e)return;let t=b.promptResolve;b.promptResolve=null,q(),t?.(e)}else if(r===`code`){let t=parseInt(n.querySelector(`input[name="ta-minutes"]:checked`)?.value||`10`,10),r=n.querySelector(`#ta-max`)?.value,i=r?parseInt(r,10):null;if(i!==null&&(!Number.isInteger(i)||i<1)){e(`Isi maksimal siswa dengan angka 1 atau lebih, atau kosongkan.`);return}let a=await T(()=>de(b.selectedId,t,i));if(!a)return;b.codes=await _().catch(()=>b.codes),L(),N(),Z(a.code,a.expires_at)}else if(r===`settings`){let t=n.elements,r=parseInt(t.minutes.value,10),i=parseInt(t.max_violations.value,10),a=t.title.value.trim();if(!a||!(r>=1&&r<=240)||!(i>=0&&i<=50)){e(`Periksa lagi: judul wajib, durasi 1–240 menit, batas pelanggaran 0–50.`);return}let o={title:a,duration_seconds:r*60,max_violations:i,show_score:t.show_score.checked,show_review:t.show_review.checked};if(await T(()=>f(n.dataset.id,o))===void 0)return;Object.assign(b.tests.find(e=>e.id===n.dataset.id)||{},o),q(),z()}}async function Ne(e){let n=e.target;if(n.dataset.taSelect===`class`)Q(n.value);else if(n.dataset.taSelect===`sort`)b.filter.sort=n.value,U();else if(n.dataset.taCheck===`archived`)b.showArchived=n.checked,N();else if(n.dataset.taFile!==void 0)X(n.files?.[0]);else if(n.dataset.taToggle===`is_open`){let e=n.checked,r=b.tests.find(e=>e.id===n.dataset.id),i=async()=>{if(await T(()=>f(n.dataset.id,{is_open:e}))===void 0){n.checked=!e;return}r&&(r.is_open=e),n.checked=e;let t=n.closest(`.ta-switch`)?.querySelector(`.ta-switch-label`);t&&(t.textContent=e?`Dibuka`:`Ditutup`),n.closest(`.ta-test`)?.classList.toggle(`is-open`,e)};e?i():(n.checked=!0,t(`Tutup "${r?.title}"? Siswa yang belum mulai tidak bisa memulai. Yang sedang mengerjakan tetap bisa menyelesaikan.`,i))}}function $(e,t){let n=b.root.querySelector(e)?.selectionStart??null;t();let r=b.root.querySelector(e);r?.focus(),n!==null&&r?.setSelectionRange(n,n)}function Pe(e){let t=e.target;t.dataset.taInput===`members`&&(b.memberQuery=t.value,$(`[data-ta-input="members"]`,z)),t.dataset.taInput===`grades`&&(b.filter.q=t.value,$(`[data-ta-input="grades"]`,U))}function Fe(e){let t=e.target.closest(`.ta-drop`);t&&(e.preventDefault(),t.classList.remove(`is-over`),X(e.dataTransfer?.files?.[0]))}export{ye as showAdmin};
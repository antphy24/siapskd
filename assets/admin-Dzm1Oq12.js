import{a as e,o as t}from"./components-C4VE89gE.js";import{i as n,r}from"./main-UMq7DlER.js";import{A as i,C as a,D as o,E as s,O as c,S as l,T as u,_ as d,a as f,b as p,c as m,d as h,f as g,g as _,h as v,k as y,l as b,m as x,o as S,p as C,r as w,s as T,t as E,u as D,v as O,w as k,x as A,y as j}from"./student-aKPR72ib.js";var M=`skd-admin-section`,N={root:null,sections:[],selectedId:null,tests:[],codes:[],members:[],gradesTestId:null,grades:[],codeTimer:null,gradesTimer:null,bound:!1};async function P(e){N.root=e,N.bound||=(e.addEventListener(`click`,ee),e.addEventListener(`change`,$),e.addEventListener(`submit`,Q),!0),e.innerHTML=`
    <section class="panel section-admin">
      <header class="section-card-head">
        <p class="page-kicker">Admin</p>
        <h2 class="panel-title">Kelola kelas</h2>
      </header>
      <div class="section-admin-top">
        <label class="section-admin-select">
          <span class="auth-field-label">Kelas</span>
          <select id="sa-section-select" class="compact-select"></select>
        </label>
        <form id="sa-create-section" class="section-inline-form">
          <input id="sa-new-section" class="auth-input" type="text" maxlength="80" placeholder="Nama kelas baru, mis. XII Paket A" required>
          <button class="secondary-btn sm" type="submit">Buat kelas</button>
        </form>
      </div>
      <div id="sa-section-body"></div>
    </section>`,await F()}async function F(e=null){try{N.sections=await A()}catch(e){L().innerHTML=`<p class="empty-state">Gagal memuat kelas: ${m(e.message)}</p>`;return}let t=e||N.selectedId||localStorage.getItem(M);N.selectedId=N.sections.some(e=>e.id===t)?t:N.sections[0]?.id||null;let n=N.root.querySelector(`#sa-section-select`);n.innerHTML=N.sections.length?N.sections.map(e=>`<option value="${e.id}" ${e.id===N.selectedId?`selected`:``}>${m(e.name)}${e.is_archived?` (arsip)`:``}</option>`).join(``):`<option value="">Belum ada kelas</option>`,await I()}async function I(){if(clearInterval(N.codeTimer),clearInterval(N.gradesTimer),N.gradesTestId=null,!N.selectedId)L().innerHTML=`<p class="empty-state">Buat kelas pertama di atas.</p>`;else{localStorage.setItem(M,N.selectedId),L().innerHTML=`<p class="empty-state">Memuat...</p>`;try{[N.tests,N.codes,N.members]=await Promise.all([l(N.selectedId),O(N.selectedId),p(N.selectedId)])}catch(e){L().innerHTML=`<p class="empty-state">Gagal memuat: ${m(e.message)}</p>`;return}z()}}function L(){return N.root.querySelector(`#sa-section-body`)}function R(){return N.sections.find(e=>e.id===N.selectedId)}function z(){let e=R();L().innerHTML=`
    <div class="section-admin-block">
      <h3>Kode gabung</h3>
      <form id="sa-code-form" class="section-inline-form">
        <label>Berlaku <input id="sa-code-minutes" class="auth-input sa-num" type="number" min="1" max="1440" value="10" required> menit</label>
        <label>Maks. siswa <input id="sa-code-max" class="auth-input sa-num" type="number" min="1" placeholder="bebas"></label>
        <button class="primary-btn sm" type="submit" ${e?.is_archived?`disabled`:``}>Buat kode</button>
      </form>
      <div id="sa-codes"></div>
    </div>

    <div class="section-admin-block">
      <h3>Tes</h3>
      <div id="sa-tests"></div>
      <details class="section-import">
        <summary>Tambah tes dari file JSON</summary>
        <p class="section-hint">Format: <code>{ "title", "duration_minutes", "instructions", "questions": [ { "category", "prompt", "options": [{"key","text"}], "answer", "explanation" } ] }</code>. Teks soal boleh berisi HTML dan gambar SVG. Tes baru tersimpan dalam keadaan tertutup.</p>
        <input id="sa-import-file" type="file" accept=".json,application/json">
        <textarea id="sa-import-text" class="auth-input section-import-text" rows="6" placeholder="...atau tempel JSON di sini"></textarea>
        <ul id="sa-import-errors" class="section-import-errors"></ul>
        <button class="secondary-btn sm" type="button" data-sa-action="import-test">Impor tes</button>
      </details>
    </div>

    <div id="sa-grades" class="section-admin-block hidden"></div>

    <div class="section-admin-block">
      <details>
        <summary><h3 class="section-inline-h">Anggota (<span id="sa-member-count">${N.members.length}</span>)</h3></summary>
        <div id="sa-members"></div>
      </details>
    </div>

    <div class="section-admin-block section-admin-danger">
      <button class="text-btn" type="button" data-sa-action="archive-section">
        ${e?.is_archived?`Aktifkan lagi kelas ini`:`Arsipkan kelas ini`}
      </button>
      <p class="section-hint">Kelas yang diarsipkan hilang dari daftar siswa dan kodenya tidak bisa dipakai. Nilai tetap tersimpan.</p>
    </div>`,B(),U(),W(),N.codeTimer=setInterval(V,1e3)}function B(){let e=N.root.querySelector(`#sa-codes`);e&&(N.codes.length?(e.innerHTML=N.codes.map(e=>`
    <div class="sa-code-row" data-expires="${e.expires_at}">
      <span class="sa-code num">${m(e.code)}</span>
      <span class="section-hint">
        sisa <b class="sa-countdown num"></b> ·
        dipakai ${e.use_count}${e.max_uses?`/${e.max_uses}`:``} siswa
      </span>
      <span class="sa-code-actions">
        <button class="secondary-btn sm" type="button" data-sa-action="show-code" data-code="${m(e.code)}" data-expires="${e.expires_at}">Tampilkan besar</button>
        <button class="text-btn" type="button" data-sa-action="revoke-code" data-id="${e.id}">Cabut</button>
      </span>
    </div>`).join(``)+`<button class="text-btn" type="button" data-sa-action="refresh-codes">Perbarui jumlah pemakaian</button>`,V()):e.innerHTML=`<p class="section-hint">Tidak ada kode aktif.</p>`)}function V(){let e=!1;N.root?.querySelectorAll(`.sa-code-row`).forEach(t=>{let n=Date.parse(t.dataset.expires)-Date.now();n<=0&&(e=!0);let r=t.querySelector(`.sa-countdown`);r&&(r.textContent=b(n))});let t=document.getElementById(`sa-code-overlay`);if(t){let e=Date.parse(t.dataset.expires)-Date.now();t.querySelector(`.sa-overlay-countdown`).textContent=e>0?`berlaku ${b(e)} lagi`:`kode sudah kedaluwarsa`}e&&(N.codes=N.codes.filter(e=>Date.parse(e.expires_at)>Date.now()),B())}function H(e){return e.section_test_questions?.[0]?.count??0}function U(){let e=N.root.querySelector(`#sa-tests`);e&&(e.innerHTML=N.tests.length?`<ul class="section-test-list">${N.tests.map(e=>`
    <li class="section-test-row sa-test-row">
      <div class="section-test-info">
        <p class="section-test-title">${m(e.title)}</p>
        <p class="section-test-meta">${H(e)} soal · ${Math.round(e.duration_seconds/60)} menit</p>
        <div class="sa-test-toggles">
          <label><input type="checkbox" data-sa-toggle="is_open" data-id="${e.id}" ${e.is_open?`checked`:``}> Dibuka untuk siswa</label>
          <label><input type="checkbox" data-sa-toggle="show_score" data-id="${e.id}" ${e.show_score?`checked`:``}> Siswa lihat skor</label>
          <label><input type="checkbox" data-sa-toggle="show_review" data-id="${e.id}" ${e.show_review?`checked`:``}> Siswa lihat pembahasan</label>
          <label title="0 = tidak pernah dikunci">Kunci setelah <input class="auth-input sa-num sa-num-sm" type="number" min="0" max="50" value="${e.max_violations??3}" data-sa-limit data-id="${e.id}"> pelanggaran</label>
        </div>
      </div>
      <div class="sa-test-actions">
        <button class="primary-btn sm" type="button" data-sa-action="grades" data-id="${e.id}">Nilai</button>
        <button class="text-btn" type="button" data-sa-action="delete-test" data-id="${e.id}">Hapus</button>
      </div>
    </li>`).join(``)}</ul>`:`<p class="section-hint">Belum ada tes. Impor dari file JSON di bawah.</p>`)}function W(){let e=N.root.querySelector(`#sa-members`);if(!e)return;let t=N.root.querySelector(`#sa-member-count`);t&&(t.textContent=String(N.members.length)),e.innerHTML=N.members.length?`<ul class="sa-member-list">${N.members.map(e=>`
    <li>
      <span>${m(e.display_name)}</span>
      <span class="section-hint">${new Date(e.joined_at).toLocaleDateString(`id-ID`)}</span>
      <span>
        <button class="text-btn" type="button" data-sa-action="rename-member" data-user="${e.user_id}" data-name="${m(e.display_name)}">Ubah nama</button>
        <button class="text-btn" type="button" data-sa-action="remove-member" data-user="${e.user_id}" data-name="${m(e.display_name)}">Keluarkan</button>
      </span>
    </li>`).join(``)}</ul>`:`<p class="section-hint">Belum ada siswa. Buat kode gabung dan tampilkan di kelas.</p>`}async function G(e,{quiet:t=!1}={}){N.gradesTestId=e;let n=N.root.querySelector(`#sa-grades`);if(!n)return;n.classList.remove(`hidden`),t||(n.innerHTML=`<p class="empty-state">Memuat nilai...</p>`);try{N.grades=await _(e)}catch(e){t||(n.innerHTML=`<p class="empty-state">Gagal memuat nilai: ${m(e.message)}</p>`);return}let r=n.querySelector(`#sa-attempt-detail`)?.innerHTML||``;q(),t&&r&&(n.querySelector(`#sa-attempt-detail`).innerHTML=r),t||n.scrollIntoView({block:`start`,behavior:`smooth`}),clearInterval(N.gradesTimer),N.gradesTimer=setInterval(()=>{let e=document.visibilityState===`visible`&&N.root?.isConnected&&!document.getElementById(`sections-screen`)?.classList.contains(`hidden`);N.gradesTestId&&e&&G(N.gradesTestId,{quiet:!0})},15e3)}function K(e,t){return`
    <div class="sa-attempt-detail">
      <div class="section-card-head">
        <h3>Log pelanggaran: ${m(t||``)}</h3>
        <button class="text-btn" type="button" data-sa-action="close-attempt">Tutup</button>
      </div>
      ${e.length?`<ul class="sa-event-list">${e.map(e=>`
        <li class="${e.counted?`is-counted`:``}">
          <span class="num">${new Date(e.created_at).toLocaleTimeString(`id-ID`)}</span>
          <span>${m(S[e.kind]||e.kind)}</span>
          ${e.counted?`<span class="section-badge is-warn">dihitung</span>`:``}
        </li>`).join(``)}</ul>`:`<p class="section-hint">Tidak ada kejadian.</p>`}
    </div>`}function q(){let e=N.root.querySelector(`#sa-grades`),t=N.tests.find(e=>e.id===N.gradesTestId),n=N.grades,r=T(n),i=n.filter(e=>e.status===`submitted`).length;e.innerHTML=`
    <div class="section-card-head sa-grades-head">
      <h3>Nilai: ${m(t?.title||``)}</h3>
      <p class="section-hint">${i} dari ${n.length} siswa sudah mengumpulkan${n.some(e=>e.locked&&e.status!==`submitted`)?` · <b class="sa-warn">${n.filter(e=>e.locked&&e.status!==`submitted`).length} terkunci</b>`:``}. Diperbarui otomatis tiap 15 detik.</p>
      <div class="sa-test-actions">
        <button class="secondary-btn sm" type="button" data-sa-action="refresh-grades">Muat ulang</button>
        <button class="secondary-btn sm" type="button" data-sa-action="download-csv" ${n.length?``:`disabled`}>Unduh CSV</button>
        <button class="text-btn" type="button" data-sa-action="close-grades">Tutup</button>
      </div>
    </div>
    <div class="section-table-wrap">
      <table class="section-table sa-grades-table">
        <thead><tr>
          <th scope="col">Nama</th><th scope="col">Status</th><th scope="col">Skor</th>
          ${r.map(e=>`<th scope="col" title="${m(e)}">${m(e.split(/[.\s]/)[0]||e)}</th>`).join(``)}
          <th scope="col" title="Pindah tab/aplikasi, jendela lain, atau layar terbagi">Pelanggaran</th><th scope="col"></th>
        </tr></thead>
        <tbody>${n.map(e=>{let t=e.status===`submitted`;return`<tr class="${e.locked&&!t?`is-locked`:``}">
            <td>${m(e.name)}<span class="sa-email">${m(e.email||``)}</span></td>
            <td>${f[e.status]||e.status}${e.locked&&!t?` <span class="section-badge is-bad">terkunci</span>`:``}${e.is_late?` <span class="section-badge is-warn">terlambat</span>`:``}</td>
            <td class="num">${t?`${e.score}/${e.total}`:``}</td>
            ${r.map(t=>{let n=e.category_scores?.[t];return`<td class="num">${n?`${n.correct}/${n.total}`:``}</td>`}).join(``)}
            <td class="num ${e.leave_count>0?`sa-warn`:``}">${e.attempt_id?e.leave_count:``}</td>
            <td><div class="sa-row-actions">
              ${e.locked&&!t?`<button class="primary-btn sm" type="button" data-sa-action="unlock" data-attempt="${e.attempt_id}" data-name="${m(e.name)}">Buka kunci</button>`:``}
              ${e.attempt_id&&!t?`<button class="text-btn" type="button" data-sa-action="view-events" data-attempt="${e.attempt_id}" data-name="${m(e.name)}">Log</button>`:``}
              ${t?`<button class="text-btn" type="button" data-sa-action="view-attempt" data-attempt="${e.attempt_id}">Jawaban</button>`:``}
              ${e.attempt_id?`<button class="text-btn" type="button" data-sa-action="reset-attempt" data-attempt="${e.attempt_id}" data-name="${m(e.name)}">Ulang</button>`:``}
            </div></td>
          </tr>`}).join(``)}</tbody>
      </table>
    </div>
    ${r.length?`<p class="section-hint">Kolom kategori: ${r.map(m).join(` · `)}</p>`:``}
    <div id="sa-attempt-detail"></div>`}function J(e,t){document.getElementById(`sa-code-overlay`)?.remove();let n=document.createElement(`div`);n.id=`sa-code-overlay`,n.className=`sa-code-overlay`,n.dataset.expires=t,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,`Kode gabung kelas`),n.innerHTML=`
    <div class="sa-overlay-inner">
      <p class="sa-overlay-label">Kode kelas ${m(R()?.name||``)}</p>
      <p class="sa-overlay-code num">${m(e)}</p>
      <p class="sa-overlay-countdown"></p>
      <p class="sa-overlay-help">Buka siapskd.com → Kelas → masukkan kode dan nama lengkap.</p>
      <button class="secondary-btn" type="button">Tutup</button>
    </div>`,n.querySelector(`button`).addEventListener(`click`,()=>n.remove()),document.body.appendChild(n),V()}function Y(){let e=N.tests.find(e=>e.id===N.gradesTestId),t=D(N.grades),n=new Blob([`﻿${t}`],{type:`text/csv;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`),a=`${R()?.name||`kelas`} - ${e?.title||`nilai`}`.replace(/[\\/:*?"<>|]/g,``);i.href=r,i.download=`${a}.csv`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}async function X(t){n();try{return await t()}catch(t){r(),e(t.message||`Terjadi kesalahan.`);return}finally{r()}}async function Z(){let t=N.root.querySelector(`#sa-import-errors`),n=N.root.querySelector(`#sa-import-text`),r=N.root.querySelector(`#sa-import-file`);t.innerHTML=``;let i=n.value.trim();if(!i&&r.files?.[0]&&(i=await r.files[0].text()),!i){t.innerHTML=`<li>Pilih file JSON atau tempel isinya dulu.</li>`;return}let a=g(i);a.ok?await X(()=>d(N.selectedId,a.test))&&(n.value=``,r.value=``,N.tests=await l(N.selectedId),U(),e(`Tes "${a.test.title}" ditambahkan (${a.test.questions.length} soal). Centang "Dibuka untuk siswa" saat siap dikerjakan.`)):t.innerHTML=a.errors.slice(0,20).map(e=>`<li>${m(e)}</li>`).join(``)+(a.errors.length>20?`<li>...dan ${a.errors.length-20} lainnya</li>`:``)}async function Q(t){if(t.target.id===`sa-create-section`){t.preventDefault();let e=t.target.querySelector(`#sa-new-section`),n=h(e.value);if(!n)return;let r=await X(()=>x(n));if(!r)return;e.value=``,await F(r.id)}if(t.target.id===`sa-code-form`){t.preventDefault();let n=parseInt(t.target.querySelector(`#sa-code-minutes`).value,10),r=t.target.querySelector(`#sa-code-max`).value,i=r?parseInt(r,10):null;if(!Number.isInteger(n)||n<1||n>1440){e(`Isi durasi 1 sampai 1440 menit.`);return}let a=await X(()=>C(N.selectedId,n,i));if(!a)return;N.codes=await O(N.selectedId),B(),J(a.code,a.expires_at)}}async function $(t){if(t.target.id===`sa-section-select`){N.selectedId=t.target.value||null,await I();return}if(t.target.dataset?.saLimit!==void 0){let n=parseInt(t.target.value,10);if(!Number.isInteger(n)||n<0||n>50){e(`Isi batas pelanggaran 0 sampai 50 (0 = tidak pernah dikunci).`);return}if(await X(()=>y(t.target.dataset.id,{max_violations:n}))===void 0)return;let r=N.tests.find(e=>e.id===t.target.dataset.id);r&&(r.max_violations=n);return}let n=t.target.dataset?.saToggle;if(n){let e=t.target.checked;if(await X(()=>y(t.target.dataset.id,{[n]:e}))===void 0){t.target.checked=!e;return}let r=N.tests.find(e=>e.id===t.target.dataset.id);r&&(r[n]=e)}}async function ee(e){let n=e.target.closest(`[data-sa-action]`);if(!n)return;let r=n.dataset.saAction;if(r===`show-code`&&J(n.dataset.code,n.dataset.expires),r===`refresh-codes`&&(N.codes=await X(()=>O(N.selectedId))||N.codes,B()),r===`revoke-code`&&t(`Cabut kode ini? Siswa yang belum bergabung tidak bisa memakainya lagi.`,async()=>{await X(()=>s(n.dataset.id)),N.codes=N.codes.filter(e=>e.id!==n.dataset.id),B()}),r===`import-test`&&await Z(),r===`grades`&&await G(n.dataset.id),r===`refresh-grades`&&await G(N.gradesTestId),r===`close-grades`&&(clearInterval(N.gradesTimer),N.gradesTestId=null,N.root.querySelector(`#sa-grades`).classList.add(`hidden`)),r===`download-csv`&&Y(),r===`view-attempt`){let e=await X(()=>i(n.dataset.attempt));if(!e)return;let t=N.root.querySelector(`#sa-attempt-detail`);t.innerHTML=`
      <div class="sa-attempt-detail">
        <div class="section-card-head">
          <h3>Jawaban siswa</h3>
          <button class="text-btn" type="button" data-sa-action="close-attempt">Tutup</button>
        </div>
        ${E(e.category_scores)}
      </div>
      ${K(await j(n.dataset.attempt).catch(()=>[]),``)}
      <div class="sa-attempt-detail">${w(e.review)}</div>`,t.scrollIntoView({block:`start`,behavior:`smooth`})}if(r===`close-attempt`&&(N.root.querySelector(`#sa-attempt-detail`).innerHTML=``),r===`view-events`){let e=await X(()=>j(n.dataset.attempt));if(!e)return;let t=N.root.querySelector(`#sa-attempt-detail`);t.innerHTML=K(e,n.dataset.name),t.scrollIntoView({block:`start`,behavior:`smooth`})}if(r===`unlock`&&t(`Buka kunci tes ${n.dataset.name}? Ia bisa melanjutkan dengan sisa waktunya. Pelanggaran berikutnya akan mengunci lagi.`,async()=>{await X(()=>c(n.dataset.attempt)),await G(N.gradesTestId,{quiet:!0})}),r===`reset-attempt`&&t(`Hapus pengerjaan ${n.dataset.name} untuk tes ini? Jawaban dan nilainya hilang, dan ia bisa mengerjakan ulang dari awal.`,async()=>{await X(()=>u(n.dataset.attempt)),await G(N.gradesTestId)}),r===`delete-test`){let e=N.tests.find(e=>e.id===n.dataset.id);t(`Hapus tes "${e?.title}" beserta semua jawaban dan nilai siswa? Ini tidak bisa dibatalkan.`,async()=>{await X(()=>v(n.dataset.id)),N.tests=N.tests.filter(e=>e.id!==n.dataset.id),N.gradesTestId===n.dataset.id&&N.root.querySelector(`#sa-grades`).classList.add(`hidden`),U()})}if(r===`rename-member`){let e=h(window.prompt(`Nama siswa:`,n.dataset.name)||``);if(!e||e===n.dataset.name)return;await X(()=>k(N.selectedId,n.dataset.user,e)),N.members=await p(N.selectedId),W()}if(r===`remove-member`&&t(`Keluarkan ${n.dataset.name} dari kelas ini? Ia bisa bergabung lagi dengan kode baru.`,async()=>{await X(()=>a(N.selectedId,n.dataset.user)),N.members=N.members.filter(e=>e.user_id!==n.dataset.user),W()}),r===`archive-section`){let e=R(),n=!e?.is_archived,r=async()=>{await X(()=>o(N.selectedId,n)),await F(N.selectedId)};n?t(`Arsipkan ${e?.name}?`,r):await r()}}export{P as renderAdminPanel};
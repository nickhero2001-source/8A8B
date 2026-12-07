const form=document.getElementById('inquiryForm');const result=document.getElementById('resultText');const copyBtn=document.getElementById('copyBtn');const msg=document.getElementById('formmsg');
form.addEventListener('submit',function(e){e.preventDefault();const v=id=>document.getElementById(id).value.trim();const content=[`心路洗衣庇護工場｜網站服務洽詢`,`洽詢類型：${v('kind')}`,`公司／機構：${v('org')||'未填寫'}`,`聯絡人：${v('person')}`,`聯絡電話：${v('phone')}`,`洗滌品項：${v('item')}`,`合作頻率：${v('frequency')}`,`數量、收送地點及其他需求：\n${v('details')||'未填寫'}`].join('\n');result.value=content;result.style.display='block';copyBtn.style.display='inline-flex';msg.textContent='詢價內容已整理完成，請複製後透過官方 LINE 或電子郵件傳送。';});
copyBtn.addEventListener('click',async function(){try{await navigator.clipboard.writeText(result.value);msg.textContent='已複製詢價內容。';}catch(err){result.focus();result.select();msg.textContent='請使用裝置的複製功能複製已選取的文字。';}});


// YouTube promotional video popup: load on demand and stop playback on close.
(function(){
  const modal=document.getElementById('promoVideoDialog');
  const frame=document.getElementById('promoVideoFrame');
  const openBtn=document.getElementById('openPromoVideo');
  const closeBtn=document.getElementById('closePromoVideo');
  if(!modal||!frame||!openBtn||!closeBtn) return;
  const videoUrl='https://www.youtube-nocookie.com/embed/KEzd-89lEHI?autoplay=1&rel=0';
  let previousFocus=null;
  function openVideo(){
    previousFocus=document.activeElement;
    frame.src=videoUrl;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('video-open');
    closeBtn.focus();
  }
  function closeVideo(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('video-open');
    frame.src='';
    if(previousFocus&&typeof previousFocus.focus==='function') previousFocus.focus();
  }
  openBtn.addEventListener('click',openVideo);
  closeBtn.addEventListener('click',closeVideo);
  modal.querySelectorAll('[data-close-video]').forEach(el=>el.addEventListener('click',closeVideo));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open')) closeVideo();});
})();

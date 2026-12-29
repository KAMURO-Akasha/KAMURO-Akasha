
(function(){
  const key='kamuro-reader-avatars';
  const saved=localStorage.getItem(key);
  const enabled=saved===null ? true : saved==='on';
  document.documentElement.dataset.avatars=enabled?'on':'off';
  const button=document.querySelector('[data-avatar-toggle]');
  function label(){if(button) button.textContent='顔アイコン：'+(document.documentElement.dataset.avatars==='on'?'表示':'非表示');}
  label();
  if(button) button.addEventListener('click',function(){
    const next=document.documentElement.dataset.avatars==='on'?'off':'on';
    document.documentElement.dataset.avatars=next;localStorage.setItem(key,next);label();
  });
})();

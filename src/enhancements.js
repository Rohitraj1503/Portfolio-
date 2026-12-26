// Progressive enhancements for the portfolio. Keeps the original React layout intact.
const GITHUB_USER = 'Rohitraj1503';
const EMAIL = 'rohitraj.codes@gmail.com';
function enhance() {
  const root = document.querySelector('#root');
  if (!root?.querySelector('main')) return false;
  document.querySelectorAll('a[href*="your-username"]').forEach(a => (a.closest('.profile-card') || a).remove());
  document.querySelectorAll('a[target="_blank"]').forEach(a => a.rel = 'noopener noreferrer');
  if (!document.querySelector('#github-activity')) {
    const section = document.createElement('section');
    section.id = 'github-activity';
    section.className = 'github-activity section-pad';
    section.innerHTML = '<div class="section-kicker"><span>05 / OPEN SOURCE</span><span>LIVE GITHUB PROFILE</span></div><div class="activity-layout"><div><p class="eyebrow">BUILDING IN PUBLIC</p><h2>CODE THAT<br><em>KEEPS MOVING.</em></h2><a class="text-link" href="https://github.com/'+GITHUB_USER+'" target="_blank" rel="noopener noreferrer">VIEW GITHUB PROFILE ↗</a></div><div class="activity-stats" aria-live="polite"><p>Loading public GitHub statistics…</p></div></div>';
    document.querySelector('#projects')?.after(section);
    fetch('https://api.github.com/users/'+GITHUB_USER).then(r => { if (!r.ok) throw Error('API unavailable'); return r.json(); }).then(u => {
      section.querySelector('.activity-stats').innerHTML = [['PUBLIC REPOSITORIES',u.public_repos],['FOLLOWERS',u.followers],['FOLLOWING',u.following],['GITHUB MEMBER SINCE',new Date(u.created_at).getFullYear()]].map(([label,value]) => '<article><strong>'+value+'</strong><span>'+label+'</span></article>').join('');
    }).catch(() => { section.querySelector('.activity-stats').innerHTML = '<p>GitHub statistics are temporarily unavailable. Visit the profile to explore repositories.</p>'; });
  }
  const list = document.querySelector('.project-list');
  if (list && !document.querySelector('.project-filter-bar')) {
    const bar = document.createElement('div'); bar.className = 'project-filter-bar'; bar.setAttribute('aria-label','Filter projects by category');
    bar.innerHTML = ['ALL','AI','FULL-STACK','DATABASE'].map((f,i) => '<button type="button" class="'+(i===0?'active':'')+'" aria-pressed="'+(i===0)+'" data-filter="'+f+'">'+f+'</button>').join('');
    list.before(bar);
    bar.addEventListener('click',e => {
      const b=e.target.closest('button[data-filter]'); if(!b)return;
      bar.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on));});
      const f=b.dataset.filter;
      list.querySelectorAll('.project-row').forEach(card=>{const t=card.textContent.toUpperCase();card.hidden=!(f==='ALL'||(f==='AI'&&/AI|LLM|NEXUS|CLIMATE/.test(t))||(f==='FULL-STACK'&&/BOOKVERSE|FULL-STACK|E-COMMERCE/.test(t))||(f==='DATABASE'&&/DATABASE|DBGUARD|POSTGRES|MYSQL/.test(t)));});
    });
  }
  const form=document.querySelector('.contact form');
  if(form&&!form.dataset.emailConfigured){form.dataset.emailConfigured='true';form.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();e.stopImmediatePropagation();const inputs=form.querySelectorAll('input');const name=inputs[0]?.value||'';const email=inputs[1]?.value||'';const message=form.querySelector('textarea')?.value||'';location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(message+'\n\nFrom: '+name+' ('+email+')');});}
  return true;
}
if(!enhance()){const observer=new MutationObserver(()=>{if(enhance())observer.disconnect();});observer.observe(document.documentElement,{childList:true,subtree:true});}

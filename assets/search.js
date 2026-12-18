(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const fold=text=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const {groups}=PortfolioCatalog;
  const subgroups={skills:['Skills','技能'],archive:['实验原型','Prototypes'],awards:['竞赛','Awards'],other:['模拟与调研','Studies']};
  // Avoid treating the letters in e.g. "Shanghai" as a match for "AI".
  function matchAt(text,key,word){
    const at=key.indexOf(word);
    if(at<0||!/^[a-z]{1,2}$/.test(word))return at;
    const direct=text.normalize('NFKC').replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase();
    return new RegExp('(?:^|[^a-z])'+word+'(?=$|[^a-z])').test(direct)?at:-1;
  }
  const plain=html=>{
    if(!html)return '';
    const box=document.createElement('template');
    box.innerHTML=html;
    return box.content.textContent.replace(/\s+/g,' ').trim();
  };

  // The two translations share a route and are returned as one result.
  function build(portfolio,lang,mail){
    const primary=portfolio(lang),alternate=portfolio(lang==='zh'?'en':'zh');
    const zh=lang==='zh',entries=[];
    for(const [scene,items] of Object.entries(primary.sets)){
      const section=groups[scene]||scene;
      const slot=primary.sections.findIndex(([id])=>id===section);
      const label=scene==='skills'?'Skills':subgroups[scene]?.[zh?0:1]||primary.sections[slot][2];
      items.forEach((item,i)=>{
        const fields=[];
        const add=(text,weight,show=true)=>{
          if(text)fields.push({text,weight,show,key:fold(text)});
        };
        for(const [data,penalty] of [[primary,0],[alternate,1]]){
          const record=data.sets[scene]?.[i];
          if(!record)continue;
          add(record.title,12-penalty);
          add(record.sub,8-penalty);
          add(record.tag,7-penalty);
          add(record.date,6);
          record.topics.forEach(word=>add(word,9-penalty,false));
          for(const line of record.body.flat())add(line,5-penalty);
          add(plain(record.extra),4-penalty);
          add(plain(record.links),3-penalty);
          if(record.links.includes('.pdf'))add('PDF',6);
          if(scene!=='skills')add(data.sections[slot][2],2);
        }
        subgroups[scene]?.forEach(word=>add(word,2));
        entries.push({section,scene,slot,label,title:item.title,sub:item.sub,fields,
          path:scene+'/'+(item.id??i)+(scene==='about'?'':'/read')});
      });
    }
    entries.push({section:'about',slot:primary.sections.findIndex(([id])=>id==='about'),label:zh?'关于我':'About me',title:zh?'联系我':'Contact',sub:mail,
      path:'about/shawn/contact',fields:['联系我','邮箱','Contact','Email',mail].map(text=>({text,key:fold(text),weight:12}))});
    const label=zh?'生活':'Life', slot=primary.sections.length;
    for(const item of Beyond.items){
      const title=zh?item.zh:item.en,sub=zh?item.copy:item.english;
      const fields=[item.zh,item.en,item.copy,item.english,'生活','Life',...item.tags.split('|')].map((text,i)=>({text,key:fold(text),weight:i<2?13:i<4?5:3,show:i<4}));
      entries.push({section:'life',scene:'life',slot,label,title,sub,fields,path:'life/'+item.id});
    }
    // Direct destinations only participate when a query is typed.
    function destination(title,sub,path,aliases,label){
      const fields=[title,...aliases].filter(Boolean).map((text,i)=>({text,key:fold(text),weight:i===0?17:14,show:false}));
      entries.push({section:'life',slot,label,title,sub,path,fields});
    }
    for(const p of Beyond.places){
      const place=zh?p.name:p.en||p.name;
      const area=zh?(p.base?'常住地':p.area):p.name;
      destination(place,area+' · '+(zh?'旅行足迹':'Travel atlas'),'life/travel/'+encodeURIComponent(p.key),[p.name,p.en],zh?'旅行':'Travel');
    }
    for(const p of Beyond.data.pictures){
      const title=zh?p.alt:p.altEn||p.alt;
      const section=Beyond.items.find(a=>a.id===p.section);
      if(!section||!title)continue;
      const subtitle=zh?section.zh:section.en;
      destination(title,p.caption||subtitle,Beyond.photoHash(p).slice(1),[p.alt,p.altEn,p.caption],zh?'照片':'Photo')
    }
    entries.sort((a,b)=>a.slot-b.slot);
    return {entries,sections:[...primary.sections,['life','',label]]};
  }
  function rank(entries,query,scope){
    const words=[...new Set(query.trim().split(/\s+/).map(fold).filter(Boolean))];
    const results=[];
    if(!words.length&&query.trim())return {words,results};
    for(const entry of entries){
      if(!words.length&&!entry.scene)continue;
      if(scope.startsWith('=')){if(entry.scene!==scope.slice(1))continue;}
      else if(scope&&entry.section!==scope&&entry.scene!==scope)continue;
      let score=0,best=0,excerpt=entry.sub;
      const weights=words.map(()=>0);
      for(const {text,key,weight,show} of entry.fields){
        let hits=0;
        words.forEach((word,i)=>{
          const at=matchAt(text,key,word);
          if(at<0)return;
          weights[i]=Math.max(weights[i],weight*10+(key===word?6:at===0?3:0));
          hits++;
        });
        if(hits>0&&show!==false&&text!==entry.title&&weight>2&&hits*20+weight>best){
          best=hits*20+weight;
          excerpt=text;
        }
      }
      if(weights.some(n=>!n))continue;
      score=weights.reduce((sum,n)=>sum+n,0);
      if(entry.scene==='skills'&&words.some(word=>['skill','skills','技能'].includes(word)))score+=150;
      results.push({entry,score,excerpt});
    }
    return {words,results:results.sort((a,b)=>b.score-a.score)};
  }

  // Map normalized matches back to the original strings, preserving punctuation and spacing.
  function highlight(node,text,words,clip=false){
    let normalized='',offset=0;
    const map=[];
    for(const ch of text){
      const part=fold(ch);
      for(let i=0;i<part.length;i++)map.push([offset,offset+ch.length]);
      normalized+=part;offset+=ch.length;
    }
    const hits=[];
    for(const word of words){
      for(let i=normalized.indexOf(word);i!==-1;i=normalized.indexOf(word,i+word.length)){
        hits.push([map[i][0],map[i+word.length-1][1]]);
      }
    }
    hits.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
    let pos=clip?Math.max(0,(hits[0]?.[0]||0)-10):0;
    while(pos>0&&/[a-z]/i.test(text[pos-1])&&/[a-z]/i.test(text[pos]))pos--;
    if(pos>0)node.append('…');
    for(const [start,end] of hits){
      if(end<=pos)continue;
      if(start>pos)node.append(text.slice(pos,start));
      const mark=document.createElement('mark');
      mark.textContent=text.slice(Math.max(pos,start),end);
      node.append(mark);pos=end;
    }
    node.append(text.slice(pos));
  }

  function mount({portfolio,glyph,select,mail,closeMenu}){
    const box=$('finder'),button=$('find'),input=$('query'),list=$('matches'),empty=$('findEmpty'),scopes=$('scopes');
    let lang,catalog,scope='',current=-1,results=[],composing=false;
    const t=(zh,en)=>lang==='zh'?zh:en;
    function language(value){
      lang=value;catalog=null;
      button.querySelector('span').textContent=t('搜索','Search');
      button.title=t('全站搜索','Site search')+'  ·  ⌘ K / Ctrl K';
      button.ariaLabel=$('findTitle').textContent=t('全站搜索','Site search');
      input.placeholder=t('搜索项目、经历、城市或照片','Search projects, experience, places or photos');
      $('findClose').ariaLabel=t('关闭搜索','Close search');
      $('findClose').querySelector('span').textContent=t('取消','Cancel');
      scopes.ariaLabel=t('搜索范围','Filter by section');
      list.ariaLabel=t('搜索结果','Search results');
      $('findHelp').textContent=t('↑ ↓ 选择　↵ 打开','↑ ↓ Select   ↵ Open');
    }
    function choose(i,scroll=false){
      $('hit-'+current)?.setAttribute('aria-selected','false');
      current=i;
      const el=$('hit-'+i);
      if(!el){input.removeAttribute('aria-activedescendant');return;}
      el.setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant',el.id);
      if(scroll)el.scrollIntoView({block:'nearest'});
    }
    function render(){
      const query=input.value.trim();
      const ranked=rank(catalog.entries,query,scope);
      results=ranked.results;
      const idle=!query&&!scope;
      for(const el of scopes.children)el.setAttribute('aria-pressed',String(el.dataset.scope===scope));
      const rows=document.createDocumentFragment();
      let target=rows,lastSlot=-1;
      results.forEach(({entry,excerpt},i)=>{
        if(idle&&entry.slot!==lastSlot){
          lastSlot=entry.slot;
          target=document.createElement('div');
          target.setAttribute('role','group');
          target.setAttribute('aria-label',catalog.sections[lastSlot][2]);
          rows.append(target);
        }
        const row=document.createElement('div');
        row.id='hit-'+i;row.dataset.hit=i;
        row.setAttribute('role','option');row.setAttribute('aria-selected','false');
        row.innerHTML=glyph(entry.slot)+'<div><strong></strong><span></span></div><small></small><i aria-hidden="true">↗</i>';
        highlight(row.querySelector('strong'),entry.title,ranked.words);
        highlight(row.querySelector('span'),excerpt,ranked.words,true);
        row.querySelector('small').textContent=entry.label;
        target.append(row);
      });
      list.replaceChildren(rows);list.scrollTop=0;
      input.setAttribute('aria-expanded',String(!!results.length));
      choose(results.length?0:-1);
      empty.hidden=!!results.length;
      if(!results.length){
        empty.querySelector('small').textContent=idle?t('试试这些关键词','Try a keyword'):
          scope?t('这个栏目没有匹配项，试试全站搜索','Nothing in this section. Try all sections.'):
          t('没有找到相关内容，换个关键词试试','No matches. Try another keyword.');
        const suggestions=empty.querySelector('div');
        suggestions.replaceChildren();
        const options=scope?[t('搜索全部栏目','Search all sections')]:t(['宁德时代','ETF','因子','流动性','排球'],['CATL','ETF','Factor','Liquidity','Volleyball']);
        for(const word of options){
          const b=document.createElement('button');b.textContent=word;
          b.onclick=()=>{if(scope)scope='';else input.value=word;render();input.focus();};
          suggestions.append(b);
        }
      }
      $('matchCount').textContent=idle?t('全部内容 · '+results.length+' 条','All content · '+results.length):
        t(results.length+' 条结果',results.length+(results.length===1?' result':' results'));
      $('findHelp').hidden=!results.length;
    }
    function close(){if(box.open)box.close();}
    function open(initial='',query='',exact=false){
      if(box.open||$('arcade').open)return;
      closeMenu();
      catalog=build(portfolio,lang,mail);
      scopes.replaceChildren();
      const filters=[['','',t('全部','All')],...catalog.sections];
      if(exact){
        const match=filters.findIndex(([id])=>id===initial);
        if(match!==-1)filters.splice(match,1);
        filters.splice(1,0,['='+initial,'',PortfolioCatalog.sections[initial][lang==='zh'?0:1]]);
      }
      for(const [id,,label] of filters){
        const b=document.createElement('button');
        b.dataset.scope=id;b.textContent=label;
        b.onclick=()=>{scope=id;render();input.focus();};
        scopes.append(b);
      }
      scope=exact?'='+initial:initial;input.value=query;composing=false;
      render();box.showModal();input.focus();
    }
    function visit(i){
      const result=results[i];
      if(!result)return;
      close();select(result.entry.path+(result.entry.path==='life/photography'&&/美食|food|料理|餐饮/i.test(input.value)?'/food':''));
    }
    button.onclick=()=>open();
    $('findClose').onclick=close;
    box.addEventListener('click',e=>{
      if(e.target!==box)return;
      const r=box.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
    });
    input.addEventListener('compositionstart',()=>composing=true);
    input.addEventListener('compositionend',()=>{composing=false;render();});
    input.addEventListener('input',()=>{if(!composing)render();});
    input.addEventListener('keydown',e=>{
      if(e.isComposing||composing||e.keyCode===229)return;
      if(e.key==='Escape'){e.preventDefault();close();return;}
      if(!results.length)return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();choose((current+(e.key==='ArrowDown'?1:-1)+results.length)%results.length,true);
      }else if(e.key==='Enter'){e.preventDefault();visit(current);}
    });
    list.addEventListener('pointermove',e=>{
      const row=e.target.closest('[data-hit]');
      if(e.pointerType==='mouse'&&row&&current!==+row.dataset.hit)choose(+row.dataset.hit);
    });
    list.addEventListener('click',e=>{
      const row=e.target.closest('[data-hit]');
      if(row)visit(+row.dataset.hit);
    });
    addEventListener('keydown',e=>{
      if(document.querySelector('.lifebox[open]')||e.defaultPrevented||e.isComposing||e.altKey||e.shiftKey||$('arcade').open)return;
      const cmd=e.metaKey||e.ctrlKey;
      if(cmd?e.key.toLowerCase()!=='k':e.key!=='/'||e.target.closest('input,textarea,[contenteditable]'))return;
      e.preventDefault();
      if(box.open){input.focus();input.select();}else open();
    });
    return {language,close,open};
  }
  window.SiteSearch={mount};
})();

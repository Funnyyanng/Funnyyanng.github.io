// Shared by the portfolio and the local editor. Content is plain text.
window.PortfolioCatalog=(()=>{
  const sections={
    research:['投资与量化','Research'],engineering:['工具与应用','Tools'],skills:['Skills','Skills'],
    archive:['实验原型','Prototypes'],journey:['学习与实践','Experience'],awards:['竞赛','Awards'],
    other:['模拟与调研','Studies'],notes:['研究笔记','Notes'],about:['关于我','About me']
  };
  const groups={archive:'engineering',skills:'engineering',other:'journey',awards:'journey'};
  const tags={'估值':'Valuation','电池':'Batteries','回测':'Backtests','因子':'Factors','选股':'Stock selection','财经视频':'Financial video','数据处理':'Data quality','险资':'Insurance','资产配置':'Allocation','融资':'Margin','风险管理':'Risk','机器学习':'Machine learning','复盘':'Market review','A股':'A-shares','校园':'Campus','自动化':'Automation','流动性':'Liquidity','交互设计':'Interaction','开发':'Development','效率':'Productivity','投研':'Research','金融':'Finance','期权':'Options','竞赛':'Competitions','市场调研':'Surveys','量化':'Quant','消费':'Consumer','交易成本':'Trading costs','体育':'Sports','排球':'Volleyball','演示文稿':'Slides'};
  const key=row=>row.scene+'/'+row.id;
  const route=row=>key(row)+(row.scene==='about'?'':'/read');
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const validURL=s=>{
    if(typeof s!=='string'||/[\s"<>\\]/.test(s))return false;
    if(/^\.\/docs\/[\w./-]+$/i.test(s)&&!s.includes('..'))return true;
    try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
  };
  function validate(data){
    const check=(ok,msg)=>{if(!ok)throw Error(msg);};
    const text=v=>typeof v==='string'&&v.trim().length>0;
    check(data?.version===1&&Array.isArray(data.entries),'请选择编辑器导出的 content.js。');
    const keys=new Set(),legacy=new Set();
    for(const row of data.entries){
      const k=key(row);
      check(Object.hasOwn(sections,row.scene)&&/^[a-z][a-z0-9-]*$/.test(row.id)&&text(row.id),'请检查栏目和短网址。');
      check(!keys.has(k),'短网址已存在，请换一个。 '+k);keys.add(k);
      if(row.legacy!=null){
        const number=row.scene+'/'+row.legacy;
        check(Number.isInteger(row.legacy)&&row.legacy>=0&&!legacy.has(number),'旧链接冲突 '+number);
        legacy.add(number);
      }
      check(text(row.tag)&&(!row.tagEn||text(row.tagEn)),k+' 缺少题签。');
      check(!row.date||/^\d{4}-\d{2}-\d{2}$/.test(row.date),k+' 日期格式有误。');
      check(Array.isArray(row.topics)&&row.topics.every(text),k+' 请检查主题。');
      for(const lng of row.en?['zh','en']:['zh']){
        const copy=row[lng];
        check(text(copy?.title)&&text(copy?.summary),k+' 请填写标题和摘要，英文可整组留空。');
        check(Array.isArray(copy.body)&&copy.body.every(v=>text(v)||(Array.isArray(v)&&v.length===2&&v.every(text))),k+' 请检查正文中的标题与段落。');
        check(row.scene==='about'||copy.body.length>0,k+' 请填写正文。');
        if(row.scene==='skills')check(text(copy.prompt),k+' 请填写示例指令。');
      }
      check(Array.isArray(row.links)&&row.links.every(a=>text(a.label)&&validURL(a.url)&&(!a.en||text(a.en))),k+' 链接需有名称，并使用 HTTPS 或 ./docs/ 下的文件。');
    }
    for(const k of Object.keys(sections))check(data.entries.some(e=>e.scene===k),'栏目为空 '+k);
    for(const row of data.entries)check(Array.isArray(row.related)&&row.related.every(r=>keys.has(r)&&r!==key(row)),key(row)+' 关联内容不存在或指向自身。');
    return data;
  }
  function compile(data,language,figures){
    const en=language==='en',sets=Object.fromEntries(Object.keys(sections).map(k=>[k,[]]));
    const rows=data.entries,byKey=new Map(rows.map(r=>[key(r),r]));
    // Index once so unrelated projects are never compared pairwise.
    const reciprocal=new Map(),byTopic=new Map();
    function add(map,k,row){
      if(!map.has(k))map.set(k,[]);
      map.get(k).push(row);
    }
    for(const row of rows){
      row.related.forEach(id=>add(reciprocal,id,row));
      row.topics.forEach(topic=>add(byTopic,topic,row));
    }
    const copy=r=>en&&r.en?r.en:r.zh;
    const label=k=>sections[k][+en];
    for(const r of rows){
      const c=copy(r),body=c.body.slice(),task=c.prompt;
      if(task)body.unshift([en?'Example prompt':'示例指令',task]);
      const links=r.links.map(a=>'<a class="action" target="_blank" rel="noopener noreferrer" href="'+esc(a.url)+'">'+esc(en&&a.en?a.en:a.label)+' ↗</a>').join('');
      const ids=new Set(r.related);
      // Preserve explicit connections. Fill spare slots using reciprocal links and shared topics.
      if(ids.size<2){
        const pool=new Set(reciprocal.get(key(r)));
        for(const topic of r.topics)for(const o of byTopic.get(topic))pool.add(o);
        const candidates=[...pool].filter(o=>o!==r&&!ids.has(key(o))).map(o=>{
          const shared=o.topics.filter(x=>r.topics.includes(x)).length;
          const score=(o.related.includes(key(r))?10:0)+shared*2+(shared&&o.scene!==r.scene?1:0);
          return {o,score};
        }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
        for(const {o} of candidates.slice(0,2-ids.size))ids.add(key(o));
      }
      const related=[...ids].map(id=>byKey.get(id)).filter(Boolean).map(o=>({path:route(o),title:copy(o).title,label:label(o.scene)}));
      const topics=r.topics.map(word=>en&&Object.hasOwn(tags,word)?tags[word]:word);
      sets[r.scene].push({id:r.id,legacy:r.legacy,tag:en&&r.tagEn?r.tagEn:r.tag,date:r.date||'',
        title:c.title,sub:c.summary,body,task,links,topics,related,extra:Object.hasOwn(figures,r.figure)?figures[r.figure]:''});
    }
    return {sections:SITE_DATA.i18n[language].sections,sets};
  }
  return {sections,groups,key,route,esc,validate,compile};
})();

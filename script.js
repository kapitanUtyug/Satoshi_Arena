const createBtn = document.getElementById('create');
const list = document.getElementById('list');
const overlay = document.getElementById('overlay');
const modalTitle = document.getElementById('modal-title');
const modalSub = document.getElementById('modal-sub');
const boardWrap = document.getElementById('board');
const info = document.getElementById('info');
const closeBtn = document.getElementById('close');

let tournaments = [];

function coinLabel(key){
  return {sol:'SOL',btc:'BTC',xmr:'XMR',eth:'ETH'}[key]||key;
}

function renderList(){
  list.innerHTML='';
  tournaments.forEach((t,idx)=>{
    const el = document.createElement('div');
    el.className='t-item';
    el.innerHTML = `<div>
        <div style="font-weight:600">${t.name}</div>
        <div class='meta'>${t.type.toUpperCase()} · ${t.amount} ${coinLabel(t.coin)}</div>
      </div>
      <div style='font-size:12px;color:var(--muted)'>🔗</div>`;
    el.addEventListener('click',()=>openTournament(idx));
    list.appendChild(el);
  });
  if(tournaments.length===0){
    list.innerHTML='<div class="meta">Список пуст — создайте первый турнир.</div>';
  }
}

function openTournament(idx){
  const t = tournaments[idx];
  modalTitle.textContent = t.name;
  modalSub.textContent = `${t.type.toUpperCase()} · ${t.amount} ${coinLabel(t.coin)}`;
  info.innerHTML = `<p class='meta'>${t.desc||'—'}</p>`;
  boardWrap.innerHTML='';
  if(t.type==='chess') renderChess(boardWrap);
  else if(t.type==='go') renderGo(boardWrap);
  else renderEsport(boardWrap);
  overlay.style.display='flex';
}

function renderChess(container){
  const board = document.createElement('div');
  board.className='board chess';
  const pieces = [
    'r','n','b','q','k','b','n','r',
    'p','p','p','p','p','p','p','p',
    '','','','','','','','',
    '','','','','','','','',
    '','','','','','','','',
    '','','','','','','','',
    'P','P','P','P','P','P','P','P',
    'R','N','B','Q','K','B','N','R'
  ];
  const unicode = {K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
  for(let r=0;r<8;r++){
    for(let c=0;c<8;c++){
      const idx = r*8+c;
      const cell = document.createElement('div');
      cell.className='cell '+(((r+c)%2===0)?'white':'black');
      const p = pieces[idx];
      cell.textContent = p ? (unicode[p] || p) : '';
      board.appendChild(cell);
    }
  }
  container.appendChild(board);
}

function renderGo(container){
  const board = document.createElement('div');
  board.className='board go';
  const n=19;
  for(let r=0;r<n;r++){
    for(let c=0;c<n;c++){
      const cell = document.createElement('div');
      cell.className='cell';
      if((r===3&&c===3)||(r===10&&c===10)||(r===7&&c===12)){
        const s = document.createElement('div');
        s.className='stone black';
        cell.appendChild(s);
      } else if((r===3&&c===4)||(r===11&&c===11)){
        const s = document.createElement('div');
        s.className='stone white';
        cell.appendChild(s);
      }
      board.appendChild(cell);
    }
  }
  container.appendChild(board);
}

function renderEsport(container){
  const box = document.createElement('div');
  box.style.padding='20px';
  box.innerHTML = '<div style="font-weight:600">Киберспорт</div><div class="meta">Мини-демо: здесь можно было бы встроить стрим, карту матча или таблицу результатов.</div>';
  container.appendChild(box);
}

createBtn.addEventListener('click',()=>{
  const name = document.getElementById('t-name').value.trim() || 'Без названия';
  const type = document.getElementById('t-type').value;
  const coin = document.getElementById('t-coin').value;
  const amount = document.getElementById('t-amount').value || '0';
  const desc = document.getElementById('t-desc').value.trim();
  const t = {name,type,coin,amount,desc,created:Date.now()};
  tournaments.unshift(t);
  renderList();
  createBtn.textContent='Создано!';
  setTimeout(()=>createBtn.textContent='Создать турнир',700);
});

document.getElementById('reset').addEventListener('click',()=>{
  document.getElementById('t-name').value='';
  document.getElementById('t-amount').value='';
  document.getElementById('t-desc').value='';
  document.getElementById('t-type').value='chess';
  document.getElementById('t-coin').value='sol';
});

closeBtn.addEventListener('click',()=>{overlay.style.display='none'});

tournaments.push({name:'Шахматы',type:'chess',coin:'btc',amount:'0.01',desc:'Дружеское состязание в 10 минут'});
tournaments.push({name:'Го',type:'go',coin:'xmr',amount:'0.5',desc:'19x19 демо'});
renderList();
